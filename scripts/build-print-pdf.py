"""Combine the three original guide editions for the private print view."""

from pathlib import Path

from pypdf import PdfReader, PdfWriter


ROOT = Path(__file__).resolve().parent.parent
SOURCES = [
    ("F2L - Cube Academy", ROOT / "public/reference/f2l.pdf", 11),
    ("OLL - CubeHead", ROOT / "public/reference/oll.pdf", 7),
    ("PLL - CubeHead", ROOT / "private/reference/pll-original.pdf", 9),
]
OUTPUT = ROOT / "output/pdf/cubeflow-print-originals.pdf"


def main() -> None:
    writer = PdfWriter()
    for title, source, expected_pages in SOURCES:
        reader = PdfReader(source)
        if len(reader.pages) != expected_pages:
            raise ValueError(f"{source} has {len(reader.pages)} pages; expected {expected_pages}")
        writer.add_outline_item(title, len(writer.pages))
        for page in reader.pages:
            writer.add_page(page)

    writer.add_metadata({
        "/Title": "F2L, OLL and PLL - Original Guides",
        "/Subject": "Cube Academy F2L and CubeHead OLL and PLL source guides",
    })
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT.open("wb") as output:
        writer.write(output)

    result = PdfReader(OUTPUT)
    if len(result.pages) != 27:
        raise ValueError(f"Merged PDF has {len(result.pages)} pages; expected 27")
    print(f"Created {OUTPUT} ({len(result.pages)} pages, {OUTPUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
