<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Concepts › Module 05 · Modern C++</sub>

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

<img src="../../assets/modules/05-modern-cpp.svg" alt="Modern C++: Move semantics, optional, variant, constexpr, ranges. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-8-7C3AED?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Move semantics, optional, variant, constexpr, ranges*

[Overview](#-overview) •
[Topics](#-topics) •
[Concept Notes](#-concept-notes) •
[Exit Test](#-exit-test) •
[Run It](#-run-it) •
[Status Note](#-status-note) •
[Connect](#-lets-connect)

⬅ [Module 04](../04-templates-and-stl/) · [C++ Lab](../../README.md) · [Module 06](../06-concurrency-and-systems/) ➡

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

<img src="../../assets/modules/05-modern-cpp-topics.svg" alt="Animated list of the 8 source files in 05-modern-cpp" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 Overview

**Focus:** the C++11 to C++23 features that make modern code short and safe.

Convention: one `_N_Name.cpp` plus one `_N_Name.md` per topic, same as the Java and Python labs. Every `.md` has a *Key Differences From Java* section.

**Module status:** ✅ Completed: written, run and explained.

**Verification:** compiled and verified.

## 📚 Topics

| # | File | Question the file answers | Status |
|---|---|---|:---:|
| 1 | [`_1_MoveSemantics.cpp`](./_1_MoveSemantics.cpp) | How does C++ move an object's contents instead of copying them, and what is left behind? | ✅ |
| 2 | [`_2_AutoAndStructuredBindings.cpp`](./_2_AutoAndStructuredBindings.cpp) | What do auto, decltype and structured bindings deduce, and when do they silently copy? | ✅ |
| 3 | [`_3_OptionalVariantAny.cpp`](./_3_OptionalVariantAny.cpp) | How do optional, variant and any model absence, one-of-several types and anything at all? | ✅ |
| 4 | [`_4_ConstexprAndCompileTime.cpp`](./_4_ConstexprAndCompileTime.cpp) | How can C++ compute values and check assumptions at compile time? | ✅ |
| 5 | [`_5_StringViewSpanAndRanges.cpp`](./_5_StringViewSpanAndRanges.cpp) | How do string_view, span and range views avoid copies, and what makes them dangle? | ✅ |
| 6 | [`_6_ErrorHandling.cpp`](./_6_ErrorHandling.cpp) | When should C++ code use exceptions, noexcept, error codes or a Result type, and what does exception safety promise? | ✅ |
| 7 | [`_7_ModernClassFeatures.cpp`](./_7_ModernClassFeatures.cpp) | Which modern class features (default, delete, <=>, designated initializers, enum class, using, attributes) make classes safer? | ✅ |
| 8 | [`_8_Chrono_Random_Filesystem.cpp`](./_8_Chrono_Random_Filesystem.cpp) | How do I handle time, reproducible random numbers and files portably in modern C++? | ✅ |

## 📖 Concept Notes

A short explanation of every topic. The linked walkthrough has the full line-by-line breakdown, real output, and the gotchas.

### 1. Move Semantics

Move semantics let C++ transfer the contents of a temporary or no-longer-needed object (steal its pointer) instead of duplicating them. An lvalue is something with a name and an address that you can use again; an rvalue is a temporary about to disappear. `std::move` does not move anything, it only casts an lvalue to an rvalue reference so that the move constructor or move assignment operator is chosen. This is how `std::vector`, `std::string` and `std::unique_ptr` are returned and stored cheaply, and it is a core reason C++ can be fast without garbage collection.

📄 [`_1_MoveSemantics.cpp`](./_1_MoveSemantics.cpp) · 📝 [walkthrough](./_1_MoveSemantics.md)

### 2. Auto And Structured Bindings

`auto` makes the compiler deduce a variable's type from its initializer, `decltype` asks the compiler "what is the exact type of this expression", and structured bindings (`auto [a, b] = ...`) unpack a pair, tuple, struct or array into named variables in one line. Together they remove a lot of boilerplate, especially with iterators and maps. The catch is that `auto` has precise rules about dropping references and `const`, and getting them wrong silently makes copies.

📄 [`_2_AutoAndStructuredBindings.cpp`](./_2_AutoAndStructuredBindings.cpp) · 📝 [walkthrough](./_2_AutoAndStructuredBindings.md)

### 3. Optional Variant Any

`std::optional<T>` is "a T or nothing", `std::variant<A, B, C>` is "exactly one of these types at a time", and `std::any` holds a value of any copyable type and lets you ask for it back. They replace null pointers, sentinel values like -1, unions, and `void*`. `std::variant` with `std::visit` is the closest C++ gets to a Java sealed interface with an exhaustive `switch`, and the compiler can check that you handled every alternative.

📄 [`_3_OptionalVariantAny.cpp`](./_3_OptionalVariantAny.cpp) · 📝 [walkthrough](./_3_OptionalVariantAny.md)

### 4. Constexpr And Compile Time

`constexpr` marks functions and variables that the compiler may evaluate at compile time, so the answer is baked into the executable. `consteval` forces compile-time evaluation, and `static_assert` makes the compiler check a condition and refuse to build when it fails. You can build whole lookup tables (squares, primes, a CRC checksum table) at compile time, which means zero start-up cost and bugs caught before the program ever runs.

📄 [`_4_ConstexprAndCompileTime.cpp`](./_4_ConstexprAndCompileTime.cpp) · 📝 [walkthrough](./_4_ConstexprAndCompileTime.md)

### 5. String View Span And Ranges

`std::string_view` and `std::span` are non-owning "windows" onto existing memory: a pointer plus a length, with no copying. `std::ranges` and `std::views` let you chain operations (`filter`, `transform`, `take`) lazily, so nothing is computed until you iterate, similar in spirit to Java streams. Views make code both faster and more flexible, but they do not own what they point at, so they can dangle if the owner dies first.

📄 [`_5_StringViewSpanAndRanges.cpp`](./_5_StringViewSpanAndRanges.cpp) · 📝 [walkthrough](./_5_StringViewSpanAndRanges.md)

### 6. Error Handling

C++ has several error-handling styles and a good programmer knows when to use each. Exceptions (`throw` / `try` / `catch`) unwind the stack and run destructors, so RAII cleans up automatically. `noexcept` is a promise that a function will not throw, and breaking it terminates the program. Error codes and result types (like the tiny `Result<T, E>` built here, a stand-in for `std::expected`, which is C++23 and not available in g++ 13) make failure part of the return value. Exception safety guarantees describe what state your data is in after a failure.

📄 [`_6_ErrorHandling.cpp`](./_6_ErrorHandling.cpp) · 📝 [walkthrough](./_6_ErrorHandling.md)

### 7. Modern Class Features

Modern C++ gives you small, explicit tools for writing classes: `= default` asks the compiler to generate a special member, `= delete` forbids an operation, a defaulted `operator<=>` generates all six comparison operators, designated initializers name the fields you set, `enum class` gives scoped, type-safe enums, `using` makes readable aliases (including templates), and attributes such as `[[nodiscard]]` and `[[deprecated]]` add compiler-checked intent. Each one removes a class of boilerplate or a class of bug.

📄 [`_7_ModernClassFeatures.cpp`](./_7_ModernClassFeatures.cpp) · 📝 [walkthrough](./_7_ModernClassFeatures.md)

### 8. Chrono_Random_Filesystem

`std::chrono` represents time as typed durations (`90min`, `30s`) and clocks, so unit mix-ups become compile errors instead of bugs. `std::mt19937` is the standard Mersenne Twister random engine; with a fixed seed it produces the same sequence every run, which makes experiments and tests reproducible. `std::filesystem` gives portable path and directory operations. The demo does all its file work inside a temporary directory that a RAII class deletes at the end.

📄 [`_8_Chrono_Random_Filesystem.cpp`](./_8_Chrono_Random_Filesystem.cpp) · 📝 [walkthrough](./_8_Chrono_Random_Filesystem.md)

## 🧪 Exit Test

*(answer from memory, no code open)*

1. What does `std::move` actually do, and what state is a moved-from object in?
2. What is the difference between `constexpr` and `consteval`?
3. When do you use `optional`, `variant` or an exception to report an outcome?
4. Why is a `string_view` into a temporary dangerous?

## 🚀 Run It

From the repository root (g++ 13 or newer, C++20):

```bash
cd Programming-by-RDJ/cpp-by-RDJ/concepts/05-modern-cpp
g++ -std=c++20 -Wall -Wextra -Wpedantic -O0 -o /tmp/demo _1_MoveSemantics.cpp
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

⬅ [Module 04](../04-templates-and-stl/) · [C++ Lab](../../README.md) · [Module 06](../06-concurrency-and-systems/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
