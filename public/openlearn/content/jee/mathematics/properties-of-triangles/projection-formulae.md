# Projection Formulae

## Introduction

When solving triangles in JEE Mathematics, you often know two sides and two angles or a mix of sides and cosines of angles and need to relate them to the third side. While the Cosine Formulae involve squares of sides ($a^2, b^2, c^2$), the **Projection Formulae** give a **linear** relationship between the three sides $a, b, c$ and the cosines of the angles $A, B, C$.

Think of the intuition like casting shadows on the ground. Imagine side $BC$ (of length $a$) lying flat on the ground, with vertex $A$ above it. If the sun shines straight down from directly overhead, side $AB$ (length $c$) casts a shadow of length $c \cos B$ from $B$ toward $C$, and side $AC$ (length $b$) casts a shadow of length $b \cos C$ from $C$ toward $B$. Together, those two shadows cover the entire base $BC$ of length $a$.

**Prerequisites:**
Before working through this lesson, you should be comfortable with:
- Standard triangle notation: in $\triangle ABC$, angles $A, B, C$ satisfy $A + B + C = 180^\circ$ ($\pi$ radians), and the sides opposite to them are $a, b, c$ respectively.
- Right-triangle trigonometry ($\cos \theta = \frac{\text{adjacent}}{\text{hypotenuse}}$) and supplementary angle identities ($\cos(180^\circ - \theta) = -\cos \theta$).
- Basic trigonometric identities, especially the half-angle identity $\cos^2 \frac{\theta}{2} = \frac{1 + \cos \theta}{2}$.
- The Sine Formulae and Cosine Formulae for a triangle.

---

## The Three Projection Formulae

In any triangle $ABC$ with sides $a, b, c$ opposite to angles $A, B, C$ respectively, the three **Projection Formulae** are:

![Triangle diagram illustrating the orthogonal projection of two sides onto the base](assets/projection-formula-triangle.webp)
*Figure: Dropping a perpendicular onto the base splits the base into the orthogonal projections of the other two sides.*

1. $a = b \cos C + c \cos B$
2. $b = c \cos A + a \cos C$
3. $c = a \cos B + b \cos A$

Each formula expresses one side of the triangle as the sum of the orthogonal projections of the other two sides onto it.

### Step-by-Step Geometric Proof

We will prove the first formula, $a = b \cos C + c \cos B$. The other two follow identically by cyclically permuting $(a, b, c)$ and $(A, B, C)$.

Drop a perpendicular $AD$ from vertex $A$ to the line containing side $BC$. Depending on the angles $B$ and $C$, there are three possible cases:

| Case | Triangle Type | Position of Foot $D$ | Algebraic Relation |
| :--- | :--- | :--- | :--- |
| Case 1 | $B < 90^\circ$ and $C < 90^\circ$ | $D$ lies strictly between $B$ and $C$ | $BC = BD + DC$ |
| Case 2 | $B = 90^\circ$ (or $C = 90^\circ$) | $D$ coincides with $B$ (or $C$) | $BC = DC$ (since $BD = 0$) |
| Case 3 | $B > 90^\circ$ (or $C > 90^\circ$) | $D$ lies on $CB$ extended beyond $B$ | $BC = DC - DB$ |

**Case 1: Both $B$ and $C$ are acute angles ($B < 90^\circ, C < 90^\circ$)**

In the right-angled triangle $ABD$:

$$
\cos B = \frac{BD}{AB} = \frac{BD}{c} \implies BD = c \cos B
$$

In the right-angled triangle $ACD$:

$$
\cos C = \frac{DC}{AC} = \frac{DC}{b} \implies DC = b \cos C
$$

Since $D$ lies on segment $BC$:

$$
a = BC = BD + DC = c \cos B + b \cos C
$$

**Case 2: One base angle is a right angle (say $B = 90^\circ$)**

Here, $AD$ coincides with $AB$, so $D = B$ and $\cos B = \cos 90^\circ = 0$. In right-angled $\triangle ABC$:

$$
\cos C = \frac{BC}{AC} = \frac{a}{b} \implies b \cos C = a
$$

Adding $c \cos B = c(0) = 0$ gives:

$$
a = b \cos C + c \cos B
$$

**Case 3: One base angle is obtuse (say $B > 90^\circ$)**

When $B > 90^\circ$, the perpendicular $AD$ falls outside segment $BC$, on $CB$ extended past $B$. Thus, $C$ is acute, and:

$$
a = BC = DC - DB
$$

In right-angled $\triangle ACD$, $DC = b \cos C$. In right-angled $\triangle ABD$, the interior angle at $B$ is $\angle ABD = 180^\circ - B$, so:

$$
DB = c \cos(180^\circ - B) = -c \cos B
$$

Substituting $DC$ and $DB$ into $a = DC - DB$:

$$
a = b \cos C - (-c \cos B) = b \cos C + c \cos B
$$

Thus, in all triangles (acute, right, or obtuse), $b \cos C + c \cos B = a$ holds unconditionally.

### Algebraic Verification via Cosine Formulae

You can also verify the Projection Formulae directly from the Cosine Formulae:

$$
\cos B = \frac{c^2 + a^2 - b^2}{2ca}, \qquad \cos C = \frac{a^2 + b^2 - c^2}{2ab}
$$

Substitute these into $b \cos C + c \cos B$:

$$
b \cos C + c \cos B = b \left(\frac{a^2 + b^2 - c^2}{2ab}\right) + c \left(\frac{c^2 + a^2 - b^2}{2ca}\right)
$$

Cancel $b$ in the first term and $c$ in the second term (valid since $a, b, c > 0$ in any non-degenerate triangle):

$$
= \frac{a^2 + b^2 - c^2}{2a} + \frac{c^2 + a^2 - b^2}{2a} = \frac{2a^2}{2a} = a
$$

```mermaid
flowchart TD
    A["Triangle Problem Relating Sides & Cosines"] --> B{"Are side lengths squared (a^2, b^2, c^2)?"}
    B -- Yes --> C["Use Cosine Formulae"]
    B -- No --> D{"Linear in a, b, c with cos A, cos B, cos C?"}
    D -- Yes --> E["Use Projection Formulae"]
    D -- No --> F["Consider Sine Formulae or Half-Angle Formulae"]
```

### Example 1: Finding a Side Directly Using the Projection Formula (Easy)

In $\triangle ABC$, given $b = 14$, $c = 15$, $\cos B = \frac{33}{65}$, and $\cos C = \frac{5}{13}$, find the length of side $a$.

**Idea / Strategy:**
We are given two sides ($b, c$) and the cosines of their opposite angles ($\cos B, \cos C$). The projection formula $a = b \cos C + c \cos B$ computes $a$ directly in one line without needing to find angle $A$ or use the cosine rule.

**Solution:**
First, check domain validity: $\left|\frac{33}{65}\right| < 1$ and $\left|\frac{5}{13}\right| < 1$, and both $b, c > 0$.

Apply the projection formula for side $a$:

$$
a = b \cos C + c \cos B
$$

Substitute the given values:

$$
a = 14 \left(\frac{5}{13}\right) + 15 \left(\frac{33}{65}\right)
$$

Simplify each term:

$$
a = \frac{70}{13} + \frac{3 \times 33}{13} = \frac{70}{13} + \frac{99}{13} = \frac{169}{13} = 13
$$

Check the triangle inequality for sides $13, 14, 15$: $13 + 14 = 27 > 15$, so a valid triangle exists.

Therefore, $a = 13$.

### Example 2: Simplifying a Symmetric Triangle Expression (Medium)

In any $\triangle ABC$, prove that:

$$
(b + c) \cos A + (c + a) \cos B + (a + b) \cos C = a + b + c
$$

**Idea / Strategy:**
Expand the left-hand side and regroup terms into pairs that match the three projection formulae: $(b \cos C + c \cos B)$, $(c \cos A + a \cos C)$, and $(a \cos B + b \cos A)$.

**Solution:**
Start with the left-hand side (LHS):

$$
\text{LHS} = (b + c) \cos A + (c + a) \cos B + (a + b) \cos C
$$

Distribute the cosines across the parentheses:

$$
\text{LHS} = b \cos A + c \cos A + c \cos B + a \cos B + a \cos C + b \cos C
$$

Regroup the six terms into three pairs by matching complementary sides and angles:

$$
\text{LHS} = (b \cos C + c \cos B) + (c \cos A + a \cos C) + (a \cos B + b \cos A)
$$

Apply the three projection formulae:
- $b \cos C + c \cos B = a$
- $c \cos A + a \cos C = b$
- $a \cos B + b \cos A = c$

Substitute these back:

$$
\text{LHS} = a + b + c = \text{RHS}
$$

Hence proved.

### Example 3: Proving Sides Are in Arithmetic Progression (JEE Level)

In a $\triangle ABC$, if

$$
c \cos^2 \frac{A}{2} + a \cos^2 \frac{C}{2} = \frac{3b}{2}
$$

then show that $a, b, c$ are in Arithmetic Progression (A.P.).

**Idea / Strategy:**
Whenever you see $\cos^2 \frac{A}{2}$ or $\cos^2 \frac{C}{2}$ paired linearly with sides $c$ and $a$, convert the squared half-angle cosines into $\cos A$ and $\cos C$ using $\cos^2 \frac{\theta}{2} = \frac{1 + \cos \theta}{2}$. This reveals the projection expression $c \cos A + a \cos C = b$.

**Solution:**
Use the half-angle identity $\cos^2 \frac{\theta}{2} = \frac{1 + \cos \theta}{2}$ for both $\frac{A}{2}$ and $\frac{C}{2}$:

$$
\frac{c}{2}(1 + \cos A) + \frac{a}{2}(1 + \cos C) = \frac{3b}{2}
$$

Multiply both sides by $2$ to clear the denominators:

$$
c(1 + \cos A) + a(1 + \cos C) = 3b
$$

Expand the left-hand side and group the terms:

$$
a + c + (c \cos A + a \cos C) = 3b
$$

By the projection formula, $c \cos A + a \cos C = b$. Substitute this in:

$$
a + c + b = 3b
$$

Subtract $b$ from both sides:

$$
a + c = 2b
$$

Since $2b = a + c$, the sides $a, b, c$ are in Arithmetic Progression (A.P.).

*(Note: For a valid triangle, $a, b, c > 0$ and the triangle inequality $a + c > b$ is automatically satisfied because $a + c = 2b > b$.)*

### Example 4: Recovering Side Lengths from Projection Equations (JEE Level)

In $\triangle ABC$, suppose $b = 7$, $c = 5$, and $b \cos C - c \cos B = 4$. Find the length of side $a$.

**Idea / Strategy:**
We know $b \cos C + c \cos B = a$ from the projection formula, and we are given $b \cos C - c \cos B = 4$. Instead of solving for $\cos B$ and $\cos C$ separately, we can also relate $b \cos C - c \cos B$ to $b^2 - c^2$ using the Cosine Formulae, or add/subtract the two equations. Let's use the Cosine Formulae to turn $b \cos C - c \cos B$ into a direct equation for $a$.

**Solution:**
Using the Cosine Formulae, $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$ and $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$:

$$
b \cos C - c \cos B = b \left(\frac{a^2 + b^2 - c^2}{2ab}\right) - c \left(\frac{c^2 + a^2 - b^2}{2ca}\right)
$$

Cancel $b$ and $c$ (since $a, b, c > 0$):

$$
b \cos C - c \cos B = \frac{a^2 + b^2 - c^2 - (c^2 + a^2 - b^2)}{2a}
$$

Simplify the numerator:

$$
b \cos C - c \cos B = \frac{2b^2 - 2c^2}{2a} = \frac{b^2 - c^2}{a}
$$

Substitute $b = 7$, $c = 5$, and $b \cos C - c \cos B = 4$:

$$
4 = \frac{7^2 - 5^2}{a} = \frac{49 - 25}{a} = \frac{24}{a}
$$

Solve for $a$:

$$
a = \frac{24}{4} = 6
$$

Check the triangle inequality for sides $6, 7, 5$: $5 + 6 = 11 > 7$, so the triangle is valid.

Therefore, $a = 6$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Projection Formula for $a$ | $a = b \cos C + c \cos B$ | Any $\triangle ABC$ ($a,b,c > 0$; $A+B+C = \pi$) |
| Projection Formula for $b$ | $b = c \cos A + a \cos C$ | Any $\triangle ABC$ ($a,b,c > 0$; $A+B+C = \pi$) |
| Projection Formula for $c$ | $c = a \cos B + b \cos A$ | Any $\triangle ABC$ ($a,b,c > 0$; $A+B+C = \pi$) |
| Half-Angle Reduction | $\cos^2 \frac{\theta}{2} = \frac{1 + \cos \theta}{2}$ | Any angle $\theta$ (often converts half-angles to projection form) |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) | Why It Matters |
| :--- | :--- | :--- |
| Writing $a = b \cos B + c \cos C$ (matching the side with its own angle). | $a = b \cos C + c \cos B$ (each side is multiplied by the cosine of the **other** angle). | In $\triangle ABD$, the adjacent leg to $B$ is $c \cos B$, not $b \cos B$. Always pair $b$ with $\cos C$ and $c$ with $\cos B$. |
| Assuming the projection formula fails when angle $B$ or $C$ is obtuse. | $a = b \cos C + c \cos B$ holds for **all** triangles (acute, right, and obtuse). | When $B > 90^\circ$, $\cos B < 0$, so $c \cos B$ is negative and automatically subtracts the overhang $DB$. |
| Jumping straight to $\cos A = \frac{b^2+c^2-a^2}{2bc}$ when an expression is linear in $a, b, c$. | Check first whether terms group into $c \cos A + a \cos C = b$ (or similar). | Using the Cosine Rule unnecessarily creates degree-2 polynomials and extra algebra, wasting valuable exam time. |

---

## Quick Check (Try It Yourself)

### Question 1
In $\triangle ABC$, if $a = 8$, $b = 6$, $\cos A = \frac{1}{4}$, and $\cos B = \frac{2}{3}$, find the length of side $c$.

<details>
<summary>Show Answer & Explanation</summary>

By the projection formula for $c$:

$$
c = a \cos B + b \cos A
$$

Substitute $a = 8$, $b = 6$, $\cos B = \frac{2}{3}$, and $\cos A = \frac{1}{4}$:

$$
c = 8 \left(\frac{2}{3}\right) + 6 \left(\frac{1}{4}\right) = \frac{16}{3} + \frac{3}{2} = \frac{32 + 9}{6} = \frac{41}{6}
$$

</details>

### Question 2
In $\triangle ABC$, evaluate the expression:

$$
\frac{b \cos C + c \cos B}{a} + \frac{c \cos A + a \cos C}{b} + \frac{a \cos B + b \cos A}{c}
$$

<details>
<summary>Show Answer & Explanation</summary>

Using the three projection formulae:
- $b \cos C + c \cos B = a$
- $c \cos A + a \cos C = b$
- $a \cos B + b \cos A = c$

Substitute each numerator into the expression (since $a, b, c > 0$):

$$
\frac{a}{a} + \frac{b}{b} + \frac{c}{c} = 1 + 1 + 1 = 3
$$

</details>

### Question 3
In $\triangle ABC$, if $c \sin^2 \frac{A}{2} + a \sin^2 \frac{C}{2} = \frac{b}{2}$, find the relation between $a, b, c$.

<details>
<summary>Show Answer & Explanation</summary>

Use the identity $\sin^2 \frac{\theta}{2} = \frac{1 - \cos \theta}{2}$:

$$
\frac{c}{2}(1 - \cos A) + \frac{a}{2}(1 - \cos C) = \frac{b}{2}
$$

Multiply both sides by $2$:

$$
c + a - (c \cos A + a \cos C) = b
$$

Using the projection formula $c \cos A + a \cos C = b$:

$$
c + a - b = b \implies a + c = 2b
$$

Thus, $a, b, c$ are in **Arithmetic Progression (A.P.)**.

</details>

