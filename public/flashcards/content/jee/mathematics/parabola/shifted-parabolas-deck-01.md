---
deckId: "jee-mathematics-parabola-shifted-parabolas-deck-01"
lessonId: "jee-mathematics-parabola-shifted-parabolas"
title: "Shifted Parabolas and Finding Equations: Fundamentals & Applications"
subject: "Mathematics"
chapter: "Parabola"
description: "Comprehensive flashcards covering horizontal and vertical shifted parabolas, completing the square, finding equations from geometric conditions, and the alternate focus-directrix definition."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** shifted-parabola, coordinate-translation, vertex
- **Source:** Shifted Parabolas: Horizontal and Vertical Forms (Introduction)
- **Front:** What is the fundamental geometric effect of shifting a parabola's vertex from the origin $(0, 0)$ to an arbitrary point $(h, k)$ in the plane?
- **Hint:** Think about rigid body transformations and parameters like the latus rectum.
- **Solution:** **Answer:** Shifting the vertex to $(h, k)$ translates every point of the parabola horizontally by $h$ units and vertically by $k$ units without changing its shape, orientation, or size. The length of the latus rectum $4|a|$ remains identical to the origin-centered parabola.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** shifted-parabola, coordinate-system, translation
- **Source:** Shifted Parabolas: Horizontal and Vertical Forms
- **Front:** How are the shifted local coordinates $(X, Y)$ defined in terms of the standard Cartesian coordinates $(x, y)$ when the vertex is at $(h, k)$?
- **Hint:** Express the offsets from the new vertex $(h, k)$.
- **Solution:** **Answer:** The local shifted coordinates are defined as $X = x - h$ and $Y = y - k$. In this $(X, Y)$ frame, the shifted parabola reduces directly to a standard origin-centered form (such as $Y^2 = 4aX$ or $X^2 = 4aY$).

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** oblique-parabola, alternate-definition, focus-directrix
- **Source:** Alternate Definition of a Parabola (JEE-Advanced)
- **Front:** In the alternate definition of a parabola where the axis is tilted, what geometrical roles do the perpendicular distances to the axis and the tangent at vertex play?
- **Hint:** Relate them to local coordinates in the rotated/shifted frame.
- **Solution:** **Answer:** The perpendicular distance from a point $P(x, y)$ to the axis of symmetry acts as the local coordinate $Y'$ (analogous to $y$ in $Y'^2 = \ell X'$), while the signed perpendicular distance to the tangent at vertex acts as the local coordinate $X'$ (analogous to $x$).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** horizontal-parabola, shifted-form, equation
- **Source:** Case 1: Axis Parallel to the $x$-axis
- **Front:** What is the standard equation of a shifted parabola whose axis of symmetry is parallel to the $x$-axis with vertex at $(h, k)$?
- **Hint:** The squared term involves $y$.
- **Solution:** **Answer:** $(y - k)^2 = 4a(x - h)$. Here, $4|a|$ is the length of the latus rectum, and the parabola opens to the right if $a > 0$ and to the left if $a < 0$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** vertical-parabola, shifted-form, equation
- **Source:** Case 2: Axis Parallel to the $y$-axis
- **Front:** What is the standard equation of a shifted parabola whose axis of symmetry is parallel to the $y$-axis with vertex at $(h, k)$?
- **Hint:** The squared term involves $x$.
- **Solution:** **Answer:** $(x - h)^2 = 4a(y - k)$. Here, $4|a|$ is the latus rectum length, and the parabola opens upward if $a > 0$ and downward if $a < 0$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** focus, directrix, horizontal-parabola
- **Source:** Case 1: Axis Parallel to the $x$-axis
- **Front:** For the horizontal shifted parabola $(y - k)^2 = 4a(x - h)$, what are the coordinates of the focus and the equation of the directrix?
- **Hint:** Add or subtract $a$ relative to the vertex $(h, k)$.
- **Solution:** **Answer:** The focus is given by $(h + a, k)$, and the directrix equation is $x = h - a$. The focus lies $a$ units to the right of the vertex (when $a > 0$), and the directrix lies $a$ units to the left.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** focus, directrix, vertical-parabola
- **Source:** Case 2: Axis Parallel to the $y$-axis
- **Front:** For the vertical shifted parabola $(x - h)^2 = 4a(y - k)$, what are the coordinates of the focus and the equation of the directrix?
- **Hint:** Adjust the $y$-coordinate by $a$.
- **Solution:** **Answer:** The focus is given by $(h, k + a)$, and the directrix equation is $y = k - a$. The focus lies $a$ units above the vertex (when $a > 0$), and the directrix lies $a$ units below.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** alternate-definition, oblique-parabola, equation
- **Source:** Alternate Definition of a Parabola (JEE-Advanced)
- **Front:** State the general formula for a tilted (oblique) parabola using its axis $a_1x + b_1y + c_1 = 0$, tangent at vertex $a_2x + b_2y + c_2 = 0$, and latus rectum $\ell$.
- **Hint:** Formulate using squared perpendicular distance to the axis divided by line norm, equated to $\ell$ times signed distance to the tangent at vertex.
- **Solution:** **Answer:** $\frac{(a_1x + b_1y + c_1)^2}{a_1^2 + b_1^2} = \ell \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}$, where $a_2x + b_2y + c_2$ is assigned the sign that evaluates to positive at the focus.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** completing-the-square, quadratic-form, horizontal-axis
- **Source:** Case 1: Axis Parallel to the $x$-axis (General Quadratic)
- **Front:** How do you convert a general quadratic equation of the form $x = Ay^2 + By + C$ ($A \neq 0$) into the shifted standard form?
- **Hint:** Group the $y$ terms and complete the square.
- **Solution:** **Answer:** 
1. Factor out $A$ from the $y$ terms: $x = A\left(y^2 + \frac{B}{A}y\right) + C$.
2. Add and subtract $\left(\frac{B}{2A}\right)^2$ inside to complete the square: $x - C + \frac{B^2}{4A} = A\left(y + \frac{B}{2A}\right)^2$.
3. Rearrange to $\left(y + \frac{B}{2A}\right)^2 = \frac{1}{A}\left(x - \left(C - \frac{B^2}{4A}\right)\right)$, matching $(y - k)^2 = 4a(x - h)$ with $4a = \frac{1}{A}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** vertex-focus, midpoint, foot-of-directrix
- **Source:** Alternate Definition of a Parabola (Vertex-Focus-Directrix Midpoint)
- **Front:** Prove why the vertex $A(h, k)$ of a parabola is the exact midpoint between its focus $S(\alpha, \beta)$ and the foot of the directrix $K(x_1, y_1)$.
- **Hint:** Use the geometric definition $SP = PM$ applied at the vertex itself.
- **Solution:** **Answer:** 
1. By definition, for any point on the parabola (including the vertex $A$), its distance to the focus $SA$ equals its perpendicular distance to the directrix $AK$.
2. Because the axis line is perpendicular to the directrix at $K$, the distance from the vertex $A$ to the focus $S$ along the axis equals the distance from $A$ to the directrix foot $K$.
3. Thus, $A$ lies on the segment $SK$ equidistant from both endpoints, making $A = \frac{S + K}{2}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** parameter-extraction, completing-the-square, example
- **Source:** Example 1: Finding All Parameters of $y^2 - 2y - 4x + 9 = 0$
- **Front:** Find the vertex and length of the latus rectum for the parabola $y^2 - 2y - 4x + 9 = 0$.
- **Hint:** Complete the square for the $y$ terms.
- **Solution:** **Answer:** 
1. Rewrite as $(y^2 - 2y + 1) = 4x - 9 + 1$, which gives $(y - 1)^2 = 4(x - 2)$.
2. Comparing with $(y - k)^2 = 4a(x - h)$, we get vertex $(h, k) = (2, 1)$.
3. The length of the latus rectum is $4a = 4$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** parameter-extraction, vertical-axis, example
- **Source:** Example 2: Finding All Parameters of $x^2 - 4x - 8y - 4 = 0$
- **Front:** Find the focus and directrix of the parabola $x^2 - 4x - 8y - 4 = 0$.
- **Hint:** Complete the square in $x$ and identify $a$.
- **Solution:** **Answer:** 
1. Rewrite as $(x - 2)^2 - 4 = 8y + 4 \implies (x - 2)^2 = 8(y + 1) = 4(2)(y + 1)$.
2. Vertex is $(2, -1)$ and $a = 2$.
3. Focus is $(h, k + a) = (2, -1 + 2) = (2, 1)$, and directrix is $y = k - a \implies y = -1 - 2 = -3$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** finding-equation, vertex-focus
- **Source:** Example 3: Vertex $(2, 0)$ and Focus $(5, 0)$
- **Front:** Find the equation of the parabola whose vertex is $(2, 0)$ and focus is $(5, 0)$.
- **Hint:** Determine the axis orientation and focal distance $a$.
- **Solution:** **Answer:** 
1. Since both vertex and focus lie on $y = 0$, the axis is horizontal: $(y - k)^2 = 4a(x - h)$ with $(h, k) = (2, 0)$.
2. Focus $(5, 0)$ is $3$ units right of vertex $(2, 0)$, so $a = 3$.
3. Equation is $y^2 = 4(3)(x - 2) \implies y^2 = 12(x - 2)$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** finding-equation, passing-point, directrix
- **Source:** Example 7: Vertex $(4, -3)$, Passing Through $(-4, -7)$, Directrix Parallel to $x$-axis
- **Front:** Find the equation of the parabola with vertex $(4, -3)$, directrix parallel to the $x$-axis, passing through $(-4, -7)$.
- **Hint:** A directrix parallel to the $x$-axis implies a vertical axis of symmetry.
- **Solution:** **Answer:** 
1. Vertical axis form: $(x - 4)^2 = 4a(y + 3)$.
2. Substitute point $(-4, -7)$: $(-4 - 4)^2 = 4a(-7 + 3) \implies 64 = -16a \implies a = -4$.
3. Equation is $(x - 4)^2 = -16(y + 3)$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** horizontal-vs-vertical, symmetry-axis, formulas
- **Source:** Shifted Parabolas: Horizontal and Vertical Forms (Summary Table)
- **Front:** Contrast the focus coordinates and directrix equations between horizontal shifted parabolas $(y - k)^2 = 4a(x - h)$ and vertical shifted parabolas $(x - h)^2 = 4a(y - k)$.
- **Hint:** Look at which coordinate variable receives the $+a$ or $-a$ shift.
- **Solution:** **Answer:** 
1. **Horizontal Axis:** Focus is $(h + a, k)$ (shifted in $x$), directrix is $x = h - a$ (vertical line).
2. **Vertical Axis:** Focus is $(h, k + a)$ (shifted in $y$), directrix is $y = k - a$ (horizontal line).
3. The shift $a$ always applies along the axis of symmetry.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** standard-vs-shifted, general-quadratic, coefficient-comparison
- **Source:** Shifted Parabolas: Horizontal and Vertical Forms (Cases 1 & 2)
- **Front:** How do you distinguish by inspection whether a general quadratic in two variables represents a horizontal or vertical shifted parabola?
- **Hint:** Check which variable is squared and which is linear.
- **Solution:** **Answer:** 
1. If $x$ is linear and $y$ is quadratic ($x = Ay^2 + By + C$), completing the square in $y$ yields $(y - k)^2 = 4a(x - h)$ (horizontal axis).
2. If $y$ is linear and $x$ is quadratic ($y = Ax^2 + Bx + C$), completing the square in $x$ yields $(x - h)^2 = 4a(y - k)$ (vertical axis).
3. If both $x$ and $y$ have second-degree terms forming a perfect square plus linear terms (e.g., $(2x - y)^2 + \dots = 0$), it represents an oblique (tilted) parabola.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, factoring-coefficient, latus-rectum
- **Source:** Common Mistakes and JEE Traps (Trap 1)
- **Front:** What is the common error when finding $h$ and $a$ from an equation like $(y - 1)^2 = 4x - 8$, and how do you avoid it?
- **Hint:** Check the coefficient of $x$ on the right side.
- **Solution:** **Answer:** 
- **Wrong:** Reading $h = 8$ directly or assuming $4a = 1$.
- **Right:** Always factor out the coefficient of the linear term: $4x - 8 = 4(x - 2)$, which reveals vertex $h = 2$ and latus rectum $4a = 4$ ($a = 1$).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** sign-convention, focus-direction, opening-direction
- **Source:** Common Mistakes and JEE Traps (Trap 3 & Alternate Definition)
- **Front:** Why is checking the sign of $a_2x + b_2y + c_2$ critical when writing the equation of an oblique parabola using the alternate definition?
- **Hint:** Consider what happens if you substitute the focus coordinate into the tangent-at-vertex expression.
- **Solution:** **Answer:** 
- **Wrong:** Blindly applying $\frac{(a_1x + b_1y + c_1)^2}{a_1^2 + b_1^2} = \ell \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}$ without verifying signs.
- **Right:** The expression $a_2x + b_2y + c_2$ must be positive on the side where the focus lies. If substituting the focus yields a negative value, you must multiply the right-hand side by $-1$ so the parabola opens toward the focus.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** visual-geometry, vertex, focus, directrix
- **Source:** Shifted Parabolas: Horizontal and Vertical Forms (Figure)
- **Asset:** assets/shifted-parabola-h-k.webp
- **Front:** Describe the geometric layout shown in the diagram of a shifted horizontal parabola with vertex $V(h, k)$, focus $F$, and directrix.
- **Hint:** Refer to the relative positions of $V$, $F$, and the directrix line along the axis $y = k$.
- **Solution:** **Answer:** 
1. The axis of symmetry is the horizontal line $y = k$ passing through the vertex $V(h, k)$.
2. The focus $F$ lies at $(h + a, k)$ on the right side of $V$ (for $a > 0$).
3. The directrix is a vertical line $x = h - a$ located $a$ units to the left of $V$, perpendicular to the axis of symmetry.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** practice-mcq, shifted-parabola, vertex-focus
- **Source:** Lesson Quiz Adaptation (Anchored on Quiz Item 2)
- **Front:** What is the equation of the parabola with vertex $(2, -3)$ and focus $(2, 1)$?
- **Hint:** Determine whether the axis is horizontal or vertical, and find $a$.
- **Solution:** **Answer:** 
1. Since the vertex $(2, -3)$ and focus $(2, 1)$ share the same $x$-coordinate ($x = 2$), the axis is vertical: $(x - 2)^2 = 4a(y - (-3))$.
2. The focus is above the vertex, with $a = 1 - (-3) = 4 > 0$.
3. Equation is $(x - 2)^2 = 4(4)(y + 3) \implies (x - 2)^2 = 16(y + 3)$.
