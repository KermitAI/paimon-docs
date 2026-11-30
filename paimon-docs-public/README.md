# Paimon Documentation · Public Edition
Maintained by LadyLeigh.

## Preview
Install Python 3.12, then run:
```
pip install -r requirements.txt
mkdocs serve
```

## Publish
Create KermitAI/paimon-docs and upload only this public package. Under Settings > Pages choose GitHub Actions. Review the build, then manually run the Build documentation workflow to publish. No deployment occurs on ordinary pushes.

## Update
Keep the raw command export outside the repository. From the parent directory, use:
```
node public/generate.mjs /path/to/commands.json public
```
Generate into a clean directory to avoid stale pages, then compare changes before publishing. Never upload the private edition or raw command export.
