from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
import time
import httpx
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

# CORS settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Data models for request bodies
class AggregateRequestBody(BaseModel):
    prompts: List[Dict[str, Any]]
    input: Dict[str, Any]

# Static provider info (start with OpenAI only)
OPENAI_MODELS = [
    "gpt-4o-mini",
    "gpt-4o",
    "gpt-4.1-mini",
    "gpt-4.1",
    "gpt-3.5-turbo",
]

@app.get("/api/models")
async def get_models():
    # Only return OpenAI for now
    return {
        "providers": [
            {
                "provider": "openai",
                "name": "OpenAI",
                "models": OPENAI_MODELS,
            }
        ]
    }

async def generate_openai(model: str, prompt_data: Dict[str, Any], api_key: Optional[str]) -> Dict[str, Any]:
    key = api_key or os.getenv("OPENAI_API_KEY")
    if not key:
        return {"provider": "openai", "model": model, "error": "Missing OpenAI API key"}

    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
    }
    body = {
        "model": model,
        "messages": [
            *([{ "role": "system", "content": prompt_data.get("system") }] if prompt_data.get("system") else []),
            {"role": "user", "content": prompt_data.get("prompt", "")},
        ],
        "temperature": prompt_data.get("temperature", 0.7),
    }
    if prompt_data.get("maxTokens") is not None:
        body["max_tokens"] = prompt_data["maxTokens"]
    if prompt_data.get("topP") is not None:
        body["top_p"] = prompt_data["topP"]

    start = time.time()
    try:
        async with httpx.AsyncClient(timeout=60) as client:
            resp = await client.post(url, headers=headers, json=body)
            data = resp.json()
            if resp.status_code >= 400:
                return {
                    "provider": "openai",
                    "model": model,
                    "error": data.get("error", {}).get("message") or resp.reason_phrase,
                    "raw": data,
                    "latencyMs": int((time.time() - start) * 1000),
                }
            output = (
                data.get("choices", [{}])[0]
                .get("message", {})
                .get("content", "")
            )
            return {
                "provider": "openai",
                "model": model,
                "output": output,
                "usage": data.get("usage"),
                "raw": data,
                "latencyMs": int((time.time() - start) * 1000),
            }
    except Exception as e:
        return {"provider": "openai", "model": model, "error": str(e), "latencyMs": int((time.time() - start) * 1000)}

@app.post("/api/aggregate")
async def aggregate(request_body: AggregateRequestBody, request: Request):
    input_data = request_body.input

    if not input_data.get("prompt") or not isinstance(request_body.prompts, list) or len(request_body.prompts) == 0:
        raise HTTPException(status_code=400, detail="Invalid request")

    key_header = {
        "openai": request.headers.get("x-openai-key"),
    }

    results = []
    for cfg in request_body.prompts:
        provider = cfg.get("provider")
        model = cfg.get("model")
        if provider == "openai":
            res = await generate_openai(model, input_data, key_header.get("openai"))
            results.append(res)
        else:
            results.append({"provider": provider, "model": model, "error": "Unknown provider"})

    return {"results": results}
