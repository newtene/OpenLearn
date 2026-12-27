# Circumradius and Inradius

## Introduction

Every triangle has two special circles associated with it: the **circumcircle**, which passes through all three vertices from the outside, and the **incircle**, which touches all three sides from the inside. Their radii denoted by $R$ (circumradius) and $r$ (inradius) connect the side lengths, angles, and area of a triangle into a compact set of identities.

In JEE Main and Advanced, problems on **Properties of Triangles** frequently ask you to compute ratios like $\frac{R}{r}$, simplify symmetric trigonometric expressions such as $\cos A + \cos B + \cos C$, or test whether a given triangle can exist. Mastering $R$ and $r$ lets you switch effortlessly between side-based expressions ($a, b, c, s, \Delta$) and angle-based expressions ($A, B, C$).

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- The **Sine Formula**: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$
- **Area of a triangle**: $\Delta = \frac{1}{2}bc\sin A = \sqrt{s(s-a)(s-b)(s-c)}$, where $s = \frac{a+b+c}{2}$ is the semi-perimeter
- **Half-Angle Formulae**: $\tan\frac{A}{2} = \frac{\Delta}{s(s-a)}$, $\sin\frac{A}{2} = \sqrt{\frac{(s-b)(s-c)}{bc}}$, $\cos\frac{A}{2} = \sqrt{\frac{s(s-a)}{bc}}$

---

## Radius of the Circumcircle (R)

**Intuition:** Imagine trying to place a circular fence that passes exactly through three towns $A$, $B$, and $C$. Any point equidistant from $B$ and $C$ must lie on the perpendicular bisector of segment $BC$. Similarly, any point equidistant from $A$ and $B$ lies on the perpendicular bisector of $AB$. Where these perpendicular bisectors meet is the **circumcentre** $O$, and its equal distance to each vertex ($OA = OB = OC$) is the **circumradius** $R$.

![Triangle with its circumcircle, circumcentre, and perpendicular bisectors of the sides](assets/circumcenter-triangle.webp)
*Figure: The circumcentre is the intersection of the perpendicular bisectors of the sides, and the circumcircle passes through all three vertices.*

### Formulas for Circumradius

In any $\triangle ABC$ with sides $a, b, c$ opposite to angles $A, B, C$ and area $\Delta$:

$$
R = \frac{a}{2\sin A} = \frac{b}{2\sin B} = \frac{c}{2\sin C} = \frac{abc}{4\Delta}
$$

### Step-by-Step Derivation

1. **Connecting $R$ to the Sine Formula:**
   Let $O$ be the circumcentre of $\triangle ABC$ and $D$ be the midpoint of side $BC$, so $OD \perp BC$ and $BD = DC = \frac{a}{2}$.
   The angle subtended by chord $BC$ at the centre $O$ is twice the angle subtended at the circumference: $\angle BOC = 2A$.
   Since $OD$ bisects $\angle BOC$ in the isosceles $\triangle OBC$ ($OB = OC = R$), we have $\angle BOD = A$.
   In right-angled $\triangle OBD$:

   

$$
\sin A = \frac{BD}{OB} = \frac{a/2}{R} \implies R = \frac{a}{2\sin A}
$$

   By symmetry, $R = \frac{b}{2\sin B}$ and $R = \frac{c}{2\sin C}$.

2. **Connecting $R$ to the Area $\Delta$:**
   We know that the area of $\triangle ABC$ is:

   

$$
\Delta = \frac{1}{2}bc\sin A \implies \sin A = \frac{2\Delta}{bc}
$$

   Substituting $\sin A = \frac{2\Delta}{bc}$ into $R = \frac{a}{2\sin A}$:

   

$$
R = \frac{a}{2 \left(\frac{2\Delta}{bc}\right)} = \frac{abc}{4\Delta}
$$

### Example 1: Finding Side Ratios from Angles Using the Sine Rule (Easy)

Angles of a triangle are in the ratio $4 : 1 : 1$. Find the ratio between its greatest side and perimeter.

**Idea / Strategy:** First find the actual angles using the angle-sum property $A + B + C = 180^\circ$. Since $a = 2R\sin A$, $b = 2R\sin B$, and $c = 2R\sin C$, the side lengths are directly proportional to the sines of their opposite angles.

**Step 1: Determine the angles of the triangle.**
Let the angles be $4x$, $x$, and $x$. Since the sum of angles in a triangle is $180^\circ$:

$$
4x + x + x = 180^\circ \implies 6x = 180^\circ \implies x = 30^\circ
$$

Thus, the angles are $A = 120^\circ$, $B = 30^\circ$, and $C = 30^\circ$.

**Step 2: Apply the Sine Formula.**
Because $A = 120^\circ$ is the largest angle, the side $a$ opposite to $A$ is the greatest side. From the sine formula $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$:

$$
\frac{a}{\sin 120^\circ} = \frac{b}{\sin 30^\circ} = \frac{c}{\sin 30^\circ}
$$

Substitute $\sin 120^\circ = \frac{\sqrt{3}}{2}$ and $\sin 30^\circ = \frac{1}{2}$:

$$
\frac{a}{\sqrt{3}/2} = \frac{b}{1/2} = \frac{c}{1/2} \implies \frac{a}{\sqrt{3}} = \frac{b}{1} = \frac{c}{1} = k \text{ (say, where } k > 0\text{)}
$$

**Step 3: Compute the required ratio.**
We have $a = \sqrt{3}k$, $b = k$, and $c = k$. The perimeter is:

$$
a + b + c = \sqrt{3}k + k + k = (2 + \sqrt{3})k
$$

Therefore, the ratio of the greatest side to the perimeter is:

$$
\frac{a}{a + b + c} = \frac{\sqrt{3}k}{(2 + \sqrt{3})k} = \frac{\sqrt{3}}{2 + \sqrt{3}}
$$

*(Domain check: $k > 0$ since side lengths are strictly positive, so cancelling $k$ is valid.)*

### Example 2: Checking Triangle Existence via the Sine-Circumradius Relation (Medium)

In $\triangle ABC$, if $b = 3$, $c = 4$, and $\angle B = \frac{\pi}{3}$, find the number of such triangles.

**Idea / Strategy:** Use the Sine Formula $\frac{\sin B}{b} = \frac{\sin C}{c}$ (each equal to $\frac{1}{2R}$) to solve for $\sin C$, and check whether $\sin C$ lies in the valid range $(0, 1]$ for an angle of a triangle.

**Step 1: Apply the Sine Formula.**

$$
\frac{\sin B}{b} = \frac{\sin C}{c}
$$

Substitute $b = 3$, $c = 4$, and $B = \frac{\pi}{3}$:

$$
\frac{\sin(\pi/3)}{3} = \frac{\sin C}{4}
$$

**Step 2: Solve for $\sin C$ and check the domain.**
Since $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$:

$$
\frac{\sqrt{3}/2}{3} = \frac{\sin C}{4} \implies \frac{\sqrt{3}}{6} = \frac{\sin C}{4} \implies \sin C = \frac{4\sqrt{3}}{6} = \frac{2}{\sqrt{3}}
$$

Since $\sqrt{3} \approx 1.732 < 2$, we have:

$$
\sin C = \frac{2}{\sqrt{3}} > 1
$$

For any real angle $C$ in a triangle ($0 < C < \pi$), we must have $0 < \sin C \le 1$. Because $\sin C > 1$ is impossible, no such angle $C$ exists.

Hence, the number of such triangles is **$0$**.

### Example 3: Upper Bound on Area in Terms of Semi-perimeter (JEE Level)

If $\Delta$ is the area and $2s$ is the sum of the sides of a triangle, show that $\Delta \le \frac{s^2}{3\sqrt{3}}$.

**Idea / Strategy:** Express $\Delta^2$ using Heron's formula $\Delta^2 = s(s-a)(s-b)(s-c)$. Since $s-a$, $s-b$, and $s-c$ are all strictly positive in a valid triangle (by the triangle inequality) and their sum is fixed in terms of $s$, apply the $\text{AM} \ge \text{GM}$ inequality to $(s-a), (s-b), (s-c)$.

**Step 1: Verify positivity of terms.**
In any valid triangle, $b + c > a \implies a + b + c > 2a \implies 2s > 2a \implies s - a > 0$. Similarly, $s - b > 0$ and $s - c > 0$.

**Step 2: Apply $\text{AM} \ge \text{GM}$ to $(s-a)$, $(s-b)$, and $(s-c)$.**

$$
\frac{(s-a) + (s-b) + (s-c)}{3} \ge \left[(s-a)(s-b)(s-c)\right]^{1/3}
$$

**Step 3: Simplify the left-hand side and substitute $\Delta^2$.**
On the left-hand side:

$$
\frac{3s - (a + b + c)}{3} = \frac{3s - 2s}{3} = \frac{s}{3}
$$

On the right-hand side, from Heron's formula $\Delta^2 = s(s-a)(s-b)(s-c)$, we have $(s-a)(s-b)(s-c) = \frac{\Delta^2}{s}$. Thus:

$$
\frac{s}{3} \ge \left(\frac{\Delta^2}{s}\right)^{1/3}
$$

**Step 4: Cube both sides and solve for $\Delta$.**
Since both sides are positive:

$$
\frac{s^3}{27} \ge \frac{\Delta^2}{s} \implies \Delta^2 \le \frac{s^4}{27}
$$

Taking the positive square root (as $\Delta > 0$ and $s > 0$):

$$
\Delta \le \frac{s^2}{3\sqrt{3}}
$$

*(Equality holds when $s-a = s-b = s-c$, i.e., $a = b = c$, an equilateral triangle.)*

---

## Radius of the Incircle (r)

**Intuition:** Now imagine placing the largest possible circular garden *inside* $\triangle ABC$ so that it just touches all three sides. The centre of this circle must be equidistant from all three sides. The set of points equidistant from two intersecting sides (say $AB$ and $AC$) is the internal bisector of $\angle A$. Therefore, the point where the three internal angle bisectors meet is the **incentre** $I$, and its perpendicular distance to any side is the **inradius** $r$.

![Incircle and incentre of a triangle](assets/triangle-inscribed-circle.webp)
*Figure: The inscribed circle (incircle) of a triangle is tangent to all three sides, with its centre at the intersection of the internal angle bisectors.*

### Formulas for Inradius

In any $\triangle ABC$ with semi-perimeter $s = \frac{a+b+c}{2}$, area $\Delta$, and circumradius $R$:

$$
r = \frac{\Delta}{s}
$$

$$
r = (s-a)\tan\frac{A}{2} = (s-b)\tan\frac{B}{2} = (s-c)\tan\frac{C}{2}
$$

$$
r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}
$$

$$
r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}} = \frac{b\sin\frac{C}{2}\sin\frac{A}{2}}{\cos\frac{B}{2}} = \frac{c\sin\frac{A}{2}\sin\frac{B}{2}}{\cos\frac{C}{2}}
$$

### Step-by-Step Derivations

1. **Deriving $r = \frac{\Delta}{s}$:**
   Join the incentre $I$ to the three vertices $A, B, C$. This splits $\triangle ABC$ into three smaller triangles: $\triangle IBC$, $\triangle ICA$, and $\triangle IAB$.
   Each smaller triangle has height $r$ (the perpendicular distance from $I$ to each side). Summing their areas gives:

   

$$
\Delta = \text{Area}(\triangle IBC) + \text{Area}(\triangle ICA) + \text{Area}(\triangle IAB)
$$

   

$$
\Delta = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr = \left(\frac{a+b+c}{2}\right)r = sr
$$

   Dividing by $s$ (since $s > 0$):

   

$$
r = \frac{\Delta}{s}
$$

2. **Deriving $r = (s-a)\tan\frac{A}{2}$:**
   From the Half-Angle Formulae, we know:

   

$$
\tan\frac{A}{2} = \frac{\Delta}{s(s-a)}
$$

   Multiplying both sides by $(s-a)$ (noting $s - a > 0$):

   

$$
(s-a)\tan\frac{A}{2} = \frac{\Delta}{s} = r
$$

   By symmetry, $r = (s-b)\tan\frac{B}{2}$ and $r = (s-c)\tan\frac{C}{2}$.

3. **Deriving $r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}}$:**
   Drop the perpendicular $ID$ from incentre $I$ to side $BC$, so $ID = r$. Because $BI$ and $CI$ bisect angles $B$ and $C$, we have $\angle IBD = \frac{B}{2}$ and $\angle ICD = \frac{C}{2}$.
   In right-angled triangles $\triangle IBD$ and $\triangle ICD$:

   

$$
BD = r\cot\frac{B}{2}, \qquad DC = r\cot\frac{C}{2}
$$

   Adding these gives side $a = BC$:

   

$$
a = r\left(\cot\frac{B}{2} + \cot\frac{C}{2}\right) = r\left(\frac{\cos\frac{B}{2}}{\sin\frac{B}{2}} + \frac{\cos\frac{C}{2}}{\sin\frac{C}{2}}\right) = r\frac{\sin\left(\frac{B+C}{2}\right)}{\sin\frac{B}{2}\sin\frac{C}{2}}
$$

   Since $A + B + C = \pi$, we have $\frac{B+C}{2} = \frac{\pi}{2} - \frac{A}{2}$, so $\sin\left(\frac{B+C}{2}\right) = \cos\frac{A}{2}$. Thus:

   

$$
a = \frac{r\cos\frac{A}{2}}{\sin\frac{B}{2}\sin\frac{C}{2}} \implies r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}}
$$

   By cyclic symmetry, $r = \frac{b\sin\frac{C}{2}\sin\frac{A}{2}}{\cos\frac{B}{2}} = \frac{c\sin\frac{A}{2}\sin\frac{B}{2}}{\cos\frac{C}{2}}$.

4. **Deriving $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$:**
   From the Sine Formula, $a = 2R\sin A = 2R\left(2\sin\frac{A}{2}\cos\frac{A}{2}\right) = 4R\sin\frac{A}{2}\cos\frac{A}{2}$.
   Substituting this into $r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}}$ (where $\cos\frac{A}{2} \ne 0$ since $0 < \frac{A}{2} < \frac{\pi}{2}$):

   

$$
r = \frac{4R\sin\frac{A}{2}\cos\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}} = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}
$$

### Example 4: Finding the Ratio $R/r$ Given Side Ratios (Easy / Medium)

In a $\triangle ABC$, if $a : b : c = 4 : 5 : 6$, find the ratio $\frac{R}{r}$ between its circumradius and inradius.

**Idea / Strategy:** Express $\frac{R}{r}$ purely in terms of $a, b, c,$ and $s$ using $R = \frac{abc}{4\Delta}$ and $r = \frac{\Delta}{s}$, then substitute $a = 4k, b = 5k, c = 6k$. Notice that $k$ cancels completely because $\frac{R}{r}$ is dimensionless.

**Step 1: Express $\frac{R}{r}$ in terms of $a, b, c,$ and $s$.**

$$
\frac{R}{r} = \frac{abc / (4\Delta)}{\Delta / s} = \frac{(abc)s}{4\Delta^2}
$$

Using Heron's formula $\Delta^2 = s(s-a)(s-b)(s-c)$:

$$
\frac{R}{r} = \frac{(abc)s}{4s(s-a)(s-b)(s-c)} = \frac{abc}{4(s-a)(s-b)(s-c)}
$$

**Step 2: Set up the side lengths and semi-perimeter.**
Given $a : b : c = 4 : 5 : 6$, let:

$$
\frac{a}{4} = \frac{b}{5} = \frac{c}{6} = k \quad (k > 0)
$$

So $a = 4k$, $b = 5k$, and $c = 6k$. *(Triangle inequality check: $4k + 5k = 9k > 6k$, so a valid triangle exists.)*
Now compute $s$ and the differences:

$$
s = \frac{a + b + c}{2} = \frac{4k + 5k + 6k}{2} = \frac{15k}{2}
$$

$$
s - a = \frac{15k}{2} - 4k = \frac{7k}{2}, \qquad s - b = \frac{15k}{2} - 5k = \frac{5k}{2}, \qquad s - c = \frac{15k}{2} - 6k = \frac{3k}{2}
$$

**Step 3: Substitute into the $\frac{R}{r}$ formula.**

$$
\frac{R}{r} = \frac{(4k)(5k)(6k)}{4 \left(\frac{7k}{2}\right) \left(\frac{5k}{2}\right) \left(\frac{3k}{2}\right)} = \frac{120k^3}{4 \cdot \frac{105k^3}{8}} = \frac{120}{\frac{105}{2}} = \frac{240}{105} = \frac{16}{7}
$$

Thus, $\frac{R}{r} = \frac{16}{7}$.

### Example 5: Proving $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$ (JEE Level)

If $A, B, C$ are the angles of a triangle, prove that:

$$
\cos A + \cos B + \cos C = 1 + \frac{r}{R}
$$

**Idea / Strategy:** Apply the sum-to-product formula on $\cos A + \cos B$ and the half-angle formula on $\cos C$ to factor out $\sin\frac{C}{2}$, then use $A + B + C = 180^\circ$ to convert the remaining terms into $4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2} = \frac{r}{R}$.

**Step 1: Group $\cos A + \cos B$ and rewrite $\cos C$.**

$$
\cos A + \cos B + \cos C = 2\cos\left(\frac{A+B}{2}\right)\cos\left(\frac{A-B}{2}\right) + \left(1 - 2\sin^2\frac{C}{2}\right)
$$

**Step 2: Use $A + B + C = 180^\circ$ to simplify $\cos\left(\frac{A+B}{2}\right)$.**
Since $\frac{A+B}{2} = 90^\circ - \frac{C}{2}$, we have $\cos\left(\frac{A+B}{2}\right) = \sin\frac{C}{2}$. Substituting this in:

$$
= 2\sin\frac{C}{2}\cos\left(\frac{A-B}{2}\right) + 1 - 2\sin^2\frac{C}{2}
$$

**Step 3: Factor out $2\sin\frac{C}{2}$ and convert $\sin\frac{C}{2}$ back.**

$$
= 1 + 2\sin\frac{C}{2}\left[\cos\left(\frac{A-B}{2}\right) - \sin\frac{C}{2}\right]
$$

Again using $\frac{C}{2} = 90^\circ - \left(\frac{A+B}{2}\right)$, we have $\sin\frac{C}{2} = \cos\left(\frac{A+B}{2}\right)$:

$$
= 1 + 2\sin\frac{C}{2}\left[\cos\left(\frac{A-B}{2}\right) - \cos\left(\frac{A+B}{2}\right)\right]
$$

**Step 4: Apply the difference-to-product identity $\cos(X-Y) - \cos(X+Y) = 2\sin X\sin Y$.**
With $X = \frac{A}{2}$ and $Y = \frac{B}{2}$:

$$
= 1 + 2\sin\frac{C}{2}\left(2\sin\frac{A}{2}\sin\frac{B}{2}\right) = 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}
$$

**Step 5: Substitute $\frac{r}{R} = 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$.**
Since $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$, we have $4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2} = \frac{r}{R}$. Therefore:

$$
\cos A + \cos B + \cos C = 1 + \frac{r}{R}
$$

Hence proved.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Circumcentre | Intersection of perpendicular bisectors of the three sides | Defined for any non-degenerate $\triangle ABC$ |
| Circumradius (Sine form) | $R = \frac{a}{2\sin A} = \frac{b}{2\sin B} = \frac{c}{2\sin C}$ | $0 < A, B, C < \pi$; $a, b, c > 0$ |
| Circumradius (Area form) | $R = \frac{abc}{4\Delta}$ | $\Delta > 0$ |
| Incentre | Intersection of internal angle bisectors of the three angles | Always lies strictly inside $\triangle ABC$ |
| Inradius (Area form) | $r = \frac{\Delta}{s}$ | $s = \frac{a+b+c}{2} > 0$, $\Delta > 0$ |
| Inradius (Half-angle tangent form) | $r = (s-a)\tan\frac{A}{2} = (s-b)\tan\frac{B}{2} = (s-c)\tan\frac{C}{2}$ | $s > a, b, c$; $0 < \frac{A}{2}, \frac{B}{2}, \frac{C}{2} < \frac{\pi}{2}$ |
| Inradius (Circumradius form) | $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$ | $0 < A, B, C < \pi$ |
| Inradius (Side & half-angle form) | $r = \frac{a\sin\frac{B}{2}\sin\frac{C}{2}}{\cos\frac{A}{2}} = \frac{b\sin\frac{C}{2}\sin\frac{A}{2}}{\cos\frac{B}{2}} = \frac{c\sin\frac{A}{2}\sin\frac{B}{2}}{\cos\frac{C}{2}}$ | $\cos\frac{A}{2}, \cos\frac{B}{2}, \cos\frac{C}{2} > 0$ |
| Ratio $\frac{R}{r}$ (Side form) | $\frac{R}{r} = \frac{abc}{4(s-a)(s-b)(s-c)}$ | Valid triangle ($s > a, b, c$) |
| Cosine Sum Identity | $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$ | $A + B + C = \pi$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the factor of $2$ in the Circumradius formula:**
   - **Wrong:** $R = \frac{a}{\sin A}$
   - **Right:** $2R = \frac{a}{\sin A}$, so $R = \frac{a}{2\sin A}$ (and similarly $R = \frac{abc}{4\Delta}$, not $\frac{abc}{2\Delta}$).

2. **Confusing $s$ (semi-perimeter) with $2s$ (perimeter) in $r = \frac{\Delta}{s}$:**
   - **Wrong:** Dividing $\Delta$ by the full perimeter $a+b+c$ when computing $r$.
   - **Right:** $s = \frac{a+b+c}{2}$ is half the perimeter, so $r = \frac{\Delta}{s} = \frac{2\Delta}{a+b+c}$.

3. **Mixing up the definitions of Circumcentre and Incentre:**
   - **Wrong:** Thinking the circumcentre is the intersection of angle bisectors or that the inradius is the distance from the incentre to a vertex.
   - **Right:** Circumcentre = intersection of **perpendicular bisectors of sides** ($R$ = distance to a **vertex**). Incentre = intersection of **internal angle bisectors** ($r$ = perpendicular distance to a **side**).

4. **Skipping the triangle-existence / range check ($\sin\theta \le 1$ or $a + b > c$):**
   - **Wrong:** Assuming a triangle always exists whenever three numbers or two sides and an angle are given.
   - **Right:** Always verify $\sin C \le 1$ when using the Sine Formula, and $a + b > c$ when given side ratios before computing $R$ or $r$.

---

## Quick Check (Try It Yourself)

1. In a right-angled triangle with sides $a = 3$, $b = 4$, and $c = 5$, find the circumradius $R$, the inradius $r$, and the ratio $\frac{R}{r}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $3^2 + 4^2 = 5^2$, the triangle is right-angled at $C$, so its area is:

$$\Delta = \frac{1}{2}(3)(4) = 6$$

The semi-perimeter is:

$$s = \frac{3 + 4 + 5}{2} = 6$$

Now compute $R$ and $r$:

$$R = \frac{abc}{4\Delta} = \frac{3 \times 4 \times 5}{4 \times 6} = \frac{60}{24} = \frac{5}{2}$$

$$r = \frac{\Delta}{s} = \frac{6}{6} = 1$$

Therefore, $\frac{R}{r} = \frac{5/2}{1} = \frac{5}{2}$.

</details>

2. In $\triangle ABC$, if $a = 13$, $s = 15$, and $\angle A = 90^\circ$, find the inradius $r$.

<details>
<summary>Show Answer & Explanation</summary>

Use the half-angle tangent formula for the inradius:

$$r = (s - a)\tan\frac{A}{2}$$

Substitute $s = 15$, $a = 13$, and $A = 90^\circ$:

$$r = (15 - 13)\tan 45^\circ = 2 \times 1 = 2$$

*(Check: $b + c = 2s - a = 17$ and $b^2 + c^2 = 13^2 = 169$, which gives $\{b, c\} = \{5, 12\}$, a valid $5$-$12$-$13$ right triangle.)*

</details>

3. Using $\cos A + \cos B + \cos C = 1 + \frac{r}{R}$, find the value of $\cos A + \cos B + \cos C$ for an equilateral triangle.

<details>
<summary>Show Answer & Explanation</summary>

In an equilateral triangle, $A = B = C = 60^\circ$, so $\frac{A}{2} = \frac{B}{2} = \frac{C}{2} = 30^\circ$.
Using $r = 4R\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$:

$$\frac{r}{R} = 4\sin 30^\circ \sin 30^\circ \sin 30^\circ = 4\left(\frac{1}{2}\right)^3 = \frac{4}{8} = \frac{1}{2}$$

Substituting into the identity:

$$\cos A + \cos B + \cos C = 1 + \frac{r}{R} = 1 + \frac{1}{2} = \frac{3}{2}$$

*(Direct check: $\cos 60^\circ + \cos 60^\circ + \cos 60^\circ = \frac{1}{2} + \frac{1}{2} + \frac{1}{2} = \frac{3}{2}$.)*

</details>

