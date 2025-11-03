import urllib.parse

def encodeURIComponent(s):
    # Characters that JS encodeURIComponent does *not* encode:
    # A-Z a-z 0-9 - _ . ! ~ * ' ( )
    # We pass these as the 'safe' characters to the Python quote function.
    return urllib.parse.quote(s, safe="~()*!.'")