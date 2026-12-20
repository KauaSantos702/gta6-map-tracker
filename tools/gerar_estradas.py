"""Gera public/estradas.bin.gz: a grade de estradas usada pela rota "seguindo as ruas".

Faz uma vez só o que antes cada navegador fazia no botão "Preparar mapa de estradas":
baixa os 1024 tiles do mapa (zoom 13) e classifica cada célula de 4x4 px em
água (0), estrada (1) ou terra (2). Mesma regra de estradas.js.

Saída: 2048*2048 bytes (um por célula, linha a linha), compactados com gzip (~70 KB). Rode de novo só se o mapa mudar:
    python tools/gerar_estradas.py
"""
import gzip, io, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageMath

Z, T0, NT, CELL = 13, 4064, 32, 4
W = NT * 256 // CELL  # 2048
URL = "https://tiles.mapgenie.io/games/grand-theft-auto-6/leonida/day-v2/{z}/{y}/{x}.jpg"
SAIDA = Path(__file__).resolve().parent.parent / "public" / "estradas.bin.gz"


def mascaras(img):
    """Devolve (estrada, agua) como imagens 'L' com 16 onde vale e 0 onde não."""
    r, g, b = img.convert("RGB").split()
    est = ImageMath.lambda_eval(
        lambda a: ((a["min"](a["min"](a["r"], a["g"]), a["b"]) >= 178)
                   & ((a["max"](a["max"](a["r"], a["g"]), a["b"]) - a["min"](a["min"](a["r"], a["g"]), a["b"])) <= 34))
                  | ((a["r"] >= 203) & (a["g"] >= 192) & (a["b"] >= 160)),
        r=r, g=g, b=b)
    agua = ImageMath.lambda_eval(
        lambda a: (a["b"] > a["r"] + 45) & (a["g"] > a["r"] + 30) & (a["e"] == 0),
        r=r, g=g, b=b, e=est)
    # 0/1 em modo "I" -> "L", depois 0/16 (point com função só funciona direito em "L")
    return (est.convert("L").point(lambda v: 16 if v else 0),
            agua.convert("L").point(lambda v: 16 if v else 0))


def classificar(img):
    """Lista de 64*64 valores (0 água, 1 estrada, 2 terra) para um tile 256x256."""
    est, agua = mascaras(img)
    # média de 4x4 com valores 0/16 = quantidade exata de pixels que batem na célula
    ce = est.reduce(CELL).tobytes()
    ca = agua.reduce(CELL).tobytes()
    return bytes(1 if e >= 2 else (0 if a >= CELL * CELL // 2 else 2) for e, a in zip(ce, ca))


def classificar_lento(img):
    """Mesma regra de estradas.js, pixel a pixel (usado só para conferir)."""
    px = img.convert("RGB").load(); n = 256 // CELL; out = bytearray(n * n)
    for cy in range(n):
        for cx in range(n):
            est = ag = 0
            for py in range(CELL):
                for pxx in range(CELL):
                    r, g, b = px[cx * CELL + pxx, cy * CELL + py]
                    mn, mx = min(r, g, b), max(r, g, b)
                    if (mn >= 178 and mx - mn <= 34) or (r >= 203 and g >= 192 and b >= 160): est += 1
                    elif b > r + 45 and g > r + 30: ag += 1
            out[cy * n + cx] = 1 if est >= 2 else (0 if ag >= CELL * CELL // 2 else 2)
    return bytes(out)


def baixar(tx, ty):
    url = URL.format(z=Z, x=T0 + tx, y=T0 + ty)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    for _ in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return Image.open(io.BytesIO(r.read()))
        except Exception as e:
            erro = e
    print(f"  falhou {tx},{ty}: {erro}", file=sys.stderr)
    return None


def main():
    grade = bytearray(W * W)  # tile que falhar fica como água (0), igual ao navegador
    n = 256 // CELL
    tiles = [(tx, ty) for ty in range(NT) for tx in range(NT)]
    conferido = False; falhas = 0

    def um(t):
        return t, baixar(*t)

    with ThreadPoolExecutor(12) as ex:
        for i, ((tx, ty), img) in enumerate(ex.map(um, tiles), 1):
            if img is None:
                falhas += 1; continue
            cel = classificar(img)
            if not conferido and len(set(cel)) > 1:
                assert cel == classificar_lento(img), "classificação rápida difere da original"
                conferido = True
            for cy in range(n):
                o = (ty * n + cy) * W + tx * n
                grade[o:o + n] = cel[cy * n:(cy + 1) * n]
            if i % 64 == 0:
                print(f"{i}/{len(tiles)} tiles")
    SAIDA.write_bytes(gzip.compress(bytes(grade), 9, mtime=0))
    print(f"ok: {SAIDA} ({SAIDA.stat().st_size} bytes), falhas: {falhas}, conferência: {conferido}")
    print("estrada/terra/água:", grade.count(1), grade.count(2), grade.count(0))


if __name__ == "__main__":
    main()
