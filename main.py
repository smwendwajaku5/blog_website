from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser


HOST = "127.0.0.1"
PORT = 8000
ROOT = Path(__file__).resolve().parent


class BlogRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if self.path == "/":
            self.path = "/index.html"
        super().do_GET()


if __name__ == "__main__":
    address = f"http://{HOST}:{PORT}"
    server = ThreadingHTTPServer((HOST, PORT), BlogRequestHandler)
    print(f"JobTrail is running at {address} (press Ctrl+C to stop)")
    try:
        webbrowser.open(address)
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping JobTrail.")
    finally:
        server.server_close()