"""Põe o tópico "O condomínio" nos guias do FR Bueno (pode rodar quantas vezes quiser)."""
import glob, os, re
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
INI, FIM = "/* >>> FR-CONDOMINIO */", "/* <<< FR-CONDOMINIO */"
js = open(os.path.join(AQUI, "condominio.js"), encoding="utf-8").read().strip()
CSS = """.cd-l{display:flex;flex-direction:column}
.cd-i{display:grid;grid-template-columns:1fr auto;gap:0 10px;padding:10px 0;border-bottom:1px solid rgba(16,32,26,.1);align-items:center}
.cd-i:last-child{border-bottom:0}
.cd-i b{font-size:15.5px;font-weight:700;line-height:1.3}
.cd-i span{grid-row:2;font-size:13px;color:var(--ink3);line-height:1.35}
.cd-i em{grid-row:1/3;grid-column:2;font-style:normal;font-size:13px;font-weight:700;color:var(--tc);background:#fff;border-radius:999px;padding:6px 11px;white-space:nowrap;box-shadow:0 1px 2px rgba(16,32,26,.08),inset 0 0 0 1px rgba(16,32,26,.06)}"""
RENDER = """if(typeof TOPICO_EXTRA!=='undefined'&&TOPICO_EXTRA){ (function(x){
  var i=TOPICOS.map(function(tp){return tp.id;}).indexOf(x.depois); TOPICOS.splice(i+1,0,x.topico); ICS[x.topico.id]=x.icone;
  ['pt','en','es'].forEach(function(l){ UI[l].topicos[x.topico.id]=x.txt[l]; }); })(TOPICO_EXTRA); }"""
ANCORA = "if(typeof MARCA_PREDIO==='undefined' || !MARCA_PREDIO)"
def bloco(t): return INI + "\n" + t + "\n" + FIM
def um(h, alvo, novo):
    assert h.count(alvo) == 1, (alvo, h.count(alvo)); return h.replace(alvo, novo)
for f in sorted(glob.glob(os.path.join(RAIZ, "guia-fr-bueno-*.html"))):
    h = open(f, encoding="utf-8", newline="").read()
    h = re.sub(r"\n?" + re.escape(INI) + r"[\s\S]*?" + re.escape(FIM) + r"\n?", "", h)
    a = h.index('<script id="dados">'); b = h.index("</script>", a)
    h = h[:b] + "\n" + bloco(js) + "\n" + h[b:]
    h = um(h, ANCORA, "\n" + bloco(RENDER) + "\n" + ANCORA)
    c = h.index("</style>"); h = h[:c] + "\n" + bloco(CSS) + "\n" + h[c:]
    open(f, "w", encoding="utf-8", newline="").write(h); print("ok", os.path.basename(f))
