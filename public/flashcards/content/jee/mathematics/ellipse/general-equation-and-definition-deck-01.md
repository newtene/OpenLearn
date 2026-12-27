---
deckId: "jee-mathematics-ellipse-general-equation-and-definition-deck-01"
lessonId: "jee-mathematics-ellipse-general-equation-and-definition"
title: "General Equation and Definition of an Ellipse - Deck 1"
subject: "Mathematics"
chapter: "Ellipse"
description: "Core definitions, focus-directrix eccentricity properties, standard forms, general second-degree conditions, and fundamental ellipse calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ellipse, focus-directrix, eccentricity]
- **Source:** general-equation-and-definition.md

**Front:**
What is the geometric definition of an ellipse in terms of a focus, directrix, and eccentricity $e$?

**Hint:**
Think about the constant ratio of two distances from a moving point $P$: its distance to a fixed point $S$ and its perpendicular distance to a fixed line.

**Solution:**
**Answer:** An ellipse is the locus of a point $P(x, y)$ moving in a plane such that the ratio of its distance from a fixed point (focus $S$) to its perpendicular distance from a fixed straight line (directrix) is a constant eccentricity $e$ strictly between $0$ and $1$ ($0 < e < 1$). That is, $SP = e \cdot PM$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [focus-directrix, equation, cartesian]
- **Source:** general-equation-and-definition.md

**Front:**
Write down the Cartesian focus-directrix equation of an ellipse with focus $S(\alpha, \beta)$, directrix $lx + my + n = 0$, and eccentricity $e$.

**Hint:**
Square the relation $SP = e \cdot PM$ after substituting the distance formula and perpendicular distance formula.

**Solution:**
**Answer:** 
$$ (l^2 + m^2)\left\{(x - \alpha)^2 + (y - \beta)^2\right\} = e^2(lx + my + n)^2 $$

---

## Card 3
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [conics, eccentricity, classification]
- **Source:** general-equation-and-definition.md

**Front:**
How does the eccentricity $e$ distinguish an ellipse from a parabola and a hyperbola in the focus-directrix definition $SP = e \cdot PM$?

**Hint:**
Compare $e$ with $1$.

**Solution:**
**Answer:** 
1. **Ellipse:** $0 < e < 1$ (closed curve, point stays closer to the focus than the directrix).
2. **Parabola:** $e = 1$ (open curve, equidistant from focus and directrix).
3. **Hyperbola:** $e > 1$ (open two-branched curve, closer to the directrix than the focus).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [general-equation, second-degree, coefficients]
- **Source:** general-equation-and-definition.md

**Front:**
When expanding the focus-directrix equation into the general second-degree form $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, what are the algebraic expressions for $a$, $b$, and $h$ in terms of $l$, $m$, and $e$?

**Hint:**
Expand $(l^2+m^2)[(x-\alpha)^2+(y-\beta)^2] = e^2(lx+my+n)^2$ and collect coefficients of $x^2$, $y^2$, and $xy$.

**Solution:**
**Answer:** 
$$ a = m^2 + l^2(1 - e^2), \qquad b = l^2 + m^2(1 - e^2), \qquad h = -e^2 lm $$

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [focus-directrix, problem-solving, equation]
- **Source:** general-equation-and-definition.md

**Front:**
Set up the initial equation for an ellipse with focus $(2, 3)$, eccentricity $e = \frac{1}{3}$, and directrix $x + 2y - 1 = 0$.

**Hint:**
Use $(SP)^2 = e^2 (PM)^2$ with $S(2, 3)$, $e = \frac{1}{3}$, and directrix expression.

**Solution:**
**Answer:** 
$$ (x - 2)^2 + (y - 3)^2 = \left(\frac{1}{3}\right)^2 \frac{(x + 2y - 1)^2}{1^2 + 2^2} \implies 45\left\{(x - 2)^2 + (y - 3)^2\right\} = (x + 2y - 1)^2 $$

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [general-equation, circle-vs-ellipse, coefficients]
- **Source:** general-equation-and-definition.md

**Front:**
Why does a general second-degree equation with $h = 0$ and $a = b$ (such as $6x^2 + 6y^2 - 4x + 12y + 1 = 0$) represent a circle rather than an ellipse, even if $h^2 < ab$ and $\Delta \neq 0$?

**Hint:**
Check what happens to the eccentricity formula when $a = b$ and $h = 0$.

**Solution:**
**Answer:** When $h = 0$ and $a = b$, the $xy$ term vanishes and the $x^2$ and $y^2$ coefficients are identical, forcing the eccentricity $e = \sqrt{1 - \frac{a}{b}}$ or equivalent to equal $0$, which degenerates the conic from an ellipse into a circle.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [determinant, non-degenerate, conic]
- **Source:** general-equation-and-definition.md

**Front:**
What is the determinant $\Delta$ of the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, and what condition must it satisfy for a non-degenerate conic (like an ellipse)?

**Hint:**
Write the determinant of the $3 \times 3$ symmetric matrix formed by coefficients $a, h, g, b, f, c$.

**Solution:**
**Answer:** 
$$\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$$
For a non-degenerate conic (such as an ellipse, parabola, or hyperbola), we must have $\Delta \neq 0$. If $\Delta = 0$, the equation represents a degenerate conic (intersecting lines, a point, or empty set).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [discriminant, ellipse-condition, second-degree]
- **Source:** general-equation-and-definition.md

**Front:**
State the three algebraic conditions on the coefficients $a, h, b$ and determinant $\Delta$ for the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ to represent an ellipse.

**Hint:**
Think about $\Delta$, $h^2$ vs $ab$, and what happens when $h = 0$.

**Solution:**
**Answer:** 
1. $\Delta \neq 0$ (non-degenerate conic).
2. $h^2 < ab$ (discriminant condition for an ellipse).
3. If $h = 0$, then $a \neq b$ (to avoid a circle).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [locus, eccentricity, parameter-range]
- **Source:** general-equation-and-definition.md

**Front:**
A point $P(x, y)$ moves such that its distance from the origin is $k$ times its perpendicular distance from the line $3x + 4y - 10 = 0$. For what values of $k$ does this locus represent an ellipse?

**Hint:**
Identify $k$ with the eccentricity $e$ in the focus-directrix definition $SP = e \cdot PM$.

**Solution:**
**Answer:** Here $k$ acts as the eccentricity $e$. For the locus to be an ellipse, the eccentricity must satisfy $0 < e < 1$, so the condition is **$0 < k < 1$**.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [invariants, discriminant, ellipse]
- **Source:** general-equation-and-definition.md

**Front:**
Show that for the general second-degree equation arising from the focus-directrix definition, the quantity $ab - h^2$ simplifies to $(1 - e^2)(l^2 + m^2)^2$.

**Hint:**
Substitute $a = m^2 + l^2(1 - e^2)$, $b = l^2 + m^2(1 - e^2)$, and $h = -e^2 lm$ into $ab - h^2$ and factor.

**Solution:**
**Answer:** 
$$ab - h^2 = [m^2 + l^2(1 - e^2)][l^2 + m^2(1 - e^2)] - e^4 l^2 m^2$$
Expanding and simplifying yields $(1 - e^2)(l^4 + 2l^2 m^2 + m^4) = (1 - e^2)(l^2 + m^2)^2$. Since $0 < e < 1$, $1 - e^2 > 0$ and $ab - h^2 > 0$ (which is $h^2 < ab$).

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visual, focus-directrix, conics]
- **Source:** general-equation-and-definition.md

**Front:**
Describe the relative positions and curves of conics sharing a focus and directrix when $e < 1$, $e = 1$, and $e > 1$.

**Hint:**
Refer to how the eccentricity ratio pulls or pushes the curve relative to the directrix.

**Solution:**
**Answer:** 
- For $e < 1$ (**ellipse**), the curve loops back as a closed oval lying closer to the focus than the directrix.
- For $e = 1$ (**parabola**), it forms an open curve equidistant from focus and directrix.
- For $e > 1$ (**hyperbola**), it forms an open two-branched curve situated closer to the directrix than the focus.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [perpendicular-distance, directrix, setup]
- **Source:** general-equation-and-definition.md

**Front:**
What is the perpendicular distance formula $PM$ from a point $(x, y)$ to the directrix line $lx + my + n = 0$, and why is the absolute value required?

**Hint:**
Recall coordinate geometry distance from a point to a line and how distance must be non-negative.

**Solution:**
**Answer:** 
$$PM = \frac{|lx + my + n|}{\sqrt{l^2 + m^2}}$$
The absolute value is required because perpendicular distance is strictly non-negative, whereas $lx + my + n$ can be positive or negative depending on which side of the line point $(x, y)$ lies.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tilted-directrix, expansion, coefficients]
- **Source:** general-equation-and-definition.md

**Front:**
When the directrix has $l = 1$ and $m = -1$ (e.g., $x - y + 3 = 0$) and $e = \frac{1}{2}$, what do the coefficients $a$ and $b$ become in the resulting second-degree equation?

**Hint:**
Use $a = m^2 + l^2(1 - e^2)$ and $b = l^2 + m^2(1 - e^2)$ with $l = 1, m = -1, e = \frac{1}{2}$.

**Solution:**
**Answer:** 
Here $l^2 = 1, m^2 = 1, e^2 = \frac{1}{4}$. Thus:
$$a = 1 + 1\left(1 - \frac{1}{4}\right) = 1 + \frac{3}{4} = \frac{7}{4}$$
Multiplying through by $4$ (or scaling the equation) gives equal coefficients $a = 7$ and $b = 7$, while $h = -\left(\frac{1}{4}\right)(1)(-1) = \frac{1}{4}$, yielding $7x^2 + 2xy + 7y^2 + \dots = 0$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [non-degeneracy, focus-on-directrix, condition]
- **Source:** general-equation-and-definition.md

**Front:**
What happens to the focus-directrix definition if the focus $S(\alpha, \beta)$ happens to lie on the directrix line ($l\alpha + m\beta + n = 0$)?

**Hint:**
Test what the distance equation $SP = e \cdot PM$ implies when $S$ is on the line.

**Solution:**
**Answer:** If the focus lies on the directrix, the point $S$ itself satisfies the equation $l\alpha + m\beta + n = 0$, leading to a degenerate locus (either a pair of intersecting straight lines or a point conic depending on $e$), which violates the non-degeneracy condition for a standard ellipse.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [prerequisites, coordinate-geometry, lines]
- **Source:** general-equation-and-definition.md

**Front:**
What are the fundamental prerequisite coordinate geometry tools required to derive the general equation of an ellipse from its focus and directrix?

**Hint:**
Think about distance between two points and distance from a point to a line.

**Solution:**
**Answer:** 
1. The Cartesian distance formula between two points $(x_1, y_1)$ and $(x_2, y_2)$.
2. The perpendicular distance formula from a point $(x_1, y_1)$ to a line $lx + my + n = 0$.
3. Basic algebraic expansion of second-degree bivariate polynomials.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-expansion, ellipse-equation, calculation]
- **Source:** general-equation-and-definition.md

**Front:**
For focus $S(1, -1)$, $e = \frac{1}{2}$, and directrix $x - y + 3 = 0$, what is the coefficient of the $xy$ term in the expanded general equation?

**Hint:**
Use $2h = 2(-e^2 lm)$ or expand $8(x-1)^2 + 8(y+1)^2 = (x - y + 3)^2$.

**Solution:**
**Answer:** 
Expanding $(x - y + 3)^2 = x^2 + y^2 + 9 - 2xy + 6x - 6y$, the $xy$ term on the right is $-2xy$. When brought to the left along with the left side, the $xy$ term coefficient is **$2$** (since $2hxy = 2xy \implies h = 1$).

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [general-equation, center, shift]
- **Source:** general-equation-and-definition.md

**Front:**
How can you determine whether a general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a real ellipse with a non-zero center versus a degenerate or imaginary ellipse?

**Hint:**
Examine the center conditions $\frac{\partial F}{\partial x} = 0$ and $\frac{\partial F}{\partial y} = 0$ alongside $\Delta$ and $ab - h^2$.

**Solution:**
**Answer:** 
For a real ellipse, we need:
1. $ab - h^2 > 0$ ($h^2 < ab$).
2. $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 \neq 0$.
3. $c' = g\frac{gx+fy+c}{\dots}$ or the constant term after shifting to the center must be negative relative to the principal axes ($C < 0$). If $C > 0$, the ellipse is imaginary.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inequality, eccentricity, parameter]
- **Source:** general-equation-and-definition.md

**Front:**
If the eccentricity of a conic given by the focus-directrix definition is parameterized as $e = \frac{m-1}{m+1}$, what condition on $m$ ensures the conic is an ellipse?

**Hint:**
Set $0 < \frac{m-1}{m+1} < 1$ and solve for $m$.

**Solution:**
**Answer:** 
We require $0 < \frac{m-1}{m+1} < 1$. 
1. $\frac{m-1}{m+1} > 0 \implies m > 1$ or $m < -1$.
2. $\frac{m-1}{m+1} < 1 \implies \frac{m-1 - m - 1}{m+1} < 0 \implies \frac{-2}{m+1} < 0 \implies m > -1$.
Combining both gives **$m > 1$**.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [terminology, focus-directrix, common-mistake]
- **Source:** general-equation-and-definition.md

**Front:**
**Common Mistake:** A student assumes that if $h^2 < ab$ for a second-degree equation, the curve is automatically a real ellipse. Why is this incorrect?

**Hint:**
What else must be checked besides $h^2 < ab$? Think about $\Delta$ and the sign of the constant term after shifting to the center.

**Solution:**
**Answer:** $h^2 < ab$ ensures that the quadratic part is elliptic, but the equation could represent a **point ellipse** ($\Delta = 0$) or an **imaginary ellipse** (where no real points satisfy the equation, e.g., $x^2 + 2y^2 + 5 = 0$). One must always verify that $\Delta \neq 0$ and that the shifted constant term yields real coordinates.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, focal-property, eccentricity]
- **Source:** general-equation-and-definition.quiz.json

**Front:**
If a point moves such that its distance from a fixed focus $(1, 2)$ is half its perpendicular distance from the line $3x + 4y - 5 = 0$, what is the structure of the resulting second-degree equation's quadratic terms?

**Hint:**
Calculate $(SP)^2 = \frac{1}{4}(PM)^2$ and expand $a, h, b$ for $3x + 4y - 5 = 0$.

**Solution:**
**Answer:** 
Using $SP = \frac{1}{2} PM$, squaring gives $(x-1)^2 + (y-2)^2 = \frac{1}{4} \frac{(3x+4y-5)^2}{25}$. Multiplying by $100$ and expanding yields quadratic terms $100x^2 + 100y^2 - (9x^2 + 16y^2 + 24xy) = 91x^2 - 24xy + 84y^2$, which satisfies $h^2 = 144 < ab = 91 \times 84$, confirming a real ellipse.
