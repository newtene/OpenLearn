# Number Formation and Divisibility Rules

## Introduction

Number formation problems are a cornerstone of JEE Permutations and Combinations. Instead of listing out hundreds or thousands of numbers by hand, you use the **Fundamental Principle of Counting (FPC)** to count valid numbers directly by filling digit positions (units, tens, hundreds, and so on) one step at a time.

Think of forming a $k$-digit number like assigning digits to $k$ labeled boxes arranged from left to right. Every box has a pool of available digits, and certain boxes come with extra rules: the leftmost box cannot be $0$, an even number restricts the rightmost box, and divisibility by $25$ locks the last two boxes together.

Before starting, you should be comfortable with:
- The **Multiplication Principle**: if one event can occur in $m$ ways and a second independent event can occur in $n$ ways, both occur together in $m \times n$ ways.
- The **Addition Principle**: if two mutually exclusive events can occur in $m$ and $n$ ways respectively, either one or the other can occur in $m + n$ ways.
- Basic factorial notation ($n! = n \times (n-1) \times \dots \times 1$) and combinations ($\binom{n}{r}$ or ${}^nC_r$).

---

## Forming $k$-Digit Numbers (With and Without Repetition)

To form a $k$-digit number from a given set of $m$ distinct digits, we treat each digit position as a slot to fill:

![Tree diagram illustrating the multiplication principle for 3 times 2 equals 6 choices](assets/counting-principle.webp)
*Figure: The Multiplication Principle: combining 3 choices with 2 choices produces 6 ordered outcomes.*

1. **When $0$ is NOT in the given digit set** (all $m$ digits are non-zero):
   - **Repetition allowed:** Each of the $k$ places can be filled in $m$ ways, giving $m^k$ numbers.
   - **Repetition not allowed ($k \le m$):** The first place can be filled in $m$ ways, the second in $(m - 1)$ ways, the third in $(m - 2)$ ways, and so on, giving:

$$
{}^mP_k = m(m - 1)(m - 2) \cdots (m - k + 1)
$$

2. **When $0$ IS in the given digit set** (say $m$ total digits, including one $0$ and $m - 1$ non-zero digits):
   - A $k$-digit number **cannot start with $0$** (otherwise it collapses into a $(k-1)$-digit or smaller number).
   - **Leading-Zero Rule:** Always fill the **leftmost (highest-value) place first** using only the $(m - 1)$ non-zero digits.
   - **Repetition allowed:** The first place has $(m - 1)$ choices, and each of the remaining $(k - 1)$ places has $m$ choices (since $0$ is allowed everywhere else):

$$
\text{Total } k\text{-digit numbers} = (m - 1) \times m^{k - 1}
$$

   - **Repetition not allowed:** The first place has $(m - 1)$ choices. After placing one non-zero digit there, $0$ becomes available for the second place, so $(m - 1)$ digits remain for the second place, $(m - 2)$ for the third, and so on:

$$
\text{Total } k\text{-digit numbers} = (m - 1) \times (m - 1) \times (m - 2) \times \cdots \times (m - k + 1)
$$

### Example 1: Forming 3-Digit Numbers Without Repetition

How many 3-digit numbers can be formed using the digits $1, 2, 3, 4, 5$ without repetition?

**Idea / Strategy:** There is no $0$ in the digit set, so there is no leading-zero restriction. Fill the three places (hundreds, tens, units) sequentially using the Multiplication Principle, reducing the available count by $1$ after each step.

**Solution:**
- **Hundreds place:** Can be selected from $\{1, 2, 3, 4, 5\}$ in $5$ ways.
- **Tens place:** One digit is already used, so $4$ digits remain $\implies 4$ ways.
- **Units place:** Two digits are already used, so $3$ digits remain $\implies 3$ ways.

$$
\text{Total 3-digit numbers} = 5 \times 4 \times 3 = 60
$$

### Example 2: Forming 4-Digit Numbers When Zero Is Included

How many 4-digit numbers can be made using the digits $0, 1, 3, 4, 7, 9$:
1. If repetition of digits is allowed?
2. If repetition of digits is not allowed?

**Idea / Strategy:** There are $6$ given digits, including $0$. Because a 4-digit number cannot begin with $0$, fill the thousands place first with the $5$ non-zero digits $\{1, 3, 4, 7, 9\}$, then fill the remaining three places according to the repetition rule.

**Solution:**
Given digits: $0, 1, 3, 4, 7, 9$ ($6$ digits total, $5$ non-zero).

**Part 1: Repetition allowed**
- **Thousands place:** Cannot be $0$, so choose from $\{1, 3, 4, 7, 9\}$ in $5$ ways.
- **Hundreds place:** Any of the $6$ digits can be used $\implies 6$ ways.
- **Tens place:** Any of the $6$ digits can be used $\implies 6$ ways.
- **Units place:** Any of the $6$ digits can be used $\implies 6$ ways.

$$
\text{Total 4-digit numbers} = 5 \times 6 \times 6 \times 6 = 1080
$$

**Part 2: Repetition not allowed**
- **Thousands place:** Cannot be $0$, so $5$ ways.
- **Hundreds place:** One non-zero digit is used, and $0$ is now available $\implies 5$ ways.
- **Tens place:** Two digits are used $\implies 4$ ways.
- **Units place:** Three digits are used $\implies 3$ ways.

$$
\text{Total 4-digit numbers} = 5 \times 5 \times 4 \times 3 = 300
$$

---

## Even and Odd Number Formation

Whether an integer is **even** or **odd** depends solely on its **units (last) digit**:
- **Even number:** The units digit must be in $\{0, 2, 4, 6, 8\}$.
- **Odd number:** The units digit must be in $\{1, 3, 5, 7, 9\}$.

When forming numbers with parity and leading-digit constraints simultaneously:
- **Rule of Thumb:** Fill the **most constrained positions** (usually the **first place** and **last place**) first, then fill the unconstrained middle positions.
- **When repetition is allowed:** The choice for the units place does not affect the choices for the thousands place, so you can multiply the number of ways for the first place, middle places, and last place directly.
- **When repetition is NOT allowed and $0$ is available for the units place (even numbers):** Split into two mutually exclusive cases **Case I: units digit is $0$**, and **Case II: units digit is a non-zero even digit** because placing $0$ at the end removes the leading-zero restriction at the front!

### Example 3: Forming 4-Digit Even and Odd Numbers (Repetition Allowed)

Using the digits $0, 1, 3, 4, 7, 9$ with repetition allowed, how many 4-digit numbers can be formed that are:
1. Even?
2. Odd?

**Idea / Strategy:** Since repetition is allowed, the restriction at the thousands place ($0$ excluded) and the parity restriction at the units place are independent. Count the valid choices for each position and multiply.

**Solution:**
Given digits: $0, 1, 3, 4, 7, 9$ ($6$ digits total).

**Part 1: Even numbers (repetition allowed)**
- **Units place:** Must be even, so it can only be $0$ or $4$ $\implies 2$ ways.
- **Thousands place:** Cannot be $0$, so $\{1, 3, 4, 7, 9\}$ $\implies 5$ ways.
- **Hundreds place:** Any of the $6$ digits $\implies 6$ ways.
- **Tens place:** Any of the $6$ digits $\implies 6$ ways.

$$
\text{Total 4-digit even numbers} = 5 \times 6 \times 6 \times 2 = 360
$$

**Part 2: Odd numbers (repetition allowed)**
- **Units place:** Must be odd, so it can be $1, 3, 7,$ or $9$ $\implies 4$ ways.
- **Thousands place:** Cannot be $0$, so $\{1, 3, 4, 7, 9\}$ $\implies 5$ ways.
- **Hundreds place:** Any of the $6$ digits $\implies 6$ ways.
- **Tens place:** Any of the $6$ digits $\implies 6$ ways.

$$
\text{Total 4-digit odd numbers} = 5 \times 6 \times 6 \times 4 = 720
$$

*(Sanity check: $360 + 720 = 1080$, which matches the total 4-digit numbers with repetition allowed from Example 2.)*

### Example 4: Forming 6-Digit Odd Numbers Greater Than 6,00,000

How many 6-digit odd numbers greater than $6,00,000$ can be formed from the digits $5, 6, 7, 8, 9, 0$ if repetition of digits is allowed?

**Idea / Strategy:** A 6-digit number formed from these digits is greater than $6,00,000$ if and only if its first digit is $6, 7, 8,$ or $9$ (note that $6,00,000$ itself is even, so any odd number starting with $6$ is strictly greater than $6,00,000$). Fix the first and last places first, then fill the four middle places.

**Solution:**
- **First place (hundred-thousands):** Can be filled using $6, 7, 8,$ or $9$ $\implies 4$ ways.
- **Last place (units):** Must be odd, so it can be filled using $5, 7,$ or $9$ $\implies 3$ ways.
- **First and last places together:** $4 \times 3$ ways.
- **2nd, 3rd, 4th, and 5th places:** Repetition is allowed and $0$ is permitted in all middle positions, so each of the $4$ middle places can be filled in $6$ ways.

$$
\text{Total 6-digit odd numbers} = 4 \times 6 \times 6 \times 6 \times 6 \times 3 = 15552
$$

---

## Divisibility Conditions Chart and Counting Divisible Numbers

When a problem asks for numbers divisible by a specific integer, translate the arithmetic condition into a digit-level constraint using the **Divisibility Conditions Chart** below:

| Divisible by | Condition |
| :--- | :--- |
| **$2$** | Last digit is even ($0, 2, 4, 6, 8$). |
| **$3$** | Sum of all digits is divisible by $3$. |
| **$4$** | Number formed by the last two digits is divisible by $4$. |
| **$5$** | Last digit is either $0$ or $5$. |
| **$6$** | Divisible by both $2$ and $3$. |
| **$8$** | Number formed by the last three digits is divisible by $8$. |
| **$9$** | Sum of all digits is divisible by $9$. |
| **$10$** | Divisible by both $2$ and $5$ (last digit is $0$). |
| **$11$** | Difference between the sum of digits at odd places and the sum of digits at even places is divisible by $11$. |
| **$25$** | Number formed by the last two digits is divisible by $25$ (i.e., $00, 25, 50, 75$). |

**Strategy for Divisibility Counting:**
- For **$2, 4, 5, 8, 10, 25$**: Fix the ending digit(s) first, then count the remaining leading and middle digits (watching out for $0$ at the leftmost place!).
- For **$3$ or $9$**: First select subsets of digits whose sum is a multiple of $3$ or $9$, then permute each valid subset (excluding arrangements with leading $0$).

### Example 5: Counting 5-Digit Numbers Divisible by 25

Find the number of 5-digit numbers divisible by $25$ that can be formed using only the digits $1, 2, 3, 4, 5, 0$ taken five at a time (without repetition).

**Idea / Strategy:** A number is divisible by $25$ if its last two digits are divisible by $25$. From the available set $\{0, 1, 2, 3, 4, 5\}$ without repetition, the only valid 2-digit endings are $25$ and $50$. Split into these two disjoint cases because $0$ is used at the end in one case and remains available (and restricted from the first place) in the other.

**Solution:**
Given digits: $0, 1, 2, 3, 4, 5$. "Taken five at a time" means $5$ distinct digits are used (no repetition).

**Case I: The number ends in $25$**
- The last two places are fixed as $2$ and $5$.
- Remaining digits for the first three places: $\{0, 1, 3, 4\}$ ($4$ digits).
- **1st place (ten-thousands):** Cannot be $0$, so choose from $\{1, 3, 4\}$ $\implies 3$ ways.
- **2nd place (thousands):** $3$ digits remain (including $0$) $\implies 3$ ways.
- **3rd place (hundreds):** $2$ digits remain $\implies 2$ ways.

$$
\text{Numbers ending in } 25 = 3 \times 3 \times 2 = 18
$$

**Case II: The number ends in $50$**
- The last two places are fixed as $5$ and $0$.
- Remaining digits for the first three places: $\{1, 2, 3, 4\}$ ($4$ non-zero digits).
- **1st place:** $4$ ways.
- **2nd place:** $3$ ways.
- **3rd place:** $2$ ways.

$$
\text{Numbers ending in } 50 = 4 \times 3 \times 2 = 24
$$

**Total valid 5-digit numbers:**

$$
\text{Total} = 18 + 24 = 42
$$

---

## Inclusion-Exclusion Principle for Digit Presence

Sometimes a problem asks for $n$-digit numbers that contain **every** digit from a given set at least once. Counting this directly is messy because digits can appear once, twice, or more in many positions. Instead, use the **Principle of Inclusion-Exclusion** to subtract the complement (numbers that miss at least one required digit).

For two sets $A$ and $B$:

$$
n(A \cup B) = n(A) + n(B) - n(A \cap B)
$$

For three sets $A$, $B$, and $C$:

$$
n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(A \cap C) + n(A \cap B \cap C)
$$

To count $n$-digit numbers formed from $3$ digits (say $1, 2, 3$) that contain **all three digits at least once**:
1. Count all $n$-digit numbers using $\{1, 2, 3\}$: $3^n$.
2. Subtract numbers formed using **only 2** of the digits, and subtract numbers formed using **only 1** of the digits.
   - Or equivalently, let $A, B, C$ be the sets of $n$-digit numbers missing $1$, missing $2$, and missing $3$, respectively. Then $n(A) = n(B) = n(C) = 2^n$, $n(A \cap B) = n(B \cap C) = n(A \cap C) = 1^n = 1$, and $n(A \cap B \cap C) = 0$.

### Example 6: Counting $n$-Digit Integers Containing All Three Digits 1, 2, and 3 At Least Once

$n$-digit positive integers are formed such that each digit is $1, 2,$ or $3$. How many of these contain all three of the digits $1, 2,$ and $3$ at least once?

**Idea / Strategy:** Count the total $n$-digit numbers using $\{1, 2, 3\}$, then subtract the numbers that use strictly fewer than $3$ distinct digits (either exactly $2$ digits or only $1$ digit), being careful not to double-count the single-digit-only numbers.

**Solution:**
- **Total $n$-digit numbers using $1, 2,$ or $3$:** Each of the $n$ places has $3$ choices, so:

$$
\text{Total} = 3^n
$$

- **Total $n$-digit numbers using only $1$ digit** (all $1$s, all $2$s, or all $3$s):

$$
\text{Using 1 digit} = 3
$$

- **Total $n$-digit numbers using *exactly* $2$ digits out of $\{1, 2, 3\}$:**
  - Choose which $2$ digits to use in $\binom{3}{2} = 3$ ways.
  - Each of these $3$ pairs gives $2^n$ numbers, which totals $3 \times 2^n$.
  - However, each single-digit number (e.g., $11\dots1$) is counted in **two** pairs ($\{1, 2\}$ and $\{1, 3\}$), so the $3$ single-digit numbers are counted $3 \times 2 = 6$ times inside $3 \times 2^n$.
  - Subtracting those $6$ occurrences gives the numbers using **exactly two** digits:

$$
\text{Using exactly 2 digits} = \binom{3}{2} \times 2^n - 6 = 3 \times 2^n - 6
$$

- **Subtract both invalid categories from the total:**

$$
\text{Required count} = 3^n - (3 \times 2^n - 6) - 3 = 3^n - 3 \cdot 2^n + 3
$$

*(Check for $n = 3$: $3^3 - 3 \cdot 2^3 + 3 = 27 - 24 + 3 = 6 = 3!$, which is the exact number of 3-digit permutations of $1, 2, 3$.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| $k$-digit numbers (no $0$, repetition allowed) | $m^k$ | $m$ non-zero digits |
| $k$-digit numbers (no $0$, no repetition) | ${}^mP_k = \frac{m!}{(m-k)!}$ | $m$ non-zero digits, $k \le m$ |
| $k$-digit numbers ($0$ included, repetition allowed) | $(m - 1) \times m^{k - 1}$ | $m$ digits including $0$ |
| $k$-digit numbers ($0$ included, no repetition) | $(m - 1) \times {}^{m-1}P_{k-1}$ | $m$ digits including $0$, $k \le m$ |
| Inclusion-Exclusion (2 sets) | $n(A \cup B) = n(A) + n(B) - n(A \cap B)$ | Finite sets $A, B$ |
| Inclusion-Exclusion (3 sets) | $n(A \cup B \cup C) = \sum n(A) - \sum n(A \cap B) + n(A \cap B \cap C)$ | Finite sets $A, B, C$ |
| $n$-digit numbers from $\{1, 2, 3\}$ with all $3$ present | $3^n - 3 \cdot 2^n + 3$ | $n \ge 1$ |

---

## Common Mistakes and JEE Traps

1. **Allowing $0$ in the leading position:**
   - **Wrong:** Counting 4-digit numbers from $\{0, 1, 3, 4, 7, 9\}$ without repetition as $6 \times 5 \times 4 \times 3 = 360$.
   - **Right:** Exclude $0$ from the thousands place first, then re-include $0$ for the hundreds place: $5 \times 5 \times 4 \times 3 = 300$.

2. **Forgetting to split cases when $0$ is in the units place (without repetition):**
   - **Wrong:** Counting 5-digit numbers divisible by $25$ from $\{0, 1, 2, 3, 4, 5\}$ in a single multiplication, assuming the first place always has $3$ or $4$ choices.
   - **Right:** Split into Case I (ends in $25$, where $0$ is still unused so the first place has $3$ choices) and Case II (ends in $50$, where $0$ is already used so the first place has $4$ choices).

3. **Double-counting single-digit numbers in Inclusion-Exclusion:**
   - **Wrong:** Writing $3^n - 3 \cdot 2^n$ for $n$-digit numbers from $\{1, 2, 3\}$ containing all three digits.
   - **Right:** $3 \cdot 2^n$ subtracts the all-$1$s, all-$2$s, and all-$3$s numbers twice each, so you must add $3$ back: $3^n - 3 \cdot 2^n + 3$.

---

## Quick Check (Try It Yourself)

1. How many 4-digit numbers can be formed using the digits $0, 2, 4, 6, 8$ if repetition is **not** allowed?

<details>
<summary>Show Answer & Explanation</summary>

There are $5$ digits total, including $0$ and $4$ non-zero digits $\{2, 4, 6, 8\}$.
- **Thousands place:** Cannot be $0$, so $4$ ways.
- **Hundreds place:** One non-zero digit is used and $0$ is available $\implies 4$ ways.
- **Tens place:** $3$ ways.
- **Units place:** $2$ ways.

$$
\text{Total} = 4 \times 4 \times 3 \times 2 = 96
$$

</details>

2. How many 3-digit even numbers can be formed from the digits $1, 2, 3, 4, 5$ if repetition is **not** allowed?

<details>
<summary>Show Answer & Explanation</summary>

There is no $0$ in the digit set $\{1, 2, 3, 4, 5\}$.
- **Units place:** Must be even ($2$ or $4$) $\implies 2$ ways.
- **Hundreds place:** $4$ remaining digits $\implies 4$ ways.
- **Tens place:** $3$ remaining digits $\implies 3$ ways.

$$
\text{Total} = 2 \times 4 \times 3 = 24
$$

</details>

3. Using the digits $1, 2, 3$, how many $4$-digit positive integers contain all three digits $1, 2,$ and $3$ at least once?

<details>
<summary>Show Answer & Explanation</summary>

Substitute $n = 4$ into $3^n - 3 \cdot 2^n + 3$:

$$
3^4 - 3 \cdot 2^4 + 3 = 81 - 3(16) + 3 = 81 - 48 + 3 = 36
$$

</details>

