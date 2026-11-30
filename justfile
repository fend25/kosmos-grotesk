# Список доступных команд по вызову `just`
default:
    @just --list

# Сборка вариативного шрифта (прокидывает любые флаги, напр. --snapshot-before)
build *args:
    uv run --no-sync --offline python sources/build_vf.py {{args}}

# Локальный сервер для демо-стенда на http://127.0.0.1:8080
demo:
    uv run --no-sync --offline python -m http.server 8080 -b 127.0.0.1 -d demo
