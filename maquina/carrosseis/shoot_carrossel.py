import sys, os
from playwright.sync_api import sync_playwright
page_path, outdir, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
os.makedirs(outdir, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1350})
    pg.goto('file://' + os.path.abspath(page_path))
    pg.wait_for_timeout(500)
    for i in range(n):
        pg.evaluate(f'render({i})')
        pg.wait_for_timeout(150)
        pg.screenshot(path=f'{outdir}/{i+1:02d}.jpg', type='jpeg', quality=92)
    b.close()
print('ok')
