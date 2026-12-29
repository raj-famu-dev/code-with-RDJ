<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 05 · Multithreading</sub>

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

<img src="../../assets/modules/05-multithreading.svg" alt="Multithreading: Threads, locks, races, executors. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-14-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Threads, locks, races, executors*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Traps to Hit on Purpose](#-traps-to-hit-on-purpose) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 04](../04-exceptions/) · [Java Lab](../../README.md) · [Module 06](../06-generics/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [📚 Topics](#-topics)
- [📖 Concept Notes](#-concept-notes)
- [🪤 Traps to Hit on Purpose](#-traps-to-hit-on-purpose)
- [🧪 Exit Test](#-exit-test)
- [🚀 Run It](#-run-it)
- [🧾 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/05-multithreading-topics.svg" alt="Animated list of the 14 source files in 05-multithreading" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: NOW (after 03 and 04).** The hardest folder in the repo. Reproduce every bug before fixing it.

Convention: one `_N_Name.java` plus one `_N_Name.md` per topic.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_ThreadBasics` | `Thread` vs `Runnable`; what is the difference between `start()` and `run()`? | ✅ |
| 2 | `_2_RunnableAndCallable` | How do you get a result or an exception back from another thread? | ✅ |
| 3 | `_3_ThreadLifecycle` | NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED; `join`, `sleep`, `interrupt` | ✅ |
| 4 | `_4_RaceConditions` | Make `count++` lose updates across threads and show the wrong total | ✅ |
| 5 | `_5_Synchronized` | Fix the race with `synchronized`; method vs block; what is being locked? | ✅ |
| 6 | `_6_VolatileAndMemoryModel` | Visibility vs atomicity; a stop-flag bug that `volatile` fixes | ✅ |
| 7 | `_7_WaitNotify` | Producer-consumer using `wait`/`notifyAll`; why a `while` loop, not `if` | ✅ |
| 8 | `_8_ExecutorService` | Thread pools, `submit`, `shutdown`, `awaitTermination` | ✅ |
| 9 | `_9_FutureAndCompletableFuture` | Chaining async work, combining results, handling errors | ✅ |
| 10 | `_10_LocksAndAtomics` | `ReentrantLock`, `ReadWriteLock`, `AtomicInteger`, compare with `synchronized` | ✅ |
| 11 | `_11_ConcurrentCollections` | `ConcurrentHashMap`, `CopyOnWriteArrayList`, `BlockingQueue` | ✅ |
| 12 | `_12_Deadlock` | Create a real deadlock, then fix it with lock ordering | ✅ |
| 13 | `_13_VirtualThreads` | Java 21 virtual threads: what problem they solve and when they do not help | ✅ |
| 14 | `_14_ConcurrencyCapstone` | Process many files concurrently and compare sequential vs parallel timing | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Thread Basics

A **thread** is an independent path of execution inside one program. Every Java program starts with one thread, `main`. Creating more lets different pieces of work run at the same time.

📄 [`_1_ThreadBasics.java`](./_1_ThreadBasics.java) · 📝 [walkthrough](./_1_ThreadBasics.md)

### 2. Runnable And Callable

`Runnable` describes work that returns nothing. `Callable<V>` describes work that **returns a value** and may throw a checked exception. A `Future` (here a `FutureTask`) is a handle to a result that may not be ready yet.

📄 [`_2_RunnableAndCallable.java`](./_2_RunnableAndCallable.java) · 📝 [walkthrough](./_2_RunnableAndCallable.md)

### 3. Thread Lifecycle

At any moment a thread is in exactly one of six states, readable with `getState()`. The program provokes each state on purpose and prints it.

📄 [`_3_ThreadLifecycle.java`](./_3_ThreadLifecycle.java) · 📝 [walkthrough](./_3_ThreadLifecycle.md)

### 4. Race Conditions

A **race condition** is a bug where the result depends on how two threads happen to interleave. The classic form is a lost update on a shared counter.

📄 [`_4_RaceConditions.java`](./_4_RaceConditions.java) · 📝 [walkthrough](./_4_RaceConditions.md)

### 5. Synchronized

Every Java object has a built-in lock (a **monitor**). Only one thread at a time can hold it. `synchronized` makes a thread take the lock before entering a block; others wait. It also makes changes made inside visible to the next thread that takes the same lock.

📄 [`_5_Synchronized.java`](./_5_Synchronized.java) · 📝 [walkthrough](./_5_Synchronized.md)

### 6. Volatile And Memory Model

Two different problems hide inside "threads share data":

- **Visibility**: when one thread writes a variable, will another *see* it? Threads may use cached copies, and the JIT compiler may reorder or reuse reads.
- **Atomicity**: can a multi-step operation (`value++`) be interrupted halfway?

`volatile` fixes **visibility** (and ordering). It does **not** give atomicity.

📄 [`_6_VolatileAndMemoryModel.java`](./_6_VolatileAndMemoryModel.java) · 📝 [walkthrough](./_6_VolatileAndMemoryModel.md)

### 7. Wait Notify

When a thread needs a condition that another thread must create (a consumer needs data), it should **wait** instead of looping and checking (busy waiting burns CPU). The producer **notifies** when something changes.

📄 [`_7_WaitNotify.java`](./_7_WaitNotify.java) · 📝 [walkthrough](./_7_WaitNotify.md)

### 8. Executor Service

Creating a thread per task is expensive and gives you no results, errors or cancellation. An **ExecutorService** is a pool of reusable worker threads plus a task queue: you submit tasks, it decides who runs them.

📄 [`_8_ExecutorService.java`](./_8_ExecutorService.java) · 📝 [walkthrough](./_8_ExecutorService.md)

### 9. Future And Completable Future

`Future.get()` blocks, so you cannot say "when this finishes, do that". **CompletableFuture** lets you build a pipeline of steps that run as results arrive. We pass our own executor everywhere so we control (and shut down) the threads.

📄 [`_9_FutureAndCompletableFuture.java`](./_9_FutureAndCompletableFuture.java) · 📝 [walkthrough](./_9_FutureAndCompletableFuture.md)

### 10. Locks And Atomics

`synchronized` is simple but limited. `java.util.concurrent` adds explicit **locks** (`ReentrantLock`, `ReadWriteLock`) and **atomic variables** that make single operations safe without a lock.

📄 [`_10_LocksAndAtomics.java`](./_10_LocksAndAtomics.java) · 📝 [walkthrough](./_10_LocksAndAtomics.md)

### 11. Concurrent Collections

`HashMap` and `ArrayList` have no locking: two threads changing one at once can lose updates or corrupt it. `java.util.concurrent` has versions built for sharing. (The file deliberately does **not** run a broken `HashMap` demo, because its failures are unpredictable.)

📄 [`_11_ConcurrentCollections.java`](./_11_ConcurrentCollections.java) · 📝 [walkthrough](./_11_ConcurrentCollections.md)

### 12. Deadlock

A **deadlock** is when thread 1 holds lock A and wants B while thread 2 holds B and wants A. Both wait forever. It needs all four conditions: mutual exclusion, hold and wait, no preemption, circular wait. Break any one and deadlock is impossible.

📄 [`_12_Deadlock.java`](./_12_Deadlock.java) · 📝 [walkthrough](./_12_Deadlock.md)

### 13. Virtual Threads

A normal **platform thread** wraps an operating-system thread: heavy, so a machine supports only thousands. A **virtual thread** is managed by the JVM and is very light, so hundreds of thousands are possible. When a virtual thread blocks (sleep, network, file), the JVM parks it and lets the underlying OS thread run another one.

📄 [`_13_VirtualThreads.java`](./_13_VirtualThreads.java) · 📝 [walkthrough](./_13_VirtualThreads.md)

### 14. Concurrency Capstone

Combine the folder: threads, a pool, `Callable`/`Future`, `ConcurrentHashMap`, and safe cleanup. The program counts words in 12 generated files and proves the parallel answers match a trusted single-threaded one.

📄 [`_14_ConcurrencyCapstone.java`](./_14_ConcurrencyCapstone.java) · 📝 [walkthrough](./_14_ConcurrencyCapstone.md)

## 🪤 Traps to Hit on Purpose
- Calling `run()` and wondering why nothing is concurrent
- Forgetting `executor.shutdown()` so the program never exits
- Swallowing `InterruptedException`
- Two locks taken in opposite order by two threads
- Assuming `volatile` makes `count++` safe (it does not)

## 🧪 Exit Test

*(answer from memory)*
1. Explain a race condition using your own `_4` output.
2. `synchronized` vs `volatile` vs `AtomicInteger`: which fixes what, and which does not?
3. Name the four conditions for deadlock and break one of them in code.
4. Why would you use a thread pool instead of creating a thread per task?

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/05-multithreading
javac -d out _*.java
java -cp out _1_ThreadBasics
```

`out/` is git-ignored. Swap `_1_ThreadBasics` for any other `_N_Name` class to run that topic.

## 🧾 Status Note

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

✅ = completed: the `.java` file and its `.md` walkthrough are written, compiled and run (race and deadlock demos are timing-dependent, so their numbers differ per run). Each file's first line states who wrote it.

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

⬅ [Module 04](../04-exceptions/) · [Java Lab](../../README.md) · [Module 06](../06-generics/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
