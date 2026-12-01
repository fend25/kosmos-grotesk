# List available recipes
default:
    @just --list

# Build variable font binaries (forwards flags such as --snapshot-before)
build *args:
    uv run --no-sync --offline python sources/build_vf.py {{args}}

# Serve the interactive specimen and font inspector at http://127.0.0.1:8080
demo:
    uv run --no-sync --offline python -m http.server 8080 -b 127.0.0.1 -d demo
