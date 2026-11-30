## Hi, I'm Alberto Machado Domínguez

Digital marketing and account management, based in Lisbon. Advertising and PR graduate (Universidad Complutense de Madrid), with experience in paid media, content and client accounts.

I build small AI tools for the parts of marketing work that eat time: turning calls into tasks, scheduling social posts, planning budgets, finding answers in company documents. Each one has a live demo you can click in under a minute.

### At a glance

- **9 tools**, each with a live demo, open code and automated tests (158 in total), plus a small n8n workflow.
- **A person always approves.** None of them sends, posts or deletes anything on its own. They draft, you decide.
- **They work together.** [AI Front Desk](https://github.com/amachadod/ai-front-desk) is the front door: it takes an idea, checks it, and routes it to the right tool.
- **Demo data is fictional** and labelled as such. Connections to HubSpot and Upload-Post are written and documented, but not tested against live accounts yet.

### The tools

| Tool | What it does, in one line | Demo |
|---|---|---|
| **[AI Front Desk](https://github.com/amachadod/ai-front-desk)** | Request, route, approve, measure: a way for a company to adopt AI with rules, training and a dashboard | [open](https://amachadod.github.io/ai-front-desk/) |
| **[Signalpost](https://github.com/amachadod/signalpost)** | Say what to post and when; Claude drafts a native post per network, you approve in a pull request, it schedules | [open](https://amachadod.github.io/signalpost/) |
| **[Minuta](https://github.com/amachadod/minuta)** | Call notes become tasks (Linear) or CRM follow-ups (HubSpot-style) with owners and deadlines | [open](https://amachadod.github.io/minuta/) |
| **[Threadline](https://github.com/amachadod/threadline)** | Documents become a linked second brain, or a company handbook that answers with sources | [open](https://amachadod.github.io/threadline/) |
| **[Posta](https://github.com/amachadod/posta)** | Morning email briefing, tasks and reply drafts in your voice. Never sends | [open](https://amachadod.github.io/posta/) |
| **[Plano](https://github.com/amachadod/plano)** | Paid media budget forecaster for 20 markets and 6 channels | [open](https://amachadod.github.io/plano/) |
| **[AdsDetective](https://github.com/amachadod/adsdetective)** | Finds which ads keep running on Meta, a clue that they work | [open](https://amachadod.github.io/adsdetective/) |
| **[Rodaje](https://github.com/amachadod/rodaje)** | Product brief becomes a 6-scene video storyboard with one prompt per shot, a claims check and an approval step | [open](https://amachadod.github.io/rodaje/) |
| **[Pulso](https://github.com/amachadod/pulso)** | Paste Meta, Google and TikTok ad exports: CPA, ROAS, break-even and tests worth running | [open](https://amachadod.github.io/pulso/) |

### How they fit together

```
  an idea ──► AI Front Desk ──► checks it, scores it, routes it
                    │
        ┌───────────┼────────────┬─────────────┐
        ▼           ▼            ▼             ▼
     Minuta       Posta      Threadline    Signalpost
   calls→tasks  email→tasks  documents→    posts→
                + drafts     answers       scheduled

  Marketing loop: AdsDetective (research) → Plano (budget) → Rodaje (create)
                  → Signalpost (publish) → Pulso (measure) → back to Plano
```

Example week at a fictional company: a customer call goes into Minuta and becomes CRM tasks, the follow-up email is drafted in Posta, the agreed terms land in Threadline so anyone can ask about them later, and Signalpost schedules the launch posts. Every step waits for a person.

### Shared rules

- **Human approval** before anything is sent, created or scheduled.
- **Outside text is data, not instructions.** Emails, call notes and reviews cannot give orders to the AI (demos include prompt-injection examples).
- **Low confidence is flagged** "Needs review", not guessed.
- **Privacy:** sensitive details (IBANs, cards, keys, emails) are removed before the AI sees the text, and logs hold counts only.
- **Zero dependencies:** Node.js 20+, no installs.

<details>
<summary><b>More detail on each tool</b></summary>

**AI Front Desk.** People submit an AI idea in plain words; rule-based triage asks for what's missing, scores value, effort, data sensitivity and risk, spots duplicates and routes it to the right tool. A person approves with a recorded reason. Includes an adoption kit (prompt library, 40-minute training outline, one-page AI use policy) and a dashboard. `AI adoption` `AI governance` `Claude API`

**Signalpost.** Checks every post against each network's rules (length, hashtags, media) and schedules through Upload-Post only after the drafts are approved in a pull request. Includes a content calendar. `Claude API` `Upload-Post API` `GitHub Actions`

**Minuta.** Granola call notes in; Claude extracts what was agreed using a plain-English playbook per team (sales, account management, marketing, customer success, internal). Output goes to Linear or a CRM, each task with the quote that proves it. `Linear API` `HubSpot API` `Granola API` `Zapier`

**Threadline.** Reads briefs, call notes, emails or notes and builds linked Obsidian notes, with every connection backed by a quote. Handbook mode works on Notion exports, cites the page in every answer and flags out-of-date or conflicting pages. `Knowledge graphs` `Obsidian` `GitHub API`

**Posta.** Reads new email every morning, sends a briefing, turns real work into Linear tasks and drafts replies in Gmail. Treats every email as untrusted. `Gmail API` `Linear API` `OAuth 2.0`

**Plano.** Splits a budget across Meta, Google Search, YouTube, TikTok, LinkedIn and Pinterest, forecasts impressions, clicks, CPA and ROAS, and compares the same plan across countries. `Media planning` `Paid social` `JavaScript`

**AdsDetective.** Reads Meta's public Ad Library and ranks advertisers by how long their ads stay live. Also includes a research playbook for Meta, Google, TikTok and LinkedIn ad libraries. The demo uses sample data. `Meta Ad Library API` `Ad research`

**Rodaje.** Turns a product brief into six scenes with one camera move each, the product described the same way in every prompt, and a claims check (cures, guarantees, "clinically proven"). Nothing is ready until a named person approves. No video is generated. Example storyboards are hand-written, and the Claude mode has not been run against the live API. `Video prompts` `Claims review` `Claude API`

**Pulso.** Reads ad exports from Meta, Google and TikTok (including semicolon files with decimal commas), works out CPA, ROAS, AOV and break-even, and lists tests worth running with plain caveats when there is too little data. Demo data is fictional. `Paid media reporting` `CSV` `JavaScript`

**Job alerts flow.** An [n8n workflow](https://github.com/amachadod/job-alerts-flow) that reads a job feed, keeps remote roles and adds them to a Google Sheet. Designed, not yet tested with live accounts. `n8n` `Google Sheets`

</details>

### Get in touch

[albertomachdom@gmail.com](mailto:albertomachdom@gmail.com) · [LinkedIn](https://www.linkedin.com/in/alberto-machado-dom%C3%ADnguez-708290251/)
