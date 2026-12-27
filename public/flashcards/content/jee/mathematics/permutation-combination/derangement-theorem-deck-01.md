---
deckId: "jee-mathematics-permutation-combination-derangement-theorem-deck-01"
lessonId: "jee-mathematics-permutation-combination-derangement-theorem"
title: "Derangement Theorem Fundamentals"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core definitions, closed-form formulas, recursive relations, and basic examples of derangements."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [derangement, core-definition, permutations]
- **Source:** derangement-theorem.md

**Front:** What is a derangement of $n$ distinct objects, and how is the total number of derangements denoted?

**Hint:** Think about permutations where no object stays in its designated original position.

**Solution:**
**Answer:** A derangement of $n$ distinct objects is an arrangement (permutation) in which **none of the objects occupies its own original place**. The total number of derangements of $n$ distinct objects is denoted by $D_n$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derangement, closed-form, formula]
- **Source:** derangement-theorem.md

**Front:** State the closed-form formula for the number of derangements $D_n$ of $n$ distinct objects using factorials and alternating signs.

**Hint:** It involves an alternating sum of reciprocals of factorials from $0$ to $n$ multiplied by $n!$.

**Solution:**
**Answer:** The closed-form formula is:
$$
D_n = n! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + (-1)^n \frac{1}{n!} \right)
$$
or equivalently $D_n = n! \sum_{r=0}^{n} \frac{(-1)^r}{r!}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derangement, base-cases, values]
- **Source:** derangement-theorem.md

**Front:** What are the foundational base values for $D_0$ and $D_1$?

**Hint:** Consider an empty set of objects ($0$ objects) and a single object ($1$ object).

**Solution:**
**Answer:** For $0$ objects, there is $1$ empty arrangement, so $D_0 = 0! = 1$. For $1$ object, there is no wrong place available for it to go, so $D_1 = 0$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derangement, inclusion-exclusion, derivation]
- **Source:** derangement-theorem.md

**Front:** Explain the combinatorial logic behind the subtraction terms in the recursive relation $D_n = n! - \sum_{r=1}^{n} {}^nC_r D_{n-r}$.

**Hint:** Start with total arrangements $n!$ and subtract invalid cases where at least one object is in its correct place.

**Solution:**
**Answer:** 
1. Total unconstrained arrangements of $n$ objects is $n!$.
2. To find derangements, we subtract arrangements where $\ge 1$ object is in its correct place.
3. Choosing $r$ correct objects is done in ${}^nC_r$ ways, and deranging the remaining $(n-r)$ objects is done in $D_{n-r}$ ways. Summing over $r=1$ to $n$ gives the subtracted sum.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [derangement, standard-values, calculation]
- **Source:** derangement-theorem.md

**Front:** Calculate the exact number of derangements for $n = 3$ letters in addressed envelopes ($D_3$).

**Hint:** Apply $D_3 = 3!\left(\frac{1}{2!} - \frac{1}{3!}\right)$ or use $3! - 1 - 3$.

**Solution:**
**Answer:** 
$$
D_3 = 3! \left( \frac{1}{2!} - \frac{1}{3!} \right) = 6 \left( \frac{1}{2} - \frac{1}{6} \right) = 6 \left( \frac{2}{6} \right) = 2
$$
There are $2$ derangements for $3$ objects.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [derangement, standard-values, calculation]
- **Source:** derangement-theorem.md

**Front:** Calculate the exact number of derangements for $n = 4$ objects ($D_4$).

**Hint:** Evaluate $4!\left(\frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!}\right)$.

**Solution:**
**Answer:** 
$$
D_4 = 24 \left( \frac{1}{2} - \frac{1}{6} + \frac{1}{24} \right) = 24 \left( \frac{12 - 4 + 1}{24} \right) = 9
$$
Thus, $D_4 = 9$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [derangement, simplification, properties]
- **Source:** derangement-theorem.md

**Front:** Why does the closed-form formula for $D_n$ simplify for $n \ge 2$ by dropping the first two terms inside the bracket?

**Hint:** Check the values of $\frac{1}{0!}$ and $-\frac{1}{1!}$.

**Solution:**
**Answer:** Since $\frac{1}{0!} = 1$ and $-\frac{1}{1!} = -1$, their sum is $1 - 1 = 0$. Therefore, for $n \ge 2$, the formula simplifies to starting directly from $\frac{1}{2!} - \frac{1}{3!} + \dots$.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [derangement, common-mistakes, base-cases]
- **Source:** derangement-theorem.md

**Front:** A common beginner error is setting $D_1 = 1$ because $1! = 1$ or setting $D_0 = 0$. Explain why $D_1 = 0$ and $D_0 = 1$.

**Hint:** Can a single object be placed in a wrong position? How many ways to arrange $0$ objects?

**Solution:**
**Answer:** 
1. For $n = 1$, the single object has only its own designated place, so it *cannot* be misplaced ($D_1 = 0$).
2. For $n = 0$, there is $1$ empty arrangement, so $D_0 = 0! = 1$ (vital for recursive expansions).

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [partial-derangement, formula, combinations]
- **Source:** derangement-theorem.md

**Front:** State the formula for a **partial derangement** where exactly $r$ objects are in wrong positions (and $n-r$ objects are in their original positions).

**Hint:** Combine a combination term for selecting the fixed objects with a derangement term for the remaining objects.

**Solution:**
**Answer:** The number of partial derangements is:
$$
{}^nC_{n-r} \, D_r \quad \text{or equivalently} \quad {}^nC_r \, D_{n-r}
$$
where $r$ objects are deranged among themselves.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [partial-derangement, letters-envelopes, calculation]
- **Source:** derangement-theorem.md

**Front:** In how many ways can $5$ letters be placed in $5$ addressed envelopes such that **exactly one** letter is in its correct envelope?

**Hint:** Identify $n = 5$ and the number of misplaced letters $r = 4$. Compute ${}^5C_1 D_4$.

**Solution:**
**Answer:** 
1. Choose which $1$ letter is in its correct envelope: ${}^5C_1 = 5$ ways.
2. Derange the remaining $4$ letters: $D_4 = 9$ ways.
3. Total ways $= 5 \times 9 =$ **$45$ ways**.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [partial-derangement, letters-envelopes, calculation]
- **Source:** derangement-theorem.md

**Front:** In how many ways can $5$ letters be placed in $5$ addressed envelopes such that **exactly two** letters are in their correct envelopes?

**Hint:** Choose $2$ correct letters (${}^5C_2$) and derange the remaining $3$ letters ($D_3$).

**Solution:**
**Answer:** 
1. Choose $2$ correct letters: ${}^5C_2 = 10$ ways.
2. Derange the remaining $3$ letters: $D_3 = 2$ ways.
3. Total ways $= 10 \times 2 =$ **$20$ ways**.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [partial-derangement, at-least, summation]
- **Source:** derangement-theorem.md

**Front:** Setup the mathematical expression to find the number of ways to place $5$ letters in $5$ envelopes such that **at least three** letters are in the wrong envelopes.

**Hint:** Sum the partial derangements for $r$ wrong letters where $r \in \{3, 4, 5\}$.

**Solution:**
**Answer:** 
"At least three wrong" means $3, 4$, or $5$ letters are in wrong envelopes. The sum is:
$$
{}^5C_2 D_3 + {}^5C_1 D_4 + {}^5C_0 D_5 = 10(2) + 5(9) + 1(44) = 109
$$

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derangement, recursive-verification, proof]
- **Source:** derangement-theorem.md

**Front:** Verify $D_4 = 9$ using the recursive expansion $D_4 = 4! - {}^4C_1 D_3 - {}^4C_2 D_2 - {}^4C_3 D_1 - {}^4C_4 D_0$.

**Hint:** Substitute $4! = 24$, $D_3 = 2$, $D_2 = 1$, $D_1 = 0$, and $D_0 = 1$.

**Solution:**
**Answer:** 
$$
D_4 = 24 - 4(2) - 6(1) - 4(0) - 1(1)
$$
$$
D_4 = 24 - 8 - 6 - 0 - 1 = 9
$$
Verified successfully.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [derangement, limits, asymptotic]
- **Source:** derangement-theorem.md

**Front:** What is the limit of the ratio $\frac{D_n}{n!}$ as $n \to \infty$, and what does it represent probabilistically?

**Hint:** Recall the Taylor series expansion for $e^{-x}$ at $x = 1$.

**Solution:**
**Answer:** As $n \to \infty$, $\frac{D_n}{n!} = \sum_{r=0}^{n} \frac{(-1)^r}{r!} \to e^{-1} \approx \frac{1}{e} \approx 0.368$. Probabilistically, it represents the limiting probability that a random permutation of $n$ objects is a complete derangement.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [derangement, conditional-seating, common-trap]
- **Source:** derangement-theorem.md

**Front:** In a seating problem where $P_1 \to C_2$ and $P_2 \to C_3$ are fixed and the remaining $5$ persons are seated on remaining chairs, why can we *not* simply assume $D_5$ ways for the remaining part?

**Hint:** Check whether $P_3$'s original chair ($C_3$) is available among the remaining chairs.

**Solution:**
**Answer:** Because $P_2$ already occupies $C_3$, $C_3$ is removed from the remaining chairs, and $C_1$ becomes vacant instead. Since $P_3$'s original chair $C_3$ is gone, $P_3$ has no forbidden chair corresponding to $C_3$ among the remaining chairs. Thus, we must split into cases depending on whether $P_3$ sits on $C_1$ or not.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [derangement, seating-arrangement, advanced-problem]
- **Source:** derangement-theorem.md

**Front:** Seven persons $P_1 \dots P_7$ return to chairs $C_1 \dots C_7$. If $P_1 \to C_2$ and $P_2 \to C_3$ are fixed and no one sits on their own seat, what are the two cases for $P_3$ when seating the remaining $5$ persons on $\{C_1, C_4, C_5, C_6, C_7\}$?

**Hint:** Case 1: $P_3$ takes $C_1$. Case 2: $P_3$ does not take $C_1$.

**Solution:**
**Answer:** 
1. **Case 1 ($P_3$ sits on $C_1$):** The remaining $4$ persons are deranged in $D_4 = 9$ ways.
2. **Case 2 ($P_3$ does not sit on $C_1$):** Each of the $5$ remaining persons has a single forbidden chair among the $5$ available, giving $D_5 = 44$ ways. Total $= 9 + 44 = 53$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [derangement, decision-tree, workflow]
- **Source:** derangement-theorem.md

**Front:** Describe how a decision flowchart or case-split structure is set up for constrained derangement problems with fixed position shifts.

**Hint:** Think about branching on whether a specific person takes the vacant chair of a displaced person.

**Solution:**
**Answer:** 
```mermaid
flowchart TD
    A["Fix forced allocations"] --> B["Identify displaced person whose original chair is occupied"]
    B --> C["Branch 1: Displaced person takes vacant extra chair"]
    B --> D["Branch 2: Displaced person avoids vacant extra chair"]
    C --> E["Reduces to smaller derangement D_{n-k}"]
    D --> F["Forms standard derangement D_{n-k+1}"]
```

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [derangement, partial-derangement, common-mistake]
- **Source:** derangement-theorem.md

**Front:** A student calculates "at least $3$ letters in wrong envelopes" out of $5$ by computing $D_3$ alone. Why is this incorrect?

**Hint:** Does "at least $3$ wrong" mean *exactly* $3$ wrong, or could $4$ or $5$ be wrong as well?

**Solution:**
**Answer:** "At least $3$ in wrong envelopes" means $r$ can be $3$, $4$, or $5$. Computing only $D_3$ ignores the cases where $4$ or $5$ letters are in wrong envelopes. One must sum ${}^5C_{5-r}D_r$ for $r \in \{3, 4, 5\}$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [derangement, matching-problem, calculation]
- **Source:** derangement-theorem.md

**Front:** Find the number of ways $4$ married couples can sit such that no husband sits next to or matches his own wife (assuming strict position derangement $D_4$).

**Hint:** Direct application of complete derangement formula for $n = 4$ objects.

**Solution:**
**Answer:** 
For $n = 4$ individuals mapped to $4$ distinct targets with zero correct matches:
$$
D_4 = 4! \left( \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} \right) = 9 \text{ ways}
$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [derangement, exam-practice, summary-quiz]
- **Source:** derangement-theorem.md

**Front:** If $D_n = (n-1)(D_{n-1} + D_{n-2})$ is an alternative recurrence relation for derangements, use it to compute $D_4$ given $D_1 = 0, D_2 = 1, D_3 = 2$.

**Hint:** Apply the formula for $n = 4$ using known values $D_3$ and $D_2$.

**Solution:**
**Answer:** 
For $n = 4$:
$$
D_4 = (4-1)(D_3 + D_2) = 3(2 + 1) = 3 \times 3 = 9
$$
Confirmed to match $D_4 = 9$.
