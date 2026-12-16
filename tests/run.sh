set -eu
mkdir -p /tmp/bastet
cp -R custom_components /tmp/bastet/
export PYTHONDONTWRITEBYTECODE=1
python tests/core.py create
python tests/core.py restart
