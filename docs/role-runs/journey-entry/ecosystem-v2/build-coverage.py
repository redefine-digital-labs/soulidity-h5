"""Index the immutable H5 archive and render the independent review directory."""

import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import urljoin

HERE = Path(__file__).resolve().parent
ATLAS = HERE.parents[2] / "ecosystem-roles"
ATLAS_GIT = "0b3cfce9846f7b82834777f15490f33134bb15ab"
H5_GIT = "05c0cea16454531ff5a633e914e33830e9aaf287"
AUDIT_GIT = "371c8d4f9a5ed3097ced85f75feb7dffc80d2911"
REPO = "https://github.com/redefine-digital-labs/soulidity-h5"


def load(path):
    return json.loads(path.read_text())


def file_hash(path):
    return sha256(path.read_bytes()).hexdigest()


def md_rows(path):
    for line in path.read_text().splitlines():
        if line.startswith("|"):
            yield [cell.strip() for cell in line.strip("|").split("|")]


def atlas_scenarios():
    fields = ("id", "title", "entry", "actions", "boundary", "owner", "basis")
    return {
        row[0]: dict(zip(fields, row))
        for row in md_rows(ATLAS / "角色原型清单.md")
        if re.fullmatch("[A-Z][0-9]{2}", row[0])
    }


def legacy_screens(archive, browser):
    freeze = load(archive / "freeze.json")
    assert freeze["commit"] == H5_GIT
    directory = archive / "preview" / "journeys"
    assert file_hash(archive / "soulidity-h5-05c0cea.tar.gz") == freeze["archiveSha256"]
    for name, path in {
        "app": "app.js", "theme": "theme.css", "entry": "journeys/index.html",
        "catalog": "journeys/catalog.json", "manifest": "journeys/manifest.json",
    }.items():
        assert file_hash(archive / "preview" / path) == freeze["fingerprints"][name], path
    manifest = load(directory / "manifest.json")
    catalog = load(directory / "catalog.json")
    assert browser["appSha256"] == freeze["fingerprints"]["app"]
    assert browser["catalogSha256"] == freeze["fingerprints"]["catalog"]
    files = {row["path"]: row for row in manifest["files"]}
    h5 = freeze["origin"]
    journey = urljoin(h5, "journeys/index.html")
    checked = {scene["hash"][1:]: scene for role in browser["roles"] for scene in role["scenes"]}
    result = {}
    for role in catalog["roles"]:
        for step in role["steps"]:
            key = role["id"] + "/" + step["id"]
            replay = checked[key]
            image_path = step["image"].removeprefix("./")
            image = files[image_path]
            assert file_hash(directory / image_path) == image["sha256"], image_path
            assert "/" + "journeys/" + image_path == replay["image"], key
            result[key] = {
                "title": step["title"], "wallet": step.get("wallet", role["wallet"]),
                "sourceGit": H5_GIT, "sourceKind": "historical-frozen-h5",
                "directory": journey + "#" + key, "entry": urljoin(h5, replay["stepHref"]),
                "sceneStart": h5 + "?journey=" + role["launchScene"] + "#" + role["route"],
                "routeNote": step.get("routeNote"),
                "image": {**image, "url": urljoin(journey, step["image"]),
                          "kind": step["imageKind"], "label": catalog["imageLabels"][step["imageKind"]]},
                "report": urljoin(journey, role["report"]),
                "handoffs": [
                    {**link, "directory": journey + link["destination"], "entry": urljoin(h5, link["href"])}
                    for link in browser["handoffs"] if link["from"] == "#" + key
                ],
            }
    assert set(result) == set(checked)
    assert len(result) == manifest["stepCount"]
    return freeze, result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    args = parser.parse_args()
    browser = load(HERE / "evidence" / "legacy-navigation" / "entry-checks.json")
    freeze, screens = legacy_screens(args.archive, browser)
    scenarios = atlas_scenarios()
    intake = load(HERE / "intake.json")
    # Legacy associations locate a surface. They do not prove the listed entry conditions.
    for scenario in scenarios.values():
        scenario.update(legacyScreens=[], children=[], candidate=None,
                        pass1="awaiting-role-delivery", pass2="awaiting-scenario-specific-frozen-evidence")
    covered_screens = set()
    for line in (HERE / "baseline-map.txt").read_text().splitlines():
        if not line or line.startswith("#"):
            continue
        screen, *ids = line.split()
        assert screen in screens and screen not in covered_screens
        covered_screens.add(screen)
        for scenario_id in ids:
            scenarios[scenario_id]["legacyScreens"].append(screen)
    assert covered_screens == set(screens)
    for row in md_rows(HERE / "cases.md"):
        if not re.fullmatch("[A-Z][0-9]{2}\.[0-9]{2}", row[0]):
            continue
        case_id, title, owner, entry, actions, boundary, classification, links = row
        parent = case_id.split(".")[0]
        scenarios[parent]["children"].append(case_id)
        screen_ids = links.split()
        assert all(screen in screens for screen in screen_ids)
        assert case_id not in scenarios
        scenarios[case_id] = dict(
            id=case_id, parent=parent, title=title, owner=owner, entry=entry,
            actions=actions.split(" → "), boundary=boundary, classification=classification,
            legacyScreens=screen_ids, candidate=None, pass1="awaiting-role-delivery",
            pass2="awaiting-scenario-specific-frozen-evidence",
        )
    for artifact in intake["roleArtifacts"]:
        for scenario_id in artifact["caseIds"]:
            scenarios[scenario_id]["roleArtifact"] = artifact["task"]
            scenarios[scenario_id]["pass1"] = artifact["pass1"]
    axes = {"pack": {}, "item": {}}
    for row in md_rows(ATLAS / "README.md"):
        if len(row) == 3 and re.fullmatch("(?:PK|EQ)[0-9]{2}", row[0]):
            axis = "pack" if row[0].startswith("PK") else "item"
            axes[axis][row[0]] = {"condition": row[1], "requiredSurface": row[2]}
    assert len(axes["pack"]) == len(axes["item"]) == 12
    player = [{"id": f"{pack}/{item}", "pack": pack, "item": item, "owner": "04",
               "status": "unverified-design-cell", "candidate": None}
              for pack in axes["pack"] for item in axes["item"]]
    checklist_rows = [
        {"id": row[0], "sheetRow": sheet_row, "roleScenarios": row[1], "review": row[2]}
        for sheet_row, row in enumerate(
            (row for row in md_rows(HERE / intake["checklist"]["map"]) if re.fullmatch("[RJCUA][0-9]{2}", row[0])),
            start=8,
        )
    ]
    expected_ids = [f"{prefix}{index:02d}" for prefix, count in
                    (("R", 10), ("J", 19), ("C", 10), ("U", 8), ("A", 6))
                    for index in range(1, count + 1)]
    assert [row["id"] for row in checklist_rows] == expected_ids
    base_rows = [row for row in scenarios.values() if "parent" not in row]
    assert len(base_rows) == 168
    coverage = {
        "schemaVersion": 1,
        "state": intake["integration"]["state"],
        "atlas": {"commit": ATLAS_GIT, "path": "docs/ecosystem-roles/角色原型清单.md"},
        "historical": {
            **freeze, "environment": "simulated-h5",
            "independentReport": f"{REPO}/blob/{AUDIT_GIT}/docs/role-runs/owned-trade-follow-up-round-2.md",
            "navigationEvidence": "evidence/legacy-navigation/entry-checks.json",
        },
        "candidate": load(HERE / intake["integration"]["freezeArtifact"]),
        "intake": intake,
        "checklistRows": checklist_rows,
        "counts": {
            "atlasScenarios": len(base_rows), "subScenarios": len(scenarios) - len(base_rows),
            "atlasByBasis": dict(Counter(row["basis"] for row in base_rows)),
            "atlasWithLegacyScreenReferences": sum(bool(row["legacyScreens"]) for row in base_rows),
            "legacyRoles": browser["roleCount"], "legacyScreens": len(screens),
            "legacyProductEntries": len(browser["routes"]), "legacyDirectoryHandoffs": len(browser["handoffs"]),
            "playerDesignCells": len(player),
        },
        "scenarios": list(scenarios.values()), "historicalScreens": screens,
        "playerAxes": axes, "playerCells": player,
    }
    data = json.dumps(coverage, indent=2, ensure_ascii=False) + "\n"
    (HERE / "coverage.json").write_text(data)
    template = (HERE / "index.template.html").read_text()
    (HERE / "index.html").write_text(template.replace("{{COVERAGE}}", data.replace("<", "\\u003c")))
    print(json.dumps(coverage["counts"], ensure_ascii=False))


if __name__ == "__main__":
    main()
