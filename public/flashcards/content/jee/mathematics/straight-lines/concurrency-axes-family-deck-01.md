---
deckId: "jee-mathematics-straight-lines-concurrency-axes-family-deck-01"
lessonId: "jee-mathematics-straight-lines-concurrency-axes-family"
title: "Angle with a Line and Concurrency"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Mastering straight lines making a given angle with a line and the concurrency of three lines."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [angle-with-a-line, slope, inclination]
- **Source:** concurrency-axes-family.md

**Front:** What is the geometrical meaning of drawing a line through a given point $(x_1, y_1)$ at a specified angle $\alpha$ to a reference line $y = mx + c$?

**Hint:** Think about how many directions you can rotate away from a given ray in the 2D plane.

**Solution:**
**Answer:** It generates **two distinct straight lines** passing through $(x_1, y_1)$, formed by rotating the inclination of the reference line by $+\alpha$ (anticlockwise) and $-\alpha$ (clockwise), unless $\alpha = 0^\circ$ or $90^\circ$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angle-with-a-line, slope-formula, tangent]
- **Source:** concurrency-axes-family.md

**Front:** State the standard formula for the slopes $m_{\text{new}}$ of the two lines passing through $(x_1, y_1)$ and making an angle $\alpha$ with a line of slope $m$.

**Hint:** Use the tangent addition and subtraction identity $\tan(\theta \pm \alpha)$.

**Solution:**
**Answer:** The two possible slopes are given by:
$$m_{\text{new}} = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}$$

---

## Card 3
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [angle-with-a-line, vertical-line, edge-case]
- **Source:** concurrency-axes-family.md

**Front:** What happens in the angle-with-a-line slope formula $\frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}$ when the denominator $1 \mp m\tan\alpha = 0$?

**Hint:** Division by zero in slope indicates a line parallel to a specific coordinate axis.

**Solution:**
**Answer:** The slope becomes undefined ($\infty$), which means the required line is **vertical** and its equation is simply $x = x_1$ (passing through $(x_1, y_1)$).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [angle-with-a-line, trigonometry, slope]
- **Source:** concurrency-axes-family.md

**Front:** Derive how the angle formula for a line making an angle $\alpha$ with $y = mx + c$ originates from inclination angles.

**Hint:** Let the reference line have inclination $\theta$ so $m = \tan\theta$. What are the inclinations of the new lines?

**Solution:**
**Answer:** 
1. The reference line has inclination $\theta$ ($m = \tan\theta$).
2. The new lines have inclinations $\theta + \alpha$ and $\theta - \alpha$.
3. Applying the tangent expansion $\tan(\theta \pm \alpha) = \frac{\tan\theta \pm \tan\alpha}{1 \mp \tan\theta\tan\alpha}$ directly yields $\frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [angle-with-a-line, worked-example, origin]
- **Source:** concurrency-axes-family.md

**Front:** Find the equations of the straight lines passing through $(0, 0)$ and making an angle of $60^\circ$ with $x - \sqrt{3}y = 0$.

**Hint:** Find the slope of $x - \sqrt{3}y = 0$ first, then apply the $\pm 60^\circ$ formula.

**Solution:**
**Answer:** 
1. Rewrite $x - \sqrt{3}y = 0$ as $y = \frac{1}{\sqrt{3}}x$, so $m = \frac{1}{\sqrt{3}}$ ($\theta = 30^\circ$).
2. The new inclinations are $30^\circ + 60^\circ = 90^\circ$ and $30^\circ - 60^\circ = -30^\circ$.
3. For $\theta_1 = 90^\circ$, $x = 0$. For $\theta_2 = -30^\circ$, $y = -\frac{1}{\sqrt{3}}x \implies x + \sqrt{3}y = 0$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [angle-with-a-line, point-slope, worked-example]
- **Source:** concurrency-axes-family.md

**Front:** Find the equations of the lines passing through $(2, 3)$ making an angle of $45^\circ$ with $x + 2y = 5$.

**Hint:** Here $m = -\frac{1}{2}$ and $\tan 45^\circ = 1$. Compute both slope branches.

**Solution:**
**Answer:**
1. Upper sign: $m_1 = \frac{-\frac{1}{2} + 1}{1 - (-\frac{1}{2})(1)} = \frac{1}{3} \implies x - 3y + 7 = 0$.
2. Lower sign: $m_2 = \frac{-\frac{1}{2} - 1}{1 + (-\frac{1}{2})(1)} = -3 \implies 3x + y - 9 = 0$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [concurrency, intersection, definition]
- **Source:** concurrency-axes-family.md

**Front:** What does it mean geometrically for three or more straight lines in a Cartesian plane to be **concurrent**?

**Hint:** Think about a single common meeting point for all the lines.

**Solution:**
**Answer:** Three or more straight lines are concurrent if they **all pass through a single common point of intersection** $(x_0, y_0)$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [concurrency, determinant, condition]
- **Source:** concurrency-axes-family.md

**Front:** State the $3 \times 3$ determinant condition for three lines $a_ix + b_iy + c_i = 0$ ($i = 1, 2, 3$) to be concurrent.

**Hint:** Form the matrix using the coefficients $a, b, c$ as rows.

**Solution:**
**Answer:** The determinant condition is:
$$\Delta = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$$

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [concurrency, determinant-trap, parallel-lines]
- **Source:** concurrency-axes-family.md

**Front:** Why is evaluating $\Delta = 0$ alone insufficient to guarantee that three lines are concurrent? What crucial exception must be checked?

**Hint:** Think about what happens to the determinant when lines share the same slope and never meet.

**Solution:**
**Answer:** $\Delta = 0$ is also satisfied if the three lines are **parallel** (proportional $a_i, b_i$ coefficients). You must always verify that at least two of the lines are non-parallel ($a_1b_2 - a_2b_1 \neq 0$).

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [concurrency, linear-combination, method]
- **Source:** concurrency-axes-family.md

**Front:** State the Linear Combination test for concurrency of three lines $L_1 = 0$, $L_2 = 0$, and $L_3 = 0$.

**Hint:** Express one line as a linear combination of the other two, or a weighted sum equal to zero.

**Solution:**
**Answer:** Three lines $L_1 = 0$, $L_2 = 0$, and $L_3 = 0$ are concurrent if there exist constants $l, m, n$ (not all zero) such that:
$$lL_1 + mL_2 + nL_3 = 0 \quad \text{identically for all } (x, y)$$

---

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [concurrency, intersection-point, derivation]
- **Source:** concurrency-axes-family.md

**Front:** How is the $3 \times 3$ determinant condition $\Delta = 0$ derived from the intersection point of two lines?

**Hint:** Solve $L_1 = 0$ and $L_2 = 0$ for $(x, y)$, then substitute that point into $L_3 = 0$.

**Solution:**
**Answer:**
1. Solving $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$ gives intersection point $\left(\frac{b_1c_2 - b_2c_1}{D}, \frac{c_1a_2 - a_1c_2}{D}\right)$ where $D = a_1b_2 - a_2b_1$.
2. Requiring this point to satisfy $L_3 \equiv a_3x + b_3y + c_3 = 0$ and clearing denominators yields $a_3(b_1c_2 - b_2c_1) + b_3(c_1a_2 - a_1c_2) + c_3(a_1b_2 - a_2b_1) = 0$, which is $\Delta = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [concurrency, worked-example, determinant]
- **Source:** concurrency-axes-family.md

**Front:** Prove that $4x + 7y = 9$, $5x - 8y + 15 = 0$, and $9x - y + 6 = 0$ are concurrent.

**Hint:** Set up $\Delta$ with standard form coefficients and evaluate it.

**Solution:**
**Answer:**
1. Standard forms: $4x + 7y - 9 = 0$, $5x - 8y + 15 = 0$, $9x - y + 6 = 0$.
2. $\Delta = \begin{vmatrix} 4 & 7 & -9 \\ 5 & -8 & 15 \\ 9 & -1 & 6 \end{vmatrix} = 4(-48 - 15) - 7(30 - 135) - 9(-5 + 72) = -132 + 735 - 603 = 0$.
3. Since $4(-8) - 5(7) = -67 \neq 0$ (non-parallel), the lines are concurrent.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [concurrency, parallel-vs-concurrent, comparison]
- **Source:** concurrency-axes-family.md

**Front:** Compare the behavior of the determinant $\Delta$ and slope conditions for three concurrent intersecting lines versus three distinct parallel lines.

**Hint:** Both yield $\Delta = 0$. What differentiates them?

**Solution:**
**Answer:**
- **Concurrent lines:** $\Delta = 0$ **and** $a_1b_2 - a_2b_1 \neq 0$ (slopes are different; lines intersect at a common point).
- **Parallel lines:** $\Delta = 0$ **and** $a_1b_2 - a_2b_1 = 0$ with distinct $c$-intercepts (slopes are identical; lines never intersect).

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [concurrency, parameter-problem, ap-hp]
- **Source:** concurrency-axes-family.md

**Front:** When testing concurrency of lines like $ax + 2y + 1 = 0$, $bx + 3y + 1 = 0$, and $cx + 4y + 1 = 0$, what condition must be checked alongside $\Delta = 0$?

**Hint:** Ensure the lines do not collapse into parallel lines or identical degenerate equations.

**Solution:**
**Answer:** You must verify that the lines are not parallel (e.g., $4b \neq 3c$ so slopes $-\frac{b}{3}$ and $-\frac{c}{4}$ are distinct), ensuring $2b = a + c$ genuinely represents an Arithmetic Progression (A.P.) rather than parallel lines.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [concurrency, assets, visualization]
- **Source:** concurrency-axes-family.md

**Front:** Describe what the asset `assets/concurrent-lines.webp` visually illustrates in the study notes.

**Hint:** Think about three lines meeting in a single point in the Cartesian plane.

**Solution:**
**Answer:** It illustrates three straight lines ($L_1$, $L_2$, $L_3$) intersecting at one single common point in the Cartesian plane, representing the geometric definition of concurrency.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [concurrency, parametric-concurrency, arithmetic-progression]
- **Source:** concurrency-axes-family.md

**Front:** If $ax + 2y + 1 = 0$, $bx + 3y + 1 = 0$, and $cx + 4y + 1 = 0$ are concurrent ($b \neq c$), what relation holds among $a, b, c$?

**Hint:** Set $\Delta = 0$, apply row operations $R_2 \to R_2 - R_1, R_3 \to R_3 - R_1$, and expand.

**Solution:**
**Answer:**
1. $\Delta = \begin{vmatrix} a & 2 & 1 \\ b & 3 & 1 \\ c & 4 & 1 \end{vmatrix} = 0 \implies \begin{vmatrix} a & 2 & 1 \\ b-a & 1 & 0 \\ c-a & 2 & 0 \end{vmatrix} = 0$.
2. Expanding along column 3: $2(b-a) - 1(c-a) = 0 \implies 2b = a + c$.
3. Thus, $a, b, c$ are in **Arithmetic Progression (A.P.)**.

---

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [angle-with-a-line, quiz-derivative, slopes]
- **Source:** concurrency-axes-family.quiz.json

**Front:** What are the slopes of the two straight lines making an angle of $45^\circ$ with $y = 2x + 3$?

**Hint:** Use $m = 2$ and $\tan 45^\circ = 1$ in the angle slope formula.

**Solution:**
**Answer:**
1. $\frac{2 + 1}{1 - 2(1)} = \frac{3}{-1} = -3$.
2. $\frac{2 - 1}{1 + 2(1)} = \frac{1}{3}$.
3. The slopes are $-3$ and $\frac{1}{3}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [concurrency, quiz-derivative, harmonic-progression]
- **Source:** concurrency-axes-family.quiz.json

**Front:** If $x + 2ay + a = 0$, $x + 3by + b = 0$, and $x + 4cy + c = 0$ are concurrent ($a, b, c$ distinct and nonzero), what progression do $a, b, c$ form?

**Hint:** Evaluate the determinant $\Delta = 0$ and divide by $abc$.

**Solution:**
**Answer:**
1. $\Delta = \begin{vmatrix} 1 & 2a & a \\ 1 & 3b & b \\ 1 & 4c & c \end{vmatrix} = 0 \implies 2ac - ab - bc = 0$.
2. Dividing by $abc$ gives $\frac{2}{b} = \frac{1}{a} + \frac{1}{c}$.
3. Thus, $a, b, c$ form a **Harmonic Progression (H.P.)**.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [concurrency, parameter-elimination, fixed-point]
- **Source:** concurrency-axes-family.md

**Front:** If $3a + 2b + 5c = 0$, prove that the family of lines $ax + by + c = 0$ passes through a fixed point, and find its coordinates.

**Hint:** Eliminate $c$ and separate coefficients of $a$ and $b$.

**Solution:**
**Answer:**
1. From $3a + 2b + 5c = 0 \implies c = -\frac{3}{5}a - \frac{2}{5}b$.
2. Substitute into $ax + by + c = 0$: $a\left(x - \frac{3}{5}\right) + b\left(y - \frac{2}{5}\right) = 0$.
3. The fixed point of intersection is $\left(\frac{3}{5}, \frac{2}{5}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [concurrency, quick-check, parameter-k]
- **Source:** concurrency-axes-family.md

**Front:** Find the value of $k$ for which $x + y = 2$, $2x - y = 1$, and $kx + 3y = 5$ are concurrent.

**Hint:** Solve the first two non-parallel lines for their intersection point, then substitute into the third.

**Solution:**
**Answer:**
1. Solving $x + y = 2$ and $2x - y = 1$ gives $x = 1, y = 1$.
2. Substituting $(1, 1)$ into $kx + 3y = 5$: $k(1) + 3(1) = 5 \implies k = 2$.
