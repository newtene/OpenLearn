# Polynomials, Quadratic Equations, and Identities

## Introduction

In JEE Mathematics, many problems look like standard quadratic equations on the surface, yet hide a subtle trap: what happens if the leading coefficient becomes zero, or if the equation is satisfied by more than two values of $x$? Understanding the exact boundary between a **polynomial**, a **quadratic equation**, a **linear equation**, a **contradiction**, and an **identity** is the bedrock of algebra.

Think of an **equation** as a lock that only opens for specific keys (its roots), or sometimes for no key at all. An **identity**, on the other hand, is like a universal master key a mathematical statement that holds true for every possible value of the variable.

**Prerequisites:** Comfort with basic algebraic expansion such as $(x + a)^2 = x^2 + 2ax + a^2$, solving simple linear equations, and familiarity with standard number sets: whole numbers ($\mathbb{W} = \{0, 1, 2, \dots\}$), real numbers ($\mathbb{R}$), and complex numbers ($\mathbb{C}$).

---

## Polynomials of Degree n

Before studying quadratic equations, we need a precise definition of a polynomial. In plain English, a polynomial in $x$ is a finite sum of terms where each term is a constant multiplied by a whole-number power of $x$.

A function $f$ defined by

$$
f(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
$$

is called a **polynomial of degree $n$ with real coefficients** if:
- $a_0, a_1, a_2, \dots, a_n \in \mathbb{R}$,
- $a_n \neq 0$ (the leading coefficient must be non-zero), and
- $n \in \mathbb{W}$ (the degree $n$ must be a whole number: $0, 1, 2, \dots$).

If the coefficients $a_0, a_1, a_2, \dots, a_n \in \mathbb{C}$, then $f(x)$ is called a **polynomial with complex coefficients**.

**Why $a_n \neq 0$ and $n \in \mathbb{W}$ matter:**
1. If $a_n = 0$, the $x^n$ term vanishes, so the polynomial no longer has degree $n$; its degree drops to the highest remaining power with a non-zero coefficient.
2. Expressions with negative powers (like $x^{-1} = \frac{1}{x}$) or fractional powers (like $x^{1/2} = \sqrt{x}$) violate $n \in \mathbb{W}$, so they are **not** polynomials.

### Example 1: Identifying Polynomials and Their Degrees (Easy)

Determine whether each of the following expressions is a polynomial in $x$. If it is, state its degree and whether it has real or complex coefficients:
1. $f(x) = 4x^3 - 7x + 2$
2. $g(x) = 5x^2 + \frac{3}{x} - 1$
3. $h(x) = (2 + i)x^2 - 3x + 5i$

**Idea / Strategy:** Check two conditions on every term: are all exponents of $x$ whole numbers ($n \in \mathbb{W}$), and what is the highest power with a non-zero coefficient?

**Step-by-step solution:**
1. For $f(x) = 4x^3 - 7x^1 + 2x^0$:
   - The exponents of $x$ are $3, 1, 0$, all of which belong to $\mathbb{W}$.
   - The coefficients are $4, 0, -7, 2 \in \mathbb{R}$, and the leading coefficient is $a_3 = 4 \neq 0$.
   - Therefore, $f(x)$ is a **polynomial of degree $3$ with real coefficients**.
2. For $g(x) = 5x^2 + 3x^{-1} - 1$:
   - The second term has exponent $-1 \notin \mathbb{W}$.
   - Therefore, $g(x)$ is **not a polynomial**.
3. For $h(x) = (2 + i)x^2 - 3x + 5i$:
   - The exponents of $x$ are $2, 1, 0 \in \mathbb{W}$.
   - The coefficients are $2+i, -3, 5i \in \mathbb{C}$, and the leading coefficient is $2 + i \neq 0$.
   - Therefore, $h(x)$ is a **polynomial of degree $2$ with complex coefficients**.

### Example 2: Leading-Term Degeneration in a Parametric Polynomial (Medium)

Let $P(x) = (k^2 - 9)x^3 + (k - 3)x^2 + 5x + 1$, where $k \in \mathbb{R}$. Find the value(s) of $k$ for which $P(x)$ is:
1. a polynomial of degree $3$, and
2. a polynomial of degree $2$.

**Idea / Strategy:** A polynomial has degree $n$ if and only if the coefficient of $x^n$ is non-zero and all higher-degree coefficients are zero.

**Step-by-step solution:**
1. For $P(x)$ to have degree $3$, we require the coefficient of $x^3$ to be non-zero:

$$
k^2 - 9 \neq 0 \implies (k - 3)(k + 3) \neq 0 \implies k \in \mathbb{R} \setminus \{-3, 3\}
$$

2. For $P(x)$ to have degree $2$, the $x^3$ term must vanish while the $x^2$ term must survive:
   - Coefficient of $x^3$ is zero: $k^2 - 9 = 0 \implies k = 3$ or $k = -3$.
   - Coefficient of $x^2$ is non-zero: $k - 3 \neq 0 \implies k \neq 3$.
   - Combining both conditions, $k = -3$. (Notice that if $k = 3$, both $x^3$ and $x^2$ vanish, leaving $5x + 1$, which has degree $1$.)

---

## Quadratic Polynomials and Quadratic Equations

A polynomial of degree $2$ is known as a **quadratic polynomial**. Any equation of the form $f(x) = 0$, where $f(x)$ is a quadratic polynomial, is called a **quadratic equation**.

![Graph of a degree-2 quadratic polynomial parabola](assets/quadratic-polynomial-graph.webp)
*Figure: A degree-2 polynomial $f(x) = ax^2 + bx + c$ ($a \neq 0$) graphs as a parabola whose $x$-intercepts represent its real roots.*

The **general form** of a quadratic equation is:

$$
ax^2 + bx + c = 0
$$

where $a, b, c \in \mathbb{R}$ and $a \neq 0$.

**What happens when $a = 0$?**
If $a = 0$, the $x^2$ term disappears, and the equation $ax^2 + bx + c = 0$ reduces to $bx + c = 0$, which is a **linear equation** (provided $b \neq 0$). That is why the condition $a \neq 0$ is mandatory for an equation to be called quadratic.

### Example 3: Classifying a Standard Quadratic Equation (Easy)

Classify the statement $3x^2 + 2x - 1 = 0$ and verify that it satisfies the definition of a quadratic equation.

**Idea / Strategy:** Compare the given equation with the general form $ax^2 + bx + c = 0$ and check whether $a \neq 0$.

**Step-by-step solution:**
- Comparing $3x^2 + 2x - 1 = 0$ with $ax^2 + bx + c = 0$, we get:

$$
a = 3, \quad b = 2, \quad c = -1
$$

- Since $a, b, c \in \mathbb{R}$ and $a = 3 \neq 0$, the left-hand side is a quadratic polynomial of degree $2$.
- Therefore, $3x^2 + 2x - 1 = 0$ is a **quadratic equation** (and it has exactly two roots, which we can see by factoring: $(3x - 1)(x + 1) = 0 \implies x = \frac{1}{3}, -1$).

### Example 4: When a Parametric Equation Drops from Quadratic to Linear (Medium)

For what values of $m \in \mathbb{R}$ is the equation $(m^2 - 4)x^2 + (m + 2)x + 7 = 0$ a quadratic equation, and for what value(s) of $m$ does it become a linear equation?

**Idea / Strategy:** Check the coefficient of $x^2$ first. If it is non-zero, the equation is quadratic; if it is zero, check whether the coefficient of $x$ is non-zero.

**Step-by-step solution:**
1. **Quadratic case ($a \neq 0$):**

$$
m^2 - 4 \neq 0 \implies (m - 2)(m + 2) \neq 0 \implies m \in \mathbb{R} \setminus \{-2, 2\}
$$

2. **Linear case ($a = 0$ and $b \neq 0$):**
   - Setting $a = 0$ gives $m^2 - 4 = 0 \implies m = 2$ or $m = -2$.
   - Check $m = 2$: $b = m + 2 = 4 \neq 0$, so the equation becomes $4x + 7 = 0$, which is **linear**.
   - Check $m = -2$: $b = m + 2 = 0$, so the equation becomes $7 = 0$, which is **not** linear (it is a contradiction).
   - Thus, the equation becomes linear only when $m = 2$.

---

## Equations vs. Identities

At first glance, $(x + 3)^2 = x^2 + 6x + 9$ and $(x + 3)^2 = x^2 + 5x + 8$ both look like equations with $x^2$ terms. However, they behave completely differently:
- If a statement is true for **all** values of the variable, it is called an **identity**.
- If a statement is true for **some** or **no** values of the variable, it is called an **equation**.

| Feature | Equation | Identity |
| :--- | :--- | :--- |
| **Truth condition** | True for some or no values of $x$ | True for all values of $x$ |
| **Number of solutions** | Finite (or zero) | Infinite |
| **Standard example** | $(x + 3)^2 = x^2 + 5x + 8$ (root $x = -1$) | $(x + 3)^2 = x^2 + 6x + 9$ (all $x$) |

### Example 5: Distinguishing Identities from Equations with Zero or One Root (Easy)

Classify each of the following statements as an identity or an equation, and find the root(s) where applicable:
1. $(x + 3)^2 = x^2 + 6x + 9$
2. $(x + 3)^2 = x^2 + 6x + 8$
3. $(x + 3)^2 = x^2 + 5x + 8$

**Idea / Strategy:** Expand $(x + 3)^2 = x^2 + 6x + 9$ and move all terms to one side to see how many values of $x$ satisfy the statement.

**Step-by-step solution:**
1. **$(x + 3)^2 = x^2 + 6x + 9$:**
   - Expanding the left-hand side gives $x^2 + 6x + 9 = x^2 + 6x + 9$.
   - Subtracting the right-hand side gives $0 \cdot x^2 + 0 \cdot x + 0 = 0$, which is true for every $x \in \mathbb{R}$.
   - Hence, it is an **identity**.
2. **$(x + 3)^2 = x^2 + 6x + 8$:**
   - Expanding the left-hand side gives $x^2 + 6x + 9 = x^2 + 6x + 8$.
   - Subtracting $x^2 + 6x + 8$ from both sides gives $1 = 0$, which is false for all $x$.
   - Hence, it is an **equation having no root** (a contradiction).
3. **$(x + 3)^2 = x^2 + 5x + 8$:**
   - Expanding the left-hand side gives $x^2 + 6x + 9 = x^2 + 5x + 8$.
   - Subtracting $x^2 + 5x + 8$ from both sides gives $x + 1 = 0 \implies x = -1$.
   - Since it is true only for $x = -1$, it is an **equation having $-1$ as its root**.

### Example 6: Verifying an Identity by Checking Specific Values (Medium)

Check whether the statement $(x + 1)^2 = x^2 + 2x + 1$ is an equation or an identity.

**Idea / Strategy:** Notice that the highest power of $x$ in the relation is $2$. Test whether at least three distinct values of $x$ satisfy the relation or bring all terms to one side.

**Step-by-step solution:**
- The highest power of $x$ in $(x + 1)^2 = x^2 + 2x + 1$ is $2$.
- Test three distinct values of $x$:
  - At $x = 0$: LHS $= (0 + 1)^2 = 1$, RHS $= 0^2 + 2(0) + 1 = 1$. (Satisfied)
  - At $x = 1$: LHS $= (1 + 1)^2 = 4$, RHS $= 1^2 + 2(1) + 1 = 4$. (Satisfied)
  - At $x = -1$: LHS $= (-1 + 1)^2 = 0$, RHS $= (-1)^2 + 2(-1) + 1 = 0$. (Satisfied)
- Because a polynomial equation of degree $n$ cannot have more than $n$ distinct roots (so a degree-$2$ equation cannot have more than $2$ distinct roots), and this relation is satisfied by three distinct values $x = 0, 1, -1$, it must be an **identity** in $x$.

---

## Root-Count Classification of ax^2 + bx + c = 0 and the Three-Root Theorem

A true quadratic equation ($a \neq 0$) has **exactly two roots**, which may be real (equal or unequal) or imaginary. However, if $a, b, c$ are allowed to take any real values (including $0$), the equation $ax^2 + bx + c = 0$ falls into four distinct categories:

![Graph of y = ax^2 + bx + c showing real roots, y-intercept, vertex, and axis of symmetry](assets/quadratic-key-values.webp)
*Figure: Key features of a quadratic function $y = ax^2 + bx + c$ ($a > 0$) with two distinct real roots.*

| Condition on Coefficients | Type of Statement | Number of Roots |
| :--- | :--- | :--- |
| $a \neq 0$ | Quadratic equation | Two roots (real or imaginary) |
| $a = 0, b \neq 0$ | Linear equation | One root ($x = -\frac{c}{b}$) |
| $a = 0, b = 0, c \neq 0$ | Contradiction ($c = 0$, false) | No root |
| $a = 0, b = 0, c = 0$ | Identity ($0 = 0$, always true) | Infinite roots |

```mermaid
flowchart TD
    A["ax^2 + bx + c = 0"] --> B{"Is a = 0?"}
    B -- "No (a != 0)" --> C["Quadratic Equation: 2 roots"]
    B -- "Yes (a = 0)" --> D{"Is b = 0?"}
    D -- "No (b != 0)" --> E["Linear Equation: 1 root"]
    D -- "Yes (b = 0)" --> F{"Is c = 0?"}
    F -- "No (c != 0)" --> G["Contradiction: 0 roots"]
    F -- "Yes (c = 0)" --> H["Identity: Infinite roots"]
```

**The Three-Distinct-Values Theorem:**
If $ax^2 + bx + c = 0$ is satisfied by **at least three distinct values** of $x$, then it **must be an identity**, meaning:

$$
a = 0, \quad b = 0, \quad \text{and} \quad c = 0
$$

**Why is this true?**
Suppose $ax^2 + bx + c = 0$ is satisfied by three distinct values $x_1, x_2, x_3$.
- If $a \neq 0$, it is a quadratic equation, which has at most $2$ roots impossible if $3$ distinct values satisfy it.
- If $a = 0$ and $b \neq 0$, it is a linear equation, which has exactly $1$ root again impossible.
- If $a = b = 0$ and $c \neq 0$, it is a contradiction with $0$ roots impossible.
- The only remaining possibility is $a = b = c = 0$, making it an identity satisfied by all $x$.

### Example 7: Finding a Parameter When an Equation Has More Than Two Roots (JEE Level)

If the equation

$$
(\lambda^2 - 5\lambda + 6)x^2 + (\lambda^2 - 3\lambda + 2)x + (\lambda^2 - 4) = 0
$$

has more than two roots, find the value of $\lambda$.

**Idea / Strategy:** The highest power of $x$ is $2$. Since the equation has more than two roots, it cannot be a quadratic, linear, or contradictory equation it must be an **identity**. Therefore, all three coefficients must be simultaneously zero.

**Step-by-step solution:**
1. Set each coefficient equal to $0$:
   - Coefficient of $x^2$:

$$
\lambda^2 - 5\lambda + 6 = 0 \implies (\lambda - 2)(\lambda - 3) = 0 \implies \lambda = 2, 3
$$

   - Coefficient of $x$:

$$
\lambda^2 - 3\lambda + 2 = 0 \implies (\lambda - 1)(\lambda - 2) = 0 \implies \lambda = 1, 2
$$

   - Constant term:

$$
\lambda^2 - 4 = 0 \implies (\lambda - 2)(\lambda + 2) = 0 \implies \lambda = 2, -2
$$

2. All three equations must hold **simultaneously**, so we take the intersection (common value) of the three solution sets:

$$
\{2, 3\} \cap \{1, 2\} \cap \{2, -2\} = \{2\}
$$

3. Verify by substituting $\lambda = 2$ back into the original equation:

$$
(4 - 10 + 6)x^2 + (4 - 6 + 2)x + (4 - 4) = 0 \implies 0 \cdot x^2 + 0 \cdot x + 0 = 0
$$

Thus, $\lambda = 2$ is the unique value for which the equation has more than two (in fact, infinitely many) roots.

### Example 8: Analyzing All Four Root-Count Cases for a Parametric Equation (JEE Level)

Consider the equation $(k^2 - 1)x^2 + (k - 1)x + (k^2 - 4k + 3) = 0$, where $k \in \mathbb{R}$. Find the values of $k$ for which the equation has:
1. Infinite roots (identity)
2. No root (contradiction)
3. Exactly one root (linear equation)
4. Exactly two roots (quadratic equation)

**Idea / Strategy:** Factor all three coefficients first, then apply the four-case classification table for $ax^2 + bx + c = 0$.

**Step-by-step solution:**
Factor each coefficient:
- $a = k^2 - 1 = (k - 1)(k + 1)$
- $b = k - 1$
- $c = k^2 - 4k + 3 = (k - 1)(k - 3)$

Now test each case:
1. **Infinite roots ($a = b = c = 0$):**
   - $a = 0 \implies k = 1, -1$
   - $b = 0 \implies k = 1$
   - $c = 0 \implies k = 1, 3$
   - The common value is **$k = 1$**.
2. **No root ($a = b = 0$ and $c \neq 0$):**
   - $a = 0$ and $b = 0$ requires $k = 1$.
   - At $k = 1$, $c = (1 - 1)(1 - 3) = 0$, which violates $c \neq 0$.
   - Therefore, there is **no value of $k$** for which this equation is a contradiction.
3. **Exactly one root ($a = 0$ and $b \neq 0$):**
   - $a = 0 \implies k = 1$ or $k = -1$.
   - At $k = 1$, $b = 0$ (fails $b \neq 0$).
   - At $k = -1$, $b = -2 \neq 0$, giving $-2x + 8 = 0 \implies x = 4$.
   - Therefore, **$k = -1$**.
4. **Exactly two roots ($a \neq 0$):**
   - $k^2 - 1 \neq 0 \implies$ **$k \in \mathbb{R} \setminus \{-1, 1\}$**.

---

## Quick Formula Summary

| Concept | Formula / Statement | Condition / Domain |
| :--- | :--- | :--- |
| **Polynomial of degree $n$** | $f(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ | $a_n \neq 0$, $n \in \mathbb{W}$; $a_i \in \mathbb{R}$ or $\mathbb{C}$ |
| **General quadratic equation** | $ax^2 + bx + c = 0$ | $a, b, c \in \mathbb{R}$ and $a \neq 0$ |
| **Linear reduction** | $bx + c = 0$ | $a = 0$ and $b \neq 0$ (1 root) |
| **Contradiction** | $c = 0$ (false statement) | $a = b = 0$ and $c \neq 0$ (0 roots) |
| **Identity** | $0 \cdot x^2 + 0 \cdot x + 0 = 0$ | $a = b = c = 0$ (infinite roots) |
| **Three-root identity test** | $ax^2 + bx + c = 0$ holds for $\ge 3$ distinct $x$ | Implies $a = b = c = 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting $a \neq 0$ in parametric equations:**
   - **Wrong:** Assuming $(m - 1)x^2 + 3x + 2 = 0$ always has $2$ roots for all $m \in \mathbb{R}$.
   - **Right:** At $m = 1$, $a = 0$, so the equation becomes linear ($3x + 2 = 0$) and has only $1$ root. Always check $a = 0$ separately.

2. **Taking the union instead of the intersection in identity problems:**
   - **Wrong:** In $(\lambda^2 - 5\lambda + 6)x^2 + (\lambda^2 - 3\lambda + 2)x + (\lambda^2 - 4) = 0$, listing $\lambda \in \{-2, 1, 2, 3\}$ as the answer for having more than two roots.
   - **Right:** An identity requires $a = 0$ **AND** $b = 0$ **AND** $c = 0$ simultaneously, so you must take the **intersection** ($\lambda = 2$).

3. **Confusing a contradiction with an identity:**
   - **Wrong:** Thinking $0 \cdot x^2 + 0 \cdot x + 5 = 0$ has infinite roots because $x^2$ and $x$ have zero coefficients.
   - **Right:** Since $c = 5 \neq 0$, the statement simplifies to $5 = 0$, which is a **contradiction** with **no roots**.

---

## Quick Check (Try It Yourself)

1. For what value(s) of $p$ does the equation $(p^2 - 1)x^2 + (p^2 - 3p + 2)x + (p^2 - 4p + 3) = 0$ have more than two roots?

<details>
<summary>Show Answer & Explanation</summary>

Since the equation has degree at most $2$ and has more than two roots, it must be an **identity**, so all three coefficients must equal zero simultaneously:

- $p^2 - 1 = 0 \implies p = 1, -1$
- $p^2 - 3p + 2 = 0 \implies (p - 1)(p - 2) = 0 \implies p = 1, 2$
- $p^2 - 4p + 3 = 0 \implies (p - 1)(p - 3) = 0 \implies p = 1, 3$

Taking the common value across all three equations gives $p = 1$.

</details>

2. Classify the statement $(x - 2)^2 = x^2 - 4x + 5$ as an identity, a quadratic equation, a linear equation, or a contradiction.

<details>
<summary>Show Answer & Explanation</summary>

Expand the left-hand side:

$$x^2 - 4x + 4 = x^2 - 4x + 5$$

Subtract $x^2 - 4x + 5$ from both sides:

$$-1 = 0$$

Here $a = 0$, $b = 0$, and $c = -1 \neq 0$. Therefore, the statement is a **contradiction** (an equation with no root).

</details>

3. Find all real values of $a$ for which $(a^2 - a - 2)x^2 + (a + 1)x + 3 = 0$ is a linear equation.

<details>
<summary>Show Answer & Explanation</summary>

For $Ax^2 + Bx + C = 0$ to be a linear equation, we need $A = 0$ and $B \neq 0$:

$$a^2 - a - 2 = 0 \implies (a - 2)(a + 1) = 0 \implies a = 2 \text{ or } a = -1$$

Check $B = a + 1 \neq 0$:
- At $a = 2$: $B = 2 + 1 = 3 \neq 0$, giving $3x + 3 = 0$ (linear).
- At $a = -1$: $B = -1 + 1 = 0$, giving $3 = 0$ (contradiction, not linear).

Hence, the equation is linear only for $a = 2$.

</details>

