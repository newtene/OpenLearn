# Harmonic Progression

## Introduction

Suppose you drive from City A to City B at $40\text{ km/h}$ and return along the same route at $60\text{ km/h}$. Your average speed for the round trip is not the arithmetic mean $50\text{ km/h}$, because you spend more time driving at the slower speed. Instead, the average speed is $48\text{ km/h}$ a value governed by **reciprocals**. Whenever a problem involves rates, speeds, electrical resistances in parallel, or reciprocals of evenly spaced quantities, **Harmonic Progression (H.P.)** appears naturally.

In JEE Mathematics, Harmonic Progression is the third fundamental progression alongside Arithmetic Progression (A.P.) and Geometric Progression (G.P.). The core idea is remarkably simple: an H.P. is just an A.P. turned upside down.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The definition, $n$-th term formula $T_n = a + (n - 1)d$, and symmetric term selection ($a - d, a, a + d$) of an **Arithmetic Progression (A.P.)**.
- Basic algebraic manipulation of fractions and proportions.

---

## Definition and General Form of a Harmonic Progression

A sequence of non-zero numbers $a_1, a_2, a_3, \dots, a_n$ is said to be in **Harmonic Progression (H.P.)** if the sequence of their reciprocals:

$$
\frac{1}{a_1}, \frac{1}{a_2}, \frac{1}{a_3}, \dots, \frac{1}{a_n}
$$

is in **Arithmetic Progression (A.P.)**.

### Deriving the General Form and $n$-th Term

Let the corresponding A.P. of reciprocals have first term $a$ and common difference $d$. Then the terms of the A.P. are:

$$
a, \quad a + d, \quad a + 2d, \quad \dots, \quad a + (n - 1)d
$$

Taking the reciprocal of each term gives the **general form of an H.P.**:

$$
\frac{1}{a}, \quad \frac{1}{a + d}, \quad \frac{1}{a + 2d}, \quad \dots, \quad \frac{1}{a + (n - 1)d}
$$

Therefore, the **$n$-th term** ($T_n$) of this H.P. is:

$$
T_n = \frac{1}{a + (n - 1)d}
$$

where $a$ is the first term of the **reciprocal A.P.** (so the first term of the H.P. is $\frac{1}{a}$), and $d$ is the common difference of the **reciprocal A.P.**

### Two Crucial Restrictions of an H.P.

1. **No term of any H.P. can be zero.** If any term $a_k$ of an H.P. were $0$, its reciprocal $\frac{1}{a_k} = \frac{1}{0}$ would be undefined, so it could not belong to an A.P. Equivalently, in the general form $\frac{1}{a + (n - 1)d}$, we must always have $a + (n - 1)d \neq 0$ for every term index $n$.
2. **No general formula exists for the sum of $n$ terms of an H.P.** Unlike an A.P. or G.P., there is no closed-form algebraic formula for $S_n = \frac{1}{a} + \frac{1}{a+d} + \dots + \frac{1}{a+(n-1)d}$.

```mermaid
flowchart LR
    A["Given H.P. problem"] --> B["Verify no term is 0"]
    B --> C["Take reciprocals of all terms"]
    C --> D["Solve using A.P. formulas"]
    D --> E["Invert the result back to H.P."]
```

### Example 1: Finding the General Term of a Harmonic Progression

Find the $12$-th term of the Harmonic Progression $1, \frac{1}{4}, \frac{1}{7}, \frac{1}{10}, \dots$

**Idea / Strategy:** Do not try to find a constant difference or ratio directly in the H.P. Instead, take the reciprocals of the given terms to form an A.P., find the $12$-th term of that A.P., and then take its reciprocal.

**Step 1: Convert the H.P. to its corresponding A.P.**
Taking reciprocals of $1, \frac{1}{4}, \frac{1}{7}, \frac{1}{10}, \dots$ gives:

$$
1, 4, 7, 10, \dots
$$

Check the differences between consecutive terms:

$$
4 - 1 = 3, \quad 7 - 4 = 3, \quad 10 - 7 = 3
$$

This is an A.P. with first term $a = 1$ and common difference $d = 3$.

**Step 2: Find the $12$-th term of the A.P.**
Using $T'_n = a + (n - 1)d$ for $n = 12$:

$$
T'_{12} = 1 + (12 - 1)(3) = 1 + 33 = 34
$$

**Step 3: Invert back to get the $12$-th term of the H.P.**
Since $34 \neq 0$, the reciprocal is well-defined:

$$
T_{12} = \frac{1}{34}
$$

### Example 2: Finding Three Numbers in H.P. Given Their Sum and Reciprocal Sum

The sum of three numbers in H.P. is $37$ and the sum of their reciprocals is $\frac{1}{4}$. Find the numbers.

**Idea / Strategy:** When three numbers are in H.P., their reciprocals are in A.P. Choosing symmetric terms $a - d, a, a + d$ for the reciprocal A.P. cancels $d$ immediately when we add the reciprocals.

**Step 1: Set up the three numbers in H.P.**
Let the three numbers in H.P. be:

$$
\frac{1}{a - d}, \quad \frac{1}{a}, \quad \frac{1}{a + d}
$$

where $a - d \neq 0$, $a \neq 0$, and $a + d \neq 0$ (since no term of an H.P. can be zero).

**Step 2: Use the sum of reciprocals to find $a$.**
The reciprocals are $a - d$, $a$, and $a + d$. Their sum is $\frac{1}{4}$:

$$
(a - d) + a + (a + d) = \frac{1}{4}
$$

$$
3a = \frac{1}{4} \implies a = \frac{1}{12}
$$

**Step 3: Use the sum of the three H.P. numbers to find $d$.**
We are given:

$$
\frac{1}{a - d} + \frac{1}{a} + \frac{1}{a + d} = 37
$$

Substitute $a = \frac{1}{12}$:

$$
\frac{1}{\frac{1}{12} - d} + 12 + \frac{1}{\frac{1}{12} + d} = 37
$$

Multiply numerator and denominator of the first and third fractions by $12$, and subtract $12$ from both sides:

$$
\frac{12}{1 - 12d} + \frac{12}{1 + 12d} = 25
$$

Combine the two fractions on the left-hand side:

$$
\frac{12(1 + 12d) + 12(1 - 12d)}{(1 - 12d)(1 + 12d)} = 25
$$

$$
\frac{24}{1 - 144d^2} = 25
$$

Cross-multiply and solve for $d^2$:

$$
1 - 144d^2 = \frac{24}{25}
$$

$$
144d^2 = 1 - \frac{24}{25} = \frac{1}{25}
$$

$$
d^2 = \frac{1}{25 \times 144} \implies d = \pm \frac{1}{60}
$$

**Step 4: Find the reciprocals and invert to get the H.P. numbers.**
For $d = \frac{1}{60}$:

$$
a - d = \frac{1}{12} - \frac{1}{60} = \frac{4}{60} = \frac{1}{15}, \quad a = \frac{1}{12}, \quad a + d = \frac{1}{12} + \frac{1}{60} = \frac{6}{60} = \frac{1}{10}
$$

For $d = -\frac{1}{60}$, the order simply reverses: $\frac{1}{10}, \frac{1}{12}, \frac{1}{15}$. All reciprocals are non-zero.

Taking reciprocals, the three numbers in H.P. are **$15, 12, 10$** or **$10, 12, 15$**.

---

## Three-Term Condition for H.P.

Suppose three non-zero numbers $a, b, c$ are in H.P. By definition, their reciprocals $\frac{1}{a}, \frac{1}{b}, \frac{1}{c}$ are in A.P.

![Graphical computation of the harmonic mean of two numbers](assets/harmonic-mean-graphical.webp)
*Figure: Geometric nomogram illustrating how the harmonic mean of two numbers is obtained by a straight line intersecting three scales.*

In an A.P., the difference between consecutive terms is constant:

$$
\frac{1}{b} - \frac{1}{a} = \frac{1}{c} - \frac{1}{b}
$$

From this single equation, we get two equivalent and widely used forms of the **three-term condition for H.P.**:

### Form 1: Expressing the Middle Term $b$

Rearranging $\frac{1}{b} - \frac{1}{a} = \frac{1}{c} - \frac{1}{b}$:

$$
\frac{2}{b} = \frac{1}{a} + \frac{1}{c} = \frac{a + c}{ac}
$$

Provided $a + c \neq 0$, taking reciprocals gives:

$$
b = \frac{2ac}{a + c}
$$

### Form 2: Ratio Form

Starting again from $\frac{1}{b} - \frac{1}{a} = \frac{1}{c} - \frac{1}{b}$, combine each side over a common denominator:

$$
\frac{a - b}{ab} = \frac{b - c}{bc}
$$

Since $b \neq 0$ (no term of an H.P. can be zero), multiply both sides by $b$:

$$
\frac{a - b}{a} = \frac{b - c}{c}
$$

Assuming $b \neq c$ (so $b - c \neq 0$), rearrange to get:

$$
\frac{a}{c} = \frac{a - b}{b - c}
$$

### Example 3: Finding an Unknown Term Using the Three-Term Condition

If $12, x, 4$ are in Harmonic Progression, find $x$.

**Idea / Strategy:** Apply the three-term condition $b = \frac{2ac}{a + c}$ directly with $a = 12$, $b = x$, and $c = 4$.

**Step 1: Check domain conditions.**
Here $a = 12 \neq 0$, $c = 4 \neq 0$, and $a + c = 16 \neq 0$.

**Step 2: Apply the formula.**

$$
x = \frac{2(12)(4)}{12 + 4} = \frac{96}{16} = 6
$$

**Step 3: Quick verification.**
The reciprocals are $\frac{1}{12}, \frac{1}{6}, \frac{1}{4}$, which equals $\frac{1}{12}, \frac{2}{12}, \frac{3}{12}$ an A.P. with common difference $\frac{1}{12}$. Thus $x = 6$.

### Example 4: Proving Three Quantities Are in H.P. Using Ratios and Law of Proportion

Suppose $a$ is a fixed real number such that:

$$
\frac{a - x}{px} = \frac{a - y}{qy} = \frac{a - z}{rz}
$$

If $p, q, r$ are in A.P., then prove that $x, y, z$ are in H.P.

**Idea / Strategy:** Notice that each numerator $a - x$ divided by $x$ simplifies to $\frac{a}{x} - 1$, which immediately exposes the reciprocals $\frac{1}{x}, \frac{1}{y}, \frac{1}{z}$. Then use the fact that $p - q = q - r$ together with the law of proportion (subtracting numerators and denominators of equal ratios).

**Step 1: Note domain restrictions.**
For the given fractions to be defined, $p, q, r \neq 0$ and $x, y, z \neq 0$. Also assume $a \neq 0$ (if $a = 0$, the ratios give $-\frac{1}{p} = -\frac{1}{q} = -\frac{1}{r}$, forcing $p = q = r$, in which case the relation holds trivially without constraining $x, y, z$).

**Step 2: Rewrite the given equal ratios to isolate $\frac{1}{x}, \frac{1}{y}, \frac{1}{z}$.**
Divide the numerator of each fraction by $x, y, z$ respectively:

$$
\frac{\frac{a}{x} - 1}{p} = \frac{\frac{a}{y} - 1}{q} = \frac{\frac{a}{z} - 1}{r}
$$

**Step 3: Use the A.P. condition on $p, q, r$.**
Since $p, q, r$ are in A.P., we have:

$$
q - p = r - q
$$

Equivalently, let:

$$
p - q = q - r = k
$$

(assuming $p, q, r$ are distinct so $k \neq 0$).

**Step 4: Apply the law of proportion.**
If $\frac{A}{p} = \frac{B}{q} = \frac{C}{r}$, then each ratio is also equal to $\frac{A - B}{p - q}$ and $\frac{B - C}{q - r}$. Applying this to our rewritten ratios:

$$
\frac{\left(\frac{a}{x} - 1\right) - \left(\frac{a}{y} - 1\right)}{p - q} = \frac{\left(\frac{a}{y} - 1\right) - \left(\frac{a}{z} - 1\right)}{q - r}
$$

The $-1$ terms cancel in both numerators, and using $p - q = q - r = k$:

$$
\frac{\frac{a}{x} - \frac{a}{y}}{k} = \frac{\frac{a}{y} - \frac{a}{z}}{k}
$$

**Step 5: Simplify to reach the three-term H.P. condition.**
Multiply both sides by $k \neq 0$ and factor out $a$:

$$
a\left(\frac{1}{x} - \frac{1}{y}\right) = a\left(\frac{1}{y} - \frac{1}{z}\right)
$$

Dividing by $a \neq 0$:

$$
\frac{1}{x} - \frac{1}{y} = \frac{1}{y} - \frac{1}{z} \implies \frac{2}{y} = \frac{1}{x} + \frac{1}{z}
$$

Therefore, $\frac{1}{x}, \frac{1}{y}, \frac{1}{z}$ are in A.P., which proves that **$x, y, z$ are in H.P.**

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Definition of H.P. | $a_1, a_2, \dots, a_n$ in H.P. $\iff \frac{1}{a_1}, \frac{1}{a_2}, \dots, \frac{1}{a_n}$ in A.P. | $a_k \neq 0$ for all $k$ |
| General Form & $n$-th Term | $\frac{1}{a}, \frac{1}{a+d}, \dots, \frac{1}{a+(n-1)d}$; $T_n = \frac{1}{a + (n-1)d}$ | $a + (n-1)d \neq 0$ for all $n$ |
| Sum of $n$ Terms | No general closed-form formula exists | Compute terms individually |
| Three-Term Condition (Mean Form) | $b = \frac{2ac}{a + c}$ | $a, b, c \neq 0$ and $a + c \neq 0$ |
| Three-Term Condition (Ratio Form) | $\frac{a}{c} = \frac{a - b}{b - c}$ | $a, b, c \neq 0$ and $b \neq c$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Applying A.P. sum formulas to H.P.:** Trying to compute $S_n$ of an H.P. by taking $\frac{1}{S'_n}$, where $S'_n$ is the sum of the reciprocal A.P. | **No sum formula exists for H.P.** The reciprocal of a sum is not the sum of reciprocals ($\frac{1}{x + y} \neq \frac{1}{x} + \frac{1}{y}$). |
| **Allowing $0$ as a term in H.P.:** Solving for $n$ or $d$ and accepting a value where $a + (n-1)d = 0$. | **No term of an H.P. can be zero.** Always check that every denominator $a + (n-1)d \neq 0$ and discard any solution that produces a zero term. |
| **Confusing $a$ and $d$ of the H.P. with the A.P.:** Treating the first term of the H.P. itself as $a$ in $\frac{1}{a + (n-1)d}$. | **$a$ and $d$ belong to the reciprocal A.P.** If the H.P. starts with $T_1 = 15$, then $a = \frac{1}{15}$, not $15$. |

---

## Quick Check (Try It Yourself)

1. Find the $8$-th term of the Harmonic Progression $\frac{1}{2}, \frac{1}{5}, \frac{1}{8}, \frac{1}{11}, \dots$

<details>
<summary>Show Answer & Explanation</summary>

Taking reciprocals gives the A.P. $2, 5, 8, 11, \dots$ with first term $a = 2$ and common difference $d = 3$.

The $8$-th term of this A.P. is:

$$
T'_8 = 2 + (8 - 1)(3) = 2 + 21 = 23
$$

Inverting back, the $8$-th term of the H.P. is $\frac{1}{23}$.

</details>

2. If $\frac{1}{4}, x, \frac{1}{10}$ are in Harmonic Progression, find $x$.

<details>
<summary>Show Answer & Explanation</summary>

Using the three-term condition $b = \frac{2ac}{a + c}$ with $a = \frac{1}{4}$ and $c = \frac{1}{10}$:

$$
x = \frac{2\left(\frac{1}{4}\right)\left(\frac{1}{10}\right)}{\frac{1}{4} + \frac{1}{10}} = \frac{\frac{1}{20}}{\frac{7}{20}} = \frac{1}{7}
$$

(Alternatively, the reciprocals $4, \frac{1}{x}, 10$ are in A.P., so $\frac{1}{x} = \frac{4 + 10}{2} = 7 \implies x = \frac{1}{7}$.)

</details>

3. Can $0$ ever be a term of a Harmonic Progression? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

No. If $0$ were a term of an H.P., its reciprocal $\frac{1}{0}$ would have to be a term of the corresponding A.P., which is undefined.

</details>

