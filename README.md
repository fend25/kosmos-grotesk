# Kosmos Grotesk

**Kosmos Grotesk** is a unified Latin + Cyrillic variable sans-serif typeface (`wght` `300`–`700`) derived from [Space Grotesk 2.0](https://github.com/floriankarsten/space-grotesk) by [Florian Karsten](https://fonts.floriankarsten.com) (itself a proportional adaptation of Colophon Foundry's fixed-width [Space Mono](https://github.com/googlefonts/spacemono)).

It builds upon the unfinished Cyrillic UFO sources drafted by [Ravid Balaliev](https://github.com/ravid-dubsteper) ([PR #50](https://github.com/floriankarsten/space-grotesk/pull/50)), fixing technical, metric, contour, OpenType, and kerning issues to produce drop-in variable font binaries.

## Font Files

Compiled unified Latin + Cyrillic variable fonts (`wght` `300`–`700`):

- `fonts/woff2/KosmosGrotesk[wght].woff2` — variable WOFF2 for web use
- `fonts/ttf/KosmosGrotesk[wght].ttf` — variable TrueType for desktop and design tools

*(Upstream `SpaceGrotesk*` binaries from Space Grotesk 2.0 are kept alongside in `fonts/` as unmodified historical files.)*

### Web Usage

```css
@font-face {
  font-family: "Kosmos Grotesk";
  src: url("./KosmosGrotesk[wght].woff2") format("woff2");
  font-weight: 300 700;
  font-style: normal;
  font-display: swap;
}
```

## Language Coverage & OpenType Features

- **Latin:** Western, Central, and South-Eastern European languages, Vietnamese, and Pinyin (unchanged from Space Grotesk 2.0).
- **Cyrillic:** Russian, Ukrainian, Belarusian, Serbian, and Macedonian (`Ґ Є І Ї Ў Ђ Ѓ Ј Љ Њ Ћ Ќ Џ Ѕ`), including combining acute stress marks (`U+0301`) on uppercase and lowercase vowels.
- **OpenType Features:**
  - `ss01` / `salt` — single-storey `a` / `а`
  - `ss02` — alternate single-storey `g`
  - `ss03` — straight-descender `y` / `у`
  - `ss04` — geometric slabless `B` / `D` / `J` / `Б` / `В`
  - `ss05` — serifed uppercase `I` / `І` / `Ї`
  - `case`, `tnum`, `onum`, `zero`, `frac`, `ordn`, `sups`, `subs`

## Improvements Over the Draft Cyrillic Sources

- **Vertical Metrics & Axis Defaults:** Restored `OS/2` Typo metrics (`984 / -292 / 0`, `1.276em`) and `wght` axis default (`300` Light with piecewise `avar` mapping) to match Space Grotesk 2.0 line-height and weight progression.
- **Glyph Contours & Components:** Fixed `nonzero` winding cutouts in uppercase `Э` and `Є`, aligned component offsets in Bold `В`, rebuilt `Ї` and added `.ss05` alternates for `І` and `Ї`.
- **Combining Diacritics (`ccmp` & `mark`):** Added missing `top` anchors across Cyrillic vowels (with `Ю`/`ю` centered over the oval bowl), extended `@Uppercase` mark substitution to all Cyrillic capitals, and mapped `і`/`ј` to dotless bases under top marks.
- **Cyrillic Kerning (`GPOS`):** Added disjoint `public.kern1.*` / `public.kern2.*` classes and interpolated kerning pairs across `Light` (`300`) and `Bold` (`700`) masters, including positive spacing for overhanging dieresis dots in `Ї` and `ї`.

## Building from Source

The build pipeline uses [uv](https://docs.astral.sh/uv/) (Python `>=3.14` with pinned `fonttools`, `ufo2ft`, and `ufoLib2`) and [just](https://github.com/casey/just):

```sh
# Install locked Python dependencies into .venv
uv sync --frozen

# Compile KosmosGrotesk[wght].ttf and KosmosGrotesk[wght].woff2
just build

# Launch the local interactive specimen & millimeter-grid inspector at http://127.0.0.1:8080
just demo
```

## Credits

- **Original Design (Space Grotesk):** [Florian Karsten](https://fonts.floriankarsten.com) (based on Space Mono by Colophon Foundry)
- **Initial Cyrillic Drawings:** [Ravid Balaliev](https://github.com/ravid-dubsteper)
- **Kosmos Grotesk Engineering, Fixes & Kerning:** [Alexander Saft](https://github.com/fend25)

## License

Kosmos Grotesk is licensed under the **SIL Open Font License v1.1** — see [OFL.txt](OFL.txt), [AUTHORS.txt](AUTHORS.txt), and [CONTRIBUTORS.txt](CONTRIBUTORS.txt) for details.
