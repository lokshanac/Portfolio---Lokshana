"""Generate the inline QR code SVG used on the badge and contact card.

Usage:
    pip install segno
    python tools/make-qr.py https://www.instagram.com/ui.ux_8/

Copy the printed <svg ...> and paste it over the two <div class="qr"> blocks in index.html.
"""
import io
import sys

import segno

url = sys.argv[1] if len(sys.argv) > 1 else "https://www.instagram.com/ui.ux_8/"
buf = io.BytesIO()
segno.make(url, error="m").save(
    buf, kind="svg", scale=1, border=0, dark="#1E2230", light=None,
    xmldecl=False, svgns=True, omitsize=True,
)
print(buf.getvalue().decode())
