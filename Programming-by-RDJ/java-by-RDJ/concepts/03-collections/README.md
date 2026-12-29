<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [☕ Java Lab](../../README.md) › Concepts › Module 03 · Collections</sub>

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

<img src="../../assets/modules/03-collections.svg" alt="Collections Framework: List, Set, Map, Queue and the cost of each. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-13-7C3AED?style=for-the-badge)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*List, Set, Map, Queue and the cost of each*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Traps to Hit on Purpose](#-traps-to-hit-on-purpose) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 02](../02-oop/) · [Java Lab](../../README.md) · [Module 04](../04-exceptions/) ➡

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

<img src="../../assets/modules/03-collections-topics.svg" alt="Animated list of the 13 source files in 03-collections" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Priority: NOW.** Everything after this folder (streams, Spring, the projects) is built on collections.

Convention: one `_N_Name.java` (sectioned, runnable) plus one `_N_Name.md` (line-by-line walkthrough) per topic, same as `01-basics` and `02-oop`.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file must answer | Status |
|---|---|---|:---:|
| 1 | `_1_CollectionsFrameworkOverview` | Where do `List`, `Set`, `Queue`, `Map` sit in the hierarchy, and why is `Map` not a `Collection`? | ✅ |
| 2 | `_2_ArrayList` | How does it grow? Cost of add at end, add at index 0, `get(i)`, `remove(i)`? | ✅ |
| 3 | `_3_LinkedList` | Why is `get(i)` slow? When is it genuinely faster than `ArrayList`? | ✅ |
| 4 | `_4_HashSet` | How do `hashCode` and `equals` (see `02-oop/_12`) decide what counts as a duplicate? | ✅ |
| 5 | `_5_LinkedHashSetAndTreeSet` | What ordering does each guarantee, and what does `TreeSet` require of its elements? | ✅ |
| 6 | `_6_HashMap` | `put`, `get`, `getOrDefault`, `merge`, `computeIfAbsent`, iterating `entrySet()` | ✅ |
| 7 | `_7_HashMapInternals` | Buckets, collisions, load factor, resizing, long buckets turning into trees | ✅ |
| 8 | `_8_LinkedHashMapAndTreeMap` | Insertion order vs access order vs sorted keys, and the navigation methods | ✅ |
| 9 | `_9_QueueDequePriorityQueue` | FIFO vs LIFO, `ArrayDeque` vs `Stack`, how a `PriorityQueue` orders elements | ✅ |
| 10 | `_10_Iterators` | `Iterator.remove()`, fail-fast behavior, reproduce `ConcurrentModificationException` | ✅ |
| 11 | `_11_ComparableVsComparator` | Natural vs custom ordering, `Comparator.comparing(...).thenComparing(...)` | ✅ |
| 12 | `_12_UtilityAndImmutableCollections` | `Collections` helpers, `List.of` vs `Arrays.asList` vs `unmodifiableList` | ✅ |
| 13 | `_13_CollectionsCapstone` | Word-frequency counter, LRU cache, and a ranked leaderboard in one program | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, the traps and the gotchas.

### 1. Collections Framework Overview

The Collections Framework is a family of interfaces (`List`, `Set`, `Queue`, `Deque`, `Map`) plus classes that implement them. The interface says **what** you can do; the class decides **how** the data is stored and how fast each operation is.

📄 [`_1_CollectionsFrameworkOverview.java`](./_1_CollectionsFrameworkOverview.java) · 📝 [walkthrough](./_1_CollectionsFrameworkOverview.md)

### 2. Array List

`ArrayList` is a resizable wrapper around a plain array. Elements sit side by side, so reading by index is instant, but inserting or removing near the front means shifting everything after it.

📄 [`_2_ArrayList.java`](./_2_ArrayList.java) · 📝 [walkthrough](./_2_ArrayList.md)

### 3. Linked List

`LinkedList` is a chain of nodes. Each node stores a value and links to its neighbours. Java's version is doubly linked and implements both `List` and `Deque`.

📄 [`_3_LinkedList.java`](./_3_LinkedList.java) · 📝 [walkthrough](./_3_LinkedList.md)

### 4. Hash Set

A `HashSet` stores each value at most once and finds values in O(1) on average. It uses `hashCode()` to pick a bucket and `equals()` to confirm a match. This ties directly back to `02-oop/_12_EqualsHashCodeToString`.

📄 [`_4_HashSet.java`](./_4_HashSet.java) · 📝 [walkthrough](./_4_HashSet.md)

### 5. Linked Hash Set And Tree Set

Three sets, three ordering promises: `HashSet` (none), `LinkedHashSet` (insertion order), `TreeSet` (sorted).

📄 [`_5_LinkedHashSetAndTreeSet.java`](./_5_LinkedHashSetAndTreeSet.java) · 📝 [walkthrough](./_5_LinkedHashSetAndTreeSet.md)

### 6. Hash Map

A `HashMap` stores key → value pairs with O(1) average lookup. It is the most used collection in everyday Java.

📄 [`_6_HashMap.java`](./_6_HashMap.java) · 📝 [walkthrough](./_6_HashMap.md)

### 7. Hash Map Internals

A hash map is an **array of buckets**. `key.hashCode()` is turned into an array index, so the right bucket is found in one step. This file builds a simplified `MiniMap` to make that visible; the real `java.util.HashMap` is more sophisticated.

📄 [`_7_HashMapInternals.java`](./_7_HashMapInternals.java) · 📝 [walkthrough](./_7_HashMapInternals.md)

### 8. Linked Hash Map And Tree Map

Three maps, three ordering promises: `HashMap` (none), `LinkedHashMap` (insertion or access order), `TreeMap` (sorted keys).

📄 [`_8_LinkedHashMapAndTreeMap.java`](./_8_LinkedHashMapAndTreeMap.java) · 📝 [walkthrough](./_8_LinkedHashMapAndTreeMap.md)

### 9. Queue Deque Priority Queue

A `Queue` holds items waiting to be processed. `Deque` works at both ends (so it can also be a stack). `PriorityQueue` always hands back the "best" item first rather than the oldest.

📄 [`_9_QueueDequePriorityQueue.java`](./_9_QueueDequePriorityQueue.java) · 📝 [walkthrough](./_9_QueueDequePriorityQueue.md)

### 10. Iterators

An `Iterator` is a cursor that walks a collection one element at a time. The for-each loop is shorthand for it. Understanding it explains `ConcurrentModificationException`.

📄 [`_10_Iterators.java`](./_10_Iterators.java) · 📝 [walkthrough](./_10_Iterators.md)

### 11. Comparable Vs Comparator

Sorting needs a rule for "which comes first". `Comparable` builds **one natural rule into the class**. `Comparator` is a rule supplied **from outside**, and you can have as many as you like.

📄 [`_11_ComparableVsComparator.java`](./_11_ComparableVsComparator.java) · 📝 [walkthrough](./_11_ComparableVsComparator.md)

### 12. Utility And Immutable Collections

`Collections` (with an **s**) is a class of static helper methods. Separately, Java has several kinds of read-only or fixed-size collections that look similar but behave differently.

📄 [`_12_UtilityAndImmutableCollections.java`](./_12_UtilityAndImmutableCollections.java) · 📝 [walkthrough](./_12_UtilityAndImmutableCollections.md)

### 13. Collections Capstone

Three small programs that combine what the folder covered: counting with a `Map`, caching with a `LinkedHashMap`, and ranking with `Comparator` chains.

📄 [`_13_CollectionsCapstone.java`](./_13_CollectionsCapstone.java) · 📝 [walkthrough](./_13_CollectionsCapstone.md)

## 🪤 Traps to Hit on Purpose

*(write a failing example, then fix it)*
- Modifying a list while looping over it
- Using a mutable object as a `HashMap` key, then changing it
- `equals` overridden without `hashCode`
- `List<Integer>.remove(1)` vs `remove(Integer.valueOf(1))`
- `Arrays.asList(...)` is fixed-size; `List.of(...)` is immutable

## 🧪 Exit Test

*(answer from memory, no code open)*
1. Walk through what happens inside `HashMap.put("a", 1)` step by step.
2. Pick the right collection for: unique names in insertion order; top-K scores; undo history; cache with eviction.
3. Give the time complexity of the main operations of `ArrayList`, `LinkedList`, `HashMap`, `TreeMap`, `PriorityQueue`.
4. Why does `ConcurrentModificationException` exist?

## 🚀 Run It

From the repository root (JDK 21):

```bash
cd Programming-by-RDJ/java-by-RDJ/concepts/03-collections
javac -d out _*.java
java -cp out _1_CollectionsFrameworkOverview
```

`out/` is git-ignored. Swap `_1_CollectionsFrameworkOverview` for any other `_N_Name` class to run that topic.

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

⬅ [Module 02](../02-oop/) · [Java Lab](../../README.md) · [Module 04](../04-exceptions/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../LICENSE).

</div>
<!-- rdj:footer:end -->
