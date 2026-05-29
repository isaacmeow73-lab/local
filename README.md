# local

## Running tests

Install test dependencies and run the test suite:

```bash
python -m pip install -e '.[test]'
PYTHONPATH=src pytest
```

Or run the existing unittest suite directly:

```bash
PYTHONPATH=src python -m unittest discover -v
```