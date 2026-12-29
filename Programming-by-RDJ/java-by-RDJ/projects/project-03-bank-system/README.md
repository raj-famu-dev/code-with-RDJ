<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Projects › Project 03 · Bank System</sub>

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

<img src="../../assets/modules/project-03-bank-system.svg" alt="Bank System: Accounts, transfers, custom exceptions. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Spec%20Only-64748B?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Accounts, transfers, custom exceptions*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[Things to Decide and Document](#-things-to-decide-and-document) •
[Definition of Done](#-definition-of-done) •
[Possible Extensions](#-possible-extensions) •
[Connect](#-lets-connect)

⬅ [Project 02](../project-02-todo-app/) · [Java Lab](../../README.md) · [Project 04](../project-04-grade-manager/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🔍 Things to Decide and Document](#-things-to-decide-and-document)
- [✅ Definition of Done](#-definition-of-done)
- [🚀 Possible Extensions](#-possible-extensions)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ⬜ Not started |
| **Needs** | [`02-oop`](../../concepts/02-oop/), [`03-collections`](../../concepts/03-collections/), [`04-exceptions`](../../concepts/04-exceptions/) |
| **Folder** | `Programming-by-RDJ/java-by-RDJ/projects/project-03-bank-system` |
| **Author** | Raj Patel (RDJ) |

> **Stage:** ⬜ Not started: specification only, no code yet.

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description

A console banking application that combines all four OOP pillars with a real custom exception hierarchy. This is the capstone for `02-oop` and `04-exceptions` together.

## 📋 Requirements

### Functional Requirements
1. **Customers and accounts** — a customer can hold several accounts
2. **Account types** — an abstract `Account` with at least `SavingsAccount` (interest) and `CheckingAccount` (overdraft limit)
3. **Operations** — deposit, withdraw, transfer between accounts
4. **Transaction history** — every operation is recorded with type, amount, balance after, and timestamp
5. **Monthly processing** — apply interest and fees polymorphically across all accounts
6. **Lookup** — find an account by number; find all accounts of a customer

### Custom Exceptions (required)
- `InsufficientFundsException` (checked, carries the shortfall amount)
- `AccountNotFoundException`
- `InvalidAmountException` (negative or zero amounts)
- Decide checked vs unchecked for each and defend the choice in the `.md`

### Non-Functional Requirements
- Account state is private; no setter lets outside code set the balance directly
- At least one `interface` (for example `Auditable` or `InterestBearing`)
- A failed transfer must leave **both** balances unchanged
- Money is not stored as `double`: use `BigDecimal` or whole cents in a `long`, and explain why

## 🔍 Things to Decide and Document
- Where validation lives (account, bank, or both) and why
- What your `equals`/`hashCode` for `Account` is based on
- How the transfer method guarantees atomicity without a database

## ✅ Definition of Done
- [ ] Source files plus a full walkthrough `.md`
- [ ] Requirements-to-code self-check table
- [ ] A demo `main` that triggers every custom exception on purpose
- [ ] A section titled "Bugs I hit"

## 🚀 Possible Extensions
- Persist to a file (`07-file-io`) or database (`10-jdbc-sql`)
- Apply Strategy to fee calculation (`13-design-patterns`)
- Rewrite as a REST API in `project-07`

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
<sub>This is a specification. No code exists yet, and it turns ✅ only when there is a working, tested, runnable program.</sub>

⬅ [Project 02](../project-02-todo-app/) · [Java Lab](../../README.md) · [Project 04](../project-04-grade-manager/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
