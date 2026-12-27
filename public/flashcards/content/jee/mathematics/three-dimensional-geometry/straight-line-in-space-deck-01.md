---
deckId: "jee-mathematics-three-dimensional-geometry-straight-line-in-space-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-straight-line-in-space"
title: "Straight Line in Space - Deck 1"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Comprehensive flashcards covering unsymmetrical and symmetrical forms of straight lines in 3D, direction vectors, angle between lines, point-distance parameters, skew lines, and common JEE traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [unsymmetrical-form, planes, 3d-geometry]
- **Source:** lesson-notes

**Front:**
What is the unsymmetrical form (or general form) of a straight line in three-dimensional space, and what geometric entity does each individual equation represent?

**Hint:**
Think about how two non-parallel walls intersect in a room.

**Solution:**
**Answer:**
1. The unsymmetrical form consists of two simultaneous linear equations: \(a_1x + b_1y + c_1z + d_1 = 0\) and \(a_2x + b_2y + c_2z + d_2 = 0\).
2. Each individual equation represents a flat plane in 3D space.
3. Their simultaneous system represents the straight line formed along their intersection.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [symmetrical-form, line-equations, 3d-geometry]
- **Source:** lesson-notes

**Front:**
Write the standard symmetrical form of a straight line passing through a fixed point \((x_1, y_1, z_1)\) with direction ratios \((a, b, c)\).

**Hint:**
Equate the ratios of coordinate differences to a common parameter \(r\).

**Solution:**
**Answer:**
1. The symmetrical form is given by:
\[
\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}
\]
2. Here, \((x_1, y_1, z_1)\) is a known point on the line, and \((a, b, c)\) are the direction ratios of the line.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [direction-ratios, axes, special-lines]
- **Source:** lesson-notes

**Front:**
What are the symmetrical equations and direction ratios of the \(z\)-axis in three-dimensional space?

**Hint:**
On the \(z\)-axis, which coordinates are identically zero, and how do you write its direction vector?

**Solution:**
**Answer:**
1. On the \(z\)-axis, \(x = 0\) and \(y = 0\).
2. Its direction ratios are \((0, 0, 1)\).
3. The symmetrical equation is:
\[
\frac{x}{0} = \frac{y}{0} = \frac{z}{1}
\]
(where zeroes in denominators indicate numerators are identically zero).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [direction-vectors, cross-product, intersecting-planes]
- **Source:** lesson-notes

**Front:**
If a straight line is given as the intersection of two planes with normal vectors \(\vec{n}_1 = a_1\hat{i} + b_1\hat{j} + c_1\hat{k}\) and \(\vec{n}_2 = a_2\hat{i} + b_2\hat{j} + c_2\hat{k}\), what formula gives the direction vector \(\vec{b}\) of the line?

**Hint:**
The line lies in both planes, so its direction vector must be perpendicular to both normals.

**Solution:**
**Answer:**
1. Since the line is perpendicular to both normal vectors \(\vec{n}_1\) and \(\vec{n}_2\), its direction vector is given by their cross product:
\[
\vec{b} = \vec{n}_1 \times \vec{n}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix}
\]
2. The direction ratios \((a, b, c)\) are proportional to \((b_1c_2 - b_2c_1, c_1a_2 - c_2a_1, a_1b_2 - a_2b_1)\).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [two-point-form, line-equation, 3d-geometry]
- **Source:** lesson-notes

**Front:**
What is the two-point form formula for the equation of a straight line passing through points \(A(x_1, y_1, z_1)\) and \(B(x_2, y_2, z_2)\)?

**Hint:**
Use coordinate differences as the direction ratios in the denominator.

**Solution:**
**Answer:**
1. The direction ratios are \(x_2 - x_1\), \(y_2 - y_1\), and \(z_2 - z_1\).
2. Substituting into the standard symmetrical form yields:
\[
\frac{x - x_1}{x_2 - x_1} = \frac{y - y_1}{y_2 - y_1} = \frac{z - z_1}{z_2 - z_1}
\]

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angle-between-lines, direction-ratios, dot-product]
- **Source:** lesson-notes

**Front:**
State the formula for the acute angle \(\theta\) between two straight lines in space whose direction ratios are \((a_1, b_1, c_1)\) and \((a_2, b_2, c_2)\).

**Hint:**
Use the dot product of their direction vectors.

**Solution:**
**Answer:**
1. The angle \(\theta\) is given by:
\[
\cos\theta = \frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\sqrt{a_1^2 + b_1^2 + c_1^2} \sqrt{a_2^2 + b_2^2 + c_2^2}}
\]
2. The absolute value in the numerator ensures the acute angle (\(\theta \in [0, \pi/2]\)) is computed.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parallel-perpendicular, conditions, lines]
- **Source:** lesson-notes

**Front:**
What are the algebraic conditions for two lines with direction ratios \((a_1, b_1, c_1)\) and \((a_2, b_2, c_2)\) to be:
1. Parallel?
2. Perpendicular?

**Hint:**
Compare proportional components for parallelism and dot product for perpendicularity.

**Solution:**
**Answer:**
1. **Parallel:** \(\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}\) (direction vectors are scalar multiples).
2. **Perpendicular:** \(a_1a_2 + b_1b_2 + c_1c_2 = 0\) (dot product of direction vectors is zero).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [line-plane-angle, angle, formula]
- **Source:** lesson-notes

**Front:**
What is the formula for the angle \(\theta\) between a line with direction ratios \((a, b, c)\) and a plane with normal \((A, B, C)\)?

**Hint:**
Be careful: the angle between a line and a plane is complementary to the angle between the line and the plane's normal vector.

**Solution:**
**Answer:**
1. Let \(\phi\) be the angle between the line and the normal \((A, B, C)\). Then \(\cos\phi = \frac{Aa + Bb + Cc}{\sqrt{A^2+B^2+C^2}\sqrt{a^2+b^2+c^2}}\).
2. The angle \(\theta\) between the line and the plane is \(\theta = \frac{\pi}{2} - \phi\).
3. Therefore, \(\sin\theta = \frac{|Aa + Bb + Cc|}{\sqrt{A^2+B^2+C^2}\sqrt{a^2+b^2+c^2}}\).

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [symmetrical-form, derivation, parametric-form]
- **Source:** lesson-notes

**Front:**
Outline the derivation of the symmetrical line equation \(\frac{x - x_1}{l} = \frac{y - y_1}{m} = \frac{z - z_1}{n} = r\) using unit direction vector components \((l, m, n)\).

**Hint:**
Express vector \(\vec{AP}\) as scalar \(r\) times unit vector \(\hat{u}\).

**Solution:**
**Answer:**
1. Let \(A(x_1, y_1, z_1)\) be the fixed point and \(P(x, y, z)\) be any point on the line at distance \(r\) from \(A\).
2. The position vector difference is \(\vec{AP} = (x - x_1)\hat{i} + (y - y_1)\hat{j} + (z - z_1)\hat{k}\).
3. Since \(\vec{AP}\) is collinear with unit direction vector \(\hat{u} = l\hat{i} + m\hat{j} + n\hat{k}\), we write \(\vec{AP} = r\hat{u}\).
4. Equating components gives \(x - x_1 = lr\), \(y - y_1 = mr\), \(z - z_1 = nr\), which rearranges to the symmetrical form.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [unsymmetrical-to-symmetrical, procedure, derivation]
- **Source:** lesson-notes

**Front:**
Summarize the 3-step procedure to convert the unsymmetrical form of a line (two intersecting planes) into symmetrical form.

**Hint:**
Find direction ratios via cross product, fix one coordinate (e.g. \(z=0\)) to find a point, then write the equation.

**Solution:**
**Answer:**
1. **Step 1 (Direction Ratios):** Compute \(\vec{b} = \vec{n}_1 \times \vec{n}_2 = (a, b, c)\) using the normal vectors of the two planes.
2. **Step 2 (Point on Line):** Set one coordinate (e.g., \(z = 0\)) and solve the resulting \(2 \times 2\) linear system for \(x_1\) and \(y_1\), yielding point \((x_1, y_1, 0)\).
3. **Step 3 (Symmetrical Form):** Combine point and direction ratios: \(\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - 0}{c}\).

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [distance-parameter, line-points, application]
- **Source:** lesson-notes

**Front:**
How do you find the coordinates of points on a line \(\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c} = r\) that lie at a given distance \(d\) from the point \((x_1, y_1, z_1)\)?

**Hint:**
Remember to normalize the direction ratios \((a, b, c)\) to direction cosines first if \(r\) is to represent actual Euclidean distance.

**Solution:**
**Answer:**
1. Write a general point on the line in parametric form: \((x_1 + ar, y_1 + br, z_1 + cr)\).
2. Compute the distance from \((x_1, y_1, z_1)\), which is \(|r|\sqrt{a^2 + b^2 + c^2}\).
3. Set this distance equal to \(d\) to solve for \(r = \pm \frac{d}{\sqrt{a^2 + b^2 + c^2}}\), then substitute \(r\) back into the parametric coordinates.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [foot-of-perpendicular, line-point, application]
- **Source:** lesson-notes

**Front:**
Describe the systematic procedure to find the foot of the perpendicular drawn from a given point \(P(\alpha, \beta, \gamma)\) to a straight line \(\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}\).

**Hint:**
Express the foot \(Q\) in terms of parameter \(r\), then use the dot product of \(\vec{PQ}\) with the line's direction vector.

**Solution:**
**Answer:**
1. Let any general point \(Q\) on the line be \((x_1 + ar, y_1 + br, z_1 + cr)\).
2. The direction ratios of \(PQ\) are \((x_1 + ar - \alpha, y_1 + br - \beta, z_1 + cr - \gamma)\).
3. Since \(PQ\) is perpendicular to the line, take the dot product of \(\vec{PQ}\) with \((a, b, c)\) and equate to zero.
4. Solve for \(r\) and substitute back into \(Q\) to get the foot of the perpendicular.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [image-of-point, line-reflection, application]
- **Source:** lesson-notes

**Front:**
Once the foot of the perpendicular \(Q\) from point \(P(\alpha, \beta, \gamma)\) to a line is found, how do you determine the coordinates of the image point \(P'\) reflected across the line?

**Hint:**
\(Q\) is the exact midpoint of segment \(PP'\).

**Solution:**
**Answer:**
1. Let the image point be \(P'(x', y', z')\).
2. Since \(Q\) is the midpoint of \(PP'\), use the midpoint formula:
\[
Q_x = \frac{\alpha + x'}{2}, \quad Q_y = \frac{\beta + y'}{2}, \quad Q_z = \frac{\gamma + z'}{2}
\]
3. Solve these equations for \(x', y', z'\) in terms of \(Q\) and \(P\).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [coplanarity, line-plane, intersection]
- **Source:** lesson-notes

**Front:**
What condition must be satisfied for a straight line \(\frac{x - x_1}{a} = \frac{y - y_1}{b} = \frac{z - z_1}{c}\) to lie entirely within the plane \(Ax + By + Cz + D = 0\)?

**Hint:**
Two conditions: the point \((x_1, y_1, z_1)\) must satisfy the plane equation, and the line's direction vector must be perpendicular to the plane's normal.

**Solution:**
**Answer:**
1. **Point condition:** The point \((x_1, y_1, z_1)\) on the line must satisfy the plane equation:
\[
Ax_1 + By_1 + Cz_1 + D = 0
\]
2. **Direction condition:** The line must be perpendicular to the plane's normal vector:
\[
Aa + Bb + Cc = 0
\]

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [2d-vs-3d, line-equations, comparison]
- **Source:** lesson-notes

**Front:**
Compare how a straight line is represented algebraically in 2D Cartesian geometry versus 3D Cartesian geometry.

**Hint:**
Think about the number of linear equations needed in each dimension.

**Solution:**
**Answer:**
1. **In 2D:** A single linear equation \(ax + by + c = 0\) represents a straight line.
2. **In 3D:** A single linear equation \(ax + by + cz + d = 0\) represents a **plane**, not a line. A straight line in 3D requires either a system of two intersecting plane equations (unsymmetrical form) or a symmetrical proportion equation involving a point and direction ratios.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [intersecting-vs-skew, lines, comparison]
- **Source:** lesson-notes

**Front:**
Compare intersecting lines and skew lines in three-dimensional space in terms of coplanarity and common points.

**Hint:**
Do skew lines intersect? Are they parallel? Do they lie in the same plane?

**Solution:**
**Answer:**
1. **Intersecting Lines:** Lie in the exact same plane (coplanar) and share exactly one unique common point of intersection.
2. **Skew Lines:** Non-parallel lines that do **not** intersect and do **not** lie in the same plane (non-coplanar). They cannot be contained in any single flat plane.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, distance-parameter, trap]
- **Source:** lesson-notes

**Front:**
**JEE Trap:** In the line equation \(\frac{x - 1}{2} = \frac{y + 2}{3} = \frac{z - 3}{6} = r\), a student writes a general point as \((1 + 2r, -2 + 3r, 3 + 6r)\) and assumes the distance from \((1, -2, 3)\) is exactly \(|r|\). Why is this incorrect?

**Hint:**
Check whether \((2, 3, 6)\) are direction cosines or direction ratios.

**Solution:**
**Answer:**
1. **The Trap:** The denominators \((2, 3, 6)\) are direction **ratios**, not direction cosines, because \(2^2 + 3^2 + 6^2 = 49 \neq 1\).
2. **The Correction:** The actual Euclidean distance from \((1, -2, 3)\) to the point is \(|r|\sqrt{2^2 + 3^2 + 6^2} = 7|r|\). To make \(r\) equal the exact distance, one must normalize the denominators by dividing by \(7\).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, plane-vs-line, trap]
- **Source:** lesson-notes

**Front:**
**JEE Trap:** A student claims that the equation \(2x - 3y + 5z = 7\) represents a straight line passing through the origin because it is linear. Explain why this statement is false.

**Hint:**
What geometric figure does a single linear equation in \(x, y, z\) represent in 3D?

**Solution:**
**Answer:**
1. **The Trap:** Confusing 2D Cartesian geometry (where \(ax+by=c\) is a line) with 3D space.
2. **The Correction:** In 3D space, any first-degree linear equation in \(x, y, z\) of the form \(Ax + By + Cz + D = 0\) always represents a **plane**, never a straight line. A line in 3D requires two independent plane equations or a symmetrical vector/ratio form.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [intersecting-planes, visualization, asset]
- **Source:** lesson-notes
- **Asset:** content/jee/mathematics/determinants/assets/intersecting-planes.webp

**Front:**
Referring to the diagram of two non-parallel planes intersecting along a straight line (\texttt{content/jee/mathematics/determinants/assets/intersecting-planes.webp}), explain how the direction vector of the line relates to the normal vectors \(\vec{n}_1\) and \(\vec{n}_2\) of the two planes.

**Hint:**
The line must lie entirely within both planes simultaneously.

**Solution:**
**Answer:**
1. Since the line lies entirely inside Plane 1, its direction vector is perpendicular to Plane 1's normal \(\vec{n}_1\).
2. Similarly, since the line lies inside Plane 2, its direction vector is perpendicular to Plane 2's normal \(\vec{n}_2\).
3. Therefore, the line's direction vector is mutually perpendicular to both normals, making it collinear with their cross product \(\vec{n}_1 \times \vec{n}_2\).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-quiz, straight-line, jee-problem]
- **Source:** lesson-notes

**Front:**
**Quiz Problem:** A line \(L\) passes through \((2, -1, -1)\), is parallel to the plane \(4x + y + z + 2 = 0\), and is perpendicular to the line of intersection of planes \(2x + y = 0\) and \(x - y + z = 0\). If \((3, \alpha, \beta)\) lies on \(L\), find the value of \(|\alpha + \beta|\).

**Hint:**
Use the plane-parallel condition (\(Aa+Bb+Cc=0\)) and cross product of the intersecting planes to find line D.R.'s \((a, b, c)\).

**Solution:**
**Answer:**
1. **Step 1 (D.R.'s of Intersecting Planes):** The normals are \((2, 1, 0)\) and \((1, -1, 1)\). Their cross product is \((1, -2, -3)\).
2. **Step 2 (Line D.R.'s \((a, b, c)\)):** Since \(L\) is parallel to \(4x+y+z+2=0\), \(4a+b+c = 0\). Since \(L\) is perpendicular to \((1, -2, -3)\), \(a - 2b - 3c = 0\). Cross-multiplying gives direction ratios \((-1, 13, -9)\).
3. **Step 3 (Find \(\alpha, \beta\)):** The symmetrical equation is \(\frac{x - 2}{-1} = \frac{y + 1}{13} = \frac{z + 1}{-9}\). Setting \(x = 3\) gives \(\frac{3 - 2}{-1} = -1 = \frac{\alpha + 1}{13} = \frac{\beta + 1}{-9}\), leading to \(\alpha = -14\), \(\beta = 8\).
4. **Step 4:** \(|\alpha + \beta| = |-14 + 8| = 6\).
