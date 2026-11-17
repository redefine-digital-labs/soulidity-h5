#!/usr/bin/env python3
"""Record public HTTP bytes and route entrypoints for the official website."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re
from urllib.request import urlopen


HOST = "https://www.soulidity.ai"
ROUTES = ["/", "/market", "/my-souls", "/integrations/animacraft"]


def read_route(route):
    with urlopen(HOST + route, timeout=20) as response:
        body = response.read()
        entry = re.search(rb"/assets/index-[A-Za-z0-9_-]+\.js", body)
        return {
            "path": route,
            "status": response.status,
            "htmlSha256": hashlib.sha256(body).hexdigest(),
            "entry": entry.group().decode() if entry else None,
        }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    with ThreadPoolExecutor(max_workers=4) as executor:
        routes = list(executor.map(read_route, ROUTES))
    entries = {row["entry"] for row in routes}
    if len(entries) != 1 or None in entries:
        raise RuntimeError("Official routes do not resolve to one entry asset")
    entry = next(iter(entries))
    with urlopen(HOST + entry, timeout=20) as response:
        body = response.read()
        asset = {
            "path": entry,
            "status": response.status,
            "sha256": hashlib.sha256(body).hexdigest(),
        }
    report = {
        "observedAt": datetime.now(timezone(timedelta(hours=3))).isoformat(),
        "host": HOST,
        "scope": "Public HTTP GET. Routes serve SPA HTML. UI rendering and chain transactions require separate evidence.",
        "routes": routes,
        "asset": asset,
        "matchesRecordedProduction": (
            entry == "/assets/index-CBtk3R9Y.js"
            and asset["sha256"] == "d72e2baaa12d01872694c12e69d1ec7c5ec936d99008bc57419109ba3c87ade0"
        ),
    }
    args.output.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps({"entry": entry, "sha256": asset["sha256"], "output": str(args.output)}))


if __name__ == "__main__":
    main()
