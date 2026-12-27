## Introduction

On flat ground, projectile motion is symmetric: gravity pulls straight down, perpendicular to the ground, so the horizontal speed never changes. Real-world landscapes, however, are rarely flat. Whether a skier launches off a sloped mountain, a golfer hits a ball up a hillside fairway, or an artillery shell is fired down a valley slope, the landing surface is tilted.

![Parabolic trajectory of a projectile showing initial velocity u, launch angle theta, horizontal range x, and maximum height y](assets/projectile-motion.webp)
*Figure: Standard projectile trajectory on a horizontal plane, showing the initial velocity, launch angle, maximum height, and range that serve as the baseline before tilting the axes onto an incline.*

Think of tilting your head so that a ramp looks flat. Once you rotate your point of view to align with the ramp, the ramp becomes your new "ground," and gravity appears to pull at an angle both into the ramp and slightly along it. By choosing coordinate axes parallel and perpendicular to the incline, you can reuse the exact same two-dimensional kinematics you already know for flat-ground projectiles.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Resolving vectors into perpendicular components using $\sin\theta$ and $\cos\theta$
- Constant-acceleration kinematic equations ($v = u + at$, $s = ut + \frac{1}{2}at^2$, $v^2 = u^2 + 2as$)
- Standard projectile motion on a horizontal plane ($T$, $H$, $R$, and the trajectory equation)

## Setting Up the Tilted Coordinate System

Instead of keeping the $x$-axis horizontal and the $y$-axis vertical, it is much cleaner to align the axes with the inclined plane itself. Suppose the plane is inclined at an angle $\beta$ to the horizontal, and a projectile is launched at speed $u$ at an angle $\alpha$ relative to the incline.

![Diagram of an inclined plane showing its slope angle and the horizontal and vertical geometry](assets/inclined-plane.webp)
*Figure: Geometry of an inclined plane, illustrating the slope angle used to resolve gravitational acceleration along and perpendicular to the surface.*

### Choosing the Axes and Resolving Initial Velocity

Set the origin $O$ at the point of projection. Choose:
- The **$x$-axis** along the inclined plane (positive in the direction of projection along the slope: up the incline for upward projection, or down the incline for downward projection).
- The **$y$-axis** perpendicular to the inclined plane, pointing away from (above) the surface.

Because the launch angle $\alpha$ is measured directly from the inclined plane, the initial velocity components along and perpendicular to the incline are immediate:

$$
u_x = u \cos\alpha
$$

$$
u_y = u \sin\alpha
$$

### Resolving Gravitational Acceleration

Gravity always acts vertically downward with magnitude $g$. Since our $x$- and $y$-axes are tilted by angle $\beta$ relative to the horizontal and vertical, gravity now has components along **both** axes:

- **Perpendicular to the incline ($y$-axis):** Gravity always pulls the projectile back toward the plane, so $a_y$ is always negative:

$$
a_y = -g \cos\beta
$$

- **Along the incline ($x$-axis):** If the projectile is launched **up the incline** (positive $x$ points uphill), the component of gravity along the slope pulls downhill, opposing the $x$-motion. If the projectile is launched **down the incline** (positive $x$ points downhill), the same component assists the $x$-motion:

$$
a_x = -g \sin\beta \quad \text{(up the incline)}
$$

$$
a_x = +g \sin\beta \quad \text{(down the incline)}
$$

This single sign change in $a_x$ is the only difference between upward and downward inclined-plane projectile motion.

## Deriving Time of Flight and Range

With the components of $\vec{u}$ and $\vec{a}$ established, we can derive the time of flight and range along the incline using the standard kinematic equations along each axis independently.

### Time of Flight ($T$)

The projectile returns to the inclined plane when its perpendicular displacement from the plane becomes zero ($s_y = 0$). Applying $s_y = u_y t + \frac{1}{2}a_y t^2$ for the full flight $t = T$:

$$
0 = (u \sin\alpha)T - \frac{1}{2}(g \cos\beta)T^2
$$

Since $T \neq 0$ at landing, we divide through by $T$ and solve:

$$
T = \frac{2 u \sin\alpha}{g \cos\beta}
$$

Notice that $T$ depends only on $u_y$ and $a_y$, which are identical whether you shoot up the incline or down the incline. Therefore, the time of flight formula is the **same** in both cases.

### Range Up the Incline ($R_{\text{up}}$)

When shooting up the incline, $u_x = u \cos\alpha$ and $a_x = -g \sin\beta$. Substituting $t = T$ into $s_x = u_x t + \frac{1}{2}a_x t^2$:

$$
R = (u \cos\alpha)T - \frac{1}{2}(g \sin\beta)T^2
$$

Substitute $T = \frac{2 u \sin\alpha}{g \cos\beta}$:

$$
R = u \cos\alpha \left(\frac{2 u \sin\alpha}{g \cos\beta}\right) - \frac{1}{2} g \sin\beta \left(\frac{2 u \sin\alpha}{g \cos\beta}\right)^2
$$

Factor out $\frac{2 u^2 \sin\alpha}{g \cos^2\beta}$:

$$
R = \frac{2 u^2 \sin\alpha}{g \cos^2\beta} \left(\cos\alpha \cos\beta - \sin\alpha \sin\beta\right)
$$

Using the trigonometric identity $\cos(\alpha + \beta) = \cos\alpha \cos\beta - \sin\alpha \sin\beta$:

$$
R = \frac{2 u^2 \sin\alpha \cos(\alpha + \beta)}{g \cos^2\beta}
$$

### Range Down the Incline ($R_{\text{down}}$)

When shooting down the incline, $a_x = +g \sin\beta$. Following the same substitution:

$$
R = u \cos\alpha \left(\frac{2 u \sin\alpha}{g \cos\beta}\right) + \frac{1}{2} g \sin\beta \left(\frac{2 u \sin\alpha}{g \cos\beta}\right)^2
$$

Factoring out $\frac{2 u^2 \sin\alpha}{g \cos^2\beta}$ gives $\cos\alpha \cos\beta + \sin\alpha \sin\beta = \cos(\alpha - \beta)$:

$$
R = \frac{2 u^2 \sin\alpha \cos(\alpha - \beta)}{g \cos^2\beta}
$$

### Maximum Range and Optimal Launch Angle

To find the launch angle $\alpha$ that maximizes range for a given speed $u$ and incline angle $\beta$, rewrite the product $\sin\alpha \cos(\alpha \pm \beta)$ using the identity $2\sin A \cos B = \sin(A + B) + \sin(A - B)$:

- **Up the incline:**

$$
R = \frac{u^2}{g \cos^2\beta} \left[\sin(2\alpha + \beta) - \sin\beta\right]
$$

For maximum range, $\sin(2\alpha + \beta)$ must equal its maximum value of $1$, so $2\alpha + \beta = \frac{\pi}{2}$:

$$
\alpha_{\text{opt}} = \frac{\pi}{4} - \frac{\beta}{2}
$$

Substituting $\sin(2\alpha + \beta) = 1$ into $R$ and using $\cos^2\beta = 1 - \sin^2\beta = (1 - \sin\beta)(1 + \sin\beta)$:

$$
R_{\max} = \frac{u^2 (1 - \sin\beta)}{g (1 - \sin\beta)(1 + \sin\beta)} = \frac{u^2}{g(1 + \sin\beta)}
$$

- **Down the incline:**

$$
R = \frac{u^2}{g \cos^2\beta} \left[\sin(2\alpha - \beta) + \sin\beta\right]
$$

Setting $\sin(2\alpha - \beta) = 1$ gives $2\alpha - \beta = \frac{\pi}{2}$:

$$
\alpha_{\text{opt}} = \frac{\pi}{4} + \frac{\beta}{2}
$$

And the maximum range down the incline is:

$$
R_{\max} = \frac{u^2 (1 + \sin\beta)}{g (1 - \sin\beta)(1 + \sin\beta)} = \frac{u^2}{g(1 - \sin\beta)}
$$

### The Angle-Bisector Property

For a given launch speed $u$, the direction that gives the maximum range on an incline **bisects the angle between the incline and the vertical**, for both upward and downward projection.

Why? Up the incline, the angle between the incline and the upward vertical is $\frac{\pi}{2} - \beta$, and half of that is $\frac{\pi}{4} - \frac{\beta}{2}$. Down the incline, the angle between the downhill slope and the upward vertical is $\frac{\pi}{2} + \beta$, and half of that is $\frac{\pi}{4} + \frac{\beta}{2}$.

### Standard Results Comparison: Up vs. Down the Incline

Here, $\alpha$ is the angle of projection with the incline and $\beta$ is the angle of the incline with the horizontal.

| Quantity | Up the Incline | Down the Incline |
| :--- | :--- | :--- |
| Range ($R$) | $\frac{2 u^2 \sin\alpha \cos(\alpha + \beta)}{g \cos^2\beta}$ | $\frac{2 u^2 \sin\alpha \cos(\alpha - \beta)}{g \cos^2\beta}$ |
| Time of flight ($T$) | $\frac{2 u \sin\alpha}{g \cos\beta}$ | $\frac{2 u \sin\alpha}{g \cos\beta}$ |
| Angle of projection for maximum range | $\frac{\pi}{4} - \frac{\beta}{2}$ | $\frac{\pi}{4} + \frac{\beta}{2}$ |
| Maximum Range ($R_{\max}$) | $\frac{u^2}{g(1 + \sin\beta)}$ | $\frac{u^2}{g(1 - \sin\beta)}$ |

## Progressive Worked Examples

### Example 1: Bullet Fired Up a 30-Degree Incline

A bullet is fired from the bottom of an inclined plane at speed $u = 50\text{ m/s}$ and angle $\theta = 37^\circ$ with the inclined plane. The angle of the incline is $\beta = 30^\circ$ with the horizontal. (Take $g = 10\text{ m/s}^2$.) Find:
1. The position $(x, y)$ of the maximum height of the bullet from the inclined plane.
2. Time of flight.
3. Range along the incline.
4. For what value of $\theta$ will the range be maximum?
5. Maximum range.

**Idea / Strategy:** Set the $x$-axis up the incline and the $y$-axis perpendicular to the incline. Resolve $u$ and $g$ along these tilted axes, then apply 1D kinematics along $x$ and $y$ separately.

Here, $u_x = 50\cos 37^\circ = 40\text{ m/s}$ and $u_y = 50\sin 37^\circ = 30\text{ m/s}$. The acceleration components are $a_x = -g\sin 30^\circ = -5\text{ m/s}^2$ and $a_y = -g\cos 30^\circ = -5\sqrt{3}\text{ m/s}^2$.

**1. Position of maximum height from the incline:**
At the highest point relative to the incline, $v_y = 0$. Using $v_y^2 = u_y^2 + 2a_y y$:

$$
0 = (30)^2 - 2(g\cos 30^\circ)y
$$

$$
900 = 2(10)\left(\frac{\sqrt{3}}{2}\right)y \implies y = \frac{90}{\sqrt{3}} = 30\sqrt{3}\text{ m}
$$

To find the $x$-coordinate at this instant, first find the time $t$ using $v_y = u_y + a_y t$:

$$
0 = 30 - (g\cos 30^\circ)t \implies t = \frac{30}{5\sqrt{3}} = 2\sqrt{3}\text{ s}
$$

Now substitute $t = 2\sqrt{3}\text{ s}$ into $x = u_x t + \frac{1}{2}a_x t^2$:

$$
x = 40(2\sqrt{3}) - \frac{1}{2}(5)(2\sqrt{3})^2 = 80\sqrt{3} - 30\text{ m}
$$

So the maximum height occurs at $(x, y) = \left((80\sqrt{3} - 30)\text{ m},\; 30\sqrt{3}\text{ m}\right)$.

**2. Time of flight:**
Since the motion perpendicular to the incline is symmetric ($s_y = 0$ at landing), the total time of flight is twice the time to reach maximum perpendicular height:

$$
T = 2 \times 2\sqrt{3} = 4\sqrt{3}\text{ s}
$$

**3. Range along the incline:**
Substitute $t = T = 4\sqrt{3}\text{ s}$ into $x = u_x t + \frac{1}{2}a_x t^2$:

$$
R = 40(4\sqrt{3}) - \frac{1}{2}(g\sin 30^\circ)(4\sqrt{3})^2
$$

$$
R = 160\sqrt{3} - \frac{1}{2}(5)(48) = 160\sqrt{3} - 120 = 40(4\sqrt{3} - 3)\text{ m}
$$

**4. Optimal angle for maximum range:**
Using $\theta_{\text{opt}} = \frac{\pi}{4} - \frac{\beta}{2}$:

$$
\theta_{\text{opt}} = 45^\circ - \frac{30^\circ}{2} = 30^\circ
$$

**5. Maximum range:**
Using $R_{\max} = \frac{u^2}{g(1 + \sin\beta)}$:

$$
R_{\max} = \frac{50 \times 50}{10\left(1 + \frac{1}{2}\right)} = \frac{2500}{15} = \frac{500}{3}\text{ m}
$$

### Example 2: Horizontal Projection from the Top of an Incline

A particle is projected horizontally with a speed $u$ from the top of a plane inclined at an angle $\theta$ with the horizontal. How far from the point of projection will the particle strike the plane?

**Idea / Strategy:** We can solve this either with standard horizontal/vertical axes using the equation of trajectory, or directly with the down-the-incline range formula. Let us check both.

**Method 1 (Trajectory Equation):**
Take the top of the incline $A$ as the origin, with $+X$ horizontal and $+Y$ vertically upward. If the particle strikes the plane at point $P$ at distance $S$ down the slope, the coordinates of $P$ are:

$$
x = S\cos\theta, \qquad y = -S\sin\theta
$$

For ordinary projectile motion with launch angle $0^\circ$ relative to the horizontal, the trajectory equation $y = x\tan 0^\circ - \frac{gx^2}{2u^2\cos^2 0^\circ}$ becomes:

$$
-S\sin\theta = 0 - \frac{g(S\cos\theta)^2}{2u^2}
$$

Dividing by $S \neq 0$ and solving for $S$:

$$
S = \frac{2u^2 \sin\theta}{g\cos^2\theta}
$$

**Method 2 (Down-the-Incline Formula):**
A horizontal launch is directed at an angle $\alpha = \theta$ above the downward-sloping incline of angle $\beta = \theta$. Substituting $\alpha = \beta = \theta$ into $R = \frac{2u^2\sin\alpha \cos(\alpha - \beta)}{g\cos^2\beta}$ gives:

$$
S = \frac{2u^2\sin\theta \cos(0^\circ)}{g\cos^2\theta} = \frac{2u^2\sin\theta}{g\cos^2\theta}
$$

### Example 3: Projectile Launched Perpendicular to an Incline

A projectile is projected with an initial velocity $v$ perpendicular to a plane which is inclined at an angle $\theta$ with the horizontal. Find the time of flight and range on the inclined plane.

**Idea / Strategy:** Align the $x$-axis down the incline and the $y$-axis perpendicular to the incline. Since the launch is perpendicular to the plane, the entire initial velocity lies along $+y$ ($u_x = 0$, $u_y = v$).

Set up the components along both axes:
- Along $x$: $u_x = 0$, $a_x = g\sin\theta$
- Along $y$: $u_y = v$, $a_y = -g\cos\theta$

For the time of flight $T$, set $s_y = 0$:

$$
0 = vT - \frac{1}{2}(g\cos\theta)T^2 \implies T = \frac{2v}{g\cos\theta}
$$

Now find the range $R = s_x$ using $s_x = u_x T + \frac{1}{2}a_x T^2$ with $u_x = 0$:

$$
R = \frac{1}{2}g\sin\theta \left(\frac{2v}{g\cos\theta}\right)^2 = \frac{2v^2\sin\theta}{g\cos^2\theta}
$$

### Example 4: Horizontal Projection Striking an Incline Perpendicularly

A particle is thrown horizontally with a speed of $15\text{ m/s}$. It strikes a plane inclined at $37^\circ$ to the horizontal perpendicularly. (Take $g = 10\text{ m/s}^2$.) Find the time of flight of the particle.

**Idea / Strategy:** Use standard horizontal ($x$) and vertical ($y$) axes. When the particle strikes a $37^\circ$ incline perpendicularly, its velocity vector makes an angle of $90^\circ - 37^\circ = 53^\circ$ below the horizontal.

Let $v_x$ and $v_y$ be the horizontal and downward vertical components of velocity at impact:
- Since there is no horizontal acceleration, $v_x = u_x = 15\text{ m/s}$.
- Because the impact is perpendicular to the $37^\circ$ incline, the velocity vector is inclined at $53^\circ$ below the horizontal:

$$
\tan 53^\circ = \frac{v_y}{v_x}
$$

$$
\frac{4}{3} = \frac{v_y}{15} \implies v_y = 20\text{ m/s}
$$

Since the initial vertical velocity was $u_y = 0$, the downward speed after time $T$ is $v_y = gT$:

$$
20 = 10 \times T \implies T = 2\text{ s}
$$

### Example 5: Collision Condition Between a Sliding Particle and a Projected Particle

Particle $A$ is released from rest from a point $P$ on a smooth inclined plane inclined at an angle $\alpha$ with the horizontal. At the same instant, another particle $B$ is projected from $P$ with initial velocity $u$ making an angle $\beta$ above the horizontal. Both particles meet again on the inclined plane at some point $O$. Find the relation between $\alpha$ and $\beta$.

**Idea / Strategy:** Analyze the motion of both particles along the inclined plane (downhill from $P$ toward $O$). Both particles experience the exact same acceleration $g\sin\alpha$ along the plane!

For particle $B$, the angle between its initial velocity $\vec{u}$ (at angle $\beta$ above horizontal) and the downhill incline (at angle $\alpha$ below horizontal) is $\alpha + \beta$. Therefore, its motion along the plane from $P$ to $O$ in time $t$ is:

$$
OP = u\cos(\alpha + \beta)\,t + \frac{1}{2}g\sin\alpha\, t^2
$$

For particle $A$, released from rest on the smooth incline, its initial velocity is $0$ and its acceleration along the plane is $g\sin\alpha$:

$$
OP = 0 + \frac{1}{2}g\sin\alpha\, t^2
$$

Since both particles meet at $O$ at the same time $t$, equate the two expressions for $OP$:

$$
u\cos(\alpha + \beta)\,t + \frac{1}{2}g\sin\alpha\, t^2 = \frac{1}{2}g\sin\alpha\, t^2
$$

$$
u\cos(\alpha + \beta)\,t = 0
$$

For a collision after launch ($t > 0$ and $u \neq 0$), we must have $\cos(\alpha + \beta) = 0$, which gives:

$$
\alpha + \beta = \frac{\pi}{2}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Acceleration along incline | $a_x = \mp g\sin\beta$ | $-g\sin\beta$ up the incline, $+g\sin\beta$ down the incline ($\text{m/s}^2$) |
| Acceleration perpendicular to incline | $a_y = -g\cos\beta$ | Always directed toward the incline ($\text{m/s}^2$) |
| Time of flight (up or down) | $T = \frac{2u\sin\alpha}{g\cos\beta}$ | Total flight time for launch angle $\alpha$ with incline ($\text{s}$) |
| Range up the incline | $R = \frac{2u^2\sin\alpha\cos(\alpha + \beta)}{g\cos^2\beta}$ | Distance along slope from launch to landing ($\text{m}$) |
| Range down the incline | $R = \frac{2u^2\sin\alpha\cos(\alpha - \beta)}{g\cos^2\beta}$ | Distance along slope from launch to landing ($\text{m}$) |
| Optimal angle for $R_{\max}$ | $\alpha_{\text{opt}} = \frac{\pi}{4} \mp \frac{\beta}{2}$ | $-$ for up the incline, $+$ for down the incline ($\text{rad}$) |
| Maximum range | $R_{\max} = \frac{u^2}{g(1 \pm \sin\beta)}$ | $+$ for up the incline, $-$ for down the incline ($\text{m}$) |

## Common Mistakes and JEE Traps

1. **Forgetting $a_x$ along the incline:**
   - **Wrong:** Treating $v_x = u\cos\alpha$ as constant on an inclined plane, just like on flat ground.
   - **Right:** Gravity has a component $g\sin\beta$ parallel to the incline, so $v_x$ decreases when moving up the incline and increases when moving down the incline.

2. **Confusing the projection angle $\alpha$ with the horizontal launch angle:**
   - **Wrong:** Plugging the angle measured from the horizontal directly into $T = \frac{2u\sin\alpha}{g\cos\beta}$ and the inclined-plane range formulas.
   - **Right:** In all standard inclined-plane formulas, $\alpha$ is the angle measured **with the incline**. If a problem gives an angle $\theta$ with the horizontal, convert first ($\alpha = \theta - \beta$ for uphill, or $\alpha = \theta + \beta$ for downhill).

3. **Mixing up the signs in $R_{\max}$ and $\alpha_{\text{opt}}$:**
   - **Wrong:** Using $\frac{u^2}{g(1 - \sin\beta)}$ when projecting up the incline.
   - **Right:** Shooting **up** the incline gives a smaller maximum range, so the larger denominator $1 + \sin\beta$ belongs to up-the-incline ($R_{\max,\text{up}} = \frac{u^2}{g(1+\sin\beta)}$), and the smaller denominator $1 - \sin\beta$ belongs to down-the-incline.

4. **Confusing maximum perpendicular distance with vertical height:**
   - **Wrong:** Using $H = \frac{u^2\sin^2\theta}{2g}$ to find the farthest distance from the inclined plane.
   - **Right:** The maximum perpendicular distance from the incline uses $a_y = -g\cos\beta$, giving $y_{\max} = \frac{u^2\sin^2\alpha}{2g\cos\beta}$.

## Quick Check (Try It Yourself)

**Question 1:** A projectile is launched up a $30^\circ$ incline at speed $u = 20\text{ m/s}$. At what angle $\alpha$ with the incline should it be launched to achieve the maximum range, and what is that maximum range? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

For maximum range up an incline of angle $\beta = 30^\circ$:

$$\alpha_{\text{opt}} = \frac{\pi}{4} - \frac{\beta}{2} = 45^\circ - \frac{30^\circ}{2} = 30^\circ$$

The maximum range is:

$$R_{\max} = \frac{u^2}{g(1 + \sin\beta)} = \frac{20^2}{10(1 + \sin 30^\circ)} = \frac{400}{10(1 + 0.5)} = \frac{400}{15} = \frac{80}{3}\text{ m}$$

</details>

**Question 2:** A particle is projected perpendicular to a $45^\circ$ incline with speed $v = 10\sqrt{2}\text{ m/s}$. Find its time of flight before it hits the incline again. (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Since the projection is perpendicular to the incline ($\alpha = 90^\circ$), $u_y = v = 10\sqrt{2}\text{ m/s}$ and $a_y = -g\cos 45^\circ$. Using $T = \frac{2v}{g\cos\theta}$:

$$T = \frac{2(10\sqrt{2})}{10\cos 45^\circ} = \frac{20\sqrt{2}}{10 \cdot \frac{1}{\sqrt{2}}} = 4\text{ s}$$

</details>

**Question 3:** A particle is projected horizontally at speed $u = 10\text{ m/s}$ from the top of a $45^\circ$ incline. How far down the incline does it land? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Using $S = \frac{2u^2\sin\theta}{g\cos^2\theta}$ with $u = 10\text{ m/s}$, $\theta = 45^\circ$, and $g = 10\text{ m/s}^2$:

$$S = \frac{2(10)^2 \sin 45^\circ}{10\cos^2 45^\circ} = \frac{200 \cdot \frac{1}{\sqrt{2}}}{10 \cdot \frac{1}{2}} = \frac{100\sqrt{2}}{5} = 20\sqrt{2}\text{ m}$$

</details>

