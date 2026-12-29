<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Projects › Project 01 · Data Structures from Scratch</sub>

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

<img src="../../assets/modules/project-01-data-structures-from-scratch.svg" alt="Data Structures From Scratch: Array, list, hash map, heap, checked against std. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Array, list, hash map, heap, checked against std*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[How It Works](#-how-it-works) •
[Run It](#-run-it) •
[Tests](#-tests) •
[Results](#-results) •
[Definition of Done](#-definition-of-done) •
[Known Limits](#-known-limits) •
[Files](#-files) •
[Connect](#-lets-connect)

[C++ Lab](../../README.md) · [Project 02](../project-02-memory-safety-lab/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🧩 How It Works](#-how-it-works)
- [🚀 Run It](#-run-it)
- [🧪 Tests](#-tests)
- [📊 Results](#-results)
- [✅ Definition of Done](#-definition-of-done)
- [🐛 Known Limits](#-known-limits)
- [🔗 Files](#-files)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/project-01-data-structures-from-scratch-topics.svg" alt="Animated list of the 6 source files in project-01-data-structures-from-scratch" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ✅ Completed |
| **Needs** | [`01-basics`](../../concepts/01-basics/), [`02-pointers-and-memory`](../../concepts/02-pointers-and-memory/), [`03-oop`](../../concepts/03-oop/), [`04-templates-and-stl`](../../concepts/04-templates-and-stl/), [`05-modern-cpp`](../../concepts/05-modern-cpp/) |
| **Folder** | `Programming-by-RDJ/cpp-by-RDJ/projects/project-01-data-structures-from-scratch` |
| **Author** | Raj Patel (RDJ) |

> **Stage:** ✅ Completed: written, run and explained.

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description
Four classic data structures written as header-only C++20 templates, with no standard container inside them: a dynamic array, a doubly linked list, a hash map with separate chaining, and a binary min-heap. Memory comes only from `std::allocator`, `new` and `delete`. Each structure is verified against the matching standard container on thousands of seeded random operations, and a demo prints measured, deterministic counts (copies, moves, rehashes, chain lengths, comparisons). It is the C++ counterpart of the Java `14-dsa-in-java` oracle tests.

## 📋 Requirements
- `dynamic_array.hpp`, `linked_list.hpp`, `hash_map.hpp`, `min_heap.hpp`: header-only templates; line 1 of each is the completion header.
- No standard container (`vector`, `list`, `map`, `unordered_*`, `string`, `array`, `queue`...) used inside the structures. `make lint` greps the headers (comments stripped) to enforce this.
- `HashMap`: separate chaining, rehash when the load factor would exceed 0.75, forward iterators (`iterator` and `const_iterator`), rule of five.
- All four: rule of five written out, strong exception safety where memory is allocated.
- `tests.cpp`: hand-rolled `CHECK` runner, oracle tests against `std::vector`, `std::list`, `std::unordered_map`, `std::priority_queue` using a seeded `std::mt19937`.
- `main.cpp`: demo printing measured counts, never timings.
- Zero warnings with `g++ -std=c++20 -Wall -Wextra -Wpedantic`; clean under `-fsanitize=address,undefined`.

## 🧩 How It Works
| Structure | Idea | Cost |
|---|---|---|
| `DynamicArray<T>` | Raw block from `std::allocator`; capacity doubles when full; elements built with `construct_at`, moved with `move_if_noexcept` | `push_back` O(1) amortised, `insert`/`erase` O(n) |
| `LinkedList<T>` | One heap node per element with `prev`/`next`; `nullptr` iterator means `end()` | push/pop at the ends and insert/erase at an iterator O(1) |
| `HashMap<K,V>` | Array of bucket heads, singly linked chains, `hash & (n-1)` index, table doubles above load factor 0.75 | O(1) average, O(n) worst case |
| `MinHeap<T,Less>` | Binary tree in an array (our `DynamicArray`), sift up on push, sift down on pop | `top` O(1), `push`/`pop` O(log n), heapify O(n) |

Walkthroughs: [`dynamic_array.md`](dynamic_array.md), [`linked_list.md`](linked_list.md), [`hash_map.md`](hash_map.md), [`min_heap.md`](min_heap.md), [`main.md`](main.md), [`tests.md`](tests.md).

## 🚀 Run It
```bash
make          # build tests and main
make test     # lint (no std containers in the headers) + run the oracle tests
make run      # the demo
make sanitize # tests and demo under -fsanitize=address,undefined
make clean    # remove binaries
```

## 🧪 Tests
`make test` runs 14 test functions and 81 checks. The oracle tests use these seeds and sizes: `DynamicArray` 20,000 operations (seed 12345), `LinkedList` 10,000 (seed 777), `HashMap` 50,000 on ints (seed 99) plus 20,000 on strings, `MinHeap` 30,000 (seed 31337). Other tests cover rule of five with live-object counting, bounds errors, a copy that throws during growth, a constant hash (all keys in one chain), references that survive a rehash, heapify and heap sort.

## 📊 Results
Real output from this machine (`g++ (Ubuntu 13.3.0-6ubuntu2~24.04.1) 13.3.0`), copied from runs of `make test` and `make run`. Both were run twice and the output was byte-identical.

`make test`:
```text
lint: no standard containers in the headers
./tests
Running tests for the from-scratch data structures (seeded std::mt19937)
[PASS] test_dynamic_array_oracle
[PASS] test_dynamic_array_strings_and_aliasing
[PASS] test_dynamic_array_rule_of_five_and_lifetimes
[PASS] test_dynamic_array_bounds_and_exceptions
[PASS] test_linked_list_oracle
[PASS] test_linked_list_rule_of_five_and_lifetimes
[PASS] test_linked_list_iterators
[PASS] test_hash_map_oracle_ints
[PASS] test_hash_map_oracle_strings
[PASS] test_hash_map_worst_case_hash_still_correct
[PASS] test_hash_map_rule_of_five_iterators_and_lifetimes
[PASS] test_hash_map_references_survive_rehash
[PASS] test_min_heap_oracle
[PASS] test_min_heap_heapify_and_heapsort_and_comparators
81 checks, 0 failed
```

`make run` (all numbers are exact counts, not timings):
```text
Data structures from scratch: demo (all numbers are counts measured on this run)

===== SECTION 1: DynamicArray growth (1000 push_back calls) =====
capacity changes (measurement): 4 -> 8 -> 16 -> 32 -> 64 -> 128 -> 256 -> 512 -> 1024
size=1000 capacity=1024 reallocations=9
noexcept move:  copies=1000 (one per add) moves=1020 (relocation) moves per add=1.020
throwing move:  copies=2020 moves=0   <- TRAP: without noexcept, relocation COPIES instead of moving

===== SECTION 2: insert 1000 items at the FRONT (array shifts, list relinks) =====
DynamicArray: element moves=501520 (each insert shifts the whole tail; n(n-1)/2 = 499500 shifts for n=1000, plus relocation moves)
LinkedList:   element copies=0 moves=1000 (nodes are linked, elements never shift)
after insert(99 before 3) and reverse(): 5 4 3 99 2 1 

===== SECTION 3: HashMap (separate chaining, rehash at load factor 0.75) =====
bucket count after each rehash (measurement): 8 -> 16 -> 32 -> 64 -> 128 -> 256 -> 512 -> 1024 -> 2048 -> 4096 -> 8192 -> 16384
10000 sequential int keys: size=10000 buckets=16384 in_use=10000 load=0.610 rehashes=12 longest_chain=1
10000 seeded random int keys: size=10000 buckets=16384 in_use=7546 longest_chain=6
2000 keys that are multiples of 1024: buckets=4096 in_use=128 longest_chain=16
1000 keys, a hash that always returns 7: buckets=2048 in_use=1 longest_chain=1000   <- a linked list in disguise
   still correct: contains(999)=1 contains(1000)=0
word count via operator[]: to=2 be=2 or=1 not=1 size=4

===== SECTION 4: MinHeap (binary heap in an array) =====
12 seeded random ints popped in order: 13 14 14 20 24 26 35 42 50 67 76 78 
n=1000: comparisons for 1000 pushes=2222, for 1000 pops=14971 (reference n*log2(n)=9966)
heapify of the same 1000 items: comparisons=1869 (heapify is O(n); compare with the push count above)

Done.
```

`make sanitize` (tests and demo under AddressSanitizer + UndefinedBehaviorSanitizer, `-fno-sanitize-recover=all`) finished with exit code 0, no report. The final lines:
```text
81 checks, 0 failed
./main_san > /dev/null && echo "sanitize: main ran clean under ASan+UBSan"
sanitize: main ran clean under ASan+UBSan
```

## ✅ Definition of Done
- [x] Four header-only templates exist and each starts with the completion header line
- [x] `make lint` finds no standard container inside the headers
- [x] `make test` exits 0 (81 checks, 0 failed) and compiles with zero warnings under `-Wall -Wextra -Wpedantic`
- [x] Each structure is compared against its standard counterpart on thousands of seeded random operations
- [x] `make sanitize` exits 0 (AddressSanitizer + UndefinedBehaviorSanitizer, no leaks, no UB)
- [x] `make run` output is identical on two consecutive runs and contains no timings
- [x] A walkthrough `.md` exists for every main source file

## 🐛 Known Limits
- Not allocator-aware: `std::allocator` is hard-wired (no custom allocator parameter, no `propagate_on_*` handling).
- Exception safety is tested for `DynamicArray` growth only; `LinkedList` and `HashMap` rely on `new` cleaning up after a throwing constructor.
- `HashMap` uses a fixed 0.75 maximum load factor, has no `erase(iterator)`, no heterogeneous lookup, and `rehash` invalidates iterators (as in the standard library).
- `LinkedList` has no `splice`, `sort` or `remove_if`; `DynamicArray` has no `resize` or `shrink_to_fit`.
- `MinHeap` has no decrease-key or arbitrary removal. Equal elements pop in an unspecified order.
- No concurrency support: none of the structures is thread-safe.
- Performance is not benchmarked on purpose; nothing here claims to be faster than the standard containers.

## 🔗 Files

| File | Kind |
|---|---|
| [`Makefile`](./Makefile) | Build |
| [`dynamic_array.hpp`](./dynamic_array.hpp) | Code |
| [`dynamic_array.md`](./dynamic_array.md) | Walkthrough |
| [`hash_map.hpp`](./hash_map.hpp) | Code |
| [`hash_map.md`](./hash_map.md) | Walkthrough |
| [`linked_list.hpp`](./linked_list.hpp) | Code |
| [`linked_list.md`](./linked_list.md) | Walkthrough |
| [`main.cpp`](./main.cpp) | Code |
| [`main.md`](./main.md) | Walkthrough |
| [`min_heap.hpp`](./min_heap.hpp) | Code |
| [`min_heap.md`](./min_heap.md) | Walkthrough |
| [`tests.cpp`](./tests.cpp) | Tests |
| [`tests.md`](./tests.md) | Tests |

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

[C++ Lab](../../README.md) · [Project 02](../project-02-memory-safety-lab/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
