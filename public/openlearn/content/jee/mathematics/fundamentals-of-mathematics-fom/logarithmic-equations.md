# Logarithmic Equations

## Introduction

A logarithmic equation is any equation in which the unknown variable appears inside the argument of a logarithm, in the base of a logarithm, or in an exponent that is solved using logarithms. In JEE Main and Advanced, logarithmic equations rarely appear only as standalone problems they are frequently embedded inside calculus, coordinate geometry, and inequality questions where a single missed domain condition can turn a correct algebraic solution into a wrong answer.

![Graphs of y = b^x and y = log_b(x) as inverse functions reflected across y = x](assets/log-exp-inverse.webp)
*Figure: Logarithms and exponentials are inverse functions: log_b(x) is defined only for x > 0 because b^x > 0.*

Think of a logarithm as an **exponent-finder**: $\log_a N$ asks, *"To what power must I raise the base $a$ to get $N$?"* Because exponential functions $a^x$ (with $a > 0, a \neq 1$) are strictly positive and one-to-one, logarithms inherit strict rules on what inputs are allowed.

**Prerequisites:**
- Definition of a logarithm: $\log_a N = x \iff a^x = N$ for $a > 0$, $a \neq 1$, and $N > 0$.
- Principal properties of logarithms (product, quotient, power, and base-change rules).
- Solving quadratic and rational algebraic equations.

---

## Domain Restrictions and Nested Logarithmic Equations

Before manipulating any logarithmic equation, every logarithmic term $\log_{b(x)} A(x)$ in the **original** equation must be meaningful in the real numbers. A logarithm is defined if and only if three conditions hold simultaneously:

![Graphs of logarithmic functions with bases 2, e, 10, and 0.5](assets/log-functions-unity.webp)
*Figure: Comparison of logarithmic curves for bases a > 1 (bases 2, e, 10) and 0 < a < 1 (base 0.5), all defined for x > 0 and passing through (1, 0).*

1. **Argument is strictly positive:** $A(x) > 0$.
2. **Base is strictly positive:** $b(x) > 0$.
3. **Base is not equal to $1$:** $b(x) \neq 1$.

Why? Equations like $3^x = -27$, $1^x = 6$, $0^x = 5$, and $2^x = 0$ have no real solutions, so $\log_3(-27)$, $\log_1 6$, $\log_0 5$, and $\log_2 0$ are undefined in $\mathbb{R}$.

When an equation has **nested logarithms** such as $\log_a(\log_b(f(x))) = c$ we peel the logarithms from the **outside in** using the fundamental equivalence:

$$
\log_a M = c \iff M = a^c \quad (a > 0, a \neq 1, M > 0)
$$

Because $a^c > 0$ automatically for any real $c$ when $a > 0$, peeling off the outer logarithm guarantees the inner argument is positive yet we must still verify that every inner argument and base in the original expression remains valid.

### Example 1: Solving a Nested Logarithm with a Fractional Base (Easy)

Solve for $x$:

$$
\log_{1/2}\bigl(\log_2(2x)\bigr) = 1
$$

**Idea / Strategy:** Check the domain of both the inner and outer logarithms, then convert from logarithmic form to exponential form one layer at a time from outside to inside.

**Step 1: Domain check.**
- Inner argument: $2x > 0 \implies x > 0$.
- Outer argument: $\log_2(2x) > 0 \implies 2x > 2^0 = 1 \implies x > \frac{1}{2}$.

**Step 2: Peel the outer logarithm.**
Since $\log_{1/2} M = 1 \iff M = \left(\frac{1}{2}\right)^1$:

$$
\log_2(2x) = \frac{1}{2}
$$

**Step 3: Peel the inner logarithm.**
Convert $\log_2(2x) = \frac{1}{2}$ to exponential form:

$$
2x = 2^{1/2} = \sqrt{2}
$$

$$
x = \frac{\sqrt{2}}{2} = \frac{1}{\sqrt{2}}
$$

**Step 4: Verify against the domain.**
Since $\frac{1}{\sqrt{2}} \approx 0.707 > \frac{1}{2}$, both $2x = \sqrt{2} > 0$ and $\log_2(\sqrt{2}) = \frac{1}{2} > 0$ hold.

**Answer:** $x = \frac{1}{\sqrt{2}}$.

---

## Reducing Equations Using Logarithm Properties and Substitution

When an equation contains multiple logarithmic terms, we cannot immediately convert it to exponential form. Instead, we use the principal properties of logarithms (for $m, n > 0$, $a > 0$, $a \neq 1$, and $k \in \mathbb{R}$):

- **Product rule:** $\log_a(mn) = \log_a m + \log_a n$
- **Quotient rule:** $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$
- **Power rule:** $\log_a(m^k) = k \log_a m$
- **Base-change and base-power rules:** $\log_b m = \frac{\log_a m}{\log_a b}$ and $\log_{a^k} m = \frac{1}{k}\log_a m$

Note that $\log x$ (without an explicit base) is treated as the natural logarithm $\ln x$ (base $e$) or a common unspecified base throughout standard JEE problems; the same properties apply as long as the base is consistent across the equation.

If the same logarithmic expression $\log_a x$ appears repeatedly (for example, squared or in a denominator), substitute $t = \log_a x$ to transform the equation into a polynomial or rational equation in $t$.

### Example 2: Combining Logarithms Using Sum and Difference Rules (Easy)

Solve for $x$:

$$
\log(x^2) - \log(2x) = 3\log 3 - \log 6
$$

**Idea / Strategy:** Restrict the domain first, then expand each logarithm using product and power rules so that the equation simplifies to $\log x = \log k$.

**Step 1: Domain check.**
- $x^2 > 0 \implies x \neq 0$
- $2x > 0 \implies x > 0$
Combined domain: $x > 0$.

**Step 2: Simplify both sides.**
Using $\log(x^2) = 2\log x$ (valid since $x > 0$), $\log(2x) = \log 2 + \log x$, and $\log 6 = \log(2 \times 3) = \log 2 + \log 3$:

$$
(2\log x) - (\log 2 + \log x) = 3\log 3 - (\log 2 + \log 3)
$$

$$
\log x - \log 2 = 2\log 3 - \log 2
$$

**Step 3: Solve for $x$.**
Cancel $-\log 2$ from both sides:

$$
\log x = 2\log 3 = \log(3^2) = \log 9
$$

$$
x = 9
$$

**Step 4: Verify against the domain.**
$x = 9 > 0$, so all original logarithms are defined.

**Answer:** $x = 9$.

### Example 3: Substitution Leading to a Cubic Factorisation (Medium)

Solve for $x$:

$$
(\log_5 x)^2 + \log_5 x + 1 = \frac{7}{\log_5 x - 1}
$$

**Idea / Strategy:** Let $t = \log_5 x$ to clear the fraction and recognize the algebraic identity $(t - 1)(t^2 + t + 1) = t^3 - 1$.

**Step 1: Domain check.**
- Argument: $x > 0$.
- Non-zero denominator: $\log_5 x - 1 \neq 0 \implies \log_5 x \neq 1 \implies x \neq 5$.

**Step 2: Substitute $t = \log_5 x$ ($t \neq 1$).**

$$
t^2 + t + 1 = \frac{7}{t - 1}
$$

Multiply both sides by $(t - 1)$:

$$
(t - 1)(t^2 + t + 1) = 7
$$

$$
t^3 - 1 = 7 \implies t^3 - 8 = 0
$$

**Step 3: Factor the cubic.**

$$
(t - 2)(t^2 + 2t + 4) = 0
$$

For the quadratic factor, $t^2 + 2t + 4 = (t + 1)^2 + 3 \ge 3 > 0$ for all real $t$, so it has no real roots. Thus:

$$
t = 2
$$

**Step 4: Back-substitute and verify.**

$$
\log_5 x = 2 \implies x = 5^2 = 25
$$

Since $x = 25 > 0$ and $x \neq 5$, it is a valid solution.

**Answer:** $x = 25$.

### Example 4: Nested Substitution with Reciprocal Base (Medium-Hard)

Solve for $x$:

$$
2\log_2(\log_2 x) + \log_{1/2}\left(\frac{3}{2} + \log_2 x\right) = 1
$$

**Idea / Strategy:** Convert the base $\frac{1}{2} = 2^{-1}$ to base $2$ using $\log_{a^{-1}} M = -\log_a M$, substitute $t = \log_2 x$, and combine into a single logarithm.

**Step 1: Domain check.**
- $x > 0$
- $\log_2 x > 0 \implies x > 1$
- $\frac{3}{2} + \log_2 x > 0$ (automatically satisfied when $\log_2 x > 0$)
Combined domain: $x > 1$, which means $t = \log_2 x > 0$.

**Step 2: Substitute $t = \log_2 x$ and unify the base.**
Since $\log_{1/2} M = \log_{2^{-1}} M = -\log_2 M$:

$$
2\log_2 t - \log_2\left(\frac{3}{2} + t\right) = 1
$$

**Step 3: Combine into a single logarithm.**

$$
\log_2(t^2) - \log_2\left(\frac{3}{2} + t\right) = 1
$$

$$
\log_2\left(\frac{t^2}{\frac{3}{2} + t}\right) = 1
$$

$$
\frac{2t^2}{3 + 2t} = 2^1 = 2
$$

**Step 4: Solve the quadratic and filter by $t > 0$.**
Divide both sides by $2$:

$$
\frac{t^2}{3 + 2t} = 1 \implies t^2 = 3 + 2t \implies t^2 - 2t - 3 = 0
$$

$$
(t + 1)(t - 3) = 0 \implies t = -1 \text{ or } t = 3
$$

Since $t = \log_2 x > 0$, we reject $t = -1$ and keep $t = 3$:

$$
\log_2 x = 3 \implies x = 2^3 = 8
$$

**Answer:** $x = 8$.

---

## Equations Using the Fundamental Logarithmic Identity

From the definition of a logarithm, raising a base $a$ to the power $\log_a N$ recovers $N$:

$$
a^{\log_a N} = N \quad (a > 0, a \neq 1, N > 0)
$$

When an equation has an exponential term like $4^{\log_2(\ln x)}$ where the outer base ($4$) is a power of the logarithm's base ($2$), rewrite the outer base so that the Fundamental Logarithmic Identity applies directly.

### Example 5: Hybrid Exponential and Natural Logarithm Equation (JEE Level)

Solve for $x$:

$$
4^{\log_2(\ln x)} = \ln x - (\ln x)^2 + 1
$$

**Idea / Strategy:** Check the domain of $\ln x$ inside $\log_2(\ln x)$, rewrite $4^{\log_2(\ln x)}$ as $(\ln x)^2$ using the Fundamental Logarithmic Identity, and solve the resulting quadratic in $\ln x$.

**Step 1: Domain check.**
- $\ln x$ is defined for $x > 0$.
- $\log_2(\ln x)$ requires $\ln x > 0 \implies x > 1$.

**Step 2: Simplify the left-hand side.**

$$
4^{\log_2(\ln x)} = (2^2)^{\log_2(\ln x)} = 2^{2\log_2(\ln x)} = 2^{\log_2\bigl((\ln x)^2\bigr)} = (\ln x)^2
$$

**Step 3: Solve the quadratic equation.**
Substitute back into the original equation:

$$
(\ln x)^2 = \ln x - (\ln x)^2 + 1
$$

$$
2(\ln x)^2 - \ln x - 1 = 0
$$

$$
(2\ln x + 1)(\ln x - 1) = 0
$$

This gives $\ln x = 1$ or $\ln x = -\frac{1}{2}$.

**Step 4: Apply the domain restriction.**
Since we require $\ln x > 0$, we reject $\ln x = -\frac{1}{2}$ and keep $\ln x = 1$:

$$
\ln x = 1 \implies x = e
$$

**Answer:** $x = e$.

---

## Variable Bases and Variable Exponents

Equations where the variable appears in **both the base and the exponent**, or in the **base of a logarithm**, require extra care because special boundary values (such as base $= 1$) can create valid solutions that standard exponent-equating misses, while negative or unit bases must be rejected.

There are three standard patterns:

1. **Equal variable bases:** $f(x)^{g(x)} = f(x)^{h(x)}$ with $f(x) > 0$:
   - Either $f(x) = 1$ (provided $g(x)$ and $h(x)$ are both defined at that $x$),
   - Or $g(x) = h(x)$ (with $f(x) > 0, f(x) \neq 1$).
2. **Variable base and logarithmic exponent:** $x^{E(x)} = R(x)$ with $x > 0$:
   - Take $\log_a$ on both sides (matching the base inside $E(x)$). Note that $t = \log_a x = 0$ (i.e., $x = 1$) automatically emerges as a candidate root!
3. **Variable base inside a logarithm:** $\log_{b(x)} A(x) = c$:
   - Convert to $A(x) = (b(x))^c$, then test every root against $b(x) > 0$, $b(x) \neq 1$, and $A(x) > 0$.

### Example 6: Equation with Variable Base $x - 1$ (JEE Level)

Solve for $x$:

$$
(x - 1)^{\log_2(x^2) - 2\log_x 4} = (x - 1)^7
$$

**Idea / Strategy:** Find the domain of all logarithms and the positive base $x - 1$, check the base $= 1$ case separately, and then equate exponents for $x - 1 \neq 1$.

**Step 1: Domain check.**
- $\log_2(x^2)$ requires $x^2 > 0 \implies x \neq 0$.
- $\log_x 4$ requires $x > 0$ and $x \neq 1$.
- Positive base on the left-hand side requires $x - 1 > 0 \implies x > 1$.
Combined domain: $x > 1$.

**Step 2: Check the special case where the base equals $1$.**
Set $x - 1 = 1 \implies x = 2$.
At $x = 2$, the exponent on the left is $\log_2(4) - 2\log_2(4) = 2 - 4 = -2$, so the equation becomes $1^{-2} = 1^7$, which is $1 = 1$ (true). Thus, $x = 2$ is a valid solution.

**Step 3: Equate exponents for $x > 1, x \neq 2$.**

$$
\log_2(x^2) - 2\log_x 4 = 7
$$

Use $\log_2(x^2) = 2\log_2 x$ and $\log_x 4 = \frac{\log_2 4}{\log_2 x} = \frac{2}{\log_2 x}$:

$$
2\log_2 x - \frac{4}{\log_2 x} = 7
$$

Let $t = \log_2 x$. Since $x > 1$, we have $t > 0$:

$$
2t - \frac{4}{t} = 7 \implies 2t^2 - 7t - 4 = 0
$$

$$
(2t + 1)(t - 4) = 0 \implies t = -\frac{1}{2} \text{ or } t = 4
$$

**Step 4: Filter by $t > 0$ and solve for $x$.**
Since $t > 0$, reject $t = -\frac{1}{2}$ and keep $t = 4$:

$$
\log_2 x = 4 \implies x = 2^4 = 16
$$

**Answer:** $x = 2, 16$.

### Example 7: Taking Logarithms on Both Sides (JEE Level)

Solve for $x$:

$$
x^{\log_3(x^2) + (\log_3 x)^2 - 10} = \frac{1}{x^2}
$$

**Idea / Strategy:** Since $x > 0$ is required for $\log_3 x$, take $\log_3$ on both sides to bring the exponent down, then substitute $t = \log_3 x$.

**Step 1: Domain check.**
For $\log_3 x$ to be defined, we require $x > 0$.

**Step 2: Take $\log_3$ on both sides.**
Using $\log_3(x^k) = k\log_3 x$ and $\frac{1}{x^2} = x^{-2}$:

$$
\bigl(\log_3(x^2) + (\log_3 x)^2 - 10\bigr)\log_3 x = -2\log_3 x
$$

**Step 3: Substitute $t = \log_3 x$ and factor.**
Note that $\log_3(x^2) = 2\log_3 x = 2t$:

$$
(2t + t^2 - 10)t = -2t
$$

$$
t(t^2 + 2t - 10 + 2) = 0
$$

$$
t(t^2 + 2t - 8) = 0
$$

$$
t(t + 4)(t - 2) = 0 \implies t = 0, 2, -4
$$

**Step 4: Back-substitute and verify $x > 0$.**
- $t = 0 \implies \log_3 x = 0 \implies x = 3^0 = 1$
- $t = 2 \implies \log_3 x = 2 \implies x = 3^2 = 9$
- $t = -4 \implies \log_3 x = -4 \implies x = 3^{-4} = \frac{1}{81}$

All three values are strictly positive and satisfy the original equation.

**Answer:** $x = 1, 9, \frac{1}{81}$.

### Example 8: Variable Base Inside a Logarithm (JEE Level)

Solve for $x$:

$$
\log_{x+1}(x^2 + x - 6)^2 = 4
$$

**Idea / Strategy:** Convert to exponential form, factor using the difference of squares $A^2 - B^2 = (A - B)(A + B)$, and strictly reject any root that violates base $> 0$, base $\neq 1$, or argument $> 0$.

**Step 1: Domain check.**
- Base positive: $x + 1 > 0 \implies x > -1$.
- Base not $1$: $x + 1 \neq 1 \implies x \neq 0$.
- Argument positive: $(x^2 + x - 6)^2 > 0 \implies x^2 + x - 6 \neq 0 \implies (x + 3)(x - 2) \neq 0 \implies x \neq -3, 2$.

**Step 2: Convert to exponential form.**

$$
(x^2 + x - 6)^2 = (x + 1)^4 = \bigl((x + 1)^2\bigr)^2 = (x^2 + 2x + 1)^2
$$

**Step 3: Rearrange and factor using $A^2 - B^2 = (A - B)(A + B)$.**

$$
(x^2 + x - 6)^2 - (x^2 + 2x + 1)^2 = 0
$$

$$
\bigl[(x^2 + x - 6) - (x^2 + 2x + 1)\bigr]\bigl[(x^2 + x - 6) + (x^2 + 2x + 1)\bigr] = 0
$$

$$
(-x - 7)(2x^2 + 3x - 5) = 0
$$

Factor $2x^2 + 3x - 5 = (x - 1)(2x + 5)$:

$$
-(x + 7)(x - 1)(2x + 5) = 0
$$

Candidate roots: $x = -7, -\frac{5}{2}, 1$.

**Step 4: Check each candidate against the domain.**
- $x = -7$: base $x + 1 = -6 < 0$ (rejected).
- $x = -\frac{5}{2}$: base $x + 1 = -\frac{3}{2} < 0$ (rejected).
- $x = 1$: base $x + 1 = 2 > 0$ and $\neq 1$; argument $(1 + 1 - 6)^2 = (-4)^2 = 16 > 0$ (accepted).

**Answer:** $x = 1$.

---

## Quick Formula Summary

| Concept | Formula / Equivalence | Condition / Domain |
| :--- | :--- | :--- |
| Definition of logarithm | $\log_a N = x \iff a^x = N$ | $a > 0$, $a \neq 1$, $N > 0$ |
| Fundamental identity | $a^{\log_a N} = N$ | $a > 0$, $a \neq 1$, $N > 0$ |
| Product rule | $\log_a(mn) = \log_a m + \log_a n$ | $m > 0$, $n > 0$, $a > 0$, $a \neq 1$ |
| Quotient rule | $\log_a\left(\frac{m}{n}\right) = \log_a m - \log_a n$ | $m > 0$, $n > 0$, $a > 0$, $a \neq 1$ |
| Power rule | $\log_a(m^k) = k \log_a m$ | $m > 0$, $k \in \mathbb{R}$, $a > 0$, $a \neq 1$ |
| Base-change theorem | $\log_b m = \frac{\log_a m}{\log_a b}$ | $a, b > 0$, $a, b \neq 1$, $m > 0$ |
| Base-power formula | $\log_{a^k} m = \frac{1}{k}\log_a m$ | $a > 0$, $a \neq 1$, $k \neq 0$, $m > 0$ |
| Equal variable-base powers | $f(x)^{g(x)} = f(x)^{h(x)} \implies f(x) = 1 \text{ or } g(x) = h(x)$ | $f(x) > 0$; $g(x), h(x)$ defined |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Forgetting to check domain on the original equation** | Writing $\log(x^2) = 2\log x$ and keeping negative roots like $x = -9$, or accepting $x = -7$ in $\log_{x+1}(x^2 + x - 6)^2 = 4$. | Always enforce argument $> 0$, base $> 0$, and base $\neq 1$ on the **original** equation before simplifying, and re-verify every candidate root. |
| **Missing the base $= 1$ root in $f(x)^{g(x)} = f(x)^{h(x)}$** | Immediately equating $g(x) = h(x)$ in $(x - 1)^{\log_2(x^2) - 2\log_x 4} = (x - 1)^7$ and missing $x = 2$. | Always test $f(x) = 1$ separately (checking that both exponents are defined at that value) before equating $g(x) = h(x)$. |
| **Canceling $\log_a x$ instead of factoring** | Dividing both sides of $(t^2 + 2t - 10)t = -2t$ by $t = \log_3 x$, losing the root $t = 0$ ($x = 1$). | Bring all terms to one side and factor: $t(t^2 + 2t - 8) = 0$, keeping $t = 0$ as a valid root. |
| **Dropping $\log_a x > 0$ constraints in nested logs** | Solving $2\log_2(\log_2 x) + \dots = 1$ and accepting $t = \log_2 x = -1$ ($x = \frac{1}{2}$). | Because $\log_2(\log_2 x)$ requires $\log_2 x > 0$, any negative value of $t = \log_2 x$ is outside the domain and must be rejected. |

---

## Quick Check (Try It Yourself)

1. Solve for $x$: $\log_3\bigl(\log_2(x - 1)\bigr) = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $x - 1 > 0 \implies x > 1$, and $\log_2(x - 1) > 0 \implies x - 1 > 1 \implies x > 2$.

Peel the outer logarithm:

$$\log_2(x - 1) = 3^1 = 3$$

Peel the inner logarithm:

$$x - 1 = 2^3 = 8 \implies x = 9$$

Since $9 > 2$, **$x = 9$** is the solution.

</details>

2. Solve for $x$: $\log_4 x + \log_2 x = 6$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $x > 0$.

Use the base-power formula $\log_4 x = \log_{2^2} x = \frac{1}{2}\log_2 x$:

$$\frac{1}{2}\log_2 x + \log_2 x = 6 \implies \frac{3}{2}\log_2 x = 6 \implies \log_2 x = 4$$

Convert to exponential form:

$$x = 2^4 = 16$$

Since $16 > 0$, **$x = 16$** is the solution.

</details>

3. Solve for $x$: $\log_{x-2}(2x - 3) = 2$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $x - 2 > 0 \implies x > 2$, $x - 2 \neq 1 \implies x \neq 3$, and $2x - 3 > 0 \implies x > \frac{3}{2}$. Combined domain: $x > 2, x \neq 3$.

Convert to exponential form:

$$2x - 3 = (x - 2)^2 = x^2 - 4x + 4$$

$$x^2 - 6x + 7 = 0$$

By the quadratic formula:

$$x = \frac{6 \pm \sqrt{36 - 28}}{2} = 3 \pm \sqrt{2}$$

Check domain: $3 - \sqrt{2} \approx 1.586 < 2$ (rejected, makes base negative), while $3 + \sqrt{2} \approx 4.414 > 2$ and $\neq 3$ (accepted).

Thus, **$x = 3 + \sqrt{2}$**.

</details>

