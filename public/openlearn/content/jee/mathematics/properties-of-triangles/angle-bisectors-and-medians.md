# Angle Bisectors and Medians

## Introduction

When solving a triangle, you often need more than just its three sides and three angles. Two special line segments drawn from a vertex to the opposite side appear constantly in JEE problems: the **internal angle bisector** (which splits the vertex angle into two equal halves) and the **median** (which connects the vertex to the exact midpoint of the opposite side).

Think of it this way: an angle bisector balances the **angular opening** at a corner, whereas a median balances the **base length** (and the area) of the opposite side. In an isosceles or equilateral triangle, these two lines can coincide, but in a general triangle $\triangle ABC$, they land at different points on side $BC$ and obey very different formulas.

To follow this lesson, you only need three foundational tools from earlier in this chapter:
- **Sine Formula:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$
- **Cosine Formula:** $a^2 = b^2 + c^2 - 2bc\cos A$ (and cyclic variants)
- **Area & Half-Angle Formulae:** $\Delta = \frac{1}{2}bc\sin A$ and $\cos\frac{A}{2} = \sqrt{\frac{s(s-a)}{bc}}$, where $s = \frac{a+b+c}{2}$

```mermaid
flowchart TD
    A["Line segment from vertex A to side BC"] --> B{"Which property defines it?"}
    B -->|"Splits angle A into A/2 and A/2"| C["Internal Angle Bisector"]
    B -->|"Splits side BC into a/2 and a/2"| D["Median"]
    C --> E["Segments: BD/CD = c/b"]
    C --> F["Length: beta_a = 2bc cos(A/2) / (b + c)"]
    D --> G["Length: m_a = (1/2) sqrt(2b^2 + 2c^2 - a^2)"]
    D --> H["All 3 medians: m_a^2 + m_b^2 + m_c^2 = (3/4)(a^2 + b^2 + c^2)"]
```

---

## 1. Internal Angle Bisector: Base-Division Property

In plain English, an internal angle bisector from vertex $A$ divides the opposite side $BC$ in the **exact same ratio as the two adjacent sides** $c$ and $b$. The segment closer to $B$ (length $BD$) corresponds to side $AB = c$, and the segment closer to $C$ (length $CD$) corresponds to side $AC = b$.

![Triangle ABC with internal angle bisector AD meeting side BC at D](assets/angle-bisector-ad.webp)
*Figure: Internal angle bisector AD of angle A dividing the opposite side BC into segments BD and CD.*

$$
\frac{BD}{CD} = \frac{c}{b}
$$

Because $BD + CD = a$, this immediately gives the individual lengths of the two segments:

$$
BD = \frac{ac}{b+c}, \qquad CD = \frac{ab}{b+c}
$$

### Step-by-Step Proof

Let $AD$ be the internal angle bisector of $\angle A$ meeting $BC$ at $D$, so $\angle BAD = \angle CAD = \frac{A}{2}$.

1. Apply the **Sine Formula** to $\triangle ABD$:

$$
\frac{BD}{\sin(A/2)} = \frac{c}{\sin\angle ADB} \implies BD = \frac{c\sin(A/2)}{\sin\angle ADB}
$$

2. Apply the **Sine Formula** to $\triangle ACD$:

$$
\frac{CD}{\sin(A/2)} = \frac{b}{\sin\angle ADC} \implies CD = \frac{b\sin(A/2)}{\sin\angle ADC}
$$

3. Since $BDC$ is a straight line, $\angle ADB + \angle ADC = 180^\circ$, which means $\sin\angle ADC = \sin(180^\circ - \angle ADB) = \sin\angle ADB$. Dividing the first equation by the second cancels both $\sin(A/2)$ and $\sin\angle ADB$:

$$
\frac{BD}{CD} = \frac{c}{b}
$$

4. Since $BD + CD = a$, set $BD = ck$ and $CD = bk$ for some $k > 0$. Then $(b+c)k = a$, so $k = \frac{a}{b+c}$, yielding:

$$
BD = \frac{ac}{b+c}, \qquad CD = \frac{ab}{b+c}
$$

### Example 1: Finding the Base Segments Directly

In $\triangle ABC$, the sides are $a = 10$, $b = 7$, and $c = 8$. If the internal angle bisector of $\angle A$ meets $BC$ at $D$, find $BD$ and $CD$.

**Idea / Strategy:** Check that the sides form a valid triangle, then substitute $a, b, c$ directly into the base-division formulas.

1. **Triangle inequality check:** $b + c = 7 + 8 = 15 > 10 = a$, and $|b - c| = 1 < 10$, so a valid triangle exists.
2. **Compute $BD$:**

$$
BD = \frac{ac}{b+c} = \frac{10 \times 8}{7 + 8} = \frac{80}{15} = \frac{16}{3}
$$

3. **Compute $CD$:**

$$
CD = \frac{ab}{b+c} = \frac{10 \times 7}{7 + 8} = \frac{70}{15} = \frac{14}{3}
$$

4. **Verification:** $BD + CD = \frac{16}{3} + \frac{14}{3} = \frac{30}{3} = 10 = a$, and $\frac{BD}{CD} = \frac{16}{14} = \frac{8}{7} = \frac{c}{b}$.

### Example 2: Recovering Side Lengths from Bisector Segments and Perimeter

In $\triangle ABC$, the internal bisector of $\angle A$ meets $BC$ at $D$ such that $BD = 4$ and $CD = 6$. If the perimeter of $\triangle ABC$ is $25$, find the lengths of all three sides $a, b, c$.

**Idea / Strategy:** Use $a = BD + CD$ to get the base immediately, then combine $b + c = 25 - a$ with the ratio $\frac{c}{b} = \frac{BD}{CD}$.

1. **Find side $a$:**

$$
a = BD + CD = 4 + 6 = 10
$$

2. **Find $b + c$ from the perimeter:**

$$
a + b + c = 25 \implies b + c = 25 - 10 = 15
$$

3. **Apply the base-division ratio:**

$$
\frac{c}{b} = \frac{BD}{CD} = \frac{4}{6} = \frac{2}{3} \implies c = \frac{2}{3}b
$$

4. **Solve for $b$ and $c$:**

$$
b + \frac{2}{3}b = 15 \implies \frac{5}{3}b = 15 \implies b = 9
$$

$$
c = \frac{2}{3}(9) = 6
$$

5. **Domain check:** $6 + 9 = 15 > 10$, so $(a, b, c) = (10, 9, 6)$ forms a valid triangle.

### Example 3: Combining the Cosine Formula with Base Division

In $\triangle ABC$, $\angle A = 60^\circ$, $b = 3$, and $c = 8$. Find the length of side $a$ and the segments $BD$ and $CD$ formed by the internal angle bisector of $\angle A$.

**Idea / Strategy:** Use the Cosine Formula to find the third side $a$, then apply the angle bisector segment formulas.

1. **Find $a$ using the Cosine Formula:**

$$
a^2 = b^2 + c^2 - 2bc\cos A = 3^2 + 8^2 - 2(3)(8)\cos 60^\circ
$$

$$
a^2 = 9 + 64 - 48\left(\frac{1}{2}\right) = 73 - 24 = 49 \implies a = 7
$$

(Since $a > 0$, we take the positive root.)

2. **Compute $BD$ and $CD$:**

$$
BD = \frac{ac}{b+c} = \frac{7 \times 8}{3 + 8} = \frac{56}{11}, \qquad CD = \frac{ab}{b+c} = \frac{7 \times 3}{3 + 8} = \frac{21}{11}
$$

---

## 2. Length of the Internal Angle Bisector

Now we want the length of the bisector segment $AD$ itself, denoted $\beta_a$. The key idea is **area conservation**: the angle bisector splits $\triangle ABC$ into two smaller triangles, $\triangle ABD$ and $\triangle ACD$, whose areas must add up to the area of $\triangle ABC$.

$$
\beta_a = \frac{2bc\cos(A/2)}{b+c}
$$

By cyclic symmetry, the internal angle bisectors from $B$ and $C$ are:

$$
\beta_b = \frac{2ca\cos(B/2)}{c+a}, \qquad \beta_c = \frac{2ab\cos(C/2)}{a+b}
$$

### Step-by-Step Proof

Let $AD = \beta_a$ be the internal angle bisector of $\angle A$.

1. Express the area of $\triangle ABC$ as the sum of the areas of $\triangle ABD$ and $\triangle ACD$:

$$
\Delta ABC = \Delta ABD + \Delta ACD
$$

2. Use $\Delta = \frac{1}{2} (\text{product of two sides}) \sin(\text{included angle})$:

$$
\frac{1}{2}bc\sin A = \frac{1}{2}c\beta_a\sin\left(\frac{A}{2}\right) + \frac{1}{2}b\beta_a\sin\left(\frac{A}{2}\right)
$$

3. Multiply both sides by $2$ and expand $\sin A = 2\sin\left(\frac{A}{2}\right)\cos\left(\frac{A}{2}\right)$:

$$
bc\left(2\sin\frac{A}{2}\cos\frac{A}{2}\right) = \beta_a(b+c)\sin\frac{A}{2}
$$

4. Since $0^\circ < A < 180^\circ$, we have $0^\circ < \frac{A}{2} < 90^\circ$, so $\sin\left(\frac{A}{2}\right) > 0$. Dividing both sides by $\sin\left(\frac{A}{2}\right)$ gives:

$$
\beta_a = \frac{2bc\cos(A/2)}{b+c}
$$

### Example 4: Direct Calculation of $\beta_a$

In $\triangle ABC$, $b = 6$, $c = 3$, and $\angle A = 60^\circ$. Find the length of the internal angle bisector $\beta_a$.

**Idea / Strategy:** Both adjacent sides $b, c$ and the included angle $A$ are given, so substitute directly into $\beta_a = \frac{2bc\cos(A/2)}{b+c}$.

1. **Compute $\cos(A/2)$:** Since $A = 60^\circ$, $\frac{A}{2} = 30^\circ$, and $\cos 30^\circ = \frac{\sqrt{3}}{2}$.
2. **Substitute into the formula:**

$$
\beta_a = \frac{2(6)(3)\cos 30^\circ}{6 + 3} = \frac{36 \times \frac{\sqrt{3}}{2}}{9} = \frac{18\sqrt{3}}{9} = 2\sqrt{3}
$$

### Example 5: Equivalent Forms of an Angle Bisector

In $\triangle ABC$, $CD$ is the internal angle bisector of $\angle ACB$. Express $CD$ in terms of:
1. $a, b,$ and $C$, and
2. $b, \angle DAC, B,$ and $C$.

**Idea / Strategy:** Use area splitting for part (1), and apply the Sine Formula to $\triangle CAD$ for part (2).

1. **Part (1)   Area splitting:**

$$
\Delta CAB = \Delta CAD + \Delta CDB
$$

$$
\frac{1}{2}ab\sin C = \frac{1}{2}b(CD)\sin\left(\frac{C}{2}\right) + \frac{1}{2}a(CD)\sin\left(\frac{C}{2}\right)
$$

$$
CD(a+b)\sin\left(\frac{C}{2}\right) = ab\left(2\sin\frac{C}{2}\cos\frac{C}{2}\right)
$$

Since $\sin(C/2) \neq 0$, dividing through gives:

$$
CD = \frac{2ab\cos(C/2)}{a+b}
$$

2. **Part (2)   Sine Formula in $\triangle CAD$:**
In $\triangle CAD$, $\angle ACD = \frac{C}{2}$, so by the angle sum of $\triangle CAD$:

$$
\angle CDA = 180^\circ - \angle DAC - \frac{C}{2}
$$

Since $A + B + C = 180^\circ$ and $\angle DAC = A$, we can rewrite $180^\circ - A - \frac{C}{2} = B + \frac{C}{2}$.
Now apply the Sine Formula in $\triangle CAD$:

$$
\frac{CD}{\sin\angle DAC} = \frac{b}{\sin\angle CDA} \implies CD = \frac{b\sin\angle DAC}{\sin\left(B + \frac{C}{2}\right)}
$$

### Example 6: Angle Bisector Length Given Only the Three Sides

In $\triangle ABC$, $a = 5$, $b = 6$, and $c = 7$. Find the length of the internal angle bisector $\beta_a$.

**Idea / Strategy:** The angle $A$ is not given directly. Use the Half-Angle Formula $\cos\frac{A}{2} = \sqrt{\frac{s(s-a)}{bc}}$ first, then plug it into $\beta_a$.

1. **Triangle inequality check:** $5 + 6 = 11 > 7$, so the triangle is valid.
2. **Compute semi-perimeter $s$:**

$$
s = \frac{a+b+c}{2} = \frac{5 + 6 + 7}{2} = 9
$$

3. **Find $\cos(A/2)$ using the Half-Angle Formula:**

$$
\cos\frac{A}{2} = \sqrt{\frac{s(s-a)}{bc}} = \sqrt{\frac{9(9-5)}{6 \times 7}} = \sqrt{\frac{36}{42}} = \sqrt{\frac{6}{7}}
$$

4. **Compute $\beta_a$:**

$$
\beta_a = \frac{2bc\cos(A/2)}{b+c} = \frac{2(6)(7)\sqrt{\frac{6}{7}}}{6+7} = \frac{12\sqrt{7 \times 6}}{13} = \frac{12\sqrt{42}}{13}
$$

---

## 3. Length of a Median

A median from vertex $A$ connects $A$ to the midpoint $M$ of the opposite side $BC$, splitting $BC$ into two equal halves of length $\frac{a}{2}$. Unlike the angle bisector formula, the median length $m_a$ depends **only on the three side lengths** $a, b, c$:

![Triangle with all three medians intersecting at the centroid](content/jee/mathematics/three-dimensional-geometry/assets/triangle-centroid-median.webp)
*Figure: The three medians of a triangle connecting each vertex to the midpoint of the opposite side.*

$$
m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}
$$

By cyclic symmetry, the medians from $B$ and $C$ are:

$$
m_b = \frac{1}{2}\sqrt{2c^2 + 2a^2 - b^2}, \qquad m_c = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}
$$

### Step-by-Step Proof

Let $M$ be the midpoint of $BC$, so $BM = MC = \frac{a}{2}$ and $AM = m_a$.

1. Apply the **Cosine Formula** in $\triangle ABM$ for side $c = AB$:

$$
c^2 = m_a^2 + \left(\frac{a}{2}\right)^2 - 2 m_a \left(\frac{a}{2}\right)\cos\angle AMB
$$

2. Apply the **Cosine Formula** in $\triangle ACM$ for side $b = AC$:

$$
b^2 = m_a^2 + \left(\frac{a}{2}\right)^2 - 2 m_a \left(\frac{a}{2}\right)\cos\angle AMC
$$

3. Because $BMC$ is a straight line, $\angle AMB + \angle AMC = 180^\circ$, so $\cos\angle AMC = -\cos\angle AMB$. Adding the two equations cancels the cosine terms completely:

$$
b^2 + c^2 = 2m_a^2 + \frac{a^2}{4} + \frac{a^2}{4} = 2m_a^2 + \frac{a^2}{2}
$$

4. Solve for $m_a^2$:

$$
2m_a^2 = b^2 + c^2 - \frac{a^2}{2} = \frac{2b^2 + 2c^2 - a^2}{2} \implies m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}
$$

5. Taking the positive square root gives:

$$
m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}
$$

### Example 7: Finding a Median Length from Three Sides

In $\triangle ABC$, $a = 6$, $b = 5$, and $c = 7$. Find the length of the median $m_a$.

**Idea / Strategy:** Substitute $a, b, c$ directly into the median formula, taking care that $a$ is the side being subtracted.

1. **Triangle inequality check:** $5 + 6 = 11 > 7$, valid triangle.
2. **Apply the median formula:**

$$
m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2} = \frac{1}{2}\sqrt{2(5^2) + 2(7^2) - 6^2}
$$

$$
m_a = \frac{1}{2}\sqrt{50 + 98 - 36} = \frac{1}{2}\sqrt{112} = \frac{1}{2}(4\sqrt{7}) = 2\sqrt{7}
$$

### Example 8: Finding a Missing Side from a Known Median

In $\triangle ABC$, $b = 4$, $c = 6$, and the median from $A$ has length $m_a = \sqrt{19}$. Find side $a$.

**Idea / Strategy:** Square the median formula $m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$ to avoid radicals and solve for $a^2$.

1. **Substitute into the squared median formula:**

$$
(\sqrt{19})^2 = \frac{2(4^2) + 2(6^2) - a^2}{4}
$$

$$
19 = \frac{32 + 72 - a^2}{4} \implies 76 = 104 - a^2
$$

2. **Solve for $a$:**

$$
a^2 = 104 - 76 = 28 \implies a = 2\sqrt{7}
$$

3. **Domain check:** $b + c = 10 > 2\sqrt{7} \approx 5.29$ and $|b - c| = 2 < 2\sqrt{7}$, so the triangle is valid.

### Example 9: Relating a Median Condition to $\cos A$

In $\triangle ABC$, if the median from $A$ has length equal to side $c$ (that is, $m_a = c$), express $\cos A$ in terms of $b$ and $c$.

**Idea / Strategy:** Translate $m_a = c$ into a relation among $a^2, b^2, c^2$ using the median formula, then substitute $a^2$ into the Cosine Formula for $\cos A$.

1. **Use $m_a = c$:**

$$
m_a^2 = c^2 \implies \frac{2b^2 + 2c^2 - a^2}{4} = c^2
$$

$$
2b^2 + 2c^2 - a^2 = 4c^2 \implies a^2 = 2b^2 - 2c^2
$$

(Note: for a real triangle with $a^2 > 0$, we must have $b > c$.)

2. **Substitute $a^2 = 2b^2 - 2c^2$ into the Cosine Formula:**

$$
\cos A = \frac{b^2 + c^2 - a^2}{2bc} = \frac{b^2 + c^2 - (2b^2 - 2c^2)}{2bc} = \frac{3c^2 - b^2}{2bc}
$$

---

## 4. Sum of Squares of Medians Identity

When all three medians $m_a, m_b, m_c$ appear together in a problem, you rarely need to compute each one individually. Adding the squares of all three medians produces a clean symmetric identity:

$$
m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)
$$

### Step-by-Step Proof

1. Write the squared formula for each median:

$$
m_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}, \qquad m_b^2 = \frac{2c^2 + 2a^2 - b^2}{4}, \qquad m_c^2 = \frac{2a^2 + 2b^2 - c^2}{4}
$$

2. Add the three equations together:

$$
m_a^2 + m_b^2 + m_c^2 = \frac{(2a^2 + 2a^2 - a^2) + (2b^2 + 2b^2 - b^2) + (2c^2 + 2c^2 - c^2)}{4}
$$

$$
m_a^2 + m_b^2 + m_c^2 = \frac{3a^2 + 3b^2 + 3c^2}{4} = \frac{3}{4}(a^2 + b^2 + c^2)
$$

### Example 10: Sum of Squares of Medians from Given Sides

In $\triangle ABC$, the sides are $a = 4$, $b = 5$, and $c = 7$. Find $m_a^2 + m_b^2 + m_c^2$.

**Idea / Strategy:** Use the identity $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$ instead of computing three separate medians.

1. **Triangle inequality check:** $4 + 5 = 9 > 7$, valid triangle.
2. **Compute $a^2 + b^2 + c^2$:**

$$
a^2 + b^2 + c^2 = 4^2 + 5^2 + 7^2 = 16 + 25 + 49 = 90
$$

3. **Apply the identity:**

$$
m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(90) = \frac{135}{2} = 67.5
$$

### Example 11: Sum of Squares of Medians in a Right-Angled Triangle

In a right-angled triangle $\triangle ABC$ with $\angle C = 90^\circ$ and hypotenuse $c = 10$, find $m_a^2 + m_b^2 + m_c^2$.

**Idea / Strategy:** Use the Cosine Formula at $\angle C = 90^\circ$ ($a^2 + b^2 = c^2$) to find $a^2 + b^2 + c^2$ without knowing $a$ and $b$ individually.

1. **Apply the Cosine Formula for $\angle C = 90^\circ$:**

$$
c^2 = a^2 + b^2 - 2ab\cos 90^\circ = a^2 + b^2 \implies a^2 + b^2 = 10^2 = 100
$$

2. **Compute $a^2 + b^2 + c^2$:**

$$
a^2 + b^2 + c^2 = 100 + 100 = 200
$$

3. **Apply the median-sum identity:**

$$
m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(200) = 150
$$

### Example 12: Finding the Third Median When Two Medians and Side-Squares Are Known

In $\triangle ABC$, $a^2 + b^2 + c^2 = 100$. If $m_a = 6$ and $m_b = 5$, find $m_c$.

**Idea / Strategy:** Substitute the known values into $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$ and solve directly for $m_c$.

1. **Compute $m_a^2 + m_b^2 + m_c^2$:**

$$
m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(100) = 75
$$

2. **Solve for $m_c^2$:**

$$
6^2 + 5^2 + m_c^2 = 75 \implies 36 + 25 + m_c^2 = 75 \implies m_c^2 = 14
$$

3. **Take the positive root:**

$$
m_c = \sqrt{14}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Base-division ratio (bisector from $A$) | $\frac{BD}{CD} = \frac{c}{b}$ | $D$ lies on $BC$; $a, b, c > 0$ |
| Base segments (bisector from $A$) | $BD = \frac{ac}{b+c}$, $CD = \frac{ab}{b+c}$ | $BD$ adjacent to $c$, $CD$ adjacent to $b$ |
| Length of internal angle bisector from $A$ | $\beta_a = \frac{2bc\cos(A/2)}{b+c}$ | $0^\circ < A < 180^\circ$ |
| Length of median from $A$ | $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$ | $2b^2 + 2c^2 > a^2$ (valid triangle) |
| Sum of squares of all three medians | $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$ | Holds for every triangle $\triangle ABC$ |

---

## Common Mistakes and JEE Traps

1. **Swapping $BD$ and $CD$ in the base-division formula:**
   - **Wrong:** Writing $BD = \frac{ab}{b+c}$ and $CD = \frac{ac}{b+c}$.
   - **Right:** $BD$ is adjacent to side $AB = c$, so $BD = \frac{ac}{b+c}$ and $CD = \frac{ab}{b+c}$. Remember: $\frac{BD}{CD} = \frac{c}{b}$.

2. **Using $\sin(A/2)$ instead of $\cos(A/2)$ in the angle bisector length:**
   - **Wrong:** $\beta_a = \frac{2bc\sin(A/2)}{b+c}$.
   - **Right:** $\beta_a = \frac{2bc\cos(A/2)}{b+c}$. Because $\sin A = 2\sin(A/2)\cos(A/2)$, the $\sin(A/2)$ cancels out during the area proof, leaving $\cos(A/2)$.

3. **Subtracting the wrong side squared in the median formula:**
   - **Wrong:** Writing $m_a = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}$ for the median to side $a$.
   - **Right:** The median $m_a$ bisects side $a$, so $a^2$ is the **subtracted** term: $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$.

4. **Confusing $\frac{3}{4}$ with $\frac{4}{3}$ in the sum-of-squares identity:**
   - **Wrong:** $m_a^2 + m_b^2 + m_c^2 = \frac{4}{3}(a^2 + b^2 + c^2)$.
   - **Right:** Medians are generally shorter than sides on average, so the factor is less than $1$: $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$.

---

## Quick Check (Try It Yourself)

1. In $\triangle ABC$, $a = 12$, $b = 5$, and $c = 10$. The internal angle bisector of $\angle A$ meets $BC$ at $D$. Find $BD$ and $CD$.

<details>
<summary>Show Answer & Explanation</summary>

Using $BD = \frac{ac}{b+c}$ and $CD = \frac{ab}{b+c}$:

$$BD = \frac{12 \times 10}{5 + 10} = \frac{120}{15} = 8$$

$$CD = \frac{12 \times 5}{5 + 10} = \frac{60}{15} = 4$$

Check: $BD + CD = 8 + 4 = 12 = a$, and $\frac{BD}{CD} = \frac{8}{4} = \frac{10}{5} = \frac{c}{b}$.

</details>

2. In $\triangle ABC$, $b = 4$, $c = 12$, and $\angle A = 120^\circ$. Find the length of the internal angle bisector $\beta_a$.

<details>
<summary>Show Answer & Explanation</summary>

Since $A = 120^\circ$, $\frac{A}{2} = 60^\circ$ and $\cos 60^\circ = \frac{1}{2}$. Using $\beta_a = \frac{2bc\cos(A/2)}{b+c}$:

$$\beta_a = \frac{2(4)(12)\cos 60^\circ}{4 + 12} = \frac{96 \times \frac{1}{2}}{16} = \frac{48}{16} = 3$$

</details>

3. In $\triangle ABC$, the medians have lengths $m_a = 3$, $m_b = 4$, and $m_c = 5$. Find $a^2 + b^2 + c^2$.

<details>
<summary>Show Answer & Explanation</summary>

Using the identity $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$:

$$3^2 + 4^2 + 5^2 = \frac{3}{4}(a^2 + b^2 + c^2)$$

$$9 + 16 + 25 = 50 = \frac{3}{4}(a^2 + b^2 + c^2)$$

$$a^2 + b^2 + c^2 = \frac{4}{3} \times 50 = \frac{200}{3}$$

</details>

