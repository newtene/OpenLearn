## Introduction

Imagine you write $n$ personal letters and address $n$ corresponding envelopes, one for each friend. If you stuff the letters into the envelopes carelessly, in how many ways can **every single letter** end up in the **wrong** envelope? This classic counting problem is the heart of the **Derangement Theorem**.

In JEE combinatorics, derangements appear whenever objects must be arranged so that **no object occupies its original (or designated) position**   whether it is letters in envelopes, people returning to numbered chairs, or matching hats to their owners.

**Prerequisites:** Before starting, you should be comfortable with:
- Factorials ($n!$) and basic permutations of $n$ distinct objects
- Combinations (${}^nC_r = \frac{n!}{r!(n-r)!}$)
- The addition and multiplication principles of counting

---

## 1. What Is a Derangement? The Complete Derangement Formula

A **derangement** of $n$ distinct objects is an arrangement (permutation) in which **none of the objects occupies its own original place**. We denote the total number of derangements of $n$ distinct objects by $D_n$.

### Step-by-Step Derivation (Subtraction / Recursive Method)

Suppose $n$ distinct objects are to be placed in $n$ designated positions.
- Without any restriction, all $n$ objects can be arranged in $n!$ ways.
- From these $n!$ total arrangements, we must subtract all arrangements where **at least one** object is in its correct position:
  - Ways in which **exactly $1$** object is in its correct position while the remaining $(n-1)$ objects are deranged: ${}^nC_1 D_{n-1}$
  - Ways in which **exactly $2$** objects are in their correct positions while the remaining $(n-2)$ objects are deranged: ${}^nC_2 D_{n-2}$
  - ...
  - Ways in which **all $n$** objects are in their correct positions (no derangement): ${}^nC_n D_0$

Subtracting all these invalid cases from $n!$ gives the fundamental recursive relation:

$$
D_n = n! - {}^nC_1 D_{n-1} - {}^nC_2 D_{n-2} - \dots - {}^nC_n D_0 = n! - \sum_{r=1}^{n} {}^nC_r D_{n-r}
$$

By convention, for $n = 0$ objects there is $1$ empty arrangement, so $D_0 = 0! = 1$, and for $n = 1$ object there is no wrong place available, so $D_1 = 0$.

### Closed-Form Formula for $D_n$

Using the alternating-series form (obtained from the inclusion-exclusion expansion of the above relation), the number of derangements of $n$ distinct objects is:

$$
D_n = n! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + (-1)^n \frac{1}{n!} \right)
$$

Notice that $1 = \frac{1}{0!}$ and $1 - \frac{1}{1!} = 0$, so the first two terms inside the parentheses always cancel out! For $n \ge 2$, the formula simplifies in practice to:

$$
D_n = n! \left( \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \dots + \frac{(-1)^n}{n!} \right)
$$

### Example 1: Three Letters in Three Addressed Envelopes (Easy)

**Problem:** In how many ways can $3$ letters be posted in $3$ addressed envelopes if:
1. All are at the right place
2. Exactly two of them are at the right place
3. Exactly one is at the right place
4. No letter is at the right place

**Idea / Strategy:** Analyze each case directly from the $3! = 6$ total permutations, and then use complementary counting to find the number of complete derangements $D_3$.

**Solution:**

1. **All $3$ at the right place:**
   Each letter goes into its own envelope. There is only **$1$ way**.

2. **Exactly $2$ at the right place:**
   If $2$ letters are in their correct envelopes, only $1$ letter and $1$ envelope remain, so the third letter is forced into its own envelope as well. Hence, it is impossible to have *only* $2$ letters in the right place: **$0$ ways**.

3. **Exactly $1$ at the right place:**
   Choose which $1$ letter goes into its correct envelope in ${}^3C_1 = 3$ ways. The remaining $2$ letters must swap envelopes (since neither can go into its own), which happens in $D_2 = 1$ way.
   Total ways $= {}^3C_1 \times 1 = 3 \times 1 =$ **$3$ ways**.

4. **No letter is at the right place ($K = D_3$):**
   Let $K$ be the number of ways no letter is at the right place. Subtracting the three cases above from the total $3! = 6$ arrangements:

$$
K = 3! - (1 + 0 + 3) = 6 - 4 = 2 \text{ ways}
$$

Using the derangement formula directly for $n = 3$ confirms the result:

$$
D_3 = 3! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} \right) = 6 \left( \frac{1}{2} - \frac{1}{6} \right) = 6 \left( \frac{3 - 1}{6} \right) = 2
$$

---

### Example 2: Computing Standard Derangement Values $D_2, D_3, D_4, D_5$ (Easy)

**Problem:** Verify the standard derangement values $D_2, D_3, D_4,$ and $D_5$ using the closed-form formula.

**Idea / Strategy:** Apply $D_n = n!\left(\frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \dots + \frac{(-1)^n}{n!}\right)$ for $n = 2, 3, 4, 5$ and simplify the fractions inside the brackets over the common denominator $n!$.

**Solution:**

For $n = 2$:

$$
D_2 = 2! \left( \frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} \right) = 2 \left( 1 - 1 + \frac{1}{2} \right) = 2 \times \frac{1}{2} = 1
$$

For $n = 3$:

$$
D_3 = 3! \left( \frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} \right) = 6 \left( \frac{1}{2} - \frac{1}{6} \right) = 6 \left( \frac{3 - 1}{6} \right) = 2
$$

For $n = 4$:

$$
D_4 = 4! \left( \frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} \right) = 24 \left( \frac{1}{2} - \frac{1}{6} + \frac{1}{24} \right) = 24 \left( \frac{12 - 4 + 1}{24} \right) = 9
$$

For $n = 5$:

$$
D_5 = 5! \left( \frac{1}{0!} - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} \right) = 120 \left( \frac{1}{2} - \frac{1}{6} + \frac{1}{24} - \frac{1}{120} \right) = 120 \left( \frac{60 - 20 + 5 - 1}{120} \right) = 44
$$

Memorizing $D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44$ saves valuable time in JEE exams!

---

### Example 3: Five Letters in Five Envelopes   All Wrong (Medium)

**Problem:** A person writes letters to five friends and addresses the corresponding envelopes. In how many ways can the letters be placed in the envelopes so that all letters are in the wrong envelopes?

**Idea / Strategy:** "All $5$ letters in the wrong envelopes" is a complete derangement of $n = 5$ distinct objects, so the answer is directly $D_5$.

**Solution:**

Using the derangement formula for $n = 5$:

$$
D_5 = 5! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} \right)
$$

Distributing $5!$ across each term:

$$
D_5 = \frac{5!}{2!} - \frac{5!}{3!} + \frac{5!}{4!} - \frac{5!}{5!} = 60 - 20 + 5 - 1 = 44
$$

Thus, there are **$44$ ways** for all $5$ letters to be placed in the wrong envelopes.

---

## 2. Partial Derangements: Keeping Some Objects in Place

What if we do not want *all* $n$ objects to be in the wrong places, but instead want **exactly $r$ objects** in wrong places and the remaining **$(n - r)$ objects** in their original places?

### Formula and Derivation

1. **Choose the fixed objects:** Select which $(n - r)$ objects out of $n$ will remain in their original places. This can be done in ${}^nC_{n-r}$ ways (which is equal to ${}^nC_r$).
2. **Derange the rest:** The remaining $r$ objects must all be placed in wrong positions among their $r$ slots. This can be done in $D_r$ ways.

By the multiplication principle, the number of such partial derangements is:

$$
\text{Number of ways} = {}^nC_{n-r} \, D_r
$$

where

$$
D_r = r! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + (-1)^r \frac{1}{r!} \right)
$$

**Edge Cases:**
- When $r = 0$ (all $n$ objects in their original places): ${}^nC_n D_0 = 1 \times 1 = 1$.
- When $r = 1$ (exactly $1$ object in a wrong place): ${}^nC_{n-1} D_1 = n \times 0 = 0$, because $1$ object cannot be misplaced if all other $n-1$ objects are in their own places.
- When $r = n$ (no object in its original place): ${}^nC_0 D_n = D_n$, recovering the complete derangement formula.

### Example 4: Five Letters in Five Envelopes   At Least Three Wrong (Medium)

**Problem:** A person writes letters to five friends and addresses the corresponding envelopes. In how many ways can the letters be placed in the envelopes so that **at least three** of them are in the wrong envelopes?

**Idea / Strategy:** "At least $3$ in the wrong envelopes" means $r \in \{3, 4, 5\}$ letters are in wrong envelopes (while $5 - r$ letters are in their correct envelopes). Sum the partial derangements ${}^5C_{5-r} D_r$ for $r = 3, 4, 5$.

**Solution:**

The required number of ways is:

$$
\text{Total ways} = {}^5C_2 D_3 + {}^5C_1 D_4 + {}^5C_0 D_5
$$

Compute each term step by step:
- **Case $r = 3$ (exactly $3$ wrong, $2$ right):**

$$
{}^5C_2 D_3 = 10 \times 3! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} \right) = 10 \times (3 - 1) = 10 \times 2 = 20
$$

- **Case $r = 4$ (exactly $4$ wrong, $1$ right):**

$$
{}^5C_1 D_4 = 5 \times 4! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} \right) = 5 \times (12 - 4 + 1) = 5 \times 9 = 45
$$

- **Case $r = 5$ (all $5$ wrong, $0$ right):**

$$
{}^5C_0 D_5 = 1 \times 5! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} \right) = 1 \times (60 - 20 + 5 - 1) = 44
$$

Adding all three mutually exclusive cases:

$$
\text{Total ways} = 20 + 45 + 44 = 109
$$

---

### Example 5: Seven Persons and Seven Chairs with Fixed Shifts (JEE Level)

**Problem:** Seven persons $P_1, P_2, \dots, P_7$ are initially seated at chairs $C_1, C_2, \dots, C_7$ respectively. They all left their chairs simultaneously for hand wash. Now, in how many ways can they again take seats such that **no one sits on his own seat**, and **$P_1$ sits on $C_2$** and **$P_2$ sits on $C_3$**?

**Idea / Strategy:** Fix $P_1$ on $C_2$ and $P_2$ on $C_3$. The remaining $5$ persons $\{P_3, P_4, P_5, P_6, P_7\}$ must sit on the remaining $5$ chairs $\{C_1, C_4, C_5, C_6, C_7\}$. Notice that $C_3$ (the original chair of $P_3$) is already occupied by $P_2$, so $P_3$ has **no** original chair left among the remaining $5$ chairs   instead, chair $C_1$ is vacant! Split into two cases based on whether $P_3$ sits on $C_1$ or not.

```mermaid
flowchart TD
    A["Fix P1 on C2 and P2 on C3<br/>Remaining: P3..P7 on C1, C4..C7"] --> B["Case 1: P3 sits on C1"]
    A --> C["Case 2: P3 does NOT sit on C1"]
    B --> D["P4..P7 cannot sit on C4..C7<br/>Number of ways = D4 = 9"]
    C --> E["P3 avoids C1; P4..P7 avoid C4..C7<br/>Number of ways = D5 = 44"]
```

**Solution:**

Since $P_1 \to C_2$ and $P_2 \to C_3$ are fixed, we need to seat $\{P_3, P_4, P_5, P_6, P_7\}$ on $\{C_1, C_4, C_5, C_6, C_7\}$ such that $P_4 \neq C_4$, $P_5 \neq C_5$, $P_6 \neq C_6$, and $P_7 \neq C_7$.

- **Case 1: $P_3$ sits on $C_1$.**
  Then the remaining $4$ persons $\{P_4, P_5, P_6, P_7\}$ must sit on $\{C_4, C_5, C_6, C_7\}$ with no one on his own chair. This is simply $D_4$:

$$
D_4 = 4! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} \right) = 12 - 4 + 1 = 9
$$

- **Case 2: $P_3$ does not sit on $C_1$.**
  Now each of the $5$ remaining persons has exactly one forbidden chair among the $5$ available chairs: $P_3$ cannot sit on $C_1$, and $P_4, P_5, P_6, P_7$ cannot sit on $C_4, C_5, C_6, C_7$ respectively. By symmetry, this is a complete derangement of $5$ objects, which is $D_5$:

$$
D_5 = 5! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!} \right) = 60 - 20 + 5 - 1 = 44
$$

Adding both cases gives the total number of valid seating arrangements:

$$
\text{Total ways} = 44 + 9 = 53
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Complete Derangement | $D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + \frac{(-1)^n}{n!}\right)$ | $n \ge 0$, integer; $D_0 = 1, D_1 = 0$ |
| Recursive Relation | $D_n = n! - \sum_{r=1}^{n} {}^nC_r D_{n-r}$ | $n \ge 1$, integer |
| Standard Values | $D_2 = 1,\; D_3 = 2,\; D_4 = 9,\; D_5 = 44$ | Exact counts for $n = 2, 3, 4, 5$ |
| Partial Derangement | ${}^nC_{n-r} \, D_r$ | $r$ objects in wrong places, $n-r$ in original places ($0 \le r \le n$) |

---

## Common Mistakes and JEE Traps

1. **Assuming $D_1 = 1$ or forgetting $D_0 = 1$:**
   - **Wrong:** Thinking $D_1 = 1$ because $1! = 1$, or setting $D_0 = 0$.
   - **Right:** For $n = 1$, the single object has only its own place, so it *cannot* be misplaced: $D_1 = 0$. For $n = 0$ (used in partial derangements when all $n$ objects are in their right places), $D_0 = 1$.

2. **Treating "at least $k$ in wrong places" as a single $D_k$:**
   - **Wrong:** Computing only $D_3$ when asked for "at least $3$ letters in wrong envelopes" out of $5$.
   - **Right:** You must sum the partial derangements ${}^5C_{5-r} D_r$ over all $r \ge 3$ (i.e., $r = 3, 4, 5$), giving $20 + 45 + 44 = 109$.

3. **Missing the "free" object in constrained derangements (like Example 5):**
   - **Wrong:** Assuming $5$ remaining persons on $5$ remaining chairs automatically gives $D_5 = 44$ when $P_1 \to C_2$ and $P_2 \to C_3$.
   - **Right:** Since $P_3$'s original chair $C_3$ is already taken, $P_3$ is *allowed* to sit on $C_1$. You must split on whether $P_3$ sits on $C_1$ ($D_4 = 9$) or not ($D_5 = 44$), yielding $53$.

---

## Quick Check (Try It Yourself)

### Question 1
Four distinct letters are placed into four addressed envelopes. In how many ways can **exactly one** letter be placed in its correct envelope?

<details>
<summary>Show Answer & Explanation</summary>

Choose which $1$ letter goes into its correct envelope in ${}^4C_1 = 4$ ways. The remaining $3$ letters must all go into wrong envelopes, which can be done in $D_3 = 2$ ways.

$$
\text{Total ways} = {}^4C_1 \times D_3 = 4 \times 2 = 8
$$

</details>

### Question 2
Using the recursive derangement relation $D_4 = 4! - {}^4C_1 D_3 - {}^4C_2 D_2 - {}^4C_3 D_1 - {}^4C_4 D_0$, verify that $D_4 = 9$.

<details>
<summary>Show Answer & Explanation</summary>

Substitute $D_3 = 2$, $D_2 = 1$, $D_1 = 0$, and $D_0 = 1$:

$$
D_4 = 24 - 4(2) - 6(1) - 4(0) - 1(1) = 24 - 8 - 6 - 0 - 1 = 9
$$

</details>

### Question 3
In the 7-person, 7-chair problem (Example 5), suppose instead that $P_1$ sits on $C_2$, $P_2$ sits on $C_1$, and **no one sits on his own seat**. How many such seating arrangements exist?

<details>
<summary>Show Answer & Explanation</summary>

Here $P_1$ and $P_2$ have swapped their own chairs ($C_1$ and $C_2$). The remaining $5$ persons $\{P_3, P_4, P_5, P_6, P_7\}$ must be seated on their own $5$ chairs $\{C_3, C_4, C_5, C_6, C_7\}$ such that no one sits on his own chair.

This is directly a complete derangement of $5$ objects:

$$
D_5 = 44
$$

</details>

