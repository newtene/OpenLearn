---
deckId: "jee-mathematics-straight-lines-miscellaneous-straight-lines-deck-01"
lessonId: "jee-mathematics-straight-lines-miscellaneous-straight-lines"
title: "Miscellaneous Straight Lines Problems - Deck 1"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Core flashcards covering family of lines, intercept reciprocals, midpoint loci, normal form geometry, and triangle incentre calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [family-of-lines, intersection, parameters]
- **Source:** lesson-1

**Front:** What is the standard algebraic representation for the family of lines passing through the intersection of two given lines $P \equiv a_1 x + b_1 y + c_1 = 0$ and $Q \equiv a_2 x + b_2 y + c_2 = 0$?

**Hint:** Think about linear combination of two equations with a real parameter $k$.

**Solution:**
**Answer:** $P + kQ = 0$ (or $(a_1 x + b_1 y + c_1) + k(a_2 x + b_2 y + c_2) = 0$), where $k \in \mathbb{R}$ is a parameter representing all lines through the intersection except $Q = 0$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [intercept-form, axes, reciprocals]
- **Source:** lesson-1

**Front:** If a line has $x$-intercept $A$ and $y$-intercept $B$ (neither being zero), what is its equation in intercept form?

**Hint:** Divide each coordinate intercept by its respective denominator summing to $1$.

**Solution:**
**Answer:** $\frac{x}{A} + \frac{y}{B} = 1$, where $A$ and $B$ are the non-zero intercepts on the $x$- and $y$-axes.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [normal-form, distance, angle]
- **Source:** lesson-4

**Front:** What is the normal form of a straight line when the perpendicular distance from the origin is $p$ ($p > 0$) and the normal makes an angle $\theta$ with the positive $x$-axis?

**Hint:** Project the coordinates along the unit vector $(\cos\theta, \sin\theta)$.

**Solution:**
**Answer:** $x\cos\theta + y\sin\theta = p$, where $p > 0$ and $\theta$ is the angle of the perpendicular from the origin.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [family-of-lines, intercepts, reciprocal-sum]
- **Source:** lesson-1

**Front:** For the family of lines $(2x + 3y - 6) + k(3x + 2y - 6) = 0$, what is the sum of the reciprocals of the coordinate intercepts $\frac{1}{A} + \frac{1}{B}$?

**Hint:** Group coefficients of $x$ and $y$, normalize the constant to $1$, and read off the intercepts $A$ and $B$ in terms of $k$.

**Solution:**
**Answer:** $\frac{5}{6}$. Normalizing $(2+3k)x + (3+2k)y = 6(k+1)$ gives intercepts $A = \frac{6(k+1)}{2+3k}$ and $B = \frac{6(k+1)}{3+2k}$, so their reciprocal sum is $\frac{5+5k}{6(k+1)} = \frac{5}{6}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [midpoint, locus, intercepts]
- **Source:** lesson-1

**Front:** A variable line through the intersection of $\frac{x}{a} + \frac{y}{b} = 1$ and $\frac{x}{b} + \frac{y}{a} = 1$ meets the axes at $A$ and $B$. What is the locus of the midpoint of $AB$?

**Hint:** Express midpoint coordinates $(x_1, y_1)$ in terms of the parameter $k$, invert both, and add their reciprocals.

**Solution:**
**Answer:** $2xy(a + b) = ab(x + y)$. Taking reciprocals of the midpoint coordinates $x_1, y_1$ yields $\frac{1}{x_1} + \frac{1}{y_1} = \frac{2(a+b)}{ab}$, which simplifies to the locus equation.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [origin-condition, family-of-lines, exclusion]
- **Source:** lesson-1

**Front:** In the family of lines $(a_1 x + b_1 y + c_1) + k(a_2 x + b_2 y + c_2) = 0$, which specific value of $k$ is excluded when considering lines that do not pass through the origin?

**Hint:** Set the constant term of the combined linear equation to zero.

**Solution:**
**Answer:** $k = -\frac{c_1}{c_2}$ (or specifically $k = -1$ when constants are equal). This value causes the constant term to vanish, making the line pass through $(0,0)$.

---

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain-check, segments, area-ratio]
- **Source:** lesson-3

**Front:** When solving for the ratio $\lambda = \frac{AN}{BN}$ in the inscribed right triangle problem where $M$ lies on segment $OB$, why must negative or small ratio values (such as $\lambda = \frac{1}{3}$) be rejected?

**Hint:** Check the position of point $M$ on the $y$-axis segment $OB$.

**Solution:**
**Answer:** Because the $y$-coordinate of $M$ becomes $-\frac{1}{2}a$ for $\lambda = \frac{1}{3}$, placing $M$ outside the segment $OB$ (on the negative $y$-axis).

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [normal-form, perpendicular, geometry]
- **Source:** lesson-4

**Asset:** assets/line-normal-form.webp
**Front:** In the normal form diagram $x\cos\theta + y\sin\theta = p$, what is the equation of the line passing through the origin perpendicular to this given line?

**Hint:** Use the slope of the normal vector $(\cos\theta, \sin\theta)$.

**Solution:**
**Answer:** $x\sin\theta - y\cos\theta = 0$. The normal from the origin has slope $\tan\theta$, so its equation through $(0,0)$ is $y = (\tan\theta)x \implies x\sin\theta - y\cos\theta = 0$.

---

## Card 9
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [mcq, family-of-lines, origin]
- **Source:** lesson-1

**Front:** For $(2x + 3y - 6) + k(3x + 2y - 6) = 0$, which value of $k$ yields a line passing through the origin?
A) $k = 1$
B) $k = -1$
C) $k = -\frac{2}{3}$
D) $k = 0$

**Hint:** Substitute $(0,0)$ into the expanded family equation.

**Solution:**
**Answer:** B ($k = -1$). Substituting $(0,0)$ gives $-6(k+1) = 0 \implies k = -1$, producing the line $x = y$.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [incentre, triangle, vertices]
- **Source:** lesson-5

**Front:** What is the vector-weight formula for the incentre $I$ of $\triangle ABC$ in terms of its vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$ and opposite side lengths $a, b, c$?

**Hint:** Weight each vertex coordinate by the length of the opposite side.

**Solution:**
**Answer:** $I = \left(\frac{ax_1 + bx_2 + cx_3}{a + b + c}, \frac{ay_1 + by_2 + cy_3}{a + b + c}\right)$, where $a = BC, b = CA, c = AB$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [perpendicular-distance, segment, normal-form]
- **Source:** lesson-4

**Front:** What is the length of the segment $PQ$ cut out on the origin's perpendicular line $x\sin\theta - y\cos\theta = 0$ by axis-parallels through $A$ and $B$?

**Hint:** Use $PQ = \frac{4p|\cos(2\theta)|}{\sin^2(2\theta)}$ derived from the intercept coordinates.

**Solution:**
**Answer:** $|PQ| = \frac{4p|\cos(2\theta)|}{\sin^2(2\theta)}$. It measures the distance between the intersections of the axis-parallels with the normal line.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [iterative-projections, recurrence, distance]
- **Source:** lesson-2

**Front:** In the iterative perpendicular projection problem between $OA$ and $OP$ ($y=x$), what is the recurrence relation between consecutive perpendicular feet $p_n = OP_n$ and $p_{n-1} = OP_{n-1}$?

**Hint:** Use isosceles right triangles $OM_{n-1}P_n$ and $OP_{n-1}M_{n-1}$ with angle $45^\circ$.

**Solution:**
**Answer:** $p_n = \frac{1}{2}p_{n-1}$. Applying Pythagoras to $\triangle OP_{n-1}M_{n-1}$ gives $p_{n-1}^2 = 2p_n^2 + \frac{1}{2}p_{n-1}^2 \implies p_n^2 = \frac{1}{4}p_{n-1}^2$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [incentre, side-equations, vertices]
- **Source:** lesson-5

**Front:** For the triangle formed by $x + y = 1$, $x - y + 1 = 0$, and $7x - y = 6$, what are the side lengths $a, b, c$ opposite to vertices $A(0,1)$, $B(\frac{7}{8}, \frac{1}{8})$, and $C(\frac{7}{6}, \frac{13}{6})$?

**Hint:** Compute pairwise distances between vertices and simplify the common factor $\frac{\sqrt{2}}{24}$.

**Solution:**
**Answer:** $a = BC = \frac{35\sqrt{2}}{24}$, $b = CA = \frac{28\sqrt{2}}{24}$, $c = AB = \frac{21\sqrt{2}}{24}$ (simplifying to ratio $5 : 4 : 3$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [intercept-form, normal-form, parameters]
- **Source:** lesson-4

**Front:** Compare the parameters $A, B$ in the intercept form $\frac{x}{A} + \frac{y}{B} = 1$ with $p, \theta$ in the normal form $x\cos\theta + y\sin\theta = p$. How do they relate?

**Hint:** Express $A$ and $B$ in terms of $p$ and $\theta$ by substituting $y=0$ and $x=0$.

**Solution:**
**Answer:** $A = \frac{p}{\cos\theta}$ and $B = \frac{p}{\sin\theta}$, linking the axis intercepts directly to the perpendicular distance and normal angle.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [absolute-value, trigonometry, square-root]
- **Source:** lesson-4

**Front:** Why must an absolute value $\|\cos(2\theta)\|$ be used when taking the square root in $\sqrt{\cos^2(2\theta)}$ during the segment length derivation?

**Hint:** Consider whether $\cos(2\theta)$ can be negative for certain angles $\theta$ (e.g., $\theta = \frac{3\pi}{8}$).

**Solution:**
**Answer:** Because $\cos(2\theta)$ can be negative depending on the angle $\theta$, and distance must always be positive.

---

## Card 16
- **Type:** application
- **Difficulty:** easy
- **Tags:** [iterative-projections, geometric-progression, powers]
- **Source:** lesson-2

**Front:** In the recursive projection problem starting with $OP_1 = \frac{1}{2}$, what is the general formula for $OP_n$ for any positive integer $n$?

**Hint:** Use the geometric progression $p_n = \left(\frac{1}{2}\right)^n$.

**Solution:**
**Answer:** $OP_n = \frac{1}{2^n}$. Since $p_1 = \frac{1}{2}$ and $p_n = \frac{1}{2}p_{n-1}$, successive scaling by $\frac{1}{2}$ gives $\frac{1}{2^n}$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [concurrent-lines, intersection, diagram]
- **Source:** lesson-1

**Asset:** assets/concurrent-lines.webp
**Front:** What does the intersection point of three or more concurrent lines represent in the context of the family of lines equation $P + kQ = 0$?

**Hint:** Look at the common pivot point shared by all lines in the family.

**Solution:**
**Answer:** The fixed point of intersection $(x_0, y_0)$ through which every member of the family $P + kQ = 0$ passes for all real values of $k$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, incentre, coordinates]
- **Source:** lesson-5

**Front:** For the triangle with vertices $A(0, 1)$, $B(\frac{7}{8}, \frac{1}{8})$, and $C(\frac{7}{6}, \frac{13}{6})$ having side ratio $5 : 4 : 3$, what is the $y$-coordinate of its incentre?
A) $\frac{7}{12}$
B) $1$
C) $\frac{11}{12}$
D) $\frac{5}{6}$

**Hint:** Apply $y_I = \frac{5(1) + 4(1/8) + 3(13/6)}{5 + 4 + 3}$.

**Solution:**
**Answer:** B ($1$). The weighted average evaluates to $\frac{5 + \frac{1}{2} + \frac{13}{2}}{12} = \frac{12}{12} = 1$.

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [slope, perpendicular, normal-form]
- **Source:** lesson-4

**Front:** What is the slope of the line $x\cos\theta + y\sin\theta = p$, and what is the slope of its perpendicular line through the origin?

**Hint:** Rearrange $y = -\frac{\cos\theta}{\sin\theta}x + \frac{p}{\sin\theta}$ and use negative reciprocal for the perpendicular.

**Solution:**
**Answer:** The line's slope is $-\cot\theta$ ($-\frac{\cos\theta}{\sin\theta}$), and the slope of its perpendicular through the origin is $\tan\theta$ ($\frac{\sin\theta}{\cos\theta}$).

---

## Card 20
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [area-ratio, quadratic, section-formula]
- **Source:** lesson-3

**Front:** In the inscribed right-triangle problem where $\text{Area}(\triangle AMN) = \frac{3}{8}\text{Area}(\triangle OAB)$, what quadratic equation in $\lambda = \frac{AN}{BN}$ is obtained from the area ratio?

**Hint:** Equate $\frac{\lambda a^2}{(1+\lambda)^2}$ to $\frac{3}{16}a^2$ and cross-multiply.

**Solution:**
**Answer:** $3\lambda^2 - 10\lambda + 3 = 0$, which factors into $(3\lambda - 1)(\lambda - 3) = 0$, giving roots $\lambda = 3$ and $\lambda = \frac{1}{3}$.
