<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 04 · Exceptions</sub>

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

<img src="../../assets/modules/04-exceptions.svg" alt="Exceptions: try, catch, finally, custom exceptions. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*try, catch, finally, custom exceptions*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Traps to Hit on Purpose](#-traps-to-hit-on-purpose) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 03](../03-collections/) · [Java Lab](../../README.md) · [Module 05](../05-multithreading/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [📚 Topics](#-topics)
- [📖 Concept Notes](#-concept-notes)
- [🪤 Traps to Hit on Purpose](#-traps-to-hit-on-purpose)
- [🧪 Exit Test](#-exit-test)
- [🚀 Run It](#-run-it)
- [🧾 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/04-exceptions-topics.svg" alt="Animated list of the 8 source files in 04-exceptions" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: NOW.** Project 03 (bank system) cannot be built properly without this.

Convention: one `_N_Name.java` plus one `_N_Name.md` per topic.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** `_1`'s `.java` is my own code; every file was compiled, run and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_ExceptionHandlingBasics` | try / catch / finally, multi-catch, `throw` basics. **`.java` is your own code** | ✅ |
| 2 | `_2_CheckedVsUnchecked` | What does the compiler force on you, and why was the line drawn there? | ✅ |
| 3 | `_3_ThrowAndThrows` | Declaring vs triggering; how an exception travels up the call stack | ✅ |
| 4 | `_4_CustomExceptions` | When to extend `Exception` vs `RuntimeException`; adding fields like an error code | ✅ |
| 5 | `_5_TryWithResources` | `AutoCloseable`, close order, suppressed exceptions | ✅ |
| 6 | `_6_ExceptionChaining` | Wrapping with a cause, `getCause()`, why dropping the cause loses the real bug | ✅ |
| 7 | `_7_FinallyGotchas` | What happens if `finally` contains a `return`, or itself throws? | ✅ |
| 8 | `_8_ExceptionsCapstone` | Validated input pipeline with a custom exception hierarchy | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Exception Handling Basics

An exception is an unexpected event that disrupts normal program flow. Without handling, it crashes the program. `try`/`catch`/`finally` lets the program respond instead of dying.

📄 [`_1_ExceptionHandlingBasics.java`](./_1_ExceptionHandlingBasics.java) · 📝 [walkthrough](./_1_ExceptionHandlingBasics.md)

### 2. Checked Vs Unchecked

Java splits exceptions into **checked** (the compiler forces you to handle or declare them) and **unchecked** (it does not). `Error` is a third kind: JVM-level trouble not meant to be handled.

📄 [`_2_CheckedVsUnchecked.java`](./_2_CheckedVsUnchecked.java) · 📝 [walkthrough](./_2_CheckedVsUnchecked.md)

### 3. Throw And Throws

`throw` (no s) **creates** an exception right here. `throws` (with s) **declares** that a method may pass a checked exception to its caller. An uncaught exception travels up the call stack until something catches it.

📄 [`_3_ThrowAndThrows.java`](./_3_ThrowAndThrows.java) · 📝 [walkthrough](./_3_ThrowAndThrows.md)

### 4. Custom Exceptions

A custom exception is your own class that extends `Exception` (checked) or `RuntimeException` (unchecked). It says exactly **what** went wrong and can carry data a handler needs.

📄 [`_4_CustomExceptions.java`](./_4_CustomExceptions.java) · 📝 [walkthrough](./_4_CustomExceptions.md)

### 5. Try With Resources

`try-with-resources` closes anything that implements `AutoCloseable` automatically when the block ends, whether it finished normally or threw.

📄 [`_5_TryWithResources.java`](./_5_TryWithResources.java) · 📝 [walkthrough](./_5_TryWithResources.md)

### 6. Exception Chaining

Exception chaining wraps a low-level exception inside a higher-level one **while keeping the original as the cause**. The caller sees a meaningful message, and you can still find the real problem.

📄 [`_6_ExceptionChaining.java`](./_6_ExceptionChaining.java) · 📝 [walkthrough](./_6_ExceptionChaining.md)

### 7. Finally Gotchas

`finally` is simple until `return` or `throw` appear inside it. This file reproduces five surprising behaviours so you recognize them.

📄 [`_7_FinallyGotchas.java`](./_7_FinallyGotchas.java) · 📝 [walkthrough](./_7_FinallyGotchas.md)

### 8. Exceptions Capstone

A batch input validator that combines the whole folder: a custom exception hierarchy, throwing early, chaining a cause, catch ordering, and catching **at the boundary** that can recover, so one bad record never crashes the run.

📄 [`_8_ExceptionsCapstone.java`](./_8_ExceptionsCapstone.java) · 📝 [walkthrough](./_8_ExceptionsCapstone.md)

## 🪤 Traps to Hit on Purpose
- Empty `catch` block that hides a bug
- Catching `Exception` or `Throwable` when a specific type is meant
- `return` inside `finally` swallowing an exception
- Rethrowing a new exception without the original cause
- Catch order: general type above specific type (compile error, see why)

## 🧪 Exit Test

*(answer from memory)*
1. Checked vs unchecked: give two examples of each and defend the design choice for your own custom exception.
2. What is printed, and why, for a method with `try { return 1; } finally { System.out.println("x"); }`?
3. When should a method catch an exception, and when should it let it propagate?

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/04-exceptions
javac -d out _*.java
java -cp out _2_CheckedVsUnchecked
```

`out/` is git-ignored. Swap `_2_CheckedVsUnchecked` for any other `_N_Name` class to run that topic. `_1_ExceptionHandlingBasics` is interactive (it reads from the keyboard), so run it from a terminal.

## 🧾 Status Note

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

✅ = completed: the `.java` file and its `.md` walkthrough are written, compiled and run. Each file's first line states who wrote it.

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
<sub>Completed means written, run and explained in a walkthrough. `_1`'s `.java` is my own code.</sub>

⬅ [Module 03](../03-collections/) · [Java Lab](../../README.md) · [Module 05](../05-multithreading/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
