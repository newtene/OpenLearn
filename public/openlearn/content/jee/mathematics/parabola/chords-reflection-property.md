# Chord of Contact, Midpoint Chords, and Reflection Property

## Introduction

In coordinate geometry, once you know how to write the equation of a single tangent or normal to a parabola, the next natural step is to understand how **pairs of tangents** and **chords** behave together. Why does this matter for JEE? Many JEE Main and Advanced problems do not ask you to find a tangent directly instead, they give you a chord and ask where its endpoint tangents meet, or they give you the midpoint of a chord and ask for its equation, or they describe a light ray bouncing off a parabolic mirror.

Think of a parabolic satellite dish or car headlight: every incoming signal parallel to the axis bounces straight to the receiver at the focus. That physical behavior comes directly from the geometry of tangents, normals, and focal chords.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The standard parabola $y^2 = 4ax$ ($a > 0$), its focus $S(a, 0)$, directrix $x + a = 0$, and parametric point $P(at^2, 2at)$.
- The position of a point $(x_1, y_1)$ relative to $S \equiv y^2 - 4ax = 0$ (outside if $S_1 > 0$, on the curve if $S_1 = 0$, inside if $S_1 < 0$).
- The tangent to $y^2 = 4ax$ at $(x_1, y_1)$ given by $T = 0$, i.e., $yy_1 = 2a(x + x_1)$, and the point of intersection of tangents at $t_1$ and $t_2$ given by $(at_1 t_2, a(t_1 + t_2))$.

---

## Chord of Contact from an External Point

Suppose you stand at a point $T(x_1, y_1)$ **outside** the parabola $y^2 = 4ax$ (so $S_1 = y_1^2 - 4ax_1 > 0$) and draw two tangents from $T$ to the parabola. Let these tangents touch the parabola at $P$ and $Q$. The straight line segment $PQ$ joining the two points of contact is called the **chord of contact** of $T$ with respect to the parabola.

Even though $T(x_1, y_1)$ is not on the parabola, the equation of the chord of contact $PQ$ has the exact same algebraic form as the tangent equation:

$$
T = 0 \implies y y_1 = 2a(x + x_1)
$$

### Step-by-Step Proof

Let the two points of contact on the parabola $y^2 = 4ax$ be $P(x', y')$ and $Q(x'', y'')$.

1. The equation of the tangent at $P(x', y')$ is:

$$
y y' = 2a(x + x')
$$

   Since this tangent passes through $T(x_1, y_1)$, substituting $(x_1, y_1)$ gives:

$$
y_1 y' = 2a(x_1 + x')
$$

2. Similarly, the equation of the tangent at $Q(x'', y'')$ is:

$$
y y'' = 2a(x + x'')
$$

   Since it also passes through $T(x_1, y_1)$, substituting $(x_1, y_1)$ gives:

$$
y_1 y'' = 2a(x_1 + x'')
$$

3. Look at both equations we just obtained. They show that both $P(x', y')$ and $Q(x'', y'')$ satisfy the single linear equation:

$$
y y_1 = 2a(x + x_1)
$$

4. Since two distinct points uniquely determine a straight line, $y y_1 = 2a(x + x_1)$ (written compactly as $T = 0$) is the equation of the chord of contact $PQ$.

**Domain Check:** Two real and distinct tangents can be drawn from $T(x_1, y_1)$ only when $T$ lies outside the parabola, i.e., $S_1 = y_1^2 - 4ax_1 > 0$.

---

### Example 1: Finding the Intersection of Tangents from a Given Chord (Easy)

If the line $x - y - 1 = 0$ intersects the parabola $y^2 = 8x$ at $P$ and $Q$, find the point of intersection of the tangents at $P$ and $Q$.

**Idea / Strategy:** Let the unknown intersection point of the tangents at $P$ and $Q$ be $T(h, k)$. Then the line $PQ$ is the chord of contact of $T(h, k)$, so we can write its equation using $T = 0$ and compare coefficients with the given line.

**Step 1: Identify the parameter $a$.**
Comparing $y^2 = 8x$ with $y^2 = 4ax$, we get $4a = 8 \implies a = 2$, so $2a = 4$.

**Step 2: Write the chord of contact from $T(h, k)$.**
Using $T = 0$, the equation of $PQ$ is:

$$
yk = 4(x + h) \implies 4x - ky + 4h = 0
$$

**Step 3: Compare with the given line $x - y - 1 = 0$.**
Since both equations represent the same line $PQ$, their coefficients must be proportional:

$$
\frac{4}{1} = \frac{-k}{-1} = \frac{4h}{-1}
$$

From the first two ratios:

$$
k = 4
$$

From the first and third ratios:

$$
4 = -4h \implies h = -1
$$

**Step 4: Domain check.**
For $T(-1, 4)$, $S_1 = 4^2 - 8(-1) = 16 + 8 = 24 > 0$, confirming that $T$ lies outside the parabola.

**Answer:** The point of intersection of the tangents at $P$ and $Q$ is $(-1, 4)$.

---

### Example 2: Finding a Parameter from the Slope of the Chord of Contact (Easy)

From the point $(4, k)$, two tangents are drawn to the parabola $y^2 = 12x$. If the slope of the chord of contact is $3$, find the value of $k$.

**Idea / Strategy:** Write the equation of the chord of contact from $(4, k)$ using $T = 0$, express it in slope-intercept form $y = mx + c$, and equate the slope to $3$.

**Step 1: Identify $2a$.**
Comparing $y^2 = 12x$ with $y^2 = 4ax$, we get $4a = 12 \implies 2a = 6$.

**Step 2: Write the chord of contact from $(x_1, y_1) = (4, k)$.**
Using $T = 0$:

$$
yk = 6(x + 4)
$$

For $k \neq 0$, dividing by $k$ gives:

$$
y = \frac{6}{k}x + \frac{24}{k}
$$

**Step 3: Equate the slope to $3$.**

$$
\frac{6}{k} = 3 \implies k = 2
$$

**Domain Note:** Algebraically, the polar/chord-of-contact formula $T = 0$ yields $k = 2$. (Geometrically, at $(4, 2)$, $S_1 = 2^2 - 12(4) = -44 < 0$, so the tangents from $(4, 2)$ are imaginary, though the chord-of-contact line itself is real and has slope $3$.)

**Answer:** $k = 2$.

---

### Example 3: Locus of Intersection of Tangents When the Chord Passes Through a Fixed Point (JEE Level)

$TP$ and $TQ$ are tangents to the parabola $y^2 = 8x$ at $P$ and $Q$ respectively. If the chord $PQ$ passes through the point $(-2, 3)$ and the locus of point $T$ is $y = mx + c$, find $(m + c)$.

**Idea / Strategy:** Use the parametric coordinates of $P$ and $Q$ along with the intersection point $T$ of their tangents or equivalently, recognize that $PQ$ is the chord of contact of $T(h, k)$ and impose the condition that $PQ$ passes through $(-2, 3)$.

**Step 1: Set up parametric coordinates and $T(h, k)$.**
For $y^2 = 8x$, we have $4a = 8 \implies a = 2$. Let $P = (2t_1^2, 4t_1)$ and $Q = (2t_2^2, 4t_2)$.
The tangents at $P$ and $Q$ intersect at $T(h, k) = (2t_1 t_2, 2(t_1 + t_2))$, so:

$$
\frac{h}{2} = t_1 t_2 \quad \text{and} \quad \frac{k}{2} = t_1 + t_2
$$

**Step 2: Write the equation of chord $PQ$.**
Using the two-point form between $P(2t_1^2, 4t_1)$ and $Q(2t_2^2, 4t_2)$:

$$
y - 4t_1 = \frac{4(t_2 - t_1)}{2(t_2^2 - t_1^2)}(x - 2t_1^2)
$$

Factoring $t_2^2 - t_1^2 = (t_2 - t_1)(t_2 + t_1)$ (since $P$ and $Q$ are distinct, $t_2 \neq t_1$):

$$
y - 4t_1 = \frac{2}{t_1 + t_2}(x - 2t_1^2)
$$

Cross-multiplying:

$$
(t_1 + t_2)y - 4t_1^2 - 4t_1 t_2 = 2x - 4t_1^2
$$

$$
(t_1 + t_2)y - 2x = 4t_1 t_2
$$

**Step 3: Substitute $h$ and $k$ and pass through $(-2, 3)$.**
Replacing $t_1 + t_2 = \frac{k}{2}$ and $t_1 t_2 = \frac{h}{2}$:

$$
\frac{k}{2}y - 2x = 2h \implies ky = 4(x + h)
$$

(Notice this is simply $T = 0$ for $T(h, k)$!) Since $PQ$ passes through $(-2, 3)$, substitute $x = -2$ and $y = 3$:

$$
3k = 4(-2 + h) \implies 3k = 4h - 8
$$

**Step 4: Find the locus and $(m + c)$.**
Replacing $(h, k)$ with $(x, y)$:

$$
3y = 4x - 8 \implies y = \frac{4}{3}x - \frac{8}{3}
$$

Comparing with $y = mx + c$, we get $m = \frac{4}{3}$ and $c = -\frac{8}{3}$. Therefore:

$$
m + c = \frac{4}{3} - \frac{8}{3} = -\frac{4}{3}
$$

**Answer:** $m + c = -\frac{4}{3}$.

---

## Chord with a Given Midpoint

Suppose we know the midpoint $(h, k)$ of a chord $AB$ of the parabola $y^2 = 4ax$, and we want the equation of that chord. For any conic, the equation of a chord bisected at $(h, k)$ is given by:

$$
T = S_1
$$

For the standard parabola $y^2 = 4ax$, this becomes:

$$
ky - 2a(x + h) = k^2 - 4ah
$$

Moreover, the slope of this chord is:

$$
m = \frac{2a}{k} \quad (k \neq 0)
$$

Notice a remarkable fact: the slope of a chord in $y^2 = 4ax$ depends **only on the $y$-coordinate $k$ of its midpoint**, not on $h$! That means all parallel chords of a parabola have their midpoints lying on a single horizontal line $y = k$ (parallel to the axis).

### Step-by-Step Proof

Let $A(x_1, y_1)$ and $B(x_2, y_2)$ be the endpoints of the chord on $y^2 = 4ax$, and let $(h, k)$ be its midpoint. Then:

$$
h = \frac{x_1 + x_2}{2}, \qquad k = \frac{y_1 + y_2}{2} \implies y_1 + y_2 = 2k
$$

1. Since $A$ and $B$ lie on the parabola $y^2 = 4ax$:

$$
y_1^2 = 4ax_1 \quad \text{and} \quad y_2^2 = 4ax_2
$$

2. Subtracting the second equation from the first:

$$
y_1^2 - y_2^2 = 4a(x_1 - x_2)
$$

$$
(y_1 - y_2)(y_1 + y_2) = 4a(x_1 - x_2)
$$

3. Assuming $x_1 \neq x_2$ (which holds whenever $k \neq 0$), divide both sides by $(x_1 - x_2)(y_1 + y_2)$ to get the slope $m$ of $AB$:

$$
m = \frac{y_1 - y_2}{x_1 - x_2} = \frac{4a}{y_1 + y_2} = \frac{4a}{2k} = \frac{2a}{k}
$$

   *(Parametric check: If $A = (at_1^2, 2at_1)$ and $B = (at_2^2, 2at_2)$, then $2k = 2a(t_1 + t_2) \implies t_1 + t_2 = \frac{k}{a}$, and $m_{AB} = \frac{2}{t_1 + t_2} = \frac{2a}{k}$.)*

4. Using point-slope form through $(h, k)$:

$$
y - k = \frac{2a}{k}(x - h)
$$

$$
ky - k^2 = 2ax - 2ah
$$

5. Subtracting $2ah$ from both sides to match the $T = S_1$ structure:

$$
ky - 2a(x + h) = k^2 - 4ah
$$

**Domain Check:** A real chord with midpoint $(h, k)$ exists if and only if $(h, k)$ lies **inside** the parabola, i.e., $S_1 = k^2 - 4ah < 0$. If $k = 0$, the chord is vertical ($x = h$) with $h > 0$.

---

### Example 4: Finding the Equation of a Chord with Given Midpoint (Easy)

For the parabola $y^2 = 8x$, find the equation of the chord whose midpoint is $(2, -3)$.

**Idea / Strategy:** We can either use the slope formula $m = \frac{2a}{k}$ with point-slope form, or apply $T = S_1$ directly. Both are fast let us verify both give the exact same line.

**Step 1: Identify $a$ and $(h, k)$, and check the domain.**
Here $4a = 8 \implies a = 2$ (so $2a = 4$), and $(h, k) = (2, -3)$.
Domain check: $S_1 = (-3)^2 - 8(2) = 9 - 16 = -7 < 0$, so $(2, -3)$ lies inside the parabola and a real chord exists.

**Step 2: Method 1 (Using Slope $m = \frac{2a}{k}$).**

$$
m = \frac{4}{-3} = -\frac{4}{3}
$$

Using point-slope form at $(2, -3)$:

$$
y + 3 = -\frac{4}{3}(x - 2) \implies 3y + 9 = -4x + 8 \implies 4x + 3y + 1 = 0
$$

**Step 3: Method 2 (Using $T = S_1$).**
With $T = yk - 2a(x + h)$ and $S_1 = k^2 - 4ah$:

$$
y(-3) - 4(x + 2) = (-3)^2 - 8(2)
$$

$$
-3y - 4x - 8 = 9 - 16 = -7
$$

$$
4x + 3y + 1 = 0
$$

**Answer:** The equation of the chord is $4x + 3y + 1 = 0$.

---

### Example 5: Finding the Midpoint of a Given Chord (Medium)

Find the midpoint of the chord $4x + 3y + 1 = 0$ of the parabola $y^2 = 8x$.

**Idea / Strategy:** Let the midpoint be $(h, k)$. Find $k$ immediately from the slope relation $m = \frac{2a}{k}$, and then find $h$ because $(h, k)$ must lie on the given line. (Alternatively, write $T = S_1$ and compare coefficients.)

**Step 1: Find $k$ using the slope.**
For $y^2 = 8x$, $4a = 8 \implies 2a = 4$.
The slope of $4x + 3y + 1 = 0$ is $m = -\frac{4}{3}$.
Equating this to $\frac{2a}{k}$:

$$
-\frac{4}{3} = \frac{4}{k} \implies k = -3
$$

**Step 2: Find $h$ using the line equation.**
Since $(h, k)$ lies on $4x + 3y + 1 = 0$:

$$
4h + 3(-3) + 1 = 0 \implies 4h - 8 = 0 \implies h = 2
$$

**Step 3: Verify with $T = S_1$ (Alternative Check).**
Writing $T = S_1$ for $(h, k)$:

$$
ky - 4(x + h) = k^2 - 8h \implies 4x - ky + (k^2 - 4h) = 0
$$

Comparing with $4x + 3y + 1 = 0$:

$$
-k = 3 \implies k = -3, \qquad k^2 - 4h = 1 \implies 9 - 4h = 1 \implies h = 2
$$

**Answer:** The midpoint of the chord is $(2, -3)$.

---

## Geometric Properties of Chords and Tangents

Two high-yield JEE properties connect chords, tangents, and focal chords:

### Property 1: Line Joining Midpoint of a Chord and Intersection of Endpoint Tangents

The line joining the **midpoint $M$ of any chord $PQ$** and the **point of intersection $T$ of the tangents at $P$ and $Q$** is always **parallel to the axis of the parabola**.

**Proof (for $y^2 = 4ax$):**
Let $P = (at_1^2, 2at_1)$ and $Q = (at_2^2, 2at_2)$.
- The midpoint $M$ of $PQ$ is $\left(\frac{a(t_1^2 + t_2^2)}{2}, a(t_1 + t_2)\right)$.
- The intersection $T$ of the tangents at $P$ and $Q$ is $(at_1 t_2, a(t_1 + t_2))$.

Both $M$ and $T$ have the **exact same $y$-coordinate** $a(t_1 + t_2)$. Therefore, the line $MT$ is horizontal, which means it is parallel to the $x$-axis (the axis of $y^2 = 4ax$). Because parallelism is preserved under rotation and translation, this property holds for **any parabola**, regardless of orientation.

### Property 2: Circle on a Focal Chord as Diameter

In any parabola, the circle described on any **focal chord** as diameter **touches the directrix** of the parabola. (Similarly, the circle described on any focal length $PS$ as diameter touches the tangent at the vertex.)

---

### Example 6: Slope of the Directrix from Chord Endpoints and Tangent Intersection (Medium)

A parabola passes through $(1, 2)$ and $(3, 4)$. The tangents drawn at these points intersect at $(-6, 8)$. Find the slope of the directrix of the parabola.

**Idea / Strategy:** We are not given the equation of the parabola and we do not need it! The line joining the midpoint of the chord through $(1, 2)$ and $(3, 4)$ to the tangent intersection $(-6, 8)$ gives the direction of the axis, and the directrix is perpendicular to the axis.

**Step 1: Find the midpoint $M$ of the chord.**

$$
M = \left(\frac{1 + 3}{2}, \frac{2 + 4}{2}\right) = (2, 3)
$$

**Step 2: Find the slope of the axis.**
The line joining $M(2, 3)$ and $T(-6, 8)$ is parallel to the axis of the parabola:

$$
\text{Slope of axis} = \frac{8 - 3}{-6 - 2} = -\frac{5}{8}
$$

**Step 3: Find the slope of the directrix.**
Since the directrix is perpendicular to the axis of the parabola:

$$
\text{Slope of directrix} = -\frac{1}{-5/8} = \frac{8}{5}
$$

**Answer:** The slope of the directrix is $\frac{8}{5}$.

---

### Example 7: Focal Chord Tangent to a Given Circle (JEE Level)

The focal chord to $y^2 = 64x$ is tangent to $(x - 4)^2 + (y - 2)^2 = 4$. Find the possible values of the slope of this chord.

**Idea / Strategy:** Write the equation of a focal chord of $y^2 = 64x$ with slope $m$ passing through its focus $(a, 0)$, then set the perpendicular distance from the circle's center to this line equal to the circle's radius.

**Step 1: Find the focus of $y^2 = 64x$.**
Comparing with $y^2 = 4ax$, we have $4a = 64 \implies a = 16$. Thus the focus is $S(16, 0)$.

**Step 2: Write the equation of the focal chord with slope $m$.**

$$
y - 0 = m(x - 16) \implies mx - y - 16m = 0
$$

**Step 3: Apply the tangency condition to $(x - 4)^2 + (y - 2)^2 = 4$.**
The circle has center $C(4, 2)$ and radius $r = \sqrt{4} = 2$.
For the line to be tangent to the circle, the perpendicular distance from $C(4, 2)$ to $mx - y - 16m = 0$ must equal $2$:

$$
\frac{|4m - 2 - 16m|}{\sqrt{m^2 + (-1)^2}} = 2
$$

$$
\frac{|-12m - 2|}{\sqrt{1 + m^2}} = 2
$$

**Step 4: Solve for $m$.**
Squaring both sides:

$$
(-12m - 2)^2 = 4(1 + m^2)
$$

$$
144m^2 + 48m + 4 = 4 + 4m^2
$$

$$
140m^2 + 48m = 0
$$

$$
4m(35m + 12) = 0
$$

Thus:

$$
m = 0 \quad \text{or} \quad m = -\frac{12}{35}
$$

**Edge-Case Check:** When $m = 0$, the focal chord is $y = 0$ (the axis of the parabola), whose distance from $(4, 2)$ is $|2| = 2 = r$, so $m = 0$ is indeed valid.

**Answer:** The possible values of the slope are $0$ and $-\frac{12}{35}$.

---

## Reflection Property of a Parabolic Mirror

For a parabolic mirror:
1. If an **incident ray is parallel to the axis** of the parabola, the **reflected ray passes through the focus** and **vice versa** (if an incident ray passes through the focus, the reflected ray is parallel to the axis of the parabola).
2. The **normal** at any point $P$ on the parabola **bisects the angle** between the focal radius $PS$ (joining $P$ to the focus) and the line passing through $P$ perpendicular to the directrix (which is parallel to the axis).

### Step-by-Step Proof

Consider the standard parabola $y^2 = 4ax$ with focus $S(a, 0)$ and directrix $x + a = 0$. Let $P(at^2, 2at)$ be any point on the parabola ($t \neq 0$).

1. The equation of the tangent at $P$ is:

$$
ty = x + at^2
$$

   It meets the axis ($y = 0$) at $T(-at^2, 0)$.

2. Compute the distance $ST$:

$$
ST = a - (-at^2) = a(1 + t^2)
$$

3. By the focal-distance property $PS = PM$ (where $PM$ is the perpendicular from $P$ to the directrix $x = -a$):

$$
SP = at^2 + a = a(1 + t^2)
$$

4. Since $ST = SP$, $\triangle SPT$ is isosceles, so:

$$
\angle STP = \angle SPT = \theta
$$

5. Let the line through $P$ perpendicular to the directrix (parallel to the $x$-axis) be extended to the right. By corresponding angles with the $x$-axis, the tangent at $P$ makes the same angle $\theta$ with this horizontal line.
6. Since the normal at $P$ is perpendicular to the tangent at $P$, the normal makes an angle $90^\circ - \theta$ with $SP$ and also an angle $90^\circ - \theta$ with the horizontal line through $P$.
7. Thus, the normal bisects the angle between $SP$ and the line through $P$ perpendicular to the directrix. By the law of reflection (angle of incidence $=$ angle of reflection with respect to the normal), any ray parallel to the axis reflects through the focus $S$, and any ray through $S$ reflects parallel to the axis.

---

### Example 8: Two Parallel Incident Rays on a Parabolic Mirror (JEE Level)

A parabolic mirror is kept along $y^2 = 4x$, and two light rays parallel to its axis are reflected along one straight line. If one of the incident light rays is at a distance of $3$ units from the axis, find the distance of the other incident ray from the axis.

**Idea / Strategy:** Both incident rays are parallel to the axis, so after reflection both pass through the focus $S(1, 0)$. Since they are reflected along the *same* straight line, the line joining their points of incidence $A$ and $B$ must be a focal chord!

**Step 1: Find the focus of $y^2 = 4x$.**
Comparing with $y^2 = 4ax$, we get $4a = 4 \implies a = 1$, so the focus is $S(1, 0)$.

**Step 2: Locate the first point of incidence $A$.**
Let the first ray strike the parabola at $A(t^2, 2t)$ (using $a = 1$). Since this ray is parallel to the axis ($y = 0$) and at a distance of $3$ units from it:

$$
2t = 3 \implies t = \frac{3}{2}
$$

(Taking $A$ in the first quadrant; by symmetry, $t = -\frac{3}{2}$ gives the exact same final distance.)

**Step 3: Locate the second point of incidence $B$.**
Because both reflected rays travel along the same straight line through $S(1, 0)$, $AB$ is a focal chord. For a focal chord of $y^2 = 4x$, the parameters satisfy $t_1 t_2 = -1$, so the parameter of $B$ is $-\frac{1}{t}$ and its coordinates are:

$$
B = \left(\frac{1}{t^2}, -\frac{2}{t}\right)
$$

**Step 4: Find the distance of the second incident ray from the axis.**
The second ray is also parallel to the $x$-axis, so its distance from the axis is $|y_B|$:

$$
\text{Distance} = \left|-\frac{2}{t}\right| = \frac{2}{3/2} = \frac{4}{3} \text{ units}
$$

**Answer:** The distance of the other incident ray from the axis is $\frac{4}{3}$ units.

---

![Reflection property of a parabola showing parallel rays converging at the focus](assets/parabola-reflection.webp)
*Figure: Incoming rays parallel to the axis of a parabola reflect off the curve and converge at the focus.*

## Quick Formula Summary

| Concept | Formula (for $y^2 = 4ax$) | Condition / Domain |
| :--- | :--- | :--- |
| Chord of contact from $T(x_1, y_1)$ | $T = 0 \implies y y_1 = 2a(x + x_1)$ | $T$ outside parabola: $y_1^2 - 4ax_1 > 0$ |
| Chord with midpoint $(h, k)$ | $T = S_1 \implies ky - 2a(x + h) = k^2 - 4ah$ | $(h, k)$ inside parabola: $k^2 - 4ah < 0$ |
| Slope of chord with midpoint $(h, k)$ | $m = \frac{2a}{k}$ | $k \neq 0$ (if $k = 0$, chord is vertical $x = h$, $h > 0$) |
| Line joining chord midpoint $M$ and tangent intersection $T$ | Parallel to axis of parabola | Holds for any parabola |
| Circle on focal chord as diameter | Touches the directrix | Holds for any focal chord |
| Reflection property | Ray parallel to axis reflects through focus (and vice versa); normal bisects angle between focal radius and perpendicular to directrix | Holds at every point on the parabola |

---

## Common Mistakes and JEE Traps

1. **Confusing $T = 0$ with $T = S_1$:**
   - **Wrong:** Using $T = 0$ when given the midpoint of a chord, or using $T = S_1$ for a chord of contact.
   - **Right:** Use $T = 0$ for a tangent (point on the curve) or a chord of contact (point outside the curve). Use $T = S_1$ **only** when $(h, k)$ is the **midpoint** of the chord.

2. **Forgetting the Domain Check for Midpoint Chords:**
   - **Wrong:** Assuming any point $(h, k)$ can be the midpoint of a real chord of $y^2 = 4ax$.
   - **Right:** Always check $S_1 = k^2 - 4ah < 0$. If $S_1 \ge 0$, no real chord bisected at $(h, k)$ exists.

3. **Writing $m = \frac{4a}{k}$ Instead of $m = \frac{2a}{k}$:**
   - **Wrong:** Forgetting that $y_1 + y_2 = 2k$ (not $k$), which leads to $m = \frac{4a}{k}$.
   - **Right:** Since $k = \frac{y_1 + y_2}{2}$, we have $y_1 + y_2 = 2k$, so $m = \frac{4a}{2k} = \frac{2a}{k}$.

4. **Missing $m = 0$ When Squaring in Circle-Tangency Problems:**
   - **Wrong:** Cancelling $m$ from $140m^2 + 48m = 0$ and reporting only $m = -\frac{12}{35}$.
   - **Right:** Always factor out $m$ instead of dividing by it $m = 0$ (the axis itself) can be a valid focal chord!

---

## Quick Check (Try It Yourself)

1. Find the equation of the chord of contact of tangents drawn from $(-2, 5)$ to the parabola $y^2 = 10x$.

<details>
<summary>Show Answer & Explanation</summary>

Here $4a = 10 \implies 2a = 5$, and $(x_1, y_1) = (-2, 5)$.

Domain check: $S_1 = 5^2 - 10(-2) = 25 + 20 = 45 > 0$, so $(-2, 5)$ lies outside the parabola.

Using $T = 0$:

$$y(5) = 5(x - 2) \implies 5y = 5x - 10 \implies x - y - 2 = 0$$

</details>

2. Find the equation of the chord of the parabola $y^2 = 12x$ whose midpoint is $(4, -3)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $4a = 12 \implies 2a = 6$, and $(h, k) = (4, -3)$.

Domain check: $S_1 = (-3)^2 - 12(4) = 9 - 48 = -39 < 0$, so $(4, -3)$ lies inside the parabola.

Using $T = S_1$:

$$y(-3) - 6(x + 4) = (-3)^2 - 12(4)$$

$$-3y - 6x - 24 = -39$$

$$6x + 3y - 15 = 0 \implies 2x + y - 5 = 0$$

</details>

3. A parabola passes through $(2, 6)$ and $(6, 2)$, and the tangents at these points meet at $(-1, -5)$. Find the slope of the directrix of the parabola.

<details>
<summary>Show Answer & Explanation</summary>

The midpoint of the chord joining $(2, 6)$ and $(6, 2)$ is:

$$M = \left(\frac{2 + 6}{2}, \frac{6 + 2}{2}\right) = (4, 4)$$

The line joining $M(4, 4)$ and the tangent intersection $T(-1, -5)$ is parallel to the axis of the parabola:

$$\text{Slope of axis} = \frac{-5 - 4}{-1 - 4} = \frac{-9}{-5} = \frac{9}{5}$$

Since the directrix is perpendicular to the axis:

$$\text{Slope of directrix} = -\frac{5}{9}$$

</details>

