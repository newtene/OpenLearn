# Horizontal Projection and Projection from a Tower

## Introduction

Have you ever watched water pour horizontally out of a rooftop pipe, or seen a stunt rider launch straight off the edge of a cliff? Even though the motion begins purely sideways, gravity immediately pulls the object downward, bending its path into a smooth curve until it hits the ground.

Think of this motion like walking straight across a moving escalator that is also dropping straight down beneath your feet: your sideways pace stays steady, while your downward drop speeds up every second. Because horizontal and vertical motions do not interfere with each other, we can analyze any throw from a cliff, rooftop, or tower by splitting it into two simple one-dimensional problems.

Before starting this lesson, you should be comfortable with:
- Resolving a velocity vector into horizontal ($x$) and vertical ($y$) components using $\sin\theta$ and $\cos\theta$.
- The three constant-acceleration kinematic equations in one dimension ($v = u + at$, $s = ut + \frac{1}{2}at^2$, and $v^2 = u^2 + 2as$).

---

## Horizontal Projection from a Height

When a projectile is thrown parallel to the horizontal from a point $O$ at height $h$ above the ground with initial speed $u$, its motion takes place in a vertical plane under uniform gravity. We place the origin $O(0, 0)$ at the point of projection, take the horizontal direction of launch as $+x$, and take vertically upward as $+y$.

![Diagram of horizontal projectile motion from an elevated height showing initial horizontal velocity and parabolic trajectory](assets/horizontal-projectile-motion-svg.webp)
*Figure: Horizontal projection from an elevated height: constant horizontal velocity combines with downward gravitational acceleration to trace a parabolic path.*

Because there is no horizontal force acting on the projectile (neglecting air resistance), its horizontal acceleration is zero and its horizontal velocity never changes. Meanwhile, gravity acts purely downward, giving the projectile a constant vertical acceleration of magnitude $g$ downward starting from zero initial vertical speed.

| Quantity | Horizontal Direction ($x$) | Vertical Direction ($y$) |
| :--- | :--- | :--- |
| Initial velocity | $u_x = u$ | $u_y = 0$ |
| Acceleration | $a_x = 0$ | $a_y = -g$ |

### Time of Flight

The time of flight $t$ is the total time taken by the projectile to reach the ground. Since the projectile starts at $y = 0$ and lands at $y = -h$, its vertical displacement is $S_y = -h$.

Applying $S_y = u_y t + \frac{1}{2}a_y t^2$ along the vertical direction:

$$
-h = 0 \cdot t + \frac{1}{2}(-g)t^2
$$

$$
h = \frac{1}{2}gt^2
$$

$$
t = \sqrt{\frac{2h}{g}}
$$

Notice that $t$ depends **only** on the height $h$ and $g$ a ball thrown horizontally at $50\text{ m/s}$ and a ball dropped from rest from the same height hit the ground at the exact same instant.

### Horizontal Range

The horizontal range $R$ is the horizontal distance covered by the projectile from the base of the cliff or tower to the landing point on the ground. Since $a_x = 0$, the horizontal velocity remains constant at $u_x = u$ throughout the flight.

$$
R = u_x \cdot t
$$

$$
R = u\sqrt{\frac{2h}{g}}
$$

### Velocity at a General Point $P(x, y)$

At any instant $t$ before landing, the projectile's velocity vector $\vec{v}$ has two perpendicular components. The horizontal component stays constant, while the vertical component grows linearly downward:

$$
v_x = u
$$

$$
v_y = 0 + (-g)t = -gt
$$

In magnitude, $v_y$ is $gt$ downward. Combining the two perpendicular components gives the speed $v$ at time $t$:

$$
v = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2 + g^2t^2}
$$

If the velocity vector makes an angle $\theta$ below the horizontal at this instant, its direction is given by:

$$
\tan\theta = \frac{|v_y|}{v_x} = \frac{gt}{u}
$$

### Impact Velocity on the Ground

Just before the projectile strikes the ground after falling through a vertical height $h$, its horizontal velocity is still $v_x = u$. To find the vertical component $v_y$ at impact, we apply $v_y^2 = u_y^2 + 2a_y S_y$ with $u_y = 0$, $a_y = -g$, and $S_y = -h$:

$$
v_y^2 = 0^2 - 2g(-h) = 2gh
$$

$$
|v_y| = \sqrt{2gh}
$$

Combining $v_x$ and $v_y$ gives the impact speed on the ground:

$$
v = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2 + 2gh}
$$

### Equation of Trajectory

The trajectory is the path traced by the projectile, expressed as a direct relation between $y$ and $x$ without time $t$. After time $t$, the coordinates are:

$$
x = ut
$$

$$
y = -\frac{1}{2}gt^2
$$

From the first equation, $t = \frac{x}{u}$. Substituting this into the second equation eliminates $t$:

$$
y = -\frac{1}{2}g\left(\frac{x}{u}\right)^2 = -\frac{g x^2}{2u^2}
$$

Because $y$ is proportional to $-x^2$, the path of a horizontally projected body is a downward-opening parabola with its vertex at the launch point.

---

## Projection from a Tower

When a projectile is launched from the top $A$ of a tower of height $h$ and lands at point $B$ on the ground, there are three standard launch geometries. In all three cases, taking the launch point $A$ as the origin gives $S_y = -h$ at the ground, $a_x = 0$, and $a_y = -g$.

![Trajectory of a projectile launched at an angle above the horizontal from an elevated height showing launch speed, angle, and horizontal range](assets/projectile-from-tower-range-svg.webp)
*Figure: Projection at an angle above the horizontal from an elevated height, illustrating the launch angle and horizontal range on the ground.*

```mermaid
flowchart TD
    A["Launch from Tower Top (Height h)"] --> B["Case (i): Horizontal (θ = 0°)"]
    A --> C["Case (ii): Above Horizontal (+θ)"]
    A --> D["Case (iii): Below Horizontal (-θ)"]
    B --> B1["u_x = u, u_y = 0"]
    C --> C1["u_x = u cos θ, u_y = +u sin θ"]
    D --> D1["u_x = u cos θ, u_y = -u sin θ"]
```

### Case (i): Horizontal Projection

This is the special case $\theta = 0^\circ$ derived in the previous section:
- $u_x = u$, $u_y = 0$, $a_y = -g$
- Time of flight: $T = \sqrt{\frac{2h}{g}}$
- Horizontal range: $R = u\sqrt{\frac{2h}{g}}$
- Impact speed: $v_B = \sqrt{u^2 + 2gh}$

### Case (ii): Projection at Angle $\theta$ Above the Horizontal

Here the projectile is launched upward and forward from point $A$ with speed $u$ at an angle $\theta$ above the horizontal. It rises to a peak above the tower, then falls past the tower's height to strike the ground at $B$.

- Initial components: $u_x = u\cos\theta$, $u_y = +u\sin\theta$, $a_y = -g$.

To find the time of flight $T$, apply $S_y = u_y t + \frac{1}{2}a_y t^2$ between $A$ and $B$ with $S_y = -h$:

$$
-h = (u\sin\theta)T - \frac{1}{2}gT^2
$$

Solving this quadratic equation gives the positive time of flight $T$. Once $T$ is known, the horizontal range is:

$$
R = u_x T = (u\cos\theta)T
$$

For the impact speed $v_B$ at the ground, we use $v_y^2 = u_y^2 + 2a_y S_y$:

$$
v_y^2 = (u\sin\theta)^2 + 2(-g)(-h) = u^2\sin^2\theta + 2gh
$$

Since $v_x = u\cos\theta$:

$$
v_B = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2\cos^2\theta + u^2\sin^2\theta + 2gh} = \sqrt{u^2 + 2gh}
$$

### Case (iii): Projection at Angle $\theta$ Below the Horizontal

Here the projectile is aimed downward and forward from point $A$ at an angle $\theta$ below the horizontal.

- Initial components: $u_x = u\cos\theta$, $u_y = -u\sin\theta$, $a_y = -g$.

Applying $S_y = u_y t + \frac{1}{2}a_y t^2$ between $A$ and $B$ with $S_y = -h$:

$$
-h = (-u\sin\theta)T - \frac{1}{2}gT^2
$$

Multiplying both sides by $-1$ gives:

$$
h = (u\sin\theta)T + \frac{1}{2}gT^2
$$

Solving this quadratic equation yields the time of flight $T$, and the horizontal range is again:

$$
R = u_x T = (u\cos\theta)T
$$

For the impact speed $v_B$, we find $v_y^2$:

$$
v_y^2 = (-u\sin\theta)^2 + 2(-g)(-h) = u^2\sin^2\theta + 2gh
$$

Combining with $v_x = u\cos\theta$:

$$
v_B = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2 + 2gh}
$$

Notice a remarkable result: across **all three cases**, the impact speed $v_B = \sqrt{u^2 + 2gh}$ is identical and depends only on $u$, $g$, and $h$ not on the launch angle $\theta$.

---

## Worked Examples

### Example 1: Motorcycle Stunt Rider Off a Cliff

A motorcycle stunt rider rides off the edge of a cliff. Just at the edge, his velocity is horizontal with magnitude $v_0 = 9.0\text{ m/s}$. Find the motorcycle's position, distance from the edge of the cliff, and speed after $t = 0.50\text{ s}$. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Place the origin $(0, 0)$ at the cliff edge. Use horizontal projection equations $x = v_0 t$ and $y = -\frac{1}{2}gt^2$ to find the coordinates, then use the Pythagorean theorem for distance $r$ and speed $v$.

1. **Position $(x, y)$ at $t = 0.50\text{ s}$:**

$$
x = v_0 t = (9.0\text{ m/s})(0.50\text{ s}) = 4.5\text{ m} = \frac{9}{2}\text{ m}
$$

$$
y = -\frac{1}{2}gt^2 = -\frac{1}{2}(10\text{ m/s}^2)(0.50\text{ s})^2 = -\frac{5}{4}\text{ m} = -1.25\text{ m}
$$

The negative sign on $y$ confirms the motorcycle is $1.25\text{ m}$ below the cliff edge.

2. **Distance from the cliff edge ($r$):**

$$
r = \sqrt{x^2 + y^2} = \sqrt{\left(\frac{9}{2}\right)^2 + \left(-\frac{5}{4}\right)^2} = \sqrt{\frac{81}{4} + \frac{25}{16}} = \frac{\sqrt{349}}{4}\text{ m}
$$

3. **Velocity components and speed ($v$):**

$$
v_x = v_0 = 9.0\text{ m/s}
$$

$$
v_y = -gt = -(10\text{ m/s}^2)(0.50\text{ s}) = -5.0\text{ m/s}
$$

$$
v = \sqrt{v_x^2 + v_y^2} = \sqrt{(9.0)^2 + (-5.0)^2} = \sqrt{81 + 25} = \sqrt{106}\text{ m/s}
$$

---

### Example 2: Finding Tower Height from Horizontal Range

A ball is thrown from the top of a tower with an initial velocity of $10\text{ m/s}$ at an angle of $37^\circ$ above the horizontal. It hits the ground at a distance of $16\text{ m}$ from the base of the tower. Calculate the height $h$ of the tower. (Take $g = 10\text{ m/s}^2$, $\cos 37^\circ = \frac{4}{5}$, $\sin 37^\circ = \frac{3}{5}$.)

**Idea / Strategy:** Use the horizontal motion first to find the time of flight $t$ from the given range $16\text{ m}$, then substitute $t$ into the vertical displacement equation $-h = u_y t - \frac{1}{2}gt^2$.

1. **Resolve initial velocity:**

$$
u_x = 10\cos 37^\circ = 10 \times \frac{4}{5} = 8\text{ m/s}
$$

$$
u_y = 10\sin 37^\circ = 10 \times \frac{3}{5} = 6\text{ m/s}
$$

2. **Find time of flight $t$ from horizontal displacement $S_x = 16\text{ m}$:**

$$
S_x = u_x t \implies 16 = 8t \implies t = 2\text{ s}
$$

3. **Find tower height $h$ from vertical displacement:**

$$
-h = u_y t - \frac{1}{2}gt^2
$$

$$
-h = (6)(2) - \frac{1}{2}(10)(2)^2 = 12 - 20 = -8\text{ m}
$$

$$
h = 8\text{ m}
$$

---

### Example 3: Stone Projected Above Horizontal from an 11 m Tower

From the top of an $11\text{ m}$ high tower, a stone is projected with speed $10\text{ m/s}$ at an angle of $37^\circ$ above the horizontal. Find: (1) speed after $2\text{ s}$, (2) time of flight, (3) horizontal range, (4) maximum height attained above the ground, and (5) speed just before striking the ground. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Break the initial velocity into $u_x = 8\text{ m/s}$ and $u_y = 6\text{ m/s}$, then apply Case (ii) equations step by step.

1. **Speed after $2\text{ s}$:**

$$
v_x = u_x = 8\text{ m/s}
$$

$$
v_y = u_y + a_y t = 6 - 10(2) = -14\text{ m/s}
$$

$$
\vec{v} = 8\hat{i} - 14\hat{j}\text{ m/s}
$$

$$
v = \sqrt{8^2 + (-14)^2} = \sqrt{64 + 196} = \sqrt{260} = 2\sqrt{65}\text{ m/s}
$$

2. **Time of flight ($T$):** Using $S_y = u_y T + \frac{1}{2}a_y T^2$ with $S_y = -11\text{ m}$:

$$
-11 = 6T + \frac{1}{2}(-10)T^2
$$

$$
5T^2 - 6T - 11 = 0
$$

$$
(T + 1)(5T - 11) = 0
$$

Since $T > 0$, we get:

$$
T = \frac{11}{5}\text{ s} = 2.2\text{ s}
$$

3. **Horizontal range ($R$):**

$$
R = u_x T = 8 \times \frac{11}{5} = \frac{88}{5}\text{ m} = 17.6\text{ m}
$$

4. **Maximum height above the ground:** First find the maximum height $h_{\text{above}}$ reached above the tower top (where $v_y = 0$):

$$
h_{\text{above}} = \frac{u_y^2}{2g} = \frac{6^2}{2 \times 10} = \frac{36}{20} = 1.8\text{ m}
$$

Adding the tower height gives the maximum height above the ground:

$$
H_{\text{max}} = 11 + 1.8 = 12.8\text{ m}
$$

5. **Speed just before striking the ground ($v$):**

$$
v = \sqrt{u^2 + 2gh} = \sqrt{10^2 + 2(10)(11)} = \sqrt{100 + 220} = \sqrt{320} = 8\sqrt{5}\text{ m/s}
$$

---

### Example 4: Stone Projected Below Horizontal from an 11 m Tower

From the top of an $11\text{ m}$ high tower, a stone is projected with speed $10\text{ m/s}$ at an angle of $37^\circ$ **below** the horizontal. Find: (1) time of flight, (2) horizontal range, and (3) speed just before striking the ground. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Apply Case (iii) with $u_x = 10\cos 37^\circ = 8\text{ m/s}$ and $u_y = -10\sin 37^\circ = -6\text{ m/s}$. Notice the downward vertical component makes the stone reach the ground much faster than in Example 3.

1. **Time of flight ($T$):** Using $h = (u\sin\theta)T + \frac{1}{2}gT^2$ (from $-11 = -6T - 5T^2$):

$$
11 = 6T + 5T^2
$$

$$
5T^2 + 6T - 11 = 0
$$

$$
(5T + 11)(T - 1) = 0
$$

Since $T > 0$:

$$
T = 1\text{ s}
$$

2. **Horizontal range ($R$):**

$$
R = u_x T = 8 \times 1 = 8\text{ m}
$$

3. **Speed just before striking the ground ($v_B$):**

$$
v_B = \sqrt{u^2 + 2gh} = \sqrt{10^2 + 2(10)(11)} = \sqrt{320} = 8\sqrt{5}\text{ m/s}
$$

Compare Example 3 and Example 4: throwing at $37^\circ$ below the horizontal cuts the flight time from $2.2\text{ s}$ to $1\text{ s}$ and reduces the range from $17.6\text{ m}$ to $8\text{ m}$, yet the impact speed is $8\sqrt{5}\text{ m/s}$ in both cases.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Horizontal projection: Time of flight | $t = \sqrt{\frac{2h}{g}}$ | Total time to hit ground from height $h$ ($\text{s}$) |
| Horizontal projection: Range | $R = u\sqrt{\frac{2h}{g}}$ | Horizontal distance from tower base ($\text{m}$) |
| Horizontal projection: Velocity at time $t$ | $v = \sqrt{u^2 + g^2t^2}$, $\tan\theta = \frac{gt}{u}$ | Speed ($\text{m/s}$) and angle below horizontal |
| Horizontal projection: Trajectory | $y = -\frac{g x^2}{2u^2}$ | Parabolic path from launch point $(0,0)$ |
| Tower Case (ii) ($+\theta$ above): Time of flight | $-h = (u\sin\theta)T - \frac{1}{2}gT^2$ | Quadratic for $T$ with $S_y = -h$ ($\text{s}$) |
| Tower Case (iii) ($-\theta$ below): Time of flight | $h = (u\sin\theta)T + \frac{1}{2}gT^2$ | Quadratic for $T$ with $u_y = -u\sin\theta$ ($\text{s}$) |
| Tower Case (ii) & (iii): Range | $R = (u\cos\theta)T$ | Horizontal distance from tower base ($\text{m}$) |
| Impact speed on ground (all 3 cases) | $v_B = \sqrt{u^2 + 2gh}$ | Speed just before hitting ground ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the minus sign on vertical displacement $S_y$:**
   - **Wrong:** Writing $+h = u\sin\theta\,T - \frac{1}{2}gT^2$ for upward projection from a tower.
   - **Right:** Taking the launch point as $y = 0$ and upward as $+y$, the ground is at $y = -h$, so $S_y = -h$, giving $-h = u\sin\theta\,T - \frac{1}{2}gT^2$.

2. **Using ground-to-ground formulas ($T = \frac{2u\sin\theta}{g}$, $R = \frac{u^2\sin 2\theta}{g}$) for tower problems:**
   - **Wrong:** Assuming the projectile lands at the same level it was launched from.
   - **Right:** Ground-to-ground formulas only apply when $S_y = 0$. For a tower of height $h$, always use $S_y = -h$ to find $T$ first, then compute $R = (u\cos\theta)T$.

3. **Thinking impact speed depends on the launch angle:**
   - **Wrong:** Expecting a stone thrown downward from a tower to hit the ground faster than one thrown upward at the same speed $u$.
   - **Right:** In all three cases (horizontal, $\theta$ above, $\theta$ below), the impact speed is $v_B = \sqrt{u^2 + 2gh}$, which is independent of $\theta$.

4. **Reporting maximum height above the tower instead of above the ground:**
   - **Wrong:** Giving $h_{\text{above}} = \frac{u^2\sin^2\theta}{2g}$ as the maximum height above the ground.
   - **Right:** Add the tower height $h$ to get $H_{\text{max}} = h + \frac{u^2\sin^2\theta}{2g}$.

---

## Quick Check (Try It Yourself)

1. A stone is thrown horizontally at $15\text{ m/s}$ from the top of a $45\text{ m}$ high cliff. Find its time of flight and horizontal range. (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

The time of flight depends only on the vertical drop $h = 45\text{ m}$:

$$t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \times 45}{10}} = \sqrt{9} = 3\text{ s}$$

The horizontal range is:

$$R = u \cdot t = 15 \times 3 = 45\text{ m}$$

</details>

2. A ball is projected from the top of a $20\text{ m}$ tower with speed $10\text{ m/s}$ at an angle of $30^\circ$ above the horizontal. What is its speed just before striking the ground? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

For any projection from a tower of height $h$ with speed $u$, the impact speed is independent of the launch angle:

$$v_B = \sqrt{u^2 + 2gh} = \sqrt{10^2 + 2(10)(20)} = \sqrt{100 + 400} = \sqrt{500} = 10\sqrt{5}\text{ m/s}$$

</details>

3. A stone is thrown from a $25\text{ m}$ high tower at $10\text{ m/s}$ at an angle of $30^\circ$ below the horizontal. Find the time of flight $T$. (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Using Case (iii) with $h = 25\text{ m}$, $u = 10\text{ m/s}$, $\theta = 30^\circ$, and $g = 10\text{ m/s}^2$:

$$h = (u\sin\theta)T + \frac{1}{2}gT^2$$

$$25 = \left(10 \times \frac{1}{2}\right)T + 5T^2$$

$$5T^2 + 5T - 25 = 0 \implies T^2 + T - 5 = 0$$

Using the quadratic formula and taking the positive root:

$$T = \frac{-1 + \sqrt{1 + 20}}{2} = \frac{\sqrt{21} - 1}{2}\text{ s}$$

</details>

