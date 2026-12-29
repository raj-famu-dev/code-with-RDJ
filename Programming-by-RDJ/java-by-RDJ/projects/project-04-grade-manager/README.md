<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Projects › Project 04 · Grade Manager</sub>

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

<img src="../../assets/modules/project-04-grade-manager.svg" alt="Grade Manager: Console grades: add, average, report. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Console grades: add, average, report*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[Run It](#-run-it) •
[Sample Run](#-sample-run) •
[Known Issues](#-known-issues) •
[Files](#-files) •
[Connect](#-lets-connect)

⬅ [Project 03](../project-03-bank-system/) · [Java Lab](../../README.md) · [Project 05](../project-05-contact-book/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🚀 Run It](#-run-it)
- [💻 Sample Run](#-sample-run)
- [🐛 Known Issues](#-known-issues)
- [🔗 Files](#-files)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/project-04-grade-manager-topics.svg" alt="Animated list of the 1 source files in project-04-grade-manager" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ✅ Completed: built and run |
| **Needs** | [`01-basics`](../../concepts/01-basics/) only: it is the capstone for that module |
| **Storage** | Parallel arrays (`names[]`, `scores[][]`), capped at 50 students, not saved between runs |
| **Folder** | `Programming-by-RDJ/java-by-RDJ/projects/project-04-grade-manager` |
| **Author** | Raj Patel (RDJ) |

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description

A console-based Java application that allows a user to manage a class of students and their academic scores across three subjects (Math, Physics, Biology). The program runs as a continuous menu-driven loop, letting the user add students, view all recorded students in a formatted table, search for a specific student, and view overall class statistics — all without ever crashing on bad input.

This project was built as a **capstone exercise for `01-basics`** — it deliberately requires combining every foundational Java concept into one working, cohesive program rather than practicing each concept in isolation.

---

## 📋 Requirements

### Functional Requirements
1. **Add Student** — capture a name and 3 subject scores; reject empty names and out-of-range/non-numeric scores without crashing
2. **View All Students** — display every student in a neatly aligned table, including their calculated average
3. **Search Student by Name** — case-insensitive lookup; show full details if found, a clear message if not
4. **Class Statistics** — show total student count, class average, top performer, and lowest performer
5. **Exit** — clean shutdown, closing any open resources

### Non-Functional Requirements
- No unhandled crashes on any bad input
- Menu must loop continuously until the user explicitly exits
- Output must be aligned/formatted, not raw unaligned print statements
- Logic must be broken into well-named methods, not crammed into `main()`

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/projects/project-04-grade-manager
javac -d out StudentGradeManager.java
java -cp out StudentGradeManager
```

`out/` is git-ignored. The menu loops until you choose option 5.

## 💻 Sample Run

Real output from a scripted run (two students, then options 2, 4 and 5):

```text
Name                Math  Science  English    Average
-------------------------------------------------------
Ada                   90       80       70      80.00
Lin                   60       70       80      70.00

--- Class Statistics ---
Total students: 2
Class average: 75.00 (Grade: C)
Top performer: Ada (80.00)
Needs support: Lin (70.00)
```

## 🐛 Known Issues

Found by me, not fixed yet, and visible in the sample run above:

- The table header and the search output print `Science` and `English`, but the subjects actually prompted for and stored are Math, Physics and Biology.
- The method is named `viewAllStrudents()` (typo).

Both are also recorded in [`StudentGradeManager.md`](./StudentGradeManager.md) under *Known Naming Note*. The Python port in [`python-by-RDJ/projects/project-01-java-ports`](../../../python-by-RDJ/projects/project-01-java-ports) uses the correct labels.

## 🔗 Files

| File | What it is |
|---|---|
| [`StudentGradeManager.java`](./StudentGradeManager.java) | The program |
| [`StudentGradeManager.md`](./StudentGradeManager.md) | Line-by-line walkthrough, self-check against the requirements, possible extensions |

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
<sub>Every file and walkthrough in this folder was written by me.</sub>

⬅ [Project 03](../project-03-bank-system/) · [Java Lab](../../README.md) · [Project 05](../project-05-contact-book/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
