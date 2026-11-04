"""Mede o campo de email do login por ferramenta (getComputedStyle/getBoundingClientRect), não a olho."""
import json, sys
from camoufox.sync_api import Camoufox
base = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
out = sys.argv[2] if len(sys.argv) > 2 else "."
with Camoufox(headless=True) as bw:
    for nome, vp in (("desktop", {"width": 1366, "height": 768}), ("mobile", {"width": 375, "height": 667})):
        pg = bw.new_page(viewport=vp)
        pg.goto(f"{base}/login", wait_until="networkidle")
        pg.fill("#email", "admin@imja.org")
        m = pg.evaluate("""() => {
          const i = document.querySelector('#email');
          const cs = getComputedStyle(i); const r = i.getBoundingClientRect();
          const svg = i.parentElement.querySelector('svg'); const rs = svg ? svg.getBoundingClientRect() : null;
          const main = document.querySelector('main'); const cm = main ? getComputedStyle(main) : null;
          return {paddingLeft: cs.paddingLeft, height: r.height, fontSize: cs.fontSize,
                  iconRight: rs ? Math.round(rs.right - r.left) : null, textStart: parseFloat(cs.paddingLeft),
                  mainTemFundoVidro: cm ? cm.backdropFilter !== 'none' || cm.backgroundColor !== 'rgba(0, 0, 0, 0)' : null,
                  scrollX: document.documentElement.scrollWidth > document.documentElement.clientWidth};
        }""")
        m["viewport"] = nome
        m["ok_icone_nao_sobrepoe"] = m["iconRight"] is not None and m["iconRight"] <= m["textStart"]
        print(json.dumps(m, ensure_ascii=False))
        pg.screenshot(path=f"{out}/login-{nome}.png")
        pg.goto(f"{base}/signup", wait_until="networkidle")
        pg.screenshot(path=f"{out}/signup-{nome}.png")
        pg.close()
