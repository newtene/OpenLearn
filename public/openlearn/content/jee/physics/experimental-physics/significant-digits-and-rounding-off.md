# Significant Digits and Rounding Off

## Introduction

When you measure the length of a wire or the voltage across a resistor in a physics lab, your instrument never gives an infinitely exact number. Every scale whether a ruler, a Vernier calliper, or a digital meter has a limit to how finely it can read. **Significant digits** (also called **significant figures**) tell anyone reading your result exactly how reliable your measurement is and where the uncertainty begins.

Think of reading an analog wall clock that only has hour and minute marks, with no second hand. You can read the hour and the minute with complete certainty, and you might estimate that the minute hand is halfway between two marks. You would not claim the time down to the millisecond those extra digits would be pure guesswork. Reporting **significant digits** prevents that kind of false precision, and **rounding off** ensures that after multiplying, dividing, adding, or subtracting measurements, your final answer never pretends to be more accurate than the original data.

**Prerequisites:** Basic arithmetic (decimals and powers of $10$) and familiarity with reading simple laboratory scales.

---

## What Are Significant Digits?

In any physical measurement, some digits are read directly from the instrument's graduations, while the very last digit is estimated by the observer.

![Ruler measurement showing reliably known digits and an estimated uncertain digit](assets/estimating-digits-measurement.webp)
*Figure: Reading a measurement scale illustrates how significant digits combine reliably known markings with the first estimated digit.*

The reported result of a measurement is a number that includes all digits that are known reliably **plus the first digit that is uncertain**. Together, these reliable digits plus the first uncertain digit are called **significant digits** (or **significant figures**).

Before we can apply rules to calculations, we first need a consistent way to count how many significant digits a given number has.

---

## Counting Significant Digits

The rules for counting significant digits depend on whether the number has an **indicated decimal** (a visible decimal point) or **no indicated decimal**.

### Numbers with Indicated Decimals

When a number has an indicated decimal point, its position tells us how finely the measurement was estimated. Three simple rules determine which digits count:

1. **Nonzero digits ($1$–$9$)** are always counted as significant.
2. **Zeros with any nonzero digit anywhere to their left** are considered significant zeros.
3. **All other zeros** (those with no nonzero digits to their left) are **not** significant digits.

Let us see how these rules work on concrete numbers:

- **$0.0040000$**: The digit $4$ is significant (Rule 1). The first three zeros have no nonzero digits to their left, so they are not significant (Rule 3). The last four zeros all have the nonzero digit $4$ to their left, so they are significant (Rule 2). In total, $0.0040000$ has **$5$ significant digits**.
- **$120.00420$**: The nonzero digits $1, 2, 4,$ and $2$ are significant (Rule 1). Every zero in this number has nonzero digits somewhere to its left, so all four zeros are significant (Rule 2). In total, $120.00420$ has **$8$ significant digits**.
- **$100$**: If a question gives a number like $100$ without an indicated decimal point, by convention it is treated as having only **$1$ significant digit**.

```mermaid
flowchart TD
    A["Inspect each digit in a number with an indicated decimal"] --> B{"Is the digit nonzero (1-9)?"}
    B -- Yes --> C["Significant (Rule 1)"]
    B -- No (digit is 0) --> D{"Is there any nonzero digit anywhere to its left?"}
    D -- Yes --> E["Significant (Rule 2)"]
    D -- No --> F["Not significant (Rule 3)"]
```

### Numbers Without Indicated Decimals and Exponential Notation

What happens when a large number has no decimal point, such as $1,000,000$? Because no decimal is indicated, there is an **ambiguity** about which position was actually estimated.

![Diagram showing a large number expressed in exponential (scientific) notation](assets/scientific-notation-big-svg.webp)
*Figure: Exponential notation separates the significant digits from the power of ten, removing ambiguity in large numbers.*

The only way to remove this ambiguity is to write the number in **exponential notation** (scientific notation):

- Written as $1.00 \times 10^6$, the number has **$3$ significant digits**.
- Written as $1.0000 \times 10^6$, the same number has **$5$ significant digits**.

Once a number is expressed in exponential notation, **all digits appearing before the power of ten are considered significant**. For example, $2.0040 \times 10^4$ has **$5$ significant digits**.

This leads to a crucial property of physical measurements: **unit conversion invariance**. Changing the unit of a measurement only shifts the decimal point or changes the power of ten; it never creates or destroys precision, so the number of significant digits stays the same:

$$
0.000010\text{ km} = 1.0\text{ cm} = 0.010\text{ m} = 1.0 \times 10^{-2}\text{ m} = 1.0 \times 10^{-5}\text{ km}
$$

Every form above represents the exact same measurement with **$2$ significant digits**.

---

## Significant Digits in Calculations

When we combine measured values in physics formulas, the uncertainty of the least reliable measurement carries into the final result. However, the rule for **multiplication and division** is completely different from the rule for **addition and subtraction**.

### Multiplication and Division Rule

When multiplying or dividing numbers, the relative uncertainty of the result is governed by the factor with the fewest significant digits.

**Rule:** The product or quotient is reported with **as many significant digits as the number in the operation that has the least number of significant digits**.

Sometimes, obeying this rule requires writing the final answer in exponential notation so that trailing zeros do not create ambiguity.

### Addition and Subtraction Rule

When adding or subtracting numbers, we care about **decimal precision** that is, the number of indicated positions to the **right** of the decimal point. The more positions to the right of the decimal, the more precise the number.

**Rule:** A sum or difference can have **no more indicated positions to the right of the decimal** than the number involved in the operation with the **least** indicated positions to the right of its decimal.

Notice that for addition and subtraction, we do **not** count the total number of significant digits in each term we only align the decimal places and limit the answer to the fewest decimal places.

---

## Rules for Rounding Off Digits

Whenever a calculation produces extra digits beyond what the significant-figure or decimal-place rules allow, we must **round off** the result using these five conventional steps:

1. Determine, according to the appropriate rule, what the **last reported digit** should be.
2. Look at the **digit immediately to the right** of the last reported digit.
3. If that digit is **less than $5$**, drop it and all digits to its right.
4. If that digit is **greater than $5$**, drop it and all digits to its right, and **increase the last reported digit by $1$**.
5. If that digit is an **exact $5$** (a $5$ followed by either no other digits or all zeros), drop it and all digits to its right, and look at the last reported digit:
   - If the last reported digit is **odd**, round it **up to the next even digit**.
   - If the last reported digit is **even**, **leave it as is**.

---

## Progressive Worked Examples

### Example 1: Counting Significant Digits

Determine the number of significant digits in: (a) $0.0040000$, (b) $120.00420$, and (c) $100$.

**Idea / Strategy:** Check whether a decimal point is indicated, then count nonzero digits and check whether any zeros have a nonzero digit somewhere to their left.

- **(a) $0.0040000$:**
  - The digit $4$ is nonzero, so it is significant.
  - The first three zeros have no nonzero digits to their left, so they are **not** significant.
  - The last four zeros all have $4$ to their left, so they **are** significant.
  - **Result:** $5$ significant digits.

- **(b) $120.00420$:**
  - The digits $1, 2, 4,$ and $2$ are nonzero, so all four are significant.
  - All four zeros have nonzero digits to their left, so all four are significant.
  - **Result:** $8$ significant digits.

- **(c) $100$:**
  - There is no indicated decimal point.
  - **Result:** $1$ significant digit by convention.

### Example 2: Resolving Ambiguity with Exponential Notation

Write $1,000,000$ with $3$ significant digits and with $5$ significant digits, and determine the number of significant digits in $2.0040 \times 10^4$.

**Idea / Strategy:** Use exponential notation so that every digit written before the power of ten is significant.

- With $3$ significant digits: $1.00 \times 10^6$.
- With $5$ significant digits: $1.0000 \times 10^6$.
- For $2.0040 \times 10^4$: All digits before $\times 10^4$ ($2, 0, 0, 4, 0$) are significant, giving **$5$ significant digits**.

### Example 3: Multiplication and Division

Compute the following and report each answer with the proper number of significant digits:
(a) $0.000170 \times 100.40$
(b) $\frac{2.000 \times 10^4}{6.0 \times 10^{-3}}$
(c) $3.0 \times 800.0$

**Idea / Strategy:** Count the significant digits in each factor, identify the smallest count, perform the arithmetic, and round (using exponential notation if needed).

- **(a) $0.000170 \times 100.40$:**
  - $0.000170$ has $3$ significant digits; $100.40$ has $5$ significant digits.
  - The raw product is $0.017068$.
  - Since the least count is $3$ significant digits, we round after the third significant digit ($0.0170|68$). Because $6 > 5$, we round up to **$0.0171$**.

- **(b) $\frac{2.000 \times 10^4}{6.0 \times 10^{-3}}$:**
  - $2.000 \times 10^4$ has $4$ significant digits; $6.0 \times 10^{-3}$ has $2$ significant digits.
  - Dividing gives $0.3333\ldots \times 10^7$.
  - Limiting to $2$ significant digits gives **$0.33 \times 10^7$**.

- **(c) $3.0 \times 800.0$:**
  - $3.0$ has $2$ significant digits; $800.0$ has $4$ significant digits.
  - The raw product is $2400$.
  - Writing $2400$ leaves the zeros ambiguous, so we express it in exponential notation with $2$ significant digits: **$2.4 \times 10^3$**.

### Example 4: Addition and Subtraction

Compute the following and report each answer to the correct precision:
(a) $160.45 + 6.732$
(b) $45.621 + 4.3 - 6.41$

**Idea / Strategy:** Count the number of digits to the right of the decimal point in each term, and round the final result to match the term with the fewest decimal places.

- **(a) $160.45 + 6.732$:**
  - $160.45$ has $2$ decimal places; $6.732$ has $3$ decimal places.
  - The raw sum is $167.182$.
  - Limiting to $2$ decimal places (since $160.45$ is least precise) gives **$167.18$**.

- **(b) $45.621 + 4.3 - 6.41$:**
  - $45.621$ has $3$ decimal places, $4.3$ has $1$ decimal place, and $6.41$ has $2$ decimal places.
  - The raw result is $43.511$.
  - Limiting to $1$ decimal place (since $4.3$ has only $1$ position to the right of the decimal) gives **$43.5$**.

### Example 5: Rounding Off to Specific Significant Digits

Round off the following numbers to $3$ significant digits: (a) $18.3682$ and (b) $4.565$.

**Idea / Strategy:** Locate the $3\text{rd}$ significant digit, inspect the digit immediately to its right, and apply the rounding rules (paying special attention to an exact $5$).

- **(a) $18.3682$:**
  - The last reported ($3\text{rd}$) digit is $3$.
  - The digit to its right is $6$, which is greater than $5$.
  - Increase $3$ by $1$ and drop the remaining digits: **$18.4$**.

- **(b) $4.565$:**
  - The last reported ($3\text{rd}$) digit is $6$.
  - The digit to its right is $5$, followed by nothing.
  - Since $6$ is even, leave it as is and drop the $5$: **$4.56$**.

---

## Quick Formula Summary

| Rule / Concept | Formula / Criterion | Meaning / Convention |
| :--- | :--- | :--- |
| Significant digits | $\text{Reliable digits} + \text{first uncertain digit}$ | Total significant figures in a measurement |
| Indicated decimal counting | Nonzero ($1$–$9$) and zeros with nonzero to left | Leading zeros without nonzero to their left do not count |
| Exponential notation | $a \times 10^n$ | All digits in $a$ before $10^n$ are significant |
| Multiplication and division | $\text{Sig figs in result} = \min(\text{sig figs of factors})$ | Answer matches factor with fewest significant digits |
| Addition and subtraction | $\text{Decimal places} = \min(\text{decimal places of terms})$ | Answer matches term with fewest digits right of decimal |
| Exact $5$ rounding | Round to even | Odd last digit rounds up; even last digit stays unchanged |

---

## Common Mistakes and JEE Traps

1. **Treating leading zeros as significant:**
   - *Wrong:* Counting $0.0040000$ as having $8$ significant digits because of all the zeros.
   - *Right:* The first three zeros have no nonzero digit to their left, so only $40000$ counts, giving $5$ significant digits.

2. **Applying the multiplication rule to addition/subtraction:**
   - *Wrong:* Reporting $45.621 + 4.3 - 6.41$ as $44$ ($2$ significant digits because $4.3$ has $2$ significant digits).
   - *Right:* Addition and subtraction depend on decimal places, not total significant digits. Because $4.3$ has $1$ decimal place, the answer is $43.5$.

3. **Writing $2400$ instead of $2.4 \times 10^3$:**
   - *Wrong:* Reporting $3.0 \times 800.0 = 2400$.
   - *Right:* $3.0$ has $2$ significant digits, so the answer must be written in exponential notation as $2.4 \times 10^3$ to avoid ambiguity.

4. **Always rounding $5$ up:**
   - *Wrong:* Rounding $4.565$ to $3$ significant digits as $4.57$.
   - *Right:* When $5$ is followed by nothing or all zeros, an even preceding digit ($6$) stays unchanged, giving $4.56$.

---

## Quick Check (Try It Yourself)

**Question 1:** How many significant digits are present in (a) $0.0040000$ and (b) $2.0040 \times 10^4$?

<details>
<summary>Show Answer & Explanation</summary>

Both numbers have **$5$ significant digits**.

- In $0.0040000$, the three leading zeros have no nonzero digit to their left and are not significant; the $4$ and the four trailing zeros to its right are significant.
- In $2.0040 \times 10^4$, all digits appearing before the power of ten ($2, 0, 0, 4, 0$) are significant.

</details>

**Question 2:** Evaluate $160.45 + 6.732$ and $3.0 \times 800.0$, reporting each result with the proper significant digits.

<details>
<summary>Show Answer & Explanation</summary>

- **$160.45 + 6.732 = 167.18$:** For addition, we match the least number of positions to the right of the decimal ($2$ places in $160.45$), so $167.182$ rounds to $167.18$.
- **$3.0 \times 800.0 = 2.4 \times 10^3$:** For multiplication, we match the factor with the fewest significant digits ($2$ in $3.0$), so $2400$ is written in exponential notation as $2.4 \times 10^3$.

</details>

**Question 3:** Round off $4.565$ and $18.3682$ to $3$ significant digits.

<details>
<summary>Show Answer & Explanation</summary>

- **$4.565 \rightarrow 4.56$:** The $3\text{rd}$ digit is $6$ (even), followed by an exact $5$ with no digits after it, so $6$ remains unchanged.
- **$18.3682 \rightarrow 18.4$:** The $3\text{rd}$ digit is $3$, followed by $6 > 5$, so $3$ rounds up to $4$.

</details>

