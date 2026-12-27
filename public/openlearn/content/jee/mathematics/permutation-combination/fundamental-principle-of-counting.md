# Fundamental Principle of Counting

## Introduction

Counting is the most fundamental application of mathematics. In everyday life, we count small collections one by one but when the number of possibilities grows into dozens, hundreds, or thousands, listing every single outcome becomes slow and error-prone. The **Fundamental Principle of Counting (FPC)** gives us a systematic way to count the total number of ways an event can happen *without* actually listing and counting every outcome individually.

To see why this works, imagine traveling from Town $T_1$ to Town $T_3$ via Town $T_2$. Suppose there are $3$ roads ($R_1, R_2, R_3$) connecting $T_1$ to $T_2$, and $2$ roads ($R_4, R_5$) connecting $T_2$ to $T_3$.

```mermaid
flowchart LR
    T1["Town T1"] -->|R1| T2["Town T2"]
    T1 -->|R2| T2
    T1 -->|R3| T2
    T2 -->|R4| T3["Town T3"]
    T2 -->|R5| T3
```

If we list every possible route from $T_1$ to $T_3$ through $T_2$, we get:

1. $T_1 \rightarrow R_1 \rightarrow T_2 \rightarrow R_4 \rightarrow T_3$
2. $T_1 \rightarrow R_1 \rightarrow T_2 \rightarrow R_5 \rightarrow T_3$
3. $T_1 \rightarrow R_2 \rightarrow T_2 \rightarrow R_4 \rightarrow T_3$
4. $T_1 \rightarrow R_2 \rightarrow T_2 \rightarrow R_5 \rightarrow T_3$
5. $T_1 \rightarrow R_3 \rightarrow T_2 \rightarrow R_4 \rightarrow T_3$
6. $T_1 \rightarrow R_3 \rightarrow T_2 \rightarrow R_5 \rightarrow T_3$

There are $6$ ways in total. Notice that for each of the $3$ choices from $T_1$ to $T_2$, there are $2$ choices from $T_2$ to $T_3$, giving $3 \times 2 = 6$ ways directly.

**Prerequisites:** Basic arithmetic (multiplication, addition, and exponents) and familiarity with the English words **"and"** (both events happen in sequence) versus **"or"** (only one of the mutually exclusive events happens).

---

## The Multiplication Principle (Fundamental Principle of Counting)

**Statement:** Suppose an event $E$ can occur in $m$ different ways, and associated with each way of occurring of $E$, another event $F$ can occur in $n$ different ways. Then the total number of occurrences of the two events in the given order is:

![Diagram illustrating the multiplication principle of counting](assets/multiplication-principle.webp)
*Figure: Visualizing how sequential choices multiply to give the total number of combined outcomes.*

$$
m \times n
$$

**Intuition and Step-by-Step Derivation:**
Suppose the $m$ ways for event $E$ are $e_1, e_2, \dots, e_m$.
- If $E$ occurs via $e_1$, event $F$ can occur in $n$ ways, forming $n$ ordered pairs $(e_1, f_1), (e_1, f_2), \dots, (e_1, f_n)$.
- If $E$ occurs via $e_2$, event $F$ again has $n$ ways, forming another $n$ pairs.
- Repeating this for all $m$ choices of $E$, we get $m$ disjoint groups, each containing $n$ pairs:

$$
\underbrace{n + n + \dots + n}_{m \text{ times}} = m \times n
$$

**Generalization:** If a task consists of $k$ independent sequential events $E_1, E_2, \dots, E_k$ that can occur in $n_1, n_2, \dots, n_k$ ways respectively, then the total number of ways all $k$ events can occur in order is:

$$
n_1 \times n_2 \times \dots \times n_k
$$

### Example 1: Selecting an IIT and a Branch

There are $23$ IITs in India, and each IIT has $10$ branches. In how many ways can the IIT-JEE topper select an IIT **and** a branch?

**Idea / Strategy:**
The topper must make two sequential choices: first choose an IIT ($E$), **and** then choose a branch ($F$). Since both choices are required, we apply the Multiplication Principle.

**Step-by-Step Solution:**
- Number of ways to select an IIT: $m = 23$.
- For each selected IIT, number of ways to select a branch: $n = 10$.
- Since both selections must be made together:

$$
\text{Total number of ways} = 23 \times 10 = 230
$$

### Example 2: Selecting Morning and Evening Courses

A college offers $6$ courses in the morning and $4$ in the evening. Find the possible number of choices with a student if he wants to study one course in the morning **and** one in the evening:
(A) $24$
(B) $2$
(C) $12$
(D) $10$

**Idea / Strategy:**
The student must pick one morning course **and** one evening course. Both events occur together, so multiply the number of choices for each session.

**Step-by-Step Solution:**
- Number of ways to select one morning course: $6$.
- Number of ways to select one evening course: $4$.
- By the Multiplication Principle:

$$
\text{Total number of ways} = 6 \times 4 = 24
$$

Hence, the correct option is **(A)**.

### Example 3: Shubham's School Items

Shubham has $2$ school bags, $3$ tiffin boxes, and $2$ water bottles. In how many ways can she carry these items to school (choosing one of each)?

**Idea / Strategy:**
Shubham must perform three sequential selections: choosing a bag, choosing a tiffin box, **and** choosing a water bottle. Multiply the number of choices at each stage.

**Step-by-Step Solution:**
Let the $2$ school bags be $B_1, B_2$, the $3$ tiffin boxes be $T_1, T_2, T_3$, and the $2$ water bottles be $W_1, W_2$.
- A school bag can be chosen in $2$ ways.
- After a school bag is chosen, a tiffin box can be chosen in $3$ ways, giving $2 \times 3 = 6$ pairs of (bag, tiffin box).
- For each of these $6$ pairs, a water bottle can be chosen in $2$ ways:

$$
\text{Total number of ways} = 2 \times 3 \times 2 = 12
$$

### Example 4: True/False Examination Answer Sequences

In an examination of $10$ True/False ($T/F$) questions, how many sequences of answers are possible?

**Idea / Strategy:**
Answering the $10$ questions consists of $10$ independent events one for each question. Every question has $2$ choices ($T$ or $F$). Multiply the number of choices across all $10$ questions.

**Step-by-Step Solution:**
- Question $1$ can be answered in $2$ ways ($T$ or $F$).
- Question $2$ can be answered in $2$ ways, and so on up to Question $10$.
- Note that the answer to one question does not restrict the answer to any other question (repetition of $T$ or $F$ is allowed).
- By the Multiplication Principle:

$$
\text{Total sequences} = \underbrace{2 \times 2 \times 2 \times \dots \times 2}_{10 \text{ times}} = 2^{10} = 1024
$$

### Example 5: Top 3 Positions in a Swimming Race

Ten students compete in a swimming race. In how many ways can they occupy the first $3$ positions (assuming no ties)?

**Idea / Strategy:**
A single student cannot occupy two positions at the same time. Therefore, after each position is filled, one fewer student remains available for the next position.

**Step-by-Step Solution:**
- $1\text{st}$ place can be occupied by any of the $10$ students $\rightarrow 10$ ways.
- Once $1\text{st}$ place is decided, $9$ students remain for $2\text{nd}$ place $\rightarrow 9$ ways.
- Once $1\text{st}$ and $2\text{nd}$ places are decided, $8$ students remain for $3\text{rd}$ place $\rightarrow 8$ ways.
- By the Multiplication Principle:

$$
\text{Total number of ways} = 10 \times 9 \times 8 = 720
$$

### Example 6: Forming 2-Flag Signals

There are $7$ flags of different colours. Find the number of different signals that can be transmitted by using $2$ flags one above the other.

**Idea / Strategy:**
A signal requires filling two distinct positions: the top position and the bottom position. Since we only have one flag of each colour, a flag used in the top position cannot be reused in the bottom position.

**Step-by-Step Solution:**
- The $1\text{st}$ (top) place can be occupied by any of the $7$ flags $\rightarrow 7$ ways.
- The $2\text{nd}$ (bottom) place can be occupied by any of the remaining $6$ flags $\rightarrow 6$ ways.
- By the Multiplication Principle:

$$
\text{Total number of signals} = 7 \times 6 = 42
$$

---

## The Addition Principle

**Statement:** If an event $E$ can occur in $m$ ways and another event $F$ can occur in $n$ ways, and suppose that **both cannot occur together** (they are mutually exclusive), then $E$ **or** $F$ can occur in:

$$
m + n \text{ ways}
$$

**Intuition and Step-by-Step Derivation:**
Suppose the set of outcomes for $E$ has size $m$, the set of outcomes for $F$ has size $n$, and the two sets have no overlap (disjoint sets). Because you only pick *one* outcome from either $E$ or $F$ never one from each you simply combine the two pools of choices:

$$
|E \cup F| = |E| + |F| = m + n
$$

**Key Contrast:**
- **"AND" (Sequential / Both happen)** $\rightarrow$ **Multiply** ($m \times n$).
- **"OR" (Mutually Exclusive / Either one happens)** $\rightarrow$ **Add** ($m + n$).

### Example 7: Selecting an IIT or an NIT

A student who cleared both the IIT-JEE and AIEEE exams wants to select **one** institute. If there are $23$ IITs and $31$ NITs in India, in how many ways can the student select an institute?

**Idea / Strategy:**
The student can join only one institute either an IIT **or** an NIT, never both simultaneously. Because these two choices are mutually exclusive, we apply the Addition Principle.

**Step-by-Step Solution:**
- Number of ways to select an IIT: $23$.
- Number of ways to select an NIT: $31$.
- Since the student selects either an IIT or an NIT:

$$
\text{Total number of ways} = 23 + 31 = 54
$$

### Example 8: Selecting Exactly One Course (Morning or Evening)

A college offers $6$ courses in the morning and $4$ in the evening. Find the number of ways a student can select **exactly one** course, either in the morning **or** in the evening:
(A) $6$
(B) $4$
(C) $10$
(D) $24$

**Idea / Strategy:**
Compare this carefully with Example 2. Here, the student takes only *one* course in total either from the morning schedule **or** from the evening schedule. These two options cannot occur together, so we add.

**Step-by-Step Solution:**
- Number of ways to select one course in the morning: $6$.
- Number of ways to select one course in the evening: $4$.
- By the Addition Principle:

$$
\text{Total number of ways} = 6 + 4 = 10
$$

Hence, the correct option is **(C)**.

---

## The Three-Step Problem-Solving Method

When facing any counting problem, follow these three basic steps systematically:

1. **Step I:** Identify the independent events (or mutually exclusive cases) involved in the given problem.
2. **Step II:** Find the number of ways of performing or occurring each individual event (carefully checking whether repetition/reuse is allowed or not).
3. **Step III:** Multiply these numbers if the events occur together in sequence (**AND**), or add them if the events are mutually exclusive alternatives (**OR**).

```mermaid
flowchart TD
    A["Read the Problem"] --> B["Step I: Identify Events"]
    B --> C{"Do events happen together (AND) or as alternatives (OR)?"}
    C -->|"Together in sequence (AND)"| D["Step II: Count ways for each event"]
    C -->|"Mutually exclusive (OR)"| E["Step II: Count ways for each case"]
    D --> F["Step III: Multiply the counts (m x n)"]
    E --> G["Step III: Add the counts (m + n)"]
```

---

## Tree Diagrams

A **tree diagram** is a visual tool that maps out every step of a sequential process as branches. Each level of the tree represents one event, and every complete path from the root ("Start") to a leaf represents one distinct outcome. Counting the leaves directly confirms the Multiplication Principle.

![Tree diagram for three coin flips showing 8 total outcomes](content/jee/mathematics/probability/assets/three-coin-tree.webp)
*Figure: A three-level tree diagram for tossing a coin 3 times, branching into 2 x 2 x 2 = 8 total outcomes.*

### Example 9: Tossing a Coin 3 Times

Draw a tree diagram and find the total number of outcomes when a coin is tossed $3$ times.

**Idea / Strategy:**
Each coin toss is an independent event with $2$ possible outcomes: Head ($H$) or Tail ($T$). We build a $3$-level tree diagram and verify the leaf count using the Multiplication Principle.

**Step-by-Step Solution:**

```mermaid
flowchart LR
    S["Start"] --> H1["H"]
    S --> T1["T"]
    H1 --> H2a["H"]
    H1 --> T2a["T"]
    T1 --> H2b["H"]
    T1 --> T2b["T"]
    H2a --> H3a["HHH"]
    H2a --> T3a["HHT"]
    H2b --> H3b["HTH"]
    H2b --> T3b["HTT"]
    T2a --> H3c["THH"]
    T2a --> T3c["THT"]
    T2b --> H3d["TTH"]
    T2b --> T3d["TTT"]
```

- $1\text{st}$ toss: $2$ outcomes ($H$ or $T$).
- $2\text{nd}$ toss: $2$ outcomes for each previous outcome ($4$ branches).
- $3\text{rd}$ toss: $2$ outcomes for each previous outcome ($8$ leaves: $HHH, HHT, HTH, HTT, THH, THT, TTH, TTT$).
- By the Multiplication Principle:

$$
\text{Total outcomes} = 2 \times 2 \times 2 = 8
$$

---

## Cinema Hall Gate Problems

A classic JEE foundation model tests how constraints change the number of available choices at each step. Consider a cinema hall with $5$ doors labeled $D_1, D_2, D_3, D_4, D_5$. Entering the hall is Event $E$, and leaving the hall is Event $F$.

### Example 10: Five-Door Cinema Hall Entry and Exit Variants

A cinema hall has $5$ doors: $D_1, D_2, D_3, D_4, D_5$. Find the number of ways a person can enter and leave the cinema hall in each of the following cases:
1. He enters and leaves by a **different** door.
2. He can enter and leave by **any** door.
3. He enters by $D_1$ or $D_2$, and leaves by $D_3$, $D_4$, or $D_5$.
4. He enters through an **odd-numbered** gate and leaves through an **even-numbered** gate.

**Idea / Strategy:**
Apply the Three-Step Method to each variant. Entering and leaving happen in sequence (**AND**), so we multiply the number of entry ways by the number of exit ways adjusting the exit count whenever a restriction is placed on which door can be used.

**Step-by-Step Solution:**

**Variant 1: Enter and leave by a different door**
- Entry ways: Any of the $5$ doors $\rightarrow 5$ ways.
- Exit ways: Since the entry door cannot be reused, $5 - 1 = 4$ doors remain $\rightarrow 4$ ways.
- Notice we can also view this via the Addition Principle across the $5$ entry doors: $4 + 4 + 4 + 4 + 4 = 20$.
- By the Multiplication Principle:

$$
\text{Total ways} = 5 \times 4 = 20
$$

**Variant 2: Enter and leave by any door (same door allowed)**
- Entry ways: Any of the $5$ doors $\rightarrow 5$ ways.
- Exit ways: Any of the $5$ doors (no restriction) $\rightarrow 5$ ways.

$$
\text{Total ways} = 5 \times 5 = 25
$$

**Variant 3: Enter by $D_1, D_2$ and leave by $D_3, D_4, D_5$**
- Entry ways: Restricted to $\{D_1, D_2\} \rightarrow 2$ ways.
- Exit ways: Restricted to $\{D_3, D_4, D_5\} \rightarrow 3$ ways.
- Note: These two sets of doors have no overlap, so the exit choice is automatically different from the entry choice.

$$
\text{Total ways} = 2 \times 3 = 6
$$

**Variant 4: Enter by an odd-numbered gate and leave by an even-numbered gate**
- Odd-numbered gates: $\{D_1, D_3, D_5\} \rightarrow 3$ ways to enter.
- Even-numbered gates: $\{D_2, D_4\} \rightarrow 2$ ways to leave.

$$
\text{Total ways} = 3 \times 2 = 6
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Multiplication Principle (2 events) | $m \times n$ | Event $E$ ($m$ ways) **AND** Event $F$ ($n$ ways) occur in order |
| Multiplication Principle ($k$ events) | $n_1 \times n_2 \times \dots \times n_k$ | $k$ sequential independent events |
| Addition Principle | $m + n$ | Event $E$ ($m$ ways) **OR** Event $F$ ($n$ ways); mutually exclusive |
| Repeated Independent Trials | $m^k$ | $k$ trials, each with $m$ choices (e.g., $k$ T/F questions: $2^k$) |
| Distinct Choices Without Reuse | $n \times (n-1) \times \dots \times (n-r+1)$ | Selecting $r$ positions/items from $n$ without repetition ($r \le n$) |

---

## Common Mistakes and JEE Traps

1. **Confusing "AND" with "OR" (Multiplying instead of Adding, or vice versa)**
   - **Wrong:** Thinking "a student can choose either $1$ of $6$ morning courses or $1$ of $4$ evening courses" gives $6 \times 4 = 24$ ways.
   - **Right:** Because the student takes *only one* course total (morning **or** evening), the events are mutually exclusive: $6 + 4 = 10$ ways. Only multiply when the student takes *both* a morning course **and** an evening course.

2. **Forgetting to Reduce Choices When Repetition Is Forbidden**
   - **Wrong:** Saying $10$ swimmers can occupy the top $3$ positions in $10 \times 10 \times 10 = 1000$ ways, or entering and leaving a $5$-door hall by *different* doors in $5 \times 5 = 25$ ways.
   - **Right:** Once a swimmer takes $1\text{st}$ place, only $9$ swimmers remain for $2\text{nd}$ place, and $8$ for $3\text{rd}$ place ($10 \times 9 \times 8 = 720$). Similarly, exiting by a *different* door leaves $5 - 1 = 4$ doors ($5 \times 4 = 20$).

3. **Multiplying Base by Exponent Instead of Raising to a Power**
   - **Wrong:** Calculating the number of answer sequences for $10$ True/False questions as $10 \times 2 = 20$.
   - **Right:** Each of the $10$ questions independently has $2$ choices, so you multiply $2$ by itself $10$ times: $2^{10} = 1024$.

---

## Quick Check (Try It Yourself)

1. A student wants to travel from Town $A$ to Town $C$ via Town $B$. There are $4$ roads from $A$ to $B$ and $3$ roads from $B$ to $C$. How many different routes can the student take from $A$ to $C$ via $B$?

<details>
<summary>Show Answer & Explanation</summary>

The trip consists of two sequential events: traveling $A \rightarrow B$ **and** traveling $B \rightarrow C$.
- Ways from $A$ to $B$: $4$.
- Ways from $B$ to $C$: $3$.

$$
\text{Total routes} = 4 \times 3 = 12
$$

</details>

2. A restaurant offers $5$ vegetarian dishes and $7$ non-vegetarian dishes. In how many ways can a customer order **exactly one** dish?

<details>
<summary>Show Answer & Explanation</summary>

The customer orders either a vegetarian dish **or** a non-vegetarian dish (mutually exclusive choices). By the Addition Principle:

$$
\text{Total ways} = 5 + 7 = 12
$$

</details>

3. A cinema hall has $6$ doors ($D_1$ through $D_6$). In how many ways can a person enter through an even-numbered door and leave through a **different** door?

<details>
<summary>Show Answer & Explanation</summary>

- Even-numbered doors are $\{D_2, D_4, D_6\}$, so there are $3$ ways to enter.
- After entering through one specific door, $6 - 1 = 5$ doors remain for leaving (since the exit door must be different from the entry door).

$$
\text{Total ways} = 3 \times 5 = 15
$$

</details>

