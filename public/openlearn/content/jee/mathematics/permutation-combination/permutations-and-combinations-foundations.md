# Permutations and Combinations Foundations

## Introduction

In everyday life and in JEE Mathematics, we constantly face two fundamental counting questions: *"How many ways can we select a group?"* and *"How many ways can we arrange them in order?"* Whether you are forming a 3-letter car number plate from given letters, seating friends in chairs, awarding podium medals to athletes, or choosing a cricket squad and deciding their batting order, you are using **permutations** and **combinations**.

Think of the difference with a simple analogy:
- **Combination** is like choosing 11 players out of 16 to form a cricket team the group of 11 players is the same regardless of who was picked first or last.
- **Permutation** is like deciding the **batting order** of those 11 players swapping the opener and the number-three batter creates a completely different batting lineup.

### Prerequisites (Quick Recap)

Before diving into permutations and combinations, make sure you are comfortable with two basic tools:

1. **Factorial Notation ($n!$):** The continued product of the first $n$ natural numbers is called "$n$ factorial":

$$
n! = n(n-1)(n-2)\cdots 3 \times 2 \times 1
$$

   For example, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$, and $7! = 5040$.
   - **Zero factorial:** $0! = 1$ (since $n! = n(n-1)!$, putting $n = 1$ gives $1! = 1 \times 0! \implies 0! = 1$).
   - **Negative factorials:** Factorials of negative integers are **undefined** (since $(n-1)! = \frac{n!}{n}$, putting $n=0$ gives $(-1)! = \frac{0!}{0}$, which is undefined).

2. **Fundamental Principle of Counting:**
   - **Multiplication Principle:** If an event $E$ can occur in $m$ ways and, for each way, another event $F$ can occur in $n$ ways, then both events in the given order can occur in $m \times n$ ways.
   - **Addition Principle:** If $E$ can occur in $m$ ways and $F$ can occur in $n$ ways, and both cannot occur together, then $E$ or $F$ can occur in $m + n$ ways.

---

## Permutation vs. Combination & Object Convention

### What is a Permutation?

A **permutation** is an **arrangement in a definite order** of things (which may be alike or different) taken some or all at a time. Here, the **order of occurrence is important**.

- **Example:** Taking 3 letters from $\{A, B, C, D\}$ to form a car number plate (e.g., $ABC$ is different from $BAC$).
- **Example:** Deciding the batting order of a selected cricket team.

### What is a Combination?

A **combination** (also called a **selection**, **collection**, or **committee**) is a **selection** of one or more things out of $n$ things (which may be alike or different) where the **order of occurrence is not important**.

- **Example:** Selecting a cricket team of 11 players from 16 players.
- **Example:** Choosing any 3 letters from $\{A, B, C, D\}$ to form a triangle (triangle $ABC$ is the same as triangle $BAC$).

| Feature | Permutation | Combination |
| :--- | :--- | :--- |
| **Core Meaning** | Arrangement in a definite order | Selection / collection / committee |
| **Does order matter?** | **Yes** ($AB \neq BA$) | **No** ($AB = BA$) |
| **Typical Keywords** | Arrange, order, rank, number plate, seating, prizes | Select, choose, group, team, committee, triangle |
| **Notation ($n$ distinct, $r$ taken)** | $^nP_r$ or $P(n, r)$ or $A_r^n$ | $^nC_r$ or $C(n, r)$ or $\binom{n}{r}$ |

### Convention for Distinct vs. Alike Objects

In counting problems, it is crucial to know whether the objects you are working with are **distinct (different)** or **alike (identical)**:

- **God-made (natural) things** are treated as **distinct** by default (e.g., people, athletes, flowers, letters of the alphabet).
- **Man-made things** must be **explicitly specified** as alike or different (e.g., identical chairs vs. different chairs, identical balls vs. distinct prizes).

---

## Permutation Theorems

### Theorem 1: Permutation of All $n$ Distinct Objects

The number of permutations of $n$ distinct things taken all at a time is denoted by $^nP_n$, $P(n, n)$, or $A_n^n$, and is given by:

![Tree diagram showing the 6 permutations of A, B, and C by sequential choices](assets/permutation-tree-abc.webp)
*Figure: Decision tree illustrating $3! = 6$ permutations of 3 distinct letters A, B, and C.*

$$
^nP_n = n!
$$

**Proof:**
Suppose we have $n$ distinct objects to arrange in $n$ distinct places:
- The 1st place can be filled in $n$ ways.
- The 2nd place can be filled in $(n - 1)$ ways.
- The 3rd place can be filled in $(n - 2)$ ways.
- Continuing this way, the $n$-th place can be filled in $1$ way.

By the Multiplication Principle, the total number of arrangements is:

$$
^nP_n = n(n - 1)(n - 2) \cdots 3 \times 2 \times 1 = n!
$$

---

### Example 1: Arranging All Letters of `GANESHPURI` (Easy)

Find the total number of 10-letter words (with or without meaning) that can be formed using all the letters of the word `GANESHPURI`.

**Idea / Strategy:** Check whether all letters in the word are distinct. Since `GANESHPURI` has 10 distinct letters, apply Theorem 1 directly.

**Step-by-step Solution:**
1. Count the letters in `GANESHPURI`: G, A, N, E, S, H, P, U, R, I. There are $n = 10$ letters, and none are repeated.
2. Since we are using all $10$ distinct letters to form 10-letter words, the order of letters matters.
3. By Theorem 1, the total number of words is:

$$
^{10}P_{10} = 10!
$$

**Domain / Edge-case Check:** All 10 letters are distinct, so no division for repeated letters is needed.

---

### Example 2: Seating 5 Persons in 5 Different Chairs (Easy)

In how many ways can 5 persons be made to occupy 5 different chairs?

**Idea / Strategy:** Persons are distinct, and the chairs are explicitly stated to be different. Arranging $5$ distinct persons in $5$ distinct seats is $^5P_5$.

**Step-by-step Solution:**
1. Number of persons $n = 5$; number of different chairs $= 5$.
2. The 1st chair has $5$ choices, the 2nd has $4$, the 3rd has $3$, the 4th has $2$, and the 5th has $1$.
3. Total number of ways:

$$
^5P_5 = 5! = 5 \times 4 \times 3 \times 2 \times 1 = 120
$$

---

### Theorem 2: Permutation of $n$ Distinct Objects Taken $r$ at a Time

The number of permutations of $n$ distinct things taken $r$ at a time (where $0 \le r \le n$) is denoted by $^nP_r$, $P(n, r)$, or $A_r^n$, and is given by:

$$
^nP_r = \frac{n!}{(n - r)!}
$$

**Proof:**
Consider $n$ distinct things $T_1, T_2, \dots, T_n$ to be arranged in $r$ places ($1, 2, 3, \dots, r$):
- Place 1 can be filled in $n$ ways.
- Place 2 can be filled in $(n - 1)$ ways.
- Place 3 can be filled in $(n - 2)$ ways.
- $\dots$
- Place $r$ can be filled in $[n - (r - 1)] = (n - r + 1)$ ways.

By the Multiplication Principle, the total number of ways is the product of $r$ consecutive decreasing factors starting from $n$:

$$
^nP_r = n(n - 1)(n - 2)\cdots(n - r + 1)
$$

Multiply and divide by $(n - r)!$:

$$
^nP_r = \frac{n(n - 1)(n - 2)\cdots(n - r + 1)(n - r)!}{(n - r)!} = \frac{n!}{(n - r)!}
$$

### Special Values of $^nP_r$

1. **When $r = 0$:**

$$
^nP_0 = \frac{n!}{(n - 0)!} = \frac{n!}{n!} = 1
$$

2. **When $r = 1$:**

$$
^nP_1 = \frac{n!}{(n - 1)!} = n
$$

3. **Quick expansion:** For small $r$, it is faster to multiply $r$ factors down from $n$ than to write full factorials. For example, $^{100}P_2 = 100 \times 99 = 9900$.

---

### Example 3: Simplifying $^3P_2$, $^{10}P_5$, and $^{100}P_2$ (Easy)

Simplify the following: (i) $^3P_2$, (ii) $^{10}P_5$, and (iii) $^{100}P_2$.

**Idea / Strategy:** Apply $^nP_r = \frac{n!}{(n - r)!}$ and cancel the $(n - r)!$ in the denominator.

**Step-by-step Solution:**
1. For $^3P_2$:

$$
^3P_2 = \frac{3!}{(3 - 2)!} = \frac{3!}{1!} = 3 \times 2 \times 1 = 6
$$

2. For $^{10}P_5$:

$$
^{10}P_5 = \frac{10!}{(10 - 5)!} = \frac{10 \times 9 \times 8 \times 7 \times 6 \times 5!}{5!} = 10 \times 9 \times 8 \times 7 \times 6 = 30240
$$

3. For $^{100}P_2$:

$$
^{100}P_2 = \frac{100!}{(100 - 2)!} = \frac{100 \times 99 \times 98!}{98!} = 100 \times 99 = 9900
$$

---

### Example 4: Seating 5 Persons in 3 Different Chairs (Easy)

In how many ways can 5 persons be made to occupy 3 different chairs?

**Idea / Strategy:** Each of the 3 different chairs gets one person, and who sits in which chair matters. This is $^5P_3$.

**Step-by-step Solution:**
1. Total persons $n = 5$; chairs to fill $r = 3$.
2. The 1st chair can be occupied by any of the $5$ persons, the 2nd by any of the remaining $4$, and the 3rd by any of the remaining $3$.
3. Total number of ways:

$$
^5P_3 = 5 \times 4 \times 3 = 60
$$

---

### Example 5: Awarding First Three Prizes Among 7 Athletes (Easy)

In how many ways can the first three prizes ($P_1, P_2, P_3$) be distributed among 7 athletes?

**Idea / Strategy:** Since 1st, 2nd, and 3rd prizes are distinct, order matters. We can solve this either by the slot method or directly using $^7P_3$.

**Step-by-step Solution:**
- **Method 1 (Slot / Multiplication Principle):**
  - 1st prize ($P_1$) can go to any of the $7$ athletes.
  - 2nd prize ($P_2$) can go to any of the remaining $6$ athletes.
  - 3rd prize ($P_3$) can go to any of the remaining $5$ athletes.
  - Total ways $= 7 \times 6 \times 5 = 210$.

- **Method 2 (Formula):**

$$
^7P_3 = \frac{7!}{(7 - 3)!} = \frac{7!}{4!} = 7 \times 6 \times 5 = 210
$$

---

### Example 6: Solving $^nP_5 = 42 \, {}^nP_3$ (Medium)

Find the value of $n$ such that $^nP_5 = 42 \, {}^nP_3$, where $n > 4$.

**Idea / Strategy:** Expand both $^nP_5$ and $^nP_3$ as products of factors, cancel the common non-zero factors using $n > 4$, and solve the resulting quadratic equation.

**Step-by-step Solution:**
1. Write both sides in factor form:

$$
n(n - 1)(n - 2)(n - 3)(n - 4) = 42 \, n(n - 1)(n - 2)
$$

2. Since $n > 4$, we know $n(n - 1)(n - 2) \neq 0$, so we can safely divide both sides by $n(n - 1)(n - 2)$:

$$
(n - 3)(n - 4) = 42
$$

3. Expand and rearrange into a quadratic equation:

$$
n^2 - 7n + 12 = 42 \implies n^2 - 7n - 30 = 0
$$

4. Factor the quadratic:

$$
n^2 - 10n + 3n - 30 = 0 \implies (n - 10)(n + 3) = 0
$$

5. This gives $n = 10$ or $n = -3$.

**Domain / Edge-case Check:** $n$ must be a positive integer greater than $4$, and $n$ cannot be negative. Therefore, $n = -3$ is rejected, and the only valid solution is $n = 10$.

---

### Example 7: Solving a Ratio of Permutations (Medium)

Find the value of $n$ such that $\frac{^nP_4}{^{n-1}P_4} = \frac{5}{3}$, where $n > 4$.

**Idea / Strategy:** Cross-multiply and expand both permutations into 4 factors each, then cancel the common terms.

**Step-by-step Solution:**
1. Cross-multiply the given equation:

$$
3 \, {}^nP_4 = 5 \, {}^{n-1}P_4
$$

2. Expand both sides:

$$
3 \, n(n - 1)(n - 2)(n - 3) = 5 \, (n - 1)(n - 2)(n - 3)(n - 4)
$$

3. Since $n > 4$, $(n - 1)(n - 2)(n - 3) \neq 0$. Divide both sides by $(n - 1)(n - 2)(n - 3)$:

$$
3n = 5(n - 4)
$$

4. Solve for $n$:

$$
3n = 5n - 20 \implies 2n = 20 \implies n = 10
$$

**Domain / Edge-case Check:** $n = 10$ satisfies $n > 4$, so both $^nP_4$ and $^{n-1}P_4$ are well-defined.

---

### Example 8: Solving $5 \, {}^4P_r = 6 \, {}^5P_{r-1}$ (JEE Level)

Find $r$ if $5 \, {}^4P_r = 6 \, {}^5P_{r-1}$.

**Idea / Strategy:** Use the factorial formula $^nP_r = \frac{n!}{(n-r)!}$ on both sides, express $(6 - r)!$ in terms of $(4 - r)!$ to cancel factorials, and **carefully check the domain of $r$** at the end.

**Step-by-step Solution:**
1. Apply the permutation formula to both sides:

$$
5 \times \frac{4!}{(4 - r)!} = 6 \times \frac{5!}{(5 - (r - 1))!}
$$

2. Notice that $5 \times 4! = 5!$ and $5 - (r - 1) = 6 - r$:

$$
\frac{5!}{(4 - r)!} = \frac{6 \times 5!}{(6 - r)!}
$$

3. Cancel $5!$ from both sides and expand $(6 - r)! = (6 - r)(5 - r)(4 - r)!$:

$$
\frac{1}{(4 - r)!} = \frac{6}{(6 - r)(5 - r)(4 - r)!}
$$

4. Multiply both sides by $(4 - r)!$ and cross-multiply:

$$
(6 - r)(5 - r) = 6
$$

5. Expand and solve the quadratic:

$$
30 - 11r + r^2 = 6 \implies r^2 - 11r + 24 = 0
$$

$$
(r - 8)(r - 3) = 0 \implies r = 8 \text{ or } r = 3
$$

**Domain / Edge-case Check (Critical JEE Trap!):**
For $^4P_r$ to be defined, we must have $0 \le r \le 4$. For $^5P_{r-1}$ to be defined, we must have $0 \le r - 1 \le 5 \implies 1 \le r \le 6$. Combining both conditions gives $1 \le r \le 4$.
Thus, $r = 8$ is **invalid** (it would require $(-4)!$ in the denominator), and the only valid answer is $r = 3$.

---

## Combination Theorem

### Theorem 1: Combination of $n$ Distinct Objects Taken $r$ at a Time

The number of combinations (selections) of $n$ distinct things taken $r$ at a time ($0 \le r \le n$) is denoted by $^nC_r$, $C(n, r)$, or $\binom{n}{r}$, and is given by:

$$
^nC_r = \frac{n!}{r!(n - r)!}
$$

**Proof:**
Consider 10 different objects $A, B, C, D, E, F, G, H, I, J$, and suppose we want to find the number of combinations taking 3 at a time. Let this unknown number of combinations be $x$.

For **each** combination of 3 objects, we can arrange those 3 objects among themselves in $3!$ ways. Therefore, the total number of permutations of 10 objects taken 3 at a time is:

$$
x \times 3! = {}^{10}P_3
$$

Solving for $x$:

$$
x = \frac{^{10}P_3}{3!} = \frac{10!}{3!(10 - 3)!}
$$

In general, for $n$ distinct objects taken $r$ at a time, each combination of $r$ objects can be arranged in $r!$ ways, so:

$$
^nC_r \times r! = {}^nP_r \implies {}^nC_r = \frac{^nP_r}{r!} = \frac{n!}{r!(n - r)!}
$$

---

### Example 9: Evaluating $^5C_2$, $^{10}C_2$, and $^{10}C_3$ (Easy)

Find the value of: (i) $^5C_2$, (ii) $^{10}C_2$, and (iii) $^{10}C_3$.

**Idea / Strategy:** Apply $^nC_r = \frac{n!}{r!(n - r)!}$, cancel the larger factorial in the denominator, and simplify.

**Step-by-step Solution:**
1. For $^5C_2$:

$$
^5C_2 = \frac{5!}{2!(5 - 2)!} = \frac{5 \times 4 \times 3!}{2 \times 1 \times 3!} = \frac{5 \times 4}{2} = 10
$$

2. For $^{10}C_2$:

$$
^{10}C_2 = \frac{10!}{2!(10 - 2)!} = \frac{10 \times 9 \times 8!}{2 \times 1 \times 8!} = \frac{10 \times 9}{2} = 45
$$

3. For $^{10}C_3$:

$$
^{10}C_3 = \frac{10!}{3!(10 - 3)!} = \frac{10 \times 9 \times 8 \times 7!}{3 \times 2 \times 1 \times 7!} = \frac{10 \times 9 \times 8}{6} = 120
$$

---

## Key Properties of $^nC_r$

### Property 1: Boundary Values

$$
^nC_0 = 1, \quad {}^nC_1 = n, \quad {}^nC_n = 1
$$

**Intuition & Derivation:**
- $^nC_0 = \frac{n!}{0! \, n!} = 1$ (there is only 1 way to select nothing).
- $^nC_1 = \frac{n!}{1!(n-1)!} = n$ (there are $n$ ways to pick 1 item out of $n$).
- $^nC_n = \frac{n!}{n! \, 0!} = 1$ (there is only 1 way to select all $n$ items).

### Property 2: Complementary Property

$$
^nC_r = {}^nC_{n-r}
$$

**Combinatorial Argument:** Every time you **select** $r$ objects out of $n$, you automatically **reject** $(n - r)$ objects. Thus, the number of selections equals the number of rejections.

**Algebraic Proof:**

$$
^nC_{n-r} = \frac{n!}{(n - r)!(n - (n - r))!} = \frac{n!}{(n - r)! \, r!} = {}^nC_r
$$

### Property 3: Equality of Two Combinations

$$
\text{If } {}^nC_x = {}^nC_y, \text{ then either } x = y \text{ or } x + y = n
$$

**Intuition:** Directly from Property 2 ($^nC_x = {}^nC_{n-x}$), two combinations with the same $n$ are equal either when they pick the exact same count ($x = y$) or when one picks what the other leaves behind ($y = n - x \implies x + y = n$).

### Property 4: Relation Between $^nP_r$ and $^nC_r$

$$
^nP_r = {}^nC_r \times r!
$$

**Intuition:** A permutation of $r$ objects from $n$ is a two-step process: first **select** $r$ objects in $^nC_r$ ways, and then **arrange** those $r$ objects in $r!$ ways.

### Property 5: Absorption / Reduction Identity

$$
^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1} \quad (r \ge 1)
$$

**Algebraic Proof:**

$$
^nC_r = \frac{n!}{r!(n - r)!} = \frac{n \cdot (n - 1)!}{r \cdot (r - 1)! \, ((n - 1) - (r - 1))!} = \frac{n}{r} \cdot {}^{n-1}C_{r-1}
$$

For example: $^{10}C_2 = \frac{10}{2} \cdot {}^9C_1 = \frac{10 \times 9}{2} = 45$.

### Property 6: Pascal's Identity

$$
^nC_r + {}^nC_{r-1} = {}^{n+1}C_r \quad (1 \le r \le n)
$$

![Pascal's triangle rows 0 through 5 showing each entry as the sum of the two entries above it](content/jee/mathematics/binomial-theorem/assets/pascals-triangle.webp)
*Figure: Pascal's triangle (rows 0 to 5), where each entry equals the sum of the two entries directly above it ($^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$).*

**Algebraic Proof:**

$$
\text{L.H.S.} = {}^nC_r + {}^nC_{r-1} = \frac{n!}{r!(n - r)!} + \frac{n!}{(r - 1)!(n - r + 1)!}
$$

Factor out $\frac{n!}{(r - 1)!(n - r)!}$:

$$
= \frac{n!}{(r - 1)!(n - r)!} \left[ \frac{1}{r} + \frac{1}{n - r + 1} \right]
$$

Combine the fractions inside the brackets:

$$
= \frac{n!}{(r - 1)!(n - r)!} \left[ \frac{(n - r + 1) + r}{r(n - r + 1)} \right] = \frac{(n + 1) \cdot n!}{r(r - 1)!(n - r + 1)(n - r)!}
$$

$$
= \frac{(n + 1)!}{r!(n + 1 - r)!} = {}^{n+1}C_r = \text{R.H.S.}
$$

---

### Example 10: Simplifying $^{52}C_{15} + {}^{52}C_{36}$ (Medium)

Evaluate $^{52}C_{15} + {}^{52}C_{36}$ as a single binomial coefficient.

**Idea / Strategy:** The lower indices $15$ and $36$ are not consecutive, so Pascal's identity doesn't apply directly. First use the complementary property $^nC_r = {}^nC_{n-r}$ on $^{52}C_{15}$ to make the lower indices consecutive!

**Step-by-step Solution:**
1. Rewrite $^{52}C_{15}$ using Property 2:

$$
^{52}C_{15} = {}^{52}C_{52 - 15} = {}^{52}C_{37}
$$

2. Substitute into the expression and apply Pascal's identity ($^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ with $n = 52$, $r = 37$):

$$
^{52}C_{15} + {}^{52}C_{36} = {}^{52}C_{37} + {}^{52}C_{36} = {}^{53}C_{37}
$$

---

### Example 11: Telescoping Sum Using Pascal's Identity (JEE Level)

Evaluate the sum:

$$^rC_r + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r$$

**Idea / Strategy:** Replace the first term $^rC_r = 1$ with $^{r+1}C_{r+1} = 1$. This triggers a chain reaction (domino effect) using Pascal's identity!

**Step-by-step Solution:**
1. Since $^rC_r = 1 = {}^{r+1}C_{r+1}$, rewrite the sum:

$$^{r+1}C_{r+1} + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r$$

2. Combine the first two terms using Pascal's identity ($^{r+1}C_{r+1} + {}^{r+1}C_r = {}^{r+2}C_{r+1}$):

$$= {}^{r+2}C_{r+1} + {}^{r+2}C_r + {}^{r+3}C_r + \dots + {}^nC_r$$

3. Repeat with the next term ($^{r+2}C_{r+1} + {}^{r+2}C_r = {}^{r+3}C_{r+1}$), and continue all the way to the end:

$$= {}^{r+3}C_{r+1} + {}^{r+3}C_r + \dots + {}^nC_r = \dots = {}^nC_{r+1} + {}^nC_r$$

4. Apply Pascal's identity one final time:

$$= {}^{n+1}C_{r+1} = {}^{n+1}C_{n-r}$$

---

## Recognition of Cards (Standard 52-Card Deck)

Many JEE combinatorics and probability problems use a standard pack of **52 playing cards**. Knowing its exact structure prevents careless counting mistakes.

![Complete 52-card English pattern playing card deck laid out by 4 suits and 13 ranks](assets/playing-cards-deck.webp)
*Figure: Standard 52-card deck organized into 4 suits of 13 ranks each, including 12 face cards (J, Q, K) and 4 Aces.*

A standard pack of **52 cards** is divided into **4 suits** of **13 cards each**:

| Color | Suit | Number of Cards | Ranks in Each Suit (13 cards) |
| :--- | :--- | :--- | :--- |
| **Black** (26 cards) | **Clubs** ($\clubsuit$) | 13 | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Black** (26 cards) | **Spades** ($\spadesuit$) | 13 | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Red** (26 cards) | **Hearts** ($\heartsuit$) | 13 | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |
| **Red** (26 cards) | **Diamonds** ($\diamondsuit$) | 13 | $A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K$ |

### Key Card Categories

- **Face Cards (or Court Cards):** The cards $K$ (King), $Q$ (Queen), and $J$ (Jack), each having the figure of a person. There are $3$ face cards per suit, so:

$$\text{Total Face Cards} = 4 + 4 + 4 = 12$$

- **Aces:** There is $1$ Ace ($A$) in each suit, so there are **$4$ Aces** in total. (Note: Aces are **not** face cards.)
- **Number Cards:** Cards $2$ through $10$ in each suit ($9 \times 4 = 36$ cards).

---

### Example 12: Selecting Face Cards from a 52-Card Deck (Medium)

In how many ways can you select 3 cards from a standard 52-card deck such that all 3 are face cards of the same rank (e.g., three Kings, three Queens, or three Jacks)?

**Idea / Strategy:** First choose which rank ($K, Q,$ or $J$) in $^3C_1$ ways, then choose 3 out of the 4 cards of that rank in $^4C_3$ ways.

**Step-by-step Solution:**
1. There are $3$ face-card ranks: King ($K$), Queen ($Q$), and Jack ($J$). Choose 1 rank in $^3C_1 = 3$ ways.
2. Each rank has $4$ cards (one from each suit: Clubs, Spades, Hearts, Diamonds). Choose $3$ of these $4$ cards in $^4C_3 = {}^4C_1 = 4$ ways.
3. By the Multiplication Principle, total ways:

$$^3C_1 \times {}^4C_3 = 3 \times 4 = 12$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Factorial** | $n! = n(n-1)\cdots 1$, with $0! = 1$ | $n \in \{0, 1, 2, \dots\}$ |
| **All $n$ Permutations** | $^nP_n = n!$ | $n \ge 0$, distinct objects |
| **Partial Permutations** | $^nP_r = \frac{n!}{(n - r)!}$ | $0 \le r \le n$ |
| **Special Permutations** | $^nP_0 = 1$, $^nP_1 = n$ | $n \ge 0$ |
| **Combinations** | $^nC_r = \frac{n!}{r!(n - r)!} = \frac{^nP_r}{r!}$ | $0 \le r \le n$ |
| **Special Combinations** | $^nC_0 = 1$, $^nC_1 = n$, $^nC_n = 1$ | $n \ge 0$ |
| **Complementary Property** | $^nC_r = {}^nC_{n-r}$ | $0 \le r \le n$ |
| **Equality Property** | $^nC_x = {}^nC_y \implies x = y \text{ or } x + y = n$ | $0 \le x, y \le n$ |
| **Absorption Identity** | $^nC_r = \frac{n}{r} \, {}^{n-1}C_{r-1}$ | $1 \le r \le n$ |
| **Pascal's Identity** | $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$ | $1 \le r \le n$ |

---

## Common Mistakes and JEE Traps

| Trap / Topic | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Domain of $r$ in $^nP_r$** | Accepting $r = 8$ in $5 \, {}^4P_r = 6 \, {}^5P_{r-1}$ because it solves the quadratic $(r-8)(r-3)=0$. | Always check $0 \le r \le n$. Here $r \le 4$ for $^4P_r$, so $r = 8$ is invalid; only $r = 3$ works. |
| **Order vs. No Order** | Using $^7C_3$ to award 1st, 2nd, and 3rd prizes to 7 athletes. | Prizes are distinct (1st $\neq$ 2nd $\neq$ 3rd), so order matters use $^7P_3 = 210$. |
| **Face Cards Count** | Counting Aces as face cards ($16$ face cards in a deck). | Only $K, Q, J$ are face/court cards ($4 + 4 + 4 = 12$ face cards). Aces are separate ($4$ Aces). |
| **Zero Factorial** | Thinking $0! = 0$ and getting $^nC_0 = \text{undefined}$. | $0! = 1$, so $^nC_0 = \frac{n!}{0!n!} = 1$ and $^nP_0 = 1$. |

---

## Quick Check (Try It Yourself)

### Question 1
If $^{15}C_{3r} = {}^{15}C_{r+3}$, find all possible values of $r$.

<details>
<summary>Show Answer & Explanation</summary>

By Property 3 ($^nC_x = {}^nC_y \implies x = y$ or $x + y = n$):

- **Case 1:** $3r = r + 3 \implies 2r = 3 \implies r = \frac{3}{2}$, which is **rejected** because $r$ must be a non-negative integer.
- **Case 2:** $3r + (r + 3) = 15 \implies 4r = 12 \implies r = 3$.

Check domain: $3(3) = 9 \le 15$ and $3 + 3 = 6 \le 15$. So **$r = 3$**.

</details>

### Question 2
In how many ways can a committee of 4 people be selected from 7 people, and in how many ways can 4 prizes (1st, 2nd, 3rd, 4th) be awarded among 7 people?

<details>
<summary>Show Answer & Explanation</summary>

- **Committee (order does not matter):**

$$^7C_4 = {}^7C_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$$

- **4 distinct prizes (order matters):**

$$^7P_4 = 7 \times 6 \times 5 \times 4 = 840$$

</details>

### Question 3
Evaluate $^{20}C_5 + {}^{20}C_4 + {}^{21}C_6$.

<details>
<summary>Show Answer & Explanation</summary>

Apply Pascal's identity ($^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$) twice:

1. Combine the first two terms ($n = 20, r = 5$):

$$^{20}C_5 + {}^{20}C_4 = {}^{21}C_5$$

2. Now add the third term ($n = 21, r = 6$):

$$^{21}C_5 + {}^{21}C_6 = {}^{22}C_6$$

</details>

