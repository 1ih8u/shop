import re
import requests
import json

response = requests.post(
  url="https://openrouter.ai/api/v1/chat/completions",
  headers={
    "Authorization": "Bearer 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",
    "Content-Type": "application/json",
  },
  data=json.dumps({
    "model": "google/gemini-2.5-flash",
    "messages": [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": "What is in this image?"
          }
        ]
      }
    ],
    
  })
)

print(response.text)