## Introduction

In any right-angled triangle, the Pythagorean theorem gives a direct link between the three side lengths: $a^2 = b^2 + c^2$ when the angle opposite side $a$ is $90^\circ$. Most triangles in geometry and JEE problems, however, are not right-angled. The **Cosine Formulae** (also known as the **Law of Cosines**) extend the Pythagorean theorem to *every* triangle $\triangle ABC$, connecting all three side lengths $a, b, c$ to the cosine of any one interior angle $A, B,$ or $C$.

Think of the cosine formula $a^2 = b^2 + c^2 - 2bc \cos A$ as the Pythagorean theorem with an **angle-correction term** $-2bc \cos A$:
- When $A = 90^\circ$, $\cos A = 0$, so the correction disappears and we recover $a^2 = b^2 + c^2$.
- When $A < 90^\circ$ (acute), $\cos A > 0$, so $a^2 < b^2 + c^2$ (the opposite side shrinks).
- When $A > 90^\circ$ (obtuse), $\cos A < 0$, so $-2bc \cos A > 0$ and $a^2 > b^2 + c^2$ (the opposite side grows).

### Standard Triangle Notation and Prerequisites

In any $\triangle ABC$, the interior angles at the vertices are denoted by capital letters $A, B, C$ (with $A, B, C \in (0^\circ, 180^\circ)$ and $A + B + C = 180^\circ$), and the lengths of the sides opposite these angles are denoted by small letters $a, b, c$ respectively ($a = BC$, $b = CA$, $c = AB$, with $a, b, c > 0$).

Before studying the cosine formulae, make sure you are comfortable with:
1. **Right-triangle trigonometry** ($\sin \theta, \cos \theta, \tan \theta$) and the Pythagorean identity $\sin^2 \theta + \cos^2 \theta = 1$.
2. **The Sine Formulae**:

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = \lambda = \frac{abc}{2\Delta} = 2R
$$

where $R$ is the circumradius and $\Delta$ is the area of $\triangle ABC$.

---

## The Cosine Formulae: Intuition and Derivation

In any triangle $\triangle ABC$, the three cosine formulae are cyclic permutations of one another:

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc} \quad \Longleftrightarrow \quad a^2 = b^2 + c^2 - 2bc \cos A
$$

$$
\cos B = \frac{c^2 + a^2 - b^2}{2ca} \quad \Longleftrightarrow \quad b^2 = c^2 + a^2 - 2ca \cos B
$$

$$
\cos C = \frac{a^2 + b^2 - c^2}{2ab} \quad \Longleftrightarrow \quad c^2 = a^2 + b^2 - 2ab \cos C
$$

Notice the easy memory pattern: in the formula for $\cos A$, the two sides that **form** angle $A$ ($b$ and $c$) are added as squares in the numerator ($b^2 + c^2$) and multiplied in the denominator ($2bc$), while the side **opposite** angle $A$ ($a$) is subtracted as $a^2$.

### Step-by-Step Geometric Proof

Consider $\triangle ABC$ and drop a perpendicular $AD$ of length $h$ from vertex $A$ onto line $BC$.

![Obtuse triangle proof setup for the law of cosines](assets/law-of-cosines-obtuse.webp)
*Figure: When angle C is obtuse, the altitude from vertex A meets the extension of side BC outside the triangle.*

![Geometric diagram illustrating the proof of the Law of Cosines for an acute triangle](assets/cosine-rule-acute-proof.webp)
*Figure: Geometric setup for proving the Cosine Formulae by dropping an altitude inside an acute triangle.*

**Case 1: Angle $C$ is acute ($0^\circ < C < 90^\circ$).**
The foot $D$ lies on segment $BC$ (or beyond $B$ if $B$ is obtuse, though we can assume without loss of generality that $B$ and $C$ are acute or handle $C$ directly). In right-angled $\triangle ADC$:

$$
CD = b \cos C \quad \text{and} \quad AD = h = b \sin C
$$

Since $BD = BC - CD = a - b \cos C$, applying the Pythagorean theorem to right-angled $\triangle ADB$ gives:

$$
c^2 = AB^2 = AD^2 + BD^2
$$

$$
c^2 = (b \sin C)^2 + (a - b \cos C)^2
$$

$$
c^2 = b^2 \sin^2 C + a^2 - 2ab \cos C + b^2 \cos^2 C
$$

$$
c^2 = a^2 + b^2(\sin^2 C + \cos^2 C) - 2ab \cos C
$$

Using $\sin^2 C + \cos^2 C = 1$:

$$
c^2 = a^2 + b^2 - 2ab \cos C
$$

Rearranging for $\cos C$ yields:

$$
\cos C = \frac{a^2 + b^2 - c^2}{2ab}
$$

**Case 2: Angle $C$ is obtuse ($90^\circ < C < 180^\circ$).**
The foot $D$ lies on $BC$ extended past $C$. Then $\angle ACD = 180^\circ - C$, so:

$$
CD = b \cos(180^\circ - C) = -b \cos C \quad \text{and} \quad AD = b \sin(180^\circ - C) = b \sin C
$$

Now $BD = BC + CD = a - b \cos C$ once again, and the exact same algebra yields $c^2 = a^2 + b^2 - 2ab \cos C$.

**Case 3: Angle $C = 90^\circ$.**
Here $\cos 90^\circ = 0$, and the Pythagorean theorem gives $c^2 = a^2 + b^2$, which matches $c^2 = a^2 + b^2 - 2ab(0)$.

By relabeling the vertices, the formulae for $\cos A$ and $\cos B$ follow identically.

### Sign of $\cos A$ and Triangle Classification

Because $2bc > 0$ for any valid triangle, the sign of $\cos A$ is completely determined by $b^2 + c^2 - a^2$:

| Condition on Sides | Sign of $\cos A$ | Type of Angle $A$ |
| :--- | :--- | :--- |
| $b^2 + c^2 > a^2$ | $\cos A > 0$ | Acute ($0^\circ < A < 90^\circ$) |
| $b^2 + c^2 = a^2$ | $\cos A = 0$ | Right ($A = 90^\circ$) |
| $b^2 + c^2 < a^2$ | $\cos A < 0$ | Obtuse ($90^\circ < A < 180^\circ$) |

### Example 1: Finding Possible Angles from Side-Angle Data (SSA Ambiguity)

In a triangle $ABC$, if $B = 30^\circ$ and $c = \sqrt{3}b$, find the possible values of angle $A$.

**Idea / Strategy:**
We are given one angle ($B$) and a relation between two sides ($c$ and $b$), where one of the sides ($b$) is opposite the given angle $B$. Applying the cosine formula for $\cos B$ turns the relation into a quadratic equation in $a$ (in terms of $b$). Solving for $a$ lets us determine the triangle's shape and all valid values of $A$.

**Step 1: Write the cosine formula for $\cos B$.**

$$
\cos B = \frac{c^2 + a^2 - b^2}{2ca}
$$

**Step 2: Substitute $B = 30^\circ$ and $c = \sqrt{3}b$.**
Since $\cos 30^\circ = \frac{\sqrt{3}}{2}$ and $c^2 = 3b^2$:

$$
\frac{\sqrt{3}}{2} = \frac{3b^2 + a^2 - b^2}{2 \times \sqrt{3}b \times a}
$$

$$
\frac{\sqrt{3}}{2} = \frac{a^2 + 2b^2}{2\sqrt{3}ab}
$$

**Step 3: Cross-multiply and form a quadratic equation in $a$.**
Note that $a > 0$ and $b > 0$, so $2\sqrt{3}ab \neq 0$. Cross-multiplying gives:

$$
\sqrt{3} \cdot 2\sqrt{3}ab = 2(a^2 + 2b^2)
$$

$$
6ab = 2a^2 + 4b^2
$$

Divide both sides by $2$:

$$
3ab = a^2 + 2b^2 \implies a^2 - 3ab + 2b^2 = 0
$$

**Step 4: Factorize and check each root for triangle validity.**

$$
(a - 2b)(a - b) = 0
$$

This gives two positive solutions for $a$:
- **Case 1 ($a = b$):** Since $a = b$, the triangle is isosceles with $A = B = 30^\circ$. Check angle sum: $A + B = 60^\circ < 180^\circ$, leaving $C = 120^\circ$ (valid).
- **Case 2 ($a = 2b$):** Check the sides: $a^2 = 4b^2$ and $b^2 + c^2 = b^2 + 3b^2 = 4b^2$, so $a^2 = b^2 + c^2$. By the converse of the Pythagorean theorem (or $\cos A = \frac{b^2 + c^2 - a^2}{2bc} = 0$), we get $A = 90^\circ$. Check angle sum: $A + B = 90^\circ + 30^\circ = 120^\circ < 180^\circ$, leaving $C = 60^\circ$ (valid).

Therefore, $A$ can be **$30^\circ$ or $90^\circ$**. (In a single-choice question with options $45^\circ, 60^\circ, 90^\circ, 120^\circ$, the correct option is $90^\circ$.)

---

## Simplifying Expressions Using Cosine and Sine Laws

In JEE problems, you will frequently encounter expressions containing combinations like $(a^2 - b^2 - c^2)$, $(a^2 - b^2 + c^2)$, or $(b^2 + c^2 - a^2)$ multiplied by trigonometric functions such as $\tan A$, $\tan B$, or $\sin A$.

The key algebraic recognition trick is to **rearrange the cosine formulae**:

$$
b^2 + c^2 - a^2 = 2bc \cos A \implies a^2 - b^2 - c^2 = -2bc \cos A
$$

$$
c^2 + a^2 - b^2 = 2ca \cos B \implies a^2 - b^2 + c^2 = 2ac \cos B
$$

$$
a^2 + b^2 - c^2 = 2ab \cos C \implies c^2 - a^2 - b^2 = -2ab \cos C
$$

Once these quadratic side combinations are converted into products of sides and cosines, $\cos A \tan A$ simplifies immediately to $\sin A$ (whenever $A \neq 90^\circ$), and the **Sine Law** ($\frac{\sin A}{a} = \frac{\sin B}{b} = \frac{\sin C}{c}$) lets you compare or cancel the remaining terms.

### Example 2: Simplifying a Tangent-Side Identity

In a triangle $ABC$, simplify the expression:

$$
(a^2 - b^2 - c^2) \tan A + (a^2 - b^2 + c^2) \tan B
$$

**Idea / Strategy:**
First, spot the hidden cosine-law expressions inside both parentheses. Replace $(a^2 - b^2 - c^2)$ and $(a^2 - b^2 + c^2)$ using the cosine formulae for $\cos A$ and $\cos B$. Then use $\tan \theta = \frac{\sin \theta}{\cos \theta}$ (valid when $A, B \neq 90^\circ$) and apply the Sine Law to combine the terms.

**Step 1: Rewrite each parenthetical expression using the Cosine Law.**
From $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$, we have:

$$
a^2 - b^2 - c^2 = -(b^2 + c^2 - a^2) = -2bc \cos A
$$

From $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$, we have:

$$
a^2 - b^2 + c^2 = c^2 + a^2 - b^2 = 2ac \cos B
$$

**Step 2: Substitute these into the given expression.**

$$
(a^2 - b^2 - c^2) \tan A + (a^2 - b^2 + c^2) \tan B = -2bc \cos A \tan A + 2ac \cos B \tan B
$$

**Step 3: Simplify $\cos A \tan A$ and $\cos B \tan B$.**
Assuming $A \neq 90^\circ$ and $B \neq 90^\circ$ (so $\tan A$ and $\tan B$ are defined):

$$
-2bc \cos A \left(\frac{\sin A}{\cos A}\right) + 2ac \cos B \left(\frac{\sin B}{\cos B}\right) = -2bc \sin A + 2ac \sin B
$$

**Step 4: Factor out $2abc$ and apply the Sine Law.**
Since $a, b, c > 0$, we can factor out $2abc$:

$$
-2bc \sin A + 2ac \sin B = 2abc \left(-\frac{\sin A}{a} + \frac{\sin B}{b}\right)
$$

By the Sine Law, $\frac{a}{\sin A} = \frac{b}{\sin B}$, which implies $\frac{\sin A}{a} = \frac{\sin B}{b}$. Therefore:

$$
2abc \left(-\frac{\sin A}{a} + \frac{\sin B}{b}\right) = 2abc (0) = 0
$$

Hence, the given expression simplifies to **$0$** (matching "none of these" when the options are non-zero expressions involving $\tan C$).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cosine Formula for $A$ | $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$ or $a^2 = b^2 + c^2 - 2bc \cos A$ | Any $\triangle ABC$ with $a, b, c > 0$ |
| Cosine Formula for $B$ | $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$ or $b^2 = c^2 + a^2 - 2ca \cos B$ | Any $\triangle ABC$ with $a, b, c > 0$ |
| Cosine Formula for $C$ | $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$ or $c^2 = a^2 + b^2 - 2ab \cos C$ | Any $\triangle ABC$ with $a, b, c > 0$ |
| Rewritten Side Differences | $a^2 - b^2 - c^2 = -2bc \cos A$ and $a^2 - b^2 + c^2 = 2ac \cos B$ | Any $\triangle ABC$ |
| Sine Law (Companion Rule) | $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$ | Any $\triangle ABC$, $A,B,C \in (0^\circ, 180^\circ)$ |

---

## Common Mistakes and JEE Traps

1. **Wrong sign on the subtracted square:**
   - **Wrong:** Writing $\cos A = \frac{a^2 + b^2 - c^2}{2ab}$.
   - **Right:** The side *opposite* angle $A$ is $a$, so $a^2$ is the term subtracted: $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.

2. **Forgetting the second root in SSA (Side-Side-Angle) quadratics:**
   - **Wrong:** In Example 1 ($B = 30^\circ, c = \sqrt{3}b$), solving $(a - 2b)(a - b) = 0$ and assuming only $a = 2b$ (or only $a = b$) is valid.
   - **Right:** Always test *both* roots against $a > 0$ and the angle sum condition $A + B < 180^\circ$. Both $a = b$ ($A = 30^\circ$) and $a = 2b$ ($A = 90^\circ$) form valid triangles.

3. **Sign error when replacing $a^2 - b^2 - c^2$:**
   - **Wrong:** Replacing $a^2 - b^2 - c^2$ with $+2bc \cos A$.
   - **Right:** Since $b^2 + c^2 - a^2 = 2bc \cos A$, negating both sides gives $a^2 - b^2 - c^2 = -2bc \cos A$.

---

## Quick Check (Try It Yourself)

1. In $\triangle ABC$, if $a = 5$, $b = 7$, and $c = 8$, find $\cos B$ and determine whether angle $B$ is acute, right, or obtuse.

<details>
<summary>Show Answer & Explanation</summary>

Using the cosine formula for $\cos B$:

$$
\cos B = \frac{c^2 + a^2 - b^2}{2ca} = \frac{8^2 + 5^2 - 7^2}{2(8)(5)} = \frac{64 + 25 - 49}{80} = \frac{40}{80} = \frac{1}{2}
$$

Since $\cos B = \frac{1}{2} > 0$, angle $B = 60^\circ$ is **acute**.

</details>

2. In $\triangle ABC$, if $a^2 + b^2 < c^2$, what can you conclude about angle $C$?

<details>
<summary>Show Answer & Explanation</summary>

By the cosine formula for $\cos C$:

$$
\cos C = \frac{a^2 + b^2 - c^2}{2ab}
$$

Since $a, b > 0$, the denominator $2ab > 0$. Because $a^2 + b^2 < c^2$, the numerator $a^2 + b^2 - c^2 < 0$, so $\cos C < 0$. Since $C \in (0^\circ, 180^\circ)$, angle $C$ must be **obtuse** ($90^\circ < C < 180^\circ$).

</details>

3. Using the Cosine and Sine Formulae, evaluate $(b^2 + c^2 - a^2)\tan A - (c^2 + a^2 - b^2)\tan B$ in any non-right $\triangle ABC$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite both parenthetical terms using the cosine formulae:

$$
b^2 + c^2 - a^2 = 2bc \cos A \quad \text{and} \quad c^2 + a^2 - b^2 = 2ca \cos B
$$

Substitute into the expression (with $A, B \neq 90^\circ$):

$$
2bc \cos A \tan A - 2ca \cos B \tan B = 2bc \sin A - 2ca \sin B
$$

Factor out $2abc$:

$$
2abc \left(\frac{\sin A}{a} - \frac{\sin B}{b}\right) = 0
$$

because $\frac{\sin A}{a} = \frac{\sin B}{b}$ by the Sine Law.

</details>

