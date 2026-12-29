<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [🧩 C Lab](../../README.md) › Concepts › Module 04 · Files and Systems</sub>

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
<img src="../../assets/modules/04-files-and-systems-banner.svg" alt="Module 04 — Files &amp; Systems: animated banner. Status: Completed." width="100%"/>

<!-- rdj:anim-banner:end -->

# Module 04 — Files & Systems

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![C](https://img.shields.io/badge/C-C17-A8B9CC?style=for-the-badge&logo=c&logoColor=black)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Concept%20Practice-3B82F6?style=for-the-badge)

*stdio file I/O, binary formats, errors, argv, the preprocessor, make*

[Overview](#-overview) •
[Topics](#-topics) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 03](../03-structs-and-modularity/) · [C Lab](../../README.md) · [Module 05](../05-data-structures-in-c/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [📚 Topics](#-topics)
- [🔧 Run It](#-run-it)
- [📝 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/04-files-and-systems-topics.svg" alt="Animated list of the 8 source files in 04-files-and-systems" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** programs that survive a restart. `stdio`'s buffered file model, text vs binary modes, error handling through `errno` and return codes (C has no exceptions), command-line arguments, the preprocessor (macros done safely), and building multi-file projects with `make`. This module is what makes `project-01-grade-manager-c` possible — persistence, arguments and a build.

**Exit test:** write a program that reads a CSV file, reports each failure mode precisely (missing file, bad line, short line), writes a corrected binary file, and builds with a Makefile exposing `make`, `make test` and `make sanitize`.

---

## 📚 Topics

| # | File | Concept | Status |
|---|------|---------|:---:|
| 1 | [`_1_FileOpenAndClose.c`](./_1_FileOpenAndClose.c) · [📝 walkthrough](./_1_FileOpenAndClose.md) | `fopen`/`fclose`, modes (`r`, `w`, `a`, `b`), checking for failure | ✅ |
| 2 | [`_2_TextIO.c`](./_2_TextIO.c) · [📝 walkthrough](./_2_TextIO.md) | `fgets` + `sscanf` (the safe pattern), `fprintf`, buffering | ✅ |
| 3 | [`_3_BinaryIO.c`](./_3_BinaryIO.c) · [📝 walkthrough](./_3_BinaryIO.md) | `fread`/`fwrite`, struct packing, endianness, magic headers | ✅ |
| 4 | [`_4_ErrnoAndExitCodes.c`](./_4_ErrnoAndExitCodes.c) · [📝 walkthrough](./_4_ErrnoAndExitCodes.md) | `errno`, `perror`/`strerror`, exit codes as the CLI contract | ✅ |
| 5 | [`_5_CommandLineArguments.c`](./_5_CommandLineArguments.c) · [📝 walkthrough](./_5_CommandLineArguments.md) | `argc`/`argv`, option parsing, stdin/stdout as files | ✅ |
| 6 | [`_6_PreprocessorAndMacros.c`](./_6_PreprocessorAndMacros.c) · [📝 walkthrough](./_6_PreprocessorAndMacros.md) | `#define` pitfalls, `#ifdef`, include guards, `static inline` in headers | ✅ |
| 7 | [`_7_MakeAndBuilds.c`](./_7_MakeAndBuilds.c) · [📝 walkthrough](./_7_MakeAndBuilds.md) | A real Makefile: targets, dependencies, `make clean` (matching `cpp-by-RDJ` projects) | ✅ |
| 8 | [`_8_FlexibleArrayMembers.c`](./_8_FlexibleArrayMembers.c) · [📝 walkthrough](./_8_FlexibleArrayMembers.md) | The `struct { size_t n; T data[]; }` pattern for malloc'd records | ✅ |

---

## 🔧 Run It

```bash
gcc -std=c17 -Wall -Wextra -Wpedantic -O0 -g -o demo _N_Name.c && ./demo
make && ./demo        # topic 7 onward
```

---

## 📝 Status Note

Complete — 8 topics written and verified. The Makefile in topic 7 mirrors `cpp-by-RDJ`'s projects (`make -f _7_Makefile`, `test`, `sanitize`, `clean`) so the two labs feel like one system.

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

⬅ [Module 03](../03-structs-and-modularity/) · [C Lab](../../README.md) · [Module 05](../05-data-structures-in-c/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
