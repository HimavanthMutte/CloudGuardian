import requests

URL = "http://localhost:9002/api/ids/log"

payloads = [
    "' OR '1'='1 --",
    "' UNION SELECT * FROM users --",
    "' OR 1=1 #"
]

for p in payloads:
    r = requests.post(URL, json={
        "ip": "192.168.1.50",
        "endpoint": "/search",
        "payload": p
    })
    print("[SQLi]", r.status_code)
