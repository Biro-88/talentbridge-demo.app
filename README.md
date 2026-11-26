# TalentBridge — Skills Have No Borders

**ILO Mini-Hackathon 2026 | Unlocking Displaced Talent: Pathways for Skilled Refugees**

TalentBridge is a responsive, front-end demonstration platform designed to help skilled displaced people make their experience visible and explore pathways to decent work. It brings together a portable skills profile, credential evidence, work-readiness guidance, opportunity discovery, mentorship and learning resources.

## Put it live (free, about 5 minutes)

All files are static, so any static host works. Upload every file in this folder (`index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`).

- **Netlify Drop:** go to app.netlify.com/drop and drag the folder in. You get a public link at once.
- **GitHub Pages:** put these files at the top level of a repository (not inside another folder), push, then open Settings > Pages and choose the main branch and the root folder. Your link will look like username.github.io/repository-name/.
- **Cloudflare Pages:** create a project and upload the folder.

All three give you HTTPS, which lets people **install TalentBridge on a phone** and keep using it **offline**. After you change a file, upload again; the app picks up updates the next time it is opened online.

To test on your computer, open the folder in VS Code and use **Live Server** on `index.html`. Opening `index.html` directly also works, without offline install.

## Help built into the app

- A **quick tour** opens on a person's first visit. The **? Quick tour** button reopens it at any time.
- **Getting started** on the Overview lists five next steps and ticks them off automatically.
- Every page has a **How to use this page** note.
- **Settings** lets people make text larger, download their data or reset the demo.
- Works on phones and laptops, with keyboard navigation, a skip link and visible focus.

## Main features

- **Overview:** greeting, live progress cards and the Getting started list.
- **Talent Passport:** editable profile (name, headline, location, languages, experience, summary), copy summary, print or save as PDF.
- **Skills & credentials:** add skills with quick suggestions, list evidence file names, remove either.
- **Work readiness:** checklist with saved progress and official information links.
- **Find opportunities:** search, filters, saved-only view, details and a demo application you can undo.
- **Mentorship:** request or cancel a demo connection.
- **Learning hub:** tick modules to track progress.
- **Impact:** explains the contribution to SDGs 4, 8, 10, 16 and 17.

## Technology

- HTML5
- CSS3 (responsive layouts and mobile navigation)
- Vanilla JavaScript
- Browser `localStorage` for demonstration state
- Web app manifest and service worker (install and offline use)

## Demo interactions

Try these during a presentation:

1. Take the quick tour, then add a new skill under **Skills & credentials**.
2. Select a local file in the evidence area. The app stores only its file name in browser storage; it does not upload the file.
3. Tick items in the **Work readiness** checklist.
4. Search and filter sample opportunities.
5. Save a role, open its details and record a demo application.
6. Send a demo mentorship request.
7. Refresh the browser to see locally saved changes persist.

## Important limitations and responsible-use notes

This submission is a **front-end prototype**, not a production employment or case-management service.

- All candidate, mentor, organization and opportunity records are illustrative demo data. The listed roles are not live vacancies and no employer is contacted.
- The profile is a sample profile. A match percentage is an illustrative UI indicator, not an automated hiring decision.
- Selecting a file adds its name to the local page only. The file is not uploaded, verified or transmitted.
- Uploaded or user-provided evidence must never be described as officially verified. A real verification workflow requires authorized institutions and documented consent.
- Work-readiness content is general signposting, not legal advice. Requirements depend on the person's circumstances and may change. Users should consult official government sources or qualified legal advisers.
- Impact figures are illustrative design indicators, not measured outcomes or beneficiary counts.
- Browser localStorage is not suitable for storing sensitive personal data. A production implementation needs secure authentication, role-based access, encryption, consent controls, data minimization, retention/deletion processes and security testing.

## Suggested showcase narrative (2–3 minutes)

1. **The challenge:** skilled displaced people can face barriers when qualifications are difficult to recognize, work rules are complex, and local networks are limited.
2. **The response:** TalentBridge gives people a portable way to communicate skills and experience, while connecting them to practical guidance, learning, mentors and opportunities.
3. **Demonstrate the journey:** open the Talent Passport, add a skill, review the readiness checklist, filter opportunities, save a role and request a mentor connection.
4. **The impact:** explain how the design supports SDG 4 (Quality Education), SDG 8 (Decent Work), SDG 10 (Reduced Inequalities), SDG 16 (Strong Institutions) and SDG 17 (Partnerships).
5. **The next phase:** integrate trusted credential assessors, country-specific official guidance, verified employers, secure candidate consent and real mentorship/fellowship partners.

## Project structure

```text
TalentBridge/
├── index.html
├── styles.css
├── app.js
├── sw.js
├── manifest.webmanifest
├── icon.svg
└── README.md
```

## Before production

A production release should add a backend (for example, PostgreSQL/Supabase), secure authentication, server-side authorization and audit logs, private document storage, an explicit consent and sharing model, verified employer onboarding, approved credential-verification partners, maintained jurisdiction-specific legal resources, accessibility testing and privacy/security review.
