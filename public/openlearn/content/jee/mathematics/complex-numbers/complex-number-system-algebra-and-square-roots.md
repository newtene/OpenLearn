# Complex Number System, Algebra, and Square Roots

## Introduction

For centuries, equations like $x^2 + 1 = 0$ had no solution because the square of any real number is never negative. Mathematicians resolved this by introducing a new number, $i$ (called **iota**), defined by $i^2 = -1$. Combining real numbers with multiples of $i$ gives us the **complex number system**, which closes algebra under polynomial roots and turns algebraic operations into clean geometric movements on a two-dimensional plane.

Think of a real number as a point on a one-dimensional horizontal line. Multiplying by $i$ steps off that line onto a perpendicular vertical axis, turning a 1D number line into a 2D **Argand plane**. Every complex number is simply a point with two coordinates: one along the real axis and one along the imaginary axis.

**Prerequisites:** Comfort with real-number arithmetic, basic algebraic identities such as $(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)(a + b) = a^2 - b^2$, and solving basic trigonometric equations like $\sin^2 \theta = \sin^2 \alpha$.

---

## The Complex Number System

### Defining a Complex Number and Its Parts

A **complex number** is a point on the Argand plane represented in standard form as:

![Argand diagram showing a complex number z = a + bi on the complex plane with real and imaginary axes](assets/argand-plane.webp)
*Figure: Geometric representation of a complex number z = a + bi as a point on the Argand plane.*

$$
z = a + ib
$$

where $a, b \in \mathbb{R}$ and $i^2 = -1$. Here:
- $a$ is called the **real part** of $z$, denoted by $\operatorname{Re}(z) = a$.
- $b$ is called the **imaginary part** of $z$, denoted by $\operatorname{Im}(z) = b$.

Notice that both $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$ are **real numbers**. For example, if $z = 3 - 4i$, then $\operatorname{Re}(z) = 3$ and $\operatorname{Im}(z) = -4$ (not $-4i$).

Based on the values of $a$ and $b$, a complex number $z = a + ib$ is classified as:
1. **Real**, if $b = 0$ (i.e., $\operatorname{Im}(z) = 0$).
2. **Purely imaginary**, if $a = 0$ (i.e., $\operatorname{Re}(z) = 0$).

A special case is **zero** ($z = 0 = 0 + 0i$). Because both $a = 0$ and $b = 0$, **zero is both real and purely imaginary**.

### The Number System Hierarchy

Every real number $a$ can be written as $a + 0i$, which means the set $\mathbb{R}$ of real numbers is a proper subset of the set $\mathbb{C}$ of complex numbers. The complete number system hierarchy is:

![Nested Venn diagram showing natural numbers inside integers, rationals, real numbers, and complex numbers](assets/number-system-hierarchy.webp)
*Figure: Subset hierarchy of the number system from natural numbers up to complex numbers.*

$$
\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}
$$

where $\mathbb{N}$ denotes natural numbers, $\mathbb{W}$ whole numbers, $\mathbb{Z}$ integers, $\mathbb{Q}$ rational numbers, $\mathbb{R}$ real numbers, and $\mathbb{C}$ complex numbers.

### Powers of Iota ($i$)

The imaginary unit $i$ satisfies $i^2 = -1$. Computing successive integer powers reveals a repeating cycle of length $4$:

- $i^0 = 1$
- $i^1 = i$
- $i^2 = -1$
- $i^3 = i^2 \cdot i = -i$
- $i^4 = (i^2)^2 = (-1)^2 = 1$

Because $i^4 = 1$, any integer power of $i$ depends only on the remainder when the exponent is divided by $4$. For any integer $n$:

$$
i^{4n} = (i^4)^n = 1^n = 1
$$

$$
i^{4n+1} = i^{4n} \cdot i = 1 \cdot i = i
$$

$$
i^{4n-1} = \frac{i^{4n}}{i} = \frac{1}{i} = \frac{i}{i^2} = -i
$$

$$
i^{-4n} = \frac{1}{i^{4n}} = \frac{1}{1} = 1
$$

### Non-Existence of Inequalities and Sum-of-Squares Trap

Two foundational rules separate complex numbers from real numbers:

1. **Inequalities are not defined for imaginary numbers.** There is no meaning in saying an imaginary number is positive or negative. Statements like $i > 0$ or $4 + 2i < 2 + 4i$ are mathematically meaningless. You can only compare real numbers (such as $|z_1| < |z_2|$ or $\operatorname{Re}(z_1) > \operatorname{Re}(z_2)$).
2. **Zero sum of squares does not force each term to be zero.** In real numbers, $a^2 + b^2 = 0 \implies a = 0$ and $b = 0$. In complex numbers, $z_1^2 + z_2^2 = 0$ **does not** imply $z_1 = z_2 = 0$. For instance, if $z_1 = 1$ and $z_2 = i$, then $z_1^2 + z_2^2 = 1^2 + i^2 = 1 - 1 = 0$, even though neither $z_1$ nor $z_2$ is zero.

### Example 1: Identifying Valid Relations for Powers of $i$

If $n$ is a positive integer, which of the following relations is false?
(A) $i^{4n} = 1$
(B) $i^{4n-1} = i$
(C) $i^{4n+1} = i$
(D) $i^{-4n} = 1$

**Idea / Strategy:** Reduce each power using the fundamental property $i^4 = 1$ and $i^2 = -1$.

**Solution:**
Let us check each option for a positive integer $n$:
- **(A):** $i^{4n} = (i^4)^n = 1^n = 1$ (True).
- **(B):** $i^{4n-1} = i^{4n} \cdot i^{-1} = 1 \cdot \frac{1}{i} = \frac{i}{i^2} = \frac{i}{-1} = -i \neq i$ (False).
- **(C):** $i^{4n+1} = i^{4n} \cdot i = 1 \cdot i = i$ (True).
- **(D):** $i^{-4n} = \frac{1}{i^{4n}} = \frac{1}{1} = 1$ (True).

Therefore, the false relation is **(B)**.

### Example 2: Evaluating a Long Sum of Consecutive Powers of $i$

If $i^2 = -1$, find the value of $\sum_{n=1}^{200} i^n$.
(A) $50$
(B) $-50$
(C) $0$
(D) $100$

**Idea / Strategy:** Notice that the terms form a geometric progression with first term $i$ and common ratio $i$. Use the geometric series sum formula, and verify that $200$ is a multiple of $4$.

**Solution:**
Expanding the summation:

$$
\sum_{n=1}^{200} i^n = i + i^2 + i^3 + \dots + i^{200}
$$

Using the sum of a geometric progression $S_N = \frac{a(1 - r^N)}{1 - r}$ with $a = i$, $r = i$, and $N = 200$:

$$
\sum_{n=1}^{200} i^n = \frac{i(1 - i^{200})}{1 - i}
$$

Since $200 = 4 \times 50$, we have $i^{200} = (i^4)^{50} = 1^{50} = 1$. Substituting this in:

$$
\sum_{n=1}^{200} i^n = \frac{i(1 - 1)}{1 - i} = 0
$$

*(Alternative check: Every $4$ consecutive powers of $i$ sum to $i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0$. Since $200$ terms split into $50$ complete blocks of $4$, the total sum is $0$.)*

Therefore, the correct option is **(C)**.

---

## Algebraic Operations on Complex Numbers

In performing algebraic operations with complex numbers, we proceed just as in the algebra of real numbers, replacing $i^2$ by $-1$ whenever it occurs. Let $z_1 = a + bi$ and $z_2 = c + di$, where $a, b, c, d \in \mathbb{R}$.

### Equality of Two Complex Numbers

Two complex numbers are equal if and only if their real parts are equal and their imaginary parts are equal:

$$
a + bi = c + di \iff a = c \text{ and } b = d
$$

*(Why? If $a + bi = c + di$, then $(a - c) = (d - b)i$. If $d - b \neq 0$, then $i = \frac{a - c}{d - b}$ would be a real number, which is impossible since $i^2 = -1$. Thus $d - b = 0$ and $a - c = 0$.)*

### Addition and Subtraction of Complex Numbers

We combine real parts with real parts and imaginary parts with imaginary parts:

![Parallelogram rule for adding two complex numbers on the Argand plane](assets/complex-addition.webp)
*Figure: Addition of two complex numbers on the Argand plane.*

$$
(a + bi) + (c + di) = (a + c) + (b + d)i
$$

$$
(a + bi) - (c + di) = (a - c) + (b - d)i
$$

### Multiplication of Complex Numbers

Expand using the distributive law and substitute $i^2 = -1$:

$$
(a + bi)(c + di) = ac + adi + bci + bdi^2 = (ac - bd) + (ad + bc)i
$$

### Division of Complex Numbers

To express $\frac{a + bi}{c + di}$ (where $c + di \neq 0$, i.e., $c^2 + d^2 \neq 0$) in standard $x + iy$ form, multiply both the numerator and the denominator by $c - di$ (the conjugate of the denominator) to eliminate $i$ from the denominator:

$$
\frac{a + bi}{c + di} = \frac{a + bi}{c + di} \cdot \frac{c - di}{c - di} = \frac{ac - adi + bci - bdi^2}{c^2 - d^2 i^2}
$$

Using $i^2 = -1$, the denominator becomes $c^2 + d^2$ (a positive real number):

$$
\frac{a + bi}{c + di} = \frac{(ac + bd) + (bc - ad)i}{c^2 + d^2} = \frac{ac + bd}{c^2 + d^2} + \frac{bc - ad}{c^2 + d^2}i
$$

### Example 3: Solving for Real Unknowns via Complex Division

If $(x + iy)(2 - 3i) = 4 + i$ (where $x, y \in \mathbb{R}$), find $x$ and $y$.
(A) $x = -\frac{14}{3}, y = \frac{5}{13}$
(B) $x = \frac{5}{13}, y = \frac{14}{13}$
(C) $x = \frac{14}{13}, y = \frac{5}{13}$
(D) $x = \frac{5}{13}, y = -\frac{14}{13}$

**Idea / Strategy:** Isolate $x + iy$ by dividing both sides by $2 - 3i$, then rationalize the denominator by multiplying top and bottom by $2 + 3i$, and finally equate real and imaginary parts.

**Solution:**
Dividing both sides by $2 - 3i$:

$$
x + iy = \frac{4 + i}{2 - 3i}
$$

Multiply numerator and denominator by $2 + 3i$:

$$
x + iy = \frac{(4 + i)(2 + 3i)}{(2 - 3i)(2 + 3i)}
$$

Expand the numerator and denominator (noting $(2 - 3i)(2 + 3i) = 2^2 - (3i)^2 = 4 + 9 = 13$):

$$
x + iy = \frac{8 + 12i + 2i + 3i^2}{13} = \frac{8 + 14i - 3}{13} = \frac{5 + 14i}{13} = \frac{5}{13} + \frac{14}{13}i
$$

Equating real and imaginary parts (since $x, y \in \mathbb{R}$):

$$
x = \frac{5}{13}, \quad y = \frac{14}{13}
$$

Therefore, the correct option is **(B)**.

### Example 4: Simplifying a Rational Expression to Cartesian Form

Write $\frac{1 + 7i}{(2 - i)^2}$ in standard Cartesian form $a + ib$.
(A) $1 + i$
(B) $-1 - i$
(C) $-1 + i$
(D) $1 - i$

**Idea / Strategy:** First expand the denominator $(2 - i)^2$ into standard $a + ib$ form, then multiply numerator and denominator by its conjugate to clear $i$ from the denominator.

**Solution:**
Let $z = \frac{1 + 7i}{(2 - i)^2}$. Expanding the denominator:

$$
(2 - i)^2 = 4 - 4i + i^2 = 4 - 4i - 1 = 3 - 4i
$$

So:

$$
z = \frac{1 + 7i}{3 - 4i}
$$

Multiply numerator and denominator by $3 + 4i$:

$$
z = \frac{(1 + 7i)(3 + 4i)}{(3 - 4i)(3 + 4i)} = \frac{3 + 4i + 21i + 28i^2}{3^2 + 4^2}
$$

Since $i^2 = -1$:

$$
z = \frac{3 + 25i - 28}{9 + 16} = \frac{-25 + 25i}{25} = -1 + i
$$

Therefore, the correct option is **(C)**.

### Example 5: Condition for a Complex Quotient to Be Purely Imaginary

The complex number $\frac{3 + 2i \sin \theta}{1 - 2i \sin \theta}$ will be purely imaginary if $\theta =$
(A) $2n\pi \pm \frac{\pi}{3}, \, n \in \mathbb{Z}$
(B) $n\pi + \frac{\pi}{3}, \, n \in \mathbb{Z}$
(C) $n\pi \pm \frac{\pi}{3}, \, n \in \mathbb{Z}$
(D) None of these

**Idea / Strategy:** Convert the quotient into standard $a + ib$ form by multiplying numerator and denominator by $1 + 2i \sin\theta$. Assuming $\theta$ is real, a complex number is purely imaginary when its real part equals zero.

**Solution:**
Multiply numerator and denominator by $1 + 2i \sin \theta$ (note that the denominator $1 + 4\sin^2\theta \ge 1 > 0$ for all real $\theta$, so it is never zero):

$$
\frac{3 + 2i \sin \theta}{1 - 2i \sin \theta} \cdot \frac{1 + 2i \sin \theta}{1 + 2i \sin \theta} = \frac{3 + 6i \sin \theta + 2i \sin \theta + 4i^2 \sin^2 \theta}{1 - 4i^2 \sin^2 \theta}
$$

Using $i^2 = -1$:

$$
= \frac{(3 - 4\sin^2 \theta) + 8i \sin \theta}{1 + 4\sin^2 \theta} = \frac{3 - 4\sin^2 \theta}{1 + 4\sin^2 \theta} + i\left(\frac{8\sin \theta}{1 + 4\sin^2 \theta}\right)
$$

For this number to be **purely imaginary**, its real part must vanish (with $\theta \in \mathbb{R}$):

$$
\frac{3 - 4\sin^2 \theta}{1 + 4\sin^2 \theta} = 0 \implies 3 - 4\sin^2 \theta = 0
$$

$$
\sin^2 \theta = \frac{3}{4} = \left(\frac{\sqrt{3}}{2}\right)^2 = \sin^2 \left(\frac{\pi}{3}\right)
$$

The general solution for $\sin^2 \theta = \sin^2 \alpha$ is $\theta = n\pi \pm \alpha$, so:

$$
\theta = n\pi \pm \frac{\pi}{3}, \quad n \in \mathbb{Z}
$$

*(Domain check: At $\theta = n\pi \pm \frac{\pi}{3}$, $\sin\theta = \pm\frac{\sqrt{3}}{2} \neq 0$, so the imaginary part $\frac{8\sin\theta}{1+4\sin^2\theta}$ is nonzero, confirming the number is purely imaginary and not $0$.)*

Therefore, the correct option is **(C)**.

---

## Square Root of a Complex Number

Suppose we want to find the square root of a complex number $x + iy$, where $x, y \in \mathbb{R}$. Let its square root be $\pm(a + ib)$, where $a, b \in \mathbb{R}$:

$$
\sqrt{x + iy} = \pm(a + ib)
$$

Squaring both sides gives:

$$
x + iy = (a + ib)^2 = (a^2 - b^2) + 2abi
$$

Equating real and imaginary parts (since $x, y, a, b \in \mathbb{R}$):

$$
x = a^2 - b^2 \quad \text{...(i)}
$$

$$
y = 2ab \quad \text{...(ii)}
$$

To solve for $a$ and $b$ cleanly without getting stuck in a quartic equation, use the algebraic identity:

$$
(a^2 + b^2)^2 = (a^2 - b^2)^2 + 4a^2 b^2 = x^2 + y^2
$$

Since $a, b \in \mathbb{R}$, we have $a^2 + b^2 \ge 0$ (and $a^2 + b^2 > 0$ whenever $x + iy \neq 0$), so taking the positive square root yields:

$$
a^2 + b^2 = \sqrt{x^2 + y^2} \quad \text{...(iii)}
$$

Now adding and subtracting equations (i) and (iii) gives $a^2$ and $b^2$:

$$
a^2 = \frac{\sqrt{x^2 + y^2} + x}{2}, \qquad b^2 = \frac{\sqrt{x^2 + y^2} - x}{2}
$$

Finally, equation (ii) ($y = 2ab$) tells us how to pair the signs of $a$ and $b$:
- If $y > 0$, then $ab > 0$, so $a$ and $b$ have the **same sign** (both positive or both negative).
- If $y < 0$, then $ab < 0$, so $a$ and $b$ have **opposite signs** (one positive, one negative).

### Example 6: Finding the Square Root of $5 + 12i$

Find the square root of $5 + 12i$.

**Idea / Strategy:** Set $\sqrt{5 + 12i} = a + ib$ with $a, b \in \mathbb{R}$, square both sides to get $a^2 - b^2$ and $2ab$, compute $a^2 + b^2$ using $(a^2 + b^2)^2 = (a^2 - b^2)^2 + 4a^2 b^2$, and use the sign of $2ab$ to pair $a$ and $b$.

**Solution:**
Let $a + ib = \sqrt{5 + 12i}$, where $a, b \in \mathbb{R}$. Squaring both sides:

$$
5 + 12i = (a + ib)^2 = (a^2 - b^2) + 2iab
$$

Equating real and imaginary parts:

$$
a^2 - b^2 = 5 \quad \text{...(i)}
$$

$$
2ab = 12 \quad \text{...(ii)}
$$

Now compute $(a^2 + b^2)^2$:

$$
(a^2 + b^2)^2 = (a^2 - b^2)^2 + 4a^2 b^2 = 5^2 + 12^2 = 25 + 144 = 169
$$

Since $a^2 + b^2 > 0$:

$$
a^2 + b^2 = 13 \quad \text{...(iii)}
$$

Solving equations (i) and (iii) together:
- Adding (i) and (iii): $2a^2 = 18 \implies a^2 = 9 \implies a = \pm 3$.
- Subtracting (i) from (iii): $2b^2 = 8 \implies b^2 = 4 \implies b = \pm 2$.

From equation (ii), $2ab = 12 > 0$, which means $a$ and $b$ must have the **same sign**:
- Either $a = 3, b = 2$,
- Or $a = -3, b = -2$.

Hence:

$$
\sqrt{5 + 12i} = \pm(3 + 2i)
$$

*(Verification: $(3 + 2i)^2 = 9 + 12i + 4i^2 = 9 - 4 + 12i = 5 + 12i$.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Standard Form | $z = a + ib$, $\operatorname{Re}(z) = a$, $\operatorname{Im}(z) = b$ | $a, b \in \mathbb{R}$, $i^2 = -1$ |
| Real / Purely Imaginary | Real: $b = 0$; Purely imaginary: $a = 0$ | $0 = 0 + 0i$ is both |
| Number System Hierarchy | $\mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \subset \mathbb{C}$ | $\mathbb{R}$ is a proper subset of $\mathbb{C}$ |
| Powers of $i$ | $i^{4n} = 1$, $i^{4n+1} = i$, $i^{4n+2} = -1$, $i^{4n-1} = -i$, $i^{-4n} = 1$ | $n \in \mathbb{Z}$ |
| Equality | $a + bi = c + di \iff a = c$ and $b = d$ | $a, b, c, d \in \mathbb{R}$ |
| Addition & Subtraction | $(a + bi) \pm (c + di) = (a \pm c) + (b \pm d)i$ | $a, b, c, d \in \mathbb{R}$ |
| Multiplication | $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$ | $a, b, c, d \in \mathbb{R}$ |
| Division | $\frac{a + bi}{c + di} = \frac{ac + bd}{c^2 + d^2} + \frac{bc - ad}{c^2 + d^2}i$ | $c + di \neq 0$ ($c^2 + d^2 \neq 0$) |
| Square Root $\sqrt{x + iy}$ | $\pm(a + ib)$ with $a^2 - b^2 = x$, $2ab = y$, $a^2 + b^2 = \sqrt{x^2 + y^2}$ | $x, y, a, b \in \mathbb{R}$; sign of $a, b$ matches sign of $y$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| Writing $\operatorname{Im}(3 + 4i) = 4i$. | $\operatorname{Im}(3 + 4i) = 4$. Both $\operatorname{Re}(z)$ and $\operatorname{Im}(z)$ are **real numbers** without $i$. |
| Comparing imaginary numbers with inequalities, such as $2 + 3i > 1 + 2i$ or $i > 0$. | Inequalities are **not defined** for imaginary numbers; only real quantities (like $\operatorname{Re}(z)$ or $\operatorname{Im}(z)$) can be compared. |
| Assuming $z_1^2 + z_2^2 = 0 \implies z_1 = z_2 = 0$ for complex numbers. | That holds only when $z_1, z_2 \in \mathbb{R}$. In $\mathbb{C}$, $1^2 + i^2 = 0$ even though $1 \neq 0$ and $i \neq 0$. |
| Pairing all four sign combinations $\pm 3 \pm 2i$ when taking $\sqrt{5 + 12i}$. | Check the sign of $2ab = y$: if $y > 0$, $a$ and $b$ have the same sign ($\pm(3 + 2i)$); if $y < 0$, they have opposite signs. |

---

## Quick Check (Try It Yourself)

1. Evaluate $i^{4n+3} + i^{4n+1} + i^{-4n}$ for any positive integer $n$.

<details>
<summary>Show Answer & Explanation</summary>

Using $i^{4n} = 1$, $i^{4n+1} = i$, $i^{4n+3} = i^3 = -i$, and $i^{-4n} = 1$:

$$i^{4n+3} + i^{4n+1} + i^{-4n} = -i + i + 1 = 1$$

</details>

2. Find the real values of $x$ and $y$ if $\frac{x + iy}{1 + i} = 2 - 3i$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply both sides by $1 + i$:

$$x + iy = (2 - 3i)(1 + i) = 2 + 2i - 3i - 3i^2 = 2 - i + 3 = 5 - i$$

Equating real and imaginary parts gives $x = 5$ and $y = -1$.

</details>

3. Find the square roots of $3 - 4i$.

<details>
<summary>Show Answer & Explanation</summary>

Let $\sqrt{3 - 4i} = a + ib$ with $a, b \in \mathbb{R}$. Squaring both sides gives:

$$a^2 - b^2 = 3, \qquad 2ab = -4$$

Then $(a^2 + b^2)^2 = 3^2 + (-4)^2 = 9 + 16 = 25 \implies a^2 + b^2 = 5$.

Adding and subtracting $a^2 - b^2 = 3$ and $a^2 + b^2 = 5$:
- $2a^2 = 8 \implies a^2 = 4 \implies a = \pm 2$
- $2b^2 = 2 \implies b^2 = 1 \implies b = \pm 1$

Since $2ab = -4 < 0$, $a$ and $b$ have opposite signs. Thus:

$$\sqrt{3 - 4i} = \pm(2 - i)$$

</details>

