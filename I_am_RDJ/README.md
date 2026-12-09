<!-- rdj:topbar:start -->
<div align="center">

<sub>🏠 [Home](../README.md) › 🪪 I am RDJ</sub>

[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/banner.svg" alt="I am RDJ, RAJ PATEL: an animated banner where the handle RDJ alternates with the full name" width="100%"/>

<br/>

![Type](https://img.shields.io/badge/Type-Interactive%20Web%20Component-7C3AED?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20JS-0EA5E9?style=for-the-badge)
![Dependencies](https://img.shields.io/badge/Dependencies-0-22C55E?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live%20Component-22C55E?style=for-the-badge)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)

*RDJ is the handle. Raj Patel is the person.*

[Overview](#-overview) •
[What It Does](#-what-it-does) •
[Run It](#-run-it-locally) •
[Customize](#-customize-it) •
[Structure](#-structure) •
[Connect](#-lets-connect)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [✨ What It Does](#-what-it-does)
- [▶️ Run It Locally](#-run-it-locally)
- [🛠️ Customize It](#-customize-it)
- [📁 Structure](#-structure)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 🎯 Overview

`I_am_RDJ` is a one-screen identity page. It opens on **I am RDJ**, then the handle scrambles and decodes into my full name, **RAJ PATEL**. Click the name (or press `Space`) to flip between the two. It is the short version of who I am, and the first place to send someone who only has a minute; the full story lives in [`RDJ-Portfolio`](../RDJ-Portfolio).

## ✨ What It Does

| Feature | Detail |
|---|---|
| 🔤 **Decode animation** | `RDJ` scrambles through random glyphs and resolves, letter by letter, into `RAJ PATEL` |
| 🖱️ **Flip on demand** | Click the name, press `Space` or `Enter`, or use the button to switch back and forth |
| 🧊 **3D tilt** | The name leans toward your pointer on devices that have one |
| 🌧️ **Glyph rain** | A quiet background of the letters `R A J P A T E L` drifting down |
| 📇 **Quick facts** | Field of study, location, stack and availability at a glance |
| 📬 **One-click contact** | Email, LinkedIn, GitHub, Instagram and the full portfolio |
| ♿ **Accessible** | Screen readers get a fixed label, `prefers-reduced-motion` turns animation off, and everything works from the keyboard |

## ▶️ Run It Locally

No install and no build step.

```bash
# Option 1: open the file directly
open I_am_RDJ/index.html            # macOS
xdg-open I_am_RDJ/index.html        # Linux
start I_am_RDJ\index.html           # Windows

# Option 2: serve it
cd I_am_RDJ && python3 -m http.server 8000   # then visit http://localhost:8000
```

## 🛠️ Customize It

- **Change the two strings:** edit `SHORT` and `FULL` at the top of [`app.js`](./app.js).
- **Change the facts and links:** edit the `facts` list and `links` nav in [`index.html`](./index.html).
- **Change the glyph rain:** the letters come from the string `"RAJPATEL"` in `app.js`; replace it with any text.
- **Publish it:** with GitHub Pages enabled for the repository, it is served at `/I_am_RDJ/`.

## 📁 Structure

```text
I_am_RDJ/
├── index.html         the page
├── style.css          theme, layout, motion rules
├── app.js             decode animation, tilt, glyph rain
└── assets/banner.svg  animated README banner
```

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../RDJ-Portfolio/)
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
<sub>Status: live component. Nothing on this page claims more than the rest of the repository does.</sub>

[⬅ Back to the repository](../README.md) · [Portfolio](../RDJ-Portfolio/README.md) · [Java Lab](../java-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../LICENSE).

</div>
<!-- rdj:footer:end -->
