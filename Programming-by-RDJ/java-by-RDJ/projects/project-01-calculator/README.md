<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Projects › Project 01 · Calculator</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="../../assets/modules/project-01-calculator.svg" alt="Console Calculator: Parse and evaluate expressions. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Spec%20Only-64748B?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Parse and evaluate expressions*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[Things to Decide and Document in the Project `.md`](#-things-to-decide-and-document-in-the-project-md) •
[Definition of Done](#-definition-of-done) •
[Possible Extensions](#-possible-extensions) •
[Connect](#-lets-connect)

[Java Lab](../../README.md) · [Project 02](../project-02-todo-app/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🔍 Things to Decide and Document in the Project `.md`](#-things-to-decide-and-document-in-the-project-md)
- [✅ Definition of Done](#-definition-of-done)
- [🚀 Possible Extensions](#-possible-extensions)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ⬜ Not started |
| **Needs** | [`01-basics`](../../concepts/01-basics/) only |
| **Folder** | `Programming-by-RDJ/java-by-RDJ/projects/project-01-calculator` |
| **Author** | Raj Patel (RDJ) |

> **Stage:** ⬜ Not started: specification only, no code yet.

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description

A menu-driven console calculator that never crashes. It is the first real program in this repo, so the goal is clean structure: small methods, safe input, and honest error messages.

## 📋 Requirements

### Functional Requirements
1. **Basic operations** — add, subtract, multiply, divide, modulus
2. **Extra operations** — power, square root, percentage
3. **Division by zero and square root of a negative number** — detected and reported, never a crash or a silent `Infinity` / `NaN`
4. **History** — keep the last 10 calculations and let the user view them
5. **Memory** — store, recall, and clear a single value
6. **Exit** — clean shutdown, `Scanner` closed

### Non-Functional Requirements
- Menu loops until the user chooses to exit
- Any non-numeric input recovers with a clear message (use the `hasNextDouble()` pattern from `project-04`)
- Each operation is its own method; `main()` only routes
- Results are formatted consistently (no `3.0000000000000004` shown to the user)

## 🔍 Things to Decide and Document in the Project `.md`
- Why `double` instead of `float` or `int`, and what happens with `0.1 + 0.2`
- How you store the 10-item history using only what `01-basics` has taught (a fixed array and a counter)
- What the program does when the history is full

## ✅ Definition of Done
- [ ] `Calculator.java` plus `Calculator.md` (full walkthrough, same format as `project-04`)
- [ ] A self-check table mapping every requirement above to the code that meets it
- [ ] Five inputs you tried that broke it, and how you fixed each
- [ ] A "Possible Extensions" section

## 🚀 Possible Extensions
- Expression parsing (`2 + 3 * 4`) with correct operator precedence
- Replace the history array with an `ArrayList` after finishing `03-collections`

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../../../../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../../RDJ-Portfolio/)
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
<sub>This is a specification. No code exists yet, and it turns ✅ only when there is a working, tested, runnable program.</sub>

[Java Lab](../../README.md) · [Project 02](../project-02-todo-app/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
