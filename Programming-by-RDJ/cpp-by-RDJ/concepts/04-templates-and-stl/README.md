<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Concepts › Module 04 · Templates and STL</sub>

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

<img src="../../assets/modules/04-templates-and-stl.svg" alt="Templates and the STL: Generics, concepts, containers, algorithms. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Generics, concepts, containers, algorithms*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 03](../03-oop/) · [C++ Lab](../../README.md) · [Module 05](../05-modern-cpp/) ➡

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

<img src="../../assets/modules/04-templates-and-stl-topics.svg" alt="Animated list of the 8 source files in 04-templates-and-stl" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** generic programming and the standard library, compared with Java generics and collections.

Convention: one `_N_Name.cpp` plus one `_N_Name.md` per topic, same as the Java and Python labs. Every `.md` has a *Key Differences From Java* section.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file answers | Status |
|---|---|---|:---:|
| 1 | [`_1_FunctionAndClassTemplates.cpp`](./_1_FunctionAndClassTemplates.cpp) | How do function and class templates generate code for each type, and how is T deduced? | ✅ |
| 2 | [`_2_ConceptsAndConstraints.cpp`](./_2_ConceptsAndConstraints.cpp) | How do C++20 concepts constrain templates and give readable errors? | ✅ |
| 3 | [`_3_SequenceContainers.cpp`](./_3_SequenceContainers.cpp) | Which sequence container (vector, deque, list, array) should I use and what does each operation cost? | ✅ |
| 4 | [`_4_AssociativeContainers.cpp`](./_4_AssociativeContainers.cpp) | How do ordered and hashed containers differ, and why can map operator[] silently insert? | ✅ |
| 5 | [`_5_IteratorsAndAlgorithms.cpp`](./_5_IteratorsAndAlgorithms.cpp) | How do iterators, standard algorithms, erase-remove and ranges work together? | ✅ |
| 6 | [`_6_LambdasAndFunctional.cpp`](./_6_LambdasAndFunctional.cpp) | How do lambda captures work and when does a captured reference dangle? | ✅ |
| 7 | [`_7_ComparatorsAndHashing.cpp`](./_7_ComparatorsAndHashing.cpp) | How do I give my own types an ordering for map/priority_queue and a hash for unordered_map? | ✅ |
| 8 | [`_8_TemplateTraitsAndSFINAE.cpp`](./_8_TemplateTraitsAndSFINAE.cpp) | How do type traits, if constexpr and SFINAE let templates adapt to the type they get? | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, real output, and the gotchas.

### 1. Function And Class Templates

A template is a recipe the compiler uses to generate real code for each type you use it with. `template <typename T> T maxOf(T a, T b)` is not a function yet; `maxOf(3, 7)` makes the compiler stamp out `int maxOf(int, int)`. Class templates such as `Stack<T>` work the same way and are how the entire standard library (`vector`, `map`, ...) is built.

Because the code is generated per type, templates are as fast as hand-written code for each type, and the compiler can check and optimize each instance. The price is longer compile times and long error messages.

📄 [`_1_FunctionAndClassTemplates.cpp`](./_1_FunctionAndClassTemplates.cpp) · 📝 [walkthrough](./_1_FunctionAndClassTemplates.md)

### 2. Concepts And Constraints

A C++20 concept is a named, compile-time-checked requirement on a template parameter, such as "T must be a number" or "T must support `+`". You write the requirement once and use it to constrain templates, which documents intent and produces error messages that name the unmet requirement at the call site.

Before concepts, constraints were done indirectly with SFINAE tricks (file 8). Concepts replace most of that with readable code.

📄 [`_2_ConceptsAndConstraints.cpp`](./_2_ConceptsAndConstraints.cpp) · 📝 [walkthrough](./_2_ConceptsAndConstraints.md)

### 3. Sequence Containers

The standard library gives you four main sequence containers: `std::vector` (a growable contiguous array), `std::deque` (chunks with cheap insertion at both ends), `std::list` (doubly linked nodes) and `std::array` (a fixed-size array). Which one you choose decides how many element copies, moves and allocations your program performs.

This file checks the textbook complexity claims by COUNTING element moves and copies with an instrumented type, not by timing. No timings are printed or claimed.

📄 [`_3_SequenceContainers.cpp`](./_3_SequenceContainers.cpp) · 📝 [walkthrough](./_3_SequenceContainers.md)

### 4. Associative Containers

Associative containers look things up by key instead of by position. The ordered family (`std::map`, `std::set`, `std::multimap`) keeps keys sorted in a balanced tree: O(log n) operations and sorted iteration. The unordered family (`std::unordered_map`, `std::unordered_set`) hashes keys into buckets: average O(1) lookups and no order.

The ordering-vs-hashing choice and one infamous trap (`operator[]` inserts) are what you must understand to use them correctly.

📄 [`_4_AssociativeContainers.cpp`](./_4_AssociativeContainers.cpp) · 📝 [walkthrough](./_4_AssociativeContainers.md)

### 5. Iterators And Algorithms

An iterator is a small object that points into a container and can move. Algorithms such as `std::sort`, `std::find_if`, `std::transform` and `std::accumulate` work on ranges of iterators and know nothing about the container itself, so one algorithm works for many containers. C++20 `std::ranges` lets you pass the container directly and build lazy pipelines of views.

📄 [`_5_IteratorsAndAlgorithms.cpp`](./_5_IteratorsAndAlgorithms.cpp) · 📝 [walkthrough](./_5_IteratorsAndAlgorithms.md)

### 6. Lambdas And Functional

A lambda is an inline, unnamed function object: `[captures](params) { body }`. The compiler turns it into a small class whose `operator()` is the body and whose members are the captured variables. Captures decide whether the lambda holds copies or references to variables from the surrounding scope, and that choice is where nearly all lambda bugs come from.

`std::function` is a general wrapper that can store any callable with a given signature.

📄 [`_6_LambdasAndFunctional.cpp`](./_6_LambdasAndFunctional.cpp) · 📝 [walkthrough](./_6_LambdasAndFunctional.md)

### 7. Comparators And Hashing

Containers need to know how to compare and identify your types. Ordered containers (`map`, `set`, `priority_queue`, `sort`) use a comparator that must be a "strict weak ordering". Unordered containers (`unordered_map`, `unordered_set`) need a hash function and an equality test that agree: equal values must produce equal hashes.

This is the C++ version of Java's `Comparator` and `equals`/`hashCode` contract.

📄 [`_7_ComparatorsAndHashing.cpp`](./_7_ComparatorsAndHashing.cpp) · 📝 [walkthrough](./_7_ComparatorsAndHashing.md)

### 8. Template Traits And SFINAE

Type traits (`<type_traits>`) are tiny compile-time functions that ask or transform facts about TYPES: "is this an integer?", "remove the reference from this type". Combined with `if constexpr`, SFINAE and `static_assert`, they let a template change its behavior or refuse to compile depending on the type it receives.

SFINAE ("Substitution Failure Is Not An Error") is the older technique: if forming a template's signature fails for some type, that overload is quietly dropped. C++20 concepts replace most of it, but you will meet SFINAE in existing code, so you need to read it.

📄 [`_8_TemplateTraitsAndSFINAE.cpp`](./_8_TemplateTraitsAndSFINAE.cpp) · 📝 [walkthrough](./_8_TemplateTraitsAndSFINAE.md)

## 🧪 Exit Test

*(answer from memory, no code open)*

1. What does `operator[]` do on a missing key in `std::map`, and why is that a trap?
2. Which operations invalidate `std::vector` iterators, and why?
3. What does a C++20 concept give you over an unconstrained template?
4. Explain the erase-remove idiom.

## 🚀 Run It

From the repository root (g++ 13 or newer, C++20):

```bash
cd Programming-by-RDJ/cpp-by-RDJ/concepts/04-templates-and-stl
g++ -std=c++20 -Wall -Wextra -Wpedantic -O0 -o /tmp/demo _1_FunctionAndClassTemplates.cpp
/tmp/demo
```

Swap the file name for any other `_N_Name.cpp` to run that topic. Add `-fsanitize=address,undefined -g` to build with sanitizers.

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

⬅ [Module 03](../03-oop/) · [C++ Lab](../../README.md) · [Module 05](../05-modern-cpp/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
