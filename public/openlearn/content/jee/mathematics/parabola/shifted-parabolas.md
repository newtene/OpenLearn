# Shifted Parabolas and Finding Parabola Equations

## Introduction

In standard coordinate geometry, we begin with a parabola whose vertex sits neatly at the origin $(0,0)$ and whose axis lies along the $x$-axis or $y$-axis. In real JEE problems, however, a parabola is rarely that polite its vertex is shifted to an arbitrary point $(h, k)$, or its axis is tilted at an angle in the plane.

Think of a shifted parabola like moving a rigid parabolic satellite dish across a room without rotating it: the shape and size (the latus rectum) stay identical, while every point simply shifts by $h$ units horizontally and $k$ units vertically. Mastering how to translate between the shifted equation and the standard origin-centered frame lets you reuse every standard parabola property without memorizing dozens of new formulas.

**Prerequisites:** You should be comfortable with the standard parabola forms $y^2 = 4ax$ and $x^2 = 4ay$ (focus, directrix, vertex, axis, and latus rectum), completing the square for quadratic expressions, and the perpendicular distance formula from a point $(x_1, y_1)$ to a line $ax + by + c = 0$.

---

## Shifted Parabolas: Horizontal and Vertical Forms

When the vertex of a parabola is shifted from $(0, 0)$ to $(h, k)$ while keeping its axis parallel to one of the coordinate axes, we introduce a shifted coordinate system $(X, Y)$ centered at $(h, k)$:

![Diagram of a shifted parabola with vertex V(h, k), focus F, and directrix](assets/shifted-parabola-h-k.webp)
*Figure: A horizontally opening shifted parabola with vertex V, focus F, and directrix shifted by (h, k) from the origin.*

$$
X = x - h, \qquad Y = y - k
$$

In this new $(X, Y)$ frame, the parabola reduces to one of the familiar standard forms.

### Case 1: Axis Parallel to the $x$-axis

A general quadratic equation of the form $x = Ay^2 + By + C$ (with $A \neq 0$) represents a parabola whose axis is parallel to the $x$-axis. Completing the square in $y$ converts it into the shifted standard form:

$$
(y - k)^2 = 4a(x - h)
$$

Setting $Y = y - k$ and $X = x - h$, this becomes $Y^2 = 4aX$. Every parameter is first found in the $(X, Y)$ frame and then shifted back to $(x, y)$ using $x = X + h$ and $y = Y + k$:

- **Vertex:** $X = 0, Y = 0 \implies (h, k)$
- **Axis:** $Y = 0 \implies y = k$
- **Focus:** $X = a, Y = 0 \implies (h + a, k)$
- **Directrix:** $X = -a \implies x - h = -a \implies x = h - a$
- **Equation of Latus Rectum:** $X = a \implies x = h + a$
- **Length of Latus Rectum:** $|4a|$
- **Ends of Latus Rectum:** $(h + a, k + 2a)$ and $(h + a, k - 2a)$

If $a > 0$, the parabola opens to the **right**; if $a < 0$, it opens to the **left**.

### Case 2: Axis Parallel to the $y$-axis

A general quadratic equation of the form $y = Ax^2 + Bx + C$ (with $A \neq 0$) represents a parabola whose axis is parallel to the $y$-axis. Completing the square in $x$ converts it into:

$$
(x - h)^2 = 4a(y - k)
$$

Setting $X = x - h$ and $Y = y - k$, this becomes $X^2 = 4aY$:

- **Vertex:** $X = 0, Y = 0 \implies (h, k)$
- **Axis:** $X = 0 \implies x = h$
- **Focus:** $X = 0, Y = a \implies (h, k + a)$
- **Directrix:** $Y = -a \implies y - k = -a \implies y = k - a$
- **Equation of Latus Rectum:** $Y = a \implies y = k + a$
- **Length of Latus Rectum:** $|4a|$
- **Ends of Latus Rectum:** $(h + 2a, k + a)$ and $(h - 2a, k + a)$

If $a > 0$, the parabola opens **upward**; if $a < 0$, it opens **downward**.

| Feature | Horizontal Axis: $(y - k)^2 = 4a(x - h)$ | Vertical Axis: $(x - h)^2 = 4a(y - k)$ |
| :--- | :--- | :--- |
| Vertex | $(h, k)$ | $(h, k)$ |
| Focus | $(h + a, k)$ | $(h, k + a)$ |
| Directrix | $x = h - a$ | $y = k - a$ |
| Axis of Symmetry | $y = k$ | $x = h$ |
| Latus Rectum Line | $x = h + a$ | $y = k + a$ |
| Length of Latus Rectum | \$4|a|$| \$4|a|$ |
| Opening Direction | Right if $a > 0$, Left if $a < 0$ | Up if $a > 0$, Down if $a < 0$ |

### Example 1: Finding All Parameters of $y^2 - 2y - 4x + 9 = 0$

**Idea / Strategy:** Group the $y$-terms on the left, complete the square to reach $(y - k)^2 = 4a(x - h)$, and then map $(X, Y)$ parameters back to $(x, y)$.

**Step 1: Complete the square in $y$.**

$$
y^2 - 2y = 4x - 9
$$

Add $1$ to both sides:

$$
(y - 1)^2 = 4x - 8
$$

$$
(y - 1)^2 = 4(1)(x - 2)
$$

**Step 2: Identify the shifted coordinates and $a$.**
Let $Y = y - 1$ and $X = x - 2$. The equation becomes $Y^2 = 4(1)X$, so $a = 1 > 0$ (opens right).

**Step 3: Compute all parameters.**
- **Vertex:** $X = 0, Y = 0 \implies x - 2 = 0, y - 1 = 0 \implies (2, 1)$.
- **Focus:** $X = a, Y = 0 \implies x - 2 = 1, y - 1 = 0 \implies (3, 1)$.
- **Directrix:** $X = -a \implies x - 2 = -1 \implies x = 1$.
- **Axis:** $Y = 0 \implies y = 1$.
- **Latus Rectum Equation:** $X = a \implies x = 3$.
- **Length of Latus Rectum:** $4a = 4$.
- **Ends of Latus Rectum:** $(h + a, k \pm 2a) = (3, 1 \pm 2)$, which gives $(3, 3)$ and $(3, -1)$.

### Example 2: Finding All Parameters of $x^2 - 4x - 8y - 4 = 0$

**Idea / Strategy:** Group the $x$-terms on the left, complete the square to reach $(x - h)^2 = 4a(y - k)$, and read off the shifted parameters.

**Step 1: Complete the square in $x$.**

$$
x^2 - 4x = 8y + 4
$$

Add $4$ to both sides:

$$
(x - 2)^2 = 8y + 8
$$

$$
(x - 2)^2 = 4(2)(y + 1)
$$

**Step 2: Identify the shifted coordinates and $a$.**
Let $X = x - 2$ and $Y = y + 1$. The equation becomes $X^2 = 4aY$ with $a = 2 > 0$ (opens upward).

**Step 3: Compute all parameters.**
- **Vertex:** $X = 0, Y = 0 \implies (2, -1)$.
- **Focus:** $X = 0, Y = a \implies x = 2, y + 1 = 2 \implies (2, 1)$.
- **Directrix:** $Y = -a \implies y + 1 = -2 \implies y = -3$.
- **Axis:** $X = 0 \implies x = 2$.
- **Latus Rectum Equation:** $Y = a \implies y = 1$.
- **Length of Latus Rectum:** $4a = 8$.
- **Ends of Latus Rectum:** $(h \pm 2a, k + a) = (2 \pm 4, 1)$, which gives $(-2, 1)$ and $(6, 1)$.

---

## Finding the Equation of a Parabola from Geometric Conditions

To write the equation of a shifted parabola from geometric clues (vertex, focus, directrix, latus rectum, or a point on the curve), follow a simple three-step checklist:
1. **Find the axis direction:** If the vertex and focus share the same $y$-coordinate, the axis is horizontal, so use $(y - k)^2 = 4a(x - h)$. If they share the same $x$-coordinate (or the directrix is parallel to the $x$-axis), the axis is vertical, so use $(x - h)^2 = 4a(y - k)$.
2. **Determine the sign and magnitude of $a$:** The distance between the vertex and the focus is $|a|$ (and the latus rectum length is $4|a|$). The sign of $a$ is positive if the parabola opens toward $+x$ or $+y$, and negative if it opens toward $-x$ or $-y$.
3. **Substitute $(h, k)$ and $a$** (or solve for $a$ using a given point on the parabola).

```mermaid
flowchart TD
    A["Given geometric conditions"] --> B{"Axis parallel to x-axis or y-axis?"}
    B -->|"Same y-coord for V & S, or directrix // y-axis"| C["Use (y - k)^2 = 4a(x - h)"]
    B -->|"Same x-coord for V & S, or directrix // x-axis"| D["Use (x - h)^2 = 4a(y - k)"]
    B -->|"Tilted axis / oblique directrix"| E["Use SP = PM or Alternate Definition"]
    C --> F["Find |a| = VS (or LR / 4) and sign from opening direction"]
    D --> F
    F --> G["Substitute (h, k) and a (or use a given point)"]
```

### Example 3: Vertex $(2, 0)$ and Focus $(5, 0)$

**Idea / Strategy:** Both the vertex and focus lie on the $x$-axis ($y = 0$), so the axis is horizontal and the focus lies to the right of the vertex.

**Step 1: Choose the shifted form.**
Since the axis is along $y = 0$, use $(y - k)^2 = 4a(x - h)$ with vertex $(h, k) = (2, 0)$.

**Step 2: Find $a$.**
The focus $(5, 0)$ is $3$ units to the right of $(2, 0)$, so $a = 5 - 2 = 3 > 0$.

**Step 3: Write the equation.**

$$
(y - 0)^2 = 4(3)(x - 2)
$$

$$
y^2 = 12(x - 2)
$$

### Example 4: Vertex $(4, 5)$ and Focus $(4, -2)$

**Idea / Strategy:** The vertex and focus share the same $x$-coordinate $x = 4$, so the axis is vertical. Because the focus $(4, -2)$ lies below the vertex $(4, 5)$, the parabola opens downward ($a < 0$).

**Step 1: Choose the shifted form.**
With $(h, k) = (4, 5)$ and vertical axis, use $(x - 4)^2 = 4a(y - 5)$.

**Step 2: Find $a$.**
The distance from vertex to focus is $|a| = 5 - (-2) = 7$. Since the parabola opens downward, $a = -7$.

**Step 3: Write the equation.**

$$
(x - 4)^2 = 4(-7)(y - 5)
$$

$$
(x - 4)^2 = -28(y - 5)
$$

### Example 5: Vertex $(a, 0)$ and Focus $(a', 0)$ with $a' > a$

**Idea / Strategy:** Both points lie on the positive $x$-axis, so the axis is $y = 0$. Since $a' > a$, the focus is to the right of the vertex.

**Step 1: Identify $(h, k)$ and the focal distance.**
Here the vertex is $(h, k) = (a, 0)$, and the distance from vertex to focus is $a' - a > 0$.

**Step 2: Write the equation.**

$$
(y - 0)^2 = 4(a' - a)(x - a)
$$

$$
y^2 = 4(a' - a)(x - a)
$$

### Example 6: Vertex $(4, -3)$, Latus Rectum $4$, Opening Right

**Idea / Strategy:** Axis parallel to the $x$-axis and focus on the right side of the vertex means $a > 0$ in $(y - k)^2 = 4a(x - h)$, with $4a$ equal to the latus rectum length.

**Step 1: Identify $(h, k)$ and $4a$.**
Vertex $(h, k) = (4, -3)$ and length of latus rectum $4a = 4 \implies a = 1$.

**Step 2: Substitute into the shifted form and expand.**

$$
(y + 3)^2 = 4(x - 4)
$$

$$
y^2 + 6y + 9 = 4x - 16
$$

$$
y^2 - 4x + 6y + 25 = 0
$$

### Example 7: Vertex $(4, -3)$, Passing Through $(-4, -7)$, Directrix Parallel to the $x$-axis

**Idea / Strategy:** A directrix parallel to the $x$-axis means the axis of symmetry is perpendicular to it hence parallel to the $y$-axis.

**Step 1: Set up the vertical shifted form.**
With vertex $(4, -3)$ and vertical axis:

$$
(x - 4)^2 = 4a(y + 3)
$$

**Step 2: Substitute the point $(-4, -7)$ to find $a$.**

$$
(-4 - 4)^2 = 4a(-7 + 3)
$$

$$
64 = -16a \implies a = -4
$$

**Step 3: Write the final equation.**
Since $a = -4 < 0$, the parabola opens downward:

$$
(x - 4)^2 = -16(y + 3)
$$

---

## Alternate Definition of a Parabola (JEE-Advanced)

What if a parabola is **tilted** so its axis is neither horizontal nor vertical? We can still think of it as a shifted and rotated standard parabola!

![Diagram of a general parabola showing focus F and directrix L](assets/parabola-focus-directrix.webp)
*Figure: Geometric definition of a parabola in terms of its focus F and directrix L, applicable to any orientation in the plane.*

In any parabola, let $P(x, y)$ be a point on the curve. Its perpendicular distance to the **axis** $a_1x + b_1y + c_1 = 0$ plays the role of the local coordinate $Y'$, and its signed perpendicular distance to the **tangent at vertex** $a_2x + b_2y + c_2 = 0$ plays the role of the local coordinate $X'$:

$$
Y' = \frac{a_1x + b_1y + c_1}{\sqrt{a_1^2 + b_1^2}}, \qquad X' = \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}
$$

Since the local equation of a parabola with latus rectum $\ell = 4a$ is $(Y')^2 = \ell X'$, substituting $Y'$ and $X'$ gives the **Alternate Definition of a Parabola**:

$$
\frac{(a_1x + b_1y + c_1)^2}{a_1^2 + b_1^2} = \ell \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}
$$

**Important sign check:** The axis and tangent at vertex are perpendicular ($a_1a_2 + b_1b_2 = 0$). Because $(Y')^2 \ge 0$ and $\ell > 0$, the expression $a_2x + b_2y + c_2$ must be written with the sign that makes it **positive on the side of the focus**. (If you know the focus $S$, plug $S$ into $a_2x + b_2y + c_2$; if the value is negative, multiply the right-hand side by $-1$.)

When you are given the **focus** $S(\alpha, \beta)$ and **vertex** $A(h, k)$ of an oblique parabola, you can also use the direct definition $SP = PM$:
1. Find the foot of the directrix $K(x_1, y_1)$ using the fact that the vertex $A$ is the midpoint of $SK$.
2. Find the equation of the directrix passing through $K$ and perpendicular to $SK$.
3. Equate $SP^2 = PM^2$ for an arbitrary point $P(x, y)$.

### Example 8: Parabola with Focus $(-6, -6)$ and Vertex $(-2, 2)$

**Idea / Strategy:** Because the vertex $A(-2, 2)$ is the midpoint of the focus $S(-6, -6)$ and the foot of the directrix $K(x_1, y_1)$, we first locate $K$, write the directrix perpendicular to $SK$, and then apply $SP = PM$.

**Step 1: Find the foot of the directrix $K(x_1, y_1)$.**
Since $A(-2, 2)$ bisects $SK$:

$$
\left(\frac{-6 + x_1}{2}, \frac{-6 + y_1}{2}\right) = (-2, 2)
$$

$$
-6 + x_1 = -4 \implies x_1 = 2, \qquad -6 + y_1 = 4 \implies y_1 = 10
$$

So $K = (2, 10)$.

**Step 2: Find the equation of the directrix $KM$.**
Slope of the axis $SK$:

$$
m_{SK} = \frac{10 - (-6)}{2 - (-6)} = \frac{16}{8} = 2
$$

Since the directrix is perpendicular to the axis, its slope is $m = -\frac{1}{2}$. Passing through $K(2, 10)$:

$$
y - 10 = -\frac{1}{2}(x - 2)
$$

$$
2y - 20 = -x + 2 \implies x + 2y - 22 = 0
$$

**Step 3: Apply the definition $SP = PM$.**
For any point $P(x, y)$ on the parabola:

$$
\sqrt{(x + 6)^2 + (y + 6)^2} = \frac{|x + 2y - 22|}{\sqrt{1^2 + 2^2}}
$$

Squaring both sides and multiplying by $5$:

$$
5(x^2 + y^2 + 12x + 12y + 72) = (x + 2y - 22)^2
$$

Expand the right-hand side:

$$
(x + 2y - 22)^2 = x^2 + 4y^2 + 484 + 4xy - 44x - 88y
$$

Subtract from the left-hand side:

$$
5x^2 + 5y^2 + 60x + 60y + 360 - (x^2 + 4y^2 + 4xy - 44x - 88y + 484) = 0
$$

$$
4x^2 + y^2 - 4xy + 104x + 148y - 124 = 0
$$

This can also be written neatly as:

$$
(2x - y)^2 + 104x + 148y - 124 = 0
$$

**Check via Alternate Definition:** Notice the second-degree part is $(2x - y)^2$, which tells us the axis is parallel to $2x - y = 0$! Indeed, the line through $S(-6,-6)$ and $A(-2,2)$ is $2x - y + 6 = 0$, the tangent at vertex through $A(-2,2)$ perpendicular to the axis is $x + 2y - 2 = 0$, and $SA = \sqrt{(-2+6)^2 + (2+6)^2} = 4\sqrt{5}$, giving $\ell = 4(SA) = 16\sqrt{5}$. Substituting into the alternate definition gives $\frac{(2x - y + 6)^2}{5} = 16\sqrt{5} \frac{-(x + 2y - 2)}{\sqrt{5}}$ (minus sign because at $S(-6,-6)$, $x + 2y - 2 = -20 < 0$), which simplifies to the exact same equation!

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Horizontal Shifted Parabola | $(y - k)^2 = 4a(x - h)$ | Axis $y = k$, Vertex $(h, k)$, Focus $(h+a, k)$, Directrix $x = h - a$ |
| Vertical Shifted Parabola | $(x - h)^2 = 4a(y - k)$ | Axis $x = h$, Vertex $(h, k)$, Focus $(h, k+a)$, Directrix $y = k - a$ |
| General Quadratic (Horizontal) | $x = Ay^2 + By + C$ | $A \neq 0$; complete the square in $y$ |
| General Quadratic (Vertical) | $y = Ax^2 + Bx + C$ | $A \neq 0$; complete the square in $x$ |
| Alternate Definition (Oblique) | $\frac{(a_1x + b_1y + c_1)^2}{a_1^2 + b_1^2} = \ell \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}$ | Axis $a_1x+b_1y+c_1=0$, Tangent at vertex $a_2x+b_2y+c_2=0$ ($>0$ on focus side), LR $\ell$ |
| Vertex-Focus-Directrix Midpoint | $A = \frac{S + K}{2}$ | $A$ is vertex, $S$ is focus, $K$ is foot of directrix |

---

## Common Mistakes and JEE Traps

1. **Forgetting to factor out the coefficient before reading $4a$:**
   - **Wrong:** In $(y - 1)^2 = 4x - 8$, reading $h = 8$ or $4a = 4$ without factoring $4x - 8 = 4(x - 2)$.
   - **Right:** Always write the linear side as $4a(x - h)$, so $4x - 8 = 4(1)(x - 2)$, giving $h = 2$ and $a = 1$.

2. **Getting the sign of $a$ wrong when focus is below or left of the vertex:**
   - **Wrong:** For vertex $(4, 5)$ and focus $(4, -2)$, computing distance $7$ and writing $(x - 4)^2 = 28(y - 5)$.
   - **Right:** Check the direction from vertex to focus. Moving from $(4, 5)$ to $(4, -2)$ goes downward, so $a = -7$ and $(x - 4)^2 = -28(y - 5)$.

3. **Missing the sign check in the Alternate Definition:**
   - **Wrong:** Blindly writing $\frac{(a_1x + b_1y + c_1)^2}{a_1^2 + b_1^2} = \ell \frac{a_2x + b_2y + c_2}{\sqrt{a_2^2 + b_2^2}}$ without checking which side of the tangent at vertex contains the focus.
   - **Right:** Evaluate $a_2x + b_2y + c_2$ at the focus (or a known point on the parabola). If it is negative, negate the linear expression so the parabola opens toward the focus.

---

## Quick Check (Try It Yourself)

1. Find the vertex, focus, and directrix of the parabola $y^2 + 4y - 12x + 40 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Complete the square in $y$:

$$
(y + 2)^2 - 4 - 12x + 40 = 0 \implies (y + 2)^2 = 12(x - 3)
$$

Here $(h, k) = (3, -2)$ and $4a = 12 \implies a = 3$.
- **Vertex:** $(3, -2)$
- **Focus:** $(h + a, k) = (3 + 3, -2) = (6, -2)$
- **Directrix:** $x = h - a \implies x = 3 - 3 = 0$

</details>

2. Find the equation of the parabola whose vertex is $(1, 2)$, directrix is parallel to the $x$-axis, and which passes through $(5, -2)$.

<details>
<summary>Show Answer & Explanation</summary>

Since the directrix is parallel to the $x$-axis, the axis is parallel to the $y$-axis:

$$
(x - 1)^2 = 4a(y - 2)
$$

Substitute $(5, -2)$:

$$
(5 - 1)^2 = 4a(-2 - 2) \implies 16 = -16a \implies a = -1
$$

Thus, the equation is $(x - 1)^2 = -4(y - 2)$.

</details>

3. A parabola has axis $x - y + 1 = 0$, tangent at vertex $x + y - 3 = 0$, and latus rectum of length $4\sqrt{2}$. If its focus lies in the region $x + y - 3 > 0$, find its equation.

<details>
<summary>Show Answer & Explanation</summary>

Using the alternate definition with $a_1x + b_1y + c_1 = x - y + 1$, $a_2x + b_2y + c_2 = x + y - 3 > 0$, and $\ell = 4\sqrt{2}$:

$$
\frac{(x - y + 1)^2}{1^2 + (-1)^2} = 4\sqrt{2} \cdot \frac{x + y - 3}{\sqrt{1^2 + 1^2}}
$$

$$
\frac{(x - y + 1)^2}{2} = 4(x + y - 3)
$$

$$
(x - y + 1)^2 = 8(x + y - 3)
$$

</details>

