# Non-Inertial Frames, Pseudo Force, and Apparent Weight in Lifts

## Introduction

Have you ever been standing inside an elevator when it suddenly starts moving upward, and felt your knees bend slightly as if you momentarily became heavier? Or felt a brief sinking sensation in your stomach when the elevator begins descending? Nothing about Earth's gravity changed, and your mass certainly did not change yet the floor pushed up on your feet with a different force.

Understanding why this happens is essential for solving mechanics problems whenever an observer is inside an accelerating vehicle, elevator, or moving wedge. Instead of always tracking motion from the ground, physicists often step *inside* the accelerating frame and to make Newton's laws work there, they introduce a mathematical tool called a **pseudo force**.

**Prerequisites:** Before starting this lesson, you should be comfortable with Newton's three laws of motion, drawing Free Body Diagrams (FBDs), resolving vectors into perpendicular components, and basic relative acceleration.

---

## Inertial vs. Non-Inertial Frames of Reference

To describe the motion of any object, you first need a **frame of reference** a coordinate system attached to an observer.

An **inertial frame of reference** is a frame that is either at rest or moving with a constant (uniform) velocity, meaning its acceleration is zero. In an inertial frame, such as the ground (for everyday mechanics problems), Newton's second law holds directly: the acceleration of a particle equals the vector sum of all real external forces acting on it divided by its mass:

$$
\vec{a} = \frac{\sum \vec{F}_{\text{real}}}{m}
$$

A **non-inertial frame of reference** is any frame that is **accelerating**. Notice that what makes a frame non-inertial is not whether it is moving, but whether it is *accelerating*. If a train or elevator moves at a steady $10\text{ m/s}$ in a straight line, its acceleration is zero, so it remains an inertial frame. The moment it speeds up, slows down, or turns, it becomes a non-inertial frame.

In a non-inertial frame, Newton's laws appear to fail if you include only real physical forces (like gravity, normal reaction, tension, or friction). Let us see exactly why through an elevator experiment.

---

## The Elevator Derivation: Ground Observer vs. Lift Observer

Consider a block of mass $m$ placed on a weighing machine inside an elevator. Two observers watch this block:

- **Observer $O_1$** stands on the ground outside (an inertial frame).
- **Observer $O_2$** stands inside the elevator (moving with the elevator).

A weighing machine does not measure mass directly it measures the **normal reaction force $N$** pushing up on the block (which equals the force the block presses down on the scale).

### Case 1: Elevator at Rest

When the elevator is at rest (or moving with uniform velocity), both $O_1$ and $O_2$ see the block at rest. The only real vertical forces on the block are its weight $mg$ downward and the normal reaction $N$ upward. Balancing vertical forces gives:

$$
N = mg
$$

Both observers agree on the Free Body Diagram and the weighing machine reading: $mg$.

### Case 2: Elevator Accelerating Upward

Now suppose the elevator accelerates upward with acceleration $a$. Both observers look at the weighing machine and see it displaying a larger reading: $m(g + a)$. Why? Let us compare their analyses.

#### Ground Observer $O_1$ (Inertial Frame)

From the ground, $O_1$ sees the block accelerating upward along with the elevator at acceleration $a$. Applying Newton's second law using the real forces ($N$ upward, $mg$ downward):

$$
N - mg = ma
$$

$$
N = m(g + a)
$$

Observer $O_1$ easily explains why the weighing machine reads $m(g + a)$.

#### Lift Observer $O_2$ (Non-Inertial Frame)

Inside the elevator, the block is **at rest** with respect to $O_2$. If $O_2$ draws an FBD with only the real forces ($N$ upward and $mg$ downward) and applies Newton's second law with zero relative acceleration, $O_2$ would write:

$$
N - mg = 0 \implies N = mg
$$

This contradicts reality! Observer $O_2$ can literally look down at the weighing machine and see it reading $m(g + a)$, not $mg$. Newton's law failed for $O_2$ because $O_2$ is in an accelerating (non-inertial) frame.

### Resolving the Contradiction via Relative Acceleration

To fix $O_2$'s equation, we connect the two observers' measurements using relative acceleration. Let:

- $\vec{a}_{B,\text{elevator}}$ be the acceleration of the block with respect to the elevator,
- $\vec{a}_{B,G}$ be the acceleration of the block with respect to the ground,
- $\vec{a}_{\text{elevator},G}$ be the acceleration of the elevator with respect to the ground.

From relative motion kinematics:

$$
\vec{a}_{B,\text{elevator}} = \vec{a}_{B,G} - \vec{a}_{\text{elevator},G}
$$

Multiplying both sides by the mass $m$ of the block:

$$
m\vec{a}_{B,\text{elevator}} = m\vec{a}_{B,G} - m\vec{a}_{\text{elevator},G}
$$

Since $m\vec{a}_{B,G}$ equals the net real external force measured from the ground, $\left(\sum \vec{F}_{\text{ext}}\right)_{\text{ground}}$, we can rewrite this as:

$$
\left(\sum \vec{F}_{\text{ext}}\right)_{\text{elevator}} = \left(\sum \vec{F}_{\text{ext}}\right)_{\text{ground}} + \left(-m\vec{a}_{\text{elevator},G}\right)
$$

That extra term, $-m\vec{a}_{\text{elevator},G}$, is not a physical push or pull from any object it arises purely because the elevator frame is accelerating.

---

## Pseudo Force and Its Properties

The extra term $-m\vec{a}_{\text{frame}}$ is called a **pseudo force** (also known as a **fictitious force**, **inertial force**, or **d'Alembert force**). It is an apparent force that we apply to every mass $m$ when describing its motion from a non-inertial frame of reference.

$$
\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}
$$

Here, $m$ is the mass of the object (or system) being analyzed, and $\vec{a}_{\text{frame}}$ is the acceleration of the non-inertial frame with respect to an inertial (ground) frame.

With the pseudo force included, Newton's second law is modified for any non-inertial frame as:

$$
\left(\sum \vec{F}_{\text{ext}}\right)_{\text{non-inertial}} = \left(\sum \vec{F}_{\text{ext}}\right)_{\text{ground}} + \vec{F}_{\text{pseudo}} = m\vec{a}_{\text{object/frame}}
$$

### Key Properties of a Pseudo Force

1. **It is fictitious (unreal):** It does not come from any physical interaction between two bodies, so **it has no Newton's third-law reaction pair**.
2. **Direction:** Because of the minus sign in $\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}$, it **always acts in the direction opposite to the acceleration of the frame of reference**.
3. **Magnitude:** Its magnitude is simply the mass of the object multiplied by the magnitude of the frame's acceleration: $F_{\text{pseudo}} = m a_{\text{frame}}$.

Returning to Observer $O_2$ in the upward-accelerating lift: since the lift accelerates upward ($+a$), the pseudo force on the block acts **downward** with magnitude $ma$. Balancing vertical forces in $O_2$'s frame:

$$
N = mg + F_{\text{pseudo}} = mg + ma = m(g + a)
$$

Now $O_2$'s calculation matches the weighing machine!

```mermaid
flowchart TD
    A["Choose Reference Frame"] --> B{"Is the frame accelerating?"}
    B -- "No (a_frame = 0)" --> C["Inertial Frame: Apply only real forces"]
    B -- "Yes (a_frame != 0)" --> D["Non-Inertial Frame: Apply real forces + F_pseudo"]
    D --> E["F_pseudo = -m * a_frame (opposite to frame acceleration)"]
    C --> F["Solve sum(F) = m * a_rel"]
    E --> F
```

---

## Apparent Weight of a Man in a Lift

When a man of mass $m$ stands on a weighing scale inside a lift, his **actual weight** is $W_{\text{actual}} = mg$, while his **apparent weight** $W_{\text{app}}$ is the normal reaction $N$ exerted by the floor (or scale) on him.

![Free body diagram of an observer inside a lift showing weight and normal reaction](assets/lift-observer-fbd.webp)
*Figure: Free body diagram of an observer inside an elevator showing the upward normal reaction and downward gravitational weight.*

Let us analyze all cases of lift motion (where $a$ denotes the magnitude of acceleration or retardation).

### Case I: Lift at Rest or Moving Uniformly ($a = 0$)

When the lift is stationary or moving upward/downward at constant velocity, there is no acceleration ($a = 0$) and no pseudo force.

$$
N = mg \implies W_{\text{app}} = W_{\text{actual}}
$$

### Case II: Lift Accelerating Upward

The lift moves upward and speeds up with acceleration $a$. From the ground frame, $N - mg = ma$; from the lift frame, a downward pseudo force $ma$ acts on the man.

$$
N - mg = ma \implies W_{\text{app}} = N = m(g + a)
$$

Here, $W_{\text{app}} > W_{\text{actual}}$ (the man feels heavier).

### Case III: Lift Retarding Upward

The lift is moving upward but slowing down (retarding) with retardation $a$ (meaning its acceleration is $a$ downward, or $-a$ upward).

$$
N - mg = m(-a) \implies W_{\text{app}} = N = m(g - a)
$$

Here, $W_{\text{app}} < W_{\text{actual}}$ (the man feels lighter).

### Case IV: Lift Accelerating Downward

The lift moves downward and speeds up with acceleration $a$. From the ground frame, $mg - N = ma$; from the lift frame, an upward pseudo force $ma$ acts on the man.

$$
mg - N = ma \implies W_{\text{app}} = N = m(g - a)
$$

Here, $W_{\text{app}} < W_{\text{actual}}$ (the man feels lighter).

### Case V: Lift Retarding Downward

The lift is moving downward and slowing down (retarding) with retardation $a$ (meaning its acceleration is upward).

$$
mg - N = m(-a) \implies N = mg + ma \implies W_{\text{app}} = N = m(g + a)
$$

Here, $W_{\text{app}} > W_{\text{actual}}$ (the man feels heavier).

### Special Cases of Downward Acceleration

#### Special Case I: Free Fall ($a = g$ downward)

If the lift cable snaps and the lift falls freely under gravity, its downward acceleration is $a = g$. Substituting $a = g$ into the downward-acceleration formula:

$$
W_{\text{app}} = m(g - g) = 0
$$

The normal reaction drops to zero, so the man feels completely weightless. This is known as the **condition of weightlessness**. The apparent weight of any freely falling body is always zero.

#### Special Case II: Downward Acceleration Greater than $g$ ($a > g$)

If the lift is forced downward with an acceleration $a > g$, the pseudo force $ma$ upward exceeds the man's weight $mg$ downward. The man loses contact with the floor, moves upward relative to the lift, and sticks to the ceiling.

### Summary Table of Apparent Weight in a Lift

| Lift Motion | Direction of Frame Acceleration | Normal Reaction / Apparent Weight ($W_{\text{app}}$) | Comparison with $W_{\text{actual}} = mg$ |
|---|---|---|---|
| At rest or uniform velocity ($a = 0$) | None | $N = mg$ | $W_{\text{app}} = W_{\text{actual}}$ |
| Accelerating upward ($a$) | Upward | $N = m(g + a)$ | $W_{\text{app}} > W_{\text{actual}}$ |
| Retarding upward ($a$) | Downward | $N = m(g - a)$ | $W_{\text{app}} < W_{\text{actual}}$ |
| Accelerating downward ($a$) | Downward | $N = m(g - a)$ | $W_{\text{app}} < W_{\text{actual}}$ |
| Retarding downward ($a$) | Upward | $N = m(g + a)$ | $W_{\text{app}} > W_{\text{actual}}$ |
| Free fall ($a = g$ downward) | Downward ($g$) | $N = 0$ | Weightlessness ($W_{\text{app}} = 0$) |

---

## Progressive Worked Examples

### Example 1: Block Acceleration in Frames $A$ and $C$

A block $B$ of mass $5\text{ kg}$ rests on a smooth horizontal surface. A horizontal external force of $5\text{ N}$ acts on the block to the right. Observer $A$ is at rest on the ground, while observer $C$ is in a frame accelerating to the right at $3\text{ m/s}^2$. Find the acceleration of the block $B$ with respect to $A$ ($a_{B/A}$) and with respect to $C$ ($a_{B/C}$).

**Idea / Strategy:** Frame $A$ is inertial, so we apply only real forces. Frame $C$ is non-inertial with acceleration $a_C = 3\text{ m/s}^2$ to the right, so we add a pseudo force $m a_C$ to the left in $C$'s FBD.

**Step 1: Analysis in Frame $A$ (Inertial Frame)**

The only horizontal force acting on the $5\text{ kg}$ block is the real force $5\text{ N}$ to the right (normal reaction $N$ and weight $5g$ balance vertically). Applying Newton's second law:

$$
5 = 5 \, a_{B/A}
$$

$$
a_{B/A} = 1\text{ m/s}^2 \text{ (to the right)}
$$

**Step 2: Analysis in Frame $C$ (Non-Inertial Frame)**

Since frame $C$ accelerates to the right at $3\text{ m/s}^2$, the pseudo force on the $5\text{ kg}$ block acts to the **left** with magnitude:

$$
F_{\text{pseudo}} = m a_C = 5 \times 3 = 15\text{ N}
$$

Now, in frame $C$, the horizontal forces on the block are $15\text{ N}$ to the left (pseudo force) and $5\text{ N}$ to the right (real force). Taking left as the positive direction of net force:

$$
15 - 5 = 5 \, a_{B/C}
$$

$$
10 = 5 \, a_{B/C} \implies a_{B/C} = 2\text{ m/s}^2 \text{ (to the left)}
$$

---

### Example 2: 3D Pseudo Force Vector

A block of mass $2\text{ kg}$ is kept at rest on a big box moving with velocity $2\hat{i}\text{ m/s}$ and having acceleration $(-3\hat{i} + 4\hat{j})\text{ m/s}^2$. Find the pseudo force acting on the block with respect to the box.

**Idea / Strategy:** The pseudo force depends *only* on the mass of the object and the acceleration of the non-inertial frame the frame's velocity ($2\hat{i}\text{ m/s}$) does not enter the formula.

**Step 1: Identify given quantities**

- Mass of the block: $m = 2\text{ kg}$
- Acceleration of the box (frame): $\vec{a}_{\text{frame}} = (-3\hat{i} + 4\hat{j})\text{ m/s}^2$

**Step 2: Apply the vector pseudo force formula**

$$
\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}
$$

$$
\vec{F}_{\text{pseudo}} = -2(-3\hat{i} + 4\hat{j})
$$

$$
\vec{F}_{\text{pseudo}} = (6\hat{i} - 8\hat{j})\text{ N}
$$

---

### Example 3: Block Stationary on a Smooth Accelerating Wedge

A block of mass $m$ is placed on a smooth wedge of mass $M$ and inclination angle $\theta$, which rests on a smooth horizontal floor. Find the horizontal force $F$ that must be applied to the wedge so that the block remains stationary with respect to the wedge. Solve using both the ground frame and the wedge frame.

![Free body diagram of a block on a frictionless inclined plane showing normal force and weight](assets/wedge-block-fbd.webp)
*Figure: Real forces (normal reaction perpendicular to the incline and gravitational weight downward) acting on a block on a smooth inclined plane.*

**Idea / Strategy:** Because the block does not slip on the wedge, both $M$ and $m$ move together as a single system with common horizontal acceleration $a = \frac{F}{M + m}$. We can find $a$ from the block's FBD in either frame, then substitute into $F = (M + m)a$.

**Step 1: Find the common acceleration of the system**

Considering (wedge + block) as one system of total mass $(M + m)$ on a smooth horizontal floor:

$$
a = \frac{F}{M + m}
$$

**Step 2: Method 1   Inertial Frame (Ground)**

In the ground frame, only real forces act on the block of mass $m$:
- Weight $mg$ vertically downward.
- Normal reaction $N$ perpendicular to the inclined surface (making an angle $\theta$ with the vertical).

With respect to the ground, the block has zero vertical acceleration and horizontal acceleration $a$ to the right.

Resolving forces vertically ($\sum F_y = 0$):

$$
N\cos\theta = mg \quad \text{--- (i)}
$$

Resolving forces horizontally ($\sum F_x = ma$):

$$
N\sin\theta = ma \quad \text{--- (ii)}
$$

Dividing equation (ii) by equation (i):

$$
\frac{N\sin\theta}{N\cos\theta} = \frac{ma}{mg} \implies \tan\theta = \frac{a}{g} \implies a = g\tan\theta
$$

Therefore, the required horizontal force is:

$$
F = (M + m)a = (M + m)g\tan\theta
$$

**Step 3: Method 2   Non-Inertial Frame (Wedge)**

In the wedge frame, the block is **stationary** ($\vec{a}_{\text{block/wedge}} = 0$). Along with the real forces ($mg$ downward and $N$ perpendicular to the incline), we apply a **pseudo force** $F_{\text{pseudo}} = ma$ horizontally to the **left** (opposite to the wedge's rightward acceleration).

Since the block is in equilibrium in the wedge frame:

Resolving forces vertically ($\sum F_y = 0$):

$$
N\cos\theta = mg \quad \text{--- (iii)}
$$

Resolving forces horizontally ($\sum F_x = 0$):

$$
N\sin\theta = ma \quad \text{--- (iv)}
$$

Dividing equation (iv) by equation (iii) gives the exact same result:

$$
a = g\tan\theta
$$

$$
F = (M + m)g\tan\theta
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Relative Acceleration | $\vec{a}_{B,\text{frame}} = \vec{a}_{B,G} - \vec{a}_{\text{frame},G}$ | Acceleration of object $B$ w.r.t. moving frame ($\text{m/s}^2$) |
| Pseudo Force | $\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}$ | Apparent force opposite to frame acceleration ($\text{N}$) |
| Modified Newton's 2nd Law | $\left(\sum \vec{F}_{\text{real}}\right) + \vec{F}_{\text{pseudo}} = m\vec{a}_{B,\text{frame}}$ | Equation of motion in a non-inertial frame ($\text{N}$) |
| Apparent Weight (Accelerating Up / Retarding Down) | $W_{\text{app}} = N = m(g + a)$ | Scale reading when frame accelerates upward ($\text{N}$) |
| Apparent Weight (Accelerating Down / Retarding Up) | $W_{\text{app}} = N = m(g - a)$ | Scale reading when frame accelerates downward ($\text{N}$) |
| Free-Fall Apparent Weight | $W_{\text{app}} = 0$ | Condition of weightlessness when $a = g$ downward ($\text{N}$) |
| Stationary Block on Smooth Wedge | $F = (M + m)g\tan\theta$ | Horizontal force to keep block at rest on wedge ($\text{N}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Including a pseudo force when analyzing motion from the **ground frame**.
   **Right:** Pseudo forces exist *only* in non-inertial (accelerating) frames. If you solve a problem from the ground frame, use only real forces and set $\sum \vec{F}_{\text{real}} = m\vec{a}_{\text{ground}}$. Never mix ground-frame acceleration with a pseudo force!

2. **Wrong:** Confusing **velocity** of the frame with **acceleration** of the frame, or applying a pseudo force when a lift moves at constant speed.
   **Right:** Only the frame's *acceleration* $\vec{a}_{\text{frame}}$ creates a pseudo force. A lift moving upward at a steady $5\text{ m/s}$ has $a = 0$, so $N = mg$.

3. **Wrong:** Assuming "retarding upward" gives $N = m(g + a)$ because the lift is moving upward.
   **Right:** Moving upward while *retarding* (slowing down) means the acceleration vector points **downward**, so the pseudo force points **upward**, giving $N = m(g - a)$. Always check the direction of *acceleration*, not velocity.

4. **Wrong:** Writing $F = Mg\tan\theta$ instead of $F = (M + m)g\tan\theta$ for the accelerating wedge.
   **Right:** The horizontal force $F$ accelerates *both* the wedge ($M$) and the block ($m$) together, so the total mass is $(M + m)$.

---

## Quick Check (Try It Yourself)

1. A person of mass $60\text{ kg}$ stands on a weighing scale in a lift moving downward and slowing down (retarding) at $2\text{ m/s}^2$. Taking $g = 10\text{ m/s}^2$, what is the reading of the weighing scale in Newtons?

<details>
<summary>Show Answer & Explanation</summary>

Because the lift is moving downward and *retarding* (Case V), its acceleration vector points **upward** with magnitude $a = 2\text{ m/s}^2$. Therefore, the apparent weight is:

$$
W_{\text{app}} = N = m(g + a) = 60(10 + 2) = 720\text{ N}
$$

</details>

2. A $4\text{ kg}$ block is placed inside a vehicle moving with velocity $5\hat{i}\text{ m/s}$ and acceleration $(2\hat{i} - 3\hat{j})\text{ m/s}^2$. What is the pseudo force on the block as seen from the vehicle?

<details>
<summary>Show Answer & Explanation</summary>

The pseudo force depends only on the mass $m = 4\text{ kg}$ and the frame's acceleration $\vec{a}_{\text{frame}} = (2\hat{i} - 3\hat{j})\text{ m/s}^2$:

$$
\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}} = -4(2\hat{i} - 3\hat{j}) = (-8\hat{i} + 12\hat{j})\text{ N}
$$

</details>

3. A smooth wedge of mass $M = 3\text{ kg}$ and inclination $\theta = 45^\circ$ carries a block of mass $m = 1\text{ kg}$ on its incline. What horizontal force $F$ must be applied to the wedge so the block stays stationary on the incline? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

For the block to remain stationary with respect to the smooth wedge, the required horizontal acceleration is $a = g\tan\theta = 10\tan 45^\circ = 10\text{ m/s}^2$.

The horizontal force accelerating both the wedge and the block is:

$$
F = (M + m)g\tan\theta = (3 + 1) \times 10 \times 1 = 40\text{ N}
$$

</details>

