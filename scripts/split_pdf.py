#!/usr/bin/env python3
"""本地 CLI：将 PDF 拆成 JPG 预览图（不依赖 Supabase，适合批量预处理）"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    import fitz  # pymupdf
except ImportError:
    print("请先安装: pip install pymupdf", file=sys.stderr)
    sys.exit(1)


def split_pdf(pdf_path: Path, out_dir: Path, scale: float = 2.0, quality: int = 85) -> list[Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(pdf_path)
    outputs: list[Path] = []

    for i, page in enumerate(doc):
        pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
        out = out_dir / f"page-{i + 1:02d}.jpg"
        pix.save(out, jpg_quality=quality)
        outputs.append(out)

    doc.close()
    return outputs


def main() -> None:
    parser = argparse.ArgumentParser(description="PDF 拆页为 JPG")
    parser.add_argument("pdf", type=Path, help="PDF 文件路径")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=None,
        help="输出目录（默认：与 PDF 同目录下的 pages/）",
    )
    parser.add_argument("--scale", type=float, default=2.0, help="渲染缩放")
    parser.add_argument("--quality", type=int, default=85, help="JPEG 质量 1-100")
    args = parser.parse_args()

    if not args.pdf.exists():
        print(f"文件不存在: {args.pdf}", file=sys.stderr)
        sys.exit(1)

    out_dir = args.output or (args.pdf.parent / "pages")
    files = split_pdf(args.pdf, out_dir, args.scale, args.quality)
    print(f"已生成 {len(files)} 页 → {out_dir}")
    for f in files:
        print(f"  {f}")


if __name__ == "__main__":
    main()
