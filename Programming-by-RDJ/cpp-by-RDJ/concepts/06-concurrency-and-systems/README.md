<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Concepts › Module 06 · Concurrency and Systems</sub>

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

<img src="../../assets/modules/06-concurrency-and-systems.svg" alt="Concurrency and Systems: Threads, mutexes, atomics, futures, files, sockets. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-7-7C3AED?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Threads, mutexes, atomics, futures, files, sockets*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 05](../05-modern-cpp/) · [C++ Lab](../../README.md)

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

<img src="../../assets/modules/06-concurrency-and-systems-topics.svg" alt="Animated list of the 7 source files in 06-concurrency-and-systems" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** threads, shared state and the operating-system interface, with loopback-only networking.

Convention: one `_N_Name.cpp` plus one `_N_Name.md` per topic, same as the Java and Python labs. Every `.md` has a *Key Differences From Java* section.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file answers | Status |
|---|---|---|:---:|
| 1 | [`_1_ThreadsAndJoin.cpp`](./_1_ThreadsAndJoin.cpp) | How do I start threads in C++ and avoid the join, detach and argument-passing traps? | ✅ |
| 2 | [`_2_MutexAndLockGuard.cpp`](./_2_MutexAndLockGuard.cpp) | How do I protect shared data with mutexes and avoid deadlock? | ✅ |
| 3 | [`_3_AtomicsAndMemoryOrder.cpp`](./_3_AtomicsAndMemoryOrder.cpp) | What do std::atomic, compare_exchange and memory orders guarantee? | ✅ |
| 4 | [`_4_ConditionVariablesAndProducerConsumer.cpp`](./_4_ConditionVariablesAndProducerConsumer.cpp) | How do I build a bounded producer/consumer queue that shuts down cleanly? | ✅ |
| 5 | [`_5_FuturesPromisesAsync.cpp`](./_5_FuturesPromisesAsync.cpp) | How do I get results and exceptions back from other threads with async, promise and packaged_task? | ✅ |
| 6 | [`_6_FileIoWithFstream.cpp`](./_6_FileIoWithFstream.cpp) | How do I read and write text and binary files safely with fstream? | ✅ |
| 7 | [`_7_LoopbackSocketsPosix.cpp`](./_7_LoopbackSocketsPosix.cpp) | How do POSIX TCP sockets work, shown with an echo server and client on loopback? | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, real output, and the gotchas.

### 1. Threads And Join

`std::thread` starts a new thread of execution running a function you give it. You must either `join()` it (wait for it to finish) or `detach()` it (let it run on its own) before the `std::thread` object is destroyed; otherwise the program calls `std::terminate`. Arguments are COPIED into the thread, so to share a variable by reference you must wrap it in `std::ref`. `std::jthread` (C++20) fixes the biggest pitfall by joining automatically and supporting cooperative cancellation. Compile with `-pthread`.

📄 [`_1_ThreadsAndJoin.cpp`](./_1_ThreadsAndJoin.cpp) · 📝 [walkthrough](./_1_ThreadsAndJoin.md)

### 2. Mutex And Lock Guard

When two threads touch the same data and at least one writes, you have a data race, which is undefined behaviour in C++. A `std::mutex` provides mutual exclusion: only the thread holding the lock may touch the data. RAII wrappers (`lock_guard`, `unique_lock`, `scoped_lock`) lock in the constructor and unlock in the destructor, so the lock is released on every exit path including exceptions. `scoped_lock` locks several mutexes together and avoids deadlock. Compile with `-pthread`.

📄 [`_2_MutexAndLockGuard.cpp`](./_2_MutexAndLockGuard.cpp) · 📝 [walkthrough](./_2_MutexAndLockGuard.md)

### 3. Atomics And Memory Order

`std::atomic<T>` makes reads, writes and read-modify-write operations on a single variable indivisible, so many threads can use a counter or flag without a mutex and without a data race. `compare_exchange` is the building block for lock-free updates: "set this to NEW only if it is still OLD". Memory orders control how other memory operations are ordered around an atomic: `relaxed` guarantees only atomicity, while `release`/`acquire` pairs let one thread safely publish data to another. Compile with `-pthread`.

📄 [`_3_AtomicsAndMemoryOrder.cpp`](./_3_AtomicsAndMemoryOrder.cpp) · 📝 [walkthrough](./_3_AtomicsAndMemoryOrder.md)

### 4. Condition Variables And Producer Consumer

A condition variable lets a thread sleep until another thread signals that something has changed, instead of wasting CPU in a loop. The classic use is producer/consumer: a bounded queue where producers wait when it is full and consumers wait when it is empty. The rules are strict: always wait with a predicate, always change the condition while holding the same mutex, and design an explicit shutdown (here a `close()` flag) so blocked threads can wake up and exit. Compile with `-pthread`.

📄 [`_4_ConditionVariablesAndProducerConsumer.cpp`](./_4_ConditionVariablesAndProducerConsumer.cpp) · 📝 [walkthrough](./_4_ConditionVariablesAndProducerConsumer.md)

### 5. Futures Promises Async

A `std::future<T>` is a handle to a result that will be available later, possibly computed on another thread. `std::async` runs a function and hands you the future; `std::promise` is the writing end that you fulfil yourself with `set_value` or `set_exception`; `std::packaged_task` wraps a callable so you control where and when it runs and still get a future. Exceptions thrown in the worker travel through the future and are rethrown by `get()`. Compile with `-pthread`.

📄 [`_5_FuturesPromisesAsync.cpp`](./_5_FuturesPromisesAsync.cpp) · 📝 [walkthrough](./_5_FuturesPromisesAsync.md)

### 6. File Io With Fstream

`std::ofstream` and `std::ifstream` read and write files through the same stream interface as `std::cout` and `std::cin`. A stream is an RAII object: the destructor flushes and closes the file, even when an exception is thrown. You must check for errors yourself, because by default a failed open or read does not throw, it just sets state flags. This file shows text and binary I/O, line-by-line reading, error flags, and cleanup of a temporary directory.

📄 [`_6_FileIoWithFstream.cpp`](./_6_FileIoWithFstream.cpp) · 📝 [walkthrough](./_6_FileIoWithFstream.md)

### 7. Loopback Sockets Posix

A socket is an operating-system handle for network communication. With POSIX sockets you create one with `socket()`, a server then `bind`s, `listen`s and `accept`s, and a client `connect`s; both sides use `send` / `recv` and finally `close`. TCP is a stream of bytes, not a series of messages, so you need loops for partial reads and writes. This file runs a TCP echo server and client in one process on 127.0.0.1 only (the loopback interface; nothing leaves your machine), using port 0 so the OS picks a free port. Compile with `-pthread`.

📄 [`_7_LoopbackSocketsPosix.cpp`](./_7_LoopbackSocketsPosix.cpp) · 📝 [walkthrough](./_7_LoopbackSocketsPosix.md)

## 🧪 Exit Test

*(answer from memory, no code open)*

1. What makes a data race, and which tools (mutex, atomic) fix it and when?
2. Why is `detach` dangerous and why does forgetting `join` abort the program?
3. How does a producer/consumer queue use a condition variable, and why must the wait use a predicate?
4. Why set `SO_RCVTIMEO` on a socket?

## 🚀 Run It

From the repository root (g++ 13 or newer, C++20):

```bash
cd Programming-by-RDJ/cpp-by-RDJ/concepts/06-concurrency-and-systems
g++ -std=c++20 -Wall -Wextra -Wpedantic -O0 -pthread -o /tmp/demo _1_ThreadsAndJoin.cpp
/tmp/demo
```

Swap the file name for any other `_N_Name.cpp` to run that topic. Add `-fsanitize=address,undefined -g` to build with sanitizers. Sockets bind `127.0.0.1` on an OS-assigned port, use timeouts and shut down cleanly. No external host is ever contacted.

## 🧾 Status Note

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

✅ = completed: the `.cpp` file and its `.md` walkthrough are written, the file compiles with zero warnings under `-Wall -Wextra -Wpedantic`, runs with exit code 0 and stable output, and is clean under AddressSanitizer and UndefinedBehaviorSanitizer. Each file's first line states who wrote it.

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

⬅ [Module 05](../05-modern-cpp/) · [C++ Lab](../../README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
