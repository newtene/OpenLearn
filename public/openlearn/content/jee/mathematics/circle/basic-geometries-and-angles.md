# Basic Geometries, Angles, and Euclidean Tangent Theorems

## Introduction

Before you ever write $(x - h)^2 + (y - k)^2 = r^2$ on a coordinate plane, every circle problem in JEE Mathematics is governed by pure Euclidean geometry. Knowing how chords, inscribed angles, cyclic quadrilaterals, and tangents behave lets you spot hidden right angles, equal lengths, and similar triangles in seconds often turning a messy coordinate-geometry calculation into a two-line solution.

Think of a circle as a perfectly symmetric wheel: its centre $O$ is the hub, every point on the rim is at the same fixed distance $r$ (the radius), and any straight line interacting with the wheel whether cutting across it as a **chord** or **secant**, or just grazing it as a **tangent** obeys strict symmetry rules around that hub.

**Prerequisites:**
- Congruence of triangles ($SSS$, $SAS$, $RHS$) and similarity of triangles ($AA$).
- Pythagoras theorem and basic angle-sum properties of triangles ($180^\circ$) and quadrilaterals ($360^\circ$).
- Parallel-line angle properties (alternate interior angles) and exterior-angle theorem.

---

## Basic Geometries of a Circle

### Theorem 1: Perpendicular from the Centre to a Chord

**Statement:** If a straight line drawn from the centre of a circle bisects a chord (not passing through the centre), then it cuts the chord at right angles. Conversely, if a line from the centre cuts a chord at right angles, then it bisects the chord.

**Intuition:** A circle is completely symmetric about any diameter. Folding the circle along a line through the centre $O$ that is perpendicular to a chord $AB$ maps one half of the chord directly onto the other half.

**Formula / Condition:**
For a chord $AB$ (not a diameter) and a point $D$ on $AB$ with centre $O$:

$$
AD = DB \iff OD \perp AB
$$

**Step-by-Step Proof:**
1. Join $OA$ and $OB$. Since both are radii of the same circle, $OA = OB$.
2. **Forward direction ($AD = DB \implies OD \perp AB$):** In $\triangle OAD$ and $\triangle OBD$, we have $OA = OB$ (radii), $OD = OD$ (common), and $AD = DB$ (given). By $SSS$ congruence, $\triangle OAD \cong \triangle OBD$, so $\angle ODA = \angle ODB$. Since $ADB$ is a straight line, $\angle ODA + \angle ODB = 180^\circ$, which gives $\angle ODA = \angle ODB = 90^\circ$.
3. **Converse ($OD \perp AB \implies AD = DB$):** In right triangles $\triangle OAD$ and $\triangle OBD$, $\angle ODA = \angle ODB = 90^\circ$, hypotenuse $OA = OB$, and side $OD = OD$. By $RHS$ congruence, $\triangle OAD \cong \triangle OBD$, so $AD = DB$.

*Edge-case check:* If the chord passes through the centre $O$, it is a diameter, and $O$ itself is the midpoint, so there is no unique perpendicular line from $O$ to the chord other than the perpendicular bisector at $O$.

---

### Theorem 2: Equal Chords and Distance from the Centre

**Statement:** Equal chords of a circle are equidistant from the centre. Conversely, chords that are equidistant from the centre are equal in length.

**Intuition:** Because a circle looks identical in every direction around $O$, sliding a chord of fixed length around the circle keeps its perpendicular distance from $O$ unchanged.

**Formula / Condition:**
For chords $AB$ and $CD$ with $OP \perp AB$ and $OQ \perp CD$:

$$
AB = CD \iff OP = OQ
$$

**Step-by-Step Proof:**
1. By Theorem 1, $OP \perp AB \implies AP = \frac{1}{2}AB$ and $OQ \perp CD \implies CQ = \frac{1}{2}CD$.
2. **Forward direction ($AB = CD \implies OP = OQ$):** Since $AB = CD$, we have $AP = CQ$. In right triangles $\triangle OAP$ and $\triangle OCQ$, $OA = OC = r$ and $AP = CQ$. By $RHS$ congruence, $\triangle OAP \cong \triangle OCQ$, so $OP = OQ$.
3. **Converse ($OP = OQ \implies AB = CD$):** In right triangles $\triangle OAP$ and $\triangle OCQ$, $OA = OC = r$ and $OP = OQ$. By $RHS$ congruence, $\triangle OAP \cong \triangle OCQ$, so $AP = CQ$, and hence $AB = 2AP = 2CQ = CD$.

---

### Theorem 3: Comparing Chord Lengths by Distance from the Centre

**Statement:** Of any two chords of a circle, the one nearer to the centre is greater than the one lying farther away. Conversely, the greater of two chords is nearer to the centre.

**Intuition:** As a chord moves closer to the centre, it spans a wider slice of the circle until it reaches its maximum possible length the diameter right at the centre.

**Formula / Condition:**
For chords $AB$ and $CD$ with $OQ \perp AB$ and $OP \perp CD$:

$$
OP > OQ \iff CD < AB
$$

**Step-by-Step Proof:**
1. By Theorem 1 and the Pythagoras theorem in $\triangle OQB$ and $\triangle OPD$ (where $OB = OD = r$):

$$
OQ^2 + \left(\frac{AB}{2}\right)^2 = r^2 \quad \text{and} \quad OP^2 + \left(\frac{CD}{2}\right)^2 = r^2
$$

2. Subtracting the two equations gives:

$$
\left(\frac{AB}{2}\right)^2 - \left(\frac{CD}{2}\right)^2 = OP^2 - OQ^2
$$

3. Since chord lengths and distances are positive, $OP > OQ \iff OP^2 - OQ^2 > 0 \iff AB^2 > CD^2 \iff AB > CD$ (i.e., $CD < AB$).

---

### Theorem 4: Greatest and Smallest Distance of a Point from a Circle

**Statement:** If $P$ is any point (interior, exterior, or on the circle) and the circle has centre $O$ and radius $r$, then the greatest distance between $P$ and the circumference of the circle is $PO + r$, and the smallest distance between $P$ and the circumference is $|PO - r|$.

**Intuition:** To reach the farthest or nearest point on the rim from $P$, walk straight along the line connecting $P$ and the centre $O$. Walking through $O$ to the opposite rim gives $PO + r$; stopping at the near rim gives $|PO - r|$.

**Formula / Condition:**

$$
d_{\max} = PO + r, \qquad d_{\min} = |PO - r|
$$

**Step-by-Step Proof:**
1. Let $X$ be any point on the circumference, so $OX = r$.
2. By the triangle inequality in $\triangle POX$ (which holds as an equality when $P, O, X$ are collinear):

$$
|PO - OX| \le PX \le PO + OX
$$

3. Substituting $OX = r$:

$$
|PO - r| \le PX \le PO + r
$$

4. Equality on the right ($PX = PO + r$) occurs when $O$ lies between $P$ and $X$ along the line $PO$. Equality on the left ($PX = |PO - r|$) occurs when $X$ lies on the ray from $O$ toward $P$ (if $PO > r$, $X$ is between $P$ and $O$ giving $PO - r$; if $PO < r$, $P$ is between $O$ and $X$ giving $r - PO$; if $PO = r$, $P$ is on the circle and $d_{\min} = 0$).

| Position of $P$ | Condition on $PO$ | Smallest Distance $d_{\min}$ | Greatest Distance $d_{\max}$ |
| :--- | :--- | :--- | :--- |
| Exterior | $PO > r$ | $PO - r$ | $PO + r$ |
| On the circle | $PO = r$ | $0$ | $2r$ |
| Interior | $PO < r$ | $r - PO$ | $PO + r$ |
| At the centre | $PO = 0$ | $r$ | $r$ |

---

## Angles in a Circle

### Theorem 1: Angle at the Centre vs. Angle at the Circumference

**Statement:** The angle at the centre of a circle is double an angle at the circumference subtended by the same arc.

![Circle showing central angle equal to twice the inscribed angle subtended by the same arc](assets/inscribed-angle.webp)
*Figure: Central angle at the centre O is twice the inscribed angle at the circumference subtended by the same arc.*

**Intuition:** Standing at the centre $O$ gives you twice the angular view of an arc $AB$ compared to standing on the opposite side of the circumference at $P$.

**Formula:**

$$
\angle AOB = 2\angle APB
$$

**Step-by-Step Proof:**
1. Draw the ray $PO$ and extend it past $O$ to a point $Q$.
2. Since $OA = OP = OB = r$, triangles $\triangle OAP$ and $\triangle OBP$ are isosceles, so $\angle OAP = \angle OPA$ and $\angle OBP = \angle OPB$.
3. By the exterior-angle theorem on $\triangle OAP$ and $\triangle OBP$:

$$
\angle AOQ = \angle OAP + \angle OPA = 2\angle OPA
$$

$$
\angle BOQ = \angle OBP + \angle OPB = 2\angle OPB
$$

4. Adding (when $O$ lies inside $\angle APB$) or subtracting (when $O$ lies outside $\angle APB$) gives:

$$
\angle AOB = 2(\angle OPA \pm \angle OPB) = 2\angle APB
$$

---

### Theorem 2: Angles in the Same Segment and Concyclic Points

**Statement:** Angles in the same segment of a circle are equal. Conversely, if a line segment joining two points subtends equal angles at two other points lying on the same side of the line containing the line segment, then the four points lie on a circle (they are **concyclic**).

**Intuition:** Because any angle on the circumference subtended by arc $AB$ is half the fixed central angle $\angle AOB$, moving the vertex along the same arc never changes the angle.

**Formula / Condition:**

$$
\angle APB = \angle AQB \iff A, P, Q, B \text{ are concyclic (with } P, Q \text{ on the same side of } AB\text{)}
$$

**Step-by-Step Proof:**
1. By Theorem 1, $\angle AOB = 2\angle APB$ and $\angle AOB = 2\angle AQB$.
2. Therefore, $\angle APB = \frac{1}{2}\angle AOB = \angle AQB$.
3. Conversely, draw the unique circle passing through $A, P, B$. If $Q$ were not on this circle, let $AQ$ (or $AQ$ extended) meet the circle at $Q'$. Then $\angle AQ'B = \angle APB = \angle AQB$, which contradicts the exterior-angle theorem unless $Q$ coincides with $Q'$. Hence $A, P, Q, B$ are concyclic.

---

### Example 1: Angle Chasing with Parallel Chords and a Diameter

In a circle with centre $O$ and diameter $AC$, chord $ED$ is parallel to $AC$ and $\angle CBE = 50^\circ$, where $B$ and $E$ lie on opposite sides of $AC$. Find $\angle CED$.

**Idea / Strategy:** Use angles in the same segment to transfer $\angle CBE$ into $\triangle AEC$, use the angle in a semi-circle ($90^\circ$) to complete $\triangle AEC$, and then apply alternate interior angles for parallel lines $ED \parallel AC$.

**Solution:**
1. Join $AE$. Both $\angle CBE$ and $\angle CAE$ are subtended by the same arc $CE$ in the same segment, so:

$$
\angle CAE = \angle CBE = 50^\circ
$$

2. Since $AC$ is a diameter of the circle, the angle in a semi-circle is a right angle:

$$
\angle AEC = 90^\circ
$$

3. Applying the angle-sum property in $\triangle AEC$:

$$
\angle CAE + \angle AEC + \angle ACE = 180^\circ
$$

$$
50^\circ + 90^\circ + \angle ACE = 180^\circ \implies \angle ACE = 40^\circ
$$

4. Since $ED \parallel AC$ and $EC$ is a transversal, the alternate interior angles are equal:

$$
\angle CED = \angle ACE = 40^\circ
$$

---

### Example 2: Proving a Central-Circumference Angle Identity

In a circle with centre $O$, chords $BD$ and $CE$ are produced to meet outside the circle at $A$. Point $P$ lies inside the circle, and chords $BP$ and $CP$ meet $AB$ and $AC$ at $B$ and $C$ respectively, with $PD$ and $PE$ joined. Using the labelled angles $\angle A = x$, $\angle BPC = y$, $\angle BOC = z$, $\angle DBP = \angle 1$, $\angle BDP = \angle 2$, and $\angle PEC = \angle 3$ (where $B, D, E, C$ lie on the circle), prove that $\angle x + \angle y = \angle z$.

**Idea / Strategy:** Express the central angle $z$ as twice an inscribed angle on arc $BC$, split it into $\angle 2 + \angle 3$ using angles in the same segment, and eliminate the auxiliary angle $\angle 1$ via exterior angles of $\triangle AEB$ and $\triangle DEP$.

**Solution:**
1. Since $O$ is the centre, the angle at the centre is double the angle at the circumference subtended by arc $BC$:

$$
\angle z = 2\angle 2 = \angle 2 + \angle 2
$$

2. Notice that $\angle 2$ and $\angle 3$ are angles in the same segment subtended by arc $BC$, so $\angle 2 = \angle 3$. Substituting gives:

$$
\angle z = \angle 2 + \angle 3 \quad \text{--- (1)}
$$

3. In $\triangle AEB$ (where $E$ lies on $AC$), $\angle 3$ is an exterior angle (Wait: $\angle 3$ is the exterior angle formed at $E$ by $BE$ and $AC$ in $\triangle AEB$):

$$
\angle 3 = \angle 1 + \angle x \quad \text{--- (2)}
$$

4. In $\triangle DEP$ (or $\triangle BDP$ where $\angle y$ is the exterior angle at $P$):

$$
\angle y = \angle 1 + \angle 2 \implies \angle 2 = \angle y - \angle 1 \quad \text{--- (3)}
$$

5. Substituting (2) and (3) into (1):

$$
\angle z = (\angle y - \angle 1) + (\angle 1 + \angle x) = \angle x + \angle y
$$

Hence, $\angle x + \angle y = \angle z$.

---

### Theorem 3: Opposite Angles of a Cyclic Quadrilateral

**Statement:** The opposite angles of any quadrilateral inscribed in a circle are supplementary (sum to $180^\circ$). Conversely, if a pair of opposite angles of a quadrilateral are supplementary, then its vertices are concyclic.

![Examples of cyclic quadrilaterals inscribed in a circle](assets/cyclic-quadrilateral.webp)
*Figure: Cyclic quadrilaterals have all four vertices on the circumference, with opposite angles summing to 180 degrees.*

**Intuition:** Opposite vertices of a cyclic quadrilateral look at two complementary arcs that together form the full $360^\circ$ circle, so their inscribed angles must sum to half of $360^\circ$, which is $180^\circ$.

**Formula / Condition:**
For a quadrilateral $PQRS$:

$$
\angle P + \angle R = 180^\circ \quad \text{and} \quad \angle Q + \angle S = 180^\circ \iff P, Q, R, S \text{ are concyclic}
$$

**Step-by-Step Proof:**
1. Join $OQ$ and $OS$ to the centre $O$.
2. Arc $QRS$ subtends $\angle P$ at the circumference and central angle $\theta_1$ at $O$, so $\theta_1 = 2\angle P$.
3. The remaining arc $QPS$ subtends $\angle R$ at the circumference and reflex central angle $\theta_2$ at $O$, so $\theta_2 = 2\angle R$.
4. Since $\theta_1 + \theta_2 = 360^\circ$, we get $2\angle P + 2\angle R = 360^\circ \implies \angle P + \angle R = 180^\circ$. Similarly, $\angle Q + \angle S = 180^\circ$.
5. **Converse:** Draw the circle through $P, Q, S$. If $R$ does not lie on it, let $QR$ (or $QR$ extended) meet the circle at $R'$. Then $\angle P + \angle R' = 180^\circ = \angle P + \angle R \implies \angle R' = \angle R$, which is impossible for a triangle $SRR'$ unless $R = R'$. Thus $P, Q, R, S$ are concyclic.

---

### Theorem 4: Angle in a Semi-Circle

**Statement:** The angle in a semi-circle is a right angle ($90^\circ$).

**Intuition:** A diameter is a straight line through $O$, so its central angle is $180^\circ$. Any angle on the circumference looking at that diameter gets half of $180^\circ$, which is $90^\circ$.

**Formula:**
If $AB$ is a diameter and $P$ is any point on the circle ($P \ne A, B$):

$$
\angle APB = 90^\circ
$$

**Step-by-Step Proof:**
1. Since $AB$ passes through the centre $O$, $\angle AOB$ is a straight angle of $180^\circ$.
2. By Theorem 1, $\angle AOB = 2\angle APB$.
3. Therefore, $180^\circ = 2\angle APB \implies \angle APB = 90^\circ$.

---

## Tangents to a Circle

### Theorem 1: Tangent Perpendicular to the Radius

**Statement:** The tangent at any point of a circle is perpendicular to the radius drawn to the point of contact.

**Intuition:** A tangent just grazes the circle at a single point $P$ without dipping inside. Every other point on the tangent line lies outside the circle, making $P$ the closest point on the line to $O$ and the shortest distance from a point to a line is always the perpendicular.

**Formula / Condition:**
If line $l$ is tangent to the circle at $P$ and $O$ is the centre:

$$
OP \perp l
$$

**Step-by-Step Proof:**
1. Take any point $Q$ on the tangent line other than $P$.
2. Because a tangent meets the circle only at $P$, the point $Q$ lies strictly outside the circle, so $OQ > r = OP$.
3. Thus $OP$ is the shortest segment from $O$ to any point on the tangent line, which means $OP$ is perpendicular to the tangent at $P$.

---

### Theorem 2: Equal Tangents from an External Point

**Statement:** Two tangents can be drawn to a circle from an external point $P$, and the lengths of these tangent segments from $P$ to the points of contact $M$ and $N$ are equal.

**Intuition:** Looking from $P$ toward the circle, the figure is symmetric across the line $PO$ joining $P$ to the centre. The upper tangent and lower tangent are mirror images of each other.

**Formula:**

$$
PM = PN
$$

**Step-by-Step Proof:**
1. Join $OM$, $ON$, and $OP$.
2. By Theorem 1, $\angle OMP = \angle ONP = 90^\circ$.
3. In right triangles $\triangle OMP$ and $\triangle ONP$, $OM = ON = r$ (radii) and $OP = OP$ (common hypotenuse).
4. By $RHS$ congruence, $\triangle OMP \cong \triangle ONP$, so $PM = PN$.

---

### Example 3: Combining Cyclic Quadrilaterals with Tangents

$BA$ and $BC$ are tangents to a circle with centre $O$ at points $A$ and $C$, respectively. Points $D$ and $E$ lie on opposite arcs of the circle such that $ADCE$ is a cyclic quadrilateral and $\angle AEC = 110^\circ$. Find $\angle ABC$.

**Idea / Strategy:** Use the cyclic quadrilateral $ADCE$ to find $\angle ADC$, double it to get the central angle $\angle AOC$, and then use the $90^\circ$ tangent-radius angles in quadrilateral $ABCO$.

**Solution:**
1. In cyclic quadrilateral $ADCE$, opposite angles sum to $180^\circ$:

$$
\angle ADC = 180^\circ - \angle AEC = 180^\circ - 110^\circ = 70^\circ
$$

2. By the inscribed angle theorem (Angles Theorem 1), the central angle $\angle AOC$ is double the inscribed angle $\angle ADC$:

$$
\angle AOC = 2\angle ADC = 2(70^\circ) = 140^\circ
$$

3. Since $BA$ and $BC$ are tangents at $A$ and $C$, $\angle BAO = 90^\circ$ and $\angle BCO = 90^\circ$.
4. The sum of interior angles in quadrilateral $ABCO$ is $360^\circ$:

$$
\angle ABC = 360^\circ - \angle BCO - \angle BAO - \angle AOC = 360^\circ - 90^\circ - 90^\circ - 140^\circ = 40^\circ
$$

---

### Example 4: Concentric Circles, Tangents, and Similar Triangles

Three concentric circles $C_1, C_2, C_3$ have centre $D$, where the radii of $C_1$ and $C_2$ are $1$ unit and $3$ units respectively. Two perpendicular chords of $C_3$ are tangent to $C_2$, and a tangent to $C_1$ (at $C$) passes through the point of tangency $B$ on $C_2$ and meets $C_3$ at $A$ such that $\angle ABD = 90^\circ$ (with $D, C, A$ collinear). Find the radius $R_3$ of $C_3$.

**Idea / Strategy:** Drop the radius $DC$ to the tangent on $C_1$ ($DC = 1$, $\angle BCD = 90^\circ$), use $\angle ABD = 90^\circ$ to spot similar right triangles $\triangle ABD \sim \triangle BCD$, and solve for $AD = R_3$.

**Solution:**
1. Let $\angle BDC = \theta$. Since $BC$ is tangent to $C_1$ at $C$, $DC \perp BC$, so $\angle BCD = 90^\circ$ and $DC = 1$.
2. In $\triangle BCD$, $\angle DBC = \frac{\pi}{2} - \theta$.
3. Since $\angle ABD = \frac{\pi}{2}$, we have:

$$
\angle CBA = \frac{\pi}{2} - \angle DBC = \frac{\pi}{2} - \left(\frac{\pi}{2} - \theta\right) = \theta
$$

4. Comparing $\triangle ABD$ and $\triangle BCD$: both are right-angled ($\angle ABD = \angle BCD = 90^\circ$) and share $\angle BDA = \angle BDC = \theta$ (or $\angle BAD = \angle CBD = \frac{\pi}{2} - \theta$). Thus by $AA$ similarity:

$$
\triangle ABD \sim \triangle BCD
$$

5. Equating ratios of corresponding sides:

$$
\frac{AD}{BD} = \frac{BD}{CD}
$$

6. Here $BD = 3$ (radius of $C_2$), $CD = 1$ (radius of $C_1$), and $AD = R_3$ (radius of $C_3$). Therefore:

$$
R_3 = \frac{BD^2}{CD} = \frac{3^2}{1} = 9\text{ units}
$$

---

### Theorem 3: Touching Circles and Collinearity of Centres

**Statement:** If two circles touch one another (either externally or internally), then their centres $O_1, O_2$ and the point of contact $P$ are collinear.

**Intuition:** At the touching point $P$, both circles share the exact same tangent line. Since each circle's radius to $P$ must be perpendicular to that same tangent line, both radii lie along the same straight line through $P$.

**Formula / Condition:**
For two circles with centres $O_1, O_2$ and radii $r_1, r_2$:

$$O_1O_2 = r_1 + r_2 \quad \text{(external contact)}$$

$$
O_1O_2 = |r_1 - r_2| \quad \text{(internal contact)}
$$

**Step-by-Step Proof:**
1. Let $l$ be the common tangent to both circles at their point of contact $P$.
2. By Tangents Theorem 1, $O_1P \perp l$ and $O_2P \perp l$.
3. Since there is a unique line perpendicular to $l$ passing through $P$, the points $O_1, P, O_2$ must be collinear.
4. If the circles touch externally, $P$ lies between $O_1$ and $O_2$, so $O_1O_2 = O_1P + PO_2 = r_1 + r_2$. If they touch internally, $O_1$ and $O_2$ lie on the same side of $P$, so $O_1O_2 = |O_1P - O_2P| = |r_1 - r_2|$.

---

### Example 5: Length of the Direct Common Tangent Between Touching Circles

If two circles of radius $1\text{ cm}$ and $4\text{ cm}$ touch each other externally, find the length of their direct common tangent.

**Idea / Strategy:** Use Theorem 3 to find the distance $d$ between the centres ($d = r_1 + r_2$), then form a right triangle by dropping a parallel from the smaller centre to the larger radius.

**Solution:**
1. Let the centres be $A$ and $B$ with radii $r_1 = 4\text{ cm}$ and $r_2 = 1\text{ cm}$, and let the direct common tangent touch the circles at $P$ and $Q$ respectively.
2. Since the circles touch externally, the distance between their centres is:

$$d = AB = r_1 + r_2 = 4 + 1 = 5\text{ cm}$$

3. Since $AP \perp PQ$ and $BQ \perp PQ$, dropping a perpendicular from $B$ onto $AP$ gives a right triangle with hypotenuse $AB = d$ and one leg equal to $|r_1 - r_2|$:

$$PQ = \sqrt{d^2 - (r_1 - r_2)^2}$$

4. Substituting $d = 5$, $r_1 = 4$, and $r_2 = 1$:

$$PQ = \sqrt{5^2 - (4 - 1)^2} = \sqrt{25 - 9} = \sqrt{16} = 4\text{ cm}$$

---

### Theorem 4: Alternate Segment Theorem

**Statement:** The angles made by a tangent to a circle with a chord drawn from the point of contact are respectively equal to the angles in the alternate segments of the circle.

**Intuition:** Imagine rotating a secant line through $T$ and $M$ until the second intersection approaches $T$ and the secant becomes the tangent $AB$. In the limit, the angle between the tangent and chord $TM$ captures the exact same arc $TM$ as any inscribed angle in the opposite (alternate) segment.

**Formula:**
If $AB$ is tangent to the circle at $T$, $TM$ is a chord, $P$ lies on the arc opposite to $\angle MTB$, and $Q$ lies on the arc opposite to $\angle MTA$:

$$\angle MTB = \angle TPM \quad \text{and} \quad \angle MTA = \angle MQT$$

**Step-by-Step Proof:**
1. Draw the diameter $TD'$ through $T$ and join $D'M$ (if $TM$ is already a diameter, both angles are $90^\circ$ and the result holds immediately).
2. Since $TD'$ is a diameter, $\angle TMD' = 90^\circ$, so $\angle MTD' + \angle MD'T = 90^\circ$.
3. Because $AB$ is tangent at $T$, $\angle D'TB = 90^\circ$, so $\angle MTD' + \angle MTB = 90^\circ$.
4. Equating the two gives $\angle MTB = \angle MD'T$. Since $P$ and $D'$ lie in the same segment on chord $TM$, $\angle MD'T = \angle TPM$, hence $\angle MTB = \angle TPM$.
5. Finally, $TPMQ$ is a cyclic quadrilateral, so $\angle TQM = 180^\circ - \angle TPM = 180^\circ - \angle MTB = \angle MTA$.

---

### Example 6: Isosceles Triangle Inscribed in a Circle with Tangents

An acute isosceles triangle $ABC$ is inscribed in a circle. Through $B$ and $C$, tangents to the circle are drawn, meeting at point $D$. If $\angle ABC = \angle ACB = 2\angle D$, find the measure of $\angle A$.

**Idea / Strategy:** Set $\angle D = \theta$. Use the Alternate Segment Theorem at $B$ and $C$ to find the angles between the tangents and chord $BC$ inside $\triangle BCD$, then solve for $\theta$ using the angle sum of $\triangle BCD$.

**Solution:**
1. Let $\angle D = \theta$. Then by the given condition:

$$\angle ABC = \angle ACB = 2\theta$$

2. Since the angle sum of $\triangle ABC$ is $180^\circ$:

$$\angle A = 180^\circ - 2\theta - 2\theta = 180^\circ - 4\theta$$

3. By the Alternate Segment Theorem, the tangent at $B$ on the side of $A$ makes an angle equal to $\angle ACB = 2\theta$ with chord $AB$. Since the tangent line at $B$ forms a straight angle ($180^\circ$), the interior angle $\angle DBC$ of $\triangle BCD$ is:

$$\angle DBC = 180^\circ - 2\theta - 2\theta = 180^\circ - 4\theta$$

4. By symmetry (or the Alternate Segment Theorem at $C$), $\angle DCB = 180^\circ - 4\theta$.
5. Applying the angle-sum property in $\triangle BCD$:

$$(180^\circ - 4\theta) + (180^\circ - 4\theta) + \theta = 180^\circ$$

$$360^\circ - 7\theta = 180^\circ \implies 7\theta = 180^\circ \implies \theta = \frac{180^\circ}{7}$$

6. Substituting $\theta$ back into $\angle A = 180^\circ - 4\theta$:

$$\angle A = 180^\circ - \frac{4 \times 180^\circ}{7} = \frac{3 \times 180^\circ}{7} = \frac{540^\circ}{7}$$

---

### Theorem 5: Power of a Point (Secant-Tangent and Intersecting Chords)

**Statement:** Suppose a line through a point $P$ intersects a circle in two points $A$ and $B$. For all such lines through $P$, the product $(PA)(PB)$ is constant. This constant is called the **power of point $P$**.

![Circle illustrating the power of an external point P with tangent PT and secant PAB](assets/power-of-point.webp)
*Figure: Power of an external point P showing the constant product along secants and the squared tangent length.*

**Intuition:** Whether $P$ is outside the circle (secants and tangents) or inside the circle (intersecting chords), the product of the two signed distances from $P$ to the circle depends only on how far $P$ is from the centre $O$, not on the direction of the line.

**Formula:**
- If $P$ lies **outside** the circle and $PT$ is a tangent segment:

$$PT^2 = (PA)(PB) = (PC)(PD)$$

- If $P$ lies **inside** the circle and chords $AB$ and $CD$ intersect at $P$:

$$(PA)(PB) = (PC)(PD)$$

**Step-by-Step Proof (for $P$ outside the circle):**
1. Draw $OD \perp AB$, and join $OP$, $OT$, and $OA$.
2. By Basic Geometries Theorem 1, $OD \perp AB \implies AD = DB$.
3. Express $PA$ and $PB$ in terms of $PD$ and $AD$:

$$PA \times PB = (PD - AD)(PD + DB) = (PD - AD)(PD + AD) = PD^2 - AD^2$$

4. By the Pythagoras theorem in right $\triangle ODP$, $PD^2 = OP^2 - OD^2$, so:

$$PA \times PB = (OP^2 - OD^2) - AD^2 = OP^2 - (OD^2 + AD^2)$$

5. In right $\triangle ODA$, $OD^2 + AD^2 = OA^2$. Since $OA = OT$ (radii of the same circle) and $\angle OTP = 90^\circ$ (Tangents Theorem 1):

$$PA \times PB = OP^2 - OA^2 = OP^2 - OT^2 = PT^2$$

*(For $P$ inside the circle, $PA \times PB = (AD - PD)(AD + PD) = AD^2 - PD^2 = OA^2 - OP^2$, which is equally independent of the chord's direction.)*

---

### Example 7: Intersecting Chords Inside a Circle

Chords $TY$ and $OP$ meet at point $K$ inside a circle such that $TK = 2$, $KY = 16$, and $KP = 2(KO)$. Find $OP$.

**Idea / Strategy:** Apply the Power of a Point theorem for chords intersecting inside the circle at $K$, solve for $KO$, and add $KO + KP$ to get $OP$.

**Solution:**
1. Since chords $TY$ and $OP$ intersect at $K$:

$$(KP)(KO) = (KT)(KY)$$

2. Substitute $KP = 2(KO)$, $KT = 2$, and $KY = 16$:

$$2(KO)(KO) = 2(16) \implies 2(KO)^2 = 32 \implies (KO)^2 = 16$$

3. Since length is positive, $KO = 4$.
4. Therefore, $KP = 2(KO) = 8$, and:

$$OP = KO + KP = 4 + 8 = 12$$

---

### Example 8: Two Intersecting Secants from an External Point

Two secants $CAB$ and $CDE$ from an external point $C$ intersect a circle (with $B$ between $C$ and $A$, and $D$ between $C$ and $E$). Given $CB = 9$, $BA = 11$, and $CE = 18$, find $DE$.

**Idea / Strategy:** Apply the Power of a Point theorem from external point $C$ using the full secant lengths $CA = CB + BA$ and $CE$.

**Solution:**
1. Compute the full secant length $CA$:

$$CA = CB + BA = 9 + 11 = 20$$

2. By the secant-secant power theorem from $C$:

$$(CD)(CE) = (CB)(CA)$$

3. Substitute $CE = 18$, $CB = 9$, and $CA = 20$:

$$(CD)(18) = 9(20) = 180 \implies CD = 10$$

4. Since $D$ lies between $C$ and $E$:

$$DE = CE - CD = 18 - 10 = 8$$

---

### Example 9: Finding a Chord Segment from Produced Intersecting Chords

Chords $AB$ and $CD$ of a circle intersect each other at an external point $P$ when produced. If $AB = 6\text{ cm}$, $PB = 2\text{ cm}$, and $PD = 2.5\text{ cm}$, find $CD$.

**Idea / Strategy:** Remember that Power of a Point uses the distances from $P$ to both intersection points ($PA$ and $PB$, not $AB$ and $PB$). Find $PA = AB + PB$ first, solve for $PC$, and subtract $PD$.

**Solution:**
1. Since $B$ lies between $P$ and $A$:

$$PA = AB + PB = 6 + 2 = 8\text{ cm}$$

2. By the Power of a Point theorem at $P$:

$$(PA)(PB) = (PC)(PD)$$

3. Substitute $PA = 8$, $PB = 2$, and $PD = 2.5$:

$$8 \times 2 = PC \times 2.5 \implies PC = \frac{16}{2.5} = \frac{16 \times 2}{5} = \frac{32}{5} = 6.4\text{ cm}$$

4. Since $D$ lies between $P$ and $C$:

$$CD = PC - PD = 6.4 - 2.5 = 3.9\text{ cm}$$

---

## Quick Formula Summary

| Concept | Formula / Relation | Condition / Domain |
| :--- | :--- | :--- |
| Perpendicular bisector of chord | $AD = DB \iff OD \perp AB$ | $O$ is centre, $AB$ is a non-diameter chord |
| Equal chords & distance | $AB = CD \iff OP = OQ$ | $OP \perp AB$, $OQ \perp CD$ |
| Chord length comparison | $OP > OQ \iff CD < AB$ | $OP \perp CD$, $OQ \perp AB$ |
| Point-to-circle distances | $d_{\max} = PO + r$, $d_{\min} = \|PO - r\|$ | Any point $P$, centre $O$, radius $r$ |
| Central vs. inscribed angle | $\angle AOB = 2\angle APB$ | Both subtended by the same arc $AB$ |
| Angles in same segment | $\angle APB = \angle AQB$ | $P, Q$ on same side of $AB \iff A, P, Q, B$ concyclic |
| Cyclic quadrilateral | $\angle P + \angle R = 180^\circ$ | Opposite angles supplementary $\iff$ concyclic |
| Angle in a semi-circle | $\angle APB = 90^\circ$ | $AB$ is a diameter, $P \ne A, B$ |
| Radius-tangent angle | $OP \perp l$ | $l$ is tangent at $P$ |
| External tangents | $PM = PN$ | $P$ is external, $M, N$ are points of contact |
| Touching circles | $O_1O_2 = r_1 + r_2$ or $\|r_1 - r_2\|$ | External ($+$) or internal ($-$) contact |
| Direct common tangent (touching) | $PQ = \sqrt{d^2 - (r_1 - r_2)^2}$ | $d = O_1O_2$ |
| Alternate Segment Theorem | $\angle MTB = \angle TPM$, $\angle MTA = \angle MQT$ | $AB$ tangent at $T$, chord $TM$ |
| Power of a Point | $PT^2 = (PA)(PB) = (PC)(PD)$ | Tangent $PT$ only when $P$ is outside |

---

## Common Mistakes and JEE Traps

1. **Using chord length instead of full secant length in Power of a Point:**
   - **Wrong:** Writing $(AB)(PB) = (CD)(PD)$ when $P$ is outside the circle.
   - **Right:** Always measure both distances from $P$: $(PA)(PB) = (PC)(PD)$, where $PA = PB + AB$.

2. **Forgetting the absolute value in minimum distance from a point:**
   - **Wrong:** Writing $d_{\min} = PO - r$ for all points $P$.
   - **Right:** Use $|PO - r|$. If $P$ is inside the circle ($PO < r$), $PO - r$ is negative; the actual distance is $r - PO$.

3. **Misidentifying the alternate segment angle:**
   - **Wrong:** Setting the angle between the tangent and chord $TM$ equal to an inscribed angle on the *same* side of $TM$.
   - **Right:** The tangent-chord angle equals the inscribed angle in the *opposite* (alternate) segment the one that does not lie inside the acute/obtuse region bounded by the tangent ray and chord.

4. **Assuming four points are concyclic without checking the side condition:**
   - **Wrong:** Concluding $A, P, Q, B$ are concyclic whenever $\angle APB = \angle AQB$, even if $P$ and $Q$ are on opposite sides of line $AB$.
   - **Right:** $P$ and $Q$ must lie on the **same side** of $AB$ for $\angle APB = \angle AQB$ to imply concyclicity (if they are on opposite sides, they must be supplementary).

---

## Quick Check (Try It Yourself)

1. A point $P$ is at a distance of $3\text{ cm}$ from the centre $O$ of a circle of radius $8\text{ cm}$. What are the smallest and greatest distances from $P$ to the circumference of the circle?

<details>
<summary>Show Answer & Explanation</summary>

Here $PO = 3\text{ cm}$ and $r = 8\text{ cm}$ (so $P$ lies inside the circle).

$$d_{\min} = |PO - r| = |3 - 8| = 5\text{ cm}$$

$$d_{\max} = PO + r = 3 + 8 = 11\text{ cm}$$

</details>

2. From an external point $P$, a tangent $PT$ of length $6\text{ cm}$ and a secant $PAB$ are drawn to a circle. If $PA = 4\text{ cm}$, find the length of the chord $AB$.

<details>
<summary>Show Answer & Explanation</summary>

By the Power of a Point theorem, $PT^2 = (PA)(PB)$.

$$6^2 = 4(PB) \implies 36 = 4(PB) \implies PB = 9\text{ cm}$$

Since $A$ lies between $P$ and $B$, the chord length is:

$$AB = PB - PA = 9 - 4 = 5\text{ cm}$$

</details>

3. Two circles of radii $9\text{ cm}$ and $4\text{ cm}$ touch each other externally. Find the length of their direct common tangent.

<details>
<summary>Show Answer & Explanation</summary>

Since the circles touch externally, the distance between their centres is:

$$d = r_1 + r_2 = 9 + 4 = 13\text{ cm}$$

The length of the direct common tangent is:

$$PQ = \sqrt{d^2 - (r_1 - r_2)^2} = \sqrt{13^2 - (9 - 4)^2} = \sqrt{169 - 25} = \sqrt{144} = 12\text{ cm}$$

</details>

