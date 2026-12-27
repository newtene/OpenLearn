# Torque on Current Loops, Dipole Moment, and Moving Coil Galvanometer

## Introduction

Why does a fan spin when you flip a switch, or how does an analog ammeter needle swing smoothly to show the exact current in a circuit? In both cases, a loop of wire carrying an electric current sits inside a magnetic field. Even though the **net magnetic force** on a closed current loop in a uniform magnetic field is always zero, the forces on opposite sides of the loop push in opposite directions along different lines of action creating a twisting effect called **torque**.

Think of turning a car's steering wheel with two hands: your left hand pushes up while your right hand pushes down. The two forces are equal and opposite, so the steering wheel does not fly across the car (net force is zero), yet it rotates smoothly around its center. A current-carrying loop in a uniform magnetic field behaves in the exact same way.

Before diving in, make sure you are comfortable with:
- The magnetic force on a straight current-carrying conductor: $\vec{F} = I(\vec{L} \times \vec{B})$
- Vector cross products and the right-hand rule
- Basic rotational mechanics ($\tau = I_{\text{rot}} \alpha$, rotational kinetic energy $\frac{1}{2} I_{\text{rot}} \omega^2$, and conservation of mechanical energy)

---

## Torque on a Rectangular Current-Carrying Coil

When a closed current loop of any shape is placed in a uniform magnetic field $\vec{B}$, the net magnetic force on it is zero because the vector sum of all length elements around a closed loop vanishes ($\oint d\vec{\ell} = \vec{0}$). However, different segments of the loop experience forces in different directions, which can produce a net **torque** (or couple) depending on the orientation of the loop.

![Diagram of a rectangular current-carrying loop in a uniform magnetic field showing forces and torque](assets/torque-current-loop-svg.webp)
*Figure: Magnetic forces on opposite vertical arms of a rectangular current-carrying loop produce a couple (torque) about its axis of rotation.*

### Deriving the Torque Formula

Consider a rectangular coil $ABCD$ of length $L$ (vertical arms $AC$ and $BD$) and breadth $b$ (horizontal arms $AB$ and $CD$), with $N$ turns, carrying a steady current $I$. The coil is placed in a uniform horizontal magnetic field $\vec{B}$ and is free to rotate about a vertical axis $PQ$ passing through its center $O$. Suppose the normal to the plane of the coil makes an angle $\theta$ with the direction of $\vec{B}$.

1. **Forces on the horizontal arms ($AB$ and $CD$):**
   Each of these arms has length $b$ and carries current $NI$ (across all $N$ turns). They experience vertical forces of magnitude $B(NI)b$ directed vertically upward and downward, respectively. Because these two forces are equal, opposite, and collinear with the axis of rotation $PQ$, they cancel each other out and produce **zero net force** and **zero torque**.

2. **Forces on the vertical arms ($AC$ and $BD$):**
   Each vertical arm has length $L$ and is perpendicular to $\vec{B}$. Thus, arm $AC$ experiences a force $F = B I N L$ directed out of the page, while arm $BD$ experiences an equal force $F = B I N L$ directed into the page.

3. **Calculating the Couple (Torque):**
   These two equal and opposite forces form an anticlockwise couple. The perpendicular distance (moment arm) between their lines of action is $b \sin\theta$. Multiplying the force by the moment arm gives:

$$
\tau = F \times \text{Arm} = (B I N L) \times (b \sin\theta)
$$

Grouping $N L b$ as the effective area $A_{\text{eff}} = N L b$ (or writing $A = L b$ for the area of a single turn so that $A_{\text{eff}} = N A$), we obtain:

$$
\tau = B I N L b \sin\theta = B I A_{\text{eff}} \sin\theta
$$

---

## Magnetic Dipole Moment ($\vec{M}$) and Vector Torque

Just as an electric dipole is characterized by its electric dipole moment $\vec{p}$, a current-carrying coil behaves like a **magnetic dipole**. Treating the coil as a dipole allows us to write the torque in a compact, universal vector form that works for loops of *any* shape rectangular, circular, or irregular.

![Current loop with its magnetic dipole moment vector perpendicular to the loop plane](assets/magnetic-moment.webp)
*Figure: Direction of the magnetic dipole moment vector perpendicular to the plane of a current-carrying loop by the right-hand rule.*

For a coil of $N$ turns, single-turn area $A$, and current $I$, the **magnetic dipole moment** $\vec{M}$ is defined as:

$$
\vec{M} = N I \vec{A}
$$

Its direction is perpendicular to the plane of the coil, given by the **right-hand thumb rule**: curl the fingers of your right hand in the direction of the current, and your stretched thumb points in the direction of $\vec{M}$ (and the area vector $\vec{A}$).

Using $\vec{M}$, the torque on the current loop in a uniform magnetic field $\vec{B}$ becomes:

$$
\vec{\tau} = \vec{M} \times \vec{B}
$$

In magnitude, this is $\tau = M B \sin\theta = B I N A \sin\theta$, where $\theta$ is the angle between $\vec{M}$ (the normal to the coil) and $\vec{B}$.

### Minimum and Maximum Torque

Depending on how the coil is oriented relative to $\vec{B}$, the torque varies between zero and its peak value:

### Minimum Torque ($\tau_{\min} = 0$)

When $\sin\theta = 0$, i.e., $\theta = 0^\circ$ or $\theta = 180^\circ$, the normal to the coil is collinear with $\vec{B}$ (meaning the **plane of the coil is perpendicular to the magnetic field**). In this orientation, the forces on opposite sides pull directly outward or inward in the plane of the coil, giving zero moment arm and zero torque.

### Maximum Torque ($\tau_{\max} = B I N A$)

When $\sin\theta = 1$, i.e., $\theta = 90^\circ$, the normal to the coil is perpendicular to $\vec{B}$ (meaning the **plane of the coil is parallel to the magnetic field**). Here the moment arm is at its full width, producing the maximum possible torque:

$$
\tau_{\max} = M B = B I N A
$$

---

## Potential Energy, Work Done, and Equilibrium States

When a magnetic dipole is rotated inside an external magnetic field, the magnetic torque either helps or opposes the rotation. By analogy with an electric dipole in a uniform electric field, a magnetic dipole of moment $\vec{M}$ in a uniform magnetic field $\vec{B}$ possesses **magnetic potential energy** $U$:

$$
U = -\vec{M} \cdot \vec{B} = -M B \cos\theta
$$

If the magnetic field is non-uniform in space, the dipole also experiences a net translational force given by the negative spatial gradient of potential energy:

$$
F = -\frac{dU}{dr}
$$

### Work Done in Rotating a Dipole

To rotate the dipole slowly from its stable alignment ($\theta = 0^\circ$) to an angle $\theta$, an external agent must do work equal to the change in potential energy, $W = U(\theta) - U(0^\circ)$:

$$
W = (-M B \cos\theta) - (-M B \cos 0^\circ) = M B (1 - \cos\theta)
$$

### Comparing the Three Key Orientations

The table below summarizes the torque, work done from $\theta = 0^\circ$, potential energy, and mechanical equilibrium at the three milestone angles:

| Orientation ($\theta$ between $\vec{M}$ and $\vec{B}$) | Alignment Description | Torque ($\tau$) | Work Done from $0^\circ$ ($W$) | Potential Energy ($U$) | Equilibrium State |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\theta = 0^\circ$ | $\vec{M}$ is parallel to $\vec{B}$ | $\tau = 0$ (min) | $W = 0$ (min) | $U = -MB$ (min) | **Stable equilibrium** |
| $\theta = 90^\circ$ | $\vec{M}$ is perpendicular to $\vec{B}$ | $\tau = MB$ (max) | $W = MB$ | $U = 0$ | **No equilibrium** |
| $\theta = 180^\circ$ | $\vec{M}$ is antiparallel to $\vec{B}$ | $\tau = 0$ (min) | $W = 2MB$ (max) | $U = +MB$ (max) | **Unstable equilibrium** |

Notice why $\theta = 0^\circ$ is **stable**: if you nudge the coil slightly away from $\theta = 0^\circ$, the magnetic torque $\vec{\tau} = \vec{M} \times \vec{B}$ acts to pull $\vec{M}$ back toward $\vec{B}$. By contrast, at $\theta = 180^\circ$, the potential energy is at its maximum ($+MB$); any tiny nudge causes the torque to swing the coil all the way around toward $\theta = 0^\circ$.

---

## Progressive Worked Examples

### Example 1: Kinetic Energy of a Rotating Circular Coil

A circular coil of radius $R$ carrying a constant current $I$ can rotate about a fixed axis passing through its diameter. It is initially placed such that its plane lies along a uniform magnetic field $\vec{B}$. Find the kinetic energy of the loop when it rotates through an angle of $90^\circ$.

**Idea / Strategy:**  
When the plane of the coil lies along $\vec{B}$, its normal $\vec{M}$ is perpendicular to $\vec{B}$ ($\theta_i = 90^\circ$). As it rotates by $90^\circ$ to align with the field ($\theta_f = 0^\circ$), magnetic potential energy converts into rotational kinetic energy. Wait let us check the angle carefully: in the source problem, the coil starts from $\theta = 0^\circ$ and rotates $90^\circ$, or starts with its plane along $\vec{B}$ ($\theta = 90^\circ$) and rotates to $\theta = 0^\circ$. In either case, the magnitude of the change in $\cos\theta$ between $0^\circ$ and $90^\circ$ is $1$, so the loss in potential energy equals the gain in kinetic energy.

**Step 1: Write the magnetic dipole moment of the single-turn circular loop.**

$$
M = I A = I (\pi R^2)
$$

**Step 2: Apply conservation of mechanical energy.**  
The loss in potential energy equals the gain in kinetic energy:

$$
KE = U_i - U_f = (-M B \cos 90^\circ) - (-M B \cos 0^\circ) = 0 - (-M B) = M B
$$

**Step 3: Substitute $M = \pi R^2 I$.**

$$
KE = \pi R^2 B I
$$

---

### Example 2: Current-Carrying Ring on a Smooth Horizontal Plane

A conducting ring of mass $m = 2\text{ kg}$ and radius $R = 0.5\text{ m}$ lies on a smooth horizontal plane with its plane vertical. The ring carries a current of $I = \frac{1}{\pi}\text{ A}$. A horizontal uniform magnetic field of $B = 12\text{ T}$ (directed along the $x$-axis, in the plane of the ring) is switched on at $t = 0$. If the initial angular acceleration $\alpha$ (in $\text{rad/s}^2$) of the ring is written as $4x$, find $x$.

**Idea / Strategy:**  
Since the plane of the ring is vertical and $\vec{B}$ is horizontal along the plane of the ring, the dipole moment $\vec{M}$ is perpendicular to $\vec{B}$ ($\theta = 90^\circ$). The ring experiences a magnetic torque about its vertical diameter ($y$-axis), which equals $I_{y\text{-axis}} \alpha$.

**Step 1: Compute the magnetic torque about the vertical diameter ($y$-axis).**  
At $t = 0$, $\theta = 90^\circ$, so $\sin\theta = 1$:

$$
\tau_{y\text{-axis}} = M B \sin 90^\circ = (I \pi R^2) B
$$

**Step 2: Write the moment of inertia of the ring about its diameter.**  
For a thin ring of mass $m$ and radius $R$, the moment of inertia about any diameter is:

$$
I_{y\text{-axis}} = \frac{1}{2} m R^2
$$

**Step 3: Equate $\tau_{y\text{-axis}} = I_{y\text{-axis}} \alpha$ and solve for $\alpha$.**

$$
(I \pi R^2) B = \frac{1}{2} m R^2 \alpha
$$

Notice that $R^2$ cancels from both sides! Substituting $I = \frac{1}{\pi}\text{ A}$, $B = 12\text{ T}$, and $m = 2\text{ kg}$:

$$
\left(\frac{1}{\pi} \cdot \pi\right) (12) = \frac{1}{2} (2) \alpha
$$

$$
12 = \alpha \implies \alpha = 12\text{ rad/s}^2
$$

**Step 4: Find $x$.**  
Given $\alpha = 4x$:

$$
4x = 12 \implies x = 3
$$

---

### Example 3: Crossing the Potential Energy Barrier (Ring Rotating $270^\circ$)

A current-carrying ring carrying a constant current $I = \frac{2}{\pi}\text{ A}$, of radius $R = 1\text{ m}$, mass $m = \frac{2}{3}\text{ kg}$, and having $N = 10$ windings, is free to rotate about its tangential vertical axis. A uniform magnetic field of $B = 1\text{ T}$ is applied perpendicular to its plane (so initially $\theta = 0^\circ$, stable equilibrium). What minimum angular velocity $\omega$ (in $\text{rad/s}$) should be given to the ring so that it can rotate $270^\circ$ in that direction? Give your answer to the nearest single digit.

**Idea / Strategy:**  
To rotate all the way to $\theta = 270^\circ$, the ring must first climb over the peak of the potential energy curve $U(\theta) = -M B \cos\theta$, which occurs at $\theta = 180^\circ$ (unstable equilibrium, $U = +M B$). Once it crosses $\theta = 180^\circ$ with a positive (even infinitesimally small, $0^+$) angular velocity, the magnetic torque helps pull it through $\theta = 270^\circ$. Therefore, we apply energy conservation between $\theta = 0^\circ$ and $\theta = 180^\circ$ with $\omega_f \to 0^+$.

**Step 1: Find the moment of inertia about the tangential vertical axis.**  
By the parallel axis theorem, shifting from a diameter ($\frac{1}{2} m R^2$) to a parallel tangent at distance $R$:

$$
I_{\text{tangent}} = \frac{1}{2} m R^2 + m R^2 = \frac{3}{2} m R^2
$$

Substituting $m = \frac{2}{3}\text{ kg}$ and $R = 1\text{ m}$:

$$
I_{\text{tangent}} = \frac{3}{2} \left(\frac{2}{3}\right) (1)^2 = 1\text{ kg}\cdot\text{m}^2
$$

**Step 2: Calculate the magnetic dipole moment $M = N I A$.**

$$
M = N I (\pi R^2) = 10 \times \frac{2}{\pi} \times \pi (1)^2 = 20\text{ A}\cdot\text{m}^2
$$

**Step 3: Apply conservation of mechanical energy from $\theta = 0^\circ$ to $\theta = 180^\circ$.**

$$
K_i + U_i = K_f + U_f
$$

$$
\frac{1}{2} I_{\text{tangent}} \omega^2 + (-M B \cos 0^\circ) = 0 + (-M B \cos 180^\circ)
$$

Substituting $I_{\text{tangent}} = 1\text{ kg}\cdot\text{m}^2$, $M = 20\text{ A}\cdot\text{m}^2$, and $B = 1\text{ T}$:

$$
\frac{1}{2} (1) \omega^2 - 20(1)(1) = 0 - 20(1)(-1)
$$

$$
\frac{1}{2} \omega^2 - 20 = 20 \implies \frac{1}{2} \omega^2 = 40 \implies \omega^2 = 80
$$

$$
\omega = \sqrt{80} \approx 8.94\text{ rad/s} \approx 9\text{ rad/s}
$$

---

## Moving Coil Galvanometer

A **moving coil galvanometer** is a sensitive instrument used to detect and measure small electric currents. It is a direct application of the magnetic torque on a current-carrying coil.

![Principle of a moving coil galvanometer showing cylindrical magnet poles, soft-iron core, coil, and pointer](assets/moving-coil-galvanometer.webp)
*Figure: Internal construction of a moving coil galvanometer with curved pole pieces and a central soft-iron core to maintain a radial magnetic field.*

```mermaid
flowchart LR
    A["Current i enters pivoted coil"] --> B["Radial B keeps theta = 90 deg"]
    B --> C["Deflecting torque tau_def = N B i A"]
    C --> D["Suspension fibre twists by angle alpha"]
    D --> E["Restoring torque tau_rest = C alpha"]
    E --> F["Equilibrium: i = K alpha"]
```

### Construction and the Role of the Radial Magnetic Field

In a moving coil galvanometer, a multi-turn coil of $N$ turns and area $A$ is suspended between the pole pieces of a strong horseshoe magnet. Two key design features ensure a **radial magnetic field**:
- **Cylindrical (concave) pole pieces** of the permanent magnet.
- A **soft-iron cylindrical core** placed inside the coil without touching it.

Because the magnetic field lines are radial, the plane of the coil **always remains parallel to the magnetic field** as it rotates. This means the angle between $\vec{M}$ and $\vec{B}$ is locked at $\theta = 90^\circ$ ($\sin 90^\circ = 1$), so the deflecting torque always maintains its maximum value regardless of the coil's deflection angle:

$$
\tau_{\text{def}} = N B i A
$$

### Equilibrium and the Galvanometer Constant ($K$)

As the coil deflects through an angle $\alpha$, the suspension fibre (or hairspring) twists and sets up a **restoring torque**:

$$
\tau_{\text{rest}} = C \alpha
$$

where $C$ is the **torsional constant** (restoring torque per unit twist) of the suspension fibre. At equilibrium, the deflecting torque balances the restoring torque:

$$
N B i A = C \alpha \implies i = K \alpha
$$

where $K$ is the **galvanometer constant**:

$$
K = \frac{C}{N B A}
$$

Because $K$ is constant for a given instrument, the current $i$ is directly proportional to the deflection $\alpha$, giving a **linear scale** that makes the galvanometer ideal for accurate current measurement.

### Current Sensitivity ($S_i$) and Voltage Sensitivity ($S_V$)

To compare how responsive different galvanometers are, we define two sensitivities:

1. **Current Sensitivity ($S_i$):**  
   The deflection produced in the galvanometer per unit current flowing through it:

$$
S_i = \frac{\alpha}{i} = \frac{N B A}{C}
$$

2. **Voltage Sensitivity ($S_V$):**  
   The deflection produced in the galvanometer per unit voltage applied across it. If the coil has resistance $R$, then by Ohm's law $V = i R$:

$$
S_V = \frac{\alpha}{V} = \frac{\alpha}{i R} = \frac{S_i}{R} = \frac{N B A}{R C}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic dipole moment | $\vec{M} = N I \vec{A}$ | $N$: turns, $I$: current, $A$: single-turn area ($\text{A}\cdot\text{m}^2$ or $\text{J/T}$) |
| Torque on a current loop | $\vec{\tau} = \vec{M} \times \vec{B}$, $\tau = N I A B \sin\theta$ | $\theta$: angle between $\vec{M}$ and $\vec{B}$ ($\text{N}\cdot\text{m}$) |
| Maximum torque | $\tau_{\max} = N I A B = M B$ | Occurs at $\theta = 90^\circ$ (plane parallel to $\vec{B}$) |
| Magnetic potential energy | $U = -\vec{M} \cdot \vec{B} = -M B \cos\theta$ | Minimum ($-MB$) at $\theta = 0^\circ$; maximum ($+MB$) at $\theta = 180^\circ$ ($\text{J}$) |
| Force in non-uniform field | $F = -\frac{dU}{dr}$ | Translational force due to field gradient ($\text{N}$) |
| Work done rotating from $0^\circ$ | $W = M B (1 - \cos\theta)$ | Work by external agent from stable equilibrium to $\theta$ ($\text{J}$) |
| Galvanometer equilibrium | $N B i A = C \alpha \implies i = K \alpha$ | $C$: torsional constant, $\alpha$: angular deflection, $K = \frac{C}{NBA}$ |
| Current sensitivity | $S_i = \frac{\alpha}{i} = \frac{N B A}{C}$ | Deflection per unit current ($\text{rad/A}$ or $\text{div/A}$) |
| Voltage sensitivity | $S_V = \frac{\alpha}{V} = \frac{S_i}{R} = \frac{N B A}{R C}$ | Deflection per unit voltage; $R$: coil resistance ($\text{rad/V}$ or $\text{div/V}$) |

---

## Common Mistakes and JEE Traps

- **Wrong vs. Right on the angle $\theta$:**  
  *Wrong:* Assuming $\theta$ is the angle between the **plane of the coil** and $\vec{B}$, and writing $\tau = 0$ when the plane is parallel to $\vec{B}$.  
  *Right:* $\theta$ is always the angle between the **normal to the coil ($\vec{M}$)** and $\vec{B}$. When the plane of the coil is parallel to $\vec{B}$, $\theta = 90^\circ$ and torque is **maximum** ($\tau = M B$).

- **Wrong vs. Right on increasing $N$ for sensitivity:**  
  *Wrong:* Thinking that doubling the number of turns $N$ automatically doubles *both* current sensitivity $S_i$ and voltage sensitivity $S_V$.  
  *Right:* Doubling $N$ (with the same wire gauge) doubles the coil length and therefore doubles its resistance $R$. While $S_i = \frac{N B A}{C}$ doubles, $S_V = \frac{N B A}{R C}$ remains **unchanged** because $N$ and $R$ both double.

- **Wrong vs. Right on rotating past $\theta = 180^\circ$:**  
  *Wrong:* Computing the minimum kinetic energy to rotate from $\theta = 0^\circ$ to $\theta = 270^\circ$ by equating $U(0^\circ)$ directly to $U(270^\circ)$ (which would give $W = M B$).  
  *Right:* The coil must first cross the potential energy barrier at $\theta = 180^\circ$ ($U = +M B$), requiring $\Delta U = 2 M B$ from $\theta = 0^\circ$.

---

## Quick Check (Try It Yourself)

1. A rectangular coil of $50$ turns, area $0.02\text{ m}^2$, carrying a current of $2\text{ A}$, is placed in a uniform magnetic field of $0.5\text{ T}$ with its plane **parallel** to the field. What is the magnitude of the torque acting on the coil?

<details>
<summary>Show Answer & Explanation</summary>

Since the plane of the coil is parallel to $\vec{B}$, the normal $\vec{M}$ is perpendicular to $\vec{B}$, so $\theta = 90^\circ$.

$$\tau = N I A B \sin 90^\circ = (50)(2)(0.02)(0.5)(1) = 1\text{ N}\cdot\text{m}$$

</details>

2. How much work is required to rotate a magnetic dipole of moment $M = 2\text{ A}\cdot\text{m}^2$ slowly from its stable equilibrium position ($\theta = 0^\circ$) to its unstable equilibrium position ($\theta = 180^\circ$) in a uniform magnetic field of $B = 0.4\text{ T}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $W = M B (1 - \cos\theta)$ with $\theta = 180^\circ$:

$$W = M B (1 - \cos 180^\circ) = 2 M B = 2(2)(0.4) = 1.6\text{ J}$$

</details>

3. A moving coil galvanometer has $N = 100$ turns, area $A = 2 \times 10^{-4}\text{ m}^2$, magnetic field $B = 0.2\text{ T}$, torsional constant $C = 4 \times 10^{-5}\text{ N}\cdot\text{m/rad}$, and coil resistance $R = 10\ \Omega$. Find its current sensitivity $S_i$ and voltage sensitivity $S_V$.

<details>
<summary>Show Answer & Explanation</summary>

Current sensitivity:

$$S_i = \frac{N B A}{C} = \frac{100 \times 0.2 \times 2 \times 10^{-4}}{4 \times 10^{-5}} = \frac{4 \times 10^{-3}}{4 \times 10^{-5}} = 100\text{ rad/A}$$

Voltage sensitivity:

$$S_V = \frac{S_i}{R} = \frac{100}{10} = 10\text{ rad/V}$$

</details>

