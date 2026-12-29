<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../README.md) › 📚 RAG Study Assistant</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/banner.svg" alt="RAG Study Assistant: a question retrieves highlighted note chunks and produces a cited answer" width="100%"/>

<br/>

![Focus](https://img.shields.io/badge/Focus-RAG%20%2B%20Evaluation-7C3AED?style=for-the-badge)
![Language](https://img.shields.io/badge/Language-Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Milestones](https://img.shields.io/badge/Milestones%20Done-0%20of%207-6B7280?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Concept%20Only-yellow?style=for-the-badge)
[![Board](https://img.shields.io/badge/GitHub-Project%20Board-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/users/raj-famu-dev/projects/4)
[![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)](https://github.com/raj-famu-dev)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

### *Ask my notes. Cite the source. Say "not found" when it isn't there.*

[About](#-about) •
[Goal](#-the-goal) •
[Pipeline](#-pipeline) •
[Milestones](#-milestones) •
[Board](#-project-board) •
[Metrics](#-what-gets-measured) •
[Integrity](#-integrity) •
[Structure](#-structure) •
[Log](#-progress-log) •
[Connect](#-lets-connect)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [👋 About](#-about)
- [🎯 The Goal](#-the-goal)
- [🧭 What a Reviewer Can Verify](#-what-a-reviewer-can-verify)
- [🔬 Pipeline](#-pipeline)
- [🗺️ Milestones](#-milestones)
- [📋 Project Board](#-project-board)
- [📏 What Gets Measured](#-what-gets-measured)
- [⚖️ Integrity](#-integrity)
- [📂 Structure](#-structure)
- [📈 Progress Log](#-progress-log)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 👋 About

A study assistant for **my own notes**. I ask a question in plain English, it finds the most relevant passages from my write-ups (for example the Java and networking study notes in this repository), and an LLM answers **only from those passages**, with citations. If the notes don't contain the answer, it says so.

This is a **separate project** from the other folders in this repository. It is the "RAG project with an evaluation set" target of the [AI engineering track](../ai-engineering-by-RDJ/README.md).

**Today this folder holds the plan only.** No code, demo or result exists yet, and every status below says so.

---

## 🎯 The Goal

- **Grounded answers:** every claim points to a source chunk, or the assistant refuses.
- **Measured, not claimed:** an evaluation set with retrieval and answer metrics, plus a written list of failures.
- **Real engineering:** ingestion, chunking, embeddings, vector search, an API and tests, each written and explained by me.
- **Honest scope:** it answers questions about my notes only; it is not a general chatbot.

---

## 🧭 What a Reviewer Can Verify

- **Status is honest:** every milestone is ⬜ until its proof is committed.
- **Numbers come from programs:** no accuracy or latency figure appears until a script prints it.
- **Failures are published:** the evaluation section lists what went wrong, not only what worked.
- **Own data only:** the corpus is my own writing, and its list is committed in `data/`.

---

## 🔬 Pipeline

1. **Ingest:** load Markdown and PDF notes and clean them.
2. **Chunk:** split into overlapping passages, keeping file and heading as metadata.
3. **Embed and index:** turn chunks into vectors and store them in a vector index.
4. **Retrieve:** embed the question and fetch the top-k chunks.
5. **Answer:** an LLM answers from those chunks only, citing sources, or replies "not found".
6. **Serve and evaluate:** a FastAPI `/ask` endpoint, and an evaluation script that scores it.

---

## 🗺️ Milestones

<div align="center">
<img src="assets/timeline.svg" alt="Seven milestones from January 4 to April 18, 2027. None started." width="100%"/>
</div>

| # | Milestone | Start | Deadline | Status |
|:-:|---|---|---|:-:|
| R0 | Scope and corpus | Jan 4, 2027 | **Jan 17, 2027** | ⬜ Not Started |
| R1 | Ingestion and chunking | Jan 18, 2027 | **Jan 31, 2027** | ⬜ Not Started |
| R2 | Embeddings and retrieval baseline | Feb 1, 2027 | **Feb 14, 2027** | ⬜ Not Started |
| R3 | Cited answers | Feb 15, 2027 | **Feb 28, 2027** | ⬜ Not Started |
| R4 | Evaluation set and metrics | Mar 1, 2027 | **Mar 21, 2027** | ⬜ Not Started |
| R5 | FastAPI service and tests | Mar 22, 2027 | **Apr 4, 2027** | ⬜ Not Started |
| R6 | Failure analysis, demo and write-up | Apr 5, 2027 | **Apr 18, 2027** | ⬜ Not Started |

**Status key:** ✅ done (proof committed) · 🔄 in progress · ⬜ not started · ⚠️ late (new date and reason in the log)

### R0: Scope and corpus (Jan 4, 2027 to Jan 17, 2027)
- **Tasks:** Pick the notes to index; define 30 sample questions
- **Proof of done:** Corpus list and 30 questions committed

### R1: Ingestion and chunking (Jan 18, 2027 to Jan 31, 2027)
- **Tasks:** Load Markdown and PDFs, split into chunks with metadata
- **Proof of done:** Ingest script and tests; chunk stats printed

### R2: Embeddings and retrieval baseline (Feb 1, 2027 to Feb 14, 2027)
- **Tasks:** Embed chunks, store in a vector index, top-k search
- **Proof of done:** Search demo returning ranked chunks with scores

### R3: Cited answers (Feb 15, 2027 to Feb 28, 2027)
- **Tasks:** LLM answers only from retrieved chunks and cites sources; says 'not found' otherwise
- **Proof of done:** Transcript of 10 answers with citations plus 5 refusals

### R4: Evaluation set and metrics (Mar 1, 2027 to Mar 21, 2027)
- **Tasks:** 50+ labelled questions; measure retrieval hit rate and answer correctness
- **Proof of done:** Results table and method committed in eval/

### R5: FastAPI service and tests (Mar 22, 2027 to Apr 4, 2027)
- **Tasks:** Wrap it as an API with /ask and /health, plus pytest
- **Proof of done:** Service runs locally; tests pass

### R6: Failure analysis, demo and write-up (Apr 5, 2027 to Apr 18, 2027)
- **Tasks:** Study the failures, fix the top one, record a demo, publish a write-up
- **Proof of done:** Failure section, demo clip and published write-up URL

*Dates are targets set on November 5, 2026, placed after finals and sequenced so they don't compete with other projects. They will be edited honestly when they slip.*

---

## 📋 Project Board

Planned work is tracked on the GitHub Project board: **[https://github.com/users/raj-famu-dev/projects/4](https://github.com/users/raj-famu-dev/projects/4)**.

[`board/BOARD.md`](./board/BOARD.md) holds the proposed columns and one card per task, and [`board/create-cards.sh`](./board/create-cards.sh) can add them to the board with the GitHub CLI.

---

## 📏 What Gets Measured

| Metric | What it shows |
|---|---|
| **Retrieval hit rate @k** | How often the right chunk is in the top k |
| **Answer correctness** | Graded against a written reference on 50+ labelled questions |
| **Citation accuracy** | Whether cited chunks really support the claim |
| **Refusal rate on out-of-scope questions** | Whether it says "not found" when it should |
| **Latency** | Time from question to answer |

---

## ⚖️ Integrity

- **Original work:** code, prompts and evaluation data are written by me, with any outside library or model named.
- **Own notes only:** no copyrighted books or third-party material goes into the corpus.
- **No overclaiming:** results are reported with the method and the failures.

---

## 📂 Structure

Planned layout (only `README.md`, `LICENSE`, `assets/` and `board/` exist today):

```text
RAG-Study-Assistant-by-RDJ/
├── README.md          this file
├── LICENSE            MIT
├── assets/            banner and timeline
├── board/             project-board columns and cards
├── data/              (planned) corpus list
├── src/               (planned) ingest, chunk, index, retrieve, answer, api
├── tests/             (planned) unit tests
└── eval/              (planned) labelled questions and results
```

---

## 📈 Progress Log

- **November 5, 2026:** ⬜ Concept defined: README, 7 dated milestones, board cards. No code yet.

*This log is updated when a milestone starts, finishes or slips.*

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../RDJ-Portfolio/)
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
<sub>Status: concept only. This README exists so the plan is public before the work is.</sub>

[⬅ Back to the repository](../README.md) · [AI Engineering](../ai-engineering-by-RDJ/README.md) · [Python Lab](../Programming-by-RDJ/python-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](./LICENSE).

</div>
<!-- rdj:footer:end -->
