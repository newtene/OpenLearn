---
deckId: "jee-mathematics-parabola-point-position-focal-distance-deck-01"
lessonId: "jee-mathematics-parabola-point-position-focal-distance"
title: "Position of a Point and Focal Distance - Deck 1"
subject: "Mathematics"
chapter: "Parabola"
description: "Master foundational concepts, testing point positions relative to standard and shifted parabolas, focal distance formulas, and geometric constraints in JEE Mathematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, position-of-point, fundamental]
- **Source:** lesson-intro

**Front:** What are the three mutually exclusive regions into which any parabola divides the coordinate plane?

**Hint:** Think about where a point can be relative to a closed or open boundary curve in 2D geometry.

**Solution:**
**Answer:** The three regions are **inside** the parabola, **on** the parabola, and **outside** the parabola.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parabola, focal-distance, terminology]
- **Source:** lesson-intro

**Front:** What is the definition of the focal distance (or focal radius) of a point $P$ lying on a parabola?

**Hint:** Recall the focus-directrix definition of conic sections ($PS = PM$).

**Solution:**
**Answer:** The focal distance of a point $P$ on a parabola is its distance $PS$ from the **focus $S$** of the parabola.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [parabola, tangents, position-of-point]
- **Source:** lesson-intro

**Front:** How does the position of a point $P(x_1, y_1)$ relative to a parabola dictate the number of tangents that can be drawn from $P$ to the curve?

**Hint:** Consider the geometry of tangent lines drawn from interior, boundary, and exterior points.

**Solution:**
**Answer:** 
1. **Inside:** $0$ tangents.
2. **On:** $1$ tangent.
3. **Outside:** $2$ tangents.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, position-of-point, algebra]
- **Source:** position-of-point

**Front:** What algebraic test determines whether a point $P(x_1, y_1)$ lies inside, on, or outside the standard parabola $y^2 = 4ax$?

**Hint:** Define $S \equiv y^2 - 4ax$ and substitute the coordinates $(x_1, y_1)$ after ensuring the $y^2$ coefficient is positive.

**Solution:**
**Answer:** 
Let $S_1 = y_1^2 - 4ax_1$:
1. $S_1 < 0 \implies$ Inside
2. $S_1 = 0 \implies$ On
3. $S_1 > 0 \implies$ Outside

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, position-of-point, prerequisite]
- **Source:** position-of-point

**Front:** What is the **mandatory first step** before evaluating $S_1 = P(x_1, y_1)$ to test the position of a point relative to any parabola?

**Hint:** Think about how multiplying an equation by $-1$ reverses inequalities and alters sign logic.

**Solution:**
**Answer:** **Rearrange the parabola equation** so that the coefficients of $x^2$ and $y^2$ (whichever are present) are **non-negative** (typically $+1$).

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parabola, focal-distance, formula]
- **Source:** focal-distance

**Front:** What is the focal distance formula for a point $P(h, k)$ lying on the standard parabola $y^2 = 4ax$ ($a > 0$)?

**Hint:** Use the property $PS = PM$ where $PM$ is the perpendicular distance to the directrix $x + a = 0$.

**Solution:**
**Answer:** The focal distance is given by **$|h| + a$** (since $h \ge 0$ for $y^2 = 4ax$).

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabola, focal-distance, symmetric]
- **Source:** focal-distance

**Front:** What is the focal distance formula for a point $P(h, k)$ lying on the vertical parabola $x^2 = 4ay$ ($a > 0$)?

**Hint:** The directrix for $x^2 = 4ay$ is $y + a = 0$.

**Solution:**
**Answer:** The focal distance is given by **$|k| + a$** (since $k \ge 0$ for $x^2 = 4ay$).

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parabola, focal-distance, proof]
- **Source:** focal-distance

**Front:** Outline the 3-step geometric derivation of the focal distance formula $PS = |h| + a$ for a point $P(h, k)$ on $y^2 = 4ax$ ($a > 0$).

**Hint:** Connect $PS$ to $PM$ (directrix distance) and break down $PM$ into coordinates.

**Solution:**
**Answer:** 
1. By definition, focal distance $PS = PM$ (perpendicular to directrix $x = -a$).
2. The $x$-coordinate of $P$ is $h$, and the directrix is at $x = -a$.
3. Thus, distance to directrix is $PM = h - (-a) = h + a = |h| + a$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parabola, position-of-point, proof]
- **Source:** position-of-point

**Front:** Summarize the geometric ordinate comparison used to prove $S_1 > 0$ for a point outside $y^2 = 4ax$.

**Hint:** Compare the vertical ordinate $PR$ of point $P$ with the ordinate $QR$ of the curve at the same $x$-coordinate.

**Solution:**
**Answer:** 
1. Let $P(x_1, y_1)$ and drop a vertical ordinate to meet the parabola at $Q(x_1, y_2)$ where $y_2^2 = 4ax_1$.
2. An outside point $P$ has greater vertical distance from the axis than $Q$, so $|y_1| > |y_2|$.
3. Squaring gives $y_1^2 > y_2^2 = 4ax_1 \implies y_1^2 - 4ax_1 > 0$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parabola, position-of-point, computation]
- **Source:** example-1

**Front:** Determine whether $A(1, 1)$ lies inside, on, or outside the parabola $y^2 = 4x$.

**Hint:** Substitute $(1, 1)$ into $S \equiv y^2 - 4x = 0$.

**Solution:**
**Answer:** 
1. $S_1 = (1)^2 - 4(1) = 1 - 4 = -3$.
2. Since $S_1 = -3 < 0$, point $A$ lies **inside** the parabola.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parabola, position-of-point, computation]
- **Source:** example-1

**Front:** Determine whether $B(2, 3)$ lies inside, on, or outside the parabola $y^2 = 4x$.

**Hint:** Compute $S_1 = 3^2 - 4(2)$.

**Solution:**
**Answer:** 
1. $S_1 = (3)^2 - 4(2) = 9 - 8 = 1$.
2. Since $S_1 = 1 > 0$, point $B$ lies **outside** the parabola.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, position-of-point, trap]
- **Source:** example-2

**Front:** Determine the position of point $P(1, -2)$ relative to the parabola $4y - x^2 = 0$.

**Hint:** Beware of the negative coefficient of $x^2$. Rearrange to standard form first.

**Solution:**
**Answer:** 
1. Rewrite with positive $x^2$ coefficient: $S \equiv x^2 - 4y = 0$.
2. Substitute $(1, -2)$: $S_1 = (1)^2 - 4(-2) = 1 + 8 = 9 > 0$.
3. Thus, $P$ lies **outside** the parabola.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parabola, focal-distance, computation]
- **Source:** example-4

**Front:** Find the coordinates of the points on the parabola $y^2 = 12x$ whose focal radius is $4$.

**Hint:** Identify $a = 3$ from $4a = 12$, then use $|h| + a = 4$ to find $h$.

**Solution:**
**Answer:** 
1. $4a = 12 \implies a = 3$. Focal distance $|h| + 3 = 4 \implies h = 1$.
2. Substitute $x = 1$ into $y^2 = 12(1) = 12 \implies y = \pm 2\sqrt{3}$.
3. Points: $(1, 2\sqrt{3})$ and $(1, -2\sqrt{3})$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [parabola, focal-distance, shifted]
- **Source:** example-6

**Front:** What is the $x$-coordinate ($h$) of any point on the parabola $(y - 1)^2 = -8(x - 2)$?

**Hint:** Analyze the sign of the RHS expression since the LHS is a squared term.

**Solution:**
**Answer:** 
1. LHS $(y - 1)^2 \ge 0$, so $-8(x - 2) \ge 0 \implies x - 2 \le 0 \implies h \le 2$.
2. Thus, $h$ must be less than or equal to $2$ for valid points to exist.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola, focal-distance, vertex]
- **Source:** special-cases

**Front:** Compare the number of points on a parabola having a focal distance equal to $a$ versus a focal distance less than $a$.

**Hint:** Recall the minimum possible distance from any point on a parabola to its focus.

**Solution:**
**Answer:** 
1. Focal distance $= a$: Exactly **1 point** (the vertex).
2. Focal distance $< a$: **0 points** (focal distance can never be less than $a$).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parabola, focal-distance, symmetry]
- **Source:** special-cases

**Front:** How many points on a standard parabola have a focal distance $d$ where $d > a$? Explain their geometric arrangement.

**Hint:** Consider the symmetry of a parabola about its axis of symmetry.

**Solution:**
**Answer:** 
1. Exactly **2 points** have focal distance $d > a$.
2. They are symmetric reflections of each other across the axis of the parabola.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parabola, position-of-point, common-mistake]
- **Source:** common-mistakes

**Front:** Why is testing the point $(1, -2)$ directly in $4y - x^2 = 0$ without rearranging a fatal error?

**Hint:** What happens to inequality direction and sign interpretation when coefficients of squared terms are negative?

**Solution:**
**Answer:** 
1. Direct substitution gives $4(-2) - 1 = -9 < 0$ (falsely suggesting "inside").
2. Standard test requires positive $x^2$ coefficient ($x^2 - 4y = 0$), yielding $1 - 4(-2) = +9 > 0$ (**outside**).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [parabola, focal-distance, domain-trap]
- **Source:** common-mistakes

**Front:** In solving for points on $(y - 1)^2 = -8(x - 2)$ with focal distance $5$, why is the branch $h = 5$ rejected?

**Hint:** Check the domain condition imposed by the negative sign in $-8(x - 2)$.

**Solution:**
**Answer:** 
1. Focal distance equation gives $|h - 2| + 2 = 5 \implies h - 2 = \pm 3 \implies h = 5$ or $h = -1$.
2. Since $(y-1)^2 = -8(h-2) \ge 0$, we require $h \le 2$, rejecting $h = 5$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parabola, focal-distance, definition]
- **Source:** lesson-intro

**Front:** In the geometric definition of a parabola, what segment is always equal in length to the focal distance $PS$?

**Hint:** Look at the perpendicular dropped from point $P$ onto the fixed straight line outside the curve.

**Solution:**
**Answer:** The perpendicular distance $PM$ from point $P$ to the **directrix** ($PS = PM$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parabola, position-of-point, practice]
- **Source:** quick-check-1

**Front:** If substituting point $(2, -3)$ into $y^2 - 8x = 0$ yields $-7$, what is its position and tangent count?

**Hint:** Evaluate the sign of $S_1 = -7$.

**Solution:**
**Answer:** 
1. Since $S_1 = -7 < 0$, the point lies **inside** the parabola.
2. Number of tangents that can be drawn is **0**.
