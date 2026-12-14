"""MkDocs hook: version number and Git sync information.

Runs on every build (local `mkdocs serve`, `build-pdf.py`, and the
GitHub Actions deploy). It sets config.extra.site_info, which is used by

  * overrides/main.html          -> passes it to the browser as SG_SITE_INFO
  * assets/javascripts/site-status.js -> the version and sync badge in the header
  * resources/cover.html.j2      -> the version and date on the PDF cover
  * docs/index.md                -> the <!-- SG:... --> placeholders on Home

The version and date come from the latest entry in docs/changelog.md,
so adding a changelog entry is the only step needed to change the
version shown on the site and on the PDF cover.
"""

from __future__ import annotations

import datetime as _dt
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHANGELOG = ROOT / "docs" / "changelog.md"

# "## [1.29] – 2026-12-12"
_ENTRY_RE = re.compile(r"^## \[(\d+(?:\.\d+)*)\]\s*[–-]\s*(\d{4}-\d{2}-\d{2})\s*$", re.M)
_BOLD_RE = re.compile(r"^[-*] \*\*(.+?)\*\*", re.M)  # top-level bullets only


def _git(*args: str) -> str:
    try:
        out = subprocess.run(
            ["git", *args], cwd=ROOT, capture_output=True, text=True,
            encoding="utf-8", timeout=10,
        )
        return out.stdout.strip() if out.returncode == 0 else ""
    except (OSError, subprocess.SubprocessError):
        return ""


def _long_date(iso: str) -> str:
    d = _dt.date.fromisoformat(iso)
    return f"{d.day} {d.strftime('%B')} {d.year}"


def _changelog_entries(limit: int = 3) -> list[dict]:
    """Latest changelog entries: version, date, and the bold lead
    phrase of each top-level bullet (the summary of each change)."""
    if not CHANGELOG.exists():
        return []
    text = CHANGELOG.read_text(encoding="utf-8")
    heads = list(_ENTRY_RE.finditer(text))
    entries = []
    for i, m in enumerate(heads[:limit]):
        end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
        body = text[m.end():end]
        points = [re.sub(r"[.:]$", "", b.strip()) for b in _BOLD_RE.findall(body)]
        entries.append({
            "version": m.group(1),
            "iso": m.group(2),
            "date": _long_date(m.group(2)),
            "anchor": re.sub(r"[^0-9a-z-]", "", f"{m.group(1)}-{m.group(2)}".replace(".", "")),
            "points": points,
        })
    return entries


def _site_info() -> dict:
    entries = _changelog_entries()
    latest = entries[0] if entries else {"version": "?", "date": "", "iso": ""}

    live = os.environ.get("GITHUB_ACTIONS") == "true"
    sha = os.environ.get("GITHUB_SHA") if live else _git("rev-parse", "HEAD")

    info = {
        "version": latest["version"],
        "date": latest["date"],
        "mode": "live" if live else "local",
        "sha": sha or "",
        "built": _dt.datetime.now().strftime("%d %b %Y, %H:%M"),
        "repo": "dtpenglish/baps-style-guide",
        "branch": "main",
        "uncommitted": 0,
        "unpushed": 0,
        "entries": entries,
    }
    if not live and sha:
        status = _git("status", "--porcelain")
        info["uncommitted"] = len([l for l in status.splitlines() if l.strip()])
        ahead = _git("rev-list", "--count", "origin/main..HEAD")
        info["unpushed"] = int(ahead) if ahead.isdigit() else 0
    return info


def on_config(config, **kwargs):
    config.extra["site_info"] = _site_info()
    return config


def _whats_new_md(entries: list[dict]) -> str:
    lines = []
    for e in entries:
        pts = "; ".join(e["points"]) if e["points"] else "See the changelog"
        lines.append(f"- **{e['version']}** · {e['date']} – {pts}. "
                     f"[Details](changelog.md#{e['anchor']})")
    return "\n".join(lines)


def on_page_markdown(markdown, page, config, files, **kwargs):
    if page.file.src_uri != "index.md":
        return markdown
    info = config.extra.get("site_info", {})
    return (markdown
            .replace("<!-- SG:version -->", f"Version {info.get('version', '')}")
            .replace("<!-- SG:date -->", info.get("date", ""))
            .replace("<!-- SG:whats-new -->", _whats_new_md(info.get("entries", []))))
