# Regular Polygons Inscribed and Circumscribed

## Introduction

Have you ever wondered how Archimedes estimated the value of $\pi$ more than two thousand years ago without calculus or computers? He trapped a circle between two regular polygons: one fitting snugly **inside** the circle and one wrapping tightly **outside** the circle. As the number of sides $n$ increases, both polygons hug the circle more closely, and their perimeters and areas converge to the circumference and area of the circle.

In JEE Mathematics, **regular polygons** appear at the crossroads of geometry and trigonometry. Because every regular polygon has equal sides and equal angles, you can slice it from its center into $n$ identical isosceles triangles. That single idea turns any $n$-sided polygon problem into a right-triangle trigonometry problem!

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Right-triangle trigonometric ratios ($\sin\theta$, $\cos\theta$, $\tan\theta$)
- Radian measure ($360^\circ = 2\pi\text{ radians}$)
- The double-angle identity $\sin(2\theta) = 2\sin\theta\cos\theta$
- The area of a triangle given two sides and the included angle: $\Delta = \frac{1}{2}ab\sin C$

---

## 1. Regular Polygon Inscribed in a Circle of Radius $r$

A **regular polygon** has all its sides equal in length and all its interior angles equal. When a regular polygon of $n$ sides ($n \ge 3$) is **inscribed in a circle** of radius $r$, all $n$ vertices of the polygon lie on the circumference of the circle.

![Diagram of a regular hexagon showing the apothem from the center perpendicular to a side](assets/apothem-hexagon-svg.webp)
*Figure: The apothem h is the perpendicular distance from the center of a regular polygon to any of its sides, bisecting the side and central angle.*

![A regular polygon inscribed in its circumcircle showing the circumcenter and perpendicular bisectors of the sides](assets/inscribed-polygon-circumcircle-svg.webp)
*Figure: A polygon inscribed in a circle: every vertex lies on the circle of radius r, and the perpendicular from the center to each side is the apothem h.*

### Intuition and Step-by-Step Derivation

Imagine slicing the $n$-sided polygon from the center $O$ of the circle to each of its $n$ vertices, like cutting a round pizza into $n$ equal slices:
1. The full angle around the center $O$ is $2\pi$ radians, so each slice (isosceles triangle) has a central angle of $\frac{2\pi}{n}$.
2. The two equal sides of each isosceles triangle are radii of the circle, each of length $r$.
3. Drop a perpendicular $OM$ from the center $O$ to a side $AB$ of length $a$. This perpendicular is called the **apothem**, denoted by $h$.
4. Because $\triangle OAB$ is isosceles ($OA = OB = r$), the apothem $OM$ bisects both the side $AB$ (so $AM = MB = \frac{a}{2}$) and the central angle $\angle AOB$ (so $\angle AOM = \angle BOM = \frac{\pi}{n}$).

Now look at the right-angled triangle $\triangle OMA$:

- **Side length $a$ in terms of $r$:**
  

$$
\sin\left(\frac{\pi}{n}\right) = \frac{AM}{OA} = \frac{a/2}{r} \implies a = 2r\sin\left(\frac{\pi}{n}\right)
$$

- **Apothem $h$ and side length $a$ in terms of $h$:**
  

$$
\cos\left(\frac{\pi}{n}\right) = \frac{OM}{OA} = \frac{h}{r} \implies h = r\cos\left(\frac{\pi}{n}\right)
$$

  Also, using $\tan\left(\frac{\pi}{n}\right) = \frac{AM}{OM} = \frac{a/2}{h}$, we get:
  

$$
a = 2h\tan\left(\frac{\pi}{n}\right) = 2r\sin\left(\frac{\pi}{n}\right)
$$

- **Perimeter $P$:** Since there are $n$ equal sides of length $a$:
  

$$
P = na = 2nr\sin\left(\frac{\pi}{n}\right)
$$

- **Area $A$:** Each of the $n$ congruent triangles $\triangle OAB$ has two sides of length $r$ with included angle $\frac{2\pi}{n}$, so its area is $\frac{1}{2}r^2\sin\left(\frac{2\pi}{n}\right)$. Multiplying by $n$ gives:
  

$$
A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right)
$$

*(Domain check: Since a polygon requires at least $3$ sides, $n \ge 3$ is an integer, which means $0 < \frac{\pi}{n} \le \frac{\pi}{3}$ and $0 < \frac{2\pi}{n} \le \frac{2\pi}{3}$. Therefore, $\sin\left(\frac{\pi}{n}\right) > 0$, $\cos\left(\frac{\pi}{n}\right) > 0$, $\tan\left(\frac{\pi}{n}\right) > 0$, and $\sin\left(\frac{2\pi}{n}\right) > 0$ always hold.)*

### Example 1: Side Length, Apothem, and Area of an Inscribed Regular Hexagon (Easy)

A regular hexagon is inscribed in a circle of radius $r = 10\text{ cm}$. Find its side length $a$, apothem $h$, perimeter $P$, and area $A$.

**Idea / Strategy:** Substitute $n = 6$ and $r = 10$ directly into the inscribed regular polygon formulas, using exact trigonometric values for $\frac{\pi}{6} = 30^\circ$ and $\frac{2\pi}{6} = \frac{\pi}{3} = 60^\circ$.

**Step 1: Find the side length $a$.**

$$
a = 2r\sin\left(\frac{\pi}{n}\right) = 2(10)\sin\left(\frac{\pi}{6}\right) = 20 \times \frac{1}{2} = 10\text{ cm}
$$

**Step 2: Find the apothem $h$.**

$$
h = r\cos\left(\frac{\pi}{6}\right) = 10 \times \frac{\sqrt{3}}{2} = 5\sqrt{3}\text{ cm}
$$

*(Sanity check: $2h\tan\left(\frac{\pi}{6}\right) = 2(5\sqrt{3}) \times \frac{1}{\sqrt{3}} = 10\text{ cm} = a$, which matches!)*

**Step 3: Find the perimeter $P$.**

$$
P = 2nr\sin\left(\frac{\pi}{n}\right) = 6 \times 10 = 60\text{ cm}
$$

**Step 4: Find the area $A$.**

$$
A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right) = \frac{1}{2}(6)(10^2)\sin\left(\frac{\pi}{3}\right) = 300 \times \frac{\sqrt{3}}{2} = 150\sqrt{3}\text{ cm}^2
$$

### Example 2: Finding the Number of Sides from Side Length and Apothem (Medium)

A regular polygon inscribed in a circle has side length $a = 8\text{ cm}$ and apothem $h = 4\sqrt{3}\text{ cm}$. Find the number of sides $n$, the radius $r$ of the circle, and the area $A$ of the polygon.

**Idea / Strategy:** Use $a = 2h\tan\left(\frac{\pi}{n}\right)$ to solve for $\frac{\pi}{n}$ first, then recover $r$ and $A$.

**Step 1: Solve for $n$ using the apothem formula.**

$$
a = 2h\tan\left(\frac{\pi}{n}\right) \implies 8 = 2(4\sqrt{3})\tan\left(\frac{\pi}{n}\right)
$$

$$
\tan\left(\frac{\pi}{n}\right) = \frac{8}{8\sqrt{3}} = \frac{1}{\sqrt{3}}
$$

Since $n \ge 3$, we have $\frac{\pi}{n} \in \left(0, \frac{\pi}{3}\right]$, where $\tan\theta$ is strictly increasing. The unique solution is:

$$
\frac{\pi}{n} = \frac{\pi}{6} \implies n = 6
$$

**Step 2: Find the radius $r$.**

Using $h = r\cos\left(\frac{\pi}{n}\right)$:

$$
r = \frac{h}{\cos(\pi/6)} = \frac{4\sqrt{3}}{\sqrt{3}/2} = 8\text{ cm}
$$

**Step 3: Find the area $A$.**

$$
A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right) = \frac{1}{2}(6)(8^2)\sin\left(\frac{\pi}{3}\right) = 192 \times \frac{\sqrt{3}}{2} = 96\sqrt{3}\text{ cm}^2
$$

### Example 3: Ratio of Areas of Inscribed $n$-gon and $2n$-gon (JEE Level)

Prove that for a fixed circle of radius $r$, the ratio of the area $A_n$ of an inscribed regular $n$-gon to the area $A_{2n}$ of an inscribed regular $2n$-gon is $\cos\left(\frac{\pi}{n}\right)$. Hence evaluate $\frac{A_4}{A_8}$.

**Idea / Strategy:** Write both $A_n$ and $A_{2n}$ using the inscribed area formula, then simplify the ratio with the double-angle identity $\sin(2\theta) = 2\sin\theta\cos\theta$.

**Step 1: Write $A_n$ and $A_{2n}$.**

$$
A_n = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right)
$$

Replacing $n$ with $2n$ gives:

$$
A_{2n} = \frac{1}{2}(2n)r^2\sin\left(\frac{2\pi}{2n}\right) = nr^2\sin\left(\frac{\pi}{n}\right)
$$

**Step 2: Take the ratio and apply $\sin\left(\frac{2\pi}{n}\right) = 2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right)$.**

$$
\frac{A_n}{A_{2n}} = \frac{\frac{1}{2}nr^2 \cdot 2\sin(\pi/n)\cos(\pi/n)}{nr^2\sin(\pi/n)}
$$

Since $n \ge 3$, $\sin\left(\frac{\pi}{n}\right) \ne 0$, so we can cancel $nr^2\sin\left(\frac{\pi}{n}\right)$ from numerator and denominator:

$$
\frac{A_n}{A_{2n}} = \cos\left(\frac{\pi}{n}\right)
$$

**Step 3: Evaluate for $n = 4$ (inscribed square vs inscribed regular octagon).**

$$
\frac{A_4}{A_8} = \cos\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}}
$$

---

## 2. Regular Polygon Circumscribed About a Circle of Radius $r$

Now suppose a regular polygon of $n$ sides ($n \ge 3$) is **circumscribed about a circle** of radius $r$. This means the circle sits **inside** the polygon and touches every side at its midpoint.

![Regular polygons circumscribed about a circle showing the sides tangent to the circle](assets/circumscribed-polygon-incircle-svg.webp)
*Figure: A regular polygon circumscribed about a circle: every side is tangent to the circle of radius r at its midpoint.*

### Intuition and Step-by-Step Derivation

Because each side of the polygon is tangent to the circle of radius $r$:
1. The radius drawn from the center $O$ to the point of tangency $M$ on side $AB$ is perpendicular to $AB$ and has length $r$. In other words, **the circle's radius $r$ is the apothem of the circumscribed polygon!**
2. By symmetry, $M$ is the midpoint of $AB$, so $AM = MB = \frac{a}{2}$, and $\angle AOM = \frac{\pi}{n}$.

Using the right-angled triangle $\triangle OMA$:

- **Side length $a$:**
  

$$
\tan\left(\frac{\pi}{n}\right) = \frac{AM}{OM} = \frac{a/2}{r} \implies a = 2r\tan\left(\frac{\pi}{n}\right)
$$

- **Perimeter $P$:** Multiplying the side length $a$ by $n$:
  

$$
P = na = 2nr\tan\left(\frac{\pi}{n}\right)
$$

- **Area $A$:** Each of the $n$ congruent triangles $\triangle OAB$ has base $a$ and height $r$, so its area is $\frac{1}{2}ar$. Summing over all $n$ triangles:
  

$$
A = n \cdot \left(\frac{1}{2}ar\right) = \frac{1}{2}nr \cdot \left[2r\tan\left(\frac{\pi}{n}\right)\right] = nr^2\tan\left(\frac{\pi}{n}\right)
$$

*(Domain check: For $n \ge 3$, $0 < \frac{\pi}{n} \le \frac{\pi}{3} < \frac{\pi}{2}$, so $\tan\left(\frac{\pi}{n}\right)$ is always well-defined and strictly positive.)*

### Example 4: Side, Perimeter, and Area of a Circumscribed Equilateral Triangle (Easy)

An equilateral triangle ($n = 3$) is circumscribed about a circle of radius $r = 6\text{ cm}$. Find its side length $a$, perimeter $P$, and area $A$.

**Idea / Strategy:** Apply the circumscribed polygon formulas directly with $n = 3$ and $r = 6$, using $\tan\left(\frac{\pi}{3}\right) = \sqrt{3}$.

**Step 1: Find the side length $a$.**

$$
a = 2r\tan\left(\frac{\pi}{3}\right) = 2(6)\sqrt{3} = 12\sqrt{3}\text{ cm}
$$

**Step 2: Find the perimeter $P$.**

$$
P = 2nr\tan\left(\frac{\pi}{n}\right) = 3 \times 12\sqrt{3} = 36\sqrt{3}\text{ cm}
$$

**Step 3: Find the area $A$.**

$$
A = nr^2\tan\left(\frac{\pi}{3}\right) = 3(6^2)\sqrt{3} = 108\sqrt{3}\text{ cm}^2
$$

*(Cross-check: For an equilateral triangle of side $a = 12\sqrt{3}$, the area is $\frac{\sqrt{3}}{4}a^2 = \frac{\sqrt{3}}{4}(144 \times 3) = 108\sqrt{3}\text{ cm}^2$, confirming our result.)*

### Example 5: Finding the Circle Radius from a Circumscribed Octagon's Perimeter (Medium)

A regular octagon ($n = 8$) circumscribed about a circle has perimeter $P = 32\text{ cm}$. Find the radius $r$ of the circle, given $\tan\left(\frac{\pi}{8}\right) = \sqrt{2} - 1$.

**Idea / Strategy:** Set the circumscribed perimeter formula equal to $32$ and solve for $r$, then rationalize the denominator.

**Step 1: Substitute $n = 8$ and $P = 32$ into the perimeter formula.**

$$
P = 2nr\tan\left(\frac{\pi}{n}\right) \implies 32 = 2(8)r\tan\left(\frac{\pi}{8}\right) = 16r\tan\left(\frac{\pi}{8}\right)
$$

**Step 2: Solve for $r$ and rationalize.**

$$
r = \frac{32}{16\tan(\pi/8)} = \frac{2}{\sqrt{2} - 1}
$$

Multiply numerator and denominator by $\sqrt{2} + 1$:

$$
r = \frac{2(\sqrt{2} + 1)}{(\sqrt{2} - 1)(\sqrt{2} + 1)} = \frac{2(\sqrt{2} + 1)}{2 - 1} = 2(\sqrt{2} + 1)\text{ cm}
$$

### Example 6: Comparing Inscribed and Circumscribed Polygons Around the Same Circle (JEE Level)

A regular $n$-gon is inscribed in a circle of radius $r$, and another regular $n$-gon is circumscribed about the same circle of radius $r$. Find the ratio of their perimeters $\frac{P_{\text{in}}}{P_{\text{out}}}$ and the ratio of their areas $\frac{A_{\text{in}}}{A_{\text{out}}}$. Evaluate both ratios for $n = 6$.

**Idea / Strategy:** Use the formulas for the same $r$ and $n$, rewrite $\tan\left(\frac{\pi}{n}\right) = \frac{\sin(\pi/n)}{\cos(\pi/n)}$, and simplify.

**Step 1: Ratio of perimeters.**

$$
\frac{P_{\text{in}}}{P_{\text{out}}} = \frac{2nr\sin(\pi/n)}{2nr\tan(\pi/n)} = \frac{\sin(\pi/n)}{\frac{\sin(\pi/n)}{\cos(\pi/n)}} = \cos\left(\frac{\pi}{n}\right)
$$

**Step 2: Ratio of areas.**

Write $\sin\left(\frac{2\pi}{n}\right) = 2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right)$ in $A_{\text{in}}$:

$$
A_{\text{in}} = \frac{1}{2}nr^2 \cdot 2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right) = nr^2\sin\left(\frac{\pi}{n}\right)\cos\left(\frac{\pi}{n}\right)
$$

Now divide by $A_{\text{out}} = nr^2\tan\left(\frac{\pi}{n}\right)$:

$$
\frac{A_{\text{in}}}{A_{\text{out}}} = \frac{nr^2\sin(\pi/n)\cos(\pi/n)}{nr^2 \cdot \frac{\sin(\pi/n)}{\cos(\pi/n)}} = \cos^2\left(\frac{\pi}{n}\right)
$$

*(Notice that since $0 < \frac{\pi}{n} \le \frac{\pi}{3}$, $\cos\left(\frac{\pi}{n}\right) < 1$, so $P_{\text{in}} < P_{\text{out}}$ and $A_{\text{in}} < A_{\text{out}}$, as geometry demands!)*

**Step 3: Evaluate for $n = 6$.**

$$
\frac{P_{\text{in}}}{P_{\text{out}}} = \cos\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}, \qquad \frac{A_{\text{in}}}{A_{\text{out}}} = \cos^2\left(\frac{\pi}{6}\right) = \frac{3}{4}
$$

---

## 3. Connecting the Two Cases: Same Polygon, Two Circles

In JEE problems, you will often see **one** regular polygon of $n$ sides with side length $a$, along with **both** its circumcircle (radius $R$) and its incircle (radius $r$, which is the apothem $h$ of the polygon).

From our two sections above:
- Since the polygon is inscribed in its circumcircle of radius $R$: $a = 2R\sin\left(\frac{\pi}{n}\right)$.
- Since the polygon is circumscribed about its incircle of radius $r$: $a = 2r\tan\left(\frac{\pi}{n}\right)$.

Equating the two expressions for $a$:

$$
2R\sin\left(\frac{\pi}{n}\right) = 2r\tan\left(\frac{\pi}{n}\right) = 2r\frac{\sin(\pi/n)}{\cos(\pi/n)} \implies r = R\cos\left(\frac{\pi}{n}\right)
$$

```mermaid
flowchart TD
    A["Regular n-gon problem"] --> B{"Is the circle OUTSIDE (passes through vertices)?"}
    B -->|Yes: Inscribed Polygon| C["Use R = circumradius<br/>a = 2R sin(pi/n), h = R cos(pi/n)<br/>A = (1/2) n R^2 sin(2pi/n)"]
    B -->|No: Circle is INSIDE (tangent to sides)| D["Use r = inradius (apothem)<br/>a = 2r tan(pi/n)<br/>A = n r^2 tan(pi/n)"]
```

### Example 7: Expressing $R + r$ in Terms of Side Length $a$ (Medium)

For a regular polygon of $n$ sides, each of length $a$, express the sum of its circumradius $R$ and inradius $r$ in terms of $a$ and $n$.

**Idea / Strategy:** Solve for $R$ and $r$ separately in terms of $a$ and $\frac{\pi}{n}$, then simplify $R + r$ using half-angle identities.

**Step 1: Express $R$ and $r$ in terms of $a$.**

$$
R = \frac{a}{2\sin(\pi/n)}, \qquad r = \frac{a}{2\tan(\pi/n)} = \frac{a\cos(\pi/n)}{2\sin(\pi/n)}
$$

**Step 2: Add $R$ and $r$.**

$$
R + r = \frac{a}{2} \cdot \frac{1 + \cos(\pi/n)}{\sin(\pi/n)}
$$

**Step 3: Apply $1 + \cos\theta = 2\cos^2(\theta/2)$ and $\sin\theta = 2\sin(\theta/2)\cos(\theta/2)$ with $\theta = \frac{\pi}{n}$.**

$$
R + r = \frac{a}{2} \cdot \frac{2\cos^2\left(\frac{\pi}{2n}\right)}{2\sin\left(\frac{\pi}{2n}\right)\cos\left(\frac{\pi}{2n}\right)} = \frac{a}{2}\cot\left(\frac{\pi}{2n}\right)
$$

*(Domain check: Since $n \ge 3$, $0 < \frac{\pi}{2n} \le \frac{\pi}{6}$, so $\sin\left(\frac{\pi}{2n}\right) > 0$ and $\cos\left(\frac{\pi}{2n}\right) > 0$.)*

### Example 8: Finding $n$ from the Ratio of Circumcircle and Incircle Areas (JEE Level)

For a regular polygon of $n$ sides, the area of its circumcircle is twice the area of its incircle. Find the number of sides $n$.

**Idea / Strategy:** Relate the areas of the circles to $R^2$ and $r^2$, then use $r = R\cos\left(\frac{\pi}{n}\right)$ to solve for $n$.

**Step 1: Write the area condition.**

$$
\pi R^2 = 2(\pi r^2) \implies \frac{r^2}{R^2} = \frac{1}{2}
$$

**Step 2: Substitute $r = R\cos\left(\frac{\pi}{n}\right)$.**

$$
\cos^2\left(\frac{\pi}{n}\right) = \frac{1}{2}
$$

**Step 3: Solve for $n$ with the domain check.**

Since $n \ge 3$, $\frac{\pi}{n} \in \left(0, \frac{\pi}{3}\right]$, where $\cos\left(\frac{\pi}{n}\right) > 0$. Taking the positive square root:

$$
\cos\left(\frac{\pi}{n}\right) = \frac{1}{\sqrt{2}} \implies \frac{\pi}{n} = \frac{\pi}{4} \implies n = 4
$$

Thus, the polygon is a square.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Inscribed polygon: side length | $a = 2h\tan\left(\frac{\pi}{n}\right) = 2r\sin\left(\frac{\pi}{n}\right)$ | $r$ = circle radius, $h$ = apothem, $n \ge 3$ |
| Inscribed polygon: apothem | $h = r\cos\left(\frac{\pi}{n}\right)$ | $r$ = circle radius, $n \ge 3$ |
| Inscribed polygon: perimeter | $P = 2nr\sin\left(\frac{\pi}{n}\right)$ | $r$ = circle radius, $n \ge 3$ |
| Inscribed polygon: area | $A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right)$ | $r$ = circle radius, $n \ge 3$ |
| Circumscribed polygon: side length | $a = 2r\tan\left(\frac{\pi}{n}\right)$ | $r$ = inscribed circle radius, $n \ge 3$ |
| Circumscribed polygon: perimeter | $P = 2nr\tan\left(\frac{\pi}{n}\right)$ | $r$ = inscribed circle radius, $n \ge 3$ |
| Circumscribed polygon: area | $A = nr^2\tan\left(\frac{\pi}{n}\right)$ | $r$ = inscribed circle radius, $n \ge 3$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $r$ as circumradius vs inradius:**
   - **Wrong:** Using $a = 2r\sin\left(\frac{\pi}{n}\right)$ when the circle of radius $r$ is **inside** the polygon.
   - **Right:** Check whether the circle passes through the vertices (inscribed polygon: $a = 2r\sin(\pi/n)$) or touches the sides (circumscribed polygon: $a = 2r\tan(\pi/n)$).

2. **Using $\frac{2\pi}{n}$ instead of $\frac{\pi}{n}$ in the side-length formula:**
   - **Wrong:** Writing $a = 2r\sin\left(\frac{2\pi}{n}\right)$ for an inscribed polygon.
   - **Right:** The central angle is $\frac{2\pi}{n}$, but dropping the apothem bisects it to $\frac{\pi}{n}$, giving $a = 2r\sin\left(\frac{\pi}{n}\right)$.

3. **Using $\sin\left(\frac{\pi}{n}\right)$ instead of $\sin\left(\frac{2\pi}{n}\right)$ in the inscribed area formula:**
   - **Wrong:** Writing $A = \frac{1}{2}nr^2\sin\left(\frac{\pi}{n}\right)$ for the area of an inscribed $n$-gon.
   - **Right:** Each of the $n$ central triangles has area $\frac{1}{2}r^2\sin\left(\frac{2\pi}{n}\right)$, so $A = \frac{1}{2}nr^2\sin\left(\frac{2\pi}{n}\right)$.

---

## Quick Check (Try It Yourself)

1. A regular square ($n = 4$) is inscribed in a circle of radius $r = 5\sqrt{2}\text{ cm}$. Find its side length $a$, perimeter $P$, and area $A$.

<details>
<summary>Show Answer & Explanation</summary>

Using the inscribed polygon formulas with $n = 4$ and $r = 5\sqrt{2}$:

$$a = 2r\sin\left(\frac{\pi}{4}\right) = 2(5\sqrt{2}) \cdot \frac{1}{\sqrt{2}} = 10\text{ cm}$$

$$P = 4a = 40\text{ cm}$$

$$A = \frac{1}{2}(4)(5\sqrt{2})^2\sin\left(\frac{2\pi}{4}\right) = 2(50)\sin\left(\frac{\pi}{2}\right) = 100\text{ cm}^2$$

</details>

2. A regular hexagon ($n = 6$) is circumscribed about a circle of radius $r = 2\sqrt{3}\text{ cm}$. Find its perimeter $P$ and area $A$.

<details>
<summary>Show Answer & Explanation</summary>

Using the circumscribed polygon formulas with $n = 6$, $r = 2\sqrt{3}$, and $\tan\left(\frac{\pi}{6}\right) = \frac{1}{\sqrt{3}}$:

$$P = 2nr\tan\left(\frac{\pi}{6}\right) = 2(6)(2\sqrt{3}) \cdot \frac{1}{\sqrt{3}} = 24\text{ cm}$$

$$A = nr^2\tan\left(\frac{\pi}{6}\right) = 6(12) \cdot \frac{1}{\sqrt{3}} = \frac{72}{\sqrt{3}} = 24\sqrt{3}\text{ cm}^2$$

</details>

3. If the area of a regular polygon of $n$ sides inscribed in a circle of radius $r$ is equal to half the area of a regular polygon of $n$ sides circumscribed about the same circle, find $n$.

<details>
<summary>Show Answer & Explanation</summary>

From Example 6, the ratio of the areas of the inscribed and circumscribed regular $n$-gons for the same circle of radius $r$ is:

$$\frac{A_{\text{in}}}{A_{\text{out}}} = \cos^2\left(\frac{\pi}{n}\right)$$

Given $\frac{A_{\text{in}}}{A_{\text{out}}} = \frac{1}{2}$:

$$\cos^2\left(\frac{\pi}{n}\right) = \frac{1}{2}$$

Since $n \ge 3$, $\frac{\pi}{n} \in \left(0, \frac{\pi}{3}\right]$, so $\cos\left(\frac{\pi}{n}\right) > 0$, giving:

$$\cos\left(\frac{\pi}{n}\right) = \frac{1}{\sqrt{2}} \implies \frac{\pi}{n} = \frac{\pi}{4} \implies n = 4$$

</details>

