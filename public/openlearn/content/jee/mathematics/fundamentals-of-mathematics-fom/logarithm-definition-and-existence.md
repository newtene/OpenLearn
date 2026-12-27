# Definition and Existence of Logarithms

## Introduction

Exponential equations like $2^x = 16$ are easy to solve by inspection: since $2^4 = 16$, we get $x = 4$. What about $2^x = 10$ or $4^{1.5} = m$? Whenever the unknown sits in the **exponent**, we need an inverse operation that pulls the exponent down to ground level. That inverse operation is the **logarithm**.

Think of a logarithm as a single question: **"To what power must I raise the base to get this number?"** In JEE Mathematics, logarithms appear everywhere from algebraic simplifications and domain problems to calculus, differential equations, and chemical equilibrium (such as pH calculations). Mastering the exact definition and existence conditions from day one prevents the most common domain traps in JEE Main and Advanced.

**Prerequisites:** You should be comfortable with basic laws of exponents:

$$
a^m \times a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \qquad a^0 = 1 \quad (a \neq 0), \qquad a^{-n} = \frac{1}{a^n}
$$

---

## 1. Definition of a Logarithm and Exponential-Logarithmic Conversion

### Intuition and Formal Definition

The logarithm of a number $N$ to a base $a$ is the **exponent** indicating the power to which the base $a$ must be raised to obtain the number $N$. We write this as $\log_a N$ (read as *"log $N$ on base $a$"*).

- $N$ is called the **argument** of the logarithm.
- $a$ is called the **base** of the logarithm.

Formally, for real numbers:

$$
\log_a N = x \iff a^x = N, \qquad \text{where } a > 0, \quad a \neq 1, \quad \text{and } N > 0
$$

The double arrow ($\iff$) means the two forms are completely equivalent: every exponential statement with a valid base can be rewritten as a logarithmic statement, and every valid logarithmic statement can be rewritten as an exponential equation.

For example, $\log_2 16$ asks: *"To what power must $2$ be raised to obtain $16$?"* Since $2^4 = 16$, we have:

$$
\log_2 16 = 4
$$

### Standard Exponential-to-Logarithmic Conversions

| Exponential Form | Logarithmic Form | Meaning in Words |
| :--- | :--- | :--- |
| $2^4 = 16$ | $\log_2 16 = 4$ | Power to which $2$ is raised to get $16$ is $4$ |
| $3^5 = 243$ | $\log_3 243 = 5$ | Power to which $3$ is raised to get $243$ is $5$ |
| $5^4 = 625$ | $\log_5 625 = 4$ | Power to which $5$ is raised to get $625$ is $4$ |
| $2^{-3} = \frac{1}{8}$ | $\log_2 \left(\frac{1}{8}\right) = -3$ | Power to which $2$ is raised to get $\frac{1}{8}$ is $-3$ |
| $7^0 = 1$ | $\log_7 1 = 0$ | Power to which $7$ is raised to get $1$ is $0$ |

---

### Example 1: Solving for the Argument from a Decimal Logarithm (Easy)

If $\log_4 m = 1.5$, find the value of $m$.

**Idea / Strategy:** Convert the logarithmic equation directly into exponential form using $\log_a N = x \iff a^x = N$, then simplify the fractional exponent.

**Step 1: Check domain conditions.**
The base is $4$, which satisfies $4 > 0$ and $4 \neq 1$. We need $m > 0$.

**Step 2: Convert to exponential form.**

$$
\log_4 m = 1.5 \implies m = 4^{1.5}
$$

**Step 3: Rewrite $1.5$ as a fraction and simplify.**

$$
m = 4^{3/2} = (2^2)^{3/2} = 2^{2 \times \frac{3}{2}} = 2^3 = 8
$$

**Step 4: Verify.**
Since $m = 8 > 0$, the argument is valid, and $4^{3/2} = 8$.

$$
\text{Answer: } m = 8
$$

---

### Example 2: Converting Logarithms to Exponents to Prove an Identity (Medium)

If $\log_5 p = a$ and $\log_2 q = a$, prove that $\frac{p^4 q^4}{100} = 100^{2a - 1}$.

**Idea / Strategy:** Rewrite both given logarithmic equations in exponential form to express $p$ and $q$ as powers of $5$ and $2$, then combine them using laws of exponents.

**Step 1: Convert both equations to exponential form.**
The bases $5$ and $2$ are positive and not equal to $1$, so $p > 0$ and $q > 0$.

$$
\log_5 p = a \implies p = 5^a
$$

$$
\log_2 q = a \implies q = 2^a
$$

**Step 2: Substitute $p$ and $q$ into the left-hand side (LHS).**

$$
\text{LHS} = \frac{p^4 q^4}{100} = \frac{(5^a)^4 (2^a)^4}{100} = \frac{5^{4a} \times 2^{4a}}{100}
$$

**Step 3: Combine the powers in the numerator.**
Since both factors have the same exponent $4a$:

$$
\text{LHS} = \frac{(5 \times 2)^{4a}}{100} = \frac{10^{4a}}{100}
$$

**Step 4: Rewrite $10^{4a}$ with base $100$.**
Since $10^2 = 100$:

$$
\text{LHS} = \frac{(10^2)^{2a}}{100} = \frac{100^{2a}}{100^1} = 100^{2a - 1} = \text{RHS}
$$

Hence proved.

---

### Example 3: Solving a Nested Logarithmic Equation by Repeated Unwrapping (JEE Level)

Find the value of $N$ satisfying:

$$
\log_a\left[1 + \log_b\left\{1 + \log_c\left(1 + \log_p N\right)\right\}\right] = 0
$$

(where $a, b, c, p > 0$ and $a, b, c, p \neq 1$).

**Idea / Strategy:** Peel off the logarithms from the outside in, one layer at a time, using the definition $\log_k M = 0 \implies M = k^0 = 1$.

**Step 1: Unwrap the outermost logarithm (base $a$).**

$$
\log_a\left[1 + \log_b\left\{1 + \log_c\left(1 + \log_p N\right)\right\}\right] = 0
$$

$$
\implies 1 + \log_b\left\{1 + \log_c\left(1 + \log_p N\right)\right\} = a^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_b\left\{1 + \log_c\left(1 + \log_p N\right)\right\} = 0
$$

**Step 2: Unwrap the base-$b$ logarithm.**

$$
1 + \log_c\left(1 + \log_p N\right) = b^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_c\left(1 + \log_p N\right) = 0
$$

**Step 3: Unwrap the base-$c$ logarithm.**

$$
1 + \log_p N = c^0 = 1
$$

Subtract $1$ from both sides:

$$
\log_p N = 0
$$

**Step 4: Unwrap the innermost logarithm (base $p$) and verify domain.**

$$
N = p^0 = 1
$$

Checking from inside out: $N = 1 > 0$, $\log_p 1 = 0$, so $1 + 0 = 1 > 0$, and every nested argument equals $1 > 0$. Every logarithm is well-defined.

$$
\text{Answer: } N = 1
$$

---

## 2. Domain, Meaningfulness Conditions, Existence, and Uniqueness

### Why $a > 0$, $a \neq 1$, and $N > 0$?

In real numbers, the expression $\log_a N$ is **meaningful if and only if** all three conditions hold simultaneously:

1. **Base is positive:** $a > 0$
2. **Base is not unity:** $a \neq 1$
3. **Argument is positive:** $N > 0$

Why? Because $\log_a N = x$ means $a^x = N$ must have a real solution $x$. If any of the three conditions fails, the corresponding exponential equation breaks down in $\mathbb{R}$:

| Expression | Equivalent Exponential Equation | Why It Fails in Real Numbers ($\mathbb{R}$) |
| :--- | :--- | :--- |
| $\log_3(-27)$ | $3^x = -27$ | $3^x > 0$ for every real $x$, so $3^x$ can never be negative |
| $\log_1 16$ | $1^x = 16$ | $1^x = 1$ for every real $x$, so it can never equal $16$ |
| $\log_0 5$ | $0^x = 5$ | $0^x$ is $0$ for $x > 0$ and undefined for $x \le 0$; it never equals $5$ |
| $\log_2 0$ | $2^x = 0$ | $2^x > 0$ for every real $x$, so it never reaches $0$ |

### Existence and Uniqueness of $\log_a N$

When $a > 0$, $a \neq 1$, and $N > 0$, does a real number $x = \log_a N$ always exist, and is there only one such $x$?

![Graphs of logarithmic functions for bases greater than 1 and between 0 and 1, all defined only for positive x and passing through (1, 0)](assets/logarithm-plots.webp)
*Figure: Logarithmic curves for bases greater than 1 (increasing) and between 0 and 1 (decreasing), illustrating that log_a(x) is defined only for x > 0 and crosses (1, 0).*

Yes. The **existence and uniqueness** of $\log_a N$ follows directly from the properties of the exponential function $y = a^x$:
- For $a > 1$, $a^x$ is strictly increasing on $(-\infty, \infty)$ with range $(0, \infty)$.
- For $0 < a < 1$, $a^x$ is strictly decreasing on $(-\infty, \infty)$ with range $(0, \infty)$.

Because $a^x$ is strictly monotonic and takes every positive real value exactly once, for any $N > 0$ there is **one and only one** real exponent $x$ such that $a^x = N$.

```mermaid
flowchart TD
    A["Check expression log_a(N)"] --> B{"Is base a > 0?"}
    B -- No --> X["Undefined in R"]
    B -- Yes --> C{"Is base a != 1?"}
    C -- No --> X
    C -- Yes --> D{"Is argument N > 0?"}
    D -- No --> X
    D -- Yes --> Y["Defined: unique real x exists with a^x = N"]
```

---

### Example 4: Testing Whether Logarithmic Expressions Are Defined (Easy)

Determine which of the following expressions are meaningful in real numbers, and evaluate the valid ones:
(i) $\log_3(-27)$, (ii) $\log_1 16$, (iii) $\log_0 5$, (iv) $\log_2 0$, (v) $\log_7 1$.

**Idea / Strategy:** Check all three meaningfulness conditions ($a > 0$, $a \neq 1$, $N > 0$) for each expression.

**Step 1: Check (i) $\log_3(-27)$.**
Base $a = 3$ is valid ($3 > 0, 3 \neq 1$), but argument $N = -27 < 0$. Since $3^x = -27$ has no real solution, $\log_3(-27)$ is **undefined**.

**Step 2: Check (ii) $\log_1 16$.**
Argument $N = 16 > 0$, but base $a = 1$ violates $a \neq 1$. Since $1^x = 16$ has no real solution, $\log_1 16$ is **undefined**.

**Step 3: Check (iii) $\log_0 5$.**
Base $a = 0$ violates $a > 0$. Since $0^x = 5$ has no real solution, $\log_0 5$ is **undefined**.

**Step 4: Check (iv) $\log_2 0$.**
Base $a = 2$ is valid, but argument $N = 0$ violates $N > 0$. Since $2^x = 0$ has no real solution, $\log_2 0$ is **undefined**.

**Step 5: Check (v) $\log_7 1$.**
Base $a = 7$ satisfies $7 > 0, 7 \neq 1$, and argument $N = 1 > 0$. Since $7^0 = 1$, $\log_7 1$ is **defined** and equals $0$.

---

### Example 5: Finding the Domain of a Logarithm with a Variable Argument (Medium)

Find all real values of $x$ for which $\log_2(x - 3)$ is meaningful.

**Idea / Strategy:** The base $2$ is already a valid constant ($2 > 0, 2 \neq 1$). Only the argument $N = x - 3$ needs to be strictly positive.

**Step 1: Set up the argument condition.**

$$
x - 3 > 0
$$

**Step 2: Solve the linear inequality.**

$$
x > 3
$$

**Step 3: Write in interval notation.**

$$
x \in (3, \infty)
$$

Note that at $x = 3$, the argument becomes $0$, which is not allowed because $\log_2 0$ is undefined.

---

### Example 6: Domain When Both Base and Argument Contain a Variable (JEE Level)

Find all real values of $x$ for which $\log_{x - 1}(5 - x)$ is meaningful.

**Idea / Strategy:** Apply all three existence conditions simultaneously base positive, base not equal to $1$, and argument positive and take the intersection of all resulting intervals.

**Step 1: Base must be positive ($a > 0$).**

$$
x - 1 > 0 \implies x > 1
$$

**Step 2: Base must not equal $1$ ($a \neq 1$).**

$$
x - 1 \neq 1 \implies x \neq 2
$$

**Step 3: Argument must be positive ($N > 0$).**

$$
5 - x > 0 \implies x < 5
$$

**Step 4: Combine all three conditions.**

| Condition | Inequality | Allowed Values of $x$ |
| :--- | :--- | :--- |
| Base $> 0$ | $x - 1 > 0$ | $(1, \infty)$ |
| Base $\neq 1$ | $x - 1 \neq 1$ | $\mathbb{R} \setminus \{2\}$ |
| Argument $> 0$ | $5 - x > 0$ | $(-\infty, 5)$ |
| **Intersection** | $1 < x < 5,\; x \neq 2$ | $(1, 2) \cup (2, 5)$ |

$$
\text{Answer: } x \in (1, 2) \cup (2, 5)
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Definition of Logarithm | $\log_a N = x \iff a^x = N$ | $a > 0,\; a \neq 1,\; N > 0$ |
| Logarithm of Unity | $\log_a 1 = 0$ | $a > 0,\; a \neq 1$ |
| Meaningfulness Criteria | Base $a > 0$, $a \neq 1$; Argument $N > 0$ | Necessary and sufficient for $\log_a N \in \mathbb{R}$ |
| Existence and Uniqueness | Unique $x \in \mathbb{R}$ satisfies $a^x = N$ | $a > 0,\; a \neq 1,\; N > 0$ |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Allowing $N = 0$** | Thinking $\log_2 0 = 0$ or $x \ge 3$ for $\log_2(x - 3)$ | Argument must be **strictly** positive ($N > 0$); $2^x = 0$ has no real root, so $x > 3$ |
| **Forgetting $a \neq 1$** | Solving only $x - 1 > 0$ and $5 - x > 0$ for $\log_{x-1}(5-x)$, giving $(1, 5)$ | Always enforce **base $\neq 1$** ($x - 1 \neq 1 \implies x \neq 2$), giving $(1, 2) \cup (2, 5)$ |
| **Allowing negative arguments or bases** | Writing $\log_3(-27) = -3$ because $(-3)^3 = -27$ | Here the base is $3$, not $-3$, and $3^x > 0$ for all real $x$; $\log_3(-27)$ is undefined |

---

## Quick Check (Try It Yourself)

**Question 1:** Convert $\log_5\left(\frac{1}{125}\right) = -3$ into exponential form and verify it.

<details>
<summary>Show Answer & Explanation</summary>

Using $\log_a N = x \iff a^x = N$ with $a = 5$, $N = \frac{1}{125}$, and $x = -3$:

$$
5^{-3} = \frac{1}{125}
$$

Verification: $5^{-3} = \frac{1}{5^3} = \frac{1}{125}$, which is true.

</details>

**Question 2:** Find the value of $m$ if $\log_9 m = 1.5$.

<details>
<summary>Show Answer & Explanation</summary>

Convert to exponential form:

$$
m = 9^{1.5} = 9^{3/2} = (3^2)^{3/2} = 3^3 = 27
$$

Since $m = 27 > 0$, it is valid.

</details>

**Question 3:** For what real values of $x$ is $\log_{x}(4 - x)$ meaningful?

<details>
<summary>Show Answer & Explanation</summary>

Apply all three meaningfulness conditions:

1. Base positive: $x > 0$
2. Base not equal to $1$: $x \neq 1$
3. Argument positive: $4 - x > 0 \implies x < 4$

Taking the intersection gives $x \in (0, 1) \cup (1, 4)$.

</details>

