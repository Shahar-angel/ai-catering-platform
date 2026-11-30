import shutil
import subprocess
import sys
from pathlib import Path

APP_DIR = Path(__file__).resolve().parents[1] / "app"

CHECK = """
from fastapi.testclient import TestClient
from app.main import app
client = TestClient(app)
assert client.get("/health").status_code == 200
assert client.get("/").status_code == 404
"""


def test_backend_starts_without_the_frontend_directory(tmp_path):
    """The Railway backend image does not contain frontend/."""
    shutil.copytree(APP_DIR, tmp_path / "backend" / "app")
    result = subprocess.run(  # noqa: S603
        [sys.executable, "-c", CHECK],
        cwd=tmp_path / "backend",
        capture_output=True,
        text=True,
    )
    assert result.returncode == 0, result.stderr
