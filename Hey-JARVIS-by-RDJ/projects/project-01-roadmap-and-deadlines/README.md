<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../README.md) › [🎙️ Hey-JARVIS](../../README.md) › Projects › Project 01 · Roadmap and Deadlines</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/timeline.svg" alt="Eight milestones from November 5, 2026 to March 14, 2027. None started." width="100%"/>

<br/>

![Milestones](https://img.shields.io/badge/Milestones%20Done-0%20of%208-6B7280?style=for-the-badge)
![Start](https://img.shields.io/badge/Start-Nov%205%2C%202026-0EA5E9?style=for-the-badge)
![Target](https://img.shields.io/badge/Target%20Finish-Mar%2014%2C%202027-22C55E?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Planned-yellow?style=for-the-badge)

### *Roadmap and deadlines for Hey-JARVIS-by-RDJ*

[Parent project](../../README.md) •
[Milestones](#-milestones) •
[Dates](#-deadline-table) •
[Rules](#-how-deadlines-work) •
[Risks](#-risks-and-buffers) •
[Log](#-milestone-log) •
[Connect](#-lets-connect)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [👋 About](#-about)
- [🗺️ Milestones](#-milestones)
- [📅 Deadline Table](#-deadline-table)
- [📏 How Deadlines Work](#-how-deadlines-work)
- [⚠️ Risks and Buffers](#-risks-and-buffers)
- [📈 Milestone Log](#-milestone-log)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 👋 About

This is the planning project for [`Hey-JARVIS-by-RDJ`](../../README.md). It turns the build into **8 milestones**, each with a deadline, tasks and a **proof of done**, so progress is checkable instead of felt.

**The dates are targets I set on November 5, 2026, not promises.** They assume a student schedule (classes, finals, breaks), and they are meant to be edited when reality changes. When a date moves, the log at the bottom says why.

---

## 🗺️ Milestones

### M0: Foundation (Nov 5 to Nov 22, 2026)
- **Learn:** Python environments and packages, reading and writing audio as NumPy arrays, FastAPI basics
- **Tasks:** set up the project folder and virtual environment; record 5 seconds from the mic and play it back; write one "hello" FastAPI endpoint
- **Proof of done:** a script that records and plays audio, and a FastAPI endpoint with one passing test

### M1: Typed assistant (Nov 23 to Dec 6, 2026)
- **Learn:** calling an LLM API, system prompts and persona, conversation history
- **Tasks:** command-line chat loop; JARVIS persona prompt that keeps replies short; history trimming
- **Proof of done:** a saved transcript of at least 10 turns, with the persona prompt committed
- **Buffer:** finals fall in this window, so this milestone is deliberately small

### M2: Tools and safety (Dec 7 to Dec 20, 2026)
- **Learn:** tool / function calling, input validation, allow-list design, logging
- **Tasks:** tools for time, notes and file search; one confirm-before-acting tool; a request log
- **Proof of done:** unit tests pass, **including tests where the assistant must refuse** a request

### M3: Text-to-speech (Dec 21, 2026 to Jan 3, 2027)
- **Learn:** local TTS (`pyttsx3`, then Piper), streaming replies
- **Tasks:** speak the typed assistant's replies; start speaking before the full answer is ready
- **Proof of done:** a recorded demo clip, and a measured time-to-first-sound

### M4: Speech-to-text and VAD (Jan 4 to Jan 24, 2027)
- **Learn:** voice activity detection, Whisper (`faster-whisper`), word error rate (WER)
- **Tasks:** detect when I stop talking; transcribe the request; wire it to the assistant
- **Proof of done:** WER measured on a small recorded clip set, with the clips and method in `eval/`

### M5: Wake word (Jan 25 to Feb 7, 2027)
- **Learn:** keyword spotting (openWakeWord or Porcupine), hit rate vs. false triggers
- **Tasks:** always-listening loop that fires only on "Hey, JARVIS"; tune the threshold
- **Proof of done:** hit and false-trigger counts on recorded test clips, including background noise

### M6: Evaluation set and results (Feb 8 to Feb 28, 2027)
- **Learn:** building an eval set, metrics, honest failure analysis
- **Tasks:** 50 or more test requests; measure tool-call accuracy and end-to-end latency; list the failures
- **Proof of done:** a results table and a written failure-case section in the parent README

### M7: Polish, demo and write-up (Mar 1 to Mar 14, 2027)
- **Tasks:** README run instructions, a short demo video, one public technical write-up
- **Proof of done:** a fresh clone runs from the README alone, and the write-up has a published URL

---

## 📅 Deadline Table

| # | Milestone | Start | Deadline | Status |
|:-:|---|---|---|:-:|
| M0 | Foundation | Nov 5, 2026 | **Nov 22, 2026** | ⬜ Not Started |
| M1 | Typed assistant | Nov 23, 2026 | **Dec 6, 2026** | ⬜ Not Started |
| M2 | Tools and safety | Dec 7, 2026 | **Dec 20, 2026** | ⬜ Not Started |
| M3 | Text-to-speech | Dec 21, 2026 | **Jan 3, 2027** | ⬜ Not Started |
| M4 | Speech-to-text and VAD | Jan 4, 2027 | **Jan 24, 2027** | ⬜ Not Started |
| M5 | Wake word | Jan 25, 2027 | **Feb 7, 2027** | ⬜ Not Started |
| M6 | Evaluation set and results | Feb 8, 2027 | **Feb 28, 2027** | ⬜ Not Started |
| M7 | Polish, demo and write-up | Mar 1, 2027 | **Mar 14, 2027** | ⬜ Not Started |

**Status key:** ✅ done (proof committed) · 🔄 in progress · ⬜ not started · ⚠️ late (new date and reason in the log)

---

## 📏 How Deadlines Work

1. **Done means proof.** A milestone turns ✅ only when its "proof of done" is committed and runs.
2. **Order matters.** The wake word comes last on purpose: the typed assistant must work before audio makes debugging harder.
3. **Slip honestly.** If a deadline is missed, mark it ⚠️, set a new date and write why in the log. Never quietly edit the old one.
4. **Cut scope, not proof.** If time runs out, drop a feature (for example, streaming TTS), not the tests or the evaluation.

---

## ⚠️ Risks and Buffers

| Risk | Plan |
|---|---|
| Finals (early to mid December) | M1 is small, and M2 can slip a week into the winter break |
| Wake-word false triggers | Tune on recorded clips, and keep a push-to-talk fallback |
| API cost or rate limits | Support a local model through Ollama as a fallback |
| Microphone or driver problems across machines | Record test clips once and test against files, not live audio |
| Scope creep | Anything not in a milestone goes on a "later" list in this README |

---

## 📈 Milestone Log

- **November 5, 2026:** ⬜ Roadmap written. Nothing started yet.

*This log is updated when a milestone starts, finishes or slips, to keep the record honest.*

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../../../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../RDJ-Portfolio/)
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
[⬅ Back to Hey-JARVIS-by-RDJ](../../README.md) · [Back to the repository](../../../README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
