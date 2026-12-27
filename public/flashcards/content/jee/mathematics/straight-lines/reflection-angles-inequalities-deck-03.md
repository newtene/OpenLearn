---
deckId: "jee-mathematics-straight-lines-reflection-angles-inequalities-deck-03"
lessonId: "jee-mathematics-straight-lines-reflection-angles-inequalities"
title: "Linear Inequalities and Half-Planes"
subject: "Mathematics"
chapter: "Straight Lines"
description: "Master linear inequalities, half-plane test points, simultaneous constraint systems, and bounded region optimization."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-inequalities, half-plane, definition]
- **Source:** lesson-notes

**Front:**
What geometric region does a strict linear inequality like $ax + by + c > 0$ represent on the Cartesian plane?

**Hint:**
Think of a straight line slicing the plane into two open halves.

**Solution:**
**Answer:**
1. It represents an **open half-plane** bounded by the line $ax + by + c = 0$, excluding the line itself.
2. Points satisfying the inequality lie entirely on one side of the dividing line.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [linear-inequalities, test-point, rule]
- **Source:** lesson-notes

**Front:**
How do you determine which side of the line $ax + by + c = 0$ satisfies the inequality $ax + by + c \ge 0$?

**Hint:**
Use a convenient test point not on the line, such as the origin $(0, 0)$.

**Solution:**
**Answer:**
1. Choose a test point $(x_0, y_0)$ not on the line (typically $(0, 0)$ if $c \neq 0$).
2. Substitute $(x_0, y_0)$ into $ax + by + c$. If the inequality holds true, the half-plane containing the test point is the solution region.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [linear-inequalities, derivation, continuity]
- **Source:** lesson-notes

**Front:**
Why does the expression $ax + by + c$ maintain a constant sign for all points lying on the same side of the line $ax + by + c = 0$?

**Hint:**
Consider the continuity of linear functions along any continuous path crossing from one side to the other.

**Solution:**
**Answer:**
1. The function $f(x, y) = ax + by + c$ is continuous across the plane.
2. By the Intermediate Value Theorem, any continuous path from one half-plane to the other must cross the line where $f(x, y) = 0$.
3. Thus, $f(x, y)$ cannot change sign without crossing the zero boundary.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-inequalities, test-point, application]
- **Source:** lesson-notes

**Front:**
Determine whether the point $(3, 3)$ satisfies the system of linear inequalities $2x + y \ge 6$ and $x - y \le 2$.

**Hint:**
Substitute $(3, 3)$ into each inequality independently.

**Solution:**
**Answer:**
1. For $2x + y \ge 6$: $2(3) + 3 = 9 \ge 6$ (True).
2. For $x - y \le 2$: $3 - 3 = 0 \le 2$ (True).
3. Since both inequalities hold, $(3, 3)$ lies in the solution region.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [linear-inequalities, open-closed, half-plane]
- **Source:** lesson-notes

**Front:**
Compare the boundary representation of a non-strict inequality ($ax + by + c \le 0$) versus a strict inequality ($ax + by + c < 0$).

**Hint:**
Does the boundary line belong to the solution set in both cases?

**Solution:**
**Answer:**
1. Non-strict ($\le$ or $\ge$): Includes the boundary line itself (drawn as a solid line).
2. Strict ($<$ or $>$): Excludes the boundary line (drawn as a dashed line).

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [linear-inequalities, origin-test, common-mistakes]
- **Source:** lesson-notes

**Front:**
What happens if you test the origin $(0, 0)$ in an inequality where the line passes directly through the origin ($c = 0$)?

**Hint:**
Does $(0, 0)$ lie on the boundary line $ax + by = 0$?

**Solution:**
**Answer:**
1. Substituting $(0, 0)$ yields $0 \ge 0$ or $0 \le 0$, which is inconclusive because the origin lies *on* the line.
2. You must choose an alternative test point not on the line (e.g., $(1, 0)$ or $(0, 1)$).

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-inequalities, feasible-region, definition]
- **Source:** lesson-notes

**Front:**
What is a **feasible region** in a system of linear inequalities?

**Hint:**
It is the intersection of all individual half-plane solution sets.

**Solution:**
**Answer:**
1. It is the common region shared by all constraints in a system of linear inequalities.
2. Every point in this region satisfies all inequalities simultaneously (often forming a convex polygon).

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [linear-inequalities, polygon-area, application]
- **Source:** lesson-notes

**Front:**
Find the area of the bounded region in the first quadrant defined by $x + 2y \le 8$, $2x + y \le 8$, $x \ge 0$, and $y \ge 0$.

**Hint:**
Identify the corner points: $(0,0), (4,0), (0,4)$, and the intersection of the two lines.

**Solution:**
**Answer:**
1. Corner points: $O(0,0), A(4,0), C(0,4)$, and intersection $B\left(\frac{8}{3}, \frac{8}{3}\right)$.
2. Split quadrilateral $OABC$ into two triangles $\triangle OAB$ and $\triangle OCB$ along $OB$.
3. Area $= \frac{1}{2}(4)\left(\frac{8}{3}\right) + \frac{1}{2}(4)\left(\frac{8}{3}\right) = \frac{16}{3} + \frac{16}{3} = \frac{32}{3}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [linear-inequalities, same-side, opposite-side]
- **Source:** lesson-notes

**Front:**
State the algebraic condition for two points $P(x_1, y_1)$ and $Q(x_2, y_2)$ to lie on the **same side** versus **opposite sides** of the line $ax + by + c = 0$.

**Hint:**
Check the signs of $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$.

**Solution:**
**Answer:**
1. **Same side:** $(ax_1 + by_1 + c)(ax_2 + by_2 + c) > 0$ (same signs).
2. **Opposite sides:** $(ax_1 + by_1 + c)(ax_2 + by_2 + c) < 0$ (opposite signs).

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [linear-inequalities, same-side, derivation]
- **Source:** lesson-notes

**Front:**
Why does the product $(ax_1 + by_1 + c)(ax_2 + by_2 + c) < 0$ prove that $P$ and $Q$ lie on opposite sides of the line?

**Hint:**
A product of two real numbers is negative if and only if one is positive and the other is negative.

**Solution:**
**Answer:**
1. If one point yields a positive value when substituted into $ax+by+c$ and the other yields a negative value, they lie in opposite open half-planes.
2. Therefore, the segment joining them must intersect the line where the expression equals zero.

---

## Card 11
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [linear-inequalities, mcq, quiz-bank]
- **Source:** quiz-bank

**Front:**
Which of the following points lies in the solution region of the system $2x + y \ge 6$ and $x - y \le 2$?

**Hint:**
Test each option in both inequalities.

**Solution:**
**Answer:**
1. Test $(3, 3)$: $2(3) + 3 = 9 \ge 6$ (True) and $3 - 3 = 0 \le 2$ (True).
2. Other options fail at least one constraint.
3. Option C is correct.

---

## Card 12
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [linear-inequalities, area, mcq]
- **Source:** quiz-bank

**Front:**
What is the area of the bounded region in the first quadrant defined by $x + 2y \le 8$, $2x + y \le 8$, $x \ge 0$, and $y \ge 0$?

**Hint:**
Vertices are $(0,0), (4,0), (0,4)$, and $\left(\frac{8}{3}, \frac{8}{3}\right)$.

**Solution:**
**Answer:**
1. Split into two triangles meeting at $\left(\frac{8}{3}, \frac{8}{3}\right)$ with bases $4$ on axes and height $\frac{8}{3}$.
2. Total area is $\frac{32}{3}$, matching Option B.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-inequalities, origin-containment, application]
- **Source:** lesson-notes

**Front:**
Does the origin $(0, 0)$ lie in the region represented by $3x - 4y + 12 > 0$? Show why.

**Hint:**
Substitute $(0, 0)$ into $3x - 4y + 12$.

**Solution:**
**Answer:**
1. Substitute $(0, 0)$: $3(0) - 4(0) + 12 = 12$.
2. Since $12 > 0$, the inequality holds true.
3. Therefore, the origin lies in the solution half-plane.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [linear-inequalities, inequality-signs, common-mistakes]
- **Source:** lesson-notes

**Front:**
What error occurs when dividing a linear inequality by a negative number without reversing the inequality sign?

**Hint:**
Does multiplying or dividing by a negative number flip inequality direction?

**Solution:**
**Answer:**
1. Dividing or multiplying both sides of an inequality by a negative number reverses the direction of the inequality symbol ($<$ becomes $>$, $\le$ becomes $\ge$).
2. Forgetting to flip the sign shades the completely wrong half-plane.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [linear-inequalities, convex-set, definition]
- **Source:** lesson-notes

**Front:**
Why is the feasible region of a system of linear inequalities always a **convex set**?

**Hint:**
Think about the line segment connecting any two points inside the region.

**Solution:**
**Answer:**
1. Because linear inequalities define half-planes, and the intersection of any collection of half-planes forms a convex set.
2. For any two points in the feasible region, the entire line segment joining them also satisfies all constraints.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [linear-inequalities, vertex-optimization, linear-programming]
- **Source:** lesson-notes

**Front:**
Where do the maximum and minimum values of a linear objective function $Z = ax + by$ over a bounded feasible region always occur?

**Hint:**
Think about the corner points (vertices) of the feasible polygon.

**Solution:**
**Answer:**
1. By the Fundamental Theorem of Linear Programming, the optimal values of a linear objective function over a bounded feasible region always occur at the **corner points (vertices)** of the region.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [linear-inequalities, bounded-unbounded, comparison]
- **Source:** lesson-notes

**Front:**
Compare bounded versus unbounded feasible regions in linear programming systems in terms of solution existence.

**Hint:**
Can an unbounded region guarantee both a maximum and minimum value?

**Solution:**
**Answer:**
1. **Bounded region:** Guarantees both a maximum and minimum value for any linear objective function.
2. **Unbounded region:** May have a maximum or minimum at a vertex, but could also be infinite in certain directions, meaning an optimum might not exist.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [linear-inequalities, distance, point-to-line]
- **Source:** lesson-notes

**Front:**
How is the sign of the perpendicular distance formula $\frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}$ connected to half-plane inequalities?

**Hint:**
The numerator gives the exact signed distance before taking the absolute value.

**Solution:**
**Answer:**
1. The signed expression $\frac{ax_1 + by_1 + c}{\sqrt{a^2 + b^2}}$ is positive in one half-plane and negative in the other.
2. Taking the absolute value gives the shortest distance magnitude to the line.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [linear-inequalities, parametric-crossing, derivation]
- **Source:** lesson-notes

**Front:**
Using parametric coordinates $x = x_1 + t(x_2 - x_1)$ and $y = y_1 + t(y_2 - y_1)$ for $0 \le t \le 1$, show that segment $PQ$ crosses $ax + by + c = 0$ when $P$ and $Q$ have opposite signs.

**Hint:**
Substitute parametric equations into $ax + by + c$ and solve for $t$.

**Solution:**
**Answer:**
1. Substituting into $ax + by + c$ gives a linear expression in $t$: $f(t) = f(P) + t[f(Q) - f(P)] = 0$.
2. Solving for $t$ yields $t = \frac{-f(P)}{f(Q) - f(P)}$.
3. For $0 < t < 1$, $f(P)$ and $f(Q)$ must have opposite signs, proving the segment intersects the line.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-inequalities, region-shading, application]
- **Source:** lesson-notes

**Front:**
A region is defined by $x \ge 0, y \ge 0$, and $3x + 4y \le 12$. What is the geometric shape of this feasible region?

**Hint:**
Find the intercepts on the axes and the origin.

**Solution:**
**Answer:**
1. Intercepts on axes are $(4, 0)$ and $(0, 3)$, with origin $(0, 0)$.
2. The region is a right-angled triangle in the first quadrant with vertices $(0, 0)$, $(4, 0)$, and $(0, 3)$.
