## Introduction

Every time you charge a phone wirelessly, tap a metro card at a turnstile, or use electricity generated at a power plant, you are relying on **electromagnetic induction**. In earlier chapters, you learned that electric currents create magnetic fields. Here, we explore the reverse question that Michael Faraday answered: **can a magnetic field create an electric current?**

To build intuition, imagine holding a butterfly net in a steady breeze. The amount of air passing through the net depends on three things: how strong the wind is, how large the net opening is, and how you tilt the net relative to the wind. Hold the net face-on to the wind, and maximum air flows through; turn it edge-on, and no air passes through at all. In physics, **magnetic flux** measures how much magnetic field passes through a surface in that exact same way. And as Faraday discovered, an electric voltage (emf) is induced only when that magnetic flux **changes** with time.

### Prerequisites

Before diving in, make sure you are comfortable with:

- **Vectors and dot products:** Specifically $\vec{A} \cdot \vec{B} = AB\cos\theta$.
- **Area as a vector:** Representing a flat surface by a vector perpendicular to its plane.
- **Basic calculus:** Simple derivatives ($\frac{d}{dt}$) and integrals ($\int$).
- **Magnetic field of a straight wire:** Using the right-hand thumb rule to find the direction of $\vec{B}$ around a current-carrying wire.

---

## Magnetic Flux

Before we can state Faraday's laws, we need a precise way to count how many magnetic field lines pass through a loop or surface. Magnetic flux, denoted by $\phi_B$ (or simply $\phi$), is defined in the same way as electric flux in electrostatics.

### Flux Through a Plane Surface in a Uniform Field

Consider a flat, plane surface of area $A$ placed in a uniform magnetic field $\vec{B}$. To keep track of the surface's orientation, we define an **area vector** $\vec{A}$ whose magnitude equals the area $A$ and whose direction is **perpendicular (normal) to the plane of the surface**.

![Diagram showing magnetic field lines passing through a tilted flat surface](assets/magnetic-flux-plane-surface.webp)
*Figure: Magnetic flux through a tilted plane surface in a uniform magnetic field, illustrating how the flux depends on the orientation of the surface relative to the field lines.*

If $\theta$ is the angle between the magnetic field vector $\vec{B}$ and the area vector $\vec{A}$, the magnetic flux through the plane surface is:

$$
\phi_B = \vec{B} \cdot \vec{A} = BA\cos\theta
$$

Let us check the two extreme orientations to see why $\cos\theta$ makes physical sense:

- **Field perpendicular to the plane of the coil:** The area vector $\vec{A}$ is parallel to $\vec{B}$, so $\theta = 0^\circ$. Since $\cos 0^\circ = 1$, the flux is maximum: $\phi_B = BA$.
- **Field parallel to the plane of the coil:** The area vector $\vec{A}$ is perpendicular to $\vec{B}$, so $\theta = 90^\circ$. Since $\cos 90^\circ = 0$, no field lines pierce the surface, and $\phi_B = 0$.

### Flux Through Curved Surfaces and Non-Uniform Fields

What if the surface is curved, or the magnetic field varies from point to point? We cannot use a single $\vec{B}$ or a single $\vec{A}$ for the entire surface. Instead, we divide the surface into tiny, nearly flat patches of area $d\vec{A}$, compute the tiny flux $\vec{B} \cdot d\vec{A}$ through each patch, and add them all up using an integral:

![Diagram of a curved surface divided into a small area element with normal and magnetic field vectors](assets/magnetic-flux-tilted-loop.webp)
*Figure: Magnetic flux through a curved surface in a magnetic field, showing an infinitesimal area element and its normal vector relative to the local magnetic field vector.*

$$
\phi = \int \vec{B} \cdot d\vec{A}
$$

### SI Unit of Magnetic Flux

The SI unit of magnetic flux is the **Weber** ($\text{Wb}$). From $\phi_B = BA\cos\theta$, we can see that $1\text{ Wb} = 1\text{ T}\cdot\text{m}^2$.

---

## Faraday's Laws of Electromagnetic Induction

Through a series of experiments, Faraday discovered that a constant magnetic field no matter how strong produces **no** induced emf in a stationary loop. An emf appears only when the magnetic flux through the circuit changes.

**Statement:** The magnitude of the induced emf in a circuit is equal to the time rate of change of magnetic flux through the circuit.

Mathematically, the induced emf $E$ is given by:

$$
E = -\frac{d\phi}{dt}
$$

Notice the minus sign! It is not just a mathematical decoration it carries the physical rule for the **direction** of the induced emf, known as **Lenz's law**. The minus sign tells us that the emf will be induced in such a way that it **opposes the change in magnetic flux**.

---

## Lenz's Law and Conservation of Energy

**Statement:** According to Lenz's law, an emf will be induced in such a way that it opposes the cause which has produced it.

### Example: Bar Magnet Approaching a Conducting Ring

Imagine a bar magnet moving with velocity $v$ toward a stationary conducting ring, with its **north pole ($N$)** facing the ring.

![Diagram of a bar magnet approaching a conducting ring with induced current and opposing magnetic field](assets/lenzs-law-magnet-approaching-ring.webp)
*Figure: Bar magnet with its north pole approaching a conducting ring, showing the external magnetic field lines, the induced current direction, and the opposing induced magnetic field predicted by Lenz's law.*

1. **Identify the field and the change:** Magnetic field lines come out of the north pole, and the magnetic field intensity decreases as we move away from the magnet. As the magnet approaches the ring (say, moving to the left), the magnetic flux directed to the left through the ring **increases**.
2. **Apply Lenz's law to find the induced field:** This increasing leftward flux is the cause of the flux change. To oppose it, the ring must generate an induced magnetic field directed **to the right**.
3. **Find the current direction:** By the right-hand curl rule, to produce a magnetic field pointing to the right (back toward the magnet), the induced current must flow **anticlockwise** as seen by the magnet.

We can also understand this using magnetic poles: if we treat the approach of the north pole as the cause, the face of the coil nearest the magnet must behave like a **north pole** to repel the magnet. A current loop behaves like a north pole when the current flows **anticlockwise** as viewed from that side.

```mermaid
flowchart TD
    A["1. Identify the direction of external magnetic field B"] --> B["2. Determine whether flux phi is increasing or decreasing"]
    B --> C{"Flux increasing?"}
    C -- "Yes" --> D["Induced B opposes external B"]
    C -- "No (decreasing)" --> E["Induced B supports external B"]
    D --> F["3. Use right-hand rule to find induced current direction"]
    E --> F
```

### Why Lenz's Law Is Conservation of Energy

Suppose you give the bar magnet an initial velocity toward the conducting ring and release it. Because the ring's near face becomes a north pole, a repulsive force acts on the magnet opposite to its motion, causing the magnet to **slow down**. (Likewise, if the coil were free to move, it would move away from the magnet to oppose the approach.)

Why must this happen? The induced current flowing through the ring's resistance produces **heat**. By the **conservation of energy**, if thermal energy is produced in the ring, there must be an equal decrease of energy in some other form here, the **kinetic energy** of the moving magnet. If the induced current had instead *attracted* the magnet, the magnet would speed up while simultaneously generating heat in the coil, creating energy out of nothing! Thus, Lenz's law is a direct consequence of the **conservation of energy principle**.

---

## Worked Examples

### Example 1: Coil Parallel to a Constant Magnetic Field

A coil is placed in a constant magnetic field $\vec{B}$ such that the magnetic field is parallel to the plane of the coil. Find the emf induced in the coil.

**Idea / Strategy:** First find the angle $\theta$ between the area vector $\vec{A}$ and the magnetic field $\vec{B}$, compute the flux $\phi$, and then take its time derivative $-\frac{d\phi}{dt}$.

1. Because $\vec{B}$ is parallel to the plane of the coil, and the area vector $\vec{A}$ is perpendicular to the plane of the coil, the angle between $\vec{A}$ and $\vec{B}$ is $\theta = 90^\circ$.
2. Calculate the magnetic flux:

$$
\phi = BA\cos 90^\circ = 0
$$

3. Since $\phi = 0$ at all times, its rate of change is zero:

$$
E = -\frac{d\phi}{dt} = 0
$$

**Answer:** The induced emf in the coil is $0$.

---

### Example 2: Coil Perpendicular to a Constant Magnetic Field

A coil of constant area $A$ is placed in a constant magnetic field $\vec{B}$ directed perpendicular to the plane of the coil (into the page). Find the emf induced in the coil.

**Idea / Strategy:** Check whether either $B$, $A$, or $\theta$ changes with time. An emf is induced only if the flux $\phi$ changes.

1. Since $\vec{B}$ is perpendicular to the plane of the coil, the area vector $\vec{A}$ is parallel to $\vec{B}$ ($\theta = 0^\circ$).
2. The magnetic flux through the coil is:

$$
\phi = BA\cos 0^\circ = BA
$$

3. Both $B$ and $A$ are constant, so $\phi$ remains constant at all times. Therefore:

$$
E = -\frac{d\phi}{dt} = 0
$$

**Answer:** The induced emf in the coil is $0$.

---

### Example 3: Coil in a Decreasing Magnetic Field

A coil of area $A = 2\text{ m}^2$ and resistance $R = 5\ \Omega$ is placed in a magnetic field directed perpendicular to the plane of the coil (out of the page). The magnetic field is decreasing at a rate of $10\text{ T/s}$. Find the magnitude and direction of the induced current.

**Idea / Strategy:** Use Faraday's law $|E| = \left|\frac{d\phi}{dt}\right|$ to find the induced emf, divide by resistance $R$ to get the current, and apply Lenz's law to find the direction.

1. Since the field is perpendicular to the plane of the coil ($\theta = 0^\circ$), the flux is $\phi = BA$.
2. Differentiate with respect to time (with $A$ constant) to find the magnitude of the induced emf:

$$
|E| = \left|\frac{d\phi}{dt}\right| = A\left|\frac{dB}{dt}\right| = 2 \times 10 = 20\text{ V}
$$

3. Find the magnitude of the induced current using Ohm's law:

$$
i = \frac{|E|}{R} = \frac{20}{5} = 4\text{ A}
$$

4. **Direction of current:** The magnetic field points out of the page ($\odot$) and is **decreasing**. By Lenz's law, the induced current will oppose this decrease by producing an induced magnetic field **out of the page**. By the right-hand rule, a current that creates an outward magnetic field flows **anticlockwise**.

**Answer:** The induced current is $4\text{ A}$ in the **anticlockwise** direction.

---

### Example 4: Two Rectangular Loops Moving Near a Current-Carrying Wire

A long straight wire carries a constant current $i$ upwards. Two rectangular conducting loops are placed in the same plane as the wire: loop (i) moves parallel to the wire with velocity $v$, and loop (ii) moves directly away from the wire with velocity $v$. Find the direction of the induced current in each loop.

![Diagram of concentric magnetic field lines around a straight current-carrying wire](assets/wire-magnetic-field-rhr.webp)
*Figure: Magnetic field lines circling a straight current-carrying wire, illustrating the right-hand rule relating current direction I to the magnetic field B.*

**Idea / Strategy:** Determine how the magnetic field of the long wire behaves with distance, then check whether the magnetic flux through each loop changes as it moves.

1. **Direction of the wire's magnetic field:** By the right-hand thumb rule, for an upward current $i$ in the wire, the magnetic field in the region to the right of the wire is directed **into the page** ($\otimes$). The field strength decreases as distance from the wire increases.
2. **Loop (i) (moving parallel to the wire):** As loop (i) moves upward parallel to the wire, every part of the loop stays at the same distance from the wire. Therefore, the magnetic flux through loop (i) does **not** change ($\frac{d\phi}{dt} = 0$). No emf and no current are induced.
3. **Loop (ii) (moving away from the wire):** As loop (ii) moves to the right, away from the wire, it enters a region of **weaker** magnetic field. Thus, the inward magnetic flux ($\otimes$) through loop (ii) **decreases**.
4. **Direction in loop (ii):** By Lenz's law, to oppose the decrease in inward flux, the induced current must produce its own magnetic field **into the page** ($\otimes$). By the right-hand rule, an inward magnetic field is produced by a **clockwise** current.

**Answer:** Loop (i) has **no induced current**; loop (ii) has an induced current in the **clockwise** direction.

---

![Faraday emf experiment](assets/faraday-emf-experiment.webp)
*Figure: Faraday emf experiment.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic flux (uniform field, plane area) | $\phi_B = \vec{B} \cdot \vec{A} = BA\cos\theta$ | $\theta$ is the angle between $\vec{B}$ and area vector $\vec{A}$; SI unit: Weber ($\text{Wb}$) |
| Magnetic flux (general surface/field) | $\phi = \int \vec{B} \cdot d\vec{A}$ | Sum of flux through infinitesimal area elements $d\vec{A}$; SI unit: Weber ($\text{Wb}$) |
| Faraday's law of induction | $E = -\frac{d\phi}{dt}$ | Induced emf equals negative time rate of change of flux; SI unit: Volt ($\text{V}$) |
| Induced current | $i = \frac{|E|}{R}$ | Current in a closed loop of resistance $R$; SI unit: Ampere ($\text{A}$) |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| Using the angle between $\vec{B}$ and the **plane** of the coil as $\theta$ in $BA\cos\theta$ | $\theta$ is the angle between $\vec{B}$ and the **area vector** $\vec{A}$ (normal to the plane), not the plane itself. | If the angle with the plane is $\alpha$, then $\theta = 90^\circ - \alpha$, so $\phi = BA\sin\alpha$. |
| Thinking a large magnetic field $B$ always induces a large emf | A constant magnetic field even a very strong one gives $\frac{d\phi}{dt} = 0$ and zero emf. | Emf depends on the **rate of change** of flux, not the value of $B$ or $\phi$ itself. |
| Thinking Lenz's law opposes the magnetic field $\vec{B}$ | Lenz's law opposes the **change** in flux, not the field itself. | If flux is *decreasing*, the induced field **supports** (points in the same direction as) the external field. |

---

## Quick Check (Try It Yourself)

1. A circular coil of area $0.5\text{ m}^2$ is placed with its plane **parallel** to a uniform magnetic field of $4\text{ T}$. What is the magnetic flux through the coil?

<details>
<summary>Show Answer & Explanation</summary>

The magnetic flux is $0\text{ Wb}$.

Because the magnetic field is parallel to the plane of the coil, the area vector $\vec{A}$ (which is perpendicular to the plane) makes an angle $\theta = 90^\circ$ with $\vec{B}$. Therefore:

$$
\phi_B = BA\cos 90^\circ = 0\text{ Wb}
$$

</details>

2. A conducting loop of area $3\text{ m}^2$ and resistance $6\ \Omega$ lies in a plane perpendicular to a uniform magnetic field pointing **into the page**. If the magnetic field decreases at a steady rate of $4\text{ T/s}$, find the magnitude and direction of the induced current.

<details>
<summary>Show Answer & Explanation</summary>

The induced current is $2\text{ A}$ in the **clockwise** direction.

First, find the magnitude of the induced emf using Faraday's law:

$$
|E| = A\left|\frac{dB}{dt}\right| = 3 \times 4 = 12\text{ V}
$$

Next, divide by the resistance to find the current:

$$
i = \frac{|E|}{R} = \frac{12}{6} = 2\text{ A}
$$

Since the inward magnetic flux ($\otimes$) is decreasing, Lenz's law requires the induced current to produce an **inward** magnetic field to oppose the decrease. By the right-hand rule, an inward magnetic field corresponds to a **clockwise** current.

</details>

3. A bar magnet is pulled **away** from a stationary conducting ring along its axis, with the north pole ($N$) still facing the ring. What is the direction of the induced current as seen from the magnet?

<details>
<summary>Show Answer & Explanation</summary>

The induced current is **clockwise** as seen from the magnet.

As the north pole moves away from the ring, the magnetic flux directed through the ring (away from the magnet) **decreases**. To oppose this decrease, the ring's near face acts like a **south pole** to attract the receding north pole back. A loop face behaves as a south pole when the current flows **clockwise** as viewed from that side.

</details>

