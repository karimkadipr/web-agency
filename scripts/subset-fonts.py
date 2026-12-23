"""Cuts the home page's fonts down to the characters and weights it uses, into src/fonts/.

Only needed when a font or its weights change:
    pip install fonttools brotli
    npm install
    python scripts/subset-fonts.py

The character lists must match the unicode-range lines in src/fonts.css.
"""
from dataclasses import dataclass, field
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).parent.parent
PACKAGES = ROOT / "node_modules"
OUTPUT = ROOT / "src" / "fonts"


def characters(*ranges: tuple[int, int]) -> list[int]:
    return [code for first, last in ranges for code in range(first, last + 1)]


LATIN = characters(
    (0x20, 0x7E), (0xA0, 0xFF), (0x152, 0x153), (0x178, 0x178), (0x2009, 0x2009), (0x2013, 0x2014),
    (0x2018, 0x2019), (0x201C, 0x201D), (0x2022, 0x2022), (0x2026, 0x2026), (0x202F, 0x202F),
    (0x2039, 0x203A), (0x20AC, 0x20AC),
)
# Standard Arabic, plus the letters Algerians add for p, tch, v and g.
ARABIC = characters(
    (0x60C, 0x60C), (0x61B, 0x61B), (0x61F, 0x61F), (0x621, 0x652), (0x660, 0x66D), (0x670, 0x671),
    (0x67E, 0x67E), (0x686, 0x686), (0x698, 0x698), (0x6A4, 0x6A4), (0x6A8, 0x6A9), (0x6AF, 0x6AF),
    (0x6CC, 0x6CC), (0x200C, 0x200F),
)
LATIN_FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum"]
ARABIC_FEATURES = [*LATIN_FEATURES, "rlig", "init", "medi", "fina", "isol"]


@dataclass
class Font:
    name: str
    source: str
    characters: list[int]
    features: list[str]
    # Variable fonts only: the part of each axis to keep.
    axes: dict = field(default_factory=dict)


def arabic_weight(name: str, package: str, weight: int) -> Font:
    return Font(name, f"@fontsource/{package}/files/{package}-arabic-{weight}-normal.woff2", ARABIC, ARABIC_FEATURES)


FONTS = [
    # Drawn for large sizes (opsz 96): it is only used for headings and the logo.
    Font("bricolage-grotesque", "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2", LATIN, LATIN_FEATURES, {"wght": (700, 800), "opsz": 96}),
    Font("inter", "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", LATIN, LATIN_FEATURES, {"wght": (400, 800)}),
    Font("cairo", "@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2", ARABIC, ARABIC_FEATURES, {"wght": (700, 800)}),
    arabic_weight("ibm-plex-sans-arabic-400", "ibm-plex-sans-arabic", 400),
    arabic_weight("ibm-plex-sans-arabic-700", "ibm-plex-sans-arabic", 700),
    arabic_weight("amiri-700", "amiri", 700),
    arabic_weight("reem-kufi-700", "reem-kufi", 700),
    arabic_weight("noto-kufi-arabic-700", "noto-kufi-arabic", 700),
    arabic_weight("tajawal-700", "tajawal", 700),
]


def cut_down(font: Font) -> None:
    source = PACKAGES / font.source
    target = OUTPUT / f"{font.name}.woff2"
    file = TTFont(source)
    keep_characters(file, font)
    if font.axes:
        file = instantiateVariableFont(file, font.axes)
    file.flavor = "woff2"
    file.save(target)
    print(f"{font.name}: {source.stat().st_size // 1024} KB -> {target.stat().st_size // 1024} KB")


def keep_characters(file: TTFont, font: Font) -> None:
    options = Options()
    options.hinting = False
    options.layout_features = font.features
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=font.characters)
    subsetter.subset(file)


if __name__ == "__main__":
    OUTPUT.mkdir(exist_ok=True)
    for font in FONTS:
        cut_down(font)
