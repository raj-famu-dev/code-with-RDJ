<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 08 · Lambdas Streams</sub>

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

<img src="../../assets/modules/08-lambdas-streams.svg" alt="Lambdas, Streams, Optional: Functional pipelines over collections. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Functional pipelines over collections*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 07](../07-file-io/) · [Java Lab](../../README.md) · [Module 09](../09-modern-java/) ➡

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

<img src="../../assets/modules/08-lambdas-streams-topics.svg" alt="Animated list of the 8 source files in 08-lambdas-streams" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: NEXT.** Requires `03-collections` and `06-generics`.

Convention: one `_N_Name.java` plus one `_N_Name.md` per topic.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_FunctionalInterfaces` | `Function`, `Predicate`, `Consumer`, `Supplier`, `BiFunction` | ✅ |
| 2 | `_2_LambdasAndMethodReferences` | Rewrite an anonymous class as a lambda, then as a method reference | ✅ |
| 3 | `_3_StreamBasics` | Source, intermediate, terminal operations | ✅ |
| 4 | `_4_MapFilterReduce` | `map`, `filter`, `flatMap`, `reduce`, `sorted`, `distinct`, `limit` | ✅ |
| 5 | `_5_Collectors` | `toMap`, `groupingBy`, `partitioningBy`, `joining` | ✅ |
| 6 | `_6_LazyEvaluation` | Prove laziness with `peek` and show short-circuiting | ✅ |
| 7 | `_7_OptionalDoneRight` | What `Optional` is for and where not to use it | ✅ |
| 8 | `_8_StreamsCapstone` | Employee analytics: group by department, average salary, top earners | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Functional Interfaces

A **functional interface** has exactly **one abstract method**. Because there is only one thing to implement, Java lets you write it as a short **lambda**. `@FunctionalInterface` makes the compiler check the rule. `java.util.function` already has the shapes you need.

📄 [`_1_FunctionalInterfaces.java`](./_1_FunctionalInterfaces.java) · 📝 [walkthrough](./_1_FunctionalInterfaces.md)

### 2. Lambdas And Method References

A **lambda** is an inline implementation of a functional interface. A **method reference** (`Class::method`) is an even shorter form when a lambda only calls one existing method.

📄 [`_2_LambdasAndMethodReferences.java`](./_2_LambdasAndMethodReferences.java) · 📝 [walkthrough](./_2_LambdasAndMethodReferences.md)

### 3. Stream Basics

A **stream** is a pipeline that describes what to do with a sequence of values: `SOURCE -> intermediate operations -> TERMINAL operation`. It is **not a collection** (stores nothing), does **not change its source**, and can be used **once**.

📄 [`_3_StreamBasics.java`](./_3_StreamBasics.java) · 📝 [walkthrough](./_3_StreamBasics.md)

### 4. Map Filter Reduce

The everyday intermediate operations plus `reduce`. Data used: `numbers = [5, 3, 8, 3, 1, 9, 8, 2]` and `words = [stream, lambda, filter, map, reduce]`.

📄 [`_4_MapFilterReduce.java`](./_4_MapFilterReduce.java) · 📝 [walkthrough](./_4_MapFilterReduce.md)

### 5. Collectors

`collect(...)` is the terminal operation that gathers a stream into a result; a **Collector** says how. `Collectors.*` has ready-made ones. Data: six `Person` records (a record is a small class with fields and accessors such as `name()`; see `09`).

Map results are copied into `TreeMap`s so the printed order is stable (a `HashMap`'s iteration order should never be relied on).

📄 [`_5_Collectors.java`](./_5_Collectors.java) · 📝 [walkthrough](./_5_Collectors.md)

### 6. Lazy Evaluation

Intermediate operations only **describe** the pipeline; nothing runs until a terminal operation. Elements then flow through **one at a time**, and **short-circuiting** operations stop as soon as the answer is known. `peek` (a debugging tool) lets us watch.

📄 [`_6_LazyEvaluation.java`](./_6_LazyEvaluation.java) · 📝 [walkthrough](./_6_LazyEvaluation.md)

### 7. Optional Done Right

`Optional<T>` holds either one value or nothing. Its purpose is to make "this result may be absent" part of a method's **return type**, so callers cannot forget. It is a return-type tool, not a general null replacement.

📄 [`_7_OptionalDoneRight.java`](./_7_OptionalDoneRight.java) · 📝 [walkthrough](./_7_OptionalDoneRight.md)

### 8. Streams Capstone

Answer eight business questions about seven employees, **each with one pipeline**, then compare with a plain loop. Uses `groupingBy`, downstream collectors, `partitioningBy`, `flatMap`, `sorted`/`limit`, `Optional`.

📄 [`_8_StreamsCapstone.java`](./_8_StreamsCapstone.java) · 📝 [walkthrough](./_8_StreamsCapstone.md)

## 🧪 Exit Test

take one of your loop-based programs, rewrite it with streams, and say honestly whether it got more readable.

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/08-lambdas-streams
javac -d out _*.java
java -cp out _1_FunctionalInterfaces
```

`out/` is git-ignored. Swap `_1_FunctionalInterfaces` for any other `_N_Name` class to run that topic.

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

⬅ [Module 07](../07-file-io/) · [Java Lab](../../README.md) · [Module 09](../09-modern-java/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
