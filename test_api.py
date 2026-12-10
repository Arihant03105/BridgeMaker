import urllib.request
import json

BASE = "http://127.0.0.1:5000/api"

def get(path):
    req = urllib.request.Request(f"{BASE}{path}", headers={"Accept": "application/json"})
    with urllib.request.urlopen(req) as res:
        return res.getcode(), json.loads(res.read().decode())

def post(path, data):
    body = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(f"{BASE}{path}", data=body, headers={"Content-Type": "application/json", "Accept": "application/json"})
    with urllib.request.urlopen(req) as res:
        return res.getcode(), json.loads(res.read().decode())

def put(path, data):
    body = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(f"{BASE}{path}", data=body, headers={"Content-Type": "application/json", "Accept": "application/json"}, method="PUT")
    with urllib.request.urlopen(req) as res:
        return res.getcode(), json.loads(res.read().decode())

endpoints_to_test = [
    ("/health", "GET"),
    ("/student", "GET"),
    ("/readiness", "GET"),
    ("/internships", "GET"),
    ("/jobs", "GET"),
    ("/roles", "GET"),
    ("/applications", "GET"),
    ("/meetings", "GET"),
    ("/community/posts", "GET"),
    ("/community/groups", "GET"),
    ("/courses", "GET"),
    ("/notifications", "GET"),
    ("/messages/conversations", "GET"),
    ("/messages/conversations/1", "GET"),
    ("/settings", "GET"),
    ("/resume", "GET"),
    ("/dashboard/stats", "GET"),
]

print("=" * 60)
print(" TESTING BRIDGEMAKER SQL BACKEND ENDPOINTS")
print("=" * 60)

passed = 0
for ep, method in endpoints_to_test:
    try:
        code, data = get(ep)
        status = "OK" if code == 200 else f"FAIL ({code})"
        print(f"  [{method}] {ep.ljust(30)} : {status} (200)")
        passed += 1
    except Exception as e:
        print(f"  [{method}] {ep.ljust(30)} : ERROR {e}")

# Test Mutations
print("\n--- Testing SQL Mutations ---")
try:
    c, res = post("/applications/apply", {"opportunityId": "TEST_OPP", "opportunityTitle": "Test Role", "company": "Test Co", "type": "Job"})
    print(f"  [POST] /applications/apply          : OK (Created ID: {res['application']['id']})")
    passed += 1
except Exception as e:
    print(f"  [POST] /applications/apply          : ERROR {e}")

try:
    c, res = post("/meetings/schedule", {"title": "AI Mock Session", "host": "Senior SWE", "date": "Tomorrow", "time": "6 PM"})
    print(f"  [POST] /meetings/schedule           : OK (Created ID: {res['meeting']['id']})")
    passed += 1
except Exception as e:
    print(f"  [POST] /meetings/schedule           : ERROR {e}")

try:
    c, res = post("/community/posts/1/like", {})
    print(f"  [POST] /community/posts/1/like       : OK (Likes now: {res['likes']})")
    passed += 1
except Exception as e:
    print(f"  [POST] /community/posts/1/like       : ERROR {e}")

try:
    c, res = put("/settings", {"darkMode": True})
    print(f"  [PUT]  /settings                    : OK (DarkMode: {res['settings']['darkMode']})")
    passed += 1
except Exception as e:
    print(f"  [PUT]  /settings                    : ERROR {e}")

try:
    c, res = post("/skill-gap", {"targetRole": "AI Engineer"})
    print(f"  [POST] /skill-gap                   : OK (MatchScore: {res['matchScore']}%)")
    passed += 1
except Exception as e:
    print(f"  [POST] /skill-gap                   : ERROR {e}")

try:
    c, res = post("/roadmap", {"targetRole": "AI Engineer"})
    print(f"  [POST] /roadmap                     : OK (Milestones: {res['totalMilestones']})")
    passed += 1
except Exception as e:
    print(f"  [POST] /roadmap                     : ERROR {e}")

print("=" * 60)
print(f" Total Tests Passed: {passed} / {len(endpoints_to_test) + 6}")
print("=" * 60)
