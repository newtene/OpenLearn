# Angle Bisectors of Two Straight Lines

## Introduction

When two straight lines intersect on a plane, they divide the plane into four angular regions two pairs of vertically opposite angles. Unless the two lines are perpendicular, one pair consists of **acute angles** and the other pair consists of **obtuse angles**. An **angle bisector** is a straight line that passes through the point of intersection and splits one of these pairs of vertically opposite angles into two equal halves.

Think of an angle bisector as the **path of equal distance**: if two straight roads cross at a junction, a walker who stays at the exact same perpendicular distance from both roads at all times will trace out one of the two angle bisectors. Because there are two pairs of vertically opposite angles at any intersection, every pair of intersecting lines has **two angle bisectors**, and these two bisectors are always perpendicular to each other.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- The general equation of a straight line $ax + by + c = 0$ and its slope $m = -\frac{a}{b}$.
- The perpendicular distance from a point $(x_1, y_1)$ to a line $ax + by + c = 0$, given by $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$.
- The angle $\theta$ between two lines of slopes $m_1$ and $m_2$, given by $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$.

---

## Combined Equation of the Angle Bisectors

![Angle bisector of an angle equidistant from both sides](assets/angle-bisector.webp)
*Figure: An angle bisector divides an angle into two equal halves; every point on it is equidistant from both lines.*

### Geometric Intuition and Derivation

Let two intersecting straight lines be:

$$
L_1: a_1 x + b_1 y + c_1 = 0
$$

$$
L_2: a_2 x + b_2 y + c_2 = 0
$$

An angle bisector is the locus of a moving point $P(x, y)$ whose perpendicular distances to $L_1$ and $L_2$ are equal. Using the perpendicular distance formula:

$$
\frac{|a_1 x + b_1 y + c_1|}{\sqrt{a_1^2 + b_1^2}} = \frac{|a_2 x + b_2 y + c_2|}{\sqrt{a_2^2 + b_2^2}}
$$

Removing the absolute value bars introduces a $\pm$ sign, yielding the **combined equation of the two angle bisectors**:

$$
\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}
$$

- Taking the **$+$ sign** gives one angle bisector.
- Taking the **$-$ sign** gives the second angle bisector.
- **Perpendicularity check:** The two angle bisectors are always at right angles to each other (their slopes satisfy $m_1 m_2 = -1$).

### Example 1: Finding Both Angle Bisectors of Two Given Lines

Find the equations of the two angle bisectors of the lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$, and verify that they are perpendicular.

**Idea / Strategy:** Substitute the coefficients of both lines into the combined angle bisector formula $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$, then separate the $+$ and $-$ cases.

**Step 1: Compute the normalizing denominators.**
For $L_1: 4x + 3y - 6 = 0$:

$$
\sqrt{a_1^2 + b_1^2} = \sqrt{4^2 + 3^2} = \sqrt{16 + 9} = 5
$$

For $L_2: 5x + 12y + 9 = 0$:

$$
\sqrt{a_2^2 + b_2^2} = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = 13
$$

**Step 2: Write the combined bisector equation.**

$$
\frac{4x + 3y - 6}{5} = \pm \frac{5x + 12y + 9}{13}
$$

**Step 3: Solve for the $+$ sign.**

$$
13(4x + 3y - 6) = 5(5x + 12y + 9)
$$

$$
52x + 39y - 78 = 25x + 60y + 45
$$

$$
27x - 21y - 123 = 0 \implies 9x - 7y - 41 = 0
$$

**Step 4: Solve for the $-$ sign.**

$$
13(4x + 3y - 6) = -5(5x + 12y + 9)
$$

$$
52x + 39y - 78 = -25x - 60y - 45
$$

$$
77x + 99y - 33 = 0 \implies 7x + 9y - 3 = 0
$$

**Step 5: Verify perpendicularity.**
The slope of $9x - 7y - 41 = 0$ is $\frac{9}{7}$, and the slope of $7x + 9y - 3 = 0$ is $-\frac{7}{9}$. Since $\left(\frac{9}{7}\right)\left(-\frac{7}{9}\right) = -1$, the two bisectors are perpendicular.

---

## Identifying the Acute and Obtuse Angle Bisectors

The combined formula gives *both* bisectors, but JEE problems frequently ask for **only the acute angle bisector** or **only the obtuse angle bisector**. There are three standard methods to tell them apart.

### Method 1: The $\tan\phi < 1$ Angle Test

Let $\phi$ be the acute angle between **one** of the bisectors and **one** of the two given lines. Since the bisector cuts the angle between the lines in half, the full angle between the two lines in that region is $2\phi$.

- If $\tan\phi < 1$, then $\phi < 45^\circ$, so $2\phi < 90^\circ$. Therefore, this bisector is the **acute angle bisector**.
- If $\tan\phi > 1$, then $\phi > 45^\circ$, so $2\phi > 90^\circ$. Therefore, this bisector is the **obtuse angle bisector**.
- If $\tan\phi = 1$, then $\phi = 45^\circ$ and $2\phi = 90^\circ$, meaning the two given lines are perpendicular.

### Method 2: The Constant-Sign ($c_1, c_2 > 0$) and $a_1 a_2 + b_1 b_2$ Rule

This is the fastest algebraic test and simultaneously tells you which angle contains the origin:

1. Check whether the constant terms $c_1$ and $c_2$ in $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ are **positive**. If either constant term is negative, multiply both sides of that equation by $-1$ so that $c_1 > 0$ and $c_2 > 0$.
2. Compute the sign of $a_1 a_2 + b_1 b_2$ using the coefficients from the adjusted equations.
3. Choose the sign in $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ according to the table below:

| Sign of $a_1 a_2 + b_1 b_2$ (with $c_1, c_2 > 0$) | Obtuse Angle Bisector | Acute Angle Bisector |
| :--- | :--- | :--- |
| $+$ ($a_1 a_2 + b_1 b_2 > 0$) | Use $+$ sign | Use $-$ sign |
| $-$ ($a_1 a_2 + b_1 b_2 < 0$) | Use $-$ sign | Use $+$ sign |

### Method 3: Comparing Perpendicular Distances $|p|$ and $|q|$

Let $u_1 = 0$ and $u_2 = 0$ be the two bisectors of $L_1 = 0$ and $L_2 = 0$. Pick any convenient point $P$ on one of the given lines (say $L_1 = 0$, avoiding the intersection point) and drop perpendiculars of lengths $|p|$ and $|q|$ from $P$ onto $u_1 = 0$ and $u_2 = 0$ respectively.

- $|p| < |q| \implies u_1 = 0$ is the **acute angle bisector**.
- $|p| > |q| \implies u_1 = 0$ is the **obtuse angle bisector**.
- $|p| = |q| \implies$ the given lines $L_1 = 0$ and $L_2 = 0$ are **perpendicular**.

```mermaid
flowchart TD
    A["Find both bisectors u1 = 0 and u2 = 0"] --> B{"Which identification method?"}
    B --> C["Method 1: Angle phi with L1"]
    B --> D["Method 2: Make c1, c2 > 0"]
    B --> E["Method 3: Point P on L1"]
    C --> C1["tan(phi) < 1 -> Acute; tan(phi) > 1 -> Obtuse"]
    D --> D1["a1*a2 + b1*b2 > 0 -> (+) Obtuse, (-) Acute"]
    D --> D2["a1*a2 + b1*b2 < 0 -> (+) Acute, (-) Obtuse"]
    E --> E1["|p| < |q| -> u1 is Acute; |p| > |q| -> u1 is Obtuse"]
```

### Example 2: Finding Obtuse and Acute Bisectors via the $\tan\phi$ Test

For the lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$, identify which of the two bisectors $9x - 7y - 41 = 0$ and $7x + 9y - 3 = 0$ is the obtuse angle bisector and which is the acute angle bisector.

**Idea / Strategy:** Find the acute angle $\phi$ between the line $4x + 3y - 6 = 0$ and the bisector $9x - 7y - 41 = 0$, and compare $\tan\phi$ with $1$.

**Step 1: Find the slopes of the chosen line and bisector.**
- Slope of $4x + 3y - 6 = 0$ is $m_1 = -\frac{4}{3}$.
- Slope of the bisector $9x - 7y - 41 = 0$ is $m_b = \frac{9}{7}$.

**Step 2: Compute $\tan\phi$.**

$$
\tan\phi = \left|\frac{m_1 - m_b}{1 + m_1 m_b}\right| = \left|\frac{-\frac{4}{3} - \frac{9}{7}}{1 + \left(-\frac{4}{3}\right)\left(\frac{9}{7}\right)}\right| = \left|\frac{-\frac{28 + 27}{21}}{1 - \frac{36}{21}}\right| = \left|\frac{-\frac{55}{21}}{-\frac{15}{21}}\right| = \frac{55}{15} = \frac{11}{3}
$$

**Step 3: Compare $\tan\phi$ with $1$.**
Since $\tan\phi = \frac{11}{3} > 1$, we have $\phi > 45^\circ$, so $2\phi > 90^\circ$.
- **Obtuse angle bisector:** $9x - 7y - 41 = 0$.
- **Acute angle bisector:** $7x + 9y - 3 = 0$.

### Example 3: Verifying Acute vs. Obtuse via the $a_1 a_2 + b_1 b_2$ Rule and $|p|$ vs. $|q|$

Confirm the acute and obtuse angle bisectors of $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$ using (a) the $a_1 a_2 + b_1 b_2$ rule and (b) the perpendicular distance comparison from a point $P$ on $L_1 = 0$.

**Idea / Strategy:** For (a), make both constant terms positive and check the sign of $a_1 a_2 + b_1 b_2$. For (b), pick a point $P$ on $4x + 3y - 6 = 0$ and compare its perpendicular distances to both bisectors.

**Part (a): Using $c_1, c_2 > 0$ and $a_1 a_2 + b_1 b_2$**

**Step 1: Make both constant terms positive.**
Multiply $4x + 3y - 6 = 0$ by $-1$:

$$
-4x - 3y + 6 = 0 \quad (a_1 = -4,\; b_1 = -3,\; c_1 = 6 > 0)
$$

The second line already has a positive constant term:

$$
5x + 12y + 9 = 0 \quad (a_2 = 5,\; b_2 = 12,\; c_2 = 9 > 0)
$$

**Step 2: Compute $a_1 a_2 + b_1 b_2$.**

$$
a_1 a_2 + b_1 b_2 = (-4)(5) + (-3)(12) = -20 - 36 = -56 < 0
$$

**Step 3: Apply the sign rule.**
Since $a_1 a_2 + b_1 b_2 < 0$, the **$+$ sign** gives the **acute** angle bisector:

$$
\frac{-4x - 3y + 6}{\sqrt{(-4)^2 + (-3)^2}} = +\frac{5x + 12y + 9}{\sqrt{5^2 + 12^2}}
$$

$$
\frac{-4x - 3y + 6}{5} = \frac{5x + 12y + 9}{13}
$$

$$
-52x - 39y + 78 = 25x + 60y + 45 \implies 77x + 99y - 33 = 0 \implies 7x + 9y - 3 = 0
$$

And the **$-$ sign** gives the **obtuse** angle bisector, $9x - 7y - 41 = 0$.

**Part (b): Using perpendicular distances $|p|$ and $|q|$**

**Step 1: Pick a point $P$ on $L_1: 4x + 3y - 6 = 0$.**
Setting $x = 0$ gives $3y = 6 \implies y = 2$, so $P(0, 2)$ lies on $L_1 = 0$.

**Step 2: Compute perpendicular distances to $u_1: 7x + 9y - 3 = 0$ and $u_2: 9x - 7y - 41 = 0$.**

$$
|p| = \frac{|7(0) + 9(2) - 3|}{\sqrt{7^2 + 9^2}} = \frac{15}{\sqrt{130}}
$$

$$
|q| = \frac{|9(0) - 7(2) - 41|}{\sqrt{9^2 + (-7)^2}} = \frac{|-55|}{\sqrt{130}} = \frac{55}{\sqrt{130}}
$$

Since $|p| < |q|$, $u_1: 7x + 9y - 3 = 0$ is the **acute angle bisector** and $u_2: 9x - 7y - 41 = 0$ is the **obtuse angle bisector**.

---

## Bisector of the Angle Containing the Origin or a Given Point

### Bisector Containing the Origin $(0, 0)$

When both line equations are written with **positive constant terms** ($c_1 > 0$ and $c_2 > 0$), evaluating $L_1(x, y) = a_1 x + b_1 y + c_1$ and $L_2(x, y) = a_2 x + b_2 y + c_2$ at the origin $(0, 0)$ gives $L_1(0, 0) = c_1 > 0$ and $L_2(0, 0) = c_2 > 0$. Because both expressions have the same sign at $(0, 0)$, any point $(x, y)$ in the same angular region as the origin must also give the same sign for $L_1(x, y)$ and $L_2(x, y)$.

Therefore, once $c_1 > 0$ and $c_2 > 0$, taking the **$+$ sign** in

$$
\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = +\frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}
$$

always gives the **bisector of the angle containing the origin**.

### Bisector Containing Any Given Point $(\alpha, \beta)$

The same logic extends to any point $P(\alpha, \beta)$ not lying on either line:
1. Evaluate $L_1(\alpha, \beta) = a_1 \alpha + b_1 \beta + c_1$ and $L_2(\alpha, \beta) = a_2 \alpha + b_2 \beta + c_2$.
2. If $L_1(\alpha, \beta)$ and $L_2(\alpha, \beta)$ have the **same sign** (both positive or both negative), use the **$+$ sign** in $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$.
3. If $L_1(\alpha, \beta)$ and $L_2(\alpha, \beta)$ have **opposite signs**, use the **$-$ sign**.

### Example 4: Bisector of the Angle Containing the Origin

Find the equation of the bisector of the angle between $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$ which contains the origin, and state whether the origin lies in the acute or obtuse angle.

**Idea / Strategy:** Rewrite both lines so that their constant terms are positive, then use the $+$ sign for the origin-containing bisector and check $a_1 a_2 + b_1 b_2$ to classify the region.

**Step 1: Make the constant terms positive.**

$$
4x + 3y - 6 = 0 \implies -4x - 3y + 6 = 0
$$

$$
5x + 12y + 9 = 0
$$

**Step 2: Take the $+$ sign for the origin-containing bisector.**

$$
\frac{-4x - 3y + 6}{5} = +\frac{5x + 12y + 9}{13}
$$

$$
-52x - 39y + 78 = 25x + 60y + 45
$$

$$
77x + 99y - 33 = 0 \implies 7x + 9y - 3 = 0
$$

**Step 3: Determine whether the origin lies in the acute or obtuse angle.**
From the positive-constant equations, $a_1 a_2 + b_1 b_2 = (-4)(5) + (-3)(12) = -56 < 0$. Because $a_1 a_2 + b_1 b_2 < 0$, the $+$ sign gives the acute angle bisector. Therefore, the origin lies in the **acute angle** region, and its bisector is $7x + 9y - 3 = 0$.

### Example 5: Bisector of the Angle Containing a Given Point $(1, 2)$

For the straight lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$, find the equation of the bisector of the angle which contains the point $(1, 2)$.

**Idea / Strategy:** Substitute $(1, 2)$ into $L_1(x, y) = 4x + 3y - 6$ and $L_2(x, y) = 5x + 12y + 9$ and check whether their signs match.

**Step 1: Evaluate $L_1(1, 2)$ and $L_2(1, 2)$.**

$$
L_1(1, 2) = 4(1) + 3(2) - 6 = 4 > 0
$$

$$
L_2(1, 2) = 5(1) + 12(2) + 9 = 38 > 0
$$

**Step 2: Select the sign and simplify.**
Since both $L_1(1, 2)$ and $L_2(1, 2)$ are positive (same sign), the **$+$ sign** gives the required bisector:

$$
\frac{4x + 3y - 6}{5} = +\frac{5x + 12y + 9}{13}
$$

$$
52x + 39y - 78 = 25x + 60y + 45
$$

$$
27x - 21y - 123 = 0 \implies 9x - 7y - 41 = 0
$$

---

## Lines Through $P(x_1, y_1)$ Equally Inclined to Two Given Lines

A line that is **equally inclined** to two intersecting lines $L_1 = 0$ and $L_2 = 0$ makes the same angle with both of them. Because any angle bisector of $L_1 = 0$ and $L_2 = 0$ is equally inclined to both lines, any line **parallel** to either angle bisector is also equally inclined to both lines.

Therefore, the equations of the straight lines passing through a given point $P(x_1, y_1)$ and equally inclined to $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ are simply the lines **parallel to the two angle bisectors** and passing through $P(x_1, y_1)$.

If the two angle bisectors are $A_1 x + B_1 y + C_1 = 0$ and $A_2 x + B_2 y + C_2 = 0$, the required lines through $P(x_1, y_1)$ are:

$$
A_1(x - x_1) + B_1(y - y_1) = 0 \quad \text{and} \quad A_2(x - x_1) + B_2(y - y_1) = 0
$$

### Example 6: Lines Through a Point Equally Inclined to Two Given Lines

Find the equations of the straight lines passing through $P(2, -1)$ that are equally inclined to the lines $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$.

**Idea / Strategy:** Find the two angle bisectors of the given lines, then write the equations of the lines parallel to each bisector passing through $P(2, -1)$.

**Step 1: Recall the two angle bisectors.**
From Example 1, the two angle bisectors of $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$ are:

$$
u_1: 9x - 7y - 41 = 0 \quad \text{and} \quad u_2: 7x + 9y - 3 = 0
$$

**Step 2: Write the line through $P(2, -1)$ parallel to $u_1 = 0$.**

$$
9(x - 2) - 7(y - (-1)) = 0
$$

$$
9x - 18 - 7y - 7 = 0 \implies 9x - 7y - 25 = 0
$$

**Step 3: Write the line through $P(2, -1)$ parallel to $u_2 = 0$.**

$$
7(x - 2) + 9(y - (-1)) = 0
$$

$$
7x - 14 + 9y + 9 = 0 \implies 7x + 9y - 5 = 0
$$

The two required lines are $9x - 7y - 25 = 0$ and $7x + 9y - 5 = 0$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Combined angle bisectors | $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ | $a_1 b_2 \neq a_2 b_1$ (intersecting lines) |
| $\tan\phi$ acute/obtuse test | $\tan\phi < 1 \implies$ acute; $\tan\phi > 1 \implies$ obtuse | $\phi$ is acute angle between one line and one bisector |
| $a_1 a_2 + b_1 b_2$ test | $>0$: $+$ is obtuse, $-$ is acute; $<0$: $+$ is acute, $-$ is obtuse | Must first make $c_1 > 0$ and $c_2 > 0$ |
| Distance $|p|$ vs. $|q|$ test | $\|p\| < \|q\| \implies u_1$ is acute; $\|p\| > \|q\| \implies u_1$ is obtuse | $P$ on $L_1 = 0$; $p, q$ perpendiculars to $u_1, u_2$ |
| Origin-containing bisector | $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = +\frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ | Must first make $c_1 > 0$ and $c_2 > 0$ |
| Point $(\alpha, \beta)$-containing bisector | Use $+$ if $L_1(\alpha, \beta)$ and $L_2(\alpha, \beta)$ have same sign; $-$ if opposite | $(\alpha, \beta)$ not on $L_1 = 0$ or $L_2 = 0$ |
| Lines through $P(x_1, y_1)$ equally inclined to $L_1, L_2$ | Lines through $P(x_1, y_1)$ parallel to the two angle bisectors | Applies to any pair of intersecting lines |

---

## Common Mistakes and JEE Traps

1. **Forgetting to make $c_1, c_2 > 0$ before using the $a_1 a_2 + b_1 b_2$ rule:**
   - **Wrong:** Computing $a_1 a_2 + b_1 b_2$ directly on $4x + 3y - 6 = 0$ and $5x + 12y + 9 = 0$ as $(4)(5) + (3)(12) = 56 > 0$ and concluding the $+$ sign gives the obtuse bisector.
   - **Right:** First multiply $4x + 3y - 6 = 0$ by $-1$ to get $-4x - 3y + 6 = 0$ so that $c_1 = 6 > 0$. Then $a_1 a_2 + b_1 b_2 = (-4)(5) + (-3)(12) = -56 < 0$.

2. **Assuming the origin always lies in the acute angle:**
   - **Wrong:** Assuming the origin-containing bisector is automatically the acute angle bisector.
   - **Right:** The origin lies in the acute angle only when $a_1 a_2 + b_1 b_2 < 0$ (after making $c_1, c_2 > 0$). If $a_1 a_2 + b_1 b_2 > 0$, the origin lies in the obtuse angle.

3. **Confusing "equally inclined to $L_1$ and $L_2$" with "the angle bisectors themselves":**
   - **Wrong:** Answering with the angle bisectors even when the required lines must pass through a point $P(x_1, y_1)$ not on the bisectors.
   - **Right:** The required lines are **parallel** to the angle bisectors and pass through $P(x_1, y_1)$.

---

## Quick Check (Try It Yourself)

### Question 1
Find the combined and individual equations of the angle bisectors of $3x + 4y - 7 = 0$ and $12x - 5y + 11 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\frac{3x + 4y - 7}{\sqrt{3^2 + 4^2}} = \pm \frac{12x - 5y + 11}{\sqrt{12^2 + (-5)^2}}$:

$$
\frac{3x + 4y - 7}{5} = \pm \frac{12x - 5y + 11}{13}
$$

- Taking the $+$ sign: $39x + 52y - 91 = 60x - 25y + 55 \implies 21x - 77y + 146 = 0$.
- Taking the $-$ sign: $39x + 52y - 91 = -60x + 25y - 55 \implies 99x + 27y - 36 = 0 \implies 11x + 3y - 4 = 0$.

</details>

### Question 2
Which of the two bisectors from Question 1 is the **acute** angle bisector?

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $3x + 4y - 7 = 0$ with a positive constant term: $-3x - 4y + 7 = 0$. The second line $12x - 5y + 11 = 0$ already has $c_2 = 11 > 0$.

Now compute $a_1 a_2 + b_1 b_2$:

$$
a_1 a_2 + b_1 b_2 = (-3)(12) + (-4)(-5) = -36 + 20 = -16 < 0
$$

Since $a_1 a_2 + b_1 b_2 < 0$, the $+$ sign gives the acute angle bisector:

$$
\frac{-3x - 4y + 7}{5} = +\frac{12x - 5y + 11}{13} \implies 11x + 3y - 4 = 0
$$

</details>

### Question 3
Find the equations of the lines passing through $(1, -2)$ and equally inclined to $x + 2y - 3 = 0$ and $2x - y + 5 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First find the angle bisectors:

$$\frac{x + 2y - 3}{\sqrt{1^2 + 2^2}} = \pm \frac{2x - y + 5}{\sqrt{2^2 + (-1)^2}} \implies x + 2y - 3 = \pm (2x - y + 5)$$

- Taking $+$: $x - 3y + 8 = 0$.
- Taking $-$: $3x + y + 2 = 0$.

Lines through $(1, -2)$ parallel to these bisectors:

$$(x - 1) - 3(y + 2) = 0 \implies x - 3y - 7 = 0$$

$$3(x - 1) + (y + 2) = 0 \implies 3x + y - 1 = 0$$

</details>

