<!-- rdj:topbar:start -->
<div align="center">

<sub>🏠 [Home](../README.md) › 🎨 Portfolio</sub>

[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](./)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/banner.svg" alt="RDJ-Portfolio: an interactive résumé, skills and every lab in the repo, with honest statuses" width="100%"/>

<br/>

![Type](https://img.shields.io/badge/Type-Interactive%20Web%20Component-7C3AED?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20JS-0EA5E9?style=for-the-badge)
![Dependencies](https://img.shields.io/badge/Dependencies-0-22C55E?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live%20Component-22C55E?style=for-the-badge)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)

*One page that holds my résumé, my skills and the evidence behind them*

[Overview](#-overview) •
[Features](#-features) •
[Run It](#-run-it-locally) •
[Publish It](#-publish-it-on-github-pages) •
[Update It](#-update-the-content) •
[Structure](#-structure) •
[Honesty Rules](#-honesty-rules) •
[Connect](#-lets-connect)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [▶️ Run It Locally](#-run-it-locally)
- [🌐 Publish It on GitHub Pages](#-publish-it-on-github-pages)
- [🛠️ Update the Content](#-update-the-content)
- [📁 Structure](#-structure)
- [🧾 Honesty Rules](#-honesty-rules)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 🎯 Overview

`RDJ-Portfolio` is a dependency-free web page that presents **everything on my résumé** next to **everything in this repository**: skills, work experience, education, certifications, six résumé projects, sixteen repository labs with their real status, and the 12-month roadmap. It is built with plain HTML, CSS and JavaScript, so it opens straight from disk and needs no build step.

It uses the same navy, cyan, violet and pink theme as every banner in the repository, and it is one of the places a recruiter can reach me in one click: email, LinkedIn, GitHub and Instagram are all on the page.

## ✨ Features

| Feature | What it does |
|---|---|
| 🕸️ **Live network hero** | A particle network that reacts to the cursor, with a typewriter that cycles through my focus areas |
| 🔢 **Animated stats** | Counters for GPA, experience and repo size, each sourced from the résumé or counted from the repo |
| 🧩 **Filterable skills** | Category chips, live search, level pips and a link to the code that backs a skill |
| ⏱️ **Experience timeline** | Four Walmart Canada roles that expand to show the details |
| 🗂️ **Two project shelves** | "From my résumé" and "In this repository", with tag filters, a status filter and search |
| 🧾 **Transparency bar** | Shows how many code files I wrote myself and how many were written with Claude, matching the root README |
| 🎓 **Education explorer** | FAMU term grades and the three Sheridan years on tabs |
| 🧭 **Roadmap tracker** | The 12-month targets, all unchecked until there is proof |
| ⌨️ **Command palette** | `Ctrl` or `⌘` + `K` to jump anywhere, copy my email or toggle the theme |
| 💻 **In-page terminal** | Press the backtick key, then try `help`, `projects repo` or `sudo hire-me` |
| ✉️ **Contact form** | Builds a ready-to-send email in your own mail app. No server, no tracking |
| 🌗 **Light and dark themes** | Remembers your choice; prints cleanly as a one-page résumé view |
| ♿ **Accessible by design** | Skip link, keyboard navigation, ARIA states, and `prefers-reduced-motion` support |

## ▶️ Run It Locally

No install. Pick one:

```bash
# Option 1: just open the file
open RDJ-Portfolio/index.html          # macOS
xdg-open RDJ-Portfolio/index.html      # Linux
start RDJ-Portfolio\index.html         # Windows

# Option 2: serve it (any static server works)
cd RDJ-Portfolio
python3 -m http.server 8000            # then visit http://localhost:8000
```

## 🌐 Publish It on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and the `/ (root)` folder, then save.
3. After a minute the page is live at `https://raj-famu-dev.github.io/code-with-RDJ/RDJ-Portfolio/`.

Add that URL to the LinkedIn "Featured" section and the GitHub profile so visitors land here first.

## 🛠️ Update the Content

Everything on the page comes from one file, [`js/data.js`](./js/data.js). To change anything, edit that file and refresh:

- **New project or lab:** add an object to `resumeProjects` or `repoProjects`.
- **New skill:** add an item to `skills.items`.
- **Status changes:** update `status` and `statusLabel` on a repo project, the same way the folder README changes.
- **Roadmap target proven:** set `done: true` on that item and add the proof link to the repo README.

## 📁 Structure

```text
RDJ-Portfolio/
├── index.html        page skeleton and meta tags
├── css/style.css     theme, layout, light and dark modes, print styles
├── js/data.js        ALL content: résumé, projects, education, roadmap
├── js/app.js         rendering, particle network, palette, terminal, form
└── assets/banner.svg animated README banner
```

## 🧾 Honesty Rules

This page follows the same rules as the rest of the repository.

- **Statuses mirror the folder READMEs.** Completed, Spec only, Concept only and Queued mean exactly what they mean there.
- **Authorship is shown.** The transparency bar and the "Written by me" and "Written with Claude" badges match the root README's integrity section.
- **Résumé projects are labelled as such.** They are not stored in this repository, so they carry no link.
- **Skill levels are self-rated.** Expert, Proficient and Familiar are the levels on my résumé, and the page says so.
- **No phone number.** Contact is by email, LinkedIn, GitHub or Instagram only.

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](./)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=for-the-badge&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=for-the-badge&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=for-the-badge&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=for-the-badge&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<details>
<summary><b>✉️ Not sure what to write? Click for a pre-filled email</b></summary>

<br/>

[💼 Internship or job opportunity](mailto:raj2.patel@famu.edu?subject=Opportunity%20for%20Raj%20Patel%20%28RDJ%29&body=Hi%20Raj%2C%0A%0AI%20came%20across%20your%20code-with-RDJ%20repository%20and%20would%20like%20to%20talk%20about%20a%20role.%0A%0ACompany%20%2F%20team%3A%0ARole%3A%0ABest%20way%20to%20reach%20me%3A%0A%0AThanks%21) · [🤝 Project collaboration](mailto:raj2.patel@famu.edu?subject=Let%27s%20build%20something%20together&body=Hi%20Raj%2C%0A%0AI%20have%20a%20project%20idea%20I%20think%20you%27d%20enjoy.%0A%0AWhat%20it%20is%3A%0AWhere%20you%20could%20help%3A%0A%0AThanks%21) · [💬 Feedback on this repo](mailto:raj2.patel@famu.edu?subject=Feedback%20on%20code-with-RDJ&body=Hi%20Raj%2C%0A%0AI%20was%20reading%20your%20repository%20and%20wanted%20to%20share%20some%20feedback.%0A%0APage%20%2F%20module%3A%0AFeedback%3A%0A%0AThanks%21) · [👋 Just saying hi](mailto:raj2.patel@famu.edu?subject=Hi%20Raj%21&body=Hi%20Raj%2C%0A%0AJust%20wanted%20to%20say%20hello.%0A)

<sub>Each link opens your mail app with a subject and a short template, addressed to raj2.patel@famu.edu.</sub>

</details>

<sub>⭐ If this lab helped you, a star on the [repository](https://github.com/raj-famu-dev/code-with-RDJ) helps others find it.</sub>

<!-- rdj:keep:start -->
<sub>Status: live component. The content is as accurate as the résumé and the folder READMEs it is built from.</sub>

[⬅ Back to the repository](../README.md) · [Java Lab](../java-by-RDJ/README.md) · [Python Lab](../python-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../LICENSE).

</div>
<!-- rdj:footer:end -->
