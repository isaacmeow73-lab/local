def factorial(n):
    """Return n! for non-negative integers.

    This implementation is intentionally missing the base case for n == 0
    to demonstrate a failing test that we'll fix.
    """
    if not isinstance(n, int):
        raise TypeError("n must be an integer")
    if n < 0:
        raise ValueError("Negative input")
    if n == 0:
        return 1
    return n * factorial(n - 1)
