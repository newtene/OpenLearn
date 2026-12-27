## Introduction

Why do electric motors spin, loudspeakers vibrate, and power cables twitch when a huge surge of current passes through them? All of these rely on a single fundamental principle: a magnetic field exerts a force on moving electric charges, and a current-carrying wire is simply a highway packed with drifting charges.

Think of a crowded hallway where people are walking steadily in one direction. If a strong side-wind pushes every person sideways, the hallway walls feel that collective push. In a metal wire, free electrons drift under an electric current, and when an external magnetic field pushes on each drifting electron, the electrons transfer that push to the wire's atomic lattice making the entire conductor move.

Before diving into this lesson, make sure you are comfortable with:
- The Lorentz magnetic force on a single moving charge, $\vec{F} = q(\vec{v} \times \vec{B})$, and the right-hand rule for cross products.
- Basic electric current and drift velocity, $i = n e v_d A$.
- The magnetic field produced by a long straight current-carrying wire, $B = \frac{\mu_0 I}{2\pi d}$.

---

## Magnetic Force on a Current-Carrying Wire

To find the force on a macroscopic wire, we start at the microscopic level with the individual free electrons inside a tiny segment of the conductor and add up their forces.

![Diagram showing drifting electrons in a current-carrying wire inside a uniform magnetic field experiencing a Lorentz force.](assets/magnetic-force-wire-electrons.webp)
*Figure: Microscopic origin of the magnetic force on a current-carrying wire: drifting electrons experience a Lorentz force in a uniform magnetic field.*

### Derivation from Electron Drift Velocity

Consider a conducting wire of cross-sectional area $A$ carrying a steady current $i$ in a magnetic field $\vec{B}$. Take a small element of the wire of length $dl$. Inside a metal, free electrons drift with an average drift speed $v_d$ in the direction opposite to the conventional current $i$.

The current $i$ is related to the current density $j$ and the drift speed $v_d$ by:

$$
i = j A = n e v_d A
$$

where $n$ is the number of free electrons per unit volume, and $e$ is the magnitude of the charge of an electron.

Each drifting electron experiences an average magnetic force:

$$
\vec{F}_e = -e(\vec{v}_d \times \vec{B})
$$

How many free electrons are inside our small element of length $dl$? The volume of the element is $A \, dl$, so the number of free electrons in this element is $n A \, dl$. Multiplying the number of electrons by the force on each electron gives the total magnetic force $d\vec{F}$ on the wire element:

$$
d\vec{F} = (n A \, dl)(-e \vec{v}_d \times \vec{B})
$$

Notice that the drift velocity $\vec{v}_d$ points opposite to the conventional current. If we define the vector $d\vec{l}$ to have magnitude $dl$ and point **along the direction of the current**, then $-\vec{v}_d \, dl = v_d \, d\vec{l}$. Substituting this into the expression gives:

$$
d\vec{F} = n A e v_d (d\vec{l} \times \vec{B})
$$

Using $i = n e v_d A$, we arrive at the fundamental formula for the magnetic force on a current element:

$$
d\vec{F} = i (d\vec{l} \times \vec{B})
$$

The vector quantity $i \, d\vec{l}$ is called a **current element**. Its direction is always along the flow of conventional current, and the direction of $d\vec{F}$ is perpendicular to both $d\vec{l}$ and $\vec{B}$, given by the right-hand rule for the cross product $d\vec{l} \times \vec{B}$.

---

## Resultant Force in a Uniform Magnetic Field

What if the wire is curved or bent into an arbitrary shape rather than being straight? We can integrate the elemental force $d\vec{F}$ along the entire wire from its starting point $P$ to its ending point $Q$:

$$
\vec{F}_{res} = \int d\vec{F} = \int i (d\vec{l} \times \vec{B})
$$

Because the steady current $i$ is the same at all points along a single wire, we can pull $i$ outside the integral. Furthermore, if the magnetic field $\vec{B}$ is **uniform** (constant in both magnitude and direction everywhere along the wire), we can also pull $\vec{B}$ outside the integral:

$$
\vec{F}_{res} = i \left( \int_P^Q d\vec{l} \right) \times \vec{B}
$$

The vector sum $\int_P^Q d\vec{l}$ of all tiny displacement steps from $P$ to $Q$ is simply the straight displacement vector $\vec{L}$ connecting the starting endpoint $P$ directly to the ending endpoint $Q$:

$$
\vec{F}_{res} = i (\vec{L} \times \vec{B})
$$

This is a remarkably powerful shortcut: in a **uniform** magnetic field, the net magnetic force on a curved wire of any shape is identical to the force on a straight wire connecting its endpoints $P$ and $Q$.

### Zero Net Force on Any Closed Current Loop

What happens if the wire forms a closed loop of any arbitrary shape (circular, triangular, rectangular, or irregular) inside a uniform magnetic field $\vec{B}$?

For a closed loop, the starting point $P$ and ending point $Q$ are the exact same point. Therefore, the effective displacement vector is zero:

$$
\vec{L} = \oint d\vec{l} = \vec{0}
$$

Substituting $\vec{L} = \vec{0}$ into $\vec{F}_{res} = i(\vec{L} \times \vec{B})$ immediately gives:

$$
\vec{F}_{res} = \vec{0}
$$

Thus, **any closed current loop placed in a uniform magnetic field experiences zero net magnetic force**. (Note that different segments of the loop still experience individual forces, which can produce a net torque even though the net force is zero!)

---

## Point of Application of Magnetic Force for Torque

Suppose we need to calculate the torque exerted by a uniform magnetic field on a straight current-carrying wire of length $l$. Because the magnetic force is distributed uniformly along the entire length of the wire, every small piece $dl$ contributes equally.

Just like uniform gravity acts effectively at the center of mass of a uniform rod, **on a straight current-carrying wire in a uniform magnetic field, the total magnetic force can be assumed to act at its midpoint** (at a distance $l/2$ from either end).

Using this rule, if a straight wire of length $l$ carrying current $I$ is placed perpendicular to a uniform magnetic field $B$, the total force $F = I l B$ acts at the midpoint, making torque calculations about any pivot straightforward.

---

## Force Between Two Parallel Current-Carrying Wires

When two current-carrying wires are placed near each other, each wire sits inside the magnetic field created by the other wire, so they exert magnetic forces on each other.

![Diagram of two parallel wires carrying currents I1 and I2 in the same direction, showing magnetic field B1 and attractive forces.](assets/parallel-wires-attraction.webp)
*Figure: Two parallel wires carrying currents in the same direction attract each other because each sits in the magnetic field created by the other.*

### Derivation of Force per Unit Length

Consider two infinitely long, straight, parallel wires separated by a perpendicular distance $d$, carrying steady currents $I_1$ and $I_2$ in the **same direction**.

1. **Magnetic field due to wire 1 at the location of wire 2:** By Ampere's law (or the Biot-Savart law), wire 1 produces a magnetic field at wire 2 of magnitude:

$$
B_1 = \frac{\mu_0 I_1}{2\pi d}
$$

Using the right-hand thumb rule, if both currents flow upward in the plane of the page, $\vec{B}_1$ at wire 2 points perpendicularly **into the page** ($\otimes$).

2. **Force on a length $l$ of wire 2:** Since wire 2 is perpendicular to $\vec{B}_1$, the magnetic force on a segment of length $l$ of wire 2 is:

$$
F = I_2 l B_1 = I_2 l \left( \frac{\mu_0 I_1}{2\pi d} \right) = \frac{\mu_0 I_1 I_2 l}{2\pi d}
$$

Dividing by $l$, the **magnetic force per unit length** on wire 2 (and by symmetry, on wire 1) is:

$$
\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}
$$

Using $d\vec{F} = I_2 (d\vec{l} \times \vec{B}_1)$, when $I_1$ and $I_2$ flow upward and $\vec{B}_1$ is into the page, the force on wire 2 points **toward wire 1** (leftward). Similarly, wire 1 is pulled toward wire 2.

| Current Directions | Nature of Magnetic Force |
| :--- | :--- |
| Same direction (parallel) | Attractive |
| Opposite direction (antiparallel) | Repulsive |

### Extension to a Finite Wire Near an Infinite Wire

Does this formula still work if one wire is infinitely long and the other wire $PQ$ has a finite length $l$ parallel to it at distance $d$?

Yes, for the **finite wire $PQ$**: every element of $PQ$ is at the same distance $d$ from the infinite wire, so every element experiences the exact same magnetic field $B_1 = \frac{\mu_0 I_1}{2\pi d}$. Therefore, the force per unit length on the finite wire $PQ$ is still:

$$
\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}
$$

and the total force on $PQ$ is $F = \frac{\mu_0 I_1 I_2 l}{2\pi d}$ (attractive if currents are in the same direction, repulsive if opposite). However, note that the force per unit length on the *infinite* wire is **not** uniform along its entire infinite length, because the finite wire $PQ$ only produces a strong field near $PQ$.

### SI Definition of 1 Ampere

The parallel-wire force formula provides the classical SI definition of the unit of electric current, the **ampere (A)**.

![Illustration of two parallel conductors 1 meter apart carrying 1 ampere each and exerting a force of 2 x 10^-7 N/m.](assets/ampere-definition.webp)
*Figure: Classical SI definition of 1 ampere based on the magnetic force per unit length between two parallel conductors 1 m apart.*

Set $I_1 = I_2 = 1\text{ A}$ and $d = 1\text{ m}$ in vacuum, where $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$:

$$
\frac{F}{l} = \frac{(4\pi \times 10^{-7})(1)(1)}{2\pi (1)} = 2 \times 10^{-7}\text{ N/m}
$$

Thus, **1 ampere** is defined as that constant current which, when maintained in two very long parallel wires separated by $1\text{ m}$ distance, causes them to exert on each other a magnetic force of $2 \times 10^{-7}\text{ N}$ on each $1\text{ m}$ length.

---

## Worked Examples

### Example 1: Equilateral Triangle PQR in a Uniform Magnetic Field

A wire is bent in the form of an equilateral triangle $PQR$ of side $20\text{ cm}$ and carries a current of $2.5\text{ A}$. It is placed in a uniform magnetic field $B$ of magnitude $2.0\text{ T}$ directed perpendicularly into the plane of the loop. Find the forces on the three sides of the triangle and verify the net force.

**Idea / Strategy:** Compute the force on each straight side using $\vec{F} = i(\vec{l} \times \vec{B})$, find its direction using the right-hand rule, and add the three force vectors.

**Step 1: Force on side $PQ$.**
Here $i = 2.5\text{ A}$, $l = 20\text{ cm} = 0.20\text{ m}$, $B = 2.0\text{ T}$, and the angle between $\vec{l}$ and $\vec{B}$ is $90^\circ$.

$$
F_1 = i l B \sin 90^\circ = (2.5\text{ A})(0.20\text{ m})(2.0\text{ T}) = 1.0\text{ N}
$$

Assuming the current flows counterclockwise ($P \to Q \to R \to P$) and $\vec{B}$ is into the page ($\otimes$), the vector product $\vec{l} \times \vec{B}$ shows that $\vec{F}_1$ is perpendicular to $PQ$ and directed **towards the inside of the triangle**.

**Step 2: Forces on sides $QR$ and $RP$.**
By the same calculation, both $F_2$ (on $QR$) and $F_3$ (on $RP$) have magnitude:

$$
F_2 = F_3 = 1.0\text{ N}
$$

and each is directed perpendicularly to its respective side, **towards the inside of the triangle**.

**Step 3: Net force on the triangle.**
The three forces $\vec{F}_1$, $\vec{F}_2$, and $\vec{F}_3$ have equal magnitudes ($1.0\text{ N}$) and are oriented at $120^\circ$ to one another, so their vector sum is zero:

$$
\vec{F}_{net} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0}
$$

This confirms our general rule: any closed current loop in a uniform magnetic field experiences zero net magnetic force.

---

### Example 2: Wire Sliding on Horizontal Rails with Friction

Two long metal rails are placed horizontally and parallel to each other at a separation $y$. A uniform magnetic field $B$ exists in the vertically upward direction ($\odot$). A wire of mass $m$ can slide on the rails, and a constant current source drives a current $i$ in the circuit. The coefficient of friction between the rails and the wire is $\mu$.
1. What should be the minimum value of $\mu$ (call it $\mu_0$) that can prevent the wire from sliding on the rails?
2. Describe the motion of the wire if $\mu = \frac{\mu_0}{2}$.

**Idea / Strategy:** Find the horizontal magnetic force on the sliding wire of effective length $y$, and balance it against the maximum static friction $\mu_0 mg$ for part 1, then apply Newton's second law $F_{net} = ma$ for part 2.

**Step 1: Magnetic force on the wire.**
The length of the wire carrying current between the rails is $y$, and it is perpendicular to the vertically upward magnetic field $\vec{B}$. Thus, the magnitude of the magnetic force is:

$$
F = i y B
$$

By the right-hand rule for $i(\vec{l} \times \vec{B})$, this force acts horizontally toward the right.

**Step 2: Minimum coefficient of friction $\mu_0$ to prevent sliding.**
If the wire does not slide, the static friction force from the rails must balance $F$. The maximum possible static friction is $\mu_0 N = \mu_0 m g$. Setting them equal:

$$
\mu_0 m g = i y B
$$

$$
\mu_0 = \frac{i y B}{m g}
$$

**Step 3: Motion when $\mu = \frac{\mu_0}{2}$.**
If $\mu = \frac{\mu_0}{2} = \frac{i y B}{2 m g}$, the magnetic force exceeds the maximum static friction, so the wire slides to the right. The kinetic friction force opposing the motion (to the left) is:

$$
f = \mu m g = \left(\frac{i y B}{2 m g}\right) m g = \frac{i y B}{2}
$$

The net force toward the right is:

$$
F_{net} = i y B - \frac{i y B}{2} = \frac{i y B}{2}
$$

Therefore, the wire accelerates to the right with constant acceleration:

$$
a = \frac{F_{net}}{m} = \frac{i y B}{2 m}
$$

---

### Example 3: Semicircular Wire in a Uniform Magnetic Field

A semicircular wire of radius $R$ with diameter endpoints $P$ and $Q$ and centre $C$ carries a steady current $I$ (from $P$ to $Q$ along the arc). It is placed in a uniform magnetic field $\vec{B}$ directed perpendicularly into the plane of the wire ($\otimes$). Find:
1. The resultant magnetic force on the wire.
2. The torque on the wire about the centre $C$.
3. The torque on the wire about the endpoint $P$.

**Idea / Strategy:** For the net force, replace the curved semicircle with the straight displacement vector from $P$ to $Q$. For torque, examine the line of action of $d\vec{F}$ on a small angular element $dl = R \, d\theta$.

**Step 1: Resultant magnetic force.**
The straight vector $\vec{L}$ connecting endpoint $P$ to endpoint $Q$ has length $2R$. Since $\vec{L}$ is perpendicular to $\vec{B}$:

$$
F_{net} = I (2R) B = 2 I R B
$$

**Step 2: Torque about the centre $C$.**
Take a small element of length $dl = R \, d\theta$ at an angle $\theta$ from $CP$. Because the current is tangential to the circle and $\vec{B}$ is perpendicular to the plane ($\otimes$), the elemental force $d\vec{F} = I(d\vec{l} \times \vec{B})$ points **radially outward** along the radius vector from $C$.

Since the line of action of every elemental force $d\vec{F}$ passes directly through the centre $C$, the lever arm about $C$ is zero for every element. Hence:

$$
\tau_C = 0
$$

**Step 3: Torque about the endpoint $P$.**
The magnitude of the force on the element $dl = R \, d\theta$ is:

$$
dF = I (R \, d\theta) B \sin 90^\circ = I B R \, d\theta
$$

Since $d\vec{F}$ is directed radially outward from $C$, what is the perpendicular distance (lever arm) from point $P$ to the radial line through $C$? In the triangle formed by $P$, $C$, and the element, the distance $PC$ is $R$ and the angle at $C$ is $\theta$, so the perpendicular lever arm from $P$ to the line of action of $d\vec{F}$ is $R \sin\theta$.

Integrating the elemental torque $d\tau_P = dF (R \sin\theta)$ from $\theta = 0$ to $\theta = \pi$:

$$
\tau_P = \int_0^\pi (I B R \, d\theta) (R \sin\theta) = I B R^2 \int_0^\pi \sin\theta \, d\theta
$$

$$
\tau_P = I B R^2 [-\cos\theta]_0^\pi = I B R^2 (1 - (-1)) = 2 I B R^2
$$

---

### Example 4: Rectangular Loop PQRS Near a Long Straight Wire

A square loop $PQRS$ of side $a$ carries a steady current $I_2$ (flowing upward along side $QR$, right along $QP$, downward along $PS$, and left along $SR$). It is placed in the same plane as an infinitely long straight wire carrying a current $I_1$ upward, with the nearest side $QR$ at a distance $a$ from the long wire. Find the resultant magnetic force on the loop $PQRS$ due to the long wire.

**Idea / Strategy:** Analyze the force on each of the four sides separately. The two horizontal sides ($QP$ and $SR$) experience equal and opposite vertical forces that cancel, while the two vertical sides ($QR$ and $PS$) sit in different magnetic field strengths and produce a net horizontal force.

**Step 1: Forces on the horizontal sides $QP$ and $SR$.**
Both $QP$ and $SR$ span the same range of distances (from $x = a$ to $x = 2a$) from the long wire, but carry current $I_2$ in opposite horizontal directions. By symmetry, the upward magnetic force on one equals the downward magnetic force on the other, so their net contribution is zero.

**Step 2: Force on the nearer vertical side $QR$ (at distance $a$).**
Along $QR$, the current $I_2$ flows upward, in the **same direction** as $I_1$ in the long wire. Therefore, $QR$ is **attracted** toward the long wire (in the $-\hat{i}$ direction):

$$
\vec{F}_{QR} = \frac{\mu_0 I_1 I_2}{2\pi a} a (-\hat{i})
$$

**Step 3: Force on the farther vertical side $PS$ (at distance $2a$).**
Along $PS$, the current $I_2$ flows downward, in the **opposite direction** to $I_1$. Therefore, $PS$ is **repelled** away from the long wire (in the $+\hat{i}$ direction):

$$
\vec{F}_{PS} = \frac{\mu_0 I_1 I_2}{2\pi (2a)} a (+\hat{i})
$$

**Step 4: Resultant magnetic force on the loop.**
Adding the two horizontal forces together:

$$
\vec{F}_{res} = \vec{F}_{QR} + \vec{F}_{PS} = \frac{\mu_0 I_1 I_2}{2\pi} (-\hat{i}) + \frac{\mu_0 I_1 I_2}{4\pi} (+\hat{i}) = \frac{\mu_0 I_1 I_2}{4\pi} (-\hat{i})
$$

The net force has magnitude $\frac{\mu_0 I_1 I_2}{4\pi}$ and is directed toward the long straight wire (attractive).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Current and drift speed | $i = j A = n e v_d A$ | $n$: electron density ($\text{m}^{-3}$), $v_d$: drift speed ($\text{m/s}$), $A$: area ($\text{m}^2$) |
| Force on current element | $d\vec{F} = i (d\vec{l} \times \vec{B})$ | $i \, d\vec{l}$: current element ($\text{A}\cdot\text{m}$), $\vec{B}$: magnetic field ($\text{T}$) |
| Resultant force in uniform $\vec{B}$ | $\vec{F}_{res} = i (\vec{L} \times \vec{B})$ | $\vec{L} = \int d\vec{l}$ connects start to end point ($\text{m}$) |
| Net force on closed loop in uniform $\vec{B}$ | $\vec{F}_{res} = \vec{0}$ | Because $\vec{L} = \oint d\vec{l} = \vec{0}$ |
| Force per unit length (parallel wires) | $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}$ | $\text{N/m}$; attractive for same direction, repulsive for opposite |
| SI definition of $1\text{ A}$ | $\frac{F}{l} = 2 \times 10^{-7}\text{ N/m}$ | When $I_1 = I_2 = 1\text{ A}$ and $d = 1\text{ m}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| **Using $\vec{F} = i (\vec{L} \times \vec{B})$ when $\vec{B}$ is non-uniform.** | The endpoint shortcut $\vec{L} = \int d\vec{l}$ works **only** when $\vec{B}$ is uniform. For a non-uniform field (like near a long straight wire), you must integrate $d\vec{F} = i(d\vec{l} \times \vec{B})$ or evaluate each segment separately. |
| **Confusing parallel currents with like electric charges.** | Like electric charges repel, but **parallel currents in the same direction attract** each other, and opposite currents repel. |
| **Assuming zero net force means zero net torque.** | A closed current loop in a uniform magnetic field always has $\vec{F}_{net} = \vec{0}$, but its different sides can still form a couple that produces a non-zero torque. |
| **Forgetting that $d\vec{l}$ points along conventional current, not electron drift.** | Electrons drift opposite to conventional current, and the negative sign of $-e$ cancels the reversal, so $d\vec{l}$ in $d\vec{F} = i(d\vec{l} \times \vec{B})$ points along $i$. |

---

## Quick Check (Try It Yourself)

1. A curved wire carries a current $I$ from point $A(0, 0, 0)$ to point $B(3\text{ m}, 4\text{ m}, 0)$ in a uniform magnetic field $\vec{B} = 2\hat{k}\text{ T}$. What is the magnitude of the resultant magnetic force on the wire?

<details>
<summary>Show Answer & Explanation</summary>

The displacement vector connecting the endpoints is $\vec{L} = 3\hat{i} + 4\hat{j}\text{ m}$, which has length $L = \sqrt{3^2 + 4^2} = 5\text{ m}$. Since $\vec{L}$ lies in the $xy$-plane and $\vec{B} = 2\hat{k}\text{ T}$ is perpendicular to it:

$$F_{res} = I L B \sin 90^\circ = I (5)(2) = 10 I\text{ N}$$

</details>

2. Two infinitely long parallel wires carry currents $3\text{ A}$ and $4\text{ A}$ in **opposite** directions and are separated by $10\text{ cm}$. Find the magnitude and nature (attractive or repulsive) of the force per unit length between them. (Use $\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}$.)

<details>
<summary>Show Answer & Explanation</summary>

Using $\frac{F}{l} = \frac{\mu_0 I_1 I_2}{2\pi d}$ with $I_1 = 3\text{ A}$, $I_2 = 4\text{ A}$, and $d = 0.10\text{ m}$:

$$\frac{F}{l} = \frac{(4\pi \times 10^{-7})(3)(4)}{2\pi (0.10)} = \frac{2 \times 10^{-7} \times 12}{0.10} = 2.4 \times 10^{-5}\text{ N/m}$$

Because the currents flow in opposite directions, the force is **repulsive**.

</details>

3. A semicircular wire of radius $R$ carrying current $I$ is placed in a uniform magnetic field $\vec{B}$ directed **perpendicularly into the plane** of the semicircle. Why is the torque about its centre $C$ equal to zero even though the net magnetic force is $2 I R B$?

<details>
<summary>Show Answer & Explanation</summary>

At every small element $dl = R \, d\theta$ along the semicircle, $d\vec{l}$ is tangential to the circle and $\vec{B}$ is perpendicular to the plane. Therefore, the elemental force $d\vec{F} = I(d\vec{l} \times \vec{B})$ points **radially outward** (directly away from $C$). Because the line of action of every elemental force passes through $C$, its lever arm about $C$ is zero, so $\tau_C = 0$.

</details>

