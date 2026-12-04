"""
Writes the API's OpenAPI schema to a file, without starting the server.

Used by CI to build the docs site image, whose API reference pages are generated from this schema.

    uv run python export_openapi.py ../docs-site/openapi.json

Importing the app loads `settings`, so the required settings (DATABASE_URL, SECRET_KEY, REDIS_URL) must be set,
but nothing is connected to. BACKEND_URL ends up in the schema's `servers`, so set it to the environment's real URL.
"""
import json
import sys
from pathlib import Path

from main import app

output = Path( sys.argv[ 1 ] if len( sys.argv ) > 1 else "openapi.json" )
output.write_text( json.dumps( app.openapi( ), indent=2 ) + "\n", encoding="utf-8" )
print( f"Wrote the OpenAPI schema to { output }" )
