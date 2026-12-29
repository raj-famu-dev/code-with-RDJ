<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [🧩 C Lab](../../README.md) › Concepts › Module 01 · Basics</sub>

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
<img src="../../assets/modules/01-basics-banner.svg" alt="Module 01 — C Basics: animated banner. Status: Completed." width="100%"/>

<!-- rdj:anim-banner:end -->

# Module 01 — C Basics

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-9-7C3AED?style=for-the-badge)
![C](https://img.shields.io/badge/C-C17-A8B9CC?style=for-the-badge&logo=c&logoColor=black)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)
![Type](https://img.shields.io/badge/Type-Concept%20Practice-3B82F6?style=for-the-badge)

*Compilation, types, operators, control flow, loops, arrays, strings, functions, stdio*

[Overview](#-overview) •
[Topics](#-topics) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [C Lab](../../README.md) · [Module 02](../02-pointers-and-memory/) ➡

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

<img src="../../assets/modules/01-basics-topics.svg" alt="Animated list of the 9 source files in 01-basics" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** the C compilation pipeline and the language's core: statically typed, no classes, no GC, no bounds checks. Every topic pairs with a walkthrough `.md` and contrasts with Java and Python — the two languages already in this repo — so each concept reinforces all three.

**Exit test:** explain what `gcc` does at each of its four stages; predict a program's output including its undefined behavior; explain why `int` overflow isn't an exception in C.

---

## 📚 Topics

| # | File | Concept | Status |
|---|------|---------|:---:|
| 1 | [`_1_HelloWorldAndCompilation.c`](./_1_HelloWorldAndCompilation.c) · [📝 walkthrough](./_1_HelloWorldAndCompilation.md) | The gcc pipeline (preprocess → compile → assemble → link); flags: `-std=c17 -Wall -Wextra -Wpedantic` | ✅ |
| 2 | [`_2_VariablesAndTypes.c`](./_2_VariablesAndTypes.c) · [📝 walkthrough](./_2_VariablesAndTypes.md) | Fixed-width types (`stdint.h`), `sizeof`, `limits.h`, signed vs unsigned | ✅ |
| 3 | [`_3_OperatorsAndCasting.c`](./_3_OperatorsAndCasting.c) · [📝 walkthrough](./_3_OperatorsAndCasting.md) | Integer promotion, truncation, and **signed overflow is undefined behavior** (UBSan demo) | ✅ |
| 4 | [`_4_ControlFlow.c`](./_4_ControlFlow.c) · [📝 walkthrough](./_4_ControlFlow.md) | `if`/`else`, `switch` with fall-through semantics | ✅ |
| 5 | [`_5_Loops.c`](./_5_Loops.c) · [📝 walkthrough](./_5_Loops.md) | `for`/`while`/`do-while`, `break`/`continue` | ✅ |
| 6 | [`_6_Arrays.c`](./_6_Arrays.c) · [📝 walkthrough](./_6_Arrays.md) | Fixed-size arrays, initializer lists, **no bounds checking** | ✅ |
| 7 | [`_7_StringsAndStringH.c`](./_7_StringsAndStringH.c) · [📝 walkthrough](./_7_StringsAndStringH.md) | `char` arrays and `'\0'`, `string.h`, why `gets()` is banned (and `fgets()` isn't) | ✅ |
| 8 | [`_8_FunctionsAndPrototypes.c`](./_8_FunctionsAndPrototypes.c) · [📝 walkthrough](./_8_FunctionsAndPrototypes.md) | Prototypes, pass-by-value only, the header/source split | ✅ |
| 9 | [`_9_FormattedIO.c`](./_9_FormattedIO.c) · [📝 walkthrough](./_9_FormattedIO.md) | `printf`/`scanf` specifiers, return values you must check, buffer pitfalls | ✅ |

---

## 🔧 Run It

```bash
gcc -std=c17 -Wall -Wextra -Wpedantic -O0 -g -o demo _N_Name.c && ./demo
```

---

## 📝 Status Note

Complete — 9 topics written and verified: each `.c` compiles with zero warnings (`-std=c17 -Wall -Wextra -Wpedantic`), runs with exit 0, and has a paired `.md` walkthrough. Module 02 and 05 files also verified clean under AddressSanitizer + UndefinedBehaviorSanitizer.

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

[C Lab](../../README.md) · [Module 02](../02-pointers-and-memory/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
