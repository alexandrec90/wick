"""The web app's checks: its JavaScript suite, and that the page is whole."""

import re
import subprocess
from pathlib import Path

WEB = Path(__file__).resolve().parents[1] / "web"


def test_logic_suite_passes():
    # Node is on the hosted runners and every workstation; a missing one is an error, not a skip.
    result = subprocess.run(
        ["node", "--test", "logic.test.js"],  # noqa: S607 - Node's folder differs by machine
        cwd=WEB,
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=60,
    )
    assert result.returncode == 0, result.stdout + result.stderr


def test_page_loads_only_scripts_that_ship():
    page = (WEB / "index.html").read_text(encoding="utf-8")
    local = re.findall(r'<script src="([^":]+)"', page)
    assert local == ["logic.js", "content.js"]
    assert all((WEB / name).is_file() for name in local)
