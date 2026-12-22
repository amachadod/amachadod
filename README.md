## Alberto Machado Domínguez

**Digital Marketing | Account Management | AI Creative & Automation**

[Email](mailto:albertomachdom@gmail.com) · [LinkedIn](https://www.linkedin.com/in/alberto-machado-dom%C3%ADnguez-708290251/) · [albertomachado.com](https://albertomachado.com)

<a href="video/showreel.mp4"><img src="video/showreel.gif" width="100%" alt="A 28-second animation. A tin of tea travels through one product launch and seven tools: AdsDetective for research, Plano for budget, Rodaje for video, Signalpost for publishing, Recado for email, Barrio for community and Pulso for results. Then Minuta and Posta for client work."></a>

I plan and read paid media, keep client work organised, film and edit, and use AI to make the slow parts faster. These are the tools I built for that. Each has a demo you can click in under a minute.

### One launch, start to finish

| Step | Tool | What it does | Demo |
|---|---|---|---|
| Research | **[AdsDetective](https://github.com/amachadod/adsdetective)** | See which competitor ads keep running | [open](https://amachadod.github.io/adsdetective/) |
| Budget | **[Plano](https://github.com/amachadod/plano)** | Forecast what a budget buys in 20 markets and 6 channels | [open](https://amachadod.github.io/plano/) |
| Create | **[Rodaje](https://github.com/amachadod/rodaje)** | Turn a brief into a video plan: what to film, what to generate with AI | [open](https://amachadod.github.io/rodaje/) |
| Publish | **[Signalpost](https://github.com/amachadod/signalpost)** | Plan a week of posts, written for each network | [open](https://amachadod.github.io/signalpost/) |
| Email | **[Recado](https://github.com/amachadod/recado)** | Plan email flows and see what one customer would really receive | [open](https://amachadod.github.io/recado/) |
| Community | **[Barrio](https://github.com/amachadod/barrio)** | Sort comments by urgency and answer in English, Spanish and Portuguese | [open](https://amachadod.github.io/barrio/) |
| Measure | **[Pulso](https://github.com/amachadod/pulso)** | Read Meta, Google and TikTok exports and find what paid off | [open](https://amachadod.github.io/pulso/) |

### Client work

| Tool | What it does | Demo |
|---|---|---|
| **[Minuta](https://github.com/amachadod/minuta)** | Turn call notes into tasks with owners and deadlines | [open](https://amachadod.github.io/minuta/) |
| **[Posta](https://github.com/amachadod/posta)** | Turn an inbox into a morning briefing and reply drafts | [open](https://amachadod.github.io/posta/) |

### What they have in common

- **AI drafts, a person decides.** Nothing is sent, posted or deleted without approval.
- **When unsure, they ask.** Unclear cases go to a person instead of being guessed.
- **Honest demos.** The brands and data are fictional and labelled. The live connections (Meta, Gmail, Linear, HubSpot, Upload-Post) are written but not yet tested with real accounts.

**Also here:** [Threadline](https://github.com/amachadod/threadline) (documents that answer questions with sources), [AI Front Desk](https://github.com/amachadod/ai-front-desk) (how a company can adopt AI safely) and a [job alerts workflow](https://github.com/amachadod/job-alerts-flow) for n8n, not yet run live.

<details>
<summary><b>More detail on each tool</b></summary>

**Technical notes.** Plain JavaScript on Node.js 20+, no dependencies to install. Tools treat outside text as data, not instructions, and the demos include prompt-injection examples to show it. Logs keep counts only, never content. 203 automated tests across ten tools run on every change. The video at the top is drawn by code from [one file](video/tools.json), so it updates when the tools do.

**AI Front Desk.** People submit an AI idea in plain words; rule-based triage asks for what's missing, scores value, effort, data sensitivity and risk, spots duplicates and routes it to the right tool. A person approves with a recorded reason. Includes an adoption kit (prompt library, 40-minute training outline, one-page AI use policy) and a dashboard. `AI adoption` `AI governance` `Claude API`

**Signalpost.** Checks every post against each network's rules (length, hashtags, media) and schedules through Upload-Post only after the drafts are approved in a pull request. Includes a content calendar. `Claude API` `Upload-Post API` `GitHub Actions`

**Minuta.** Granola call notes in; Claude extracts what was agreed using a plain-English playbook per team (sales, account management, marketing, customer success, internal). Output goes to Linear or a CRM, each task with the quote that proves it. `Linear API` `HubSpot API` `Granola API` `Zapier`

**Threadline.** Reads briefs, call notes, emails or notes and builds linked Obsidian notes, with every connection backed by a quote. Handbook mode works on Notion exports, cites the page in every answer and flags out-of-date or conflicting pages. `Knowledge graphs` `Obsidian` `GitHub API`

**Posta.** Reads new email every morning, sends a briefing, turns real work into Linear tasks and drafts replies in Gmail. Treats every email as untrusted. `Gmail API` `Linear API` `OAuth 2.0`

**Plano.** Splits a budget across Meta, Google Search, YouTube, TikTok, LinkedIn and Pinterest, forecasts impressions, clicks, CPA and ROAS, and compares the same plan across countries. `Media planning` `Paid social` `JavaScript`

**AdsDetective.** Reads Meta's public Ad Library for any market and ranks advertisers by how long their ads stay live. The connection has not been run with live Meta data yet. Also includes a research playbook for Meta, Google, TikTok and LinkedIn ad libraries. The demo uses sample data. `Meta Ad Library API` `Ad research`

**Rodaje.** Turns a product brief into six scenes and says which ones to film with a real camera and which can be generated with AI. Filmed scenes become a shoot list with lens, support and frame rate; generated ones get a prompt with the product locked. Includes a claims check. No video is generated, and the Claude mode has not been run against the live API. `Filmmaking` `AI video` `Claims review`

**Recado.** Plans welcome, cart, order and after-purchase emails, checks each one (claims, consent, links, footer), and plays one customer's timeline to show what is sent and what is held back. Also works out if a list is big enough for an A/B test. Not connected to Klaviyo or HubSpot. `Email marketing` `CRM` `A/B testing`

**Barrio.** Sorts comments by urgency in English, Spanish and Portuguese, drafts replies only from approved answers, hides personal data and writes the community report. Not connected to any network: comments come in as a file. `Community management` `Customer support` `Multilingual`

**Pulso.** Reads ad exports from Meta, Google and TikTok (including semicolon files with decimal commas), works out CPA, ROAS, AOV and break-even, and lists tests worth running with plain caveats when there is too little data. Demo data is fictional. `Paid media reporting` `CSV` `JavaScript`

**Job alerts flow.** An [n8n workflow](https://github.com/amachadod/job-alerts-flow) that reads a job feed, keeps remote roles and adds them to a Google Sheet. Designed, not yet tested with live accounts. `n8n` `Google Sheets`

</details>

### Get in touch

[albertomachdom@gmail.com](mailto:albertomachdom@gmail.com) · [LinkedIn](https://www.linkedin.com/in/alberto-machado-dom%C3%ADnguez-708290251/)
