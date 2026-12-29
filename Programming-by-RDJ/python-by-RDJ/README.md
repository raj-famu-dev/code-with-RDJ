<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../README.md) › 💻 [Programming](../README.md) › 🐍 Python Lab</sub>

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

<img src="assets/banner.svg" alt="Python Lab: an animated terminal showing 5 of 5 modules and 3 of 3 projects completed" width="100%"/>

<br/>

![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Modules](https://img.shields.io/badge/Concept%20Modules-5%20of%205-22C55E?style=for-the-badge)
![Projects](https://img.shields.io/badge/Projects-3%20of%203-F59E0B?style=for-the-badge)
![Tests](https://img.shields.io/badge/pytest-231%20passing-22C55E?style=for-the-badge)
![Focus](https://img.shields.io/badge/Focus-AI%20%26%20Security-7C3AED?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

### *Simplicity is prerequisite for reliability. I'm building tools, scripts, and algorithms — line by line.*

[About](#-about) •
[The Goal](#-the-goal) •
[What a Reviewer Can Verify](#-what-a-reviewer-can-verify) •
[Progress](#-progress) •
[Notes](./notes.md) •
[Structure](#-structure) •
[Run It Yourself](#-run-it-yourself) •
[Progress Log](#-progress-log) •
[Why This Matters](#-why-this-matters) •
[How I Work](#-how-i-work) •
[Connect](#-lets-connect)

[⬅ Back to the repository](../../README.md) · [Java Lab](../java-by-RDJ/README.md) · [C++ Lab](../cpp-by-RDJ/README.md) · [Computer Networks Lab](../../computer-network-by-RDJ/README.md)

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
- [💡 Why This Matters](#-why-this-matters)
- [🔧 How I Work](#-how-i-work)
- [🔗 Related Labs](#-related-labs)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 👋 About

This is **Raj Patel's** ("RDJ") record of learning Python as a Computer Science student at Florida A&M University in Tallahassee, Florida. Python is the bridge to his main direction, AI engineering, with security as the second track.

This repository module tracks my transition into **Python**, focusing on rapid prototyping, network automation, low-level socket operations, and foundational AI engineering.

Like my Java lab, every script in this directory is typed, tested, debugged, and documented line-by-line. Python serves as my weapon of choice for custom cybersecurity tools, automation scripts, and neural network development.

---

## 🎯 The Goal

Python is the core bridge connecting **AI Engineering** and **Cybersecurity**. My objective in this module is to achieve complete fluency in:

- **Core Scripting & Automation:** Writing clean, pythonic code using fast data structures and functional paradigms.
- **Cyber Tooling:** Building custom port scanners, packet parsers, and automated security audit scripts from scratch.
- **AI & Neural Networks:** Transitioning from raw Python algorithms to PyTorch and modern ML pipelines.
- **Java-to-Python Porting:** Translating complex Java architectures into high-speed Python implementations.

---

## 🧭 What a Reviewer Can Verify

- **Every file runs:** `python3 _N_Name.py` exits 0 with no keyboard input and no internet. Timing lines are labelled measurements.
- **Projects have tests:** `python3 -m pytest -q` passes in each project folder (231 tests in total on 2026-11-02: 184, 35 and 12).
- **Verified:** `01-basics` is my own work. Every module and project was run and verified.
- **Completed means:** written, run and explained in a line-by-line walkthrough. It describes the artifact, not how well I could reproduce it from memory.
- **Safe by construction:** all networking code touches only `127.0.0.1` or private ranges. The scanner refuses public addresses before sending any packet, and a test proves it.

---

## 📈 Progress

<div align="center">
<img src="assets/progress.svg" alt="Five Python modules and three projects, all completed." width="100%"/>
</div>

---

## 📂 Structure

- **[`concepts/`](./concepts)**: isolated practice modules, one concept per file, each with a runnable `.py` and a matching `.md` explaining it line by line.
- **[`projects/`](./projects)**: complete programs with tests that combine several concepts.
- **[`notes.md`](./notes.md)**: consolidated study notes covering every completed module and topic with detailed explanations.

| Folder | Focus | Status |
|---|---|:---:|
| [`concepts/01-basics`](./concepts/01-basics) | Syntax, variables, control flow, loops, functions, lists, strings (11 topics) | ✅ Completed |
| [`concepts/02-oop-and-modules`](./concepts/02-oop-and-modules) | Classes, dunder methods, dataclasses, decorators, packages (10 topics) | ✅ Completed |
| [`concepts/03-file-io-and-json`](./concepts/03-file-io-and-json) | Files, pathlib, CSV, JSON, exceptions, logging, argparse (8 topics) | ✅ Completed |
| [`concepts/04-network-sockets`](./concepts/04-network-sockets) | TCP, UDP, threaded servers, HTTP, binary protocols, on loopback only (7 topics) | ✅ Completed |
| [`concepts/05-data-science-core`](./concepts/05-data-science-core) | NumPy, Pandas, cleaning, statistics, gradient descent by hand (9 topics) | ✅ Completed |
| [`projects/project-01-java-ports`](./projects/project-01-java-ports) | Grade manager, calculator, to-do app and bank system, with pytest tests | ✅ Completed |
| [`projects/project-02-network-scanner`](./projects/project-02-network-scanner) | Threaded TCP scanner with banner grabbing, refuses public hosts | ✅ Completed |
| [`projects/project-03-perceptron-from-scratch`](./projects/project-03-perceptron-from-scratch) | Single-layer neural unit in pure Python, with measured results | ✅ Completed |

**Status key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started

**Next:** FastAPI, a RAG or agent project with an evaluation set, and the security project listed in the root README. None of those has been started.

---

## 🚀 Run It Yourself

Requires Python 3.13. `numpy`, `pandas`, `requests` and `pytest` are only needed for the modules and projects that import them.

```bash
cd Programming-by-RDJ/python-by-RDJ/concepts/02-oop-and-modules
python3 _1_ClassesAndObjects.py

cd ../../projects/project-03-perceptron-from-scratch
python3 -m pytest -q
python3 perceptron.py
```

> **Ethics:** security-related code here (`04-network-sockets`, `project-02-network-scanner`) is for learning on systems I own. Scanning hosts you do not own or have written permission to test is illegal.

---

## 📝 Progress Log

- **Started:** October 07, 2026
- **`01-basics`:** ✅ Completed: written by me. Variables, operators, casting, control flow, loops, lists, strings, functions, input, output formatting
- **`02-oop-and-modules`:** ✅ Completed: 10 topics, each with a walkthrough, all run
- **`03-file-io-and-json`:** ✅ Completed: 8 topics, each with a walkthrough, all run
- **`04-network-sockets`:** ✅ Completed: 7 topics, loopback only, all run
- **`05-data-science-core`:** ✅ Completed: 9 topics, all run on NumPy 2 and pandas 3
- **`project-01-java-ports`:** ✅ Completed: 4 programs, 184 tests passing
- **`project-02-network-scanner`:** ✅ Completed: 35 tests passing, refuses public targets
- **`project-03-perceptron-from-scratch`:** ✅ Completed: 12 tests passing, XOR limit demonstrated

*This log is updated after every session to maintain an honest, public commit trail.*

---

## 💡 Why This Matters

A resume can claim "Python experience." This module proves it — with raw source code, working automation scripts, documented execution logic, and real debugging history.

Instead of hiding behind high-level libraries, I focus on understanding how things work under the hood before relying on frameworks. Every commit is a verifiable step toward mastering scriptable systems.

---

## 🔧 How I Work

1. Master one Python idiom deeply — understand memory management, dynamic typing, and execution speed.
2. Port logic from C++ / Java to build mental agility across multiple programming languages.
3. Test edge cases and handle exceptions explicitly rather than letting scripts fail silently.
4. Document the *why* behind every function and module in a dedicated markdown file.
5. Push daily, small, verifiable commits directly to GitHub.

## 🔗 Related Labs

| Lab | What it covers |
|---|---|
| ☕ [Java Lab](../java-by-RDJ/README.md) | OOP, collections, concurrency, data structures. The language foundation. |
| ⚙️ [C++ Lab](../cpp-by-RDJ/README.md) | Memory, threads and systems; its [`06-concurrency-and-systems`](../cpp-by-RDJ/concepts/06-concurrency-and-systems) module has loopback sockets in C++. |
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
<sub>Completed means written, run and explained in a walkthrough. 01-basics is my own work.</sub>

[⬅ Back to the repository](../../README.md) · [Java Lab](../java-by-RDJ/README.md) · [C++ Lab](../cpp-by-RDJ/README.md) · [Computer Networks Lab](../../computer-network-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
