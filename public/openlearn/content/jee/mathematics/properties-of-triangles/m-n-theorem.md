## Introduction

In triangle geometry, we often draw a line segment from a vertex $A$ to a point $D$ on the opposite side $BC$ (such a segment is called a **cevian** for example, a median, an angle bisector, or an altitude). Normally, finding the angle $\theta$ that this segment makes with the base $BC$ requires multiple applications of the Sine Rule and Cosine Rule.

The **$m$-$n$ theorem** gives you a single, direct trigonometric equation that links the **ratio in which $D$ divides the base $BC$** ($m : n$) to either the **two vertex sub-angles** ($\alpha, \beta$) or the **two base angles** ($B, C$).

Think of it as a **geometric balance beam** centered at $D$: the side lengths $m = BD$ and $n = DC$ act like weights on opposite ends of the base, and the cotangent of the tilt angle $\theta = \angle ADC$ measures how the triangle leans toward $B$ or $C$.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- **Sine Formulae:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$
- **Right-triangle trigonometry:** $\cot\phi = \frac{\text{adjacent}}{\text{opposite}} = \frac{\cos\phi}{\sin\phi}$
- **Compound angle identities:** $\sin(\theta \pm \alpha) = \sin\theta\cos\alpha \pm \cos\theta\sin\alpha$

---

## The m-n Theorem: Setup and Two Forms

Consider $\triangle ABC$ with a point $D$ on side $BC$ such that:
- $BD = m$ and $DC = n$ (so total base $BC = m + n$)
- $\angle BAD = \alpha$ and $\angle CAD = \beta$ (so $\alpha + \beta = A$)
- $\angle ADC = \theta$ (so the adjacent supplementary angle is $\angle ADB = 180^\circ - \theta$)
- $h$ is the length of the altitude from vertex $A$ to the line $BC$

![Triangle with a cevian dividing the base into two segments of lengths m and n](assets/cevian-m-n-setup.webp)
*Figure: A triangle with a cevian dividing the opposite side into two segments (m and n) and forming supplementary angles at the point of division.*

Depending on which angles are known in a problem, the $m$-$n$ theorem appears in two equivalent forms:

| Form | Formula | Given Information |
| :--- | :--- | :--- |
| **Form 1 (Vertex Angles)** | $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$ | Side ratio $m:n$ and sub-angles $\alpha, \beta$ at vertex $A$ |
| **Form 2 (Base Angles)** | $(m + n)\cot\theta = n\cot B - m\cot C$ | Side ratio $m:n$ and base angles $B, C$ |

```mermaid
flowchart TD
    A["Point D divides BC into BD = m and DC = n"] --> B{"Which angles are given?"}
    B -->|"Sub-angles alpha and beta at A"| C["Use Form 1: (m+n)cot(theta) = m cot(alpha) - n cot(beta)"]
    B -->|"Base angles B and C"| D["Use Form 2: (m+n)cot(theta) = n cot(B) - m cot(C)"]
    C --> E["Solve for cot(theta) or unknown angle"]
    D --> E
```

---

## Form 1: Using the Vertex Angles ($\alpha$ and $\beta$)

**Intuition:** Both $\triangle ABD$ and $\triangle ADC$ share the same cevian $AD$. If we express the length $AD$ in terms of $m$, $\alpha$, and $\theta$ from $\triangle ABD$, and again in terms of $n$, $\beta$, and $\theta$ from $\triangle ADC$, equating the two expressions eliminates $AD$ and leaves a clean relation in $\cot\theta$.

**Formula:**

$$
(m + n)\cot\theta = m\cot\alpha - n\cot\beta
$$

**Step-by-Step Proof:**

1. In $\triangle ABD$, $\angle ADB = 180^\circ - \theta$ and $\angle BAD = \alpha$. By the angle sum property of a triangle:

$$
\angle B = 180^\circ - \alpha - (180^\circ - \theta) = \theta - \alpha
$$

2. Applying the Sine Rule to $\triangle ABD$:

$$
\frac{BD}{\sin\alpha} = \frac{AD}{\sin(\theta - \alpha)} \implies AD = \frac{m\sin(\theta - \alpha)}{\sin\alpha}
$$

3. Expand $\sin(\theta - \alpha)$ and divide by $\sin\alpha$:

$$
AD = m\left(\frac{\sin\theta\cos\alpha - \cos\theta\sin\alpha}{\sin\alpha}\right) = m(\sin\theta\cot\alpha - \cos\theta)
$$

4. Now look at $\triangle ADC$, where $\angle ADC = \theta$ and $\angle CAD = \beta$. By the angle sum property:

$$
\angle C = 180^\circ - (\theta + \beta) \implies \sin C = \sin(\theta + \beta)
$$

5. Applying the Sine Rule to $\triangle ADC$:

$$
\frac{DC}{\sin\beta} = \frac{AD}{\sin(\theta + \beta)} \implies AD = \frac{n\sin(\theta + \beta)}{\sin\beta} = n(\sin\theta\cot\beta + \cos\theta)
$$

6. Equate the two expressions for $AD$:

$$
m(\sin\theta\cot\alpha - \cos\theta) = n(\sin\theta\cot\beta + \cos\theta)
$$

7. Group the $\cos\theta$ terms on the left and the $\sin\theta$ terms on the right:

$$
(m + n)\cos\theta = (m\cot\alpha - n\cot\beta)\sin\theta
$$

8. For any non-degenerate triangle, $0^\circ < \theta < 180^\circ$, so $\sin\theta \neq 0$. Dividing both sides by $\sin\theta$ gives:

$$
(m + n)\cot\theta = m\cot\alpha - n\cot\beta
$$

**Key Special Cases:**
- **When $AD$ is a median ($m = n$):** Dividing by $m$ gives $2\cot\theta = \cot\alpha - \cot\beta$.
- **When $AD$ is an internal angle bisector ($\alpha = \beta = \frac{A}{2}$):** Factoring $\cot\frac{A}{2}$ gives $(m+n)\cot\theta = (m-n)\cot\frac{A}{2}$.

### Example 1: Finding the Cevian Angle Given Side Ratio and Vertex Angles

In $\triangle ABC$, a point $D$ on $BC$ divides $BC$ in the ratio $BD : DC = 1 : 2$. If $\angle BAD = 30^\circ$ and $\angle CAD = 45^\circ$, find $\cot\theta$, where $\theta = \angle ADC$.

**Idea / Strategy:** We know the segment ratio $m : n$ and the two vertex sub-angles $\alpha$ and $\beta$, so apply Form 1 directly.

**Step 1:** Identify the given values from the problem:

$$
m : n = 1 : 2, \quad \alpha = 30^\circ, \quad \beta = 45^\circ
$$

Since the formula is homogeneous in $m$ and $n$, we can set $m = k$ and $n = 2k$ (with $k > 0$).

**Step 2:** Substitute into Form 1, $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$:

$$
(k + 2k)\cot\theta = k\cot 30^\circ - 2k\cot 45^\circ
$$

**Step 3:** Cancel $k > 0$ and evaluate the trigonometric values ($\cot 30^\circ = \sqrt{3}$, $\cot 45^\circ = 1$):

$$
3\cot\theta = 1 \times \sqrt{3} - 2 \times 1 = \sqrt{3} - 2
$$

$$
\cot\theta = \frac{\sqrt{3} - 2}{3}
$$

**Domain / Edge-Case Check:** Since $\alpha + \beta = 75^\circ < 180^\circ$, a valid triangle exists. Also, $\sqrt{3} \approx 1.732 < 2$, so $\cot\theta < 0$, which tells us $\theta$ is an obtuse angle ($90^\circ < \theta < 180^\circ$).

### Example 2: Median Dividing a Right Vertex Angle

In $\triangle ABC$, $AD$ is the median to side $BC$. If $\angle BAD = 30^\circ$ and $\angle CAD = 60^\circ$, find $\angle ADC = \theta$.

**Idea / Strategy:** A median bisects the opposite side, so $BD = DC$, meaning $m = n$. Use Form 1 with $m = n$.

**Step 1:** Set $m = n$ in Form 1:

$$
(m + m)\cot\theta = m\cot 30^\circ - m\cot 60^\circ
$$

**Step 2:** Divide both sides by $m > 0$:

$$
2\cot\theta = \cot 30^\circ - \cot 60^\circ
$$

**Step 3:** Substitute $\cot 30^\circ = \sqrt{3}$ and $\cot 60^\circ = \frac{1}{\sqrt{3}}$:

$$
2\cot\theta = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{3 - 1}{\sqrt{3}} = \frac{2}{\sqrt{3}}
$$

**Step 4:** Solve for $\cot\theta$ and $\theta$:

$$
\cot\theta = \frac{1}{\sqrt{3}}
$$

Since $0^\circ < \theta < 180^\circ$, we get:

$$
\theta = 60^\circ
$$

**Domain / Edge-Case Check:** With $\theta = 60^\circ$ and $\beta = 60^\circ$, we have $\angle C = 180^\circ - 60^\circ - 60^\circ = 60^\circ$ and $\angle B = \theta - \alpha = 60^\circ - 30^\circ = 30^\circ$, forming a valid $30^\circ$-$60^\circ$-$90^\circ$ triangle.

### Example 3: Internal Angle Bisector and Base Division (JEE Level)

In $\triangle ABC$, $AB = 6$, $AC = 3$, and $\angle A = 60^\circ$. If $AD$ is the internal angle bisector of $\angle A$ meeting $BC$ at $D$, find $\angle ADC = \theta$.

**Idea / Strategy:** Combine the angle bisector property (an internal angle bisector divides the opposite side in the ratio of the adjacent sides) with Form 1 of the $m$-$n$ theorem.

**Step 1:** Use the angle bisector ratio property to find $m : n$:

$$
\frac{BD}{DC} = \frac{AB}{AC} = \frac{6}{3} = \frac{2}{1}
$$

So we take $m = 2k$ and $n = k$ ($k > 0$).

**Step 2:** Since $AD$ bisects $\angle A = 60^\circ$, both vertex sub-angles are equal:

$$
\alpha = \beta = \frac{60^\circ}{2} = 30^\circ
$$

**Step 3:** Apply Form 1, $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$:

$$
(2k + k)\cot\theta = 2k\cot 30^\circ - k\cot 30^\circ
$$

**Step 4:** Cancel $k > 0$ and simplify:

$$
3\cot\theta = \cot 30^\circ = \sqrt{3}
$$

$$
\cot\theta = \frac{\sqrt{3}}{3} = \frac{1}{\sqrt{3}}
$$

**Step 5:** Since $0^\circ < \theta < 180^\circ$:

$$
\theta = 60^\circ
$$

**Domain / Edge-Case Check:** Because $AB > AC$ ($6 > 3$), $m > n$, so $m\cot\alpha - n\cot\beta > 0$, making $\theta$ acute ($\theta = 60^\circ$).

---

## Form 2: Using the Base Angles ($B$ and $C$)

**Intuition:** Drop the altitude $AE = h$ from $A$ to $BC$. In the right triangles formed with $B$, $D$, and $C$, the horizontal distances from $E$ to $B$, $D$, and $C$ are simply $h\cot B$, $h\cot\theta$, and $h\cot C$. Expressing $m = BD$ and $n = DC$ in terms of $h$ and eliminating $h$ yields Form 2.

**Formula:**

$$
(m + n)\cot\theta = n\cot B - m\cot C
$$

**Step-by-Step Proof (using altitude $h$):**

1. Let $AE \perp BC$ have length $h > 0$. Consider the standard acute configuration where $E$ lies between $D$ and $C$ (so $\theta < 90^\circ$ and $B, C < 90^\circ$):
   - In right $\triangle AEB$: $BE = h\cot B$
   - In right $\triangle AED$: $DE = h\cot\theta$
   - In right $\triangle AEC$: $EC = h\cot C$

2. Express $m = BD$ and $n = DC$ in terms of these segments:

$$
m = BD = BE - DE = h(\cot B - \cot\theta)
$$

$$
n = DC = DE + EC = h(\cot\theta + \cot C)
$$

3. Divide the two equations (or cross-multiply to eliminate $h > 0$):

$$
\frac{m}{n} = \frac{\cot B - \cot\theta}{\cot\theta + \cot C}
$$

4. Cross-multiply:

$$
m\cot\theta + m\cot C = n\cot B - n\cot\theta
$$

5. Collect $\cot\theta$ terms on the left-hand side:

$$
(m + n)\cot\theta = n\cot B - m\cot C
$$

*(Note: When $\theta = 90^\circ$, $E$ coincides with $D$, giving $\cot\theta = 0$ and $n\cot B = m\cot C$. When $\theta > 90^\circ$, $\cot\theta < 0$ automatically accounts for $E$ lying on the $B$-side of $D$, so the formula holds for all triangles.)*

**Key Special Cases:**
- **When $AD$ is a median ($m = n$):** $2\cot\theta = \cot B - \cot C$.
- **When $AD \perp BC$ ($\theta = 90^\circ$):** $n\cot B = m\cot C \implies \frac{m}{n} = \frac{\cot B}{\cot C}$.

### Example 4: Finding the Cevian Angle from Base Angles

In $\triangle ABC$, $D$ lies on $BC$ such that $BD : DC = 2 : 3$. If $\angle B = 45^\circ$ and $\angle C = 60^\circ$, find $\cot\theta$, where $\theta = \angle ADC$.

**Idea / Strategy:** We are given the segment ratio $m : n$ and the base angles $B$ and $C$, so Form 2 gives $\cot\theta$ in one step.

**Step 1:** Identify the given values:

$$
m = 2k, \quad n = 3k \quad (k > 0), \quad B = 45^\circ, \quad C = 60^\circ
$$

**Step 2:** Substitute into Form 2, $(m + n)\cot\theta = n\cot B - m\cot C$:

$$
(2k + 3k)\cot\theta = 3k\cot 45^\circ - 2k\cot 60^\circ
$$

**Step 3:** Cancel $k > 0$ and substitute $\cot 45^\circ = 1$, $\cot 60^\circ = \frac{1}{\sqrt{3}}$:

$$
5\cot\theta = 3(1) - 2\left(\frac{1}{\sqrt{3}}\right) = \frac{3\sqrt{3} - 2}{\sqrt{3}}
$$

**Step 4:** Divide by $5$ and rationalize the denominator:

$$
\cot\theta = \frac{3\sqrt{3} - 2}{5\sqrt{3}} = \frac{9 - 2\sqrt{3}}{15}
$$

**Domain / Edge-Case Check:** Since $B + C = 105^\circ < 180^\circ$, the triangle is valid. Also, $9 > 2\sqrt{3} \approx 3.464$, so $\cot\theta > 0$ and $\theta$ is acute.

### Example 5: Median Identity with Base Angles

In $\triangle ABC$, $AD$ is the median to side $BC$ and $\angle ADC = \theta$. If $\cot B - \cot C = 2$, find $\theta$.

**Idea / Strategy:** Since $AD$ is a median, $m = n$. Use the median special case of Form 2.

**Step 1:** Write Form 2 with $m = n$:

$$
(m + m)\cot\theta = m\cot B - m\cot C
$$

**Step 2:** Divide by $m > 0$:

$$
2\cot\theta = \cot B - \cot C
$$

**Step 3:** Substitute the given condition $\cot B - \cot C = 2$:

$$
2\cot\theta = 2 \implies \cot\theta = 1
$$

**Step 4:** Since $0^\circ < \theta < 180^\circ$:

$$
\theta = 45^\circ
$$

**Domain / Edge-Case Check:** $\cot\theta = 1 > 0$ gives a unique angle $\theta = 45^\circ$ in $(0^\circ, 180^\circ)$.

### Example 6: Combining Both Forms of the m-n Theorem (JEE Level)

In $\triangle ABC$, point $D$ divides $BC$ in the ratio $BD : DC = 1 : 3$. If $\angle B = 30^\circ$, $\angle C = 60^\circ$, $\angle BAD = \alpha$, and $\angle CAD = \beta$, find the value of $\cot\alpha - 3\cot\beta$.

**Idea / Strategy:** Notice that $\cot\alpha - 3\cot\beta$ is the exact right-hand side of Form 1 when $m = 1$ and $n = 3$. Equating Form 1 and Form 2 avoids finding $\alpha$, $\beta$, or $\theta$ separately.

**Step 1:** Set $m = k$ and $n = 3k$ ($k > 0$). By Form 1:

$$
(k + 3k)\cot\theta = k\cot\alpha - 3k\cot\beta \implies 4\cot\theta = \cot\alpha - 3\cot\beta
$$

**Step 2:** By Form 2 with $B = 30^\circ$ and $C = 60^\circ$:

$$
4\cot\theta = 3\cot 30^\circ - 1\cdot\cot 60^\circ
$$

**Step 3:** Equate the two expressions for $4\cot\theta$ and evaluate:

$$
\cot\alpha - 3\cot\beta = 3\sqrt{3} - \frac{1}{\sqrt{3}} = \frac{9 - 1}{\sqrt{3}} = \frac{8}{\sqrt{3}}
$$

**Domain / Edge-Case Check:** Here $B + C = 30^\circ + 60^\circ = 90^\circ$, so $\angle A = 90^\circ$ (a valid right-angled triangle).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **m-n Theorem (Form 1)** | $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$ | $D$ on $BC$, $BD = m$, $DC = n$, $\angle BAD = \alpha$, $\angle CAD = \beta$, $\angle ADC = \theta \in (0^\circ, 180^\circ)$ |
| **m-n Theorem (Form 2)** | $(m + n)\cot\theta = n\cot B - m\cot C$ | $D$ on $BC$, $BD = m$, $DC = n$, base angles $B, C$, $\angle ADC = \theta \in (0^\circ, 180^\circ)$ |
| **Median Special Case** | $2\cot\theta = \cot\alpha - \cot\beta = \cot B - \cot C$ | $m = n$ ($D$ is the midpoint of $BC$) |
| **Angle Bisector Ratio** | $\frac{BD}{DC} = \frac{c}{b}$ | $AD$ bisects $\angle A$, so $\alpha = \beta = \frac{A}{2}$ |

---

## Common Mistakes and JEE Traps

1. **Swapping $m$ and $n$ between Form 1 and Form 2:**
   - **Wrong:** Writing $(m + n)\cot\theta = m\cot B - n\cot C$.
   - **Right:** In Form 1, $m$ pairs with $\alpha$ (same side, $\triangle ABD$): $m\cot\alpha - n\cot\beta$. In Form 2, $n$ pairs with $B$ (opposite side): $n\cot B - m\cot C$.

2. **Confusing $\theta = \angle ADC$ with $\angle ADB$:**
   - **Wrong:** Using $\theta = \angle ADB$ directly in $(m + n)\cot\theta = m\cot\alpha - n\cot\beta$.
   - **Right:** $\theta$ is specifically $\angle ADC$ (the angle facing $C$). Since $\angle ADB = 180^\circ - \theta$ and $\cot(180^\circ - \theta) = -\cot\theta$, using $\angle ADB$ flips the sign of the right-hand side.

3. **Assuming $\theta$ is always acute ($\cot\theta > 0$):**
   - **Wrong:** Dropping a minus sign when $m\cot\alpha - n\cot\beta < 0$.
   - **Right:** A negative value of $\cot\theta$ is completely valid it simply means $\theta = \angle ADC$ is obtuse ($90^\circ < \theta < 180^\circ$).

---

## Quick Check (Try It Yourself)

1. In $\triangle ABC$, $D$ is a point on $BC$ such that $BD : DC = 2 : 1$. If $\angle BAD = 45^\circ$ and $\angle CAD = 60^\circ$, find $\cot(\angle ADC)$.

<details>
<summary>Show Answer & Explanation</summary>

Using Form 1 with $m = 2$, $n = 1$, $\alpha = 45^\circ$, and $\beta = 60^\circ$:

$$(2 + 1)\cot\theta = 2\cot 45^\circ - 1\cdot\cot 60^\circ$$

$$3\cot\theta = 2(1) - \frac{1}{\sqrt{3}} = \frac{2\sqrt{3} - 1}{\sqrt{3}}$$

$$\cot\theta = \frac{2\sqrt{3} - 1}{3\sqrt{3}} = \frac{6 - \sqrt{3}}{9}$$

</details>

2. In $\triangle ABC$, $AD$ is the median to $BC$. If $\angle B = 30^\circ$ and $\angle C = 60^\circ$, find $\cot(\angle ADC)$.

<details>
<summary>Show Answer & Explanation</summary>

For a median, $m = n$, so Form 2 simplifies to $2\cot\theta = \cot B - \cot C$:

$$2\cot\theta = \cot 30^\circ - \cot 60^\circ = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{2}{\sqrt{3}}$$

$$\cot\theta = \frac{1}{\sqrt{3}}$$

(This corresponds to $\theta = 60^\circ$.)

</details>

3. In $\triangle ABC$, $D$ lies on $BC$ with $BD : DC = 1 : 2$, $\angle B = 45^\circ$, and $\angle ADC = 45^\circ$. Find $\cot C$.

<details>
<summary>Show Answer & Explanation</summary>

Using Form 2 with $m = 1$, $n = 2$, $B = 45^\circ$, and $\theta = 45^\circ$:

$$(1 + 2)\cot 45^\circ = 2\cot 45^\circ - 1\cdot\cot C$$

$$3(1) = 2(1) - \cot C$$

$$\cot C = 2 - 3 = -1$$

Since $\cot C = -1$ and $0^\circ < C < 180^\circ$, $\angle C = 135^\circ$ (wait: check triangle angle sum! If $B = 45^\circ$ and $C = 135^\circ$, then $B + C = 180^\circ$, which is degenerate so $\angle B = 45^\circ$ and $\theta = 45^\circ$ with $BD:DC = 1:2$ cannot form a non-degenerate triangle!). Always check $B + C < 180^\circ$!

</details>

