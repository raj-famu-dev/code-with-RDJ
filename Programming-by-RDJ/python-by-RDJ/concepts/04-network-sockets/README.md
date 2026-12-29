<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [🐍 Python Lab](../../README.md) › Concepts › Module 04 · Network Sockets</sub>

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

<img src="../../assets/modules/04-network-sockets.svg" alt="Network Sockets: TCP, UDP, HTTP and binary protocols on loopback. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-7-7C3AED?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*TCP, UDP, HTTP and binary protocols on loopback*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 03](../03-file-io-and-json/) · [Python Lab](../../README.md) · [Module 05](../05-data-science-core/) ➡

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

<img src="../../assets/modules/04-network-sockets-topics.svg" alt="Animated list of the 7 source files in 04-network-sockets" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** networking fundamentals on your own machine only: sockets, protocols and framing.

Convention: one `_N_Name.py` plus one `_N_Name.md` per topic, same as the Java lab. Every `.md` has a *Key Differences From Java* section.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** run and verified.

## 📚 Topics

| # | File | Question the file answers | Status |
|---|---|---|:---:|
| 1 | [`_1_TcpEchoServerAndClient.py`](./_1_TcpEchoServerAndClient.py) | How do I build a TCP echo server and client with sockets on loopback? | ✅ |
| 2 | [`_2_UdpSockets.py`](./_2_UdpSockets.py) | How do UDP sockets differ from TCP, and what happens to message boundaries? | ✅ |
| 3 | [`_3_ThreadedServerMultipleClients.py`](./_3_ThreadedServerMultipleClients.py) | How do I serve many clients at once with a thread per client and shut down cleanly? | ✅ |
| 4 | [`_4_HttpWithStdlibAndRequests.py`](./_4_HttpWithStdlibAndRequests.py) | How do I run a tiny local HTTP JSON server and query it with urllib and requests? | ✅ |
| 5 | [`_5_BinaryProtocolsStruct.py`](./_5_BinaryProtocolsStruct.py) | How do I design, pack and parse a binary packet header with struct and a checksum? | ✅ |
| 6 | [`_6_PortCheckingOnLocalhost.py`](./_6_PortCheckingOnLocalhost.py) | How do I check whether a port is open or closed on my own machine, and why only my own? | ✅ |
| 7 | [`_7_SocketErrorsAndTimeouts.py`](./_7_SocketErrorsAndTimeouts.py) | How do I handle refused connections, timeouts, partial reads and clean shutdown? | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, real output, and the gotchas.

### 1. Tcp Echo Server And Client

TCP is the reliable, ordered, connection-based transport underneath HTTP, SSH and most internet services. A **server** creates a socket, binds it to an address and port, listens, and accepts connections; a **client** creates a socket and connects. After that both sides exchange **bytes** with `sendall()` and `recv()`. This file builds the smallest complete example, an echo server running in a background thread, entirely on the loopback address `127.0.0.1`, so nothing ever leaves your computer.

📄 [`_1_TcpEchoServerAndClient.py`](./_1_TcpEchoServerAndClient.py) · 📝 [walkthrough](./_1_TcpEchoServerAndClient.md)

### 2. Udp Sockets

UDP is the "fire and forget" transport: there is no connection, each `sendto()` sends one self-contained **datagram** to an address, and each `recvfrom()` returns exactly one datagram along with the sender's address. Unlike TCP's byte stream, UDP preserves message boundaries, but it gives no promise of delivery, ordering or duplicate protection. It is used for DNS, games, video and anything where speed matters more than perfect delivery. All code here runs on loopback only.

📄 [`_2_UdpSockets.py`](./_2_UdpSockets.py) · 📝 [walkthrough](./_2_UdpSockets.md)

### 3. Threaded Server Multiple Clients

A server that handles one client at a time makes everyone else wait, because `accept()` and `recv()` block. The simplest fix is **one thread per client**: an acceptor loop takes each new connection and hands it to a fresh thread. Threads share memory, so shared state such as a request counter must be protected by a lock, and the server needs a clean shutdown procedure (stop accepting, wait for workers, close the socket). Everything here runs on loopback with timeouts and joined threads.

📄 [`_3_ThreadedServerMultipleClients.py`](./_3_ThreadedServerMultipleClients.py) · 📝 [walkthrough](./_3_ThreadedServerMultipleClients.md)

### 4. Http With Stdlib And Requests

HTTP is a text protocol on top of TCP: a client sends a request (method, path, headers, optional body) and the server answers with a status code, headers and a body, very often JSON. This file starts a tiny JSON API on loopback using `http.server.ThreadingHTTPServer`, then calls it two ways: `urllib` from the standard library and the popular third-party `requests` library. You see status codes, headers, JSON, POST bodies, error handling and timeouts without touching the internet.

📄 [`_4_HttpWithStdlibAndRequests.py`](./_4_HttpWithStdlibAndRequests.py) · 📝 [walkthrough](./_4_HttpWithStdlibAndRequests.md)

### 5. Binary Protocols Struct

Many network protocols are not text but tightly packed binary: a fixed header whose bytes mean things like "protocol version", "message type" and "payload length", followed by data. Python's `struct` module converts between Python numbers and those raw bytes using a compact format string such as `">HBBHHI"`. This file designs a tiny packet format, packs and parses it, adds a CRC-32 checksum, and parses a hand-typed byte string. It is **entirely offline**: no sockets, no packet capture, no network access.

📄 [`_5_BinaryProtocolsStruct.py`](./_5_BinaryProtocolsStruct.py) · 📝 [walkthrough](./_5_BinaryProtocolsStruct.md)

### 6. Port Checking On Localhost

A TCP port is "open" when a program is listening on it and a connection attempt succeeds, and "closed" when the machine actively refuses the attempt. `socket.connect_ex()` tries to connect and returns an error code instead of raising an exception, which makes it a simple building block for port checks. In this file the checker only ever probes **your own machine (127.0.0.1)**: it refuses any other address on purpose. Scanning systems you do not own or have written permission to test can be illegal and violates most network policies.

📄 [`_6_PortCheckingOnLocalhost.py`](./_6_PortCheckingOnLocalhost.py) · 📝 [walkthrough](./_6_PortCheckingOnLocalhost.md)

### 7. Socket Errors And Timeouts

Network code fails in ways ordinary code does not: the other side may not exist, may stay silent, may close halfway through a message, or may deliver your data in unexpected pieces. This file demonstrates each failure on loopback and the standard fixes: catch `ConnectionRefusedError`, use timeouts, loop on `recv()` until you have all the bytes, add a **length prefix** to frame messages on a byte stream, set `SO_REUSEADDR` so a restarted server can rebind, and shut down gracefully.

📄 [`_7_SocketErrorsAndTimeouts.py`](./_7_SocketErrorsAndTimeouts.py) · 📝 [walkthrough](./_7_SocketErrorsAndTimeouts.md)

## 🧪 Exit Test

*(answer from memory, no code open)*

1. Why does TCP need message framing (for example a length prefix) and UDP does not?
2. What does `connect_ex` return, and why does this module only ever check `127.0.0.1`?
3. Why bind to port `0`, and what goes wrong if you forget a timeout?
4. What is the difference between a thread-per-client server and one that multiplexes with `select`?

## 🚀 Run It

From the repository root (Python 3.13):

```bash
cd Programming-by-RDJ/python-by-RDJ/concepts/04-network-sockets
python3 _1_TcpEchoServerAndClient.py
```

Swap the file name for any other `_N_Name.py` to run that topic. Everything binds to `127.0.0.1` on an OS-assigned port, uses timeouts, and shuts down cleanly. No external host is ever contacted.

## 🧾 Status Note

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

✅ = completed: the `.py` file and its `.md` walkthrough are written, and the file has been run with exit code 0 and stable output (timing lines are labelled measurements). Each file's first line states who wrote it.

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

⬅ [Module 03](../03-file-io-and-json/) · [Python Lab](../../README.md) · [Module 05](../05-data-science-core/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
