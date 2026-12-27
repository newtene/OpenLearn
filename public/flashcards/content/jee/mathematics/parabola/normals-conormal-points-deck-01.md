---
deckId: "jee-mathematics-parabola-normals-conormal-points-deck-01"
lessonId: "jee-mathematics-parabola-normals-conormal-points"
title: "Normals to a Parabola: Equations, Slope Form & Transformations"
subject: "Mathematics"
chapter: "Parabola"
description: "Core concepts, point/parametric/slope forms of normals to y^2 = 4ax, foot of the normal, and transformation rules for other standard parabolas."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, normals, geometric-definition]
- **Source:** normals-conormal-points.md

**Front:**
What is the geometric definition of a normal to a parabola at a given point $P$?

**Hint:**
Think about the relationship between the tangent line at $P$ and the line perpendicular to it passing through $P$.

**Solution:**
**Answer:** A normal to a parabola at a point $P$ is the straight line passing through $P$ that is perpendicular (at $90^\circ$) to the tangent line at $P$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, normals, point-form]
- **Source:** normals-conormal-points.md

**Front:**
What is the equation of the normal to the standard parabola $y^2 = 4ax$ in **point form** at the point $P(x_1, y_1)$?

**Hint:**
Find the tangent slope $m_T = \frac{2a}{y_1}$, take its negative reciprocal $m_N = -\frac{y_1}{2a}$, and use point-slope form.

**Solution:**
**Answer:** The point form equation of the normal is:
$$y - y_1 = -\frac{y_1}{2a}(x - x_1)$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parabola, normals, parametric-form]
- **Source:** normals-conormal-points.md

**Front:**
Derive the parametric equation of the normal to $y^2 = 4ax$ at the point $P(at^2, 2at)$.

**Hint:**
Substitute $x_1 = at^2$ and $y_1 = 2at$ into the point form equation $y - y_1 = -\frac{y_1}{2a}(x - x_1)$.

**Solution:**
**Answer:** 
1. Substitute $x_1 = at^2, y_1 = 2at$ into $y - y_1 = -\frac{y_1}{2a}(x - x_1)$.
2. Simplify the slope: $-\frac{2at}{2a} = -t$.
3. Expand: $y - 2at = -t(x - at^2) \implies y + tx = 2at + at^3$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, normals, parametric-form]
- **Source:** normals-conormal-points.md

**Front:**
What is the parametric form of the normal to $y^2 = 4ax$ at parameter $t$, and how can it be expressed as a cubic in $t$?

**Hint:**
Rearrange the standard linear parametric equation $y + tx = 2at + at^3$ into powers of $t$.

**Solution:**
**Answer:** Linear form: $y + tx = 2at + at^3$. Cubic form in $t$:
$$at^3 + (2a - x)t - y = 0$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normals, slope-form, foot-of-normal]
- **Source:** normals-conormal-points.md

**Front:**
What is the **slope form** equation of a normal to $y^2 = 4ax$ with slope $m$, and what are the coordinates of the corresponding **foot of the normal** on the parabola?

**Hint:**
Use the relation $m = -t$ and substitute $t = -m$ into the parametric normal equation and parametric coordinates $(at^2, 2at)$.

**Solution:**
**Answer:** Slope form: $y = mx - 2am - am^3$. Foot of the normal: $(am^2, -2am)$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parabola, normals, slope-form-derivation]
- **Source:** normals-conormal-points.md

**Front:**
Show how the slope-form equation $y = mx - 2am - am^3$ is derived from the parametric normal equation $y + tx = 2at + at^3$.

**Hint:**
Let the slope of the normal be $m$. Since the parametric normal has slope $-t$, equate $m = -t$ (or $t = -m$) and substitute into $y + tx = 2at + at^3$.

**Solution:**
**Answer:**
1. The parametric normal is $y + tx = 2at + at^3 \implies y = -tx + 2at + at^3$.
2. Its slope is $-t$. Let slope $m = -t$, so $t = -m$.
3. Substitute $t = -m$: $y = -(-m)x + 2a(-m) + a(-m)^3 = mx - 2am - am^3$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parabola, normals, numerical-example]
- **Source:** normals-conormal-points.md

**Front:**
Find the equation of the normal to the parabola $y^2 = 16x$ having slope $m = -\frac{1}{4}$.

**Hint:**
Identify $a$ from $y^2 = 4ax$ and substitute into the slope form $y = mx - 2am - am^3$.

**Solution:**
**Answer:** 
1. Here $4a = 16 \implies a = 4$.
2. Substitute $a = 4, m = -1/4$ into $y = mx - 2am - am^3$:
$$y = -\frac{1}{4}x - 2(4)\left(-\frac{1}{4}\right) - 4\left(-\frac{1}{4}\right)^3 = -\frac{1}{4}x + 2 + \frac{1}{16} = -\frac{1}{4}x + \frac{33}{16}$$
3. Multiply by 16: $4x + 16y = 33$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola, normals, transformation-rules]
- **Source:** normals-conormal-points.md

**Front:**
What is the slope-form equation of the normal to the left-opening parabola $y^2 = -4ax$?

**Hint:**
Use the transformation rule $R(x, y, -a, m)$ applied to the standard normal $y = mx - 2am - am^3$.

**Solution:**
**Answer:** Replacing $a$ with $-a$ in $y = mx - 2am - am^3$ gives:
$$y = mx + 2am + am^3$$

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normals, upward-parabola]
- **Source:** normals-conormal-points.md

**Front:**
What is the slope-form equation of the normal to the upward-opening parabola $x^2 = 4ay$?

**Hint:**
Apply the transformation rule $R\left(y, x, a, \frac{1}{m}\right)$ to swap coordinates and replace $m$ with $1/m$ in $y = mx - 2am - am^3$.

**Solution:**
**Answer:** Replacing $x$ with $y$, $y$ with $x$, and $m$ with $1/m$ in $y = mx - 2am - am^3$ yields:
$$y = mx + 2a + \frac{a}{m^2} \quad (\text{for } m \neq 0)$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normals, shifted-parabola]
- **Source:** normals-conormal-points.md

**Front:**
What is the equation of the normal in slope form for the shifted parabola $(y - \beta)^2 = 4a(x - \alpha)$?

**Hint:**
Substitute shifted coordinates $X = x - \alpha$ and $Y = y - \beta$ into the standard slope-form equation.

**Solution:**
**Answer:** 
$$y - \beta = m(x - \alpha) - 2am - am^3$$

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, normals, common-mistake]
- **Source:** normals-conormal-points.md

**Front:**
What is the most common sign error students make when writing the slope-form normal equation for $y^2 = 4ax$, and what is the correct relation between parameter $t$ and slope $m$?

**Hint:**
Check how $m$ relates to $t$ in the parametric normal $y + tx = 2at + at^3$.

**Solution:**
**Answer:** 
- **Mistake:** Writing $y = mx + 2am + am^3$.
- **Correction:** Since the slope of the parametric normal $y + tx = \dots$ is $-t$, we have $m = -t \implies t = -m$. Substituting this gives $y = mx - 2am - am^3$ (with minus signs).

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parabola, normals, geometry, asset-reference]
- **Source:** normals-conormal-points.md

**Front:**
Describe the geometric configuration shown in `assets/parabola-tangent-normal.webp` regarding the tangent and normal at a point on a parabola.

**Hint:**
Refer to the angle between the tangent and normal lines at point $P(x_1, y_1)$ on the curve $y^2 = 4ax$.

**Solution:**
**Answer:** The diagram illustrates a parabola with a point $P$ on the curve, showing the tangent line touching $P$ and the normal line passing perpendicularly ($90^\circ$) through $P$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normals, verification]
- **Source:** normals-conormal-points.md

**Front:**
Verify whether the line $x - y - 3 = 0$ is a normal to the parabola $y^2 = 4x$.

**Hint:**
Rewrite the line in slope-form $y = mx + c$, find $m$, and check if $c$ equals $-2am - am^3$ for $a = 1$.

**Solution:**
**Answer:**
1. Rewrite as $y = x - 3$, so $m = 1$ and $a = 1$.
2. Compute expected $c$: $-2(1)(1) - (1)^3 = -2 - 1 = -3$.
3. Since $c = -3$, the line $x - y - 3 = 0$ is indeed a normal to $y^2 = 4x$.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, normals, vertex-normal]
- **Source:** normals-conormal-points.md

**Front:**
What is the equation of the normal to $y^2 = 4ax$ at the vertex $(0, 0)$?

**Hint:**
At the vertex $(0, 0)$, $y_1 = 0$. What is the tangent and its perpendicular line?

**Solution:**
**Answer:** At the vertex $(0, 0)$, the tangent is the $y$-axis ($x = 0$), so the normal is the $x$-axis, whose equation is **$y = 0$**.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, normals, parametric-point]
- **Source:** normals-conormal-points.md

**Front:**
If the normal at $P(at^2, 2at)$ on $y^2 = 4ax$ is $y + tx = 2at + at^3$, what is its $y$-intercept?

**Hint:**
Set $x = 0$ in the parametric normal equation.

**Solution:**
**Answer:** Setting $x = 0$ yields $y = 2at + at^3$. The $y$-intercept is $2at + at^3$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, normals, slope-form-derivation]
- **Source:** normals-conormal-points.md

**Front:**
Derive the slope-form normal equation for $x^2 = 4ay$ starting from the standard normal $y = mx - 2am - am^3$ for $y^2 = 4ax$.

**Hint:**
Apply the symmetry transformation swapping $x$ and $y$, replacing $a$ with $a$, and replacing $m$ with $1/m$.

**Solution:**
**Answer:**
1. Start with standard normal for $y^2 = 4ax$: $y = mx - 2am - am^3$.
2. For $x^2 = 4ay$, swap $x \leftrightarrow y$ and replace slope $m$ with $1/m$:
$$x = \left(\frac{1}{m}\right)y - 2a\left(\frac{1}{m}\right) - a\left(\frac{1}{m}\right)^3$$
3. Multiply by $m^3$ and rearrange to get $y = mx + 2a + \frac{a}{m^2}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parabola, normals, slope-domain]
- **Source:** normals-conormal-points.md

**Front:**
Why does the slope-form normal formula for $x^2 = 4ay$ require $m \neq 0$?

**Hint:**
Look at where $m$ appears in the denominator of the equation $y = mx + 2a + \frac{a}{m^2}$.

**Solution:**
**Answer:** The term $\frac{a}{m^2}$ has $m$ in the denominator, so $m$ cannot be zero. (Geometrically, $m = 0$ corresponds to a horizontal tangent of the parabola $x^2 = 4ay$, for which the normal is vertical, i.e., $x = \text{constant}$).

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, normals, shifted-curve]
- **Source:** normals-conormal-points.md

**Front:**
Write the equation of the normal to $(x - 2)^2 = 8(y - 1)$ in slope form with slope $m$.

**Hint:**
Here $\alpha = 2, \beta = 1$, and $4a = 8 \implies a = 2$. Use the transformation rule for upward shifted parabolas.

**Solution:**
**Answer:** Using $y - \beta = m(x - \alpha) + 2a + \frac{a}{m^2}$:
$$y - 1 = m(x - 2) + 2(2) + \frac{2}{m^2} \implies y - 1 = m(x - 2) + 4 + \frac{2}{m^2}$$

---

## Card 19
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [parabola, normals, sign-comparison]
- **Source:** normals-conormal-points.md

**Front:**
Compare the slope-form normal equations for $y^2 = 4ax$ and $y^2 = -4ax$. What is the structural difference?

**Hint:**
Look at the signs of the linear and cubic terms in $m$.

**Solution:**
**Answer:** 
- For $y^2 = 4ax$: $y = mx \mathbf{-} 2am \mathbf{-} am^3$
- For $y^2 = -4ax$: $y = mx \mathbf{+} 2am \mathbf{+} am^3$
The signs of the $m$ terms are reversed due to the reflection across the $y$-axis.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [parabola, normals, self-test]
- **Source:** normals-conormal-points.quiz.json

**Front:**
If the normal to $y^2 = 16x$ has slope $-\frac{1}{4}$, which of the following represents its simplified cartesian equation? (A) $x + 4y + 1 = 0$, (B) $4x + 16y = 33$, (C) $4x - 16y = 33$, (D) $x - 4y = 33$.

**Hint:**
Substitute $a = 4$ and $m = -1/4$ into $y = mx - 2am - am^3$ and clear fractions.

**Solution:**
**Answer:** **(B)** $4x + 16y = 33$. (Solution: $y = -\frac{1}{4}x + 2 + \frac{1}{16} = -\frac{1}{4}x + \frac{33}{16} \implies 4x + 16y = 33$.)
