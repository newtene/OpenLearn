# Sine Formulae

## Introduction

When you know a few measurements of a triangle such as two angles and one side, or two sides and an angle how do you find the rest of the triangle? The **Sine Formulae** (also known as the **Law of Sines**) give you a direct bridge between the lengths of a triangle's sides and the sines of its opposite angles, while also linking them to the triangle's area and the radius of its circumscribed circle.

Think of a triangle like a hinged frame: the wider you open an angle at a vertex, the longer the opposite side must stretch. The Sine Formulae make this geometric intuition exact by showing that the ratio of any side length to the sine of its opposite angle is a single constant for the entire triangle.

Before diving in, make sure you are comfortable with:
- Basic trigonometric ratios ($\sin\theta$, $\cos\theta$) and standard values at $30^\circ$, $45^\circ$, $60^\circ$, and $90^\circ$.
- Angle-sum property of a triangle ($A + B + C = 180^\circ$ or $\pi$ radians).
- Double-angle and triple-angle identities: $\sin 2B = 2\sin B \cos B$ and $\sin 3B = 3\sin B - 4\sin^3 B$.

---

## Standard Triangle Notation and Solution of Triangles

The process of calculating the unknown sides and angles of a triangle using given information is called the **solution of a triangle**.

![Triangle ABC showing interior angles A, B, C and opposite side lengths a, b, c](assets/law-of-sines-notation.webp)
*Figure: Standard notation for triangle ABC, where side lengths a, b, and c lie opposite to angles A, B, and C respectively.*

In any $\triangle ABC$:
- The three interior angles at the vertices are denoted by capital letters $A$, $B$, and $C$.
- The lengths of the sides opposite to angles $A$, $B$, and $C$ are denoted by small letters $a$, $b$, and $c$, respectively (so $BC = a$, $CA = b$, and $AB = c$).

Because the three angles of a triangle sum to $180^\circ$ ($\pi$ radians) and every side has positive length:
- $0 < A, B, C < \pi$ and $A + B + C = \pi$.
- $a, b, c > 0$, and the sum of any two sides exceeds the third side ($a + b > c$, $b + c > a$, $c + a > b$).
- A larger angle always lies opposite a longer side, and a smaller angle always lies opposite a shorter side.

---

## The Sine Formulae

In any triangle $ABC$, the ratio of each side to the sine of its opposite angle is constant:

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = \lambda = \frac{abc}{2\Delta} = 2R
$$

where:
- $\lambda$ is the common proportionality constant for the triangle,
- $\Delta$ is the area of $\triangle ABC$, and
- $R$ is the **circumradius** (the radius of the circle passing through vertices $A$, $B$, and $C$).

### Step-by-Step Proof

1. **Relating sides and sines via the altitude:**
   In $\triangle ABC$, drop a perpendicular $AD$ from vertex $A$ to side $BC$ (or its extension), and let its length be $h$.
   - In right-angled $\triangle ABD$, $\sin B = \frac{h}{c}$, so $h = c \sin B$.
   - In right-angled $\triangle ACD$, $\sin C = \frac{h}{b}$, so $h = b \sin C$ (if $C$ is obtuse, $\sin(\pi - C) = \sin C$, so $h = b \sin C$ still holds).

![Circumcircle proof relating the sine rule to circumradius R](assets/sinelaw-radius.webp)
*Figure: Circumcircle construction connecting the ratio of each side to the sine of its opposite angle with the diameter 2R.*

   Equating the two expressions for $h$:

   

$$
c \sin B = b \sin C \implies \frac{b}{\sin B} = \frac{c}{\sin C}
$$

   Similarly, dropping an altitude from $B$ to $AC$ gives $\frac{a}{\sin A} = \frac{c}{\sin C}$. Combining these yields:

   

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = \lambda
$$

2. **Connecting $\lambda$ to the area $\Delta$:**
   The area of $\triangle ABC$ is:

   

$$
\Delta = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} a h = \frac{1}{2} a b \sin C
$$

   Rearranging this gives $\sin C = \frac{2\Delta}{ab}$. Substituting into $\frac{c}{\sin C}$:

   

$$
\frac{c}{\sin C} = \frac{c}{\frac{2\Delta}{ab}} = \frac{abc}{2\Delta}
$$

3. **Connecting $\lambda$ to the circumradius $R$:**
   Let $O$ be the circumcentre of $\triangle ABC$ with circumradius $R = OA = OB = OC$. By the central angle theorem, $\angle BOC = 2A$ (when $A$ is acute; if $A$ is obtuse, the reflex angle gives the same sine). Dropping the perpendicular $OD$ from $O$ to $BC$ bisects both $BC$ (so $BD = \frac{a}{2}$) and $\angle BOC$ (so $\angle BOD = A$). In right-angled $\triangle OBD$:

   

$$
\sin A = \frac{BD}{OB} = \frac{a/2}{R} \implies \frac{a}{\sin A} = 2R
$$

   Thus, all five expressions are equal:

   

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = \lambda = \frac{abc}{2\Delta} = 2R
$$

---

### Example 1: Finding the Ratio of the Greatest Side to the Perimeter

Angles of a triangle are in the ratio $4 : 1 : 1$. Find the ratio between its greatest side and its perimeter.

**Idea / Strategy:** When only the ratio of angles is given, use $A + B + C = 180^\circ$ to find the exact angles, then use the Sine Formula $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = k$ to express all three sides in terms of a single parameter $k$.

**Step 1: Find the angles of the triangle.**
Let the angles be $4x$, $x$, and $x$. Since the sum of angles in a triangle is $180^\circ$:

$$
4x + x + x = 180^\circ \implies 6x = 180^\circ \implies x = 30^\circ
$$

Therefore, the angles are $A = 120^\circ$, $B = 30^\circ$, and $C = 30^\circ$.

**Step 2: Identify the greatest side and apply the Sine Formula.**
Since $A = 120^\circ$ is the largest angle, the side opposite to it, $a$, is the greatest side. Applying the Sine Formula:

$$
\frac{a}{\sin 120^\circ} = \frac{b}{\sin 30^\circ} = \frac{c}{\sin 30^\circ}
$$

Substitute $\sin 120^\circ = \frac{\sqrt{3}}{2}$ and $\sin 30^\circ = \frac{1}{2}$:

$$
\frac{a}{\frac{\sqrt{3}}{2}} = \frac{b}{\frac{1}{2}} = \frac{c}{\frac{1}{2}}
$$

Multiply all denominators by $2$ and set the common ratio equal to $k$ ($k > 0$):

$$
\frac{a}{\sqrt{3}} = \frac{b}{1} = \frac{c}{1} = k
$$

This gives $a = \sqrt{3}k$, $b = k$, and $c = k$.

**Step 3: Compute the perimeter and the required ratio.**
The perimeter of $\triangle ABC$ is:

$$
a + b + c = \sqrt{3}k + k + k = (2 + \sqrt{3})k
$$

Therefore, the ratio of the greatest side to the perimeter is:

$$
\frac{a}{a + b + c} = \frac{\sqrt{3}k}{(2 + \sqrt{3})k} = \frac{\sqrt{3}}{2 + \sqrt{3}}
$$

---

### Example 2: Determining the Number of Possible Triangles

In $\triangle ABC$, if $b = 3$, $c = 4$, and $\angle B = \frac{\pi}{3}$, find the number of such triangles.

**Idea / Strategy:** Use the Sine Formula to solve for $\sin C$ and check whether the resulting value lies in the valid range $[-1, 1]$ (specifically $(0, 1]$ for an angle of a triangle).

**Step 1: Apply the Sine Formula.**
Using $\frac{\sin B}{b} = \frac{\sin C}{c}$:

$$
\frac{\sin\left(\frac{\pi}{3}\right)}{3} = \frac{\sin C}{4}
$$

**Step 2: Solve for $\sin C$.**
Substitute $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$:

$$
\frac{\frac{\sqrt{3}}{2}}{3} = \frac{\sin C}{4} \implies \frac{\sqrt{3}}{6} = \frac{\sin C}{4}
$$

$$
\sin C = \frac{4\sqrt{3}}{6} = \frac{2\sqrt{3}}{3} = \frac{2}{\sqrt{3}}
$$

**Step 3: Check the domain of $\sin C$.**
Since $\sqrt{3} \approx 1.732 < 2$, we have:

$$
\sin C = \frac{2}{\sqrt{3}} > 1
$$

Because $\sin C$ can never exceed $1$ for any real angle $C$, no such angle $C$ exists. Hence, the number of possible triangles with the given elements is **$0$**.

---

### Example 3: Consecutive Natural Number Sides with a Double-Angle Condition

The sides of a triangle are three consecutive natural numbers, and its largest angle is twice the smallest one. Determine the sides of the triangle.

**Idea / Strategy:** Label the consecutive sides as $n$, $n+1$, and $n+2$, match the largest and smallest angles to the longest and shortest sides, express all three angles in terms of the smallest angle $B$, and apply the Sine Formula alongside $\sin 2B$ and $\sin 3B$ identities.

**Step 1: Set up the sides and angles.**
Let the sides of $\triangle ABC$ be $n$, $n + 1$, and $n + 2$, where $n \in \mathbb{N}$:
- $AC = b = n$ (shortest side $\implies$ opposite angle $B$ is the smallest angle)
- $AB = c = n + 1$ (middle side $\implies$ opposite angle $C$)
- $BC = a = n + 2$ (longest side $\implies$ opposite angle $A$ is the largest angle)

We are given that $\angle A = 2\angle B$. Since $\angle A + \angle B + \angle C = 180^\circ$:

$$
2\angle B + \angle B + \angle C = 180^\circ \implies 3\angle B + \angle C = 180^\circ \implies \angle C = 180^\circ - 3\angle B
$$

**Step 2: Apply the Sine Formula.**
By the Sine Law:

$$
\frac{\sin A}{n + 2} = \frac{\sin B}{n} = \frac{\sin C}{n + 1}
$$

Substitute $A = 2B$ and $C = 180^\circ - 3B$ (noting that $\sin(180^\circ - 3B) = \sin 3B$):

$$
\frac{\sin 2B}{n + 2} = \frac{\sin B}{n} = \frac{\sin 3B}{n + 1}
$$

Let these three ratios be labeled (i), (ii), and (iii) respectively.

**Step 3: Equate (i) and (ii) to find $\cos B$.**

$$
\frac{2\sin B \cos B}{n + 2} = \frac{\sin B}{n}
$$

Since $B$ is an angle of a triangle, $0^\circ < B < 180^\circ$, so $\sin B \neq 0$. Dividing both sides by $\sin B$:

$$
\cos B = \frac{n + 2}{2n}
$$

**Step 4: Equate (ii) and (iii) to relate $n$ and $\cos B$.**
Using $\sin 3B = 3\sin B - 4\sin^3 B$:

$$
\frac{\sin B}{n} = \frac{3\sin B - 4\sin^3 B}{n + 1} = \frac{\sin B(3 - 4\sin^2 B)}{n + 1}
$$

Dividing both sides by $\sin B \neq 0$ and using $\sin^2 B = 1 - \cos^2 B$:

$$
\frac{n + 1}{n} = 3 - 4(1 - \cos^2 B) = -1 + 4\cos^2 B
$$

**Step 5: Substitute $\cos B = \frac{n + 2}{2n}$ and solve for $n$.**

$$
\frac{n + 1}{n} + 1 = 4\left(\frac{n + 2}{2n}\right)^2
$$

$$
\frac{2n + 1}{n} = 4\left(\frac{n^2 + 4n + 4}{4n^2}\right) = \frac{n^2 + 4n + 4}{n^2}
$$

Since $n > 0$, multiply both sides by $n^2$:

$$
n(2n + 1) = n^2 + 4n + 4 \implies 2n^2 + n = n^2 + 4n + 4
$$

$$
n^2 - 3n - 4 = 0 \implies (n - 4)(n + 1) = 0
$$

This gives $n = 4$ or $n = -1$. Since $n$ is a natural number ($n \ge 1$), $n \neq -1$, so $n = 4$.

**Step 6: Verify the triangle.**
For $n = 4$, the sides are $4, 5, 6$. Checking the triangle inequality: $4 + 5 = 9 > 6$, which is valid. Also $\cos B = \frac{4 + 2}{2(4)} = \frac{3}{4} \in (-1, 1)$.

Hence, the sides of the triangle are **$4, 5, 6$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Standard Sine Formula** | $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = \lambda$ | Any $\triangle ABC$; $0 < A, B, C < \pi$; $a, b, c > 0$ |
| **Sine Ratio via Area ($\Delta$)** | $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = \dfrac{abc}{2\Delta}$ | $\Delta = \frac{1}{2}bc\sin A > 0$ |
| **Sine Ratio via Circumradius ($R$)** | $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$ | $R = \dfrac{abc}{4\Delta} > 0$ |
| **Side-Angle Conversion** | $a = 2R\sin A,\quad b = 2R\sin B,\quad c = 2R\sin C$ | Useful for converting side equations into angle equations |
| **Sine Existence Check** | $\sin C \le 1$ | If $\sin C > 1$, $0$ triangles exist |

---

## Common Mistakes and JEE Traps

1. **Assuming a ratio of angles gives the ratio of sides directly**
   - **Wrong:** Thinking that if $A : B : C = 4 : 1 : 1$, then $a : b : c = 4 : 1 : 1$.
   - **Right:** Sides are proportional to the **sines** of the angles, not the angles themselves: $a : b : c = \sin A : \sin B : \sin C$.

2. **Forgetting to check $\sin C \le 1$ when solving for an unknown angle**
   - **Wrong:** Stopping at $\sin C = \frac{2}{\sqrt{3}}$ or assuming a triangle always exists from two sides and one non-included angle.
   - **Right:** Always verify that the computed sine value lies in $(0, 1]$. If $\sin C > 1$, no triangle exists.

3. **Dividing by $\sin B$ without checking $\sin B \neq 0$, or forgetting to reject negative/extraneous roots**
   - **Wrong:** Keeping $n = -1$ from a quadratic like $n^2 - 3n - 4 = 0$, or forgetting to check the triangle inequality for the resulting sides.
   - **Right:** In any non-degenerate triangle, $0 < B < \pi \implies \sin B > 0$ (so division by $\sin B$ is safe), side lengths must be positive, and the sum of any two sides must exceed the third.

---

## Quick Check (Try It Yourself)

1. In $\triangle ABC$, if the angles are in the ratio $1 : 2 : 3$, find the ratio of the sides $a : b : c$.

<details>
<summary>Show Answer & Explanation</summary>

Let the angles be $x, 2x, 3x$. Then $x + 2x + 3x = 180^\circ \implies 6x = 180^\circ \implies x = 30^\circ$.

So $A = 30^\circ$, $B = 60^\circ$, and $C = 90^\circ$. By the Sine Formula:

$$
a : b : c = \sin 30^\circ : \sin 60^\circ : \sin 90^\circ = \frac{1}{2} : \frac{\sqrt{3}}{2} : 1 = 1 : \sqrt{3} : 2
$$

</details>

2. In $\triangle ABC$, if $a = 10$, $A = 30^\circ$, find the circumradius $R$ of the triangle.

<details>
<summary>Show Answer & Explanation</summary>

Using the Sine Formula $2R = \frac{a}{\sin A}$:

$$
2R = \frac{10}{\sin 30^\circ} = \frac{10}{\frac{1}{2}} = 20 \implies R = 10
$$

</details>

3. In $\triangle ABC$, if $a = 5$, $b = 12$, and $\sin A = \frac{1}{2}$, how many such triangles are possible?

<details>
<summary>Show Answer & Explanation</summary>

By the Sine Formula, $\frac{\sin A}{a} = \frac{\sin B}{b}$:

$$
\frac{1/2}{5} = \frac{\sin B}{12} \implies \sin B = \frac{12}{10} = 1.2 > 1
$$

Since $\sin B$ cannot exceed $1$, **$0$ triangles** are possible.

</details>

