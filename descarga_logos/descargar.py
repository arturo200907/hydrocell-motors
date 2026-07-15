#!/usr/bin/env python3
"""
Descarga en masa los logos de las 37 marcas para el carrusel de Hydrocell.

Fuentes usadas (gratuitas, sin API key, sin scraping de buscadores):
  - Simple Icons CDN (SVG monocromo) para las 28 marcas cubiertas.
  - Wikimedia Commons / Wikipedia (SVG oficial) para las 9 restantes,
    con URLs curadas y verificadas manualmente.

Guarda los .svg en ./logos_descargados/.
Maneja errores por marca (try/except), muestra progreso y aplica un
delay aleatorio (1-3 s) con User-Agent de navegador para evitar rate-limiting.
"""
import os
import time
import random

import requests

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logos_descargados")

SI = "https://cdn.simpleicons.org/{}"  # Simple Icons

# (nombre, slug de archivo, URL). El slug se usa como nombre de archivo y en la web.
BRANDS = [
    ("Bentley",       "bentley",      SI.format("bentley")),
    ("Mazda",         "mazda",        SI.format("mazda")),
    ("Ford",          "ford",         SI.format("ford")),
    ("Lancia",        "lancia",       "https://upload.wikimedia.org/wikipedia/commons/e/ed/Lancia_Logo_2023.svg"),
    ("Cadillac",      "cadillac",     SI.format("cadillac")),
    ("Nissan",        "nissan",       SI.format("nissan")),
    ("Mercedes-Benz", "mercedes-benz","https://upload.wikimedia.org/wikipedia/commons/9/9e/Mercedes-Benz_Logo_2010.svg"),
    ("Renault",       "renault",      SI.format("renault")),
    ("Porsche",       "porsche",      SI.format("porsche")),
    ("Subaru",        "subaru",       SI.format("subaru")),
    ("Audi",          "audi",         SI.format("audi")),
    ("Chevrolet",     "chevrolet",    SI.format("chevrolet")),
    ("Fiat",          "fiat",         SI.format("fiat")),
    ("Lotus",         "lotus",        "https://upload.wikimedia.org/wikipedia/en/2/2f/Lotus_Cars_logo.svg"),
    ("Volvo",         "volvo",        SI.format("volvo")),
    ("Peugeot",       "peugeot",      SI.format("peugeot")),
    ("Lamborghini",   "lamborghini",  SI.format("lamborghini")),
    ("Honda",         "honda",        SI.format("honda")),
    ("Volkswagen",    "volkswagen",   SI.format("volkswagen")),
    ("TVR",           "tvr",          "https://upload.wikimedia.org/wikipedia/commons/1/13/TVR_logo_2022.svg"),
    ("Dodge",         "dodge",        "https://upload.wikimedia.org/wikipedia/commons/b/b0/Dodge_2022_logo.svg"),
    ("Ram",           "ram",          SI.format("ram")),
    ("Alfa Romeo",    "alfa-romeo",   "https://upload.wikimedia.org/wikipedia/commons/0/06/Alfa_Romeo_Giulia_%282015%29_wordmark.svg"),
    ("Citroën",       "citroen",      SI.format("citroen")),
    ("BMW",           "bmw",          SI.format("bmw")),
    ("Chrysler",      "chrysler",     SI.format("chrysler")),
    ("Lexus",         "lexus",        "https://upload.wikimedia.org/wikipedia/commons/7/75/Lexus.svg"),
    ("Buick",         "buick",        "https://upload.wikimedia.org/wikipedia/commons/8/85/Buick-logo.svg"),
    ("Land Rover",    "land-rover",   "https://upload.wikimedia.org/wikipedia/commons/c/c2/Land_Rover_2023.svg"),
    ("Maserati",      "maserati",     SI.format("maserati")),
    ("MG",            "mg",           SI.format("mg")),
    ("Mini",          "mini",         SI.format("mini")),
    ("Škoda",         "skoda",        SI.format("skoda")),
    ("Toyota",        "toyota",       SI.format("toyota")),
    ("Mitsubishi",    "mitsubishi",   SI.format("mitsubishi")),
    ("Ferrari",       "ferrari",      SI.format("ferrari")),
    ("Suzuki",        "suzuki",       SI.format("suzuki")),
]

USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64; rv:125.0) Gecko/20100101 Firefox/125.0",
]


def download(name, slug, url):
    headers = {"User-Agent": random.choice(USER_AGENTS), "Accept": "image/svg+xml,image/*,*/*"}
    resp = requests.get(url, headers=headers, timeout=20)
    resp.raise_for_status()
    ext = ".svg" if "svg" in resp.headers.get("Content-Type", "") or url.endswith(".svg") else ".png"
    path = os.path.join(OUT_DIR, slug + ext)
    with open(path, "wb") as fh:
        fh.write(resp.content)
    return path, len(resp.content)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    ok, fail = 0, 0
    total = len(BRANDS)
    print(f"Descargando {total} logos -> {OUT_DIR}\n")
    for i, (name, slug, url) in enumerate(BRANDS, 1):
        try:
            path, size = download(name, slug, url)
            ok += 1
            print(f"[{i:2}/{total}] OK    {name:<15} {size/1024:6.1f} KB  -> {os.path.basename(path)}")
        except Exception as exc:  # noqa: BLE001 - queremos continuar pase lo que pase
            fail += 1
            print(f"[{i:2}/{total}] FALLO {name:<15} {type(exc).__name__}: {exc}")
        time.sleep(random.uniform(1.0, 3.0))
    print(f"\nListo. Descargados: {ok}  |  Fallidos: {fail}  |  Total: {total}")


if __name__ == "__main__":
    main()
