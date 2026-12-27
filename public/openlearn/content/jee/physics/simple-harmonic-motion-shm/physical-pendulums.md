## Introduction

In introductory physics, we often model a pendulum as a tiny point mass hanging from a massless string. In the real world, however, objects are never true points they have size, shape, and mass distributed throughout their volume. Think of a grandfather clock's swinging brass rod, a playground swing, a hanging sign swaying in the wind, or the balance wheel inside a mechanical watch. None of these are point masses; they are **rigid bodies** undergoing rotational oscillations.

Understanding **physical pendulums** bridges the gap between simple harmonic motion (SHM) and rotational dynamics. It allows engineers to design accurate timekeeping mechanisms, measure moments of inertia of irregular objects experimentally, and analyze vibrations in real-world structures.

Before diving in, make sure you are comfortable with:
- **Linear and Angular SHM:** Knowing that SHM occurs whenever a restoring force or torque is proportional to displacement and opposite in direction ($\alpha = -\omega^2 \theta$).
- **Moment of Inertia ($I$) and Parallel Axis Theorem:** Knowing how mass distribution affects rotational resistance ($I = I_{\text{com}} + md^2$).

---

## Physical Pendulums Overview

When a rigid body oscillates back and forth about a fixed axis, it performs **angular SHM** if the restoring torque $\tau$ (or angular acceleration $\alpha$) is directly proportional to the angular displacement $\theta$ and directed toward the equilibrium position:

$$
\tau \propto -\theta \quad \text{or} \quad \alpha \propto -\theta
$$

Based on the physical source of this restoring torque, physical pendulums are divided into two main categories:

```mermaid
flowchart TD
    A["Physical Pendulums (tau proportional to -theta)"] --> B["Compound Pendulum"]
    A --> C["Torsional Pendulum"]
    B --> D["Restoring torque from gravity"]
    C --> E["Restoring torque from twisted wire"]
```

1. **Compound Pendulum:** A rigid body suspended from a horizontal axis (not passing through its center of mass) that oscillates under the influence of gravity.
2. **Torsional Pendulum:** An extended object suspended at its center of mass by a light torsion wire that oscillates due to the elastic twisting torque of the wire.

---

## Compound Pendulum

![Diagram of a physical (compound) pendulum showing the pivot point, center of gravity, and restoring force](assets/compound-pendulum.webp)
*Figure: A rigid-body compound pendulum oscillating about a fixed pivot point under gravity.*

### Intuition and Setup

Imagine holding a flat wooden ruler by a nail near one end and giving it a gentle push. Gravity pulls down on the ruler's center of mass ($C$). When the ruler is displaced by a small angle $\theta$ from the vertical, gravity creates a turning effect (torque) about the pivot ($S$) that pulls the ruler back toward the vertical equilibrium position.

Let:
- $S$ = Point of suspension (pivot)
- $C$ = Initial position of the center of mass
- $C'$ = Position of the center of mass after angular displacement $\theta$
- $d$ = Distance between the point of suspension $S$ and the center of mass $C$ (this remains constant throughout the motion)
- $m$ = Mass of the rigid body

### Step-by-Step Derivation of Time Period

For a small angular displacement $\theta$ from the mean position, the gravitational force $mg$ acts vertically downward at the center of mass $C'$, at a perpendicular lever arm of $d \sin\theta$ from the pivot $S$.

### Step 1: Write the Restoring Torque

The restoring torque acting about the point of suspension $S$ is:

$$
\tau = -mgd \sin\theta
$$

The negative sign indicates that the torque acts opposite to the angular displacement $\theta$, always pulling the body back toward the vertical equilibrium line.

### Step 2: Apply the Small-Angle Approximation

When $\theta$ is small (in radians), $\sin\theta \approx \theta$. The restoring torque becomes:

$$
\tau = -mgd\theta
$$

### Step 3: Relate Torque to Angular Acceleration

Using Newton's second law for rotation ($\tau = I\alpha$), where $I$ is the moment of inertia of the rigid body about the axis of suspension $S$:

$$
I\alpha = -mgd\theta
$$

$$
\alpha = -\left(\frac{mgd}{I}\right)\theta
$$

### Step 4: Compare with Standard Angular SHM

Comparing this with the standard equation of angular SHM, $\alpha = -\omega^2 \theta$, we identify the angular frequency $\omega$:

$$
\omega^2 = \frac{mgd}{I} \implies \omega = \sqrt{\frac{mgd}{I}}
$$

Since the time period is $T = \frac{2\pi}{\omega}$:

$$
T = 2\pi \sqrt{\frac{I}{mgd}}
$$

### Step 5: Express Using the Parallel Axis Theorem

By the parallel axis theorem, the moment of inertia about the pivot $S$ is $I = I_{\text{com}} + md^2$, where $I_{\text{com}} = mk^2$ is the moment of inertia about a parallel axis passing through the center of mass (and $k$ is the radius of gyration). Substituting this gives:

$$
T = 2\pi \sqrt{\frac{I_{\text{com}} + md^2}{mgd}}
$$

Notice that if all the mass were concentrated at the center of mass ($I_{\text{com}} = 0$), this formula reduces to $T = 2\pi \sqrt{\frac{d}{g}}$, the familiar simple pendulum formula!

---

## Torsional Pendulum

![Diagram of a torsional oscillator suspended by a vertical torsion fiber](assets/torsional-pendulum.webp)
*Figure: An extended object suspended by a torsion wire that provides a restoring torque proportional to the twist angle.*

### Intuition and Setup

Now imagine hanging a flat metal disc horizontally from the ceiling using a thin, stiff metal wire attached right at its center of mass. If you twist the disc horizontally by an angle $\theta$ and let go, gravity does not pull it back instead, the twisted wire acts like an angular spring, untwisting and twisting back and forth.

In a **torsional pendulum**, an extended object is suspended at its center of mass by a light **torsion wire**. A torsion wire produces a restoring torque proportional to the angle $\theta$ by which it is rotated (valid for small values of $\theta$).

### Step-by-Step Derivation of Time Period

### Step 1: Write the Restoring Torque

The restoring torque produced by the twisted wire is:

$$
\tau = -C\theta
$$

where $C$ is the **torsional constant** (restoring torque per unit angular twist) of the wire.

### Step 2: Apply Rotational Dynamics

Using $\tau = I\alpha$, where $I$ is the moment of inertia of the suspended object about the axis passing through its center of mass (the wire itself):

$$
I\alpha = -C\theta
$$

$$
\alpha = -\left(\frac{C}{I}\right)\theta
$$

### Step 3: Form the Differential Equation of Angular SHM

Since angular acceleration is $\alpha = \frac{d^2\theta}{dt^2}$, we get the differential equation of angular SHM:

$$
\frac{d^2\theta}{dt^2} + \frac{C}{I}\theta = 0
$$

Comparing this with the standard differential equation $\frac{d^2\theta}{dt^2} + \omega^2\theta = 0$:

$$
\omega^2 = \frac{C}{I} \implies \omega = \sqrt{\frac{C}{I}}
$$

### Step 4: Find the Time Period

Using $T = \frac{2\pi}{\omega}$:

$$
T = 2\pi \sqrt{\frac{I}{C}}
$$

Notice that the time period of a torsional pendulum is completely independent of $g$! It would oscillate with the exact same period on the Moon or in deep space.

---

## Series and Parallel Combinations of Torsional Wires

Just as linear springs can be connected in series or parallel, torsional wires or rods can also be combined. Knowing how to find the equivalent torsional constant $C_{\text{eq}}$ lets us solve multi-wire systems easily.

### Series Combination

When two torsional wires of constants $C_1$ and $C_2$ are joined end-to-end and a disc is suspended from the bottom:
- Both wires experience the **same restoring torque** $\tau$: $\tau_1 = \tau_2 = \tau$.
- Their individual twists add up to give the total angular displacement $\theta$: $\theta = \theta_1 + \theta_2$.

Since $\theta_1 = \frac{\tau}{C_1}$, $\theta_2 = \frac{\tau}{C_2}$, and $\theta = \frac{\tau}{C_{\text{series}}}$:

$$
\frac{\tau}{C_{\text{series}}} = \frac{\tau}{C_1} + \frac{\tau}{C_2}
$$

$$
\frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2} \implies C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}
$$

### Parallel Combination

When a disc is connected between two torsional wires of constants $C_1$ and $C_2$ (for example, one wire attached to the ceiling above and the other attached to the floor below):
- Both wires twist by the **same angle** $\theta$.
- The **net restoring torque** is the sum of the two torques: $\tau_{\text{net}} = \tau_1 + \tau_2$.

Therefore:

$$
C_{\text{parallel}}\theta = C_1\theta + C_2\theta
$$

$$
C_{\text{parallel}} = C_1 + C_2
$$

| Combination Type | What is Equal? | What Adds Up? | Equivalent Torsional Constant |
| :--- | :--- | :--- | :--- |
| **Series** | Torque ($\tau_1 = \tau_2$) | Twist angle ($\theta = \theta_1 + \theta_2$) | $C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}$ |
| **Parallel** | Twist angle ($\theta_1 = \theta_2 = \theta$) | Torque ($\tau_{\text{net}} = \tau_1 + \tau_2$) | $C_{\text{parallel}} = C_1 + C_2$ |

---

## Progressive Worked Examples

### Example 1: Uniform Rod Pivoted at $2l/3$ from Center of Mass

Find the time period for small oscillations of a uniform rod of mass $m$ and length $l$ about an axis passing through a point at a distance $d = \frac{2l}{3}$ from its center of mass.

**Idea / Strategy:** Use the compound pendulum formula $T = 2\pi \sqrt{\frac{I_{\text{com}} + md^2}{mgd}}$, substituting $I_{\text{com}} = \frac{ml^2}{12}$ for a uniform rod and $d = \frac{2l}{3}$.

**Step 1:** Write the moment of inertia of the rod about its center of mass:

$$
I_{\text{com}} = \frac{ml^2}{12}
$$

**Step 2:** Apply the parallel axis theorem for $d = \frac{2l}{3}$:

$$
I = I_{\text{com}} + md^2 = \frac{ml^2}{12} + m\left(\frac{2l}{3}\right)^2 = \frac{ml^2}{12} + \frac{4ml^2}{9}
$$

Finding a common denominator of $36$:

$$
I = \frac{3ml^2 + 16ml^2}{36} = \frac{19ml^2}{36}
$$

**Step 3:** Substitute $I$ and $d = \frac{2l}{3}$ into the compound pendulum time period formula:

$$
T = 2\pi \sqrt{\frac{I}{mgd}} = 2\pi \sqrt{\frac{\frac{19ml^2}{36}}{mg\left(\frac{2l}{3}\right)}}
$$

$$
T = 2\pi \sqrt{\frac{19l}{36} \times \frac{3}{2g}} = 2\pi \sqrt{\frac{19l}{24g}}
$$

---

### Example 2: Disc Pivoted at Center with a Point Mass on Periphery

A uniform disc of mass $M = 2\text{ kg}$ and radius $R = 5\text{ m}$ is pivoted at its center $O$. The disc lies in a vertical plane and is free to rotate about the pivot. A particle of mass $m = 1\text{ kg}$ is attached to the periphery of the disc. Find the time period of small oscillations of the system. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Treat the disc-plus-particle assembly as a single compound pendulum. Find the distance $d$ of the combined center of mass from the pivot $O$, the total moment of inertia $I$ about $O$, and apply $T = 2\pi \sqrt{\frac{I}{M_{\text{total}}gd}}$.

**Step 1:** Find the distance $d$ of the system's center of mass from the pivot $O$:

Since the disc's own center of mass is at $O$ (distance $0$) and the point mass $m$ is at distance $R = 5\text{ m}$:

$$
d = \frac{M(0) + mR}{M + m} = \frac{2(0) + 1(5)}{2 + 1} = \frac{5}{3}\text{ m}
$$

**Step 2:** Find the total moment of inertia $I$ of the system about the pivot $O$:

$$
I = I_{\text{disc}} + I_{\text{particle}} = \frac{1}{2}MR^2 + mR^2
$$

$$
I = \frac{2 \times 5^2}{2} + 1 \times 5^2 = 25 + 25 = 50\text{ kg m}^2
$$

**Step 3:** Calculate the time period using $M_{\text{total}} = M + m = 3\text{ kg}$:

$$
T = 2\pi \sqrt{\frac{I}{M_{\text{total}} g d}} = 2\pi \sqrt{\frac{50}{3 \times 10 \times \frac{5}{3}}} = 2\pi \sqrt{\frac{50}{50}} = 2\pi\text{ s}
$$

---

### Example 3: Pivoted Rod with a Solid Sphere Free to Rotate

A metal rod of length $l = 1.25\text{ m}$ and mass $m$ is pivoted at one end. A solid sphere of the same mass $m$ and radius $R = 0.25\text{ m}$ is attached at its center to the free end of the rod, and the sphere is free to rotate about its center. The rod-sphere system performs SHM in a vertical plane after being released from a small displaced position. If the angular frequency of small oscillations is $\omega\text{ rad/s}$, find the value of $\omega^2$. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Calculate the net restoring torque about the pivot from both the rod and the sphere. Because the sphere is **free to rotate about its own center**, it does not have to spin with the rod, so its moment of inertia about the pivot is simply $ml^2$ (no $\frac{2}{5}mR^2$ term).

**Step 1:** Find the restoring torque $\tau$ about the pivot for a small angular displacement $\theta$:

- The rod's center of mass is at distance $\frac{l}{2}$ from the pivot.
- The sphere's center of mass is at distance $l$ from the pivot.

$$
\tau = -\left(mg\frac{l}{2} + mgl\right)\sin\theta \approx -\frac{3}{2}mgl\theta
$$

**Step 2:** Find the total moment of inertia $I$ about the pivot:

Since the sphere is free to rotate about its center, it contributes only $ml^2$ to the system's rotational inertia about the pivot:

$$
I = I_{\text{rod}} + I_{\text{sphere}} = \frac{ml^2}{3} + ml^2 = \frac{4ml^2}{3}
$$

**Step 3:** Find $\alpha$ and $\omega^2$:

$$
\alpha = \frac{\tau}{I} = -\frac{\frac{3}{2}mgl\theta}{\frac{4}{3}ml^2} = -\frac{9g}{8l}\theta
$$

Comparing with $\alpha = -\omega^2\theta$:

$$
\omega^2 = \frac{9g}{8l}
$$

**Step 4:** Substitute $g = 10\text{ m/s}^2$ and $l = 1.25\text{ m}$:

$$
\omega^2 = \frac{9 \times 10}{8 \times 1.25} = \frac{90}{10} = 9\text{ (rad/s)}^2
$$

---

### Example 4: Disc Suspended by $6C$ and $3C$ Torsional Wires in Series and Parallel

A disc of mass $m$ and radius $R$ is fastened with two rods of torsional constants $6C$ and $3C$. In Case 1, the two rods are connected in series above the disc. In Case 2, the disc is placed between the two rods (one above, one below, both fixed to rigid supports) in parallel. If the time periods of small oscillations of the disc about its axis in Case 1 and Case 2 are $T_1$ and $T_2$ respectively, find the value of $\left(\frac{T_1}{T_2}\right)^2$.

**Idea / Strategy:** Find the equivalent torsional constant $C_1$ for the series arrangement and $C_2$ for the parallel arrangement. Since the disc's moment of inertia $I$ is identical in both cases, use $T \propto \frac{1}{\sqrt{C}}$ to find the ratio.

**Step 1:** Calculate the equivalent torsional constant $C_1$ for Case 1 (series):

$$
C_1 = \frac{(6C)(3C)}{6C + 3C} = \frac{18C^2}{9C} = 2C
$$

**Step 2:** Calculate the equivalent torsional constant $C_2$ for Case 2 (parallel):

$$
C_2 = 6C + 3C = 9C
$$

**Step 3:** Find the ratio $\left(\frac{T_1}{T_2}\right)^2$:

Since $T = 2\pi \sqrt{\frac{I}{C}}$, we have $T \propto \frac{1}{\sqrt{C}}$, so:

$$
\frac{T_1}{T_2} = \sqrt{\frac{C_2}{C_1}}
$$

Squaring both sides:

$$
\left(\frac{T_1}{T_2}\right)^2 = \frac{C_2}{C_1} = \frac{9C}{2C} = \frac{9}{2}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Compound Pendulum Period** | $T = 2\pi \sqrt{\frac{I}{mgd}} = 2\pi \sqrt{\frac{I_{\text{com}} + md^2}{mgd}}$ | $I$: moment of inertia about pivot ($\text{kg m}^2$); $d$: pivot-to-COM distance ($\text{m}$); $T$ in $\text{s}$ |
| **Torsional Pendulum Torque** | $\tau = -C\theta$ | $C$: torsional constant ($\text{N m/rad}$); $\theta$: angular displacement ($\text{rad}$) |
| **Torsional Pendulum Period** | $T = 2\pi \sqrt{\frac{I}{C}}$ | $I$: moment of inertia about axis through COM ($\text{kg m}^2$); $T$ in $\text{s}$ |
| **Torsional Wires in Series** | $C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}$ | Equivalent torsional constant ($\text{N m/rad}$) |
| **Torsional Wires in Parallel** | $C_{\text{parallel}} = C_1 + C_2$ | Equivalent torsional constant ($\text{N m/rad}$) |

---

## Common Mistakes and JEE Traps

1. **Using $I_{\text{com}}$ instead of $I$ about the pivot in a compound pendulum:**
   - **Wrong:** Plugging $I_{\text{com}}$ directly into $T = 2\pi \sqrt{\frac{I}{mgd}}$.
   - **Right:** Always use the parallel axis theorem $I = I_{\text{com}} + md^2$ about the actual point of suspension $S$.

2. **Including spin inertia for a body that is free to rotate about its own center:**
   - **Wrong:** Adding $\frac{2}{5}mR^2$ when a solid sphere at the end of a rod is free to rotate about its center.
   - **Right:** If the sphere is free to rotate about its center (like on a frictionless pin), it does not have to rotate with the rod, so only $ml^2$ is included in $I$.

3. **Confusing series and parallel formulas for torsional wires:**
   - **Wrong:** Adding $C_1 + C_2$ when two wires are connected end-to-end.
   - **Right:** End-to-end wires share the same torque and their twists add, which is **series** ($\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2}$). Wires on opposite sides of the oscillating body twist by the same angle, which is **parallel** ($C_{\text{eq}} = C_1 + C_2$).

---

## Quick Check (Try It Yourself)

**Question 1:** A compound pendulum has a moment of inertia $I_{\text{com}} = mk^2$ about its center of mass. If it is pivoted at a distance $d$ from its center of mass, what is its time period in terms of $k$, $d$, and $g$?

<details>
<summary>Show Answer & Explanation</summary>

Substitute $I_{\text{com}} = mk^2$ into the compound pendulum formula:

$$T = 2\pi \sqrt{\frac{mk^2 + md^2}{mgd}} = 2\pi \sqrt{\frac{k^2 + d^2}{gd}}$$

The mass $m$ cancels out completely.

</details>

**Question 2:** A uniform disc of mass $0.2\text{ kg}$ and radius $5.0\text{ cm}$ is suspended at its center by a metal wire and oscillates as a torsional pendulum with a time period of $0.20\text{ s}$. Find the torsional constant $C$ of the wire (take $\pi^2 \approx 10$).

<details>
<summary>Show Answer & Explanation</summary>

First, find the moment of inertia of the disc about the wire:

$$I = \frac{1}{2}mr^2 = \frac{1}{2}(0.200\text{ kg})(5.0 \times 10^{-2}\text{ m})^2 = 2.5 \times 10^{-4}\text{ kg m}^2$$

From $T = 2\pi \sqrt{\frac{I}{C}}$, solve for $C$:

$$C = \frac{4\pi^2 I}{T^2} = \frac{4\pi^2 (2.5 \times 10^{-4})}{(0.20)^2} \approx 0.25\text{ kg m}^2/\text{s}^2$$

</details>

**Question 3:** Two identical torsional wires, each of torsional constant $C$, are first connected in series and then in parallel to suspend the same disc. What is the ratio of the time period in series ($T_{\text{series}}$) to the time period in parallel ($T_{\text{parallel}}$)?

<details>
<summary>Show Answer & Explanation</summary>

In series, $C_{\text{series}} = \frac{C \times C}{C + C} = \frac{C}{2}$.

In parallel, $C_{\text{parallel}} = C + C = 2C$.

Since $T = 2\pi \sqrt{\frac{I}{C}}$ and $I$ is constant:

$$
\frac{T_{\text{series}}}{T_{\text{parallel}}} = \sqrt{\frac{C_{\text{parallel}}}{C_{\text{series}}}} = \sqrt{\frac{2C}{C/2}} = \sqrt{4} = 2
$$

</details>

