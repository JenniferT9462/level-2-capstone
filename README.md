# Tony's Art Studio

A one-page website for a painting studio in Baton Rouge with an AI helper that answers questions about the studio.

- **Live Site:** [Tony's Art Studio](https://jennifert9462.github.io/level-2-capstone/)
- **Repo:** [github.com/JenniferT9462/level-2-capstone](https://github.com/JenniferT9462/level-2-capstone)

![Tony's Art Studio home page](images/hero.png)

## Theme

Tony's Art Studio sells original oil paintings and runs painting classes for adults and kids.
The page shows:

- 4 paintings for sale with prices and sizes.
- 4 painting classes for kids and adults.
- Studio hours and location.
- A chatbot helper that answers questions about the studio information.

## How the chatbot works

1. The user asks a question and click **Ask Us**.
2. `script.js` sends the question and system prompt to the **proxy-key** server on Render.
3. *proxy-key* adds my Gemini key and asks Gemini.
4. The answer comes back and shows up in the message bubble. 

> My API key is not in my repo. It lives only on Render.

## System Prompt

- Answers **only** questions about Tony's Art Studio.
- Use only facts that I gave it, never makes up prices or locations. 
- Politely says no to anything else. 

## My Challenges

| Challenge | What it does | Where the code is |
| --- | --- | --- |
| A | Builds product cards w/JS | `showProducts(list){...}` |
| H | Quick questions | Event listeners at the bottom of `script.js` | 

## Built with

- HTML
- Tailwind CSS
- JavaScript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini

## What I Learned

How to keep an API key out of my code using a proxy server.
How to give my chatbot rules, using a system prompt. 
















