import requests

URL = "http://localhost:9002/api/ids/log"

payloads = [
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>"
]

for p in payloads:
    r = requests.post(URL, json={
        "ip": "192.168.1.60",
        "endpoint": "/profile",
        "payload": p
    })
    print("[XSS]", r.status_code)
