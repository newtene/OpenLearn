## Introduction

Imagine you are sitting on a spinning merry-go-round. The moment it picks up speed, you feel a strong pull pushing you outward toward the edge. If you let go of the handrail, you feel as if some invisible force threw you away from the center. Yet if a friend stands on the ground watching you, they see no outward push at all they simply see you wanting to continue in a straight line while the seat curves beneath you.

Understanding this difference in perspective is the heart of **centrifugal force** and **rotating frames**. In physics, we often need to analyze motion from the viewpoint of a rotating object such as a car turning a sharp corner, a bead sliding on a spinning rod, or water spinning inside a bucket. Knowing how to switch cleanly between a stationary (inertial) frame and a rotating (non-inertial) frame lets you solve complex circular motion problems with ease.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- Uniform circular motion, angular velocity $\omega$, and linear speed $v = \omega r$
- Centripetal acceleration $a_c = \frac{v^2}{r} = \omega^2 r$ directed toward the center
- Newton's laws of motion in inertial reference frames

---

## Inertial vs. Rotating Observers: Why Centrifugal Force Appears

To see where the idea of centrifugal force comes from, consider a body moving in a circular path under the action of a centripetal force (for example, a stone tied to a string being whirled in a circle). Suppose the centripetal force suddenly vanishes the string snaps!

How do two different observers describe what happens next?

### Observer A (Non-Rotating Inertial Frame)

Observer A stands on the ground and does not share the circular motion. From A's perspective, once the centripetal force disappears, there is no net horizontal force acting on the body. By Newton's first law, the body simply continues moving in a straight line along the tangent to the circle at the point of release. To Observer A, the body **flies off tangentially**.

![Vector diagram of an object in circular motion flying off tangentially when the centripetal force vanishes](assets/centripetal-cut-tangent.webp)
*Figure: Vector diagram illustrating an object in uniform circular motion flying off along a straight-line tangent once the inward centripetal force is removed.*

### Observer B (Rotating Non-Inertial Frame)

Observer B is sitting on the rotating platform and moves along the circular path with the body. Before the string snaps, the body is at rest relative to B. The moment the centripetal force vanishes, the body moves away from the center of rotation along the radius. To Observer B, it appears as if the body has been **thrown off radially outward** away from the center by some force.

| Feature | Observer A (Inertial Frame) | Observer B (Rotating Frame) |
| :--- | :--- | :--- |
| **Motion of observer** | Stationary (non-rotating) | Rotating with angular velocity $\omega$ |
| **Motion of body after release** | Flies off tangentially in a straight line | Appears thrown radially outward from the center |
| **Forces needed for Newton's laws** | Only real physical forces | Real physical forces plus centrifugal pseudo force |

---

## Definition and Properties of Centrifugal Force

When we work in a **non-inertial rotating frame of reference** one that rotates at a constant angular velocity $\omega$ with respect to an inertial frame Newton's laws of motion do not hold directly unless we account for the acceleration of the frame itself.

To apply Newton's laws inside this rotating frame, we introduce a **fictitious (or inertial) pseudo force** called the **centrifugal force**.

### Magnitude and Direction

For a particle of mass $m$ located at a distance $r$ from the axis of rotation, moving with angular velocity $\omega$ (or corresponding tangential speed $v = \omega r$ of the frame at that radius):

![Diagram comparing an inertial reference frame and a rotating reference frame with centrifugal force](assets/centrifugal-force-rotating-frame.webp)
*Figure: Comparison of circular motion as viewed from a stationary inertial reference frame versus a rotating non-inertial frame where the outward centrifugal force appears.*

$$
F_{\text{cf}} = \frac{mv^2}{r} = m\omega^2 r
$$

- **Magnitude:** Equal to the centripetal force, $\frac{mv^2}{r} = m\omega^2 r$.
- **Direction:** Always directed **radially outward**, away from the axis of rotation.
- **When to apply:** Centrifugal force is a fictitious force that must be applied **only** when analyzing motion from a rotating (non-inertial) frame of reference.

```mermaid
flowchart TD
    A["Choose your frame of reference"] --> B{"Is the frame rotating?"}
    B -- "No (Inertial frame)" --> C["Apply ONLY real forces (tension, gravity, normal, friction)"]
    C --> D["Set net inward radial force = mv²/r = mω²r"]
    B -- "Yes (Non-inertial rotating frame)" --> E["Apply real forces + outward centrifugal force mω²r"]
    E --> F["Use Newton's laws in the rotating frame (ΣF = ma_rel)"]
```

---

## Progressive Worked Examples

### Example 1: Conical Pendulum in a Rotating Frame

A small ball of mass $m$ attached to a string of length $L$ moves in a horizontal circle of radius $r$ with constant angular velocity $\omega$. The string makes an angle $\theta$ with the vertical. Find the relationship between $\omega$, $L$, and $\theta$ by analyzing the ball in a frame rotating with the ball.

![Free-body and geometry diagram of a conical pendulum](assets/conical-pendulum-fbd.webp)
*Figure: Diagram of a conical pendulum of length L and suspension angle θ moving in a horizontal circle of radius r at speed v, showing tension T and weight mg.*

**Idea / Strategy:**  
Switch to the non-inertial frame rotating at angular velocity $\omega$ with the ball. In this frame, the ball is at rest, so the vector sum of all real forces and the outward centrifugal force must be zero.

**Step 1: Identify all forces in the rotating frame.**  
Looking at the free-body diagram of the ball in the rotating frame:
- Weight $mg$ acting vertically downward.
- Tension $T$ acting along the string toward the point of suspension.
- Centrifugal force $m\omega^2 r$ acting radially outward (horizontally away from the vertical axis).

**Step 2: Apply equilibrium conditions.**  
Since the ball is stationary in the rotating frame, balance forces vertically and horizontally:

$$
T \cos\theta = mg
$$

$$
T \sin\theta = m\omega^2 r
$$

**Step 3: Solve for $\omega$.**  
Divide the second equation by the first:

$$
\tan\theta = \frac{\omega^2 r}{g}
$$

From the geometry of the pendulum, $r = L\sin\theta$. Substituting this in gives:

$$
\frac{\sin\theta}{\cos\theta} = \frac{\omega^2 L \sin\theta}{g}
$$

Canceling $\sin\theta$ (for $\theta \neq 0$):

$$
\omega = \sqrt{\frac{g}{L\cos\theta}}
$$

---

### Example 2: Ring Sliding Off a Smooth Rotating Rod

A ring of mass $m$ that can slide freely along a smooth rod of length $L$ is placed at the midpoint ($x = \frac{L}{2}$) of the rod. The rod is rotated with a constant angular velocity $\omega$ about a vertical axis passing through one of its ends. If the ring is released from rest at the midpoint, find:
1. The radial velocity $v$ of the ring when it just leaves the rod.
2. The net velocity $v'$ of the ring at the instant it leaves the rod.

![Diagram of a sliding bead on a rotating rod](assets/sliding-bead-rotating-rod.webp)
*Figure: Diagram of a bead sliding radially outward along a smooth rotating rod as it spins about a vertical axis.*

**Idea / Strategy:**  
Analyze the motion from the rotating frame of the rod. Since the rod is smooth, there is no friction along the rod. The only force driving the ring outward along the rod is the centrifugal force $m\omega^2 x$, which depends on the radial position $x$. Because acceleration varies with position, use $a = v\frac{dv}{dx}$ and integrate from $x = \frac{L}{2}$ to $x = L$. Finally, combine the radial velocity with the tangential velocity $\omega L$ to get the net speed.

**Step 1: Write the equation of motion in the rotating frame.**  
At any distance $x$ from the axis of rotation, the outward centrifugal force on the ring is $m\omega^2 x$. By Newton's second law along the rod:

$$
m\omega^2 x = ma
$$

$$
a = \omega^2 x
$$

**Step 2: Express acceleration in terms of velocity and position.**  
Using the chain rule relation $a = v\frac{dv}{dx}$:

$$
\omega^2 x = v\frac{dv}{dx}
$$

$$
v\,dv = \omega^2 x\,dx
$$

**Step 3: Integrate from the midpoint to the end of the rod.**  
At $x = \frac{L}{2}$, the ring is released from rest, so $v = 0$. At $x = L$, let its radial velocity be $v$. Integrating both sides:

$$
\int_{0}^{v} v\,dv = \int_{L/2}^{L} \omega^2 x\,dx
$$

$$
\left[\frac{v^2}{2}\right]_{0}^{v} = \omega^2 \left[\frac{x^2}{2}\right]_{L/2}^{L}
$$

$$
\frac{v^2}{2} = \omega^2 \left(\frac{L^2}{2} - \frac{L^2}{8}\right)
$$

$$
\frac{v^2}{2} = \omega^2 \left(\frac{3L^2}{8}\right)
$$

$$
v^2 = \frac{3}{4}\omega^2 L^2
$$

Taking the positive square root (since the ring moves outward):

$$
v = \frac{\sqrt{3}}{2}\omega L
$$

**Step 4: Find the net velocity when leaving the rod.**  
At the instant the ring reaches the end of the rod ($x = L$), it has two perpendicular components of velocity relative to the ground:
- Radial velocity along the rod: $v_r = v = \frac{\sqrt{3}}{2}\omega L$
- Tangential velocity perpendicular to the rod (because the rod rotates at $\omega$): $v_t = \omega L$

Since these two velocity components are perpendicular, the magnitude of the net velocity $v'$ is:

$$
v' = \sqrt{(\omega L)^2 + \left(\frac{\sqrt{3}}{2}\omega L\right)^2}
$$

$$
v' = \sqrt{\omega^2 L^2 + \frac{3}{4}\omega^2 L^2} = \sqrt{\frac{7}{4}\omega^2 L^2} = \frac{\sqrt{7}}{2}\omega L
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Centrifugal force | $F_{\text{cf}} = \frac{mv^2}{r} = m\omega^2 r$ | Radially outward pseudo force in a rotating frame ($\text{N}$) |
| Radial acceleration on smooth rotating rod | $a_r = \omega^2 x = v\frac{dv}{dx}$ | Outward acceleration at distance $x$ from axis ($\text{m/s}^2$) |
| Tangential speed at radius $L$ | $v_t = \omega L$ | Speed perpendicular to the rod at distance $L$ ($\text{m/s}$) |
| Net speed leaving rod (from $L/2$) | $v' = \sqrt{v_t^2 + v_r^2} = \frac{\sqrt{7}}{2}\omega L$ | Total speed of ring at $x = L$ ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

### Trap 1: Applying centrifugal force in an inertial frame
- **Wrong:** Drawing both an inward centripetal force $T$ and an outward centrifugal force $m\omega^2 r$ while solving from the ground (inertial) frame, and concluding $T = m\omega^2 r$ because the forces "cancel."
- **Right:** In an inertial frame, there is NO centrifugal force the net force is $T = m\omega^2 r$ inward, which produces the centripetal acceleration. Use centrifugal force **only** when you choose a rotating (non-inertial) frame.

### Trap 2: Treating centrifugal force as a constant force during radial motion
- **Wrong:** Using $v^2 = u^2 + 2as$ with a constant acceleration $a = \omega^2 \left(\frac{L}{2}\right)$ when a ring slides along a rotating rod.
- **Right:** The centrifugal force $m\omega^2 x$ increases linearly with distance $x$ from the axis. You must integrate $\omega^2 x\,dx = v\,dv$ over the path.

### Trap 3: Forgetting the tangential velocity when leaving the rod
- **Wrong:** Reporting only the radial velocity $v = \frac{\sqrt{3}}{2}\omega L$ as the total velocity of the ring when it leaves the rod.
- **Right:** The ring is carried around by the rotating rod, so at distance $L$ it also has a tangential velocity $\omega L$ perpendicular to the rod. The net speed is $v' = \sqrt{(\omega L)^2 + v^2} = \frac{\sqrt{7}}{2}\omega L$.

---

## Quick Check (Try It Yourself)

1. A stone tied to a string is whirled in a horizontal circle. When the string breaks, what trajectory does the stone follow according to (a) an observer standing on the ground, and (b) an observer rotating with the stone?

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Ground (inertial) observer:** Once the tension vanishes, there is no horizontal force on the stone, so it flies off **tangentially** in a straight line at the point of release.
- **(b) Rotating (non-inertial) observer:** It appears as if the stone has been thrown **radially outward** away from the center by the centrifugal force.

</details>

2. A particle of mass $2\text{ kg}$ is placed on a rough turntable at a distance of $0.5\text{ m}$ from the axis of rotation. The turntable rotates at a constant angular speed of $4\text{ rad/s}$. What is the magnitude and direction of the centrifugal force on the particle in the frame of the turntable?

<details>
<summary>Show Answer & Explanation</summary>

In the rotating frame of the turntable, the centrifugal force has magnitude:

$$
F_{\text{cf}} = m\omega^2 r = (2\text{ kg})(4\text{ rad/s})^2(0.5\text{ m}) = 16\text{ N}
$$

It is directed **radially outward**, away from the axis of rotation.

</details>

3. In Example 2, suppose the smooth rod of length $L$ rotates at angular velocity $\omega$, but the ring is released from rest at a distance $x = \frac{L}{3}$ from the axis instead of $\frac{L}{2}$. Find its radial velocity $v$ just as it leaves the rod at $x = L$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\omega^2 x = v\frac{dv}{dx}$ and integrating from $x = \frac{L}{3}$ to $x = L$:

$$
\int_{0}^{v} v\,dv = \int_{L/3}^{L} \omega^2 x\,dx
$$

$$
\frac{v^2}{2} = \frac{\omega^2}{2}\left(L^2 - \frac{L^2}{9}\right) = \frac{\omega^2}{2}\left(\frac{8L^2}{9}\right)
$$

$$
v^2 = \frac{8}{9}\omega^2 L^2 \implies v = \frac{2\sqrt{2}}{3}\omega L
$$

</details>

