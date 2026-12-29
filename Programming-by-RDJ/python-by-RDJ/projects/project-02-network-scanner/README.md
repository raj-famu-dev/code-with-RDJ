<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [🐍 Python Lab](../../README.md) › Projects › Project 02 · Network Scanner</sub>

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

<img src="../../assets/modules/project-02-network-scanner.svg" alt="Network Scanner: Threaded scanner, limited to your own network. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Threaded scanner, limited to your own network*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[Safety and Ethics](#-safety-and-ethics) •
[How It Works](#-how-it-works) •
[Run It](#-run-it) •
[Tests](#-tests) •
[Sample Run](#-sample-run) •
[Definition of Done](#-definition-of-done) •
[Known Limits](#-known-limits) •
[Files](#-files) •
[Connect](#-lets-connect)

⬅ [Project 01](../project-01-java-ports/) · [Python Lab](../../README.md) · [Project 03](../project-03-perceptron-from-scratch/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🔒 Safety and Ethics](#-safety-and-ethics)
- [🧩 How It Works](#-how-it-works)
- [🚀 Run It](#-run-it)
- [🧪 Tests](#-tests)
- [📊 Sample Run](#-sample-run)
- [✅ Definition of Done](#-definition-of-done)
- [🐛 Known Limits](#-known-limits)
- [🔗 Files](#-files)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/project-02-network-scanner-topics.svg" alt="Animated list of the 1 source files in project-02-network-scanner" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ✅ Completed |
| **Needs** | [`02-oop-and-modules`](../../concepts/02-oop-and-modules/), [`03-file-io-and-json`](../../concepts/03-file-io-and-json/), [`04-network-sockets`](../../concepts/04-network-sockets/) |
| **Folder** | `Programming-by-RDJ/python-by-RDJ/projects/project-02-network-scanner` |
| **Author** | Raj Patel (RDJ) |

> **Stage:** ✅ Completed: written, run and explained.

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description
A multi-threaded TCP connect port scanner with optional banner grabbing, written with the Python standard library only. It is a learning tool for understanding how sockets, thread pools and timeouts work together, and it is hard-limited in code to machines you control (loopback and private address space).

## 📋 Requirements
- Python 3.13, standard library only (`pytest` is needed just to run the tests).
- CLI via `argparse`: `--target` (default `127.0.0.1`), `--ports` (e.g. `1-1024,8080`), `--timeout`, `--threads`, `--json`, plus `--no-banner`.
- `concurrent.futures.ThreadPoolExecutor` for concurrency and `socket.connect_ex` for the connect attempt.
- For open ports, read a banner passively (short timeout, decode errors replaced, truncated to 128 bytes).
- Safety limits enforced in code: allowed targets, port-count cap (2048), thread cap (100), timeout cap (5 s).

## 🔒 Safety and Ethics
**Scanning hosts you do not own, or do not have written permission to test, is illegal in most places (in the US, for example, under the Computer Fraud and Abuse Act) and can get you banned or prosecuted.** Practice only on your own machine, your own private network, or legal labs and CTF platforms.

What the code enforces (and the tests prove):
- The target is resolved first and **refused with exit code 2** unless every address is loopback (`127.0.0.0/8`, `::1`) or RFC1918 (`10/8`, `172.16/12`, `192.168/16`). The check happens before any socket is created, so a refused target receives no packet from this tool.
- IPv4-mapped IPv6 (`::ffff:8.8.8.8`) is judged as the IPv4 address. A hostname must resolve only to allowed addresses, and the scanner connects to the checked IP, not the name.
- There is **no `--force` flag or override**. Port count, threads and timeout are capped.
- Out of scope by design: UDP, SYN/stealth scans, evasion, vulnerability checks, exploitation.

Note: a private address like `192.168.x.x` is only OK if the machine is yours (or you have permission). The code can only check the address range, not ownership; that part is on you.

## 🧩 How It Works
1. `parse_ports` turns `1-1024,8080` into a sorted list and rejects bad or oversized input.
2. `resolve_and_check` validates the target against the allowed networks. Failure raises `ScanError`, and `main` prints it and returns 2.
3. `scan` maps `scan_port` over the ports with a `ThreadPoolExecutor`. Each worker opens a TCP socket, calls `connect_ex` (0 means open), and always closes the socket.
4. For open ports `grab_banner` waits up to 0.3 s for the server to speak first and keeps at most 128 bytes. Nothing is sent, so servers that wait for the client (such as HTTP) show an empty banner.
5. Results are printed as text or JSON.

## 🚀 Run It
```bash
python3 scanner.py                                  # 127.0.0.1, ports 1-1024
python3 scanner.py --ports 1-1024,8080 --timeout 0.5 --threads 50
python3 scanner.py --target 192.168.1.10 --json     # only if it is YOUR machine
python3 scanner.py --target 8.8.8.8                 # refused, exit code 2
```
Exit codes: `0` scan finished, `2` bad arguments or refused target.

## 🧪 Tests
```bash
python3 -m pytest -q
```
Result of the last run: `35 passed`. The tests start their own loopback servers on port 0 (one with a banner, one silent) and cover open/closed detection, banner capture, truncation and decode-error replacement, port parsing, allowed and refused addresses, the caps, the missing `--force`, and JSON shape. The refusal tests replace `socket.socket`, `getaddrinfo` and `create_connection` with functions that fail the test if called, which proves no network access happens for a refused target such as `8.8.8.8`.

## 📊 Sample Run
Output from a real run against two servers started locally (ports are assigned by the OS, so they differ every run; the third port had nothing listening). `elapsed` is a measurement and varies.
```text
Scanning 127.0.0.1 (127.0.0.1): 3 ports, 50 threads, timeout 0.5s
  48219/tcp open  banner: 'SSH-2.0-DemoServer'
  55599/tcp open
2 open, 1 closed/filtered (elapsed 0.302s, a measurement)
```
JSON mode:
```json
{
  "target": "127.0.0.1",
  "resolved": "127.0.0.1",
  "ports_scanned": 3,
  "open": [
    {"port": 48219, "banner": "SSH-2.0-DemoServer"},
    {"port": 55599, "banner": ""}
  ],
  "elapsed_seconds": 0.302
}
```
(The real output is pretty-printed with `indent=2`; shortened here.) Refusal, with no packet sent:
```text
error: REFUSED: '8.8.8.8' -> 8.8.8.8 is not loopback or private (127.0.0.0/8, ::1, 10/8, 172.16/12, 192.168/16). Only scan machines you own. There is no override.
exit code: 2
```

## ✅ Definition of Done
- [x] `python3 scanner.py` runs with stdlib only and exits 0 on loopback.
- [x] `--target`, `--ports`, `--timeout`, `--threads`, `--json` all work.
- [x] Uses `ThreadPoolExecutor` and `socket.connect_ex`.
- [x] Banner grabbing: short timeout, decode errors replaced, truncated to 128 bytes (tested).
- [x] Non-loopback, non-RFC1918 targets exit with code 2 before any connection (tested with sockets disabled).
- [x] Port range, thread and timeout caps enforced (tested); no `--force` exists (tested).
- [x] `python3 -m pytest -q` passes (35 tests).
- [x] `scanner.md` walkthrough contains real output from a run.

## 🐛 Known Limits
- TCP connect scans only; a closed port and a firewalled port both look "closed/filtered".
- Banners are passive: no data is sent, so HTTP and similar servers show nothing.
- The scanner cannot verify ownership of a private address; it only checks the range.
- A hostname is resolved with the system resolver, which may itself contact a DNS server; use IP literals to avoid that.
- Fixed limits: 2048 ports, 100 threads, 5 s timeout per run. Timing results depend on your machine and load.

## 🔗 Files

| File | Kind |
|---|---|
| [`scanner.md`](./scanner.md) | Walkthrough |
| [`scanner.py`](./scanner.py) | Code |
| [`test_scanner.py`](./test_scanner.py) | Tests (pytest) |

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

⬅ [Project 01](../project-01-java-ports/) · [Python Lab](../../README.md) · [Project 03](../project-03-perceptron-from-scratch/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
