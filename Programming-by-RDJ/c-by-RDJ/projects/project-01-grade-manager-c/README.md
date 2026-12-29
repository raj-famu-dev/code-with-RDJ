<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [🧩 C Lab](../../README.md) › Projects › Project 01 · Grade Manager C</sub>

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
<!-- rdj:anim-banner:start -->
<img src="../../assets/modules/project-01-grade-manager-c-banner.svg" alt="Project 01 — Grade Manager in C: animated banner. Status: Not Started." width="100%"/>

<!-- rdj:anim-banner:end -->

# Project 01 — Grade Manager in C

![Status](https://img.shields.io/badge/Status-Not%20Started-F59E0B?style=for-the-badge)
![C](https://img.shields.io/badge/C-C17-A8B9CC?style=for-the-badge&logo=c&logoColor=black)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Application-3B82F6?style=for-the-badge)

*The Java capstone, ported to C17 with structs, malloc and file persistence*

[About](#-about) •
[Goals](#-goals) •
[Definition of Done](#-definition-of-done) •
[Planned Files](#-planned-files) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [C Lab](../../README.md) · [Project 02](../project-02-hash-table-c/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [📌 About](#-about)
- [🎯 Goals](#-goals)
- [✅ Definition of Done](#-definition-of-done)
- [📂 Planned Files](#-planned-files)
- [📝 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 📌 About

`project-04-grade-manager` in `java-by-RDJ` is the one application this repo's author wrote and debugged with no AI assistance. This project is its **C port** — same domain, same behavior, but implemented with the C toolkit: a `Student` struct, a dynamic array that grows with `realloc`, `fgets`+`sscanf` input handling, and persistence to a text file between runs.

It is deliberately the first project: it forces modules 01–04 together (types, structs, pointers, ownership, file I/O, Makefile) in one program small enough to hold in your head.

---

## 🎯 Goals

1. Menu-driven console app: add student, add grades, list, average, save, load, quit.
2. `struct Student` with a dynamic array of grades per student (flexible array member or `malloc`'d array).
3. Input validation with the safe `fgets` + `sscanf` pattern — no `scanf("%s")`, no `gets`.
4. Save/load to a text file with precise error reporting (`errno`, `perror`).
5. Every allocation's ownership documented and freed on every exit path.

---

## ✅ Definition of Done

- [ ] `make` builds with `-std=c17 -Wall -Wextra -Wpedantic`, zero warnings
- [ ] `make sanitize` builds and runs clean under ASan + UBSan (no leaks — LeakSanitizer clean)
- [ ] `make test` runs the test suite: `N checks, 0 failed`
- [ ] Data survives save → quit → relaunch → load
- [ ] `grade_manager.md` walkthrough exists, with a session transcript copied from a real run
- [ ] No global mutable state except the documented singletons (if any)

---

## 📂 Planned Files

| File | Purpose |
|---|---|
| `grade_manager.h` | Struct definitions, function prototypes, documentation of ownership rules |
| `grade_manager.c` | Implementation |
| `main.c` | Menu loop, argument parsing |
| `tests.c` | Test harness (`N checks, 0 failed` style) |
| `Makefile` | `make`, `make test`, `make sanitize`, `make clean` |
| `grade_manager.md` | Line-by-line walkthrough with real session transcript |

---

## 📝 Status Note

Starter only — README and definition of done written; no code. Depends on modules 01–04. Authorship will be disclosed per file when written.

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
<sub>Completed means written, run and explained in a walkthrough.</sub>

[C Lab](../../README.md) · [Project 02](../project-02-hash-table-c/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
