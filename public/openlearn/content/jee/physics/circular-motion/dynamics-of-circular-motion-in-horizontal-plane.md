## Introduction

When you whirl a stone tied to a string in a horizontal circle, or when a car rounds a flat curve on a highway, what keeps the object on that curved path? Left to itself with no net force, any moving body would travel in a straight line at constant speed. Bending that straight-line path into a circle requires a continuous inward pull, and changing the speed along the curve requires an additional push or pull along the path itself.

**Why it matters:** Horizontal circular motion appears everywhere in mechanics from satellites and turntables to conical pendulums and rotating bowls. Mastering how real forces (tension, normal reaction, friction, or spring force) combine to produce circular motion is the foundation for solving dynamics problems in JEE Physics without falling into common traps.

**Everyday analogy:** Imagine riding a merry-go-round or sitting in a car making a sharp turn. You feel as though you need something to hold you in place so you do not slide outward. In reality, the seat or the door pushes *inward* on you to continuously redirect your velocity around the circle.

**Prerequisites:** Before starting this lesson, you should be comfortable with Newton's laws of motion, free-body diagrams (FBDs), resolving vectors into perpendicular components, and the kinematics of circular motion (angular velocity $\omega$, linear speed $v = \omega r$, centripetal acceleration $a_c = \frac{v^2}{r} = \omega^2 r$, and tangential acceleration $a_t = \frac{dv}{dt} = \alpha r$).

---

## Dynamics of Circular Motion

In circular motion, it is helpful to resolve all forces acting on a particle along two mutually perpendicular directions in the plane of motion:

1. **Radial (inward normal) direction:** Directed towards the center of the circle.
2. **Tangential direction:** Directed along the tangent to the circular path (in the direction of velocity).

### Centripetal Force

When a body moves in a circle of radius $r$ at speed $v$ (or angular speed $\omega$), its velocity vector continuously changes direction. This requires an inward acceleration the centripetal acceleration $a_c = \frac{v^2}{r} = \omega^2 r$. By Newton's second law, the net inward force responsible for this acceleration is called the **centripetal force** $F_c$.

![Diagram of uniform circular motion showing tangential velocity and inward centripetal force toward the center](assets/centripetal-force-diagram.webp)
*Figure: A body moving in a horizontal circle has a velocity vector directed along the tangent to the path while a net inward centripetal force continuously pulls it toward the center.*

$$
F_c = m a_c = \frac{mv^2}{r} = m \omega^2 r
$$

**Crucial Clarification:** $\frac{mv^2}{r}$ is **not** a separate, new physical force that you add to a free-body diagram. Rather, it is the *value of the net force* acting along the inside normal towards the center. In any real problem, this inward resultant is provided by one or a combination of real physical forces such as **friction**, **normal reaction**, **tension**, **spring force**, or **gravitational force**.

### Tangential Force

If the speed of the body is constant (Uniform Circular Motion, or UCM), there is no acceleration along the tangent, so the net tangential force is zero. However, if the speed varies (Non-Uniform Circular Motion, or NUCM), there must be a net force acting along the tangent to the path, called the **tangential force** $F_t$:

$$
F_t = m a_t = m \frac{dv}{dt} = m \frac{d|\vec{v}|}{dt} = m \alpha r
$$

where $\alpha$ is the angular acceleration of the particle.

---

## Problem-Solving Methodology for UCM and NUCM

Whether a problem involves uniform or non-uniform circular motion, the strategy follows a systematic Newton's second law approach: draw a clean free-body diagram, resolve forces along the radial (inward) and tangential directions, and apply $F = ma$ independently along each axis.

```mermaid
flowchart TD
    A[Draw Free-Body Diagram of the particle] --> B[Identify all real forces: mg, N, T, f, kx]
    B --> C[Resolve forces along inward radial direction and tangential direction]
    C --> D{Is speed constant? UCM or NUCM}
    D -- UCM --> E[Set sum of inward radial forces = mv^2/R = m*omega^2*R]
    D -- NUCM --> F[Radial: sum F_c = mv^2/R]
    F --> G[Tangential: sum F_t = ma_t = m dv/dt]
    G --> H[Net Force: F_net = sqrt of sum F_c squared + sum F_t squared]
```

### Uniform Circular Motion (UCM)

When speed is constant, identify all forces acting along the inward normal (towards the center), compute their resultant, and equate it to $\frac{mv^2}{R}$ (or $m \omega^2 R$):

$$
\sum F_c = \frac{mv^2}{R} = m \omega^2 R
$$

In horizontal-plane problems, vertical forces (perpendicular to the plane of the circle) have zero acceleration, so $\sum F_{\text{vertical}} = 0$.

### Non-Uniform Circular Motion (NUCM)

When speed changes along the circular path, you must track both perpendicular components of force:

![Vector diagram of non-uniform circular motion showing radial, tangential, and net acceleration vectors](assets/nonuniform-circular-motion.webp)
*Figure: In non-uniform circular motion, the inward centripetal acceleration and the tangential acceleration combine perpendicularly to produce the resultant net acceleration vector.*

$$
\sum F_c = m a_c = \frac{mv^2}{R} = m \omega^2 R
$$

$$
\sum F_t = m a_t = m \frac{dv}{dt}
$$

Because $\sum F_c$ and $\sum F_t$ are perpendicular to each other, the magnitude of the net force acting on the particle is:

$$
F_{\text{net}} = m a_{\text{net}} = m \sqrt{a_t^2 + a_c^2} = \sqrt{\left(\sum F_c\right)^2 + \left(\sum F_t\right)^2}
$$

---

## The Conical Pendulum

Suppose a small bob of mass $m$ is tied to a light string of length $L$ suspended from a fixed ceiling point and whirled in a horizontal circle of radius $r$ at a constant speed $v$. As the string sweeps out the surface of a cone, this arrangement is called a **conical pendulum**.

### Free-Body Diagram and Geometry

Let $\theta$ be the constant angle the string makes with the vertical, and let $h$ be the vertical height from the ceiling point to the center of the horizontal circle. From the right triangle formed by the string, the vertical axis, and the radius $r$:

![Conical pendulum diagram labeling string length L, suspension angle theta, height h, circle radius r, speed v, tension T, and weight mg](assets/conical-pendulum-fbd.webp)
*Figure: A conical pendulum of string length L and vertical height h swings at angle theta in a horizontal circle of radius r at speed v under the action of tension T and weight mg.*

$$
\sin\theta = \frac{r}{L}, \qquad \cos\theta = \frac{h}{L} = \frac{\sqrt{L^2 - r^2}}{L}
$$

Only two real forces act on the bob:

1. The **tension** $T$ directed along the string towards the suspension point.
2. The **weight** $mg$ directed vertically downward.

Resolving the tension $T$ into vertical and horizontal (inward radial) components:

- **Horizontal (radial) component:** $T \sin\theta$ points directly towards the center of the horizontal circle and provides the necessary centripetal force.
- **Vertical component:** $T \cos\theta$ points upward and balances the downward weight $mg$ (since there is no vertical acceleration).

Applying Newton's second law along both directions:

$$
T \sin\theta = \frac{mv^2}{r}
$$

$$
T \cos\theta = mg
$$

### Deriving Speed, Angular Velocity, Tension, and Time Period

Dividing the radial equation by the vertical equation eliminates both $T$ and $m$:

$$
\frac{T \sin\theta}{T \cos\theta} = \frac{mv^2 / r}{mg} \implies \tan\theta = \frac{v^2}{rg}
$$

Solving for the linear speed $v$:

$$
v = \sqrt{r g \tan\theta}
$$

Using $\omega = \frac{v}{r}$ and substituting $r = L \sin\theta$ and $h = L \cos\theta = (L^2 - r^2)^{1/2}$, we find the angular speed $\omega$:

$$
\omega = \frac{v}{r} = \sqrt{\frac{g \tan\theta}{r}} = \sqrt{\frac{g \sin\theta}{r \cos\theta}} = \sqrt{\frac{g}{h}} = \sqrt{\frac{g}{L \cos\theta}} = \sqrt{\frac{g}{(L^2 - r^2)^{1/2}}}
$$

From the vertical equilibrium equation $T \cos\theta = mg$, we obtain the tension $T$ in the string:

$$
T = \frac{mg}{\cos\theta} = \frac{mgL}{(L^2 - r^2)^{1/2}}
$$

Finally, the time period $T_{\text{period}}$ of one complete revolution is:

$$
T_{\text{period}} = \frac{2\pi}{\omega} = 2\pi \sqrt{\frac{r}{g \tan\theta}} = 2\pi \sqrt{\frac{L \cos\theta}{g}}
$$

Notice that the time period depends only on the vertical height $h = L \cos\theta$ and $g$, and is independent of the mass $m$ of the bob.

---

## Progressive Worked Examples

### Example 1: Block in a Smooth Vertical Circular Groove

A block of mass $m$ moves with speed $v$ against a smooth, fixed vertical circular groove of radius $r$ kept on a smooth horizontal floor. Find:
1. The normal reaction of the floor on the block ($N_F$).
2. The normal reaction of the vertical wall on the block ($N_W$).

**Idea / Strategy:** Separate the motion into vertical equilibrium (no vertical acceleration) and horizontal circular motion (inward normal reaction from the wall provides the centripetal force).

**Step 1   Vertical equilibrium:**
In the vertical direction, the downward weight $mg$ is balanced by the upward normal reaction of the floor $N_F$. Since there is no vertical motion:

$$
N_F = mg
$$

**Step 2   Horizontal radial motion:**
Because both the floor and the groove wall are smooth, there is no friction. The only horizontal force acting on the block towards the center of the circle is the normal reaction $N_W$ exerted by the vertical wall. Equating this to the required centripetal force:

$$
N_W = \frac{mv^2}{r}
$$

---

### Example 2: Block on a Rotating Turntable

A block of mass $m$ is kept on the edge of a horizontal turntable of radius $R$, which is rotating with constant angular velocity $\omega$ (along with the block) about its vertical axis. If the coefficient of friction is $\mu$, find the friction force between the block and the table.

**Idea / Strategy:** Identify what real horizontal force prevents the block from sliding off the smooth-looking surface of the turntable static friction directed radially inward supplies the centripetal force.

**Step 1   Identify the centripetal force:**
Since the block moves in a horizontal circle of radius $R$ with angular velocity $\omega$ without slipping, it has an inward centripetal acceleration $a_c = \omega^2 R$. The only horizontal force available to provide this acceleration is the friction force $f$ between the block and the turntable.

**Step 2   Apply Newton's second law radially:**

$$
f = \text{Centripetal force} = m \omega^2 R
$$

*(Note: As long as the block rotates with the table without slipping, the actual friction force equals $m\omega^2 R$, which must not exceed the limiting friction $\mu mg$.)*

---

### Example 3: Mass Attached to a Rotating Spring

A block of mass $m$ is tied to a spring of spring constant $k$ and natural length $\ell$, while the other end of the spring is fixed at $O$. If the block moves in a circular path on a smooth horizontal surface with constant angular velocity $\omega$, find the tension in the spring.

**Idea / Strategy:** When the mass rotates, the spring stretches by an extension $x$, increasing the radius of the circular path from $\ell$ to $(\ell + x)$. The spring force $kx$ provides the centripetal force for this new radius.

**Step 1   Set up the radial equation:**
Let $x$ be the extension in the spring. The radius of the circle is $r = \ell + x$. The inward spring force $kx$ provides the centripetal force:

$$
kx = m \omega^2 (\ell + x)
$$

**Step 2   Solve for extension $x$:**
Expand and group terms containing $x$:

$$
kx = m \omega^2 \ell + m \omega^2 x
$$

$$
(k - m \omega^2) x = m \omega^2 \ell \implies x = \frac{m \omega^2 \ell}{k - m \omega^2}
$$

**Step 3   Calculate the tension in the spring:**
The tension in the spring is $T = kx$:

$$
T = k \left( \frac{m \omega^2 \ell}{k - m \omega^2} \right) = \frac{k m \omega^2 \ell}{k - m \omega^2}
$$

---

### Example 4: Ball in a Rotating Hemispherical Bowl

A hemispherical bowl of radius $R$ is rotating about its vertical axis of symmetry with angular speed $\omega$. A small ball kept in the bowl rotates with the bowl without slipping on its smooth surface, and the radius through the ball makes an angle $\alpha$ with the vertical. Find the angular speed $\omega$ at which the bowl is rotating.

**Idea / Strategy:** Draw the FBD of the ball. Only normal reaction $N$ (directed along the radius towards the center of the hemisphere) and weight $mg$ act on it. Resolve $N$ vertically and radially towards the axis of rotation.

**Step 1   Find the radius of the horizontal circle:**
The ball moves in a horizontal circle centered at point $A$ on the vertical axis. From geometry, the radius of this circle is:

$$
r = R \sin\alpha
$$

**Step 2   Write radial and vertical force equations:**
Two forces act on the ball: normal reaction $N$ and weight $mg$.
- **Radial direction (towards $A$):**

$$
N \sin\alpha = m r \omega^2 = m (R \sin\alpha) \omega^2
$$

Canceling $\sin\alpha$ from both sides (for $\alpha \neq 0$):

$$
N = m R \omega^2
$$

- **Vertical direction (equilibrium):**

$$
N \cos\alpha = mg
$$

**Step 3   Solve for $\omega$:**
Substitute $N = m R \omega^2$ into the vertical equation (or divide the two equations):

$$
(m R \omega^2) \cos\alpha = mg \implies \frac{1}{\cos\alpha} = \frac{\omega^2 R}{g}
$$

$$
\omega = \sqrt{\frac{g}{R \cos\alpha}}
$$

---

### Example 5: Block on a Rough Horizontal Table Tied to a String

A block of mass $m$ is tied to a string and moves on a rough horizontal table with speed $v$ in a circle of radius $R$. The coefficient of friction between the block and the table is $\mu$. Find the tension $T$ in the string.

**Idea / Strategy:** Both static friction and string tension can pull inward towards the center. Static friction adjusts itself first up to its maximum (limiting) value $\mu mg$; the string only becomes taut if friction alone is insufficient to supply $\frac{mv^2}{R}$.

**Step 1   Determine the required centripetal force:**
The magnitude of the required centripetal force is:

$$
F_c = \frac{mv^2}{R}
$$

The maximum (limiting) static friction available is $f_{\text{max}} = \mu mg$.

**Step 2   Analyze the two cases:**
- **Case 1:** If limiting friction is greater than or equal to the required centripetal force ($\mu mg \ge \frac{mv^2}{R}$), static friction alone provides the entire centripetal force, so the string remains slack:

$$
T = 0
$$

- **Case 2:** If limiting friction is less than the required centripetal force ($\mu mg < \frac{mv^2}{R}$), friction reaches its limiting value $f_r = \mu mg$ and combines with the string tension $T$ to provide the centripetal force:

$$
T + f_r = \frac{mv^2}{R}
$$

$$
T = \frac{mv^2}{R} - \mu mg
$$

---

### Example 6: Maximum Revolutions Before a String Breaks

A string breaks under a load of $50\text{ kg}$. A mass of $1\text{ kg}$ is attached to one end of the string of length $L = 10\text{ m}$ and is rotated in a horizontal circle. Calculate the greatest number of revolutions that the mass can make in one second without breaking the string. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Convert the breaking load into maximum tension $T_{\max} = 50 \times 10 = 500\text{ N}$. Relate the tension in the conical-pendulum geometry to the angular speed $\omega = 2\pi n$ using $T \sin\theta = m\omega^2 r$ and $r = L \sin\theta$.

**Step 1   Find the breaking tension and radius relation:**
The maximum tension the string can withstand is:

$$
T_{\max} = 50 \times 10 = 500\text{ N}
$$

For a string of length $L$ making angle $\theta$ with the vertical, the circle radius is $r = L \sin\theta$.

**Step 2   Relate tension to frequency $n$:**
In the horizontal radial direction:

$$
T \sin\theta = m \omega^2 r = m \omega^2 (L \sin\theta) \implies T = m \omega^2 L
$$

At the breaking limit, $\omega = \omega_{\max} = 2\pi n_{\max}$ and $T = T_{\max}$:

$$
T_{\max} = m (2\pi n_{\max})^2 L
$$

**Step 3   Solve for $n_{\max}$:**

$$
n_{\max} = \frac{1}{2\pi} \sqrt{\frac{T_{\max}}{m L}} = \frac{1}{2\pi} \sqrt{\frac{500}{1 \times 10}} = \frac{\sqrt{50}}{2\pi}\text{ revolutions per second}
$$

---

### Example 7: Net Force as a Function of Time in NUCM

A particle of mass $m$ starts from rest at $t = 0$ in a circle of radius $R$ with a tangential acceleration of constant magnitude $a$. Find the net force $F_{\text{net}}$ as a function of time $t$.

**Idea / Strategy:** In NUCM, the net force combines the constant tangential force $ma_t$ and the time-varying centripetal force $ma_c$. First express speed $v$ as a function of $t$, then compute $a_c = \frac{v^2}{R}$, and finally take the vector magnitude.

**Step 1   Find speed and centripetal acceleration as functions of $t$:**
Since the particle starts from rest ($u = 0$) with constant tangential acceleration $a_t = a$:

$$
v = 0 + a t = a t
$$

Therefore, the centripetal acceleration at time $t$ is:

$$
a_c = \frac{v^2}{R} = \frac{a^2 t^2}{R}
$$

**Step 2   Compute the net force $F_{\text{net}}$:**
Using $F_{\text{net}} = m a_{\text{net}} = m \sqrt{a_t^2 + a_c^2}$:

$$
F_{\text{net}} = m \sqrt{a^2 + \left( \frac{a^2 t^2}{R} \right)^2} = m a \sqrt{1 + \frac{a^2 t^4}{R^2}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Centripetal force | $F_c = \frac{mv^2}{r} = m\omega^2 r$ | Net inward radial force ($\text{N}$) |
| Tangential force | $F_t = m\frac{dv}{dt} = m\alpha r$ | Net force along tangent ($\text{N}$) |
| Net force (NUCM) | $F_{\text{net}} = \sqrt{(\sum F_c)^2 + (\sum F_t)^2}$ | Magnitude of total force ($\text{N}$) |
| Conical pendulum speed | $v = \sqrt{r g \tan\theta}$ | Linear speed of bob ($\text{m/s}$) |
| Conical pendulum angular speed | $\omega = \sqrt{\frac{g}{h}} = \sqrt{\frac{g}{L\cos\theta}}$ | Angular speed ($\text{rad/s}$) |
| Conical pendulum tension | $T = \frac{mg}{\cos\theta} = \frac{mgL}{(L^2 - r^2)^{1/2}}$ | String tension ($\text{N}$) |
| Conical pendulum period | $T_{\text{period}} = 2\pi\sqrt{\frac{L\cos\theta}{g}}$ | Time for one revolution ($\text{s}$) |
| Rotating spring tension | $T = \frac{km\omega^2\ell}{k - m\omega^2}$ | Spring tension ($\text{N}$), for $k > m\omega^2$ |
| Rotating bowl equilibrium | $\omega = \sqrt{\frac{g}{R\cos\alpha}}$ | Bowl angular speed ($\text{rad/s}$) |

---

## Common Mistakes and JEE Traps

1. **Treating $\frac{mv^2}{r}$ as an extra force on the FBD:**
   - **Wrong:** Drawing tension $T$, friction $f$, *and* an inward arrow labeled $\frac{mv^2}{r}$, then writing $T + f + \frac{mv^2}{r} = 0$.
   - **Right:** $\frac{mv^2}{r}$ is the *resultant* ($m a_c$) on the right-hand side of Newton's second law. Only draw real physical forces on the FBD, then equate their inward sum to $\frac{mv^2}{r}$.

2. **Forgetting spring extension changes the circle radius:**
   - **Wrong:** Writing $kx = m\omega^2 \ell$ using the unstretched length $\ell$ as the radius.
   - **Right:** When the spring stretches by $x$, the mass orbits at radius $r = \ell + x$, so $kx = m\omega^2(\ell + x)$.

3. **Assuming friction is always $\mu mg$ on a rough table with a string:**
   - **Wrong:** Always setting $T = \frac{mv^2}{R} - \mu mg$ for any speed $v$.
   - **Right:** Static friction only rises as needed. If $\frac{mv^2}{R} \le \mu mg$, friction alone is enough and $T = 0$. Only when $\frac{mv^2}{R} > \mu mg$ does tension become non-zero.

4. **Using $\cos\theta$ vs $\sin\theta$ incorrectly in a conical pendulum:**
   - **Wrong:** Writing $T \cos\theta = \frac{mv^2}{r}$ or $r = L \cos\theta$.
   - **Right:** Since $\theta$ is measured from the *vertical*, $r = L \sin\theta$, the vertical component is $T \cos\theta = mg$, and the horizontal radial component is $T \sin\theta = \frac{mv^2}{r}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A block of mass $2\text{ kg}$ rests on a horizontal turntable at a distance $0.5\text{ m}$ from the axis of rotation. The turntable rotates with a constant angular velocity of $4\text{ rad/s}$ without the block slipping. What is the magnitude of the friction force acting on the block?

<details>
<summary>Show Answer & Explanation</summary>

The friction force provides the entire centripetal force:

$$
f = m \omega^2 R = 2 \times (4)^2 \times 0.5 = 16\text{ N}
$$

</details>

**Question 2:** A conical pendulum has a string of length $L = 1\text{ m}$ and makes an angle $\theta = 60^\circ$ with the vertical while revolving in a horizontal circle. Find its time period in terms of $\pi$ and $g$.

<details>
<summary>Show Answer & Explanation</summary>

Using the conical pendulum time period formula $T_{\text{period}} = 2\pi\sqrt{\frac{L \cos\theta}{g}}$:

$$
T_{\text{period}} = 2\pi \sqrt{\frac{1 \times \cos 60^\circ}{g}} = 2\pi \sqrt{\frac{1}{2g}} = \pi \sqrt{\frac{2}{g}}
$$

</details>

**Question 3:** A block of mass $1\text{ kg}$ is tied to a string and moves in a horizontal circle of radius $R = 2\text{ m}$ on a rough table ($\mu = 0.4$) at a speed $v = 2\text{ m/s}$. What is the tension in the string? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

First compare the required centripetal force with the limiting static friction:

$$
F_c = \frac{mv^2}{R} = \frac{1 \times (2)^2}{2} = 2\text{ N}
$$

$$
f_{\max} = \mu m g = 0.4 \times 1 \times 10 = 4\text{ N}
$$

Since $f_{\max} > F_c$, static friction alone supplies the $2\text{ N}$ centripetal force, so the tension in the string is:

$$
T = 0\text{ N}
$$

</details>

