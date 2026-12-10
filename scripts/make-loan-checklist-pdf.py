#!/usr/bin/env python3
"""Prints the construction-loan checklist to an A4 PDF using the installed Chromium."""
import html, json, sys
from playwright.sync_api import sync_playwright

d = json.load(sys.stdin)
groups = "".join(
    f'<h2>{html.escape(g["group"])}</h2><ol>'
    + "".join(f'<li><span class="box"></span><span>{html.escape(i)}</span></li>' for i in g["items"])
    + "</ol>"
    for g in d["loanChecklist"]
)
qs = "".join(f"<li>{html.escape(q)}</li>" for q in d["bankQuestions"])
page = f"""<!doctype html><html><head><meta charset="utf-8"><style>
@page {{ size: A4; margin: 16mm 16mm 14mm; }}
body {{ font-family: Inter, system-ui, sans-serif; color: #1c1d1f; font-size: 11pt; line-height: 1.4; }}
.brand {{ display:flex; align-items:center; gap:8px; font-weight:700; font-size:13pt; }}
.brand i {{ width:16px; height:16px; background:#d7141a; border-radius:4px; display:inline-block; }}
.brand span {{ font-weight:400; color:#6b6e72; }}
h1 {{ font-size: 20pt; line-height:1.15; margin: 14px 0 4px; letter-spacing:-0.02em; }}
.sub {{ color:#6b6e72; margin:0 0 6px; }}
h2 {{ font-size: 12.5pt; margin: 12px 0 5px; color:#d7141a; }}
ol {{ list-style:none; padding:0; margin:0; }}
ol li {{ display:flex; gap:10px; margin: 0 0 5px; break-inside: avoid; }}
.box {{ flex:none; width:13px; height:13px; border:1.5px solid #1c1d1f; border-radius:3px; margin-top:3px; }}
ul {{ margin: 0; padding-left: 18px; }} ul li {{ margin-bottom:4px; }}
.foot {{ margin-top:12px; padding-top:8px; border-top:1px solid #d9d9d6; color:#6b6e72; font-size:9.5pt; display:flex; justify-content:space-between; }}
</style></head><body>
<div class="brand"><i></i>Redbay <span>Group</span></div>
<h1>Building with a construction loan: the bank-ready checklist</h1>
<p class="sub">What banks in Kenya usually ask for before they release money for building. Each bank has its own list, so confirm it with yours.</p>
{groups}
<h2>Questions to ask your bank</h2><ul>{qs}</ul>
<div class="foot"><span>Redbay Group, NCA Category 7 contractor, Ruaraka, Nairobi · 0725 546 059</span><span>redbaygroup.co.ke</span></div>
</body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.set_content(page)
    pg.pdf(path="public/downloads/construction-loan-checklist.pdf", format="A4", print_background=True)
    b.close()
print("pdf written")
