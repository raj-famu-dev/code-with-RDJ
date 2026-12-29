<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Concepts › Module 01 · Basics</sub>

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

<img src="../../assets/modules/01-basics.svg" alt="C++ Basics: Types, control flow, functions, vectors, strings, I/O. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-9-7C3AED?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Types, control flow, functions, vectors, strings, I/O*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

[C++ Lab](../../README.md) · [Module 02](../02-pointers-and-memory/) ➡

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

<img src="../../assets/modules/01-basics-topics.svg" alt="Animated list of the 9 source files in 01-basics" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** the C++ build model and the core language, with the places where it differs sharply from Java.

Convention: one `_N_Name.cpp` plus one `_N_Name.md` per topic, same as the Java and Python labs. Every `.md` has a *Key Differences From Java* section.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file answers | Status |
|---|---|---|:---:|
| 1 | [`_1_HelloWorldAndCompilation.cpp`](./_1_HelloWorldAndCompilation.cpp) | What do the preprocess, compile and link steps of g++ actually do, and how does main start a program? | ✅ |
| 2 | [`_2_VariablesAndTypes.cpp`](./_2_VariablesAndTypes.cpp) | How do fixed-width integers, overflow, auto, constexpr and brace initialisation behave in C++? | ✅ |
| 3 | [`_3_OperatorsAndCasting.cpp`](./_3_OperatorsAndCasting.cpp) | Why does integer division surprise people and why should you prefer static_cast over C-style casts? | ✅ |
| 4 | [`_4_ControlFlow.cpp`](./_4_ControlFlow.cpp) | How do if-with-initialiser, switch fallthrough and range-based for copy or reference their variables? | ✅ |
| 5 | [`_5_Functions.cpp`](./_5_Functions.cpp) | When should a C++ parameter be passed by value, reference or const reference? | ✅ |
| 6 | [`_6_ArraysAndVectors.cpp`](./_6_ArraysAndVectors.cpp) | How do C arrays, std::array and std::vector differ, and what do capacity and bounds checking mean? | ✅ |
| 7 | [`_7_StringsAndStringView.cpp`](./_7_StringsAndStringView.cpp) | How do std::string and std::string_view differ from Java's String, and what is the dangling-view trap? | ✅ |
| 8 | [`_8_InputOutput.cpp`](./_8_InputOutput.cpp) | How do you format output and parse text with iostream, iomanip and stringstream? | ✅ |
| 9 | [`_9_HeadersAndNamespaces.cpp`](./_9_HeadersAndNamespaces.cpp) | What is the difference between declaring and defining something, and how do headers, include guards, ODR and namespaces fit together? | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, real output, and the gotchas.

### 1. Hello World And Compilation

A C++ program is built from one or more translation units: a `.cpp` file after the preprocessor has pasted in every `#include`. Unlike Java, there is no virtual machine and no `.class` file: `g++` turns your source into native machine code in three steps (preprocess, compile, link) and gives you an executable that the operating system runs directly. Execution starts at the global function `main`, which returns an `int` exit code.

Knowing the three steps matters because the three kinds of error you will meet (a preprocessor/syntax error, a type error, and a linker error such as "undefined reference") each come from a different step.

📄 [`_1_HelloWorldAndCompilation.cpp`](./_1_HelloWorldAndCompilation.cpp) · 📝 [walkthrough](./_1_HelloWorldAndCompilation.md)

### 2. Variables And Types

C++ gives you precise control over how many bits a number uses, and in exchange it trusts you not to break the rules. Plain `int` has an implementation-defined size, so use the fixed-width types from `<cstdint>` when size matters. The most important rule: unsigned overflow wraps around (defined), but signed overflow is undefined behaviour (the compiler may assume it never happens).

Braces `{}` give you safe initialisation that refuses narrowing conversions, `auto` lets the compiler deduce a type, and `constexpr` moves computation to compile time.

📄 [`_2_VariablesAndTypes.cpp`](./_2_VariablesAndTypes.cpp) · 📝 [walkthrough](./_2_VariablesAndTypes.md)

### 3. Operators And Casting

C++ operators look like Java's, but several behave in ways that surprise: integer division truncates, `%` keeps the sign of the dividend, and a single mistyped `&` for `&&` still compiles. Conversions between types happen silently unless you ask for them explicitly, so you need to know the named casts. `static_cast` is the safe, greppable one; the old C-style `(T)x` is a single syntax that can silently perform several different dangerous conversions.

📄 [`_3_OperatorsAndCasting.cpp`](./_3_OperatorsAndCasting.cpp) · 📝 [walkthrough](./_3_OperatorsAndCasting.md)

### 4. Control Flow

C++ control flow looks like Java's (`if`, `switch`, `for`, `while`, `do-while`), with a few modern additions that make it safer: `if` and `switch` can declare a variable that exists only inside them, range-based `for` walks containers without indices, and `[[fallthrough]]` documents an intentional fall into the next `case`. The main trap is that you choose, per loop, whether the loop variable is a copy or a reference.

📄 [`_4_ControlFlow.cpp`](./_4_ControlFlow.cpp) · 📝 [walkthrough](./_4_ControlFlow.md)

### 5. Functions

A C++ function parameter is a copy by default. To avoid the copy you pass a reference (`T&`) or, for read-only access to a large object, a const reference (`const T&`). This is the biggest functional difference from Java, where objects are always passed by reference value and primitives by copy. C++ also lets you overload functions by parameter type, give parameters default values, and mark small functions `inline`.

📄 [`_5_Functions.cpp`](./_5_Functions.cpp) · 📝 [walkthrough](./_5_Functions.md)

### 6. Arrays And Vectors

A C array is a fixed block of memory whose length the compiler forgets as soon as you pass it to a function (it "decays" to a pointer to the first element). `std::array` keeps the size in its type, and `std::vector` is a resizable array that owns a heap buffer: when it runs out of capacity it allocates a bigger one and moves everything. The most important behaviour to learn is that `operator[]` does no bounds checking, while `at()` throws.

📄 [`_6_ArraysAndVectors.cpp`](./_6_ArraysAndVectors.cpp) · 📝 [walkthrough](./_6_ArraysAndVectors.md)

### 7. Strings And String View

`std::string` is a mutable, value-semantics string that owns its characters: copying it copies the text, and `==` compares content. `std::string_view` is a lightweight non-owning window (pointer plus length) over characters owned by someone else, which makes it ideal for read-only function parameters but dangerous if the owner dies first. Short strings are stored inside the string object itself (small string optimisation), so tiny strings need no heap allocation.

📄 [`_7_StringsAndStringView.cpp`](./_7_StringsAndStringView.cpp) · 📝 [walkthrough](./_7_StringsAndStringView.md)

### 8. Input Output

C++ uses stream objects for text input and output: `std::cout` writes, `std::istringstream` reads from a string, `std::ostringstream` builds a string. `<iomanip>` manipulators (`setw`, `setprecision`, `fixed`) control formatting, and some of them are "sticky" (they stay in effect) while others apply once. Reading a value from a stream never throws by default: it sets a failure flag you must check.

📄 [`_8_InputOutput.cpp`](./_8_InputOutput.cpp) · 📝 [walkthrough](./_8_InputOutput.md)

### 9. Headers And Namespaces

A declaration tells the compiler a name exists and what its type is; a definition actually creates the function or variable. C++ lets you declare something many times but requires exactly one definition (the One Definition Rule, ODR), which is why large programs split declarations into `.h` header files and definitions into `.cpp` files. Namespaces group names so that two libraries can both have a function called `name` without clashing.

This file keeps everything in one translation unit and marks regions as "pretend this is shapes.h / shapes.cpp / main.cpp". The real multi-file build is explained below.

📄 [`_9_HeadersAndNamespaces.cpp`](./_9_HeadersAndNamespaces.cpp) · 📝 [walkthrough](./_9_HeadersAndNamespaces.md)

## 🧪 Exit Test

*(answer from memory, no code open)*

1. What are the four stages from `main.cpp` to an executable, and which kind of error appears at each?
2. Why is `int x{3.5};` an error while `int x = 3.5;` only warns?
3. When do you pass by value, by reference and by `const` reference?
4. How does a `std::string_view` end up dangling, and how do you avoid it?

## 🚀 Run It

From the repository root (g++ 13 or newer, C++20):

```bash
cd Programming-by-RDJ/cpp-by-RDJ/concepts/01-basics
g++ -std=c++20 -Wall -Wextra -Wpedantic -O0 -o /tmp/demo _1_HelloWorldAndCompilation.cpp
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

[C++ Lab](../../README.md) · [Module 02](../02-pointers-and-memory/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
