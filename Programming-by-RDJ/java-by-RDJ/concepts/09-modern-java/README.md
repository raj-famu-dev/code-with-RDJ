<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 09 · Modern Java</sub>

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

<img src="../../assets/modules/09-modern-java.svg" alt="Modern Java (17 to 21): Records, sealed types, pattern matching. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-7-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Records, sealed types, pattern matching*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 08](../08-lambdas-streams/) · [Java Lab](../../README.md) · [Module 10](../10-jdbc-sql/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [📚 Topics](#-topics)
- [📖 Concept Notes](#-concept-notes)
- [🧪 Exit Test](#-exit-test)
- [🚀 Run It](#-run-it)
- [🧾 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/09-modern-java-topics.svg" alt="Animated list of the 7 source files in 09-modern-java" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: LATER.** Your repo badge says Java 21, so this folder is where that claim gets proof.

Convention: one `_N_Name.java` plus one `_N_Name.md` per topic.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_VarAndTextBlocks` | Where `var` helps and where it hurts | ✅ |
| 2 | `_2_Records` | What a record gives you for free; compact constructors | ✅ |
| 3 | `_3_SealedClasses` | Restricting an inheritance hierarchy | ✅ |
| 4 | `_4_SwitchExpressionsAndPatterns` | Pattern matching for `switch` and `instanceof`, record patterns | ✅ |
| 5 | `_5_JavaTimeApi` | `LocalDate`, `Duration`, `Period`, formatting; why `Date` is legacy | ✅ |
| 6 | `_6_HttpClient` | Call a REST API and parse the response (uses a local server so it runs offline) | ✅ |
| 7 | `_7_ModernJavaCapstone` | Payment system modeled with sealed types and records | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Var And Text Blocks

`var` (Java 10) lets the compiler infer a **local** variable's type. Text blocks (Java 15) are multi-line strings without `\n` and `\"` noise.

📄 [`_1_VarAndTextBlocks.java`](./_1_VarAndTextBlocks.java) · 📝 [walkthrough](./_1_VarAndTextBlocks.md)

### 2. Records

A **record** is a transparent, immutable holder of data. From the header alone, `record Point(int x, int y) { }` gives you: private final fields, a constructor, accessors `x()` and `y()` (not `getX()`), and `equals`, `hashCode`, `toString` based on all components.

📄 [`_2_Records.java`](./_2_Records.java) · 📝 [walkthrough](./_2_Records.md)

### 3. Sealed Classes

A normal interface can be implemented by anyone. A **sealed** type lists exactly which types may extend it (`permits`), so the compiler knows **every** possible case.

📄 [`_3_SealedClasses.java`](./_3_SealedClasses.java) · 📝 [walkthrough](./_3_SealedClasses.md)

### 4. Switch Expressions And Patterns

Modern `switch` produces a **value**, has no fall-through, and can match on **types** and on the **shape of records**.

📄 [`_4_SwitchExpressionsAndPatterns.java`](./_4_SwitchExpressionsAndPatterns.java) · 📝 [walkthrough](./_4_SwitchExpressionsAndPatterns.md)

### 5. Java Time Api

`java.time` (Java 8) replaced `Date` and `Calendar`, which were mutable, counted months from 0 and years from 1900, and blurred "a date" with "a moment". Every type says what it represents and is **immutable**. The program uses fixed dates (not `now()`) so output is identical on every run.

📄 [`_5_JavaTimeApi.java`](./_5_JavaTimeApi.java) · 📝 [walkthrough](./_5_JavaTimeApi.md)

### 6. Http Client

`java.net.http.HttpClient` makes HTTP requests without a library. The roadmap asked for "call a public REST API"; this file instead starts a tiny HTTP server on **this machine's loopback address** (free port, nothing external can connect) and calls that. The client code is exactly what you would use against a real API, only the URL changes, and the program works offline and gives the same output every run.

📄 [`_6_HttpClient.java`](./_6_HttpClient.java) · 📝 [walkthrough](./_6_HttpClient.md)

### 7. Modern Java Capstone

A small payment processor that uses the folder's features together: sealed interfaces, records with validation, pattern `switch` (exhaustive, no `default`), record patterns, `java.time`, text blocks and `var`. Money uses `BigDecimal`, never `double`, because binary floating point cannot represent values like 0.10 exactly.

📄 [`_7_ModernJavaCapstone.java`](./_7_ModernJavaCapstone.java) · 📝 [walkthrough](./_7_ModernJavaCapstone.md)

## 🧪 Exit Test

show one place where a modern feature replaced boilerplate and one where using it would have been showing off.

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/09-modern-java
javac -d out _*.java
java -cp out _1_VarAndTextBlocks
```

`out/` is git-ignored. Swap `_1_VarAndTextBlocks` for any other `_N_Name` class to run that topic.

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
<sub>Completed means written, run and explained in a walkthrough.</sub>

⬅ [Module 08](../08-lambdas-streams/) · [Java Lab](../../README.md) · [Module 10](../10-jdbc-sql/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
