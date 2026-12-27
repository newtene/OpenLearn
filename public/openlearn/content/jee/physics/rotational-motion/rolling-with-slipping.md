## Introduction

Have you ever watched a bowling ball leave a bowler's hand? At first, the ball skids rapidly down the oiled lane without spinning much its bottom surface scrapes along the floor. Moments later, friction slows its forward skid while spinning it up, until the ball settles into a smooth, effortless roll without any skidding at all. A similar thing happens when a car's tires lock during sudden braking, or when a spinning top or coin is dropped onto a rough table.

In physics, that initial skidding phase is called **rolling with slipping**, and the smooth, non-skidding phase that follows is **pure rolling** (rolling without slipping). Understanding how kinetic friction bridges these two states and how to predict whether a sliding, spinning object will eventually roll forward, roll backward, or come to a complete stop is one of the most rewarding and heavily tested topics in rotational dynamics.

### Prerequisites

Before diving in, make sure you are comfortable with:
- **Kinematics of linear and angular motion**: $v = u + at$ and $\omega = \omega_0 + \alpha t$.
- **Moment of inertia ($I$) and radius of gyration ($K$)**: $I_{CM} = mK^2$ (for example, $K^2/R^2 = 1$ for a ring, $1/2$ for a disc or solid cylinder, $2/5$ for a solid sphere, and $2/3$ for a hollow sphere).
- **Newton's second law for translation and rotation**: $F_{net} = ma$ and $\tau_{net} = I\alpha$.
- **Angular momentum of a rigid body**: $L = mv_{CM}R + I_{CM}\omega$ (with appropriate signs for direction).

---

## Pure Rolling vs. Rolling with Slipping

When a circular rigid body of radius $R$ moves on a flat surface with center-of-mass velocity $v$ and angular velocity $\omega$ (clockwise for rightward motion), the velocity of any point on the rim is the vector sum of its translational velocity and rotational velocity. At the **point of contact** with the ground, translation pushes it forward with speed $v$, while clockwise rotation pushes it backward with speed $\omega R$.

![Diagram showing rolling motion as the sum of pure translation and pure rotation](assets/crtm-decomposition.webp)
*Figure: Pure rolling is the superposition of pure translation of the center of mass and pure rotation about the center of mass, resulting in zero velocity at the bottom contact point.*

Thus, the net velocity of the contact point relative to the ground is $v - \omega R$:

- **Pure rolling ($v = \omega R$)**: The point of contact is instantaneously at rest relative to the surface. On a rough surface, no kinetic friction acts; if no external horizontal force is applied, the body continues rolling indefinitely.
- **Forward slipping ($v > \omega R$)**: The contact point slides forward relative to the ground. Kinetic friction $f_k = \mu N$ acts **backward** to oppose this slipping, which decreases $v$ and increases $\omega$ until $v = \omega R$.
- **Backward slipping ($v < \omega R$)**: The contact point slides backward relative to the ground. Kinetic friction $f_k = \mu N$ acts **forward** to oppose this slipping, which increases $v$ and decreases $\omega$ until $v = \omega R$.
- **Smooth surface**: Since there is no friction ($f_k = 0$), neither $v$ nor $\omega$ changes, so a body with $v \neq \omega R$ can never transition to pure rolling.

| Initial Condition on Rough Surface | Contact Point Motion | Direction of Kinetic Friction $f_k$ | Effect on $v$ and $\omega$ |
| :--- | :--- | :--- | :--- |
| $v = \omega R$ | Instantaneously at rest | Zero ($f_k = 0$) | Both $v$ and $\omega$ remain constant |
| $v > \omega R$ | Slides forward | Backward (opposes $v$) | $v$ decreases, $\omega$ increases until $v = \omega R$ |
| $v < \omega R$ | Slides backward | Forward (along $v$) | $v$ increases, $\omega$ decreases until $v = \omega R$ |

---

## Transition from Pure Sliding to Pure Rolling

Imagine pushing a non-spinning wheel or bowling ball across a rough horizontal floor so that it starts with pure translation: initial linear velocity $v_0$ and initial angular velocity $\omega_0 = 0$.

### Physical Intuition

Because the bottom of the body is moving forward at speed $v_0$ while not spinning at all ($v_0 > \omega_0 R = 0$), the ground exerts a **backward** kinetic friction force $f_k = \mu mg$. This single force does two jobs at the same time:
1. It **slows down** the forward motion of the center of mass.
2. It creates a clockwise torque about the center of mass that **spins up** the body.

Once the increasing $\omega R$ catches up to the decreasing $v$, the contact point stops slipping, kinetic friction vanishes, and pure rolling begins.

### Linear Retardation and Velocity

From the free-body diagram on a horizontal surface, the normal reaction balances gravity:

$$
N = mg
$$

The kinetic friction force acting backward is:

$$
f_k = \mu N = \mu mg
$$

By Newton's second law, the linear retardation $a$ of the center of mass is:

$$
a = \frac{f_k}{m} = \mu g
$$

Using $v = u - at$ with initial velocity $u = v_0$, the linear velocity at time $t$ is:

$$
v = v_0 - \mu g t
$$

### Angular Acceleration and Angular Velocity

The kinetic friction force acts at a perpendicular distance $R$ from the center of mass, producing a clockwise torque $\tau = f_k R = \mu mgR$. Writing the moment of inertia in terms of the radius of gyration $K$ as $I = mK^2$:

$$
\alpha = \frac{\tau}{I} = \frac{\mu mgR}{mK^2} = \frac{\mu g R}{K^2}
$$

Since the body starts with $\omega_0 = 0$, the angular velocity at time $t$ is:

$$
\omega = \omega_0 + \alpha t = \frac{\mu g R}{K^2} t
$$

### Time to Reach Pure Rolling

Pure rolling begins at the instant $t$ when $v = \omega R$:

$$
v_0 - \mu g t = \left(\frac{\mu g R}{K^2} t\right) R
$$

Rearranging to solve for $t$:

$$
v_0 = \mu g t \left(1 + \frac{R^2}{K^2}\right)
$$

$$
t = \frac{v_0}{\mu g \left(1 + \frac{R^2}{K^2}\right)}
$$

### Final Pure Rolling Velocity

Substituting this time $t$ back into $v = v_0 - \mu g t$:

$$
v = v_0 - \frac{v_0}{1 + \frac{R^2}{K^2}} = v_0 \left(\frac{\frac{R^2}{K^2}}{1 + \frac{R^2}{K^2}}\right)
$$

Dividing numerator and denominator by $R^2 / K^2$ gives the clean final form:

$$
v = \frac{v_0}{1 + \frac{K^2}{R^2}}
$$

Notice that the final velocity $v$ is **independent of the coefficient of friction $\mu$**! A rougher surface makes the transition happen faster (smaller $t$), but the final pure rolling speed depends only on the shape factor $K^2/R^2$.

### Work Done by Kinetic Friction

During the sliding phase, kinetic friction dissipates mechanical energy as heat. By the work-energy theorem, the work done by friction equals the change in total kinetic energy ($K_f - K_i$):

$$
K_i = \frac{1}{2} m v_0^2
$$

$$
K_f = \frac{1}{2} m v^2 + \frac{1}{2} I \omega^2 = \frac{1}{2} m v^2 \left(1 + \frac{K^2}{R^2}\right) = \frac{1}{2} m \frac{v_0^2}{\left(1 + \frac{K^2}{R^2}\right)}
$$

Therefore, the magnitude of work done (energy lost) in sliding by kinetic friction is:

$$
|W_f| = K_i - K_f = \frac{1}{2} m v_0^2 - \frac{1}{2} m \frac{v_0^2}{1 + \frac{K^2}{R^2}} = \frac{m v_0^2}{2 \left(1 + \frac{R^2}{K^2}\right)}
$$

---

## Transition from Pure Spin to Pure Rolling

Now consider the reverse scenario: a uniform solid cylinder of mass $m$ and radius $R$ is given a pure spin with initial angular velocity $\omega_0$ (clockwise) and **zero initial linear velocity** ($v_0 = 0$), and then placed gently on a rough horizontal surface.

### Physical Intuition

At the moment of contact, the bottom of the cylinder tries to sweep backward at speed $\omega_0 R$ while the center is stationary ($v_0 = 0 < \omega_0 R$). To oppose this backward slip, kinetic friction $f_k = \mu mg$ acts **forward**. This forward friction simultaneously:
1. **Accelerates** the center of mass forward from rest.
2. Creates a counter-clockwise torque that **slows down** the clockwise spin.

### Angular Deceleration and Linear Acceleration

For a solid cylinder, the moment of inertia about its central axis is $I = \frac{1}{2}mR^2$. The torque from kinetic friction is $\tau = f_k R = \mu mgR$, which opposes $\omega_0$:

$$
\alpha = \frac{\tau}{I} = \frac{\mu mgR}{\frac{1}{2}mR^2} = \frac{2\mu g}{R}
$$

The angular velocity at time $t$ is therefore:

$$
\omega = \omega_0 - \alpha t = \omega_0 - \frac{2\mu g}{R} t
$$

Meanwhile, the forward kinetic friction gives the center of mass a linear acceleration:

$$
a = \frac{f_k}{m} = \mu g
$$

Since $v_0 = 0$, the linear velocity at time $t$ is:

$$
v = \mu g t
$$

### Final Angular Velocity and Time to Pure Rolling

Pure rolling starts when $v = \omega R$, which means $\mu g t = \omega R$. Substituting $\mu g t = \omega R$ into the $\omega(t)$ equation:

$$
\omega = \omega_0 - \frac{2(\mu g t)}{R} = \omega_0 - \frac{2(\omega R)}{R} = \omega_0 - 2\omega
$$

$$
3\omega = \omega_0 \implies \omega = \frac{\omega_0}{3}
$$

The corresponding linear velocity is $v = \frac{\omega_0 R}{3}$, and the time taken to reach pure rolling is:

$$
t = \frac{v}{\mu g} = \frac{\omega_0 R}{3\mu g}
$$

### Distance Travelled Before Pure Rolling

Using the kinematic relation $v^2 = u^2 + 2as$ with $u = 0$, $v = \frac{\omega_0 R}{3}$, and $a = \mu g$:

$$
\left(\frac{\omega_0 R}{3}\right)^2 = 2\mu g s
$$

$$
s = \frac{\omega_0^2 R^2}{18\mu g}
$$

### Work Done by Kinetic Friction

In rolling with slipping, the point of contact moves differently from the center of mass, so we must account for both translation and rotation when calculating the work done by friction directly:

$$
W = -f_k R \Delta\theta + f_k \Delta s = -\mu mg R \Delta\theta + f_k \Delta s
$$

First, find the angular displacement $\Delta\theta$ during the time $t = \frac{\omega_0 R}{3\mu g}$:

$$
\Delta\theta = \omega_0 t - \frac{1}{2} \alpha t^2 = \omega_0 \left(\frac{\omega_0 R}{3\mu g}\right) - \frac{1}{2} \left(\frac{2\mu g}{R}\right) \left(\frac{\omega_0 R}{3\mu g}\right)^2
$$

$$
\Delta\theta = \frac{\omega_0^2 R}{3\mu g} - \frac{\omega_0^2 R}{9\mu g} = \frac{2\omega_0^2 R}{9\mu g}
$$

Now substitute $\Delta\theta$ and $\Delta s = \frac{\omega_0^2 R^2}{18\mu g}$ into the work expression:

$$
W = -\mu mg R \left(\frac{2\omega_0^2 R}{9\mu g}\right) + \mu mg \left(\frac{\omega_0^2 R^2}{18\mu g}\right)
$$

$$
W = -\frac{2 m \omega_0^2 R^2}{9} + \frac{m \omega_0^2 R^2}{18} = -\frac{3 m \omega_0^2 R^2}{18} = -\frac{m \omega_0^2 R^2}{6}
$$

We can double-check this using the work-energy theorem ($W_{f_k} = \Delta K$):

$$
W_{f_k} = \left[\frac{1}{2} m \left(\frac{\omega_0 R}{3}\right)^2 + \frac{1}{2} \left(\frac{1}{2}mR^2\right)\left(\frac{\omega_0}{3}\right)^2\right] - \frac{1}{2} \left(\frac{1}{2}mR^2\right)\omega_0^2 = -\frac{m\omega_0^2 R^2}{6}
$$

Both methods agree completely.

---

## Conservation of Angular Momentum About the Point of Contact

What if a body is launched with **arbitrary** initial linear velocity $v$ and arbitrary initial angular velocity $\omega$ (clockwise or counter-clockwise)? Do we always need to track accelerations and times to know what happens at the end?

### Why Angular Momentum About the Contact Point Is Conserved

Consider any point $P$ fixed on the horizontal ground along the line of motion. During the slipping phase, three forces act on the body:
- Gravity $mg$ downward and Normal reaction $N = mg$ upward. Since $N = mg$ and both act along the same vertical line through the center of mass, their torques about $P$ cancel out.
- Kinetic friction $f_k$ acting horizontally along the ground surface. Because its line of action passes directly through $P$, its lever arm about $P$ is zero, so $\tau_{f_k} = 0$.

Since the net external torque about $P$ is zero, the **total angular momentum about the point of contact $P$ is conserved** throughout the transition:

$$
L = m v_{CM} R + I_{CM} \omega = \text{constant}
$$

Here, if we take rightward $v_{CM}$ and **clockwise** $\omega$ as positive (so that pure rolling forward has $v_{CM} > 0$ and $\omega > 0$):
- If $L > 0$, the final pure rolling state must have $v > 0$, meaning the body **rolls forward** (along the initial velocity direction).
- If $L < 0$, the final pure rolling state must have $v < 0$, meaning the body **rolls backward** (opposite to the initial velocity direction).
- If $L = 0$, the body **stops completely** ($v = 0$ and $\omega = 0$).

```mermaid
flowchart TD
    A["Compute initial L about contact point: L = m*v_CM*R + I_CM*omega"] --> B{"Check sign of L"}
    B -->|"L > 0"| C["Rolls forward in initial v direction"]
    B -->|"L = 0"| D["Stops completely (v = 0, omega = 0)"]
    B -->|"L < 0"| E["Rolls backward opposite to initial v"]
```

---

## Worked Examples

### Example 1: Hollow Sphere with Forward Slipping

A hollow sphere of mass $M$ and radius $R$ is projected on a rough horizontal surface with initial linear velocity $v_0$ to the right and clockwise angular velocity $\omega_0 = \frac{v_0}{2R}$. Find its linear velocity after it starts pure rolling.

**Idea / Strategy:** Check whether $v_0 > \omega_0 R$ or $v_0 < \omega_0 R$ to determine the direction of kinetic friction, then write $v(t)$ and $\omega(t)$ and enforce the pure rolling condition $v(t) = \omega(t) R$.

1. Compare $v_0$ and $\omega_0 R$:
   

$$
\omega_0 R = \left(\frac{v_0}{2R}\right)R = \frac{v_0}{2} < v_0
$$

   Since $v_0 > \omega_0 R$, the sphere slips forward, so kinetic friction $f = \mu Mg$ acts **backward**.

2. Write the linear velocity as a function of time ($a_{CM} = f/M$ backward):
   

$$
v(t) = v_0 - \frac{f}{M} t
$$

3. For a hollow sphere, $I = \frac{2}{3}MR^2$. The friction torque $fR$ is clockwise (in the same sense as $\omega_0$), so the angular acceleration is:
   

$$
\alpha = \frac{fR}{\frac{2}{3}MR^2} = \frac{3f}{2MR}
$$

   Thus, the clockwise angular velocity at time $t$ is:
   

$$
\omega(t) = \omega_0 + \frac{3f}{2MR} t = \frac{v_0}{2R} + \frac{3f}{2MR} t
$$

4. Pure rolling begins when $v(t) = R\omega(t)$:
   

$$
v(t) = \frac{v_0}{2} + \frac{3f}{2M} t
$$

   From step 2, $\frac{f}{M} t = v_0 - v(t)$. Substitute this into the equation above:
   

$$
v(t) = \frac{v_0}{2} + \frac{3}{2}\big(v_0 - v(t)\big)
$$

   

$$
v(t) + \frac{3}{2}v(t) = \frac{v_0}{2} + \frac{3v_0}{2} = 2v_0
$$

   

$$
\frac{5}{2} v(t) = 2v_0 \implies v(t) = \frac{4v_0}{5}
$$

Thus, the hollow sphere rolls with linear velocity $\frac{4v_0}{5}$ in the forward direction.

---

### Example 2: Multi-Case Disc with Varying Initial Velocities and Spins

A uniform disc of mass $m$ and radius $R$ ($I_{CM} = \frac{1}{2}mR^2$) moves on a rough horizontal surface with initial center-of-mass velocity $v$ to the right in four different cases:
- **Case A**: $\omega_0 = \frac{v}{2R}$ (anticlockwise)
- **Case B**: $\omega_0 = \frac{2v}{R}$ (clockwise)
- **Case C**: $\omega_0 = \frac{2v}{R}$ (anticlockwise)
- **Case D**: $\omega_0 = \frac{4v}{R}$ (anticlockwise)

In each case, determine (i) the initial direction of friction, and (ii) whether the disc finally rolls forward, rolls backward, or stops.

**Idea / Strategy:** Use the contact-point velocity to find the initial direction of friction, and use conservation of angular momentum about the contact point ($L = mv_{CM}R + I_{CM}\omega$, taking clockwise and rightward as positive) to predict the final motion.

#### Case A: $v$ right, $\omega_0 = \frac{v}{2R}$ anticlockwise

- **Friction direction**: Both translation ($v$ right) and anticlockwise rotation ($\omega_0 R = \frac{v}{2}$ right at the bottom) push the contact point to the right, so kinetic friction acts **opposite to $v$** (to the left).
- **Angular momentum about contact point**:
  

$$
L = mvR - \frac{1}{2}mR^2 \left(\frac{v}{2R}\right) = mvR - \frac{1}{4}mvR = +\frac{3}{4}mvR > 0
$$

  Since $L > 0$, the disc **finally rolls forward** (along the initial direction of $v$).

#### Case B: $v$ right, $\omega_0 = \frac{2v}{R}$ clockwise

- **Friction direction**: Clockwise rotation gives the bottom point a backward speed $\omega_0 R = 2v$, while translation gives $v$ forward. Since $2v > v$, the net velocity of the contact point is backward (left), so kinetic friction acts **forward** (along $v$).
- **Angular momentum about contact point**:
  

$$
L = mvR + \frac{1}{2}mR^2 \left(\frac{2v}{R}\right) = mvR + mvR = +2mvR > 0
$$

  Since $L > 0$, the disc **finally rolls forward** (along the initial direction of $v$).

#### Case C: $v$ right, $\omega_0 = \frac{2v}{R}$ anticlockwise

- **Friction direction**: Both translation and anticlockwise rotation move the contact point to the right, so kinetic friction acts **opposite to $v$** (to the left).
- **Angular momentum about contact point**:
  

$$
L = mvR - \frac{1}{2}mR^2 \left(\frac{2v}{R}\right) = mvR - mvR = 0
$$

  Since $L = 0$, the disc **finally stops**.

#### Case D: $v$ right, $\omega_0 = \frac{4v}{R}$ anticlockwise

- **Friction direction**: Both translation and anticlockwise rotation move the contact point to the right, so kinetic friction acts **opposite to $v$** (to the left).
- **Angular momentum about contact point**:
  

$$
L = mvR - \frac{1}{2}mR^2 \left(\frac{4v}{R}\right) = mvR - 2mvR = -mvR < 0
$$

  Since $L < 0$, the disc **finally rolls backward** (opposite to the initial direction of $v$).

---

### Example 3: Condition for a Hollow Sphere to Stop Completely

A hollow sphere of mass $m$ and radius $R$ is projected horizontally along a rough surface with linear speed $v$ to the right and anticlockwise angular velocity $\omega_0$. Find the ratio $\frac{v}{\omega_0}$ so that the sphere stops moving after some time.

**Idea / Strategy:** For the sphere to stop completely, both $v$ and $\omega$ must reach zero at the exact same instant $t$. Equate the stopping times for translation and rotation.

1. Kinetic friction $f_k = \mu mg$ acts to the left, giving a linear deceleration $a = \mu g$. Setting $v_f = v - at = 0$:
   

$$
t = \frac{v}{\mu g}
$$

2. The friction torque $f_k R$ opposes the anticlockwise spin $\omega_0$. For a hollow sphere ($I = \frac{2}{3}mR^2$):
   

$$
\alpha = \frac{\mu mg R}{\frac{2}{3}mR^2} = \frac{3\mu g}{2R}
$$

   Setting $\omega = \omega_0 - \alpha t = 0$:
   

$$
t = \frac{2\omega_0 R}{3\mu g}
$$

3. Equating the two stopping times:
   

$$
\frac{v}{\mu g} = \frac{2\omega_0 R}{3\mu g} \implies \frac{v}{\omega_0} = \frac{2R}{3}
$$

(Notice that this matches $L = mvR - \frac{2}{3}mR^2\omega_0 = 0$!)

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Pure rolling condition | $v = \omega R$ | No slipping at contact point ($\text{m/s}$) |
| Pure sliding ($v_0, \omega_0 = 0$): linear deceleration | $a = \mu g$ | Retardation of CM ($\text{m/s}^2$) |
| Pure sliding ($v_0, \omega_0 = 0$): angular acceleration | $\alpha = \frac{\mu g R}{K^2}$ | Spin-up rate ($\text{rad/s}^2$) |
| Pure sliding ($v_0, \omega_0 = 0$): transition time | $t = \frac{v_0}{\mu g \left(1 + \frac{R^2}{K^2}\right)}$ | Time to reach pure rolling ($\text{s}$) |
| Pure sliding ($v_0, \omega_0 = 0$): final velocity | $v = \frac{v_0}{1 + \frac{K^2}{R^2}}$ | Pure rolling speed ($\text{m/s}$) |
| Pure spin cylinder ($\omega_0, v_0 = 0$): final spin | $\omega = \frac{\omega_0}{3}$ | Final angular speed ($\text{rad/s}$) |
| Pure spin cylinder ($\omega_0, v_0 = 0$): distance | $s = \frac{\omega_0^2 R^2}{18\mu g}$ | Distance before pure rolling ($\text{m}$) |
| Pure spin cylinder ($\omega_0, v_0 = 0$): friction work | $W = -\mu mg R \Delta\theta + f_k \Delta s = -\frac{m\omega_0^2 R^2}{6}$ | Energy dissipated ($\text{J}$) |
| Angular momentum about contact point | $L = m v_{CM} R + I_{CM} \omega$ | Conserved during slipping ($\text{kg}\cdot\text{m}^2/\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming kinetic friction does zero work during rolling with slipping, or computing $W_f = f_k \Delta s$ alone.
   **Right:** Unlike static friction in pure rolling, kinetic friction acts at a slipping contact point and **does negative work**, dissipating mechanical energy. Always include both rotational and translational work: $W = -f_k R \Delta\theta + f_k \Delta s$ (or use $W_f = \Delta K$).

2. **Wrong:** Thinking kinetic friction always opposes the center-of-mass velocity $v$.
   **Right:** Kinetic friction opposes the **relative motion at the point of contact**, not necessarily $v_{CM}$. When $v < \omega R$ (like pure spin with $v_0 = 0$, or Case B above), friction acts **in the same direction as $v_{CM}$** to speed up the center of mass.

3. **Wrong:** Forgetting the sign of $\omega$ when conserving angular momentum $L = m v_{CM} R + I_{CM}\omega$ about the contact point.
   **Right:** $m v_{CM} R$ and $I_{CM}\omega$ add up **only** when the rotation matches the forward rolling sense (clockwise for rightward $v_{CM}$). For backspin (anticlockwise $\omega$ with rightward $v_{CM}$), the two terms have **opposite signs**.

---

## Quick Check (Try It Yourself)

1. A solid sphere ($K^2/R^2 = 2/5$) is projected on a rough horizontal floor with pure sliding velocity $v_0$ and $\omega_0 = 0$. What is its speed once pure rolling begins?

<details>
<summary>Show Answer & Explanation</summary>

Using the pure sliding-to-rolling velocity formula with $\frac{K^2}{R^2} = \frac{2}{5}$:

$$v = \frac{v_0}{1 + \frac{K^2}{R^2}} = \frac{v_0}{1 + \frac{2}{5}} = \frac{5v_0}{7}$$

</details>

2. A uniform solid cylinder is spun to angular velocity $\omega_0$ and placed gently ($v_0 = 0$) on a rough horizontal table. What fraction of its initial kinetic energy is lost to friction before pure rolling begins?

<details>
<summary>Show Answer & Explanation</summary>

The initial kinetic energy is $K_i = \frac{1}{2} I \omega_0^2 = \frac{1}{2} \left(\frac{1}{2} m R^2\right)\omega_0^2 = \frac{1}{4} m \omega_0^2 R^2$.

From the pure-spin derivation, the work done by friction is $W_f = -\frac{1}{6} m \omega_0^2 R^2$, so the energy lost is $|W_f| = \frac{1}{6} m \omega_0^2 R^2$.

Therefore, the fraction of initial kinetic energy lost is:

$$\frac{|W_f|}{K_i} = \frac{\frac{1}{6} m \omega_0^2 R^2}{\frac{1}{4} m \omega_0^2 R^2} = \frac{4}{6} = \frac{2}{3}$$

</details>

3. A uniform ring ($I_{CM} = mR^2$) is projected to the right with speed $v_0$ and anticlockwise angular velocity $\omega_0 = \frac{3v_0}{2R}$ on a rough horizontal floor. Will it eventually roll forward, roll backward, or stop?

<details>
<summary>Show Answer & Explanation</summary>

Take rightward velocity and clockwise rotation as positive. Since $\omega_0$ is anticlockwise, it contributes negatively to the angular momentum about the point of contact:

$$L = m v_0 R - I_{CM} \omega_0 = m v_0 R - m R^2 \left(\frac{3v_0}{2R}\right) = -\frac{1}{2} m v_0 R < 0$$

Since $L < 0$, the ring will eventually **roll backward** (to the left).

</details>

