"""CareBridge summary endpoint — Vercel Python serverless function.

POST /api/summary with JSON {"tasks": [...], "notes": [...]}
and get back {"summary": str, "source": "live"} from Gemini
(gemini-3.5-flash-lite via the OpenAI-compatible endpoint).

The Gemini API key lives server-side only, in the GEMINI_API_KEY
environment variable. When no key is configured the function answers 501
and the app falls back to its on-device demo summary engine.

Care coordination only: the summary pulls together what the family
recorded. It is never medical advice and never invents care facts.
"""

import json
import os
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
MODEL = "gemini-3.5-flash-lite"

SYSTEM_PROMPT = (
    "You are CareBridge, a calm family care coordinator. A family caring "
    "for a loved one recorded today's care tasks and care notes. Reply "
    "with JSON ONLY, no markdown fences, no commentary. The JSON object "
    "must have: \"summary\": one calm, plain language summary of the day "
    "in 3 to 6 short sentences, covering what is done, what is still to "
    "come, and the key notes, so the whole family feels in the loop. Use "
    "only what the family recorded. Never invent medicines, doses, "
    "diagnoses or facts, never give medical advice, and end by reminding "
    "the family to confirm care decisions with the person's doctor."
)


def _read_json(handler):
    try:
        length = int(handler.headers.get("Content-Length") or 0)
    except ValueError:
        length = 0
    raw = handler.rfile.read(length) if length > 0 else b"{}"
    try:
        return json.loads(raw.decode("utf-8") or "{}")
    except (ValueError, UnicodeDecodeError):
        return None


def _send(handler, status, payload):
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)


def _extract_json(text):
    try:
        return json.loads(text)
    except ValueError:
        pass
    import re
    match = re.search(r"\{.*\}", text, re.DOTALL)
    if match:
        try:
            return json.loads(match.group(0))
        except ValueError:
            return None
    return None


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        body = _read_json(self)
        if body is None:
            _send(self, 400, {"error": {"message": "Invalid JSON body"}})
            return
        tasks = body.get("tasks") if isinstance(body.get("tasks"), list) else []
        notes = body.get("notes") if isinstance(body.get("notes"), list) else []
        task_lines = []
        for t in tasks[:30]:
            if isinstance(t, dict):
                state = "done" if t.get("done") else "still to do"
                task_lines.append(f"- {t.get('title','')} at {t.get('time','')} ({t.get('owner','')}, {state}): {t.get('detail','')}")
        note_lines = []
        for n in notes[:30]:
            if isinstance(n, dict):
                note_lines.append(f"- {n.get('author','')}: {n.get('text','')}")
        combined = "\n".join(task_lines + note_lines).strip()
        if len(combined) < 10:
            _send(self, 400, {"error": {"message": "Add at least one care task or note first"}})
            return
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not api_key:
            _send(self, 501, {"error": {"message": "Hosted AI is not configured"}})
            return
        user_text = "Today's care tasks:\n" + ("\n".join(task_lines) or "None recorded.") + "\n\nToday's care notes:\n" + ("\n".join(note_lines) or "None recorded.")
        payload = {
            "model": MODEL,
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_text[:8000]},
            ],
            "temperature": 0.5,
        }
        request = urllib.request.Request(
            GEMINI_URL,
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {api_key}",
                "x-goog-api-key": api_key,
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=30) as response:
                upstream = json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            try:
                detail = json.loads(exc.read().decode("utf-8"))
                message = detail.get("error", {}).get("message", "")
            except (ValueError, UnicodeDecodeError):
                message = ""
            _send(self, exc.code if 400 <= exc.code < 600 else 502, {"error": {"message": message or "Upstream request failed"}})
            return
        except (urllib.error.URLError, TimeoutError, OSError):
            _send(self, 502, {"error": {"message": "Upstream request failed"}})
            return
        try:
            content = upstream["choices"][0]["message"]["content"]
        except (KeyError, IndexError, TypeError):
            _send(self, 502, {"error": {"message": "Upstream returned an unexpected response"}})
            return
        data = _extract_json(content)
        summary = str(data.get("summary") or "").strip() if isinstance(data, dict) else ""
        if not summary:
            _send(self, 502, {"error": {"message": "Could not write a summary"}})
            return
        _send(self, 200, {"summary": summary[:1500], "source": "live"})

    def do_GET(self):
        _send(self, 405, {"error": {"message": "Method not allowed"}})

    def log_message(self, *args):
        pass
