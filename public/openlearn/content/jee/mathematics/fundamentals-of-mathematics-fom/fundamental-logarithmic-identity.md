# Fundamental Logarithmic Identity and Basic Deductions

## Introduction

In algebra and calculus, logarithms and exponentials are inverse operations much like zipping up a jacket and unzipping it, or squaring a positive number and taking its square root. Whenever an exponential function and a logarithmic function with the **same valid base** meet, they undo each other cleanly. This cancellation is captured by the **Fundamental Logarithmic Identity**, one of the most frequently tested tools in JEE Main and JEE Advanced.

Along with this identity, three immediate deductions evaluating the logarithm of $1$, the logarithm of a number to the same base, and the logarithm of a number to its reciprocal base allow you to simplify intimidating nested expressions in seconds.

**Prerequisites:** Before starting, make sure you are comfortable with the basic definition of a logarithm:

$$
\log_a N = x \iff a^x = N
$$

where the base satisfies $a > 0$ and $a \neq 1$, and the argument satisfies $N > 0$.

---

## Section 2: The Fundamental Logarithmic Identity

![Graph showing the logarithmic function as the inverse of the exponential function reflected across the 45-degree line](assets/log-exp-inverse.webp)
*Figure: The logarithmic function and exponential function with the same base are inverses of each other, reflected across the 45-degree mirror line, illustrating why applying one to the other recovers the original input.*

### Intuition and Formula

If $\log_a N$ represents "the power to which $a$ must be raised to get $N$," then raising $a$ to that exact power must give $N$ back.

$$
a^{\log_a N} = N \quad \text{for } a > 0, \; a \neq 1, \; \text{and } N > 0
$$

### Step-by-Step Proof

Let:

$$
\log_a N = x
$$

where $a > 0$, $a \neq 1$, and $N > 0$.

By the definition of a logarithm, this logarithmic equation is equivalent to the exponential equation:

$$
a^x = N
$$

Now substitute $x = \log_a N$ back into the exponential equation:

$$
a^{\log_a N} = N
$$

This completes the proof.

### Domain Verification Flow

Before applying $a^{\log_a N} = N$, always verify that both the base $a$ and the argument $N$ lie in the valid domain:

```mermaid
flowchart TD
    A["Expression: a^(log_a N)"] --> B{"Is base a > 0 and a != 1?"}
    B -- No --> C["Undefined in real numbers"]
    B -- Yes --> D{"Is argument N > 0?"}
    D -- No --> C
    D -- Yes --> E["Valid! Result equals N"]
```

### Example 1: Direct Evaluation Using the Fundamental Identity (Easy)

Evaluate:

$$
5^{\log_5 7} + 2^{\log_2 9} - 10^{\log_{10} 4}
$$

**Idea / Strategy:** Check that each base is positive and not equal to $1$, and each argument is positive. Then apply $a^{\log_a N} = N$ directly to each term.

**Step 1: Verify the domain for each term.**
- In $5^{\log_5 7}$: base $a = 5 > 0, 5 \neq 1$, and argument $N = 7 > 0$. Valid.
- In $2^{\log_2 9}$: base $a = 2 > 0, 2 \neq 1$, and argument $N = 9 > 0$. Valid.
- In $10^{\log_{10} 4}$: base $a = 10 > 0, 10 \neq 1$, and argument $N = 4 > 0$. Valid.

**Step 2: Apply $a^{\log_a N} = N$.**

$$
5^{\log_5 7} = 7, \quad 2^{\log_2 9} = 9, \quad 10^{\log_{10} 4} = 4
$$

**Step 3: Combine the values.**

$$
7 + 9 - 4 = 12
$$

### Example 2: Rewriting the Base as a Power Before Applying the Identity (Medium)

Evaluate:

$$
4^{\log_2 5} + 9^{\log_3 2}
$$

**Idea / Strategy:** The outer base ($4$ or $9$) does not immediately match the logarithm's base ($2$ or $3$). Rewrite the outer base as a power of the logarithm's base, then move the coefficient into the argument's exponent using $k \log_a M = \log_a (M^k)$ so that $a^{\log_a N} = N$ applies cleanly.

**Step 1: Simplify the first term $4^{\log_2 5}$.**

Write $4 = 2^2$:

$$
4^{\log_2 5} = (2^2)^{\log_2 5} = 2^{2 \log_2 5}
$$

Move the factor $2$ into the argument's exponent:

$$
2^{2 \log_2 5} = 2^{\log_2 (5^2)} = 2^{\log_2 25}
$$

Applying the Fundamental Logarithmic Identity ($a = 2 > 0, 2 \neq 1, N = 25 > 0$):

$$
2^{\log_2 25} = 25
$$

**Step 2: Simplify the second term $9^{\log_3 2}$.**

Write $9 = 3^2$:

$$
9^{\log_3 2} = (3^2)^{\log_3 2} = 3^{2 \log_3 2} = 3^{\log_3 (2^2)} = 3^{\log_3 4}
$$

Applying the Fundamental Logarithmic Identity ($a = 3 > 0, 3 \neq 1, N = 4 > 0$):

$$
3^{\log_3 4} = 4
$$

**Step 3: Add the results.**

$$
25 + 4 = 29
$$

### Example 3: Multi-Term Exponential-Logarithmic Sum (JEE Level)

Evaluate:

$$
81^{1/\log_5 3} + 27^{\log_9 36} + 3^{4/\log_7 9}
$$

**Idea / Strategy:** Use the reciprocal base-change property $\frac{1}{\log_b a} = \log_a b$ and the base-power property $\log_{a^k} M = \frac{1}{k} \log_a M$ to convert every term into the form $3^{\log_3 N}$, then apply $3^{\log_3 N} = N$.

**Step 1: Simplify the first term $81^{1/\log_5 3}$.**

Using $\frac{1}{\log_5 3} = \log_3 5$ and writing $81 = 3^4$:

$$
81^{1/\log_5 3} = 81^{\log_3 5} = (3^4)^{\log_3 5} = 3^{4 \log_3 5} = 3^{\log_3 (5^4)} = 5^4 = 625
$$

**Step 2: Simplify the second term $27^{\log_9 36}$.**

Write $27 = 3^3$ and $9 = 3^2$. Using $\log_{3^2} 36 = \frac{1}{2} \log_3 36$:

$$
27^{\log_9 36} = (3^3)^{\log_{3^2} 36} = 3^{3 \cdot \frac{1}{2} \log_3 36} = 3^{\log_3 (36^{3/2})}
$$

Since $36^{3/2} = (6^2)^{3/2} = 6^3 = 216$:

$$
3^{\log_3 (36^{3/2})} = 216
$$

**Step 3: Simplify the third term $3^{4/\log_7 9}$.**

Using $\frac{1}{\log_7 9} = \log_9 7 = \log_{3^2} 7 = \frac{1}{2} \log_3 7$:

$$
3^{4/\log_7 9} = 3^{4 \log_9 7} = 3^{4 \cdot \frac{1}{2} \log_3 7} = 3^{2 \log_3 7} = 3^{\log_3 (7^2)} = 7^2 = 49
$$

**Step 4: Sum all three terms.**

$$
625 + 216 + 49 = 890
$$

---

## Three Important Deductions from the Definition

From the basic definition $\log_a N = x \iff a^x = N$ (with $a > 0, a \neq 1, N > 0$), we obtain three essential deductions.

### Deduction 1: Logarithm of Unity to Any Valid Base

**Intuition:** Asking "what power of $a$ gives $1$?" always has the same answer $0$ regardless of which valid base $a$ you choose, because any positive number raised to the $0$th power is $1$.

![Graphs of logarithmic functions with bases 2, e, 10, and 0.5 all intersecting the x-axis at (1, 0)](assets/log-functions-unity.webp)
*Figure: Logarithmic curves for multiple valid bases (both greater than 1 and between 0 and 1) all pass through the point (1, 0), showing that the logarithm of unity is 0 for every valid base.*

$$
\log_a 1 = 0 \quad \text{for } a > 0, \; a \neq 1
$$

**Step-by-Step Proof:**

For any valid base $a > 0$ with $a \neq 1$, we know from the laws of exponents that:

$$
a^0 = 1
$$

Converting this exponential statement into logarithmic form using $a^x = N \iff \log_a N = x$ (with $x = 0$ and $N = 1$):

$$
\log_a 1 = 0
$$

### Example 4: Solving a Linear Logarithmic Equation (Easy)

Solve for $x$:

$$
\log_3 (2x - 5) = 0
$$

**Idea / Strategy:** By Deduction 1, a logarithm equals $0$ if and only if its argument equals $1$ (provided the base is valid). Set the argument equal to $1$ and verify the domain.

**Step 1: Apply $\log_a 1 = 0$.**

Since the base is $3$ ($3 > 0$ and $3 \neq 1$), $\log_3(2x - 5) = 0$ requires:

$$
2x - 5 = 1
$$

**Step 2: Solve for $x$.**

$$
2x = 6 \implies x = 3
$$

**Step 3: Check the domain.**

At $x = 3$, the argument is $2(3) - 5 = 1 > 0$. Therefore, $x = 3$ is the valid solution.

### Example 5: Nested Logarithmic Equation (JEE Level)

Find the value of $N$ satisfying:

$$
\log_a \left[ 1 + \log_b \left\{ 1 + \log_c \left( 1 + \log_p N \right) \right\} \right] = 0
$$

(where $a, b, c, p > 0$ and $a, b, c, p \neq 1$).

**Idea / Strategy:** Peel the equation from the outermost logarithm inward. At each layer, a logarithm equaling $0$ forces its argument to equal $1$ (using $\log_{\text{base}} 1 = 0$).

**Step 1: Peel the outer $\log_a$.**

$$
1 + \log_b \left\{ 1 + \log_c \left( 1 + \log_p N \right) \right\} = a^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_b \left\{ 1 + \log_c \left( 1 + \log_p N \right) \right\} = 0
$$

**Step 2: Peel $\log_b$.**

$$
1 + \log_c \left( 1 + \log_p N \right) = b^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_c \left( 1 + \log_p N \right) = 0
$$

**Step 3: Peel $\log_c$.**

$$
1 + \log_p N = c^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_p N = 0
$$

**Step 4: Peel $\log_p$ and verify domain.**

$$
N = p^0 = 1
$$

At $N = 1$, every inner logarithmic argument evaluates to $1 > 0$, so all logarithms are defined. Thus, $N = 1$.

---

### Deduction 2: Logarithm of a Number to the Same Base

**Intuition:** Asking "what power of $N$ gives $N$?" always gives $1$, because any number raised to the power $1$ is itself.

$$
\log_N N = 1 \quad \text{for } N > 0, \; N \neq 1
$$

**Step-by-Step Proof:**

For any $N > 0$ with $N \neq 1$, we have:

$$
N^1 = N
$$

Converting this exponential statement into logarithmic form:

$$
\log_N N = 1
$$

Note why $N \neq 1$ is strictly required: $\log_1 1$ is undefined because $1^x = 1$ holds for every real $x$, so there is no unique exponent.

### Example 6: Evaluating Expressions with Matching Base and Argument (Easy)

Evaluate:

$$
\log_7 7 + \log_{0.5} (0.5) - \log_{\pi} \pi
$$

**Idea / Strategy:** Verify that each base/argument is positive and not equal to $1$, then apply $\log_N N = 1$ to each term.

**Step 1: Check validity.**
- $7 > 0, 7 \neq 1$
- $0.5 > 0, 0.5 \neq 1$
- $\pi \approx 3.14159 > 0, \pi \neq 1$

All three logarithms are well-defined.

**Step 2: Apply $\log_N N = 1$.**

$$
\log_7 7 = 1, \quad \log_{0.5}(0.5) = 1, \quad \log_{\pi} \pi = 1
$$

**Step 3: Compute the result.**

$$
1 + 1 - 1 = 1
$$

### Example 7: Variable Base Equation with Domain Trap (Medium)

Solve for $x$:

$$
\log_{x - 2} (x^2 - 5x + 6) = 1
$$

**Idea / Strategy:** By Deduction 2, $\log_{\text{base}}(\text{argument}) = 1$ means $\text{argument} = \text{base}$. However, because the base contains $x$, you MUST check all domain conditions ($a > 0, a \neq 1, N > 0$) to reject extraneous roots.

**Step 1: Write the domain restrictions.**
- Base positive: $x - 2 > 0 \implies x > 2$
- Base not equal to $1$: $x - 2 \neq 1 \implies x \neq 3$
- Argument positive: $x^2 - 5x + 6 > 0 \implies (x - 2)(x - 3) > 0 \implies x < 2 \text{ or } x > 3$

Combining all three conditions gives the valid domain:

$$
x \in (3, \infty)
$$

**Step 2: Equate the argument to the base.**

$$
x^2 - 5x + 6 = x - 2
$$

$$
x^2 - 6x + 8 = 0
$$

$$
(x - 2)(x - 4) = 0 \implies x = 2 \text{ or } x = 4
$$

**Step 3: Filter using the domain $x \in (3, \infty)$.**
- $x = 2$ is **rejected** (makes both base and argument equal to $0$).
- $x = 4$ satisfies $4 > 3$ (base $= 2 > 0, \neq 1$ and argument $= 2 > 0$).

Hence, $x = 4$ is the only solution.

---

### Deduction 3: Logarithm of a Number to Its Reciprocal Base

**Intuition:** Raising a number $N$ to the power $-1$ flips it to $\frac{1}{N}$, and raising $\frac{1}{N}$ to the power $-1$ flips it back to $N$. Therefore, the logarithm of a number to its reciprocal base (and vice versa) is always $-1$.

$$
\log_{1/N} N = -1 = \log_N \left(\frac{1}{N}\right) \quad \text{for } N > 0, \; N \neq 1
$$

**Step-by-Step Proof:**

For any $N > 0$ with $N \neq 1$, both $N$ and $\frac{1}{N}$ are positive and not equal to $1$, so both are valid bases and arguments.

1. Since $\left(\frac{1}{N}\right)^{-1} = N$, converting to logarithmic form gives:

$$
\log_{1/N} N = -1
$$

2. Since $N^{-1} = \frac{1}{N}$, converting to logarithmic form gives:

$$
\log_N \left(\frac{1}{N}\right) = -1
$$

Combining both results:

$$
\log_{1/N} N = -1 = \log_N \left(\frac{1}{N}\right)
$$

### Example 8: Direct Evaluation with Reciprocal Bases (Easy)

Evaluate:

$$
\log_{1/3} 3 + \log_5 \left(\frac{1}{5}\right) + \log_{0.25} 4
$$

**Idea / Strategy:** Recognize that $0.25 = \frac{1}{4}$, so every term is of the form $\log_{1/N} N$ or $\log_N(1/N)$ with $N > 0, N \neq 1$.

**Step 1: Rewrite decimals as fractions and verify domains.**

$$
0.25 = \frac{1}{4}
$$

All bases ($1/3, 5, 1/4$) and arguments ($3, 1/5, 4$) are positive and not equal to $1$.

**Step 2: Apply Deduction 3 ($\log_{1/N} N = -1 = \log_N(1/N)$).**

$$
\log_{1/3} 3 = -1, \quad \log_5 \left(\frac{1}{5}\right) = -1, \quad \log_{1/4} 4 = -1
$$

**Step 3: Combine the values.**

$$
-1 + (-1) + (-1) = -3
$$

### Example 9: Equation with Reciprocal Base and Extraneous Root (JEE Level)

Solve for $x$:

$$
\log_{1/x} (x^2 - 2x + 2) = -1
$$

**Idea / Strategy:** Apply the definition $\left(\frac{1}{x}\right)^{-1} = x$ (which connects directly to Deduction 3), solve the resulting quadratic, and strictly enforce the domain restrictions on the base $\frac{1}{x}$ and argument $x^2 - 2x + 2$.

**Step 1: Determine the domain.**
- Base positive: $\frac{1}{x} > 0 \implies x > 0$
- Base not equal to $1$: $\frac{1}{x} \neq 1 \implies x \neq 1$
- Argument positive: $x^2 - 2x + 2 = (x - 1)^2 + 1 \geq 1 > 0$ for all real $x$.

Thus, the valid domain is $x > 0, \; x \neq 1$.

**Step 2: Convert to exponential form.**

$$
\log_{1/x} (x^2 - 2x + 2) = -1 \implies x^2 - 2x + 2 = \left(\frac{1}{x}\right)^{-1} = x
$$

**Step 3: Solve the quadratic equation.**

$$
x^2 - 3x + 2 = 0
$$

$$
(x - 1)(x - 2) = 0 \implies x = 1 \text{ or } x = 2
$$

**Step 4: Check against the domain ($x > 0, \; x \neq 1$).**
- $x = 1$ is **rejected** because the base $\frac{1}{x}$ becomes $1$, which is not allowed.
- $x = 2$ satisfies $2 > 0$ and $2 \neq 1$ (base $= \frac{1}{2}$, argument $= 2$, and $\log_{1/2} 2 = -1$).

Therefore, $x = 2$ is the unique solution.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Fundamental Logarithmic Identity | $a^{\log_a N} = N$ | $a > 0, \; a \neq 1, \; N > 0$ |
| Deduction 1: Logarithm of Unity | $\log_a 1 = 0$ | $a > 0, \; a \neq 1$ |
| Deduction 2: Same Base and Argument | $\log_N N = 1$ | $N > 0, \; N \neq 1$ |
| Deduction 3: Reciprocal Base | $\log_{1/N} N = -1 = \log_N \left(\frac{1}{N}\right)$ | $N > 0, \; N \neq 1$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
|---|---|---|
| **Blindly applying $a^{\log_a N} = N$** | Writing $1^{\log_1 5} = 5$ or $2^{\log_2(-3)} = -3$. | Always check $a > 0, a \neq 1, N > 0$ first. Both $1^{\log_1 5}$ and $2^{\log_2(-3)}$ are **undefined** in real numbers. |
| **Forgetting $N \neq 1$ in $\log_N N = 1$** | Accepting $x = 1$ as a valid root of $\log_x(x) = 1$. | A base can **never** equal $1$. Always reject any root that makes the base equal to $1$. |
| **Confusing $\log_a 1 = 0$ with $\log_a 0$** | Thinking $\log_a 0 = 1$ or $\log_a 0 = 0$. | $\log_a 1 = 0$ because $a^0 = 1$. Meanwhile, $\log_a 0$ is **undefined** because $a^x = 0$ has no real solution. |

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $7^{\log_7 12} - \log_{11} 11 + \log_{1/4} 4 + \log_{99} 1$.

<details>
<summary>Show Answer & Explanation</summary>

Apply the Fundamental Logarithmic Identity and the three deductions:

- $7^{\log_7 12} = 12$ (since $7 > 0, 7 \neq 1, 12 > 0$)
- $\log_{11} 11 = 1$ (Deduction 2)
- $\log_{1/4} 4 = -1$ (Deduction 3)
- $\log_{99} 1 = 0$ (Deduction 1)

Combining them:

$$
12 - 1 + (-1) + 0 = 10
$$

</details>

### Question 2
Evaluate $16^{\log_2 3} - 25^{\log_{1/5} 2}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite each outer base as a power of the logarithm's base:

1. For $16^{\log_2 3}$: write $16 = 2^4$:

$$
16^{\log_2 3} = (2^4)^{\log_2 3} = 2^{4 \log_2 3} = 2^{\log_2 (3^4)} = 3^4 = 81
$$

2. For $25^{\log_{1/5} 2}$: write $25 = 5^2 = \left(\frac{1}{5}\right)^{-2}$:

$$
25^{\log_{1/5} 2} = \left(\left(\frac{1}{5}\right)^{-2}\right)^{\log_{1/5} 2} = \left(\frac{1}{5}\right)^{-2 \log_{1/5} 2} = \left(\frac{1}{5}\right)^{\log_{1/5} (2^{-2})} = 2^{-2} = \frac{1}{4}
$$

Subtracting the two terms:

$$
81 - \frac{1}{4} = \frac{323}{4}
$$

</details>

### Question 3
Find all real values of $x$ satisfying $\log_{x - 1}(2x - 3) = 1$.

<details>
<summary>Show Answer & Explanation</summary>

**Step 1: Domain check.**
- Base positive: $x - 1 > 0 \implies x > 1$
- Base not equal to $1$: $x - 1 \neq 1 \implies x \neq 2$
- Argument positive: $2x - 3 > 0 \implies x > \frac{3}{2}$

Valid domain: $x \in \left(\frac{3}{2}, \infty\right) \setminus \{2\}$.

**Step 2: Equate argument and base.**

$$2x - 3 = x - 1 \implies x = 2$$

**Step 3: Verify against the domain.**

At $x = 2$, the base is $x - 1 = 1$, which is **not allowed**. Therefore, $x = 2$ is rejected, and the equation has **no real solution**.

</details>

