<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 14 · DSA in Java</sub>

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

<img src="../../assets/modules/14-dsa-in-java.svg" alt="Data Structures and Algorithms: Built from scratch, checked against the JDK. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Built from scratch, checked against the JDK*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Algorithms to Cover](#-algorithms-to-cover) •
[Problem Log](#-problem-log) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 13](../13-design-patterns/) · [Java Lab](../../README.md) · [Module 15](../15-spring-boot/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 Overview](#-overview)
- [📚 Topics](#-topics)
- [📖 Concept Notes](#-concept-notes)
- [🧭 Algorithms to Cover](#-algorithms-to-cover)
- [📒 Problem Log](#-problem-log)
- [🚀 Run It](#-run-it)
- [🧾 Status Note](#-status-note)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/14-dsa-in-java-topics.svg" alt="Animated list of the 8 source files in 14-dsa-in-java" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: RUNS IN PARALLEL, 30 minutes a day.** Implement the structures yourself with no `java.util` collections.

Convention: one `_N_Name.java` plus one `_N_Name.md` per structure (with Big-O of every operation in the `.md`).

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics
| # | File | Status |
|---|---|:---:|
| 1 | `_1_DynamicArray` | ✅ |
| 2 | `_2_LinkedList` (singly, then doubly) | ✅ |
| 3 | `_3_StackAndQueue` | ✅ |
| 4 | `_4_HashMapWithChaining` | ✅ |
| 5 | `_5_BinarySearchTree` | ✅ |
| 6 | `_6_MinHeap` | ✅ |
| 7 | `_7_GraphBfsDfs` | ✅ |
| 8 | `_8_Trie` | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Dynamic Array

An array has a fixed size. A **dynamic array** hides a plain `Object[]` behind `add`/`get`/`remove` and, when the array fills up, allocates a **bigger one and copies** everything across. The trick is *how much* bigger: **doubling**. That makes `add` cheap on average even though one unlucky `add` costs a full copy.

📄 [`_1_DynamicArray.java`](./_1_DynamicArray.java) · 📝 [walkthrough](./_1_DynamicArray.md)

### 2. Linked List

A linked list stores each element in a **node** that holds a reference to the next node (singly) or to both neighbours (doubly). There is no index arithmetic: to reach position `i` you walk `i` links. In return, inserting or removing next to a node you already hold is just pointer changes, with no shifting.

📄 [`_2_LinkedList.java`](./_2_LinkedList.java) · 📝 [walkthrough](./_2_LinkedList.md)

### 3. Stack And Queue

A **stack** is last-in-first-out (a pile of plates: `push`, `pop`, `peek`). A **queue** is first-in-first-out (a line: `enqueue` at the back, `dequeue` from the front). Both are *restricted interfaces*: you give up random access so that every operation can be **O(1)**.

Three implementations here: a stack on an array, a queue on linked nodes, and a queue on a **ring buffer** (circular array).

📄 [`_3_StackAndQueue.java`](./_3_StackAndQueue.java) · 📝 [walkthrough](./_3_StackAndQueue.md)

### 4. Hash Map With Chaining

A hash map turns a key into an array index so lookups do not scan. Different keys can land on the same index (a **collision**), so each array slot (**bucket**) holds a small linked **chain** of entries. `03-collections/_7_HashMapInternals` shows the minimal idea; this file adds resizing, removal, null keys and an oracle test.

📄 [`_4_HashMapWithChaining.java`](./_4_HashMapWithChaining.java) · 📝 [walkthrough](./_4_HashMapWithChaining.md)

### 5. Binary Search Tree

A **binary search tree** keeps one rule at every node: everything in the **left** subtree is smaller, everything in the **right** subtree is larger. Searching then discards a whole subtree per step, like binary search on a sorted array, but inserts and removals do not need to shift anything.

📄 [`_5_BinarySearchTree.java`](./_5_BinarySearchTree.java) · 📝 [walkthrough](./_5_BinarySearchTree.md)

### 6. Min Heap

A **min-heap** always lets you take the smallest element first, in O(log n), without keeping everything sorted. It is a **complete binary tree stored in a plain array**:

```
parent of i  = (i - 1) / 2
left child   = 2i + 1
right child  = 2i + 2
```

One rule: **every parent is <= its children.** That puts the minimum at index 0. It says nothing about left versus right, so a heap is *not* sorted and cannot be searched quickly.

📄 [`_6_MinHeap.java`](./_6_MinHeap.java) · 📝 [walkthrough](./_6_MinHeap.md)

### 7. Graph Bfs Dfs

A **graph** is vertices joined by edges (undirected: both ways; directed: one way). It models maps, networks, dependencies, social links. It is stored here as an **adjacency list**: for each vertex, an array of its neighbours, built from plain `int[][]` (no `java.util` collections inside the graph).

Two ways to explore it:

- **BFS** (breadth-first): visit in rings of distance from the start, using a **queue**.
- **DFS** (depth-first): go as deep as possible, then backtrack, using a **stack** (or recursion).

📄 [`_7_GraphBfsDfs.java`](./_7_GraphBfsDfs.java) · 📝 [walkthrough](./_7_GraphBfsDfs.md)

### 8. Trie

A **trie** stores words as paths: one node per character, starting from an empty root. A flag on a node says "a stored word ends here". Words that share a prefix share the nodes of that prefix, so "does anything start with `ca`?" is a walk of two steps, regardless of how many words are stored.

This version supports lowercase `a` to `z` only, with a fixed `Node[26]` of children, so no `java.util` collection is inside it.

📄 [`_8_Trie.java`](./_8_Trie.java) · 📝 [walkthrough](./_8_Trie.md)

Every `.md` has a Big-O table, and every `.java` checks its structure against the matching `java.util` class on thousands of seeded random operations (the JDK class is used **only** as the reference in `main`, never inside the structure).

## 🧭 Algorithms to Cover
Binary search and variants, merge sort, quicksort, two pointers, sliding window, recursion and backtracking, dynamic programming (knapsack, LIS, edit distance), Dijkstra, topological sort, union-find.

**Status: ⬜ not written yet.** Only BFS, DFS and topological sort appear so far (inside `_7_GraphBfsDfs`). The rest of this list is still open.

## 📒 Problem Log
Keep a [`problems.md`](./problems.md) in this folder: date, problem, link, topic, attempts, time, what went wrong. The count in this file is the only number you are allowed to quote.

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/14-dsa-in-java
javac -d out _*.java
java -cp out _1_DynamicArray
```

`out/` is git-ignored. Swap `_1_DynamicArray` for any other `_N_Name` class to run that topic.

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

⬅ [Module 13](../13-design-patterns/) · [Java Lab](../../README.md) · [Module 15](../15-spring-boot/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
