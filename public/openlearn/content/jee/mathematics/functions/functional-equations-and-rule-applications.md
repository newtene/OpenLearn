# Functional Equations and Applications of Functional Rules

## Introduction

In earlier sections, you worked with functions given by an explicit formula such as $f(x) = x^2 - 2x + 3$. In JEE Mathematics, however, a function is often hidden inside an equation that relates $f(x)$ to $f\left(\frac{1}{x}\right)$, $f\left(\frac{a}{x}\right)$, or $f\left(\frac{1}{1-x}\right)$. Equations involving unknown functions are called **functional equations**.

![Diagram of a function represented as an input-output machine](assets/function-machine.webp)
*Figure: A function viewed as an input-output machine: a functional equation relates the outputs produced by different inputs.*

Think of a function $f$ as a machine that takes an input and produces an output. Normally, you know the internal rule of the machine and compute outputs. In a functional equation, you are given a relationship between the outputs for two different inputs for example, the output at $x$ and the output at $\frac{1}{x}$ and your job is to reverse-engineer the exact formula for $f(x)$ (or find a specific value such as $f(2)$).

To follow this lesson comfortably, you should be familiar with:
- Domain restrictions (such as avoiding division by zero)
- Solving systems of two or three linear equations by elimination
- Basic algebraic manipulation of rational expressions

---

## Two-Step Involution Replacements ($x \to \frac{1}{x}$ and $x \to \frac{a}{x}$)

![Graph of the reciprocal function y = 1/x](assets/reciprocal-involution.webp)
*Figure: The reciprocal map x -> 1/x is defined for all x != 0 and maps every nonzero real number back to itself in two steps.*

### Intuition and Method

Suppose a functional equation connects $f(x)$ and $f(g(x))$, where $g(x)$ is an **involution** meaning applying $g$ twice brings you right back to $x$:

$$
g(g(x)) = x
$$

Two classic involutions in JEE problems are:
1. $g(x) = \frac{1}{x}$ (for $x \neq 0$), since $\frac{1}{1/x} = x$.
2. $g(x) = \frac{a}{x}$ (for $a \neq 0, x \neq 0$), since $\frac{a}{a/x} = x$.

Because replacing $x$ with $g(x)$ turns $f(x)$ into $f(g(x))$ and turns $f(g(x))$ back into $f(x)$, a single substitution creates a second linear equation in the **same two unknowns** $f(x)$ and $f(g(x))$. Eliminating $f(g(x))$ between the two equations immediately yields $f(x)$.

Always verify **domain invariance** before substituting: if the equation holds for $x \neq 0$, then $\frac{1}{x} \neq 0$ as well, so the replacement $x \to \frac{1}{x}$ is valid across the entire domain. Similarly, if the equation holds for $x > 0$ and $a > 0$, then $\frac{a}{x} > 0$, so $x \to \frac{a}{x}$ stays inside the domain.

### Example 1: Solving a Reciprocal Functional Equation for a Specific Value

Find $f(2)$ if $2f(x) - 3f\left(\frac{1}{x}\right) = x^2$ where $x \neq 0$.

**Idea / Strategy:** Replace $x$ with $\frac{1}{x}$ to generate a second equation in $f(x)$ and $f\left(\frac{1}{x}\right)$, then eliminate $f\left(\frac{1}{x}\right)$ by taking a linear combination.

**Step 1: Write the given equation.**

$$
2f(x) - 3f\left(\frac{1}{x}\right) = x^2 \quad \text{--- (i)}
$$

**Step 2: Apply the replacement $x \to \frac{1}{x}$.**

Since $x \neq 0$, we also have $\frac{1}{x} \neq 0$, so this substitution is valid for all points in the domain:

$$
2f\left(\frac{1}{x}\right) - 3f(x) = \left(\frac{1}{x}\right)^2 = \frac{1}{x^2} \quad \text{--- (ii)}
$$

**Step 3: Eliminate $f\left(\frac{1}{x}\right)$.**

Multiply equation (i) by $2$ and equation (ii) by $3$, then add them together:

$$
2\left[2f(x) - 3f\left(\frac{1}{x}\right)\right] + 3\left[2f\left(\frac{1}{x}\right) - 3f(x)\right] = 2x^2 + \frac{3}{x^2}
$$

$$
4f(x) - 6f\left(\frac{1}{x}\right) + 6f\left(\frac{1}{x}\right) - 9f(x) = 2x^2 + \frac{3}{x^2}
$$

$$
-5f(x) = 2x^2 + \frac{3}{x^2}
$$

$$
f(x) = -\frac{1}{5}\left(2x^2 + \frac{3}{x^2}\right)
$$

**Step 4: Evaluate $f(2)$.**

Substitute $x = 2$ (which satisfies $x \neq 0$):

$$
f(2) = -\frac{1}{5}\left(2(2)^2 + \frac{3}{2^2}\right) = -\frac{1}{5}\left(8 + \frac{3}{4}\right) = -\frac{1}{5}\left(\frac{35}{4}\right) = -\frac{7}{4}
$$

### Example 2: Solving a Scaled Reciprocal Functional Equation on $(0, \infty)$

If $f(x) + 2f\left(\frac{2002}{x}\right) = 3x$ for all $x > 0$, find $f(2)$.

**Idea / Strategy:** Use the involution $x \to \frac{2002}{x}$, which maps $(0, \infty)$ onto $(0, \infty)$, to form a second equation and eliminate $f\left(\frac{2002}{x}\right)$.

**Step 1: Write the given equation.**

$$
f(x) + 2f\left(\frac{2002}{x}\right) = 3x \quad \text{--- (i)}
$$

**Step 2: Apply the replacement $x \to \frac{2002}{x}$.**

Since $x > 0$, we have $\frac{2002}{x} > 0$, so the substitution stays within the domain:

$$
f\left(\frac{2002}{x}\right) + 2f(x) = 3\left(\frac{2002}{x}\right) = \frac{3 \times 2002}{x} \quad \text{--- (ii)}
$$

**Step 3: Eliminate $f\left(\frac{2002}{x}\right)$.**

Multiply equation (ii) by $2$ and subtract equation (i):

$$
2\left[f\left(\frac{2002}{x}\right) + 2f(x)\right] - \left[f(x) + 2f\left(\frac{2002}{x}\right)\right] = \frac{6 \times 2002}{x} - 3x
$$

$$
3f(x) = \frac{12012}{x} - 3x
$$

$$
f(x) = \frac{1}{3}\left(\frac{12012}{x} - 3x\right)
$$

**Step 4: Evaluate $f(2)$.**

Substitute $x = 2 > 0$:

$$
f(2) = \frac{1}{3}\left(\frac{12012}{2} - 3(2)\right) = \frac{1}{3}(6006 - 6) = \frac{6000}{3} = 2000
$$

---

## Three-Step Cyclic Variable Replacement ($x \to \frac{1}{1-x}$)

### Intuition and Algebraic Proof of the Cycle

Not every substitution returns to $x$ in two steps. Consider $g(x) = \frac{1}{1-x}$ for $x \in \mathbb{R} - \{0, 1\}$. If we apply $g$ once, we get $\frac{1}{1-x}$. If we apply it a second time, we get:

$$
g(g(x)) = \frac{1}{1 - \frac{1}{1-x}} = \frac{1}{\frac{(1-x) - 1}{1-x}} = \frac{1-x}{-x} = 1 - \frac{1}{x}
$$

Since this is not $x$, we apply $g$ a third time:

$$
g(g(g(x))) = \frac{1}{1 - \left(1 - \frac{1}{x}\right)} = \frac{1}{\frac{1}{x}} = x
$$

Thus, the transformation $x \to \frac{1}{1-x}$ forms a **3-cycle** on $\mathbb{R} - \{0, 1\}$:

```mermaid
flowchart LR
    A["x"] -->|"Replace x -> 1/(1-x)"| B["1 / (1 - x)"]
    B -->|"Replace x -> 1 - 1/x"| C["1 - 1/x"]
    C -->|"Back to original"| A
```

Because there are three distinct inputs in the cycle, we need **three equations** in the three unknowns $f(x)$, $f\left(\frac{1}{1-x}\right)$, and $f\left(1 - \frac{1}{x}\right)$ to solve for $f(x)$.

### Domain Check for the 3-Cycle

Notice why $x \in \mathbb{R} - \{0, 1\}$ is required:
- $x = 1$ makes $\frac{1}{1-x}$ undefined.
- $x = 0$ makes $1 - \frac{1}{x}$ undefined (and $\frac{1}{1-0} = 1$, which hits the forbidden value $1$).

For any $x \notin \{0, 1\}$, both $\frac{1}{1-x}$ and $1 - \frac{1}{x}$ also belong to $\mathbb{R} - \{0, 1\}$, so all three equations are valid.

### Example 3: Solving a Three-Cycle Functional Equation

Determine all functions $f$ satisfying the functional relation:

$$
f(x) + f\left(\frac{1}{1-x}\right) = \frac{2(1-2x)}{x(1-x)}, \quad \text{where } x \in \mathbb{R} - \{0, 1\}
$$

**Idea / Strategy:** Split the right-hand side into partial fractions first so substitutions stay clean, then generate two more equations using the 3-cycle $x \to \frac{1}{1-x} \to 1 - \frac{1}{x} \to x$ and eliminate the two unwanted terms.

**Step 1: Simplify the right-hand side.**

Rewrite $1 - 2x$ as $(1 - x) - x$:

$$
\frac{2(1-2x)}{x(1-x)} = \frac{2[(1-x) - x]}{x(1-x)} = \frac{2}{x} - \frac{2}{1-x}
$$

So the given equation is:

$$
f(x) + f\left(\frac{1}{1-x}\right) = \frac{2}{x} - \frac{2}{1-x} \quad \text{--- (i)}
$$

**Step 2: Replace $x$ by $\frac{1}{1-x}$ in (i).**

$$
f\left(\frac{1}{1-x}\right) + f\left(\frac{1}{1 - \frac{1}{1-x}}\right) = \frac{2}{\frac{1}{1-x}} - \frac{2}{1 - \frac{1}{1-x}}
$$

Using $1 - \frac{1}{1-x} = \frac{-x}{1-x}$ and $\frac{1}{1 - \frac{1}{1-x}} = 1 - \frac{1}{x}$, simplify the right-hand side:

$$
2(1-x) - \frac{2(1-x)}{-x} = 2 - 2x + \frac{2}{x} - 2 = -2x + \frac{2}{x}
$$

This gives equation (ii):

$$
f\left(\frac{1}{1-x}\right) + f\left(1 - \frac{1}{x}\right) = -2x + \frac{2}{x} \quad \text{--- (ii)}
$$

**Step 3: Replace $x$ by $1 - \frac{1}{x}$ in (i).**

$$
f\left(1 - \frac{1}{x}\right) + f\left(\frac{1}{1 - \left(1 - \frac{1}{x}\right)}\right) = \frac{2}{1 - \frac{1}{x}} - \frac{2}{1 - \left(1 - \frac{1}{x}\right)}
$$

Since $1 - \left(1 - \frac{1}{x}\right) = \frac{1}{x}$, this simplifies to equation (iii):

$$
f\left(1 - \frac{1}{x}\right) + f(x) = \frac{2x}{x-1} - 2x \quad \text{--- (iii)}
$$

**Step 4: Eliminate $f\left(\frac{1}{1-x}\right)$ and $f\left(1 - \frac{1}{x}\right)$.**

Subtract equation (ii) from equation (i):

$$
f(x) - f\left(1 - \frac{1}{x}\right) = \left(\frac{2}{x} - \frac{2}{1-x}\right) - \left(-2x + \frac{2}{x}\right) = 2x - \frac{2}{1-x} \quad \text{--- (iv)}
$$

Now add equation (iii) and equation (iv):

$$
2f(x) = \left(\frac{2x}{x-1} - 2x\right) + \left(2x - \frac{2}{1-x}\right)
$$

Notice that $-\frac{2}{1-x} = +\frac{2}{x-1}$, so:

$$
2f(x) = \frac{2x}{x-1} + \frac{2}{x-1} = \frac{2(x+1)}{x-1}
$$

$$
f(x) = \frac{x+1}{x-1}, \quad x \in \mathbb{R} - \{0, 1\}
$$

---

## Testing Specific Inputs and Identifying Functional Properties

### Intuition and Method

When a functional equation involves two independent variables $x$ and $y$ (such as $f(x+y) = f(x) + f(y)$), or relates $f(x)$ and $f(1/x)$ nonlinearly, you can often uncover key properties such as $f(0)$, odd/even symmetry, or the exact polynomial family by substituting targeted values like $x = 0$, $y = 0$, or $y = -x$.

### Example 4: Determining Parity from an Additive Functional Rule

Identify whether the function satisfying $f(x+y) = f(x) + f(y)$ for all $x, y \in \mathbb{R}$ is odd, even, or neither.

**Idea / Strategy:** First find $f(0)$ by setting $x = y = 0$, then replace $y$ with $-x$ to connect $f(-x)$ to $f(x)$.

**Step 1: Find $f(0)$.**

Replace both $x$ and $y$ by $0$ in $f(x+y) = f(x) + f(y)$:

$$
f(0 + 0) = f(0) + f(0) \implies f(0) = 2f(0) \implies f(0) = 0
$$

**Step 2: Connect $f(x)$ and $f(-x)$.**

Replace $y$ by $-x$ in the given equation:

$$
f(x + (-x)) = f(x) + f(-x) \implies f(0) = f(x) + f(-x)
$$

Since $f(0) = 0$:

$$
f(x) + f(-x) = 0 \implies f(-x) = -f(x)
$$

Hence, $f(x)$ is an **odd function**.

### Example 5: Polynomial Functions Satisfying $f(x) \cdot f\left(\frac{1}{x}\right) = f(x) + f\left(\frac{1}{x}\right)$

State and verify the four polynomial functions that satisfy $f(x) \cdot f\left(\frac{1}{x}\right) = f(x) + f\left(\frac{1}{x}\right)$.

**Idea / Strategy:** Factor the equation by moving all terms to one side and adding $1$, then check constant and non-constant polynomial cases.

**Step 1: Rewrite the functional relation.**

$$
f(x) \cdot f\left(\frac{1}{x}\right) - f(x) - f\left(\frac{1}{x}\right) + 1 = 1
$$

$$
(f(x) - 1)\left(f\left(\frac{1}{x}\right) - 1\right) = 1
$$

**Step 2: Identify the four polynomial solutions.**

From the polynomial properties in the chapter, there are four polynomial functions satisfying this relation:
1. $f(x) = 0$: LHS $= 0 \cdot 0 = 0$, RHS $= 0 + 0 = 0$.
2. $f(x) = 2$: LHS $= 2 \cdot 2 = 4$, RHS $= 2 + 2 = 4$.
3. $f(x) = x^n + 1$ (where $n$ is a positive integer): $(f(x)-1)\left(f\left(\frac{1}{x}\right)-1\right) = x^n \cdot \frac{1}{x^n} = 1$.
4. $f(x) = 1 - x^n$ (where $n$ is a positive integer): $(f(x)-1)\left(f\left(\frac{1}{x}\right)-1\right) = (-x^n)\left(-\frac{1}{x^n}\right) = 1$.

---

## Quick Formula Summary

| Concept | Formula / Substitution | Condition / Domain |
| :--- | :--- | :--- |
| Reciprocal involution | Replace $x \to \frac{1}{x}$ | $x \neq 0$ |
| Scaled reciprocal involution | Replace $x \to \frac{a}{x}$ | $a \neq 0, x \neq 0$ (or $x > 0$ if $a > 0$) |
| 3-step cyclic replacement | $x \to \frac{1}{1-x} \to 1 - \frac{1}{x} \to x$ | $x \in \mathbb{R} - \{0, 1\}$ |
| Additive rule parity check | Set $x = y = 0$, then $y = -x$ | $x, y \in \mathbb{R}$ |
| Reciprocal product-sum polynomials | $f(x) = 0, 2, x^n + 1, 1 - x^n$ | $n \in \mathbb{Z}^+$, $x \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to transform the right-hand side during substitution:**
   - **Wrong:** In $2f(x) - 3f\left(\frac{1}{x}\right) = x^2$, replacing $x \to \frac{1}{x}$ and writing $2f\left(\frac{1}{x}\right) - 3f(x) = x^2$.
   - **Right:** Every $x$ in the equation on both sides must be replaced: $2f\left(\frac{1}{x}\right) - 3f(x) = \frac{1}{x^2}$.

2. **Stopping after two substitutions in a 3-cycle:**
   - **Wrong:** Assuming $x \to \frac{1}{1-x}$ returns to $x$ after two steps.
   - **Right:** Applying $\frac{1}{1-x}$ twice gives $1 - \frac{1}{x}$, not $x$. You must generate three equations and eliminate both $f\left(\frac{1}{1-x}\right)$ and $f\left(1 - \frac{1}{x}\right)$.

3. **Ignoring domain restrictions when evaluating:**
   - **Wrong:** Plugging $x = 0$ or $x = 1$ into $f(x) + f\left(\frac{1}{1-x}\right) = \frac{2(1-2x)}{x(1-x)}$.
   - **Right:** Always check that the target input $x_0$ and every intermediate image under the substitution lie in the stated domain (here $\mathbb{R} - \{0, 1\}$).

---

## Quick Check (Try It Yourself)

**Question 1:** If $2f(x) - 3f\left(\frac{1}{x}\right) = x^2$ for $x \neq 0$, find $f(1)$.

<details>
<summary>Show Answer & Explanation</summary>

Using the derived formula $f(x) = -\frac{1}{5}\left(2x^2 + \frac{3}{x^2}\right)$, substitute $x = 1$:

$$f(1) = -\frac{1}{5}(2(1) + 3(1)) = -\frac{5}{5} = -1$$

Alternatively, plug $x = 1$ directly into the original equation: $2f(1) - 3f(1) = 1^2 \implies -f(1) = 1 \implies f(1) = -1$.

</details>

**Question 2:** In $f(x) + 2f\left(\frac{2002}{x}\right) = 3x$ for $x > 0$, what is the value of $f(1001)$?

<details>
<summary>Show Answer & Explanation</summary>

Using $f(x) = \frac{1}{3}\left(\frac{12012}{x} - 3x\right) = \frac{4004}{x} - x$, substitute $x = 1001$:

$$f(1001) = \frac{4004}{1001} - 1001 = 4 - 1001 = -997$$

</details>

**Question 3:** For $f(x) = \frac{x+1}{x-1}$ ($x \neq 0, 1$), verify that $f(x) + f\left(\frac{1}{1-x}\right) = \frac{2(1-2x)}{x(1-x)}$.

<details>
<summary>Show Answer & Explanation</summary>

First compute $f\left(\frac{1}{1-x}\right)$:

$$f\left(\frac{1}{1-x}\right) = \frac{\frac{1}{1-x} + 1}{\frac{1}{1-x} - 1} = \frac{1 + (1-x)}{1 - (1-x)} = \frac{2-x}{x}$$

Now add $f(x)$ and $f\left(\frac{1}{1-x}\right)$:

$$\frac{x+1}{x-1} + \frac{2-x}{x} = \frac{x(x+1) + (2-x)(x-1)}{x(x-1)} = \frac{x^2 + x + 3x - 2 - x^2}{x(x-1)} = \frac{4x - 2}{x(x-1)}$$

Factor out $-2$ from the numerator and $-1$ from $(x-1)$ in the denominator:

$$\frac{4x - 2}{x(x-1)} = \frac{-2(1 - 2x)}{-x(1 - x)} = \frac{2(1 - 2x)}{x(1 - x)}$$

</details>

