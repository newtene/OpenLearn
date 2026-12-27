---
deckId: "jee-mathematics-straight-lines-reflection-angles-inequalities-deck-01"
lessonId: "jee-mathematics-straight-lines-reflection-angles-inequalities"
title: "Foot of Perpendicular and Point Reflection"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Master finding the foot of perpendicular from a point to a line and reflecting points across axes, lines, and origins."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [foot-of-perpendicular, coordinate-geometry, definition]
- **Source:** lesson-notes

**Front:**
What is the geometric definition of the foot of the perpendicular from an external point $P(x_1, y_1)$ onto a straight line $L$?

**Hint:**
Think about dropping a plumb line from $P$ down to $L$. Where does it hit?

**Solution:**
**Answer:**
1. It is the unique point $M(\alpha, \beta)$ on the line $L$ where the perpendicular line dropped from $P$ intersects $L$.
2. The segment $PM$ is perpendicular to $L$, minimizing the distance from $P$ to any point on $L$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [foot-of-perpendicular, formula, coordinate-geometry]
- **Source:** lesson-notes

**Front:**
State the parametric formula for the coordinates $(\alpha, \beta)$ of the foot of the perpendicular from $P(x_1, y_1)$ onto the line $ax + by + c = 0$.

**Hint:**
Use the ratio involving the coefficients $a$ and $b$ and the perpendicularity condition.

**Solution:**
**Answer:**
1. The formula is:
$$
\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$
2. Solving for $\alpha$ and $\beta$ yields the exact projection coordinates.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [foot-of-perpendicular, derivation, slopes]
- **Source:** lesson-notes

**Front:**
Outline the key steps to derive the foot of the perpendicular formula using slopes and line satisfaction.

**Hint:**
Equate the slope of segment $PM$ to the negative reciprocal of the given line's slope, then enforce that $M$ lies on $ax + by + c = 0$.

**Solution:**
**Answer:**
1. Given line slope is $-\frac{a}{b}$, so segment $PM$ has slope $\frac{b}{a}$, giving $\frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = \lambda$.
2. Express $\alpha = x_1 + a\lambda$ and $\beta = y_1 + b\lambda$.
3. Substitute $(\alpha, \beta)$ into $ax + by + c = 0$ to solve for $\lambda = -\frac{ax_1 + by_1 + c}{a^2 + b^2}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [foot-of-perpendicular, problem-solving, application]
- **Source:** lesson-notes

**Front:**
Find the foot of the perpendicular from $P(-3, 5)$ onto the line $x - y + 2 = 0$ using the direct formula.

**Hint:**
Identify $x_1 = -3, y_1 = 5$ and $a = 1, b = -1, c = 2$, then evaluate $\lambda$.

**Solution:**
**Answer:**
1. Substitute into formula: $\frac{\alpha - (-3)}{1} = \frac{\beta - 5}{-1} = -\frac{1(-3) + (-1)(5) + 2}{1^2 + (-1)^2}$.
2. Simplify RHS: $-\frac{-8 + 2}{2} = -\frac{-6}{2} = 3$.
3. Equate ratios: $\alpha + 3 = 3 \implies \alpha = 0$; $\frac{\beta - 5}{-1} = 3 \implies \beta = 2$.
4. Foot of perpendicular is $(0, 2)$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [reflection, axes, symmetry]
- **Source:** lesson-notes

**Front:**
Compare the transformations of coordinates when reflecting a point $P(x, y)$ across the $x$-axis versus the $y$-axis.

**Hint:**
Which coordinate changes sign for a horizontal mirror versus a vertical mirror?

**Solution:**
**Answer:**
1. Across the $x$-axis ($y = 0$): $x$ remains unchanged, $y$ becomes $-y$, giving $(x, -y)$.
2. Across the $y$-axis ($x = 0$): $y$ remains unchanged, $x$ becomes $-x$, giving $(-x, y)$.

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection, origin, line-y-equals-x]
- **Source:** lesson-notes

**Front:**
What are the image coordinates of a point $P(x, y)$ when reflected across the origin $(0, 0)$ and across the line $y = x$?

**Hint:**
Origin reflection negates both coordinates; $y = x$ reflection swaps them.

**Solution:**
**Answer:**
1. Reflection across the origin $(0, 0)$: $(-x, -y)$ (both signs flip).
2. Reflection across the line $y = x$: $(y, x)$ (coordinates swap positions).

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [reflection, mirror-image, formula]
- **Source:** lesson-notes

**Front:**
State the formula for the mirror image $Q(h, k)$ of a point $P(x_1, y_1)$ across an arbitrary line $ax + by + c = 0$.

**Hint:**
It is similar to the foot of perpendicular formula, but with a factor of $2$ in the numerator.

**Solution:**
**Answer:**
1. The formula is:
$$
\frac{h - x_1}{a} = \frac{k - y_1}{b} = -\frac{2(ax_1 + by_1 + c)}{a^2 + b^2}
$$
2. This accounts for the foot of perpendicular being the midpoint of $PQ$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [reflection, midpoint, derivation]
- **Source:** lesson-notes

**Front:**
How is the reflection formula of a point across a line derived using the foot of the perpendicular?

**Hint:**
Use the midpoint formula relating $P(x_1, y_1)$, $Q(h, k)$, and the foot of the perpendicular $M(\alpha, \beta)$.

**Solution:**
**Answer:**
1. The foot of perpendicular $M(\alpha, \beta)$ is the midpoint of $PQ$, so $\alpha = \frac{x_1 + h}{2}$ and $\beta = \frac{y_1 + k}{2}$.
2. Substitute $\alpha$ and $\beta$ into the foot of perpendicular formula to solve for $h$ and $k$, introducing the factor of $2$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [reflection, mirror-line, parameter-solving]
- **Source:** lesson-notes

**Front:**
If the image of $P(1, 3)$ in the line mirror $2x + y - k = 0$ is $Q(5, 5)$, find the value of $k$.

**Hint:**
The midpoint of $PQ$ must lie on the mirror line $2x + y - k = 0$.

**Solution:**
**Answer:**
1. Find the midpoint $M$ of $PQ$: $M = \left(\frac{1+5}{2}, \frac{3+5}{2}\right) = (3, 4)$.
2. Substitute $M(3, 4)$ into the mirror equation: $2(3) + 4 - k = 0$.
3. Solve for $k$: $10 - k = 0 \implies k = 10$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [reflection, perpendicularity, common-mistakes]
- **Source:** lesson-notes

**Front:**
What common error occurs when students try to find the reflection of a point by only enforcing that the midpoint lies on the mirror line?

**Hint:**
Does a line passing through the midpoint guarantee that $PQ$ is perpendicular to the mirror?

**Solution:**
**Answer:**
1. Enforcing only that the midpoint lies on the mirror line ensures $Q$ lies on some symmetric plane, but not necessarily the *perpendicular* reflection.
2. You must also enforce that the slope of $PQ$ is the negative reciprocal of the mirror line's slope (or use the complete two-condition formulation).

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [foot-of-perpendicular, assets, visualization]
- **Source:** lesson-notes

**Front:**
What does the asset `assets/foot-of-perpendicular.webp` illustrate in coordinate geometry?

**Hint:**
It shows an external point projecting onto a line.

**Asset:** assets/foot-of-perpendicular.webp

**Solution:**
**Answer:**
1. It illustrates an external point $P$ and the perpendicular dropped from $P$ meeting the straight line $L$ at the foot of the perpendicular $M$.
2. It visually reinforces the right angle formed between segment $PM$ and the line $L$.

---

## Card 12
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [reflection, mcq, practice]
- **Source:** quiz-bank

**Front:**
What are the coordinates of the image of the point $P(-5, 7)$ when reflected across the line $y = x$?

**Hint:**
Reflecting across $y = x$ swaps the coordinates $(x, y)$ to $(y, x)$.

**Solution:**
**Answer:**
1. Apply the transformation rule for reflection in $y = x$: $(x, y) \to (y, x)$.
2. Substituting $(-5, 7)$ gives $(7, -5)$.
3. Option B is correct.

---

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [foot-of-perpendicular, mcq, practice]
- **Source:** quiz-bank

**Front:**
Find the foot of the perpendicular drawn from the point $P(2, -1)$ onto the line $3x - 4y + 5 = 0$.

**Hint:**
Use the formula with $x_1 = 2, y_1 = -1, a = 3, b = -4, c = 5$.

**Solution:**
**Answer:**
1. Compute $\lambda = -\frac{3(2) - 4(-1) + 5}{3^2 + (-4)^2} = -\frac{15}{25} = -\frac{3}{5}$.
2. Calculate $\alpha = 2 + 3\left(-\frac{3}{5}\right) = \frac{1}{5}$ and $\beta = -1 + (-4)\left(-\frac{3}{5}\right) = \frac{7}{5}$.
3. Foot is $\left(\frac{1}{5}, \frac{7}{5}\right)$, matching Option C.

---

## Card 14
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [reflection, parameter, mcq]
- **Source:** quiz-bank

**Front:**
If the reflection of $P(1, 3)$ in the line $2x + y - k = 0$ is $Q(5, 5)$, what is $k$?

**Hint:**
Find the midpoint of $PQ$ and plug it into the line equation.

**Solution:**
**Answer:**
1. Midpoint of $PQ$ is $(3, 4)$.
2. Since the mirror line passes through the midpoint, $2(3) + 4 - k = 0$.
3. Thus $k = 10$, matching Option B.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [locus, foot-of-perpendicular, application]
- **Source:** lesson-notes

**Front:**
When points $A(a, 0)$ and $B(0, b)$ move on coordinate axes such that $OA + OB = K$, what is the locus of the foot of the perpendicular from origin $O$ to line $AB$?

**Hint:**
Use $ah = bk$ from $OM \perp AB$ and intercept form $\frac{h}{a} + \frac{k}{b} = 1$.

**Solution:**
**Answer:**
1. Express $a = \frac{kK}{h+k}$ and $b = \frac{hK}{h+k}$ from $a+b=K$ and $ah=bk$.
2. Substitute into $\frac{h}{a} + \frac{k}{b} = 1$.
3. Simplifying yields $(x + y)(x^2 + y^2) = Kxy$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [reflection, light-ray, Fermat-principle]
- **Source:** lesson-notes

**Front:**
How is the reflection principle used to find the shortest path from a point $A$ to a point $B$ via a straight-line mirror $L$?

**Hint:**
Reflect one of the points across the mirror line to create a straight segment.

**Solution:**
**Answer:**
1. Reflect point $A$ across line $L$ to get $A'$.
2. The straight line segment $A'B$ intersects $L$ at the reflection point $M$ that minimizes the path length $AM + MB$.
3. The angle of incidence equals the angle of reflection ($\theta_i = \theta_r$).

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [reflection, coordinate-geometry, summary]
- **Source:** lesson-notes

**Front:**
What is the reflection of $P(x, y)$ across the line $x + y = 0$ (the line $y = -x$)?

**Hint:**
Both coordinates swap and negate their signs.

**Solution:**
**Answer:**
1. The reflection across $y = -x$ transforms $(x, y)$ to $(-y, -x)$.
2. This is equivalent to reflecting across the origin followed by a reflection across $y = x$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [reflection, distance-minimization, common-mistakes]
- **Source:** lesson-notes

**Front:**
Why can't you directly add distances $AP + PB$ when $P$ is an arbitrary point on a mirror, and how does reflection solve this?

**Hint:**
Triangle inequality applies to straight paths, not broken paths.

**Solution:**
**Answer:**
1. A broken path $AP + PB$ cannot be minimized directly using triangle inequality because $P$ is constrained to the line.
2. Reflecting $A$ to $A'$ straightens the path into $A'B$, where the minimum distance is the straight segment length $A'B$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [reflection, parametric-form, derivation]
- **Source:** lesson-notes

**Front:**
Show how the parametric vector form $\vec{r} = \vec{r}_1 + \lambda \hat{n}$ represents the perpendicular dropped from $\vec{r}_1$ onto line $\vec{r} \cdot \hat{n} = -c$.

**Hint:**
$\hat{n}$ is the unit normal vector perpendicular to the line.

**Solution:**
**Answer:**
1. The normal vector to $ax + by + c = 0$ is $\vec{n} = (a, b)$.
2. Any point along the perpendicular line from $P(\vec{r}_1)$ is given by $\vec{r} = \vec{r}_1 + \lambda \vec{n}$.
3. Substituting into the line equation determines $\lambda = -\frac{\vec{r}_1 \cdot \vec{n} + c}{|\vec{n}|^2}$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reflection, optics, Heron-formula]
- **Source:** lesson-notes

**Front:**
A light ray originates at $(1, 2)$, reflects off the $x$-axis, and passes through $(5, 3)$. Find the coordinates of the point of incidence on the $x$-axis.

**Hint:**
Reflect the starting point $(1, 2)$ across the $x$-axis to $(1, -2)$, then find the line connecting $(1, -2)$ and $(5, 3)$.

**Solution:**
**Answer:**
1. Reflect $(1, 2)$ across $x$-axis to $A'(1, -2)$.
2. Find the line equation passing through $A'(1, -2)$ and $B(5, 3)$: slope $m = \frac{3 - (-2)}{5 - 1} = \frac{5}{4}$.
3. Equation is $y - 3 = \frac{5}{4}(x - 5)$.
4. Set $y = 0$ to find the point of incidence on the $x$-axis: $-3 = \frac{5}{4}(x - 5) \implies x = 5 + \frac{12}{5} = \frac{37}{5}$. Point of incidence is $\left(\frac{37}{5}, 0\right)$.
