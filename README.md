# ZigStar Gateways - Documentation

This repository contains the [zig-star.com](https://zig-star.com) documentation.
It is built with [Zensical](https://zensical.org/) (the successor of Material for MkDocs) and reads the standard `mkdocs.yml` configuration.

You are very welcome to help on improving documentation.

## Directory structure

* `docs`: The actual documentation.
* `overrides`: Template enhancements (header, footer, home page, 404).
* `mkdocs.yml`: Site configuration.
* `init_setup.sh`: Prepare the virtual environment (Linux).
* `requirements.txt`: Zensical build requirements.
* `requirements-mkdocs.txt`: Fallback requirements for the classic `mkdocs build`.

## Installation

```bash
# Linux
bash init_setup.sh
```

```bash
# Windows
python -m venv venv
. venv/Scripts/activate
pip install -r requirements.txt
```

## Live preview

```bash
. venv/bin/activate        # Linux
. venv/Scripts/activate    # Windows
zensical serve
```

## Production build

```bash
zensical build --clean --strict   # output in ./site
```

CI (`.github/workflows/ci.yml`) builds with `--strict` and publishes the `docs` branch to the `gh-pages` branch, which GitHub Pages serves (`zig-star.com`).
The documentation is maintained on the `docs` branch: open documentation pull requests against it, not against `main`.

## Cookie consent

Google Analytics only loads after the visitor accepts it in the cookie banner (configured in
`extra.consent` in `mkdocs.yml`). The FreeScout help desk / chat widget always loads.

## Privacy by design

To avoid contacting third parties before consent, fonts (Roboto), Swiper and Tablesort are self-hosted in `docs/assets/fonts` and `docs/assets/vendor` (licenses in `vendor/LICENSES.txt`).
YouTube videos are click-to-play (`assets/javascripts/video.js`): write them as
`<div class="video-embed" data-youtube="VIDEO_ID" data-title="Description"></div>` and nothing loads from YouTube until the visitor presses play.

## Requirements

- Python 3.10+
