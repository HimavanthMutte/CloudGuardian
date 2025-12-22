import requests

URL = "http://localhost:9002/api/ids/log"

for i in range(10):
    r = requests.post(URL, json={
        "ip": "192.168.1.70",
        "endpoint": "/login",
        "payload": f"login attempt {i}"
    })
    print("[BF]", i)
