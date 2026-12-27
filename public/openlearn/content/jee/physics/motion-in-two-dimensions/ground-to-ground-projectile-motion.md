## Introduction

Imagine hitting a cricket ball for a six, kicking a football across a field, or watching a stream of water arc out of a garden hose. In each case, once the object leaves your hand, foot, or nozzle, it travels forward while simultaneously rising and falling under gravity. This curved, two-dimensional motion is called **projectile motion**. Understanding ground-to-ground projectile motion lets you predict where an object will land, how high it will climb, and how long it will stay in the air all from just its launch speed and launch angle.

Before diving in, make sure you are comfortable with:
- One-dimensional kinematic equations under constant acceleration ($v = u + at$, $s = ut + \frac{1}{2}at^2$, $v^2 = u^2 + 2as$).
- Resolving a vector into perpendicular components using $\sin\theta$ and $\cos\theta$.

## What Is a Projectile and What Do We Assume?

Any object given an initial velocity obliquely (at an angle) that subsequently follows a path determined solely by a net constant force gravity in our case is called a **projectile**. A cricket ball hit for a six, a bullet fired from a gun, and a packet dropped from a plane are all projectiles. However, an airplane itself is **not** a projectile, because its engines provide thrust in addition to gravity.

To keep our mathematical model clean and solvable with basic kinematics, we make three standard assumptions:

1. **Constant gravitational force:** We consider only trajectories of sufficiently short range so that the gravitational force remains constant in both magnitude ($mg$) and direction (vertically downward).
2. **Negligible air resistance:** All effects of air drag and wind are ignored.
3. **Flat Earth approximation:** Because the horizontal range is very small compared to the radius of the Earth, the portion of the Earth's surface beneath the trajectory is treated as flat.

## Decomposition into Horizontal and Vertical Motion

Projectile motion is a classic example of two-dimensional motion with constant acceleration. The key insight that makes it simple is **independence of perpendicular motions**: we can break the curved 2D path into two completely independent 1D motions one along the horizontal ($x$-axis) and one along the vertical ($y$-axis) happening simultaneously over the same time $t$.

### Splitting Motion into Horizontal and Vertical Components

Place the origin $(0, 0)$ at the point of projection, take the horizontal direction as the positive $x$-axis, and take vertically upward as the positive $y$-axis. Suppose a projectile is launched with initial speed $u$ at an angle $\theta$ above the horizontal.

![Diagram showing horizontal and vertical components of a projectile's initial velocity](assets/projectile-components.webp)
*Figure: Resolving the initial launch velocity into independent horizontal and vertical components.*

- **Along the horizontal ($x$-direction):** There is no horizontal force (since air resistance is ignored), so $a_x = 0$. The initial horizontal velocity is $u_x = u\cos\theta$, which remains constant throughout the flight.
- **Along the vertical ($y$-direction):** Gravity acts downward, so $a_y = -g$. The initial vertical velocity is $u_y = u\sin\theta$, which decreases at the rate of $g$ every second as the projectile rises, becomes zero at the top, and becomes negative as it falls.

| Quantity | Horizontal Motion ($x$-axis) | Vertical Motion ($y$-axis) |
| :--- | :--- | :--- |
| Initial velocity | $u_x = u\cos\theta$ | $u_y = u\sin\theta$ |
| Acceleration | $a_x = 0$ | $a_y = -g$ |
| Velocity at time $t$ | $v_x = u\cos\theta$ | $v_y = u\sin\theta - gt$ |
| Position at time $t$ | $x = (u\cos\theta)t$ | $y = (u\sin\theta)t - \frac{1}{2}gt^2$ |

### Velocity Vector, Speed, and Direction at Time $t$

In unit-vector form, the initial velocity is $\vec{u} = u\cos\theta\,\hat{i} + u\sin\theta\,\hat{j}$ and the constant acceleration is $\vec{a} = -g\,\hat{j}$. Using $\vec{V} = \vec{u} + \vec{a}t$, the velocity at any time $t$ is:

$$
\vec{V} = u\cos\theta\,\hat{i} + (u\sin\theta - gt)\,\hat{j}
$$

The speed $v$ (magnitude of velocity) at time $t$ is found using the Pythagorean theorem:

$$
v = \sqrt{(u\cos\theta)^2 + (u\sin\theta - gt)^2}
$$

If $\alpha$ is the angle that the velocity vector makes with the horizontal (also called the direction or angle of motion), then:

$$
\tan\alpha = \frac{v_y}{v_x} = \frac{u_y - gt}{u_x} = \frac{u\sin\theta - gt}{u\cos\theta}
$$

Similarly, the displacement vector after time $t$ is:

$$
\vec{S} = (u\cos\theta\,t)\,\hat{i} + \left(u\sin\theta\,t - \frac{1}{2}gt^2\right)\,\hat{j}
$$

To see how these two motions evolve together second by second, consider a projectile launched at $u = 50\text{ m/s}$ at $\theta = 37^\circ$ with $g = 10\text{ m/s}^2$. Here $u_x = 50\cos 37^\circ = 40\text{ m/s}$ and $u_y = 50\sin 37^\circ = 30\text{ m/s}$:

| Time $t$ ($\text{s}$) | $v_x$ ($\text{m/s}$) | $v_y$ ($\text{m/s}$) | $x$ ($\text{m}$) | $y = 30t - \frac{1}{2}(10)t^2$ ($\text{m}$) | $\tan\alpha = \frac{v_y}{v_x}$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $40$ | $30$ | $0$ | $0$ | $\frac{3}{4}$ |
| $1$ | $40$ | $20$ | $40$ | $25$ | $\frac{1}{2}$ |
| $2$ | $40$ | $10$ | $80$ | $40$ | $\frac{1}{4}$ |
| $3$ | $40$ | $0$ | $120$ | $45$ | $0$ |
| $4$ | $40$ | $-10$ | $160$ | $40$ | $-\frac{1}{4}$ |
| $5$ | $40$ | $-20$ | $200$ | $25$ | $-\frac{1}{2}$ |
| $6$ | $40$ | $-30$ | $240$ | $0$ | $-\frac{3}{4}$ |

Notice the symmetry: $v_x$ stays locked at $40\text{ m/s}$, while $v_y$ drops by $10\text{ m/s}$ every second, reaching $0$ at $t = 3\text{ s}$ (the peak) and returning to the ground at $t = 6\text{ s}$.

## Time of Flight, Maximum Height, and Horizontal Range

When a projectile starts on level ground ($y = 0$) and lands back on the same level ground ($y = 0$), three quantities describe its entire flight: how long it stays airborne ($T$), how high it climbs ($H$), and how far it travels horizontally ($R$).

![Parabolic path of a ground-to-ground projectile showing launch velocity, launch angle, maximum height, and range](assets/projectile-trajectory-params.webp)
*Figure: Parabolic trajectory of a ground-to-ground projectile illustrating launch angle, maximum height, and horizontal range.*

### Time of Flight ($T$)

**Intuition:** The projectile lands when its net vertical displacement returns to zero. Because gravity slows it down on the way up at the exact same rate it speeds it up on the way down, the time of ascent equals the time of descent.

Setting $y = 0$ at $t = T$ in the vertical displacement equation $y = (u\sin\theta)t - \frac{1}{2}gt^2$:

$$
(u\sin\theta)T - \frac{1}{2}gT^2 = 0
$$

Factoring out $T$ (since $T \neq 0$ at landing):

$$
T = \frac{2u\sin\theta}{g} = \frac{2u_y}{g}
$$

### Maximum Height ($H$)

**Intuition:** At the highest point of its path, the projectile stops climbing for an instant and moves purely horizontally, which means its vertical velocity component is zero ($v_y = 0$).

Applying the third kinematic equation $v_y^2 = u_y^2 + 2a_y s_y$ to the vertical motion from launch to the peak ($s_y = H$, $a_y = -g$, $v_y = 0$):

$$
0 = (u\sin\theta)^2 - 2gH
$$

Solving for $H$:

$$
H = \frac{u^2\sin^2\theta}{2g} = \frac{u_y^2}{2g}
$$

### Horizontal Range ($R$)

**Intuition:** Because horizontal velocity $u_x = u\cos\theta$ never changes, the horizontal distance covered is simply the constant horizontal speed multiplied by the total time spent in the air.

Multiplying $u_x$ by $T$:

$$
R = u_x T = (u\cos\theta)\left(\frac{2u\sin\theta}{g}\right)
$$

Using the trigonometric identity $\sin(2\theta) = 2\sin\theta\cos\theta$:

$$
R = \frac{u^2\sin(2\theta)}{g} = \frac{2 u_x u_y}{g}
$$

## General Results and Special Cases

![Trajectories of projectiles launched at different angles with the same initial speed](assets/projectile-different-angles.webp)
*Figure: Comparison of trajectories at different launch angles for the same launch speed, showing maximum range at 45 degrees and equal ranges for complementary angles.*

### Maximum Horizontal Range

Since $\sin(2\theta)$ has a maximum value of $1$ when $2\theta = 90^\circ$, a projectile achieves its maximum horizontal range for a given launch speed $u$ when launched at $\theta = 45^\circ$:

$$
R_{\max} = \frac{u^2}{g} \quad (\text{at } \theta = 45^\circ)
$$

Compare this with the maximum possible height a projectile can reach for any angle (when thrown straight up at $\theta = 90^\circ$), which is $H_{\max} = \frac{u^2}{2g}$. Thus:

$$
H_{\max} = \frac{R_{\max}}{2}
$$

### Equal Range for Complementary Angles

If two projectiles are launched with the same speed $u$ at complementary angles $\alpha$ and $(90^\circ - \alpha)$ with the horizontal, they cover the **exact same horizontal range** $R$. Why? Because:

$$
\sin 2(90^\circ - \alpha) = \sin(180^\circ - 2\alpha) = \sin(2\alpha)
$$

However, the **maximum heights** attained in the two cases are different (unless $\alpha = 45^\circ$), because $\sin^2\alpha \neq \sin^2(90^\circ - \alpha)$.

### Condition for Range to Equal Maximum Height ($R = H$)

Setting $R = H$:

$$
\frac{u^2\sin(2\theta)}{g} = \frac{u^2\sin^2\theta}{2g}
$$

Writing $\sin(2\theta) = 2\sin\theta\cos\theta$ and canceling $\frac{u^2\sin\theta}{g}$ (for $\sin\theta \neq 0$):

$$
2\cos\theta = \frac{\sin\theta}{2} \implies \tan\theta = 4
$$

So whenever $\theta = \tan^{-1}(4)$, the horizontal range equals the maximum height.

## Equation of Trajectory

**Intuition:** The equations $x = (u\cos\theta)t$ and $y = (u\sin\theta)t - \frac{1}{2}gt^2$ tell us where the projectile is at any *time* $t$. If we eliminate $t$, we get a direct relationship between $y$ and $x$ the geometric shape of the path itself, called the **trajectory**.

### Deriving the Standard Trajectory Equation

From the horizontal equation:

$$
x = (u\cos\theta)t \implies t = \frac{x}{u\cos\theta}
$$

Substitute this expression for $t$ into the vertical equation $y = (u\sin\theta)t - \frac{1}{2}gt^2$:

$$
y = u\sin\theta \left(\frac{x}{u\cos\theta}\right) - \frac{1}{2}g\left(\frac{x}{u\cos\theta}\right)^2
$$

Simplifying gives the standard equation of trajectory:

$$
y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}
$$

Because $y$ is a quadratic function of $x$ with a negative $x^2$ coefficient, this is the equation of a downward-opening **parabola**.

### Alternative Forms of the Trajectory Equation

Two other forms are frequently useful in problem-solving:

1. **In terms of $\tan\theta$ only:** Using the identity $\frac{1}{\cos^2\theta} = \sec^2\theta = 1 + \tan^2\theta$, we can rewrite the trajectory equation as:

$$
y = x\tan\theta - \frac{gx^2(1 + \tan^2\theta)}{2u^2}
$$

This form is especially handy when $x$, $y$, and $u$ are given and you need to solve a quadratic equation for $\tan\theta$.

2. **In terms of Horizontal Range $R$:** Factor $x\tan\theta$ out of the standard trajectory equation:

$$
y = x\tan\theta \left[1 - \frac{gx}{2u^2\cos^2\theta\tan\theta}\right] = x\tan\theta \left[1 - \frac{gx}{2u^2\sin\theta\cos\theta}\right]
$$

Since $R = \frac{2u^2\sin\theta\cos\theta}{g}$, this simplifies cleanly to:

$$
y = x\tan\theta \left[1 - \frac{x}{R}\right]
$$

## Progressive Worked Examples

### Example 1: Velocity Direction and Speed During Flight

A projectile is given an initial velocity of $100\text{ m/s}$ at an angle of $53^\circ$ with the horizontal. Take $g = 10\text{ m/s}^2$ ($\cos 53^\circ = \frac{3}{5}$, $\sin 53^\circ = \frac{4}{5}$, $\tan 37^\circ = \frac{3}{4}$).
1. Find the time and speed when the velocity makes $37^\circ$ **above** the horizontal.
2. Find the time and speed when the velocity makes $37^\circ$ **below** the horizontal.

**Idea / Strategy:** Resolve the initial velocity into $u_x$ and $u_y$. Since $v_x = u_x$ stays constant, use $\tan\alpha = \frac{v_y}{v_x}$ (with positive $v_y$ above horizontal and negative $v_y$ below horizontal) to find $v_y$, then use $v_y = u_y - gt$ for time and $v = \sqrt{v_x^2 + v_y^2}$ for speed.

**Step 1: Find initial velocity components.**

$$
u_x = 100\cos 53^\circ = 100 \times \frac{3}{5} = 60\text{ m/s}
$$

$$
u_y = 100\sin 53^\circ = 100 \times \frac{4}{5} = 80\text{ m/s}
$$

Throughout the flight, $v_x = 60\text{ m/s}$ and $v_y = 80 - 10t$.

**Step 2: Velocity at $37^\circ$ above the horizontal.**

Here $\alpha = +37^\circ$, so:

$$
\tan 37^\circ = \frac{v_y}{v_x} \implies \frac{3}{4} = \frac{80 - 10t}{60}
$$

Cross-multiplying gives $180 = 320 - 40t$, or $18 = 32 - 4t$:

$$
4t = 14 \implies t = \frac{7}{2} = 3.5\text{ s}
$$

At $t = 3.5\text{ s}$, $v_y = 80 - 10(3.5) = 45\text{ m/s}$ and $v_x = 60\text{ m/s}$. Therefore, the speed is:

$$
v = \sqrt{45^2 + 60^2} = 75\text{ m/s}
$$

**Step 3: Velocity at $37^\circ$ below the horizontal.**

When the velocity is $37^\circ$ below the horizontal, $v_y$ is downward (negative), while its magnitude satisfies $\frac{|v_y|}{v_x} = \tan 37^\circ$:

$$
\frac{|v_y|}{60} = \frac{3}{4} \implies |v_y| = 45\text{ m/s} \implies v_y = -45\text{ m/s}
$$

Substitute $v_y = -45\text{ m/s}$ into $v_y = 80 - 10t$:

$$
-45 = 80 - 10t \implies 10t = 125 \implies t = 12.5\text{ s}
$$

The speed is again:

$$
v = \sqrt{(-45)^2 + 60^2} = 75\text{ m/s}
$$

*(Note: Since $53^\circ + 37^\circ = 90^\circ$, a velocity $37^\circ$ below the horizontal is also perpendicular to the initial velocity direction, so this same time $t = 12.5\text{ s}$ is when the velocity is perpendicular to the initial direction of motion.)*

### Example 2: Angle Given with the Vertical

A body is projected with a speed of $30\text{ m/s}$ at an angle of $30^\circ$ with the **vertical**. Find the maximum height $H$, time of flight $T$, and horizontal range $R$. Take $g = 10\text{ m/s}^2$.

**Idea / Strategy:** Our standard formulas use the angle $\theta$ measured from the **horizontal**, not the vertical. Convert the given angle first using $\theta = 90^\circ - 30^\circ = 60^\circ$, then apply the formulas for $H$, $T$, and $R$.

**Step 1: Convert to the angle with the horizontal.**

$$
\theta = 90^\circ - 30^\circ = 60^\circ
$$

**Step 2: Calculate Maximum Height ($H$).**

$$
H = \frac{u^2\sin^2\theta}{2g} = \frac{30^2 \sin^2 60^\circ}{2 \times 10} = \frac{900}{20} \times \left(\frac{\sqrt{3}}{2}\right)^2 = 45 \times \frac{3}{4} = \frac{135}{4}\text{ m}
$$

**Step 3: Calculate Time of Flight ($T$).**

$$
T = \frac{2u\sin\theta}{g} = \frac{2 \times 30 \times \sin 60^\circ}{10} = 6 \times \frac{\sqrt{3}}{2} = 3\sqrt{3}\text{ s}
$$

**Step 4: Calculate Horizontal Range ($R$).**

$$
R = \frac{u^2\sin(2\theta)}{g} = \frac{30 \times 30 \times 2\sin 60^\circ\cos 60^\circ}{10} = 90 \times 2 \times \frac{\sqrt{3}}{2} \times \frac{1}{2} = 45\sqrt{3}\text{ m}
$$

### Example 3: Minimum Time to Reach a Target Inclination

A projectile is thrown with a speed of $100\text{ m/s}$ making an angle of $60^\circ$ with the horizontal. Find the minimum time after which its inclination with the horizontal is $45^\circ$. Take $g = 10\text{ m/s}^2$.

**Idea / Strategy:** A projectile reaches an inclination of $45^\circ$ twice once while rising ($45^\circ$ above horizontal) and once while falling ($45^\circ$ below horizontal). The **minimum** time corresponds to the first occurrence, while the projectile is still rising ($v_y > 0$).

**Step 1: Find the initial velocity components.**

$$
u_x = 100\cos 60^\circ = 100 \times \frac{1}{2} = 50\text{ m/s}
$$

$$
u_y = 100\sin 60^\circ = 100 \times \frac{\sqrt{3}}{2} = 50\sqrt{3}\text{ m/s}
$$

**Step 2: Write velocity components at time $t$.**

$$
v_x = u_x = 50\text{ m/s}, \qquad v_y = u_y + a_y t = 50\sqrt{3} - gt
$$

**Step 3: Apply the $45^\circ$ inclination condition.**

When the velocity makes $45^\circ$ above the horizontal:

$$
\tan 45^\circ = \frac{v_y}{v_x} \implies 1 = \frac{v_y}{v_x} \implies v_y = v_x
$$

Substitute $v_y$ and $v_x$:

$$
50\sqrt{3} - gt = 50 \implies 50(\sqrt{3} - 1) = gt
$$

With $g = 10\text{ m/s}^2$:

$$
t = \frac{50(\sqrt{3} - 1)}{10} = 5(\sqrt{3} - 1)\text{ s}
$$

### Example 4: Maximum Spread Area of Bullets Fired in All Directions

A large number of bullets are fired in all directions with the same speed $v$. What is the maximum area on the ground on which these bullets will spread?

**Idea / Strategy:** In any horizontal direction, the farthest a bullet can land is its maximum horizontal range $R_{\max}$. Firing in all directions ($360^\circ$) covers a circular region on the ground of radius $R_{\max}$.

**Step 1: Find the radius of the spread circle.**

The maximum distance up to which a bullet can be fired at speed $v$ (achieved at a $45^\circ$ launch angle) is:

$$
R_{\max} = \frac{v^2}{g}
$$

**Step 2: Calculate the maximum area.**

The area of a circle of radius $R_{\max}$ is:

$$
\text{Maximum Area} = \pi (R_{\max})^2 = \pi \left(\frac{v^2}{g}\right)^2 = \frac{\pi v^4}{g^2}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Horizontal velocity | $v_x = u\cos\theta$ | Constant horizontal speed ($\text{m/s}$) |
| Vertical velocity | $v_y = u\sin\theta - gt$ | Vertical velocity at time $t$ ($\text{m/s}$) |
| Time of flight | $T = \frac{2u\sin\theta}{g}$ | Total time in air for ground-to-ground flight ($\text{s}$) |
| Maximum height | $H = \frac{u^2\sin^2\theta}{2g}$ | Peak vertical height reached ($\text{m}$) |
| Horizontal range | $R = \frac{u^2\sin(2\theta)}{g} = \frac{2u_x u_y}{g}$ | Total horizontal distance on level ground ($\text{m}$) |
| Maximum range | $R_{\max} = \frac{u^2}{g}$ | Greatest range for speed $u$, at $\theta = 45^\circ$ ($\text{m}$) |
| Condition for $R = H$ | $\tan\theta = 4$ | Launch angle where range equals maximum height |
| Trajectory (standard) | $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$ | Parabolic path $y(x)$ ($\text{m}$) |
| Trajectory ($\tan\theta$ form) | $y = x\tan\theta - \frac{gx^2(1 + \tan^2\theta)}{2u^2}$ | Useful when solving for launch angle $\theta$ |
| Trajectory ($R$ form) | $y = x\tan\theta\left[1 - \frac{x}{R}\right]$ | Useful when range $R$ is known |

## Common Mistakes and JEE Traps

1. **Using the angle with the vertical instead of the horizontal:**
   - **Wrong:** Plugging $\theta = 30^\circ$ directly into $T = \frac{2u\sin\theta}{g}$ when a problem states "projected at $30^\circ$ with the vertical."
   - **Right:** Always measure $\theta$ from the horizontal ($\theta = 90^\circ - 30^\circ = 60^\circ$), or swap $\sin\theta$ and $\cos\theta$ carefully.

2. **Thinking velocity is zero at the highest point:**
   - **Wrong:** Assuming $v = 0$ at maximum height $H$.
   - **Right:** Only the vertical component $v_y$ is zero at the peak. The horizontal component $v_x = u\cos\theta$ is still present, so the speed at the highest point is $u\cos\theta$.

3. **Forgetting the negative sign of $v_y$ after the peak:**
   - **Wrong:** Setting $v_y = +u_x\tan 37^\circ$ when the velocity is $37^\circ$ **below** the horizontal.
   - **Right:** When moving downward, $v_y$ is negative, so $v_y = -u_x\tan 37^\circ$.

4. **Assuming complementary angles give the same maximum height:**
   - **Wrong:** Thinking that because $\alpha$ and $90^\circ - \alpha$ give the same range $R$, they also give the same $H$ and $T$.
   - **Right:** Only $R$ is identical; $H$ and $T$ are both larger for the steeper angle.

## Quick Check (Try It Yourself)

1. A body is projected from ground level with a speed of $50\text{ m/s}$ at an angle of $37^\circ$ with the horizontal. Taking $g = 10\text{ m/s}^2$, find its time of flight $T$, maximum height $H$, and horizontal range $R$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\sin 37^\circ = \frac{3}{5}$ and $\cos 37^\circ = \frac{4}{5}$:

$$
T = \frac{2u\sin\theta}{g} = \frac{2 \times 50 \times \frac{3}{5}}{10} = 6\text{ s}
$$

$$
H = \frac{u^2\sin^2\theta}{2g} = \frac{\left(50 \times \frac{3}{5}\right)^2}{2 \times 10} = \frac{30^2}{20} = 45\text{ m}
$$

$$
R = \frac{u^2\sin(2\theta)}{g} = \frac{50^2 \times 2 \times \frac{3}{5} \times \frac{4}{5}}{10} = 240\text{ m}
$$

</details>

2. At what launch angle $\theta$ (with the horizontal) does a ground-to-ground projectile achieve a horizontal range $R$ equal to its maximum height $H$?

<details>
<summary>Show Answer & Explanation</summary>

Set $R = H$:

$$
\frac{u^2\sin(2\theta)}{g} = \frac{u^2\sin^2\theta}{2g}
$$

Using $\sin(2\theta) = 2\sin\theta\cos\theta$:

$$
2\sin\theta\cos\theta = \frac{\sin^2\theta}{2} \implies \tan\theta = 4 \implies \theta = \tan^{-1}(4)
$$

</details>

3. A ball is thrown from ground level so as to just clear a $4\text{ m}$ high wall at a horizontal distance of $4\text{ m}$, and it lands $14\text{ m}$ beyond the wall. Using the trajectory equation $y = x\tan\theta\left[1 - \frac{x}{R}\right]$, find $\tan\theta$.

<details>
<summary>Show Answer & Explanation</summary>

The total horizontal range is $R = 4 + 14 = 18\text{ m}$, and the ball passes through $(x, y) = (4\text{ m}, 4\text{ m})$.

Substitute into $y = x\tan\theta\left[1 - \frac{x}{R}\right]$:

$$
4 = 4\tan\theta\left(1 - \frac{4}{18}\right) = 4\tan\theta\left(\frac{7}{9}\right)
$$

Dividing both sides by $4$:

$$
1 = \frac{7}{9}\tan\theta \implies \tan\theta = \frac{9}{7}
$$

</details>

