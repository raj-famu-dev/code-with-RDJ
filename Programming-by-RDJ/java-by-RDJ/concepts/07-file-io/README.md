<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 07 · File I/O</sub>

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

<img src="../../assets/modules/07-file-io.svg" alt="File I/O: Files, streams, buffers, NIO.2. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-7-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Files, streams, buffers, NIO.2*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 06](../06-generics/) · [Java Lab](../../README.md) · [Module 08](../08-lambdas-streams/) ➡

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

<img src="../../assets/modules/07-file-io-topics.svg" alt="Animated list of the 7 source files in 07-file-io" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: NEXT.** Needed for the file-backed projects.

Convention: one `_N_Name.java` plus one `_N_Name.md` per topic.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_PathAndFiles` | `Path`, `Files.exists`, create, copy, delete (NIO.2) | ✅ |
| 2 | `_2_ReadingTextFiles` | `Files.readAllLines` vs `BufferedReader`; when does each break on large files? | ✅ |
| 3 | `_3_WritingTextFiles` | Overwrite vs append, `BufferedWriter`, encoding (UTF-8) | ✅ |
| 4 | `_4_BinaryIO` | Streams vs readers/writers | ✅ |
| 5 | `_5_CsvAndJson` | Parse a CSV by hand, then read JSON with a library | ✅ |
| 6 | `_6_SerializationAndItsDangers` | Java serialization basics and why to prefer JSON | ✅ |
| 7 | `_7_FileIOCapstone` | Log analyzer: tolerates corrupt lines, writes a summary CSV safely (the contact book is `projects/project-05`) | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Path And Files

In `java.nio.file`, a **`Path`** is only a *description* of a location (it need not exist). The **`Files`** class does the real work on disk (create, copy, move, delete, list). Use these instead of the old `java.io.File` in new code.

📄 [`_1_PathAndFiles.java`](./_1_PathAndFiles.java) · 📝 [walkthrough](./_1_PathAndFiles.md)

### 2. Reading Text Files

Five ways to read text, from "everything at once" to "one line at a time". Choose by file size and by what you need.

📄 [`_2_ReadingTextFiles.java`](./_2_ReadingTextFiles.java) · 📝 [walkthrough](./_2_ReadingTextFiles.md)

### 3. Writing Text Files

Writing is riskier than reading: the **default write erases the file**. This file shows the open options, buffered writers, and a safe save pattern.

📄 [`_3_WritingTextFiles.java`](./_3_WritingTextFiles.java) · 📝 [walkthrough](./_3_WritingTextFiles.md)

### 4. Binary IO

Files are bytes. Text files give them a text meaning; binary files (images, zips, your own formats) give them another. Java's `byte` is **signed** (-128..127), so mask with `& 0xFF` to get 0..255.

📄 [`_4_BinaryIO.java`](./_4_BinaryIO.java) · 📝 [walkthrough](./_4_BinaryIO.md)

### 5. Csv And Json

Two plain-text formats for exchanging data. Both look simple, and both fail on **escaping**. The file writes and reads them by hand so you understand the rules; real projects use a library.

📄 [`_5_CsvAndJson.java`](./_5_CsvAndJson.java) · 📝 [walkthrough](./_5_CsvAndJson.md)

### 6. Serialization And Its Dangers

**Serialization** turns an object (and everything it references) into bytes and back. A class opts in with the marker interface `Serializable`. It is convenient, and a long-standing source of security problems, so the main lesson is **when not to use it**. This file contains no attack code.

📄 [`_6_SerializationAndItsDangers.java`](./_6_SerializationAndItsDangers.java) · 📝 [walkthrough](./_6_SerializationAndItsDangers.md)

### 7. File IO Capstone

Read a log file, tolerate bad lines, produce statistics, and save a CSV summary safely. It combines `Path`/`Files`, buffered reading, custom exceptions, CSV output, safe saving and cleanup.

📄 [`_7_FileIOCapstone.java`](./_7_FileIOCapstone.java) · 📝 [walkthrough](./_7_FileIOCapstone.md)

## 🧪 Exit Test

what happens to your program if the file is missing, empty, or half-written?

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/07-file-io
javac -d out _*.java
java -cp out _1_PathAndFiles
```

`out/` is git-ignored. Swap `_1_PathAndFiles` for any other `_N_Name` class to run that topic.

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

⬅ [Module 06](../06-generics/) · [Java Lab](../../README.md) · [Module 08](../08-lambdas-streams/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
