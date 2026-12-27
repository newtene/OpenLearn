---
deckId: "jee-mathematics-circle-basic-geometries-and-angles-deck-01"
lessonId: "jee-mathematics-circle-basic-geometries-and-angles"
title: "Basic Geometries and Chord Properties"
subject: "Mathematics"
chapter: "Circle"
description: "Covers fundamental circle definitions, perpendicular from centre to chord theorem, equal chords, and chord comparison properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circle, definitions, centre, radius]
- **Source:** "Basic Geometries of a Circle: Introduction"

**Front:**
What is the geometric definition of a circle with centre $O$ and radius $r$?

**Hint:**
Think about the set of all points in a plane equidistant from a fixed point.

**Solution:**
**Answer:**
1. A circle is the locus of all points in a plane that maintain a constant positive distance $r$ (radius) from a fixed point $O$ (centre).
2. The fixed point $O$ does not lie on the circle itself.
3. Every line segment connecting $O$ to any point on the circumference has length equal to $r$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circle, chord, diameter, secant]
- **Source:** "Basic Geometries of a Circle: Introduction"

**Front:**
Distinguish between a chord, a secant, and a diameter of a circle.

**Hint:**
Consider whether each entity is a line segment with endpoints on the circle or an infinite line intersecting it in two points.

**Solution:**
**Answer:**
1. **Chord:** A line segment whose endpoints both lie on the circumference of the circle.
2. **Secant:** An infinite straight line that intersects the circle at exactly two distinct points.
3. **Diameter:** A special chord that passes directly through the centre $O$, representing the longest possible chord in the circle.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [circle, concyclic, points]
- **Source:** "Angles in a Circle: Theorem 2"

**Front:**
What does it mean for three or more points in a plane to be concyclic?

**Hint:**
Think about whether a single circle can be drawn to pass through all of them.

**Solution:**
**Answer:**
1. Points are **concyclic** if there exists a single circle that passes through all of them simultaneously.
2. Any three non-collinear points in a plane are always concyclic (they uniquely determine a circumcircle).
3. For four or more points, concyclicity requires satisfying specific geometric angle conditions such as opposite angles summing to $180^\circ$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circle, chord, perpendicular-bisector]
- **Source:** "Basic Geometries of a Circle: Theorem 1"

**Front:**
State the algebraic condition relating the midpoint $D$ of a chord $AB$ and the line segment from the centre $O$.

**Hint:**
Relate chord bisection to the angle formed by $OD$ with chord $AB$.

**Solution:**
**Answer:**
1. For a chord $AB$ not passing through the centre $O$ and point $D$ on $AB$:
$$AD = DB \iff OD \perp AB$$
2. The perpendicular from the centre bisects any non-diameter chord.
3. The perpendicular bisector of any chord always passes through the centre of the circle.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circle, chord, pythagoras, radius]
- **Source:** "Basic Geometries of a Circle: Theorem 3"

**Front:**
Write the Pythagoras relation connecting radius $r$, perpendicular distance $p$ from the centre to a chord of length $L$, and the half-chord length.

**Hint:**
Drop a perpendicular from the centre to the chord to form a right-angled triangle with the radius as hypotenuse.

**Solution:**
**Answer:**
1. Let $r$ be the radius, $p$ be the perpendicular distance from centre $O$ to chord of length $L$.
2. The perpendicular bisects the chord into lengths of $\frac{L}{2}$.
3. The right-angled triangle gives the fundamental relation:
$$p^2 + \left(\frac{L}{2}\right)^2 = r^2$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circle, distance, centre, extremum]
- **Source:** "Basic Geometries of a Circle: Theorem 4"

**Front:**
What are the formulas for the greatest and smallest distances from an exterior point $P$ ($PO > r$) to the circumference of a circle with centre $O$ and radius $r$?

**Hint:**
Think about extending the line segment $PO$ across the centre to touch the circle on both sides.

**Solution:**
**Answer:**
1. **Greatest distance:** $d_{\max} = PO + r$
2. **Smallest distance:** $d_{\min} = PO - r$
3. Both extremal points lie on the line passing through $P$ and the centre $O$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circle, distance, interior-point]
- **Source:** "Basic Geometries of a Circle: Theorem 4 Table"

**Front:**
What are the formulas for the greatest and smallest distances from an interior point $P$ ($PO < r$) to the circumference of a circle with centre $O$ and radius $r$?

**Hint:**
Consider how far $P$ is from the opposite and near boundaries when moving along the diameter through $P$.

**Solution:**
**Answer:**
1. **Greatest distance:** $d_{\max} = PO + r$
2. **Smallest distance:** $d_{\min} = r - PO$
3. When $P$ is at the centre ($PO = 0$), both distances equal the radius $r$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circle, chord, congruence, proofs]
- **Source:** "Basic Geometries of a Circle: Theorem 1 Proof"

**Front:**
Outline the triangle congruence test used to prove that a perpendicular from the centre to a chord bisects the chord.

**Hint:**
Join the centre to the chord endpoints and apply RHS congruence on the two resulting right triangles.

**Solution:**
**Answer:**
1. Join centre $O$ to chord endpoints $A$ and $B$, forming right triangles $\triangle OAD$ and $\triangle OBD$.
2. Hypotenuses $OA = OB = r$ (radii).
3. Common side $OD = OD$, and given angle $\angle ODA = \angle ODB = 90^\circ$. By RHS congruence, $\triangle OAD \cong \triangle OBD$, yielding $AD = DB$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circle, chord, distance, pythagoras]
- **Source:** "Basic Geometries of a Circle: Theorem 3 Proof"

**Front:**
Show how the relation between two unequal chords $AB$ and $CD$ and their distances from the centre $O$ ($OQ$ and $OP$) is derived using Pythagoras theorem.

**Hint:**
Write down the Pythagorean equation for both chords in terms of their half-lengths and perpendicular distances.

**Solution:**
**Answer:**
1. Let $OQ \perp AB$ and $OP \perp CD$. By Pythagoras theorem in the half-chord triangles:
$$OQ^2 + \left(\frac{AB}{2}\right)^2 = r^2, \quad OP^2 + \left(\frac{CD}{2}\right)^2 = r^2$$
2. Equating the two expressions for $r^2$:
$$\left(\frac{AB}{2}\right)^2 - \left(\frac{CD}{2}\right)^2 = OP^2 - OQ^2$$
3. Thus, $OP > OQ \implies AB < CD$, proving that the chord nearer to the centre is greater.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [circle, distance, calculation]
- **Source:** "Basic Geometries of a Circle: Theorem 4 Example 1"

**Front:**
A point $P$ lies at a distance of $4\text{ cm}$ from the centre $O$ of a circle of radius $10\text{ cm}$. Find its smallest distance to the circumference.

**Hint:**
Use the formula $d_{\min} = |PO - r|$ for interior points.

**Solution:**
**Answer:**
1. Given $PO = 4\text{ cm}$ and $r = 10\text{ cm}$.
2. Since $PO < r$, $P$ is an interior point.
3. Smallest distance: $d_{\min} = |4 - 10| = 6\text{ cm}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circle, chord, length, pythagoras]
- **Source:** "Basic Geometries of a Circle: Theorem 1 & 3 Application"

**Front:**
A chord of length $16\text{ cm}$ is drawn at a distance of $6\text{ cm}$ from the centre of a circle. What is the radius of the circle?

**Hint:**
Apply $p^2 + \left(\frac{L}{2}\right)^2 = r^2$ with $p = 6$ and $L = 16$.

**Solution:**
**Answer:**
1. Half of the chord length is $\frac{16}{2} = 8\text{ cm}$.
2. Perpendicular distance from centre is $p = 6\text{ cm}$.
3. Using Pythagoras theorem:
$$r^2 = 6^2 + 8^2 = 36 + 64 = 100 \implies r = 10\text{ cm}$$

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circle, concentric, chord, tangent]
- **Source:** "Basic Geometries of a Circle: General Application"

**Front:**
Two concentric circles have radii $5\text{ cm}$ and $3\text{ cm}$. Find the length of a chord of the larger circle that touches the smaller circle.

**Hint:**
The smaller circle is tangent to the chord, meaning the perpendicular distance from the centre to the chord equals the smaller radius.

**Solution:**
**Answer:**
1. The radius of the outer circle is $R = 5\text{ cm}$, and the perpendicular distance from the common centre to the chord is $p = 3\text{ cm}$ (radius of inner circle).
2. Half-chord length $x$ satisfies $3^2 + x^2 = 5^2 \implies x = 4\text{ cm}$.
3. Total chord length $L = 2x = 8\text{ cm}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [circle, parallel-chords, geometry]
- **Source:** "Basic Geometries of a Circle: Parallel Chords Problem"

**Front:**
Two parallel chords of lengths $6\text{ cm}$ and $8\text{ cm}$ are on the same side of the centre of a circle of radius $5\text{ cm}$. What is the distance between the two chords?

**Hint:**
Find the perpendicular distance of each chord from the centre separately using the half-chord Pythagorean relation.

**Solution:**
**Answer:**
1. Radius $r = 5\text{ cm}$. For chord $L_1 = 6\text{ cm}$, half-chord is $3\text{ cm}$, so distance $p_1 = \sqrt{5^2 - 3^2} = 4\text{ cm}$.
2. For chord $L_2 = 8\text{ cm}$, half-chord is $4\text{ cm}$, so distance $p_2 = \sqrt{5^2 - 4^2} = 3\text{ cm}$.
3. Since both chords are on the same side of the centre, the distance between them is $|p_1 - p_2| = |4 - 3| = 1\text{ cm}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [circle, chord, centre, properties]
- **Source:** "Basic Geometries of a Circle: Theorem 2 & 3 Comparison"

**Front:**
Compare how chord length varies with its perpendicular distance from the centre of the circle.

**Hint:**
Think of moving a chord from the centre out toward the circumference.

**Solution:**
**Answer:**
1. **Inverse relationship:** As the perpendicular distance from the centre increases, the length of the chord strictly decreases.
2. **Maximum chord:** When the distance is $0$ (passing through the centre), the chord is a diameter, achieving the maximum possible length $2r$.
3. **Minimum length:** As the distance approaches $r$, the chord length approaches $0$ (degenerating to a point on the boundary).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [circle, chord, equal-chords, distance]
- **Source:** "Basic Geometries of a Circle: Theorem 2 Comparison"

**Front:**
Compare the perpendicular distances from the centre for two chords of different lengths in the same circle.

**Hint:**
Use Theorem 3: larger chord vs smaller chord distances.

**Solution:**
**Answer:**
1. The longer chord is always closer to the centre than the shorter chord.
2. If chord $AB >$ chord $CD$, then the perpendicular distance from centre to $AB$ is less than the perpendicular distance from centre to $CD$.
3. Equal chords are equidistant from the centre.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [circle, chord, traps, diameter]
- **Source:** "Basic Geometries of a Circle: Theorem 1 Edge Case"

**Front:**
**Trap Alert:** Why does Theorem 1 explicitly state "chord not passing through the centre"? What happens if the chord passes through the centre?

**Hint:**
Consider how many perpendicular lines can be drawn from the centre to a diameter.

**Solution:**
**Answer:**
1. **Trap:** Assuming any line through the centre perpendicular to a chord applies uniquely to diameters.
2. If the chord is a diameter, it passes through the centre $O$, so the distance from $O$ to the chord is $0$.
3. Infinitely many lines pass through the centre perpendicular to a diameter's line, making the "perpendicular from centre bisects chord" trivial rather than a unique intersecting point.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [circle, parallel-chords, side-of-centre, trap]
- **Source:** "Basic Geometries of a Circle: Parallel Chords Trap"

**Front:**
**Trap Alert:** When calculating the distance between two parallel chords of lengths $6\text{ cm}$ and $8\text{ cm}$ in a circle of radius $5\text{ cm}$, why is checking whether they lie on the same side or opposite sides of the centre critical?

**Hint:**
Does distance mean subtraction or addition of individual perpendicular distances from the centre?

**Solution:**
**Answer:**
1. **Trap:** Automatically subtracting the two perpendicular distances without verifying chord positions.
2. If chords lie on **opposite** sides of the centre, the distance between them is the sum of their individual distances ($p_1 + p_2 = 4 + 3 = 7\text{ cm}$).
3. If they lie on the **same** side, it is the difference ($|p_1 - p_2| = 4 - 3 = 1\text{ cm}$). Ignoring this leads to a wrong answer.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [circle, chord, perpendicular, pythagoras]
- **Source:** "Basic Geometries of a Circle: Theorem 1 Diagram Description"

**Front:**
Describe the geometric construction and right-angled triangle formed when proving Theorem 1 (perpendicular from centre to chord).

**Hint:**
Visualize drawing radii from the centre to the two endpoints of the chord.

**Solution:**
**Answer:**
1. **Construction:** Draw circle with centre $O$, chord $AB$, and drop perpendicular $OD$ to $AB$. Join radii $OA$ and $OB$.
2. **Triangles formed:** Two right-angled triangles $\triangle OAD$ and $\triangle OBD$ sharing side $OD$.
3. **Key feature:** Hypotenuses $OA$ and $OB$ equal radius $r$, establishing $AD = DB$ via RHS congruence.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [circle, quiz, distance, extremum]
- **Source:** "Basic Geometries of a Circle: Quiz Anchor"

**Front:**
A point $P$ is at distance $12\text{ cm}$ from the centre of a circle of radius $5\text{ cm}$. What is the greatest distance from $P$ to the circle's circumference?

**Hint:**
Use $d_{\max} = PO + r$ for an exterior point.

**Solution:**
**Answer:**
1. **Answer:** $17\text{ cm}$
2. Since $PO = 12\text{ cm}$ and $r = 5\text{ cm}$, with $PO > r$ ($P$ is exterior).
3. Greatest distance = $PO + r = 12 + 5 = 17\text{ cm}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [circle, quiz, chord, length]
- **Source:** "Basic Geometries of a Circle: Quiz Anchor 2"

**Front:**
A chord of a circle of radius $13\text{ cm}$ is $10\text{ cm}$ long. What is the perpendicular distance of the chord from the centre?

**Hint:**
Use $p^2 + \left(\frac{L}{2}\right)^2 = r^2$ with $r = 13$ and $L = 10$.

**Solution:**
**Answer:**
1. **Answer:** $12\text{ cm}$
2. Half-chord length $\frac{L}{2} = 5\text{ cm}$, radius $r = 13\text{ cm}$.
3. Perpendicular distance $p = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12\text{ cm}$.
