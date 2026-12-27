# Napier's Analogy and Tangent Rule

## Introduction

When you know two sides and the included angle of a triangle (the **SAS** case), say sides $b$, $c$, and angle $A$, how do you find the remaining angles $B$ and $C$?

You could use the Cosine Formula to find the third side $a$ first, and then apply the Sine Formula to find $B$ and $C$. However, that route often involves messy square roots and ambiguous inverse sines. **Napier's Analogy** (also called the **Tangent Rule**) gives you a direct shortcut: it relates the difference and sum of two sides directly to the tangent of half the difference of the opposite angles and the cotangent of half the third angle.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Standard triangle notation: in $\triangle ABC$, sides $a$, $b$, and $c$ are opposite to angles $A$, $B$, and $C$, respectively, and $A + B + C = \pi$.
- The **Sine Formula**: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- Trigonometric sum-to-product identities for $\sin B \pm \sin C$ and double-angle identities.

---

## Napier's Analogy (Tangent Rule)

![Triangle geometry illustrating the Law of Tangents (Napier's Analogy)](assets/law-of-tangents.webp)
*Figure: Geometric triangle construction illustrating the Law of Tangents (Napier's Analogy) relating side differences and half-angles.*

### Intuition

If two sides $b$ and $c$ are equal ($b = c$), then the opposite angles must also be equal ($B = C$), so $B - C = 0$. When $b > c$, angle $B$ must be larger than angle $C$, making $B - C > 0$. Napier's Analogy captures this exact relationship as a clean ratio: the relative difference in side lengths $\frac{b-c}{b+c}$ is proportional to $\tan\left(\frac{B-C}{2}\right)$, scaled by $\cot\left(\frac{A}{2}\right)$.

### Formulae

In any $\triangle ABC$, the three cyclic forms of Napier's Analogy are:

**(a)**

$$
\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c} \cot\left(\frac{A}{2}\right)
$$

**(b)**

$$
\tan\left(\frac{C - A}{2}\right) = \frac{c - a}{c + a} \cot\left(\frac{B}{2}\right)
$$

**(c)**

$$
\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b} \cot\left(\frac{C}{2}\right)
$$

### Step-by-Step Proof

Let us prove form (a); forms (b) and (c) follow identically by cyclic permutation of $(a, b, c)$ and $(A, B, C)$.

1. **Apply the Sine Formula:** Let $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = k$ (where $k = 2R > 0$). Thus, $b = k\sin B$ and $c = k\sin C$.

2. **Substitute into the side ratio:**

$$
\frac{b - c}{b + c} = \frac{k\sin B - k\sin C}{k\sin B + k\sin C} = \frac{\sin B - \sin C}{\sin B + \sin C}
$$

3. **Apply sum-to-product identities:**

$$
\frac{\sin B - \sin C}{\sin B + \sin C} = \frac{2\cos\left(\frac{B + C}{2}\right)\sin\left(\frac{B - C}{2}\right)}{2\sin\left(\frac{B + C}{2}\right)\cos\left(\frac{B - C}{2}\right)} = \cot\left(\frac{B + C}{2}\right)\tan\left(\frac{B - C}{2}\right)
$$

4. **Use the angle-sum property of a triangle:** Since $A + B + C = \pi$, we have $\frac{B + C}{2} = \frac{\pi}{2} - \frac{A}{2}$. Therefore,

$$
\cot\left(\frac{B + C}{2}\right) = \cot\left(\frac{\pi}{2} - \frac{A}{2}\right) = \tan\left(\frac{A}{2}\right)
$$

5. **Rearrange:** Substituting this back gives

$$
\frac{b - c}{b + c} = \tan\left(\frac{A}{2}\right)\tan\left(\frac{B - C}{2}\right)
$$

Dividing both sides by $\tan\left(\frac{A}{2}\right)$ (which is strictly positive since $0 < \frac{A}{2} < \frac{\pi}{2}$) yields:

$$
\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\cot\left(\frac{A}{2}\right)
$$

**Domain Note:** In any non-degenerate triangle, $0 < A, B, C < \pi$, so $0 < \frac{A}{2}, \frac{B}{2}, \frac{C}{2} < \frac{\pi}{2}$. This guarantees $\cot\left(\frac{A}{2}\right) > 0$ and $-\frac{\pi}{2} < \frac{B - C}{2} < \frac{\pi}{2}$, so $\tan\left(\frac{B - C}{2}\right)$ is always finite and well-defined.

---

### Example 1: Direct Evaluation from Two Sides and Included Angle (Easy)

In $\triangle ABC$, if $b = 5$, $c = 3$, and $A = 90^\circ$, find the value of $\tan\left(\frac{B - C}{2}\right)$.

**Idea / Strategy:** We are given $b$, $c$, and $A$, which match the right-hand side of Napier's Analogy form (a) directly.

**Step 1: Identify the given values and domain.**
Here $b = 5$, $c = 3$, and $A = 90^\circ$, so $\frac{A}{2} = 45^\circ$. Since $b > c$, we expect $B > C$ and $\tan\left(\frac{B - C}{2}\right) > 0$.

**Step 2: Apply Napier's Analogy (a).**

$$
\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\cot\left(\frac{A}{2}\right)
$$

Substitute $b = 5$, $c = 3$, and $\frac{A}{2} = 45^\circ$:

$$
\tan\left(\frac{B - C}{2}\right) = \frac{5 - 3}{5 + 3}\cot(45^\circ) = \frac{2}{8} \times 1 = \frac{1}{4}
$$

**Answer:** $\tan\left(\frac{B - C}{2}\right) = \frac{1}{4}$.

---

### Example 2: Determining Side Ratios from Half-Angle Tangent Relations (Medium)

In a $\triangle ABC$, the tangent of half the difference of two angles is one-third the tangent of half the sum of the angles. Determine the ratio of the sides opposite to the angles.

**Idea / Strategy:** Translate the word problem into a trigonometric equation using angles $A$ and $B$, pair it with Napier's Analogy for $\tan\left(\frac{A - B}{2}\right)$, and convert $\tan\left(\frac{A + B}{2}\right)$ to $\cot\left(\frac{C}{2}\right)$ using $A + B + C = \pi$.

**Step 1: Write the given condition.**
Let the two angles be $A$ and $B$, with opposite sides $a$ and $b$. Given that:

$$
\tan\left(\frac{A - B}{2}\right) = \frac{1}{3}\tan\left(\frac{A + B}{2}\right)
$$

**Step 2: Apply Napier's Analogy (c).**

$$
\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right)
$$

**Step 3: Equate the two expressions and simplify using $A + B + C = \pi$.**
Equating the right-hand sides:

$$
\frac{1}{3}\tan\left(\frac{A + B}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right)
$$

Since $A + B + C = \pi$, we have $\frac{A + B}{2} = \frac{\pi}{2} - \frac{C}{2}$, so:

$$
\tan\left(\frac{A + B}{2}\right) = \tan\left(\frac{\pi}{2} - \frac{C}{2}\right) = \cot\left(\frac{C}{2}\right)
$$

Substituting this into our equation gives:

$$
\frac{1}{3}\cot\left(\frac{C}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right)
$$

**Step 4: Domain check and solve for the ratio.**
Since $0 < C < \pi$, we have $0 < \frac{C}{2} < \frac{\pi}{2}$, which means $\cot\left(\frac{C}{2}\right) > 0$. Dividing both sides by $\cot\left(\frac{C}{2}\right)$:

$$
\frac{a - b}{a + b} = \frac{1}{3}
$$

Cross-multiplying:

$$
3a - 3b = a + b \implies 2a = 4b \implies \frac{a}{b} = \frac{2}{1} \implies \frac{b}{a} = \frac{1}{2}
$$

**Answer:** The ratio of the sides opposite to the angles is $b : a = 1 : 2$.

---

### Example 3: Solving for Unknown Angles in the SAS Case (JEE Level)

In $\triangle ABC$, if $b = \sqrt{3} + 1$, $c = \sqrt{3} - 1$, and $A = 60^\circ$, find the angles $B$ and $C$.

**Idea / Strategy:** Use Napier's Analogy to find $\frac{B - C}{2}$, and combine $B - C$ with $B + C = 180^\circ - A$ to solve for $B$ and $C$ simultaneously.

**Step 1: Compute $b - c$, $b + c$, and $\cot\left(\frac{A}{2}\right)$.**

$$
b - c = (\sqrt{3} + 1) - (\sqrt{3} - 1) = 2
$$

$$
b + c = (\sqrt{3} + 1) + (\sqrt{3} - 1) = 2\sqrt{3}
$$

$$
\cot\left(\frac{A}{2}\right) = \cot(30^\circ) = \sqrt{3}
$$

**Step 2: Apply Napier's Analogy (a).**

$$
\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\cot\left(\frac{A}{2}\right) = \frac{2}{2\sqrt{3}} \times \sqrt{3} = 1
$$

**Step 3: Determine $B - C$ with domain check.**
Since $b > c > 0$ and $0 < B, C < 180^\circ$, we have $0^\circ < \frac{B - C}{2} < 90^\circ$. In this interval, $\tan\left(\frac{B - C}{2}\right) = 1$ gives:

$$
\frac{B - C}{2} = 45^\circ \implies B - C = 90^\circ
$$

**Step 4: Solve simultaneously with $B + C$.**
From $A + B + C = 180^\circ$:

$$
B + C = 180^\circ - 60^\circ = 120^\circ
$$

Adding $B - C = 90^\circ$ and $B + C = 120^\circ$:

$$
2B = 210^\circ \implies B = 105^\circ
$$

Substituting $B = 105^\circ$ back gives $C = 120^\circ - 105^\circ = 15^\circ$.

**Answer:** $B = 105^\circ$ and $C = 15^\circ$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Napier's Analogy (a) | $\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\cot\left(\frac{A}{2}\right)$ | Valid in any $\triangle ABC$; $0 < \frac{A}{2} < \frac{\pi}{2}$ |
| Napier's Analogy (b) | $\tan\left(\frac{C - A}{2}\right) = \frac{c - a}{c + a}\cot\left(\frac{B}{2}\right)$ | Valid in any $\triangle ABC$; $0 < \frac{B}{2} < \frac{\pi}{2}$ |
| Napier's Analogy (c) | $\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right)$ | Valid in any $\triangle ABC$; $0 < \frac{C}{2} < \frac{\pi}{2}$ |
| Angle-Sum Identity | $\tan\left(\frac{A + B}{2}\right) = \cot\left(\frac{C}{2}\right)$ | $A + B + C = \pi$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $\cot$ with $\tan$ on the right-hand side:**
   - **Wrong:** Writing $\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\tan\left(\frac{A}{2}\right)$.
   - **Right:** The right-hand side has $\cot\left(\frac{A}{2}\right)$ (which equals $\tan\left(\frac{B + C}{2}\right)$). Always check using $\frac{B + C}{2} = 90^\circ - \frac{A}{2}$.

2. **Mismatching the order of subtraction:**
   - **Wrong:** Writing $\tan\left(\frac{B - C}{2}\right) = \frac{c - b}{b + c}\cot\left(\frac{A}{2}\right)$.
   - **Right:** The angle order in the numerator $(B - C)$ must match the side order $(b - c)$. If $b > c$, then $B > C$, so both sides of the equation must be positive.

3. **Forgetting to check the ratio order in word problems:**
   - **Wrong:** Stopping at $\frac{a}{b} = \frac{2}{1}$ and reporting $2 : 1$ when asked for $b : a$.
   - **Right:** Re-read which side comes first in the requested ratio ($b : a = 1 : 2$).

---

## Quick Check (Try It Yourself)

**Question 1:** In $\triangle ABC$, if $a = 7$, $b = 5$, and $C = 90^\circ$, find $\tan\left(\frac{A - B}{2}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Using Napier's Analogy (c):

$$
\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right)
$$

Substitute $a = 7$, $b = 5$, and $\frac{C}{2} = 45^\circ$:

$$
\tan\left(\frac{A - B}{2}\right) = \frac{7 - 5}{7 + 5}\cot(45^\circ) = \frac{2}{12} \times 1 = \frac{1}{6}
$$

</details>

**Question 2:** In $\triangle ABC$, if $\tan\left(\frac{B - C}{2}\right) = \frac{1}{2}\tan\left(\frac{B + C}{2}\right)$, find the ratio $b : c$.

<details>
<summary>Show Answer & Explanation</summary>

Since $A + B + C = \pi$, we have $\tan\left(\frac{B + C}{2}\right) = \cot\left(\frac{A}{2}\right)$. By Napier's Analogy (a):

$$
\frac{b - c}{b + c}\cot\left(\frac{A}{2}\right) = \frac{1}{2}\cot\left(\frac{A}{2}\right)
$$

Since $\cot\left(\frac{A}{2}\right) > 0$, we cancel it to get:

$$
\frac{b - c}{b + c} = \frac{1}{2} \implies 2b - 2c = b + c \implies b = 3c
$$

Thus, $b : c = 3 : 1$.

</details>

**Question 3:** In $\triangle ABC$, if $a = 4$, $b = 2$, and $C = 60^\circ$, find angles $A$ and $B$.

<details>
<summary>Show Answer & Explanation</summary>

Using Napier's Analogy (c):

$$
\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b}\cot\left(\frac{C}{2}\right) = \frac{4 - 2}{4 + 2}\cot(30^\circ) = \frac{2}{6} \times \sqrt{3} = \frac{1}{\sqrt{3}}
$$

Since $a > b$, we have $0^\circ < \frac{A - B}{2} < 90^\circ$, so:

$$
\frac{A - B}{2} = 30^\circ \implies A - B = 60^\circ
$$

Also, $A + B = 180^\circ - C = 120^\circ$. Adding the two equations gives $2A = 180^\circ \implies A = 90^\circ$, and $B = 120^\circ - 90^\circ = 30^\circ$.

</details>

