#!/home/abe/openai-env/bin/python
import sys
from openai import OpenAI

client = OpenAI()  # reads OPENAI_API_KEY from the environment
reply = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": " ".join(sys.argv[1:]) or "Hello"}],
)
print(reply.choices[0].message.content)
