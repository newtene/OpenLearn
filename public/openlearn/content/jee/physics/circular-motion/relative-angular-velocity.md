## Introduction

Imagine you are sitting at the center of a merry-go-round watching a friend ride on the outer horse. To you, your friend sweeps around you at a steady rate. Now imagine a second friend standing outside the merry-go-round on the ground, watching the exact same rider. From the ground, the rider's direction does not change at a uniform rate at all sometimes the rider moves nearly straight toward the observer, and other times sweeps rapidly across their field of view.

Why do two observers disagree on how fast the rider is "turning"? Because **angular velocity is always relative** just like linear velocity, it has no absolute meaning until you specify the **origin** (the observer's location) from which you are looking.

Understanding relative angular velocity is essential in physics and JEE mechanics because it lets you:
- Analyze how fast the line connecting two moving objects rotates (such as planets, runners on a track, or hands of a clock).
- Find when two particles moving on the same or concentric circles will meet or collide.
- Compute the apparent rotation of any moving object from a moving or fixed point of observation.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic circular motion variables (angular position $\theta$, angular velocity $\omega = \frac{d\theta}{dt}$, angular acceleration $\alpha = \frac{d\omega}{dt}$, and $v = \omega r$) and resolving a velocity vector into perpendicular components.

---

## Why Angular Velocity Depends on the Choice of Origin

Before writing any equations, picture a particle $P$ moving along a circle with center $O$. Suppose we draw a fixed reference line passing through $O$ and a point $A$ on the circle.

![Circle diagram comparing a central angle and an inscribed angle subtending the same arc](content/jee/mathematics/circle/assets/inscribed-angle.webp)
*Figure: Comparing the central angle measured from the circle's center with the inscribed angle measured from a point on the circumference for the same arc, illustrating why angular velocity depends on the chosen origin.*

- If we place our **origin at $O$**, we track the particle using the position vector $\overrightarrow{OP}$, which makes an angle $\alpha$ with the reference line.
- If we place our **origin at $A$**, we track the exact same particle using the position vector $\overrightarrow{AP}$, which makes an angle $\beta$ with the reference line.

As $P$ moves along the circle, both $\alpha$ and $\beta$ change with time, but they do not change at the same rate! Therefore, the angular velocity of $P$ with respect to $O$ is different from the angular velocity of $P$ with respect to $A$:

$$
\omega_{PO} = \frac{d\alpha}{dt}
$$

$$
\omega_{PA} = \frac{d\beta}{dt}
$$

There is no such thing as "absolute angular velocity." Angular velocity is always defined with respect to a chosen origin the point from which the position vector of the moving particle is drawn.

---

## Mathematical Definition of Relative Angular Velocity

Now suppose both the target particle $A$ and the observer $B$ are moving. How do we find the angular velocity of $A$ as seen by $B$?

![Vector diagram resolving a particle's velocity into radial and perpendicular components relative to the radius vector](assets/velocity-radial-perpendicular-components.webp)
*Figure: A particle's velocity vector resolved into a radial component along the position vector and a perpendicular component that causes the line of sight to rotate.*

Think about what causes the line $AB$ to rotate. Take the relative velocity of $A$ with respect to $B$, $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$, and split it into two components:
1. **Along the line $AB$:** This component only changes the distance $r_{AB}$ between $A$ and $B$ (moving them closer together or farther apart). It does **not** rotate the line $AB$.
2. **Perpendicular to the line $AB$:** This component, written as $(v_{AB})_\perp$, is entirely responsible for rotating the position vector $\overrightarrow{BA}$ (the line joining $B$ to $A$).

By definition, the **angular velocity of particle $A$ with respect to particle $B$**, denoted $\omega_{AB}$, is the rate at which the position vector of $A$ with respect to $B$ rotates at that instant (in other words, the angular velocity of $A$ with the origin fixed at $B$):

$$
\omega_{AB} = \frac{\text{Component of relative velocity of } A \text{ w.r.t. } B \text{ perpendicular to line } AB}{\text{Separation between } A \text{ and } B} = \frac{(v_{AB})_\perp}{r_{AB}}
$$

Notice how clean and universal this formula is: it works whether the particles move on circles, straight lines, or arbitrary curves!

---

## Special Cases for Concentric Circular Motion

In many problems, two particles move on concentric circles (circles sharing the same center $O$). Let us examine two important situations and carefully distinguish between two quantities that students often confuse.

### Case 1: Two Particles at Closest Approach Moving in the Same Direction

Consider two particles $A$ and $B$ moving on concentric circles of radii $r_A$ and $r_B$ ($r_B > r_A$) in the same direction with speeds $v_A$ and $v_B$. At the instant when $A$ and $B$ are closest to each other, $O$, $A$, and $B$ lie on the same straight radial line.

![Vector diagram of a particle in circular motion showing tangential velocity perpendicular to the radial direction](assets/circular-motion-tangential-velocity.webp)
*Figure: A particle in circular motion with its velocity vector directed tangentially, perpendicular to the radial line connecting it to the center.*

At this instant:
- Both velocity vectors $\vec{v}_A$ and $\vec{v}_B$ are tangent to their circles, so both are **perpendicular** to the radial line $AB$.
- Therefore, the perpendicular component of the relative velocity of $B$ with respect to $A$ is simply the full relative speed:

$$
(v_{BA})_\perp = v_{\text{rel}} = |\vec{v}_B - \vec{v}_A| = v_B - v_A
$$

- The separation between $A$ and $B$ is:

$$
r_{BA} = r_B - r_A
$$

Substituting these into the definition gives the angular velocity of $B$ as observed by $A$:

$$
\omega_{BA} = \frac{(v_{BA})_\perp}{r_{BA}} = \frac{v_B - v_A}{r_B - r_A}
$$

### Case 2: Rate of Change of Angle Between Position Vectors and Meeting Time

Suppose two particles $A$ and $B$ move on the same circle or on coplanar concentric circles in the same direction with uniform angular speeds $\omega_A$ and $\omega_B$ about the center $O$. Let $\theta$ be the angle between their position vectors $\overrightarrow{OA}$ and $\overrightarrow{OB}$ measured from the center $O$.

Because $\overrightarrow{OA}$ rotates at $\omega_A$ and $\overrightarrow{OB}$ rotates at $\omega_B$ in the same sense, the angle $\theta$ between them changes at the rate:

$$
\frac{d\theta}{dt} = \omega_B - \omega_A
$$

When one particle completes one full revolution ($2\pi\text{ rad}$) around $O$ relative to the other (for example, when they meet again after starting together), the relative angular displacement is $2\pi$. If $\omega_2 > \omega_1$ (and corresponding time periods are $T_1 = \frac{2\pi}{\omega_1}$ and $T_2 = \frac{2\pi}{\omega_2}$), the time taken is:

$$
T = \frac{2\pi}{\omega_{\text{rel}}} = \frac{2\pi}{\omega_2 - \omega_1} = \frac{2\pi}{\frac{2\pi}{T_2} - \frac{2\pi}{T_1}} = \frac{T_1 T_2}{T_1 - T_2}
$$

### Crucial Distinction: $\frac{d\theta}{dt}$ vs. $\omega_{BA}$

Do not mix these two up!
- $\frac{d\theta}{dt} = \omega_B - \omega_A$ is the rate of change of the angle between $\overrightarrow{OA}$ and $\overrightarrow{OB}$ (measured from the **center $O$**).
- $\omega_{BA}$ is the angular velocity of $B$ with respect to $A$ that is, the rate at which the **line $AB$** rotates (measured from **particle $A$**).

In general, $\omega_{BA} \neq \omega_B - \omega_A$.

---

## Progressive Worked Examples

### Example 1: General Relative Angular Velocity Between Two Particles

Two particles $A$ and $B$ are separated by a distance $r$. At a given instant, $A$ moves with speed $v_A$ at an angle $\theta_1$ to the extended line $BA$, and $B$ moves with speed $v_B$ at an angle $\theta_2$ to the line $BA$ (such that their perpendicular velocity components push $A$ and $B$ in opposite directions perpendicular to $AB$, rotating line $AB$ in the same sense). Find the angular velocity $\omega_{AB}$ of $A$ with respect to $B$.

![Vector diagram showing the relative velocity between two moving particles in classical mechanics](content/jee/physics/motion-in-two-dimensions/assets/relative-velocity.webp)
*Figure: Vector diagram illustrating the relative velocity between two moving particles, which is resolved perpendicular to their separating line to find relative angular velocity.*

**Idea / Strategy:**
Resolve both $\vec{v}_A$ and $\vec{v}_B$ along and perpendicular to the line $AB$, then use $\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}}$.

**Step 1: Find the perpendicular velocity components.**
- The component of $\vec{v}_A$ perpendicular to $AB$ is $v_A \sin\theta_1$.
- The component of $\vec{v}_B$ perpendicular to $AB$ is $v_B \sin\theta_2$ (directed opposite to $v_A \sin\theta_1$).

**Step 2: Compute $(v_{AB})_\perp$.**
Since the two perpendicular components point in opposite directions across line $AB$, subtracting one from the other adds their magnitudes:

$$
(v_{AB})_\perp = v_A \sin\theta_1 + v_B \sin\theta_2
$$

**Step 3: Divide by the separation $r_{AB} = r$.**

$$
\omega_{AB} = \frac{v_A \sin\theta_1 + v_B \sin\theta_2}{r}
$$

---

### Example 2: Meeting of Minute Hand and Second Hand of a Clock

Find the time period between two consecutive meetings of the minute hand and the second hand of a standard clock.

**Idea / Strategy:**
Both hands rotate about the center of the clock in the same sense. The second hand catches up to the minute hand whenever its relative angular displacement $\theta_{\text{sec}} - \theta_{\min}$ increases by $2\pi$.

**Step 1: Write the angular speeds of both hands in $\text{rad/min}$.**
- The minute hand completes $1$ revolution ($2\pi\text{ rad}$) in $60\text{ min}$:

$$
\omega_{\min} = \frac{2\pi}{60}\text{ rad/min}
$$

- The second hand completes $1$ revolution ($2\pi\text{ rad}$) in $1\text{ min}$:

$$
\omega_{\text{sec}} = \frac{2\pi}{1}\text{ rad/min}
$$

**Step 2: Apply the meeting condition $\theta_{\text{sec}} - \theta_{\min} = 2\pi$.**

$$
(\omega_{\text{sec}} - \omega_{\min})t = 2\pi
$$

$$
2\pi\left(1 - \frac{1}{60}\right)t = 2\pi
$$

**Step 3: Solve for $t$.**

$$
\frac{59}{60}t = 1 \implies t = \frac{60}{59}\text{ min}
$$

---

### Example 3: Collision of Two Particles with Angular Acceleration

Two particles $A$ and $B$ move on a circle in the same sense. Initially, $A$ and $B$ are diagonally opposite to each other. Particle $A$ moves with initial angular velocity $\omega_A = \pi\text{ rad/s}$ and constant angular acceleration $\alpha_A = \frac{\pi}{2}\text{ rad/s}^2$. Particle $B$ moves with constant angular velocity $\omega_B = 2\pi\text{ rad/s}$ ($\alpha_B = 0$). Find the time after which $A$ and $B$ will collide.

**Idea / Strategy:**
Work with the relative angle $\theta$ between $\overrightarrow{OA}$ and $\overrightarrow{OB}$ from the center $O$. Since they start diagonally opposite, $B$ must cover a relative angular displacement $\Delta\theta = \pi$ to collide with $A$.

**Step 1: Find the initial relative angular velocity $\dot{\theta}$ and relative angular acceleration $\ddot{\theta}$.**

$$
\dot{\theta} = \omega_B - \omega_A = 2\pi - \pi = \pi\text{ rad/s}
$$

$$
\ddot{\theta} = \alpha_B - \alpha_A = 0 - \frac{\pi}{2} = -\frac{\pi}{2}\text{ rad/s}^2
$$

**Step 2: Use the constant-angular-acceleration kinematic equation for $\Delta\theta = \pi$.**

$$
\Delta\theta = \dot{\theta}t + \frac{1}{2}\ddot{\theta}t^2
$$

$$
\pi = \pi t + \frac{1}{2}\left(-\frac{\pi}{2}\right)t^2
$$

**Step 3: Solve the quadratic equation for $t$.**
Divide the entire equation by $\pi$:

$$
1 = t - \frac{t^2}{4} \implies t^2 - 4t + 4 = 0 \implies (t - 2)^2 = 0
$$

$$
t = 2\text{ s}
$$

---

### Example 4: Angular Velocity of a Particle Observed from Different Fixed Points

A particle $A$ moves with constant speed $v$ in a circle of radius $r$ and center $O$, so its angular velocity with respect to $O$ is $\omega$. Fixed points $B$ and $C$ lie along the diameter passing through $A$ extended past $O$: $B$ is on the opposite side of the circle at distance $r$ from $O$ (so $AB = 2r$), and $C$ is outside the circle at distance $r$ from $B$ (so $AC = 3r$). Find the angular velocity of particle $A$ with respect to $B$ and with respect to $C$ at this instant.

**Idea / Strategy:**
Points $O$, $B$, and $C$ are fixed, and at this instant $\vec{v}_A$ is tangent to the circle, meaning $\vec{v}_A$ is perpendicular to the line $CBAO$. Apply $\omega_{A,\text{obs}} = \frac{(v_{A,\text{obs}})_\perp}{r_{A,\text{obs}}}$ for each observer.

**Step 1: Verify the angular velocity with respect to $O$.**
Since $r_{AO} = r$ and $(v_{AO})_\perp = v$:

$$
\omega_{AO} = \frac{(v_{AO})_\perp}{r_{AO}} = \frac{v}{r} = \omega
$$

**Step 2: Find the angular velocity with respect to $B$.**
Here $B$ is fixed, $(v_{AB})_\perp = v$, and $r_{AB} = 2r$:

$$
\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}} = \frac{v}{2r} = \frac{\omega}{2}
$$

**Step 3: Find the angular velocity with respect to $C$.**
Here $C$ is fixed, $(v_{AC})_\perp = v$, and $r_{AC} = 3r$:

$$
\omega_{AC} = \frac{(v_{AC})_\perp}{r_{AC}} = \frac{v}{3r} = \frac{\omega}{3}
$$

---

### Example 5: Two Particles Moving with Equal Speeds on a Circle

Particles $A$ and $B$ move with constant and equal speeds $v$ in a circle of radius $r$ centered at $O$. At the instant when they are at opposite ends of a diameter (moving in opposite velocity directions, i.e., in the same circular sense around $O$), find the angular velocity of $A$ with respect to $B$ if the angular velocity of $A$ with respect to $O$ is $\omega$.

**Idea / Strategy:**
Both particles are moving, so we must use the relative velocity $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$. Because they are at opposite ends of a diameter moving in the same circular sense, their velocity vectors are anti-parallel and perpendicular to the diameter $AB$.

**Step 1: Express $\omega$ in terms of $v$ and $r$.**

$$
\omega_{AO} = \frac{(v_{AO})_\perp}{r_{AO}} = \frac{v}{r} = \omega
$$

**Step 2: Find $(v_{AB})_\perp$ and $r_{AB}$.**
Since $\vec{v}_A$ and $\vec{v}_B$ are anti-parallel and both are perpendicular to the line $AB$:

$$
(v_{AB})_\perp = v_{AB} = v - (-v) = 2v
$$

The separation between $A$ and $B$ is the diameter of the circle:

$$
r_{AB} = 2r
$$

**Step 3: Calculate $\omega_{AB}$.**

$$
\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}} = \frac{2v}{2r} = \frac{v}{r} = \omega
$$

Notice that $\omega_{AB} = \omega$, even though $\frac{d\theta}{dt} = \omega_B - \omega_A = 0$! This is a great illustration of why $\omega_{AB}$ and $\frac{d\theta}{dt}$ are completely different quantities.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Angular velocity w.r.t. origin $O$ | $\omega_{PO} = \frac{d\alpha}{dt}$ | Rate of rotation of $\overrightarrow{OP}$ ($\text{rad/s}$) |
| Relative angular velocity of $A$ w.r.t. $B$ | $\omega_{AB} = \frac{(v_{AB})_\perp}{r_{AB}}$ | Rate of rotation of line $AB$ ($\text{rad/s}$) |
| Concentric circles (closest approach, same direction) | $\omega_{BA} = \frac{v_B - v_A}{r_B - r_A}$ | $\omega$ of $B$ w.r.t. $A$ when $O, A, B$ are collinear ($\text{rad/s}$) |
| Rate of change of angle between $\overrightarrow{OA}$ and $\overrightarrow{OB}$ | $\frac{d\theta}{dt} = \omega_B - \omega_A$ | Relative angular speed about center $O$ ($\text{rad/s}$) |
| Time period for one relative revolution about $O$ | $T = \frac{2\pi}{\omega_{\text{rel}}} = \frac{T_1 T_2}{T_1 - T_2}$ | Time between consecutive meetings ($\text{s}$ or $\text{min}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing $\omega_{BA}$ with $\omega_B - \omega_A$:**
   - **Wrong:** Assuming the angular velocity of $B$ with respect to $A$ is always $\omega_B - \omega_A$.
   - **Right:** $\omega_B - \omega_A$ is $\frac{d\theta}{dt}$, the rate of change of the angle between $\overrightarrow{OA}$ and $\overrightarrow{OB}$ as seen from the center $O$. The true relative angular velocity $\omega_{BA} = \frac{(v_{BA})_\perp}{r_{BA}}$ is the rate at which the line $AB$ rotates. For example, in Example 5, $\omega_B - \omega_A = 0$, yet $\omega_{AB} = \omega$.

2. **Using the total relative speed $v_{AB}$ instead of $(v_{AB})_\perp$:**
   - **Wrong:** Writing $\omega_{AB} = \frac{|\vec{v}_A - \vec{v}_B|}{r_{AB}}$ when velocities are not perpendicular to line $AB$.
   - **Right:** Only the component of $\vec{v}_{AB}$ **perpendicular** to the line joining $A$ and $B$ causes rotation. Components along $AB$ only change the distance $r_{AB}$.

3. **Forgetting that $\omega$ depends on the observer's position:**
   - **Wrong:** Thinking a particle in a circle has a single fixed $\omega$ regardless of where you observe it from.
   - **Right:** As seen in Example 4, a particle moving at speed $v$ on a circle of radius $r$ has angular velocity $\omega$ about $O$, $\frac{\omega}{2}$ about the opposite point $B$, and $\frac{\omega}{3}$ about $C$.

---

## Quick Check (Try It Yourself)

**Question 1:** Two particles $A$ and $B$ move on concentric circles of radii $r_A = 2\text{ m}$ and $r_B = 5\text{ m}$ in the same direction with speeds $v_A = 4\text{ m/s}$ and $v_B = 10\text{ m/s}$. Find the angular velocity $\omega_{BA}$ of $B$ with respect to $A$ at their closest approach.

<details>
<summary>Show Answer & Explanation</summary>

At closest approach, $O$, $A$, and $B$ are collinear, so both velocities are perpendicular to line $AB$. Using the concentric-circles formula:

$$\omega_{BA} = \frac{v_B - v_A}{r_B - r_A} = \frac{10 - 4}{5 - 2} = \frac{6}{3} = 2\text{ rad/s}$$

</details>

**Question 2:** Two runners $P$ and $Q$ run on a circular track in the same direction with uniform time periods $T_1 = 60\text{ s}$ and $T_2 = 40\text{ s}$. How much time does it take for the faster runner to complete one extra revolution around the center relative to the slower runner?

<details>
<summary>Show Answer & Explanation</summary>

Using the relative time period formula $T = \frac{T_1 T_2}{T_1 - T_2}$:

$$T = \frac{60 \times 40}{60 - 40} = \frac{2400}{20} = 120\text{ s}$$

</details>

**Question 3:** A particle $A$ moves along a straight horizontal line with constant speed $v$ at a perpendicular distance $d$ from a fixed point $O$. Find the angular velocity of $A$ with respect to $O$ at the instant when $A$ is at a horizontal distance $d$ past the foot of the perpendicular from $O$.

<details>
<summary>Show Answer & Explanation</summary>

At this instant, the separation between $A$ and $O$ is:

$$r_{AO} = \sqrt{d^2 + d^2} = d\sqrt{2}$$

The velocity $\vec{v}$ makes a $45^\circ$ angle with the line $OA$, so the component of $\vec{v}_{AO} = \vec{v}$ perpendicular to $OA$ is:

$$(v_{AO})_\perp = v \sin 45^\circ = \frac{v}{\sqrt{2}}$$

Therefore, the angular velocity of $A$ with respect to $O$ is:

$$\omega_{AO} = \frac{(v_{AO})_\perp}{r_{AO}} = \frac{v / \sqrt{2}}{d\sqrt{2}} = \frac{v}{2d}$$

</details>

