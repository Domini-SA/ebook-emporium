# Gera public/samples/<slug>.pdf: a amostra-modelo (capítulo 1) de cada título do catálogo.
# PDF mínimo de 1 página em Helvetica, sem dependências. FICTÍCIO: trocar pelos capítulos reais antes de publicar.
# Rodar da raiz do projeto: python scripts/make-samples.py
import json
import os
import textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
catalog = json.load(open(os.path.join(ROOT, "src", "content", "catalog.json"), encoding="utf-8"))
depts = {d["slug"]: d["name"] for d in catalog["departments"]}
out_dir = os.path.join(ROOT, "public", "samples")
os.makedirs(out_dir, exist_ok=True)


def esc(s):
    s = s.replace("–", "-").replace("—", "-").replace("’", "'").replace("·", "-")
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def pdf_bytes(lines):
    y = 770
    ops = ["BT"]
    for size, text, font in lines:
        if text:
            ops.append(f"/{font} {size} Tf 1 0 0 1 64 {y:.0f} Tm ({esc(text)}) Tj")
        y -= max(size, 10) * 1.5
    ops.append("ET")
    stream = "\n".join(ops).encode("latin-1", "replace")
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
        b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ]
    pdf = b"%PDF-1.4\n"
    offsets = []
    for i, o in enumerate(objs, 1):
        offsets.append(len(pdf))
        pdf += b"%d 0 obj\n" % i + o + b"\nendobj\n"
    xref = len(pdf)
    pdf += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objs) + 1)
    for off in offsets:
        pdf += b"%010d 00000 n \n" % off
    pdf += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (len(objs) + 1, xref)
    return pdf


for t in catalog["titles"]:
    title, summary, pages = t["chapters"][0]
    n = len(t["chapters"])
    lines = [
        (11, f"THE EBOOK EMPORIUM  -  {depts[t['dept']].upper()}", "F1"),
        (26, t["title"], "F2"),
        (11, f"FREE SAMPLE  -  CHAPTER 1 OF {n}", "F1"),
        (0, "", "F1"),
        (20, f"Chapter 1. {title}", "F2"),
        (0, "", "F1"),
    ]
    for chunk in textwrap.wrap(summary, 80):
        lines.append((12, chunk, "F1"))
    lines.append((0, "", "F1"))
    for chunk in textwrap.wrap(t["promise"], 80):
        lines.append((12, chunk, "F1"))
    lines += [
        (0, "", "F1"),
        (13, f"In the full ebook: chapters 2-{n} and {t['extras']}.", "F2"),
        (0, "", "F1"),
        (0, "", "F1"),
        (9, "Sample page (placeholder). The full chapter text will replace this page before launch.", "F1"),
        (9, "The Ebook Emporium - ebookemporiumhq.com", "F1"),
    ]
    with open(os.path.join(out_dir, f"{t['slug']}.pdf"), "wb") as f:
        f.write(pdf_bytes(lines))

print(len(catalog["titles"]), "samples in", out_dir)
