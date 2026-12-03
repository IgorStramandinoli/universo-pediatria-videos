"""Aplica um estilo do catálogo a qualquer página do motor papel.
Uso: python3 aplicar_estilo.py <pagina_papel.html> <estilo> [saida.html]
Estilos: papel (padrão, sem mudança), revista, giz, massinha, aquarela. A textura grain.png precisa estar na mesma pasta da saída."""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, nome = sys.argv[1], sys.argv[2]
out = sys.argv[3] if len(sys.argv) > 3 else src.replace('.html', f'_{nome}.html')
h = open(src).read()
def rep(a, b, need=True):
    global h
    if a in h: h = h.replace(a, b, 1)
    elif need: raise SystemExit(f'gancho não encontrado: {a[:60]}')
rep("const WALL='", "let WALL='")
rep("const jit=a=>", "let jit=a=>")
for n in ['P', 'PATH', 'C', 'L']: rep(f"const {n}=(d,", f"let {n}=(d,")
rep('style="mix-blend-mode:overlay" opacity="1"/>', 'id="gr1" style="mix-blend-mode:overlay" opacity="1"/>')
rep('style="mix-blend-mode:soft-light" opacity=".5"/>', 'id="gr2" style="mix-blend-mode:soft-light" opacity=".5"/>')
rep('<rect width="${W}" height="${H}" fill="url(#vig)"/>', '<rect id="vigR" width="${W}" height="${H}" fill="url(#vig)"/>')
snip = open(os.path.join(here, '_comum.js')).read() + '\n' + open(os.path.join(here, f'estilo_{nome}.js')).read()
i = h.find("// ---------- build")
if i < 0: raise SystemExit("gancho não encontrado: build")
h = h[:i] + snip + "\n" + h[i:]
rep("const $=id=>document.getElementById(id);", "const $=id=>document.getElementById(id);\nif(window.STYLE_AFTER)STYLE_AFTER();")
rep("function capSVG(chunk,a){", "function capSVG(chunk,a){if(window.STYLE_CAP)return STYLE_CAP(chunk,a);")
# bebê grande (icterícia): braços e pernas também recebem o estilo
rep("let BSK=", "let BSK=", need=False)
if "const BSK='" in h:
    h = h.replace("const BSK='", "let BSK='", 1)
    j = h.find("let BSK='"); j = h.find(";", j) + 1
    if "STYLE_BB" not in h: h = h[:j] + "if(window.STYLE_BB)STYLE_BB();" + h[j:]
lim = "const limb=(d,w,c,ex='')=>`<path"
if lim in h:
    h = h.replace(lim, "const limb=(d,w,c,ex='')=>(window.LIMB_FN&&!ex.includes('translate')&&c!==YEL3)?LIMB_FN(d,w,c):`<path", 1)
open(out, 'w').write(h); print('OK', out)
