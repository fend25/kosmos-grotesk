#!/usr/bin/env python3
"""Compile Kosmos Grotesk variable TTF & WOFF2 from SpaceGroteskCyr UFO sources."""

from __future__ import annotations

import argparse
import shutil
from pathlib import Path

import ufo2ft
import ufoLib2
from fontTools.designspaceLib import DesignSpaceDocument
from fontTools.otlLib.builder import buildStatTable
from fontTools.ttLib import newTable
from fontTools.ttLib.tables.ttProgram import Program
from fontTools.ttLib.woff2 import compress as woff2_compress

SOURCES_DIR = Path(__file__).resolve().parent
ROOT_DIR = SOURCES_DIR.parent
DESIGNSPACE_PATH = SOURCES_DIR / "SpaceGroteskCyr" / "SpaceGroteskCyr.designspace"

TTF_OUT = ROOT_DIR / "fonts" / "ttf" / "KosmosGrotesk[wght].ttf"
WOFF2_OUT = ROOT_DIR / "fonts" / "woff2" / "KosmosGrotesk[wght].woff2"

DEMO_FONTS_DIR = ROOT_DIR / "demo" / "fonts"
DEMO_BEFORE_OUT = DEMO_FONTS_DIR / "before.woff2"
DEMO_AFTER_OUT = DEMO_FONTS_DIR / "after.woff2"

UPRIGHT_AXES = [
    dict(
        tag="wght",
        name="Weight",
        ordering=0,
        values=[
            dict(value=300, name="Light"),
            dict(value=400, name="Regular", flags=0x2, linkedValue=700),
            dict(value=500, name="Medium"),
            dict(value=700, name="Bold"),
        ],
    ),
]


def postprocess_variable_font(vf) -> None:
    """Apply Google Fonts-style post-processing using pure fontTools."""
    # 1. Remove MVAR so underline/strikeout/line metrics don't jitter across weights
    if "MVAR" in vf:
        del vf["MVAR"]

    # 2. Ensure unhinted smoothing & ClearType dropout control (gasp + prep)
    gasp = newTable("gasp")
    gasp.version = 1
    gasp.gaspRange = {65535: 0x000F}
    vf["gasp"] = gasp

    prep = newTable("prep")
    program = Program()
    program.fromBytecode(b"\xb8\x01\xff\x85\xb0\x04\x8d")
    prep.program = program
    vf["prep"] = prep

    # 3. Add empty DSIG table for legacy OpenType compatibility
    dsig = newTable("DSIG")
    dsig.ulVersion = 1
    dsig.usFlag = 0
    dsig.usNumSigs = 0
    dsig.signatureRecords = []
    vf["DSIG"] = dsig

    # 4. Build STAT (Style Attributes) table for variable font axis instances
    buildStatTable(vf, UPRIGHT_AXES)


def format_kb(path: Path) -> str:
    return f"{path.stat().st_size / 1024:.1f} KB"


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--snapshot-before",
        action="store_true",
        help="Also save a copy to demo/fonts/before.woff2 for Before/After comparison.",
    )
    args = parser.parse_args()

    print(f"Loading DesignSpace: {DESIGNSPACE_PATH.relative_to(ROOT_DIR)}")
    ds = DesignSpaceDocument.fromfile(DESIGNSPACE_PATH)
    ds.loadSourceFonts(ufoLib2.Font.open)

    print("Compiling variable TTF via ufo2ft...")
    vf = ufo2ft.compileVariableTTF(ds)

    print("Post-processing OpenType tables (STAT, gasp, prep, DSIG, drop MVAR)...")
    postprocess_variable_font(vf)

    TTF_OUT.parent.mkdir(parents=True, exist_ok=True)
    WOFF2_OUT.parent.mkdir(parents=True, exist_ok=True)
    DEMO_FONTS_DIR.mkdir(parents=True, exist_ok=True)

    vf.save(TTF_OUT)
    print(f"  Saved TTF:   {TTF_OUT.relative_to(ROOT_DIR)} ({format_kb(TTF_OUT)})")

    woff2_compress(TTF_OUT, WOFF2_OUT)
    print(f"  Saved WOFF2: {WOFF2_OUT.relative_to(ROOT_DIR)} ({format_kb(WOFF2_OUT)})")

    shutil.copy2(WOFF2_OUT, DEMO_AFTER_OUT)
    print(f"  Updated:     {DEMO_AFTER_OUT.relative_to(ROOT_DIR)}")

    if args.snapshot_before:
        shutil.copy2(WOFF2_OUT, DEMO_BEFORE_OUT)
        print(f"  Snapshot:    {DEMO_BEFORE_OUT.relative_to(ROOT_DIR)}")

    print("Done!")


if __name__ == "__main__":
    main()
