<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../README.md) › 💻 [Programming](../README.md) › ⚙️ C++ Lab</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/banner.svg" alt="C++ Lab: an animated terminal compiling and running the lab, 6 of 6 modules and 3 of 3 projects completed" width="100%"/>

<br/>

![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Modules](https://img.shields.io/badge/Concept%20Modules-6%20of%206-22C55E?style=for-the-badge)
![Projects](https://img.shields.io/badge/Projects-3%20of%203-F59E0B?style=for-the-badge)
![Sanitizers](https://img.shields.io/badge/ASan%20%2B%20UBSan-clean-7C3AED?style=for-the-badge)
![Focus](https://img.shields.io/badge/Focus-Systems%20%26%20Security-DC2626?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

### *Know what the machine is doing.*

[About](#-about) •
[The Goal](#-the-goal) •
[What a Reviewer Can Verify](#-what-a-reviewer-can-verify) •
[Progress](#-progress) •
[Notes](./notes.md) •
[Structure](#-structure) •
[Run It Yourself](#-run-it-yourself) •
[Progress Log](#-progress-log) •
[Connect](#-lets-connect)

[⬅ Back to the repository](../../README.md) · [Java Lab](../java-by-RDJ/README.md) · [Python Lab](../python-by-RDJ/README.md) · [Computer Networks Lab](../../computer-network-by-RDJ/README.md)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [👋 About](#-about)
- [🎯 The Goal](#-the-goal)
- [🧭 What a Reviewer Can Verify](#-what-a-reviewer-can-verify)
- [📈 Progress](#-progress)
- [📂 Structure](#-structure)
- [🚀 Run It Yourself](#-run-it-yourself)
- [📝 Progress Log](#-progress-log)
- [🔗 Related Labs](#-related-labs)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 👋 About

This is **Raj Patel's** ("RDJ") record of learning C++ as a Computer Science student at Florida A&M University in Tallahassee, Florida. Java hides memory, threads and the build; C++ does not. This lab is where I learn what is underneath, because AI engineering and security work both depend on it.

---

## 🎯 The Goal

- **Memory fluency:** know where every object lives, who frees it, and how to find the bug when nobody does.
- **Performance literacy:** understand value semantics, move semantics and what containers really cost, and measure instead of guessing.
- **Concurrency basics:** threads, locks, atomics and futures, with a thread pool built and tested by me.
- **Security foundation:** memory-safety bug classes explained with sanitizers on my own toy code. Defensive and educational only.

---

## 🧭 What a Reviewer Can Verify

- **Every file builds clean:** each `.cpp` compiles with zero warnings under `g++ -std=c++20 -Wall -Wextra -Wpedantic`, runs with exit code 0 and no input, and is clean under AddressSanitizer and UndefinedBehaviorSanitizer. The deliberate bug demos are behind explicit flags.
- **Projects have tests:** `make test` and `make sanitize` pass in each project folder (81, 50 and 28 checks on 2026-11-02). The tests use a small hand-written runner, not a framework.
- **Verified:** every file was compiled, run and verified.
- **Completed means:** written, run and explained in a line-by-line walkthrough. It describes the artifact, not how well I could reproduce it from memory.
- **Honest measurements:** the thread-pool timings are measurements from a 2-thread machine and are labelled as such. ThreadSanitizer needs a narrow suppression for a libstdc++ interaction, and the project README says so.
- **Safe by construction:** networking touches only `127.0.0.1`. The memory-safety lab contains toy programs only, no exploit code.

---

## 📈 Progress

<div align="center">
<img src="assets/progress.svg" alt="Six C++ modules and three projects, all completed." width="100%"/>
</div>

---

## 📂 Structure

- **[`concepts/`](./concepts)**: one topic per file, each with a compilable `.cpp` and a matching `.md` explaining it line by line.
- **[`projects/`](./projects)**: complete programs with a Makefile and tests.
- **[`notes.md`](./notes.md)**: consolidated study notes covering every completed module and topic with detailed explanations.

| Folder | Focus | Status |
|---|---|:---:|
| [`concepts/01-basics`](./concepts/01-basics) | Build model, types, control flow, functions, vectors, strings, I/O (9 topics) | ✅ Completed |
| [`concepts/02-pointers-and-memory`](./concepts/02-pointers-and-memory) | Pointers, stack vs heap, RAII, smart pointers, sanitizers (8 topics) | ✅ Completed |
| [`concepts/03-oop`](./concepts/03-oop) | Classes, virtual dispatch, abstract types, operator overloading (9 topics) | ✅ Completed |
| [`concepts/04-templates-and-stl`](./concepts/04-templates-and-stl) | Templates, concepts, containers, algorithms, lambdas (8 topics) | ✅ Completed |
| [`concepts/05-modern-cpp`](./concepts/05-modern-cpp) | Move semantics, optional, variant, constexpr, ranges, chrono (8 topics) | ✅ Completed |
| [`concepts/06-concurrency-and-systems`](./concepts/06-concurrency-and-systems) | Threads, mutexes, atomics, futures, fstream, loopback sockets (7 topics) | ✅ Completed |
| [`projects/project-01-data-structures-from-scratch`](./projects/project-01-data-structures-from-scratch) | Dynamic array, list, hash map and heap, checked against `std` (81 checks) | ✅ Completed |
| [`projects/project-02-memory-safety-lab`](./projects/project-02-memory-safety-lab) | Toy memory bugs caught by sanitizers, then fixed (50 checks) | ✅ Completed |
| [`projects/project-03-thread-pool`](./projects/project-03-thread-pool) | Thread pool with futures and clean shutdown (28 checks) | ✅ Completed |

**Status key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started

---

## 🚀 Run It Yourself

Requires `g++` 13 or newer (C++20) and `make`.

```bash
cd Programming-by-RDJ/cpp-by-RDJ/concepts/03-oop
g++ -std=c++20 -Wall -Wextra -Wpedantic -O0 -o /tmp/demo _1_ClassesAndStructs.cpp && /tmp/demo

cd ../../projects/project-01-data-structures-from-scratch
make test
make sanitize
```

> **Ethics:** the memory-bug demos are toy code in my own files, shown with the fix. Do not use these techniques against software you do not own or have written permission to test.

---

## 📝 Progress Log

- **`01-basics`:** ✅ Completed: 9 topics, each with a walkthrough, all run
- **`02-pointers-and-memory`:** ✅ Completed: 8 topics, sanitizer reports recorded from real runs
- **`03-oop`:** ✅ Completed: 9 topics
- **`04-templates-and-stl`:** ✅ Completed: 8 topics
- **`05-modern-cpp`:** ✅ Completed: 8 topics, checked on g++ 13 (no `std::expected`, so a small `Result` type is implemented)
- **`06-concurrency-and-systems`:** ✅ Completed: 7 topics, all seven files also run clean under ThreadSanitizer
- **Projects:** `project-01` ✅ Completed, `project-02` ✅ Completed, `project-03` ✅ Completed

*This log is updated after every session to maintain an honest, public commit trail.*

## 🔗 Related Labs

| Lab | What it covers |
|---|---|
| ☕ [Java Lab](../java-by-RDJ/README.md) | OOP, collections, concurrency, data structures. The language foundation. |
| 🐍 [Python Lab](../python-by-RDJ/README.md) | The language used for the networking demos; its [`04-network-sockets`](../python-by-RDJ/concepts/04-network-sockets) module is the hands-on sockets companion. |
| 🌐 [Computer Networks Lab](../../computer-network-by-RDJ/README.md) | How the network stack works, protocol by protocol, with runnable simulators. |

---

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../RDJ-Portfolio/)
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

[⬅ Back to the repository](../../README.md) · [Java Lab](../java-by-RDJ/README.md) · [Python Lab](../python-by-RDJ/README.md) · [Computer Networks Lab](../../computer-network-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
