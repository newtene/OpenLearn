---
deckId: "jee-mathematics-permutation-combination-fundamental-principle-of-counting-deck-01"
lessonId: "jee-mathematics-permutation-combination-fundamental-principle-of-counting"
title: "Fundamental Principle of Counting Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core concepts, multiplication and addition principles, tree diagrams, and foundational JEE counting problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [counting, fundamental-principle, basics]
- **Source:** lesson notes (Introduction)

**Front:** What is the primary purpose of the Fundamental Principle of Counting (FPC) in combinatorial mathematics?

**Hint:** Think about what you would have to do if numbers grew large without a systematic rule.

**Solution:**
**Answer:** The Fundamental Principle of Counting provides a systematic method to calculate the total number of ways a complex event can happen *without* having to manually list and count every individual outcome.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multiplication-principle, and, formula]
- **Source:** lesson notes (The Multiplication Principle)

**Front:** State the Multiplication Principle of Counting for two sequential events $E$ and $F$.

**Hint:** Think of traveling from town $A$ to town $B$ and then town $C$.

**Solution:**
**Answer:** If an event $E$ can occur in $m$ ways, and for each way of $E$, event $F$ can occur in $n$ ways, then both events can occur in sequence in $m \times n$ ways.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [multiplication-principle, proof, disjoint-sets]
- **Source:** lesson notes (The Multiplication Principle)

**Front:** Explain the intuitive set-theoretic derivation behind why the choices multiply ($m \times n$) in the Multiplication Principle.

**Hint:** Consider grouping the outcomes based on each individual choice of the first event.

**Solution:**
**Answer:** 
1. Let the $m$ ways for event $E$ be $e_1, e_2, \dots, e_m$.
2. For each specific choice $e_i$, event $F$ has $n$ possible outcomes, forming $n$ ordered pairs $(e_i, f_1), (e_i, f_2), \dots, (e_i, f_n)$.
3. This creates $m$ disjoint groups of size $n$, leading to the repeated addition $\underbrace{n + n + \dots + n}_{m \text{ times}} = m \times n$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [multiplication-principle, application, courses]
- **Source:** lesson notes (Example 2)

**Front:** A college offers $6$ morning courses and $4$ evening courses. If a student must select one morning course **and** one evening course, how many total choices are possible?

**Hint:** Look for the word "and" which indicates sequential combination.

**Solution:**
**Answer:** 
1. Morning course selection: $6$ ways.
2. Evening course selection: $4$ ways.
3. By the Multiplication Principle, total choices = $6 \times 4 = 24$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [and-vs-or, multiplication-vs-addition, conceptual]
- **Source:** lesson notes (The Addition Principle vs Multiplication Principle)

**Front:** What is the fundamental logical distinction between using multiplication ("AND") versus addition ("OR") in counting problems?

**Hint:** Consider whether events happen together in sequence or as mutually exclusive alternatives.

**Solution:**
**Answer:** 
1. **Multiplication ("AND"):** Used when sequential or simultaneous independent events must *both* occur together.
2. **Addition ("OR"):** Used when events are mutually exclusive alternatives where only *one* of them can happen.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [addition-principle, or, mutually-exclusive]
- **Source:** lesson notes (The Addition Principle)

**Front:** State the Addition Principle of Counting for two mutually exclusive events $E$ and $F$.

**Hint:** Think about picking a single item from two disjoint sets.

**Solution:**
**Answer:** If event $E$ can occur in $m$ ways and event $F$ can occur in $n$ ways, and both cannot occur together (mutually exclusive), then $E$ **or** $F$ can occur in $m + n$ ways.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [addition-principle, application, institutes]
- **Source:** lesson notes (Example 7)

**Front:** A student can choose to join one institute from $23$ IITs **or** $31$ NITs (mutually exclusive). In how many ways can the student make this selection?

**Hint:** Can the student join both an IIT and an NIT simultaneously?

**Solution:**
**Answer:** 
1. IIT options: $23$ ways.
2. NIT options: $31$ ways.
3. By the Addition Principle, total ways = $23 + 31 = 54$.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, and-vs-or, trap]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** A student claims that choosing "one morning course **or** one evening course" from $6$ morning and $4$ evening options gives $6 \times 4 = 24$ ways. Explain why this reasoning is incorrect.

**Hint:** Read carefully whether the student takes *both* courses or *only one*.

**Solution:**
**Answer:** 
1. The student takes *only one* course in total (either morning *or* evening), not one of each.
2. These options are mutually exclusive alternatives, so the Addition Principle ($6 + 4 = 10$) must be used instead of multiplication.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [repeated-trials, binary, formula]
- **Source:** lesson notes (Example 4)

**Front:** What is the general formula for the number of possible answer sequences in an examination of $k$ independent True/False questions?

**Hint:** Each question has $2$ possible choices and choices repeat freely.

**Solution:**
**Answer:** 
1. Each of the $k$ questions can be answered independently in $2$ ways (True or False).
2. By the Multiplication Principle, the total number of sequences is $2^k$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [generalization, multi-step, multiplication-principle]
- **Source:** lesson notes (The Multiplication Principle - Generalization)

**Front:** How does the Multiplication Principle extend to $k$ independent sequential events $E_1, E_2, \dots, E_k$ having $n_1, n_2, \dots, n_k$ ways respectively?

**Hint:** Apply mathematical induction or sequential pairing iteratively.

**Solution:**
**Answer:** 
1. For event $E_1$ ($n_1$ ways) followed by $E_2$ ($n_2$ ways), there are $n_1 \times n_2$ ways.
2. Extending sequentially to all $k$ events, the total number of ways is the product of individual counts: $n_1 \times n_2 \times \dots \times n_k$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [permutation, reduction, race]
- **Source:** lesson notes (Example 5)

**Front:** Ten students compete in a swimming race with no ties. In how many ways can the first $3$ positions (1st, 2nd, 3rd) be occupied?

**Hint:** A student who wins 1st place cannot also win 2nd place.

**Solution:**
**Answer:** 
1. 1st place: $10$ choices available.
2. 2nd place: $9$ choices remaining.
3. 3rd place: $8$ choices remaining.
4. Total ways = $10 \times 9 \times 8 = 720$.

---

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [tree-diagram, visualization, coin-toss]
- **Source:** lesson notes (Tree Diagrams & Example 9)

**Front:** Describe the structure and purpose of a **tree diagram** in combinatorial counting problems.

**Hint:** Think about branching levels from a root node to leaf nodes.

**Solution:**
**Answer:** 
1. A tree diagram maps out sequential steps as branches, where each level represents one event and every path from root to leaf represents a unique outcome.
2. It visually confirms the Multiplication Principle by counting the total number of terminal leaves.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [flags, signals, multiplication-principle]
- **Source:** lesson notes (Example 6)

**Front:** Using $7$ flags of different colours, how many distinct signals can be transmitted by stacking $2$ flags one above the other?

**Hint:** The top flag cannot be reused in the bottom position.

**Solution:**
**Answer:** 
1. Top position can be filled by any of the $7$ flags ($7$ ways).
2. Bottom position can be filled by any of the remaining $6$ flags ($6$ ways).
3. Total signals = $7 \times 6 = 42$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [repetition, trap, common-mistakes]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** A student solves the problem of finding the number of ways $10$ swimmers can occupy the top $3$ positions as $10 \times 10 \times 10 = 1000$. Identify the logical error.

**Hint:** Can a single swimmer win both first and second place?

**Solution:**
**Answer:** 
1. The student assumed repetition (replacement) is allowed, meaning the same swimmer could win multiple positions.
2. In athletic races, a person cannot occupy two positions simultaneously, so the number of available candidates decreases by $1$ at each step ($10 \times 9 \times 8 = 720$).

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cinema-doors, constraints, multiplication-principle]
- **Source:** lesson notes (Example 10, Variant 1)

**Front:** A cinema hall has $5$ doors ($D_1$ to $D_5$). In how many ways can a person enter and leave the hall using a **different** door?

**Hint:** Calculate entry ways first, then subtract $1$ for the exit door.

**Solution:**
**Answer:** 
1. Entry ways: $5$ doors available ($5$ ways).
2. Exit ways: Since the exit door must be different from the entry door, $5 - 1 = 4$ doors remain ($4$ ways).
3. Total ways = $5 \times 4 = 20$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cinema-doors, parity, constraints]
- **Source:** lesson notes (Example 10, Variant 4)

**Front:** A cinema hall has $5$ doors ($D_1$ to $D_5$). In how many ways can a person enter through an **odd-numbered** door and leave through an **even-numbered** door?

**Hint:** Identify which doors are odd and which are even.

**Solution:**
**Answer:** 
1. Odd-numbered doors are $D_1, D_3, D_5$ ($3$ ways to enter).
2. Even-numbered doors are $D_2, D_4$ ($2$ ways to leave).
3. Total ways = $3 \times 2 = 6$.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [problem-solving-method, strategy, steps]
- **Source:** lesson notes (The Three-Step Problem-Solving Method)

**Front:** What are the three systematic steps recommended for solving any combinatorial counting problem?

**Hint:** Think of identifying events, counting individual ways, and choosing between multiplication and addition.

**Solution:**
**Answer:** 
1. **Step I:** Identify the independent events or mutually exclusive cases.
2. **Step II:** Find the number of ways for each individual event, accounting for repetition rules.
3. **Step III:** Multiply the counts if events occur sequentially (AND), or add them if they are alternatives (OR).

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mixed-counting, addition-and-multiplication, Shubham]
- **Source:** lesson notes (Example 6 from quiz / text)

**Front:** Shubham has $2$ school bags, $3$ tiffin boxes, and $2$ water bottles. If she can choose either (one of each item) **or** (one tiffin box and one water bottle with no bag), find the total number of ways.

**Hint:** Treat this as two mutually exclusive cases and use both multiplication and addition.

**Solution:**
**Answer:** 
1. **Case 1 (One of each):** $2 \times 3 \times 2 = 12$ ways.
2. **Case 2 (Tiffin and bottle only):** $3 \times 2 = 6$ ways.
3. Since these cases are mutually exclusive, total ways = $12 + 6 = 18$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [exponentiation, trap, common-mistakes]
- **Source:** lesson notes (Common Mistakes and JEE Traps)

**Front:** **JEE Trap:** A student calculates the number of answer sequences for $10$ True/False questions as $10 \times 2 = 20$. What is the correct mathematical operation and why?

**Hint:** Does each question add choices or multiply choices across independent trials?

**Solution:**
**Answer:** 
1. The student incorrectly added/multiplied linearly ($10 \times 2$).
2. Because each question is an independent trial with $2$ choices, the Multiplication Principle requires multiplying $2$ by itself $10$ times, giving $2^{10} = 1024$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, conditional-doors, cinema-hall]
- **Source:** quiz question fpc-5 (adapted)

**Front:** A cinema hall has $5$ doors labeled $D_1$ through $D_5$. In how many ways can a person enter through an **odd-numbered** door and leave through a **different** door?

**Hint:** Count odd-numbered doors for entry, and remember the exit door cannot be the same as the entry door.

**Solution:**
**Answer:** 
1. Odd-numbered doors are $D_1, D_3, D_5$ ($3$ entry ways).
2. After entering through one specific odd door, $5 - 1 = 4$ doors remain available for leaving.
3. Total ways = $3 \times 4 = 12$.
