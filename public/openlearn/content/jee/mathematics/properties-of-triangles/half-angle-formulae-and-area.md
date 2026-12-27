## Introduction

Suppose you know the lengths of all three sides of a triangular plot of land, say $a$, $b$, and $c$, and you want to find its angles or its area without measuring a single angle with a protractor. Or suppose you know two sides and the angle between them, and you need the length of an internal angle bisector or an altitude.

In the **Solution of Triangles**, the **Half Angle Formulae** and the **Area of a Triangle ($\Delta$)** are the bridge between side lengths and angles. While the Cosine Formula gives $\cos A$, $\cos B$, and $\cos C$ as sums and differences of squares, the Half Angle Formulae factor those expressions into clean **products** of $(s - a)$, $(s - b)$, $(s - c)$, and $s$. Because products are far easier to multiply, divide, and take square roots of, these formulae unlock Heron's area formula, altitude relationships, angle bisector lengths, and powerful inequalities.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Standard triangle notation: in $\triangle ABC$, angles $A, B, C$ are opposite sides $a, b, c$ respectively, with $A + B + C = 180^\circ$ (or $\pi$ radians).
- The **Sine Formula**: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- The **Cosine Formulae**: $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$ (and cyclic equivalents).
- Trigonometric half-angle identities: $1 - \cos A = 2\sin^2\frac{A}{2}$, $1 + \cos A = 2\cos^2\frac{A}{2}$, and $\sin A = 2\sin\frac{A}{2}\cos\frac{A}{2}$.

---

## Semi-Perimeter and Standard Triangle Notation

In any $\triangle ABC$ with side lengths $a, b, c$, we define the **semi-perimeter** $s$ as half of the perimeter:

![Triangle ABC with internal angles A, B, C and opposite sides a, b, c](content/jee/mathematics/trigonometric-ratios-identities/assets/triangle-angles-abc.webp)
*Figure: Standard triangle notation: angles A, B, and C lie opposite to sides a, b, and c respectively.*

$$
s = \frac{a + b + c}{2} \iff 2s = a + b + c
$$

Why is $s$ so useful? Whenever we subtract twice a side from the perimeter $2s$, we get clean expressions that appear repeatedly in triangle geometry:

$$
2(s - a) = 2s - 2a = b + c - a
$$

$$
2(s - b) = 2s - 2b = c + a - b
$$

$$
2(s - c) = 2s - 2c = a + b - c
$$

By the **triangle inequality**, the sum of any two sides of a non-degenerate triangle is strictly greater than the third side ($b + c > a$, $c + a > b$, $a + b > c$). Therefore, for every valid triangle:

$$
s > 0, \quad s - a > 0, \quad s - b > 0, \quad s - c > 0
$$

Notice also a handy identity that we will use later in optimization problems:

$$
(s - a) + (s - b) + (s - c) = 3s - (a + b + c) = 3s - 2s = s
$$

---

## Half Angle Formulae

### 1. Sine of Half Angles: $\sin\frac{A}{2}, \sin\frac{B}{2}, \sin\frac{C}{2}$

**Intuition:** Notice that $\sin\frac{A}{2}$ depends on the two *adjacent* sides $b$ and $c$, and the deviations $(s - b)$ and $(s - c)$ never on $(s - a)$ in the numerator!

**Formulae:**

$$
\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}, \qquad \sin\frac{B}{2} = \sqrt{\frac{(s - c)(s - a)}{ca}}, \qquad \sin\frac{C}{2} = \sqrt{\frac{(s - a)(s - b)}{ab}}
$$

**Step-by-Step Proof (for $\sin\frac{A}{2}$):**

Start with the half-angle identity $2\sin^2\frac{A}{2} = 1 - \cos A$ and substitute the Cosine Formula $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$:

$$
2\sin^2\frac{A}{2} = 1 - \frac{b^2 + c^2 - a^2}{2bc} = \frac{2bc - b^2 - c^2 + a^2}{2bc} = \frac{a^2 - (b - c)^2}{2bc}
$$

Factor the numerator using $x^2 - y^2 = (x - y)(x + y)$:

$$
2\sin^2\frac{A}{2} = \frac{(a - b + c)(a + b - c)}{2bc}
$$

Substitute $a - b + c = 2(s - b)$ and $a + b - c = 2(s - c)$:

$$
2\sin^2\frac{A}{2} = \frac{2(s - b) \cdot 2(s - c)}{2bc} = \frac{2(s - b)(s - c)}{bc}
$$

Divide both sides by $2$:

$$
\sin^2\frac{A}{2} = \frac{(s - b)(s - c)}{bc}
$$

**Domain Check:** In any triangle, $0 < A < \pi$, so $0 < \frac{A}{2} < \frac{\pi}{2}$. Since $\frac{A}{2}$ lies in the first quadrant, $\sin\frac{A}{2} > 0$. Taking the positive square root gives:

$$
\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}
$$

The formulae for $\sin\frac{B}{2}$ and $\sin\frac{C}{2}$ follow identically by cyclic permutation ($a \to b \to c \to a$ and $A \to B \to C \to A$).

---

### 2. Cosine of Half Angles: $\cos\frac{A}{2}, \cos\frac{B}{2}, \cos\frac{C}{2}$

**Intuition:** Unlike $\sin\frac{A}{2}$, the formula for $\cos\frac{A}{2}$ pairs the semi-perimeter $s$ with $(s - a)$ (matching angle $A$), divided by the product of the two adjacent sides $bc$.

**Formulae:**

$$
\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}, \qquad \cos\frac{B}{2} = \sqrt{\frac{s(s - b)}{ca}}, \qquad \cos\frac{C}{2} = \sqrt{\frac{s(s - c)}{ab}}
$$

**Step-by-Step Proof (for $\cos\frac{A}{2}$):**

Start with $2\cos^2\frac{A}{2} = 1 + \cos A$ and substitute $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$:

$$
2\cos^2\frac{A}{2} = 1 + \frac{b^2 + c^2 - a^2}{2bc} = \frac{(b^2 + 2bc + c^2) - a^2}{2bc} = \frac{(b + c)^2 - a^2}{2bc}
$$

Factor the difference of squares:

$$
2\cos^2\frac{A}{2} = \frac{(b + c + a)(b + c - a)}{2bc} = \frac{2s \cdot 2(s - a)}{2bc} = \frac{2s(s - a)}{bc}
$$

Divide by $2$ and take the positive square root (since $0 < \frac{A}{2} < \frac{\pi}{2} \implies \cos\frac{A}{2} > 0$):

$$
\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}
$$

---

### 3. Tangent of Half Angles: $\tan\frac{A}{2}, \tan\frac{B}{2}, \tan\frac{C}{2}$

**Intuition:** Dividing $\sin\frac{A}{2}$ by $\cos\frac{A}{2}$ cancels the $bc$ denominator completely! Moreover, multiplying top and bottom by $\sqrt{s(s - a)}$ introduces the triangle's area $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$ (which we will prove next), giving an even cleaner algebraic form without square roots.

**Formulae:**

$$
\tan\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}} = \frac{\Delta}{s(s - a)}
$$

$$
\tan\frac{B}{2} = \sqrt{\frac{(s - c)(s - a)}{s(s - b)}} = \frac{\Delta}{s(s - b)}
$$

$$
\tan\frac{C}{2} = \sqrt{\frac{(s - a)(s - b)}{s(s - c)}} = \frac{\Delta}{s(s - c)}
$$

**Step-by-Step Proof (for $\tan\frac{A}{2}$):**

$$
\tan\frac{A}{2} = \frac{\sin\frac{A}{2}}{\cos\frac{A}{2}} = \frac{\sqrt{\frac{(s - b)(s - c)}{bc}}}{\sqrt{\frac{s(s - a)}{bc}}} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}}
$$

Multiply numerator and denominator inside the square root by $s(s - a)$ (which is strictly positive):

$$
\tan\frac{A}{2} = \sqrt{\frac{s(s - a)(s - b)(s - c)}{s^2(s - a)^2}} = \frac{\sqrt{s(s - a)(s - b)(s - c)}}{s(s - a)} = \frac{\Delta}{s(s - a)}
$$

---

### Example 1: Computing Half-Angle Values from Side Ratios (Easy)

In a $\triangle ABC$, if the sides are in the ratio $a : b : c = 4 : 5 : 6$, find the values of $\sin\frac{A}{2}$, $\cos\frac{A}{2}$, and $\tan\frac{A}{2}$.

**Idea / Strategy:** When only side ratios are given, set $a = 4k$, $b = 5k$, $c = 6k$ (with $k > 0$). Compute $s$, $s - a$, $s - b$, and $s - c$ in terms of $k$; the factor $k$ will cancel out completely in the half-angle ratios.

**Solution:**

Let $a = 4k$, $b = 5k$, and $c = 6k$, where $k > 0$. Notice that $4k + 5k > 6k$, so a valid triangle exists.

First, compute the semi-perimeter $s$:

$$
s = \frac{a + b + c}{2} = \frac{4k + 5k + 6k}{2} = \frac{15k}{2}
$$

Next, compute the three differences:

$$
s - a = \frac{15k}{2} - 4k = \frac{7k}{2}, \qquad s - b = \frac{15k}{2} - 5k = \frac{5k}{2}, \qquad s - c = \frac{15k}{2} - 6k = \frac{3k}{2}
$$

Now substitute into the half-angle formulae for angle $A$:

1. For $\sin\frac{A}{2}$:

$$
\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}} = \sqrt{\frac{\left(\frac{5k}{2}\right)\left(\frac{3k}{2}\right)}{(5k)(6k)}} = \sqrt{\frac{15k^2 / 4}{30k^2}} = \sqrt{\frac{1}{8}} = \frac{1}{2\sqrt{2}}
$$

2. For $\cos\frac{A}{2}$:

$$
\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}} = \sqrt{\frac{\left(\frac{15k}{2}\right)\left(\frac{7k}{2}\right)}{(5k)(6k)}} = \sqrt{\frac{105k^2 / 4}{30k^2}} = \sqrt{\frac{7}{8}} = \frac{\sqrt{7}}{2\sqrt{2}}
$$

3. For $\tan\frac{A}{2}$:

$$
\tan\frac{A}{2} = \frac{\sin\frac{A}{2}}{\cos\frac{A}{2}} = \frac{1/(2\sqrt{2})}{\sqrt{7}/(2\sqrt{2})} = \frac{1}{\sqrt{7}}
$$

*(Quick check: $\sin^2\frac{A}{2} + \cos^2\frac{A}{2} = \frac{1}{8} + \frac{7}{8} = 1$, confirming consistency.)*

---

### Example 2: Half-Angle Cosines and Arithmetic Progression (Medium)

In a $\triangle ABC$, if $c\cos^2\frac{A}{2} + a\cos^2\frac{C}{2} = \frac{3b}{2}$, show that $a, b, c$ are in Arithmetic Progression (A.P.).

**Idea / Strategy:** Convert the squared half-angle cosines $\cos^2\frac{A}{2}$ and $\cos^2\frac{C}{2}$ into full-angle expressions using $2\cos^2\frac{\theta}{2} = 1 + \cos\theta$, and then apply the Projection Formula $c\cos A + a\cos C = b$.

**Solution:**

Given:

$$
c\cos^2\frac{A}{2} + a\cos^2\frac{C}{2} = \frac{3b}{2}
$$

Use $\cos^2\frac{A}{2} = \frac{1 + \cos A}{2}$ and $\cos^2\frac{C}{2} = \frac{1 + \cos C}{2}$:

$$
\frac{c}{2}(1 + \cos A) + \frac{a}{2}(1 + \cos C) = \frac{3b}{2}
$$

Multiply both sides by $2$:

$$
c(1 + \cos A) + a(1 + \cos C) = 3b
$$

Expand and group the cosine terms:

$$
a + c + (c\cos A + a\cos C) = 3b
$$

By the **Projection Formula**, $c\cos A + a\cos C = b$. Substituting this in:

$$
a + c + b = 3b
$$

Subtract $b$ from both sides:

$$
a + c = 2b
$$

Since $2b = a + c$, the sides $a, b, c$ are in **Arithmetic Progression (A.P.)**.

*(Alternative check using half-angle formulae directly: $\frac{cs(s-a)}{bc} + \frac{as(s-c)}{ab} = \frac{3b}{2} \implies \frac{s(s-a) + s(s-c)}{b} = \frac{3b}{2} \implies s(2s - a - c) = \frac{3b^2}{2} \implies sb = \frac{3b^2}{2}$. Since $b > 0$, $s = \frac{3b}{2} \implies \frac{a+b+c}{2} = \frac{3b}{2} \implies a + c = 2b$. Both methods agree!)*

---

### Example 3: Product of Half-Angle Tangents (JEE Level)

In a $\triangle ABC$, prove that $\tan\frac{A}{2}\tan\frac{B}{2} = \frac{s - c}{s}$, and hence find $\frac{a + b}{c}$ when $\tan\frac{A}{2} = \frac{1}{2}$ and $\tan\frac{B}{2} = \frac{1}{3}$.

**Idea / Strategy:** Use the area form $\tan\frac{A}{2} = \frac{\Delta}{s(s - a)}$ and $\tan\frac{B}{2} = \frac{\Delta}{s(s - b)}$, then substitute $\Delta^2 = s(s - a)(s - b)(s - c)$ so that $(s - a)(s - b)$ cancels out cleanly.

**Solution:**

From the half-angle tangent formulae:

$$
\tan\frac{A}{2}\tan\frac{B}{2} = \frac{\Delta}{s(s - a)} \cdot \frac{\Delta}{s(s - b)} = \frac{\Delta^2}{s^2(s - a)(s - b)}
$$

Since $\Delta^2 = s(s - a)(s - b)(s - c)$ and $s > 0, s - a > 0, s - b > 0$:

$$
\tan\frac{A}{2}\tan\frac{B}{2} = \frac{s(s - a)(s - b)(s - c)}{s^2(s - a)(s - b)} = \frac{s - c}{s}
$$

Now substitute $\tan\frac{A}{2} = \frac{1}{2}$ and $\tan\frac{B}{2} = \frac{1}{3}$:

$$
\frac{1}{2} \cdot \frac{1}{3} = \frac{s - c}{s} \implies \frac{1}{6} = 1 - \frac{c}{s}
$$

Solving for $\frac{c}{s}$:

$$
\frac{c}{s} = 1 - \frac{1}{6} = \frac{5}{6}
$$

Replace $s = \frac{a + b + c}{2}$:

$$
\frac{2c}{a + b + c} = \frac{5}{6}
$$

Cross-multiply:

$$
12c = 5a + 5b + 5c \implies 7c = 5(a + b)
$$

Therefore:

$$
\frac{a + b}{c} = \frac{7}{5}
$$

*(Domain check: $\frac{a + b}{c} = \frac{7}{5} > 1$, so the triangle inequality $a + b > c$ is satisfied.)*

---

## Area of a Triangle ($\Delta$) and Altitudes

**Intuition:** Every formula for the area $\Delta$ of $\triangle ABC$ measures "half of base times height." Depending on what information is given two sides and an included angle, one side and its altitude, or all three sides we have three equivalent forms.

![Scalene triangle showing the three altitudes perpendicular to each side](assets/triangle-three-altitudes.webp)
*Figure: Each vertex of a triangle has a perpendicular altitude to the opposite side, giving three equivalent base-height area expressions.*

**Formulae:**

$$
\Delta = \sqrt{s(s - a)(s - b)(s - c)} = \frac{1}{2}bc\sin A = \frac{1}{2}ca\sin B = \frac{1}{2}ab\sin C = \frac{1}{2}ap_1 = \frac{1}{2}bp_2 = \frac{1}{2}cp_3
$$

where $p_1, p_2, p_3$ are the **altitudes** (perpendicular heights) from vertices $A, B, C$ to the opposite sides $a, b, c$ respectively.

**Step-by-Step Proof:**

1. **Altitude form ($\Delta = \frac{1}{2}ap_1$):** Taking side $BC = a$ as the base and the perpendicular from $A$ to $BC$ as $p_1$, the area of the triangle is $\Delta = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2}ap_1$. Similarly, $\Delta = \frac{1}{2}bp_2 = \frac{1}{2}cp_3$.

2. **Two-sides-and-included-angle form ($\Delta = \frac{1}{2}bc\sin A$):** In right triangle $ABD$ (where $AD = p_1$ is the altitude from $A$ to $BC$, or its extension), $p_1 = c\sin B$ (and in $\triangle ACD$, $p_1 = b\sin C$). More directly, taking base $b$ and height $c\sin A$ from $B$ onto $AC$ gives $\Delta = \frac{1}{2}bc\sin A$. By symmetry, $\Delta = \frac{1}{2}ca\sin B = \frac{1}{2}ab\sin C$.

3. **Heron's Formula ($\Delta = \sqrt{s(s - a)(s - b)(s - c)}$):** Start from $\Delta = \frac{1}{2}bc\sin A$ and write $\sin A = 2\sin\frac{A}{2}\cos\frac{A}{2}$:

$$
\Delta = \frac{1}{2}bc \left(2\sin\frac{A}{2}\cos\frac{A}{2}\right) = bc \cdot \sqrt{\frac{(s - b)(s - c)}{bc}} \cdot \sqrt{\frac{s(s - a)}{bc}}
$$

Since $b > 0$ and $c > 0$, $\sqrt{bc} \cdot \sqrt{bc} = bc$, which cancels with $bc$ in front:

$$
\Delta = \sqrt{s(s - a)(s - b)(s - c)}
$$

---

### Example 4: Finding Area and All Three Altitudes from Side Lengths (Easy)

Find the area $\Delta$ and the three altitudes $p_1, p_2, p_3$ of a triangle with sides $a = 13$, $b = 14$, and $c = 15$.

**Idea / Strategy:** Compute $s$ first, apply Heron's formula to find $\Delta$, and then use $p_1 = \frac{2\Delta}{a}$, $p_2 = \frac{2\Delta}{b}$, and $p_3 = \frac{2\Delta}{c}$.

**Solution:**

Check the triangle inequality: $13 + 14 = 27 > 15$, so the triangle is valid.

Compute the semi-perimeter $s$:

$$
s = \frac{13 + 14 + 15}{2} = \frac{42}{2} = 21
$$

Compute $s - a$, $s - b$, and $s - c$:

$$
s - a = 21 - 13 = 8, \qquad s - b = 21 - 14 = 7, \qquad s - c = 21 - 15 = 6
$$

Apply Heron's formula:

$$
\Delta = \sqrt{21 \times 8 \times 7 \times 6} = \sqrt{(3 \times 7) \times (2^3) \times 7 \times (2 \times 3)} = \sqrt{2^4 \times 3^2 \times 7^2} = 2^2 \times 3 \times 7 = 84
$$

Now compute the three altitudes using $\Delta = \frac{1}{2}ap_1 = \frac{1}{2}bp_2 = \frac{1}{2}cp_3$:

$$
p_1 = \frac{2\Delta}{a} = \frac{2 \times 84}{13} = \frac{168}{13}
$$

$$
p_2 = \frac{2\Delta}{b} = \frac{2 \times 84}{14} = 12
$$

$$
p_3 = \frac{2\Delta}{c} = \frac{2 \times 84}{15} = \frac{168}{15} = \frac{56}{5}
$$

---

### Example 5: Length of an Angle Bisector in Terms of Sides and Half-Angle (Medium)

If in a $\triangle ABC$, $CD$ is the angle bisector of $\angle ACB$, prove that:

![Triangle ABC showing an internal angle bisector dividing the triangle into two smaller triangles](assets/angle-bisector-ad.webp)
*Figure: An internal angle bisector splits triangle ABC into two sub-triangles whose areas sum to the total area.*

$$
CD = \frac{2ab\cos\frac{C}{2}}{a + b} \quad \text{and} \quad CD = \frac{b\sin\angle DAC}{\sin\left(B + \frac{C}{2}\right)}
$$

**Idea / Strategy:** For the first expression, split the total area $\Delta CAB$ into two smaller triangles $\Delta CAD$ and $\Delta CDB$ sharing the side $CD$, and express each area using $\frac{1}{2}(\text{side}_1)(\text{side}_2)\sin(\text{included angle})$. For the second expression, apply the Sine Rule in $\triangle CAD$.

**Solution:**

**Part 1:** Since $CD$ bisects $\angle ACB = C$, we have $\angle ACD = \angle BCD = \frac{C}{2}$.

The area of $\triangle CAB$ equals the sum of the areas of $\triangle CAD$ and $\triangle CDB$:

$$
\Delta CAB = \Delta CAD + \Delta CDB
$$

Using the area formula $\Delta = \frac{1}{2}(\text{product of two sides})\sin(\text{included angle})$:

$$
\frac{1}{2}ab\sin C = \frac{1}{2}b \cdot CD \cdot \sin\frac{C}{2} + \frac{1}{2}a \cdot CD \cdot \sin\frac{C}{2}
$$

Multiply both sides by $2$ and factor out $CD\sin\frac{C}{2}$ on the right-hand side:

$$
ab\sin C = CD(a + b)\sin\frac{C}{2}
$$

Rewrite $\sin C = 2\sin\frac{C}{2}\cos\frac{C}{2}$:

$$
CD(a + b)\sin\frac{C}{2} = ab\left(2\sin\frac{C}{2}\cos\frac{C}{2}\right)
$$

Since $0 < C < \pi$, we have $0 < \frac{C}{2} < \frac{\pi}{2}$, so $\sin\frac{C}{2} \neq 0$. Dividing both sides by $(a + b)\sin\frac{C}{2}$ (note $a + b > 0$):

$$
CD = \frac{2ab\cos\frac{C}{2}}{a + b}
$$

**Part 2:** Now apply the Sine Rule in $\triangle CAD$:

$$
\frac{CD}{\sin\angle DAC} = \frac{b}{\sin\angle CDA}
$$

In $\triangle CDB$, $\angle CDA$ is the exterior angle at $D$, so it equals the sum of the two opposite interior angles $\angle CBD = B$ and $\angle BCD = \frac{C}{2}$:

$$
\angle CDA = B + \frac{C}{2}
$$

*(Alternatively, in $\triangle CAD$, $\angle CDA = 180^\circ - A - \frac{C}{2} = (A + B + C) - A - \frac{C}{2} = B + \frac{C}{2}$.)*

Substituting $\angle CDA = B + \frac{C}{2}$ into the Sine Rule gives:

$$
CD = \frac{b\sin\angle DAC}{\sin\left(B + \frac{C}{2}\right)}
$$

---

### Example 6: Maximum Area for a Fixed Perimeter (JEE Level)

If $\Delta$ is the area and $2s$ is the sum of the sides of a triangle, prove that:

$$
\Delta \le \frac{s^2}{3\sqrt{3}}
$$

**Idea / Strategy:** Because $s - a$, $s - b$, and $s - c$ are all strictly positive numbers whose sum is $s$, applying the $\text{AM} \ge \text{GM}$ inequality to these three quantities relates their sum $s$ to their product $(s - a)(s - b)(s - c) = \frac{\Delta^2}{s}$.

**Solution:**

We are given $2s = a + b + c$, and by Heron's formula:

$$
\Delta^2 = s(s - a)(s - b)(s - c) \implies (s - a)(s - b)(s - c) = \frac{\Delta^2}{s}
$$

Since $s - a > 0$, $s - b > 0$, and $s - c > 0$, we can apply $\text{AM} \ge \text{GM}$ to these three positive numbers:

$$
\frac{(s - a) + (s - b) + (s - c)}{3} \ge \left[(s - a)(s - b)(s - c)\right]^{1/3}
$$

Simplify the left-hand side using $a + b + c = 2s$:

$$
\frac{3s - (a + b + c)}{3} = \frac{3s - 2s}{3} = \frac{s}{3}
$$

Substitute $(s - a)(s - b)(s - c) = \frac{\Delta^2}{s}$ on the right-hand side:

$$
\frac{s}{3} \ge \left(\frac{\Delta^2}{s}\right)^{1/3}
$$

Cube both sides (valid since both sides are positive):

$$
\frac{s^3}{27} \ge \frac{\Delta^2}{s} \implies \Delta^2 \le \frac{s^4}{27}
$$

Take the positive square root of both sides ($\Delta > 0$ and $s > 0$):

$$
\Delta \le \frac{s^2}{3\sqrt{3}}
$$

**Equality Check:** Equality in $\text{AM} \ge \text{GM}$ holds if and only if $s - a = s - b = s - c$, which means $a = b = c$ (an equilateral triangle). Thus, among all triangles with a fixed perimeter $2s$, the equilateral triangle encloses the maximum possible area.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Semi-perimeter | $s = \frac{a + b + c}{2}$ | $a, b, c > 0$; $s - a, s - b, s - c > 0$ |
| Half-angle sine | $\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}$ | $0 < \frac{A}{2} < \frac{\pi}{2}$ (cyclic for $B, C$) |
| Half-angle cosine | $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$ | $0 < \frac{A}{2} < \frac{\pi}{2}$ (cyclic for $B, C$) |
| Half-angle tangent | $\tan\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}} = \frac{\Delta}{s(s - a)}$ | $0 < \frac{A}{2} < \frac{\pi}{2}$ (cyclic for $B, C$) |
| Area (Heron's formula) | $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$ | Any valid $\triangle ABC$ |
| Area (sine form) | $\Delta = \frac{1}{2}bc\sin A = \frac{1}{2}ca\sin B = \frac{1}{2}ab\sin C$ | $0 < A, B, C < \pi$ |
| Area (altitude form) | $\Delta = \frac{1}{2}ap_1 = \frac{1}{2}bp_2 = \frac{1}{2}cp_3$ | $p_1, p_2, p_3$ are altitudes from $A, B, C$ |
| Angle bisector $CD$ | $CD = \frac{2ab\cos\frac{C}{2}}{a + b} = \frac{b\sin\angle DAC}{\sin\left(B + \frac{C}{2}\right)}$ | $CD$ bisects $\angle ACB$ |
| Isoperimetric bound | $\Delta \le \frac{s^2}{3\sqrt{3}}$ | Equality iff $a = b = c$ |

---

## Common Mistakes and JEE Traps

1. **Swapping $(s - a)$ and $(s - b)(s - c)$ in $\sin\frac{A}{2}$ vs $\cos\frac{A}{2}$**
   - **Wrong:** Writing $\sin\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$.
   - **Right:** Remember that **c**osine pairs $s$ with $(s - a)$ for angle $A$, while **s**ine uses the *other two* sides: $\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}$ and $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$.

2. **Forgetting the factor of $2$ in the angle bisector formula**
   - **Wrong:** Writing $CD = \frac{ab\cos\frac{C}{2}}{a + b}$.
   - **Right:** Because $\sin C = 2\sin\frac{C}{2}\cos\frac{C}{2}$, the factor of $2$ stays in the numerator: $CD = \frac{2ab\cos\frac{C}{2}}{a + b}$. (Quick sanity check: for an equilateral triangle of side $a$, $CD = \frac{2a^2\cos 30^\circ}{2a} = a\frac{\sqrt{3}}{2}$, which matches the altitude!)

3. **Applying Heron's formula or $\text{AM} \ge \text{GM}$ without checking the triangle inequality**
   - **Wrong:** Plugging $a = 2, b = 3, c = 6$ into $\sqrt{s(s - a)(s - b)(s - c)}$ blindly.
   - **Right:** Always verify $a + b > c$ (so $s - c > 0$). For $2, 3, 6$, $s = 5.5$ and $s - c = -0.5 < 0$, so no triangle exists.

---

## Quick Check (Try It Yourself)

**Question 1:** In a $\triangle ABC$, the sides are $a = 5$, $b = 6$, and $c = 7$. Find the exact value of $\tan\frac{C}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

First compute the semi-perimeter:

$$s = \frac{5 + 6 + 7}{2} = 9$$

Next compute the differences:

$$s - a = 4, \qquad s - b = 3, \qquad s - c = 2$$

Using $\tan\frac{C}{2} = \sqrt{\frac{(s - a)(s - b)}{s(s - c)}}$:

$$\tan\frac{C}{2} = \sqrt{\frac{4 \times 3}{9 \times 2}} = \sqrt{\frac{12}{18}} = \sqrt{\frac{2}{3}}$$

</details>

**Question 2:** In $\triangle ABC$, $CD$ is the internal angle bisector of $\angle ACB$. If $a = 4$, $b = 12$, and $C = 120^\circ$, find the length of $CD$.

<details>
<summary>Show Answer & Explanation</summary>

Using the angle bisector formula $CD = \frac{2ab\cos\frac{C}{2}}{a + b}$:

Here $\frac{C}{2} = \frac{120^\circ}{2} = 60^\circ$, so $\cos 60^\circ = \frac{1}{2}$.

$$CD = \frac{2 \times 4 \times 12 \times \cos 60^\circ}{4 + 12} = \frac{96 \times \frac{1}{2}}{16} = \frac{48}{16} = 3$$

</details>

**Question 3:** A triangle has semi-perimeter $s = 9$. What is the maximum possible area $\Delta$ of this triangle, and for what side lengths does this maximum occur?

<details>
<summary>Show Answer & Explanation</summary>

Using the inequality $\Delta \le \frac{s^2}{3\sqrt{3}}$:

$$\Delta_{\max} = \frac{9^2}{3\sqrt{3}} = \frac{81}{3\sqrt{3}} = \frac{27}{\sqrt{3}} = 9\sqrt{3}$$

Equality holds when $s - a = s - b = s - c$, i.e., when the triangle is equilateral with $a = b = c = \frac{2s}{3} = 6$.

</details>

