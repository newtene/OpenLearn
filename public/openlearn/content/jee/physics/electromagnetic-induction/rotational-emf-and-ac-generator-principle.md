## Introduction

Every time you flip a light switch, the electrical energy powering your home comes from a generator where a coil of wire spins inside a magnetic field. Understanding how rotational motion in a magnetic field produces an electromotive force (EMF) connects the abstract laws of electromagnetism directly to the real-world generation of alternating current (AC).

![Diagram illustrating Faraday's law of induction in three cases: motional EMF, moving magnetic field, and time-varying magnetic field](assets/faradays-law-of-induction.webp)
*Figure: Faraday's law of induction illustrated for a moving conductor in a stationary magnetic field, a stationary loop in a moving magnetic field, and a time-varying magnetic field.*

Think of a rotating conducting rod like the hand of a clock sweeping across a wall painted with magnetic field lines. As the hand turns, points farther from the pivot move faster than points near the pivot, so different parts of the same rod experience different magnetic forces. Similarly, when a closed loop spins in a magnetic field, its orientation keeps changing, causing the magnetic flux through it to rise and fall smoothly like a wave.

Before diving into this lesson, make sure you are comfortable with:
- **Magnetic flux:** $\phi = B A \cos\theta$, where $\theta$ is the angle between the magnetic field $\vec{B}$ and the area vector $\vec{A}$.
- **Faraday's law and Lenz's law:** $e = -\frac{d\phi}{dt}$, where the negative sign shows that the induced EMF opposes the change in magnetic flux.
- **Motional EMF:** A straight conductor of length $l$ moving with velocity $v$ perpendicular to a uniform magnetic field $B$ develops an EMF of magnitude $B v l$.

---

## Induced EMF Due to Rotation of a Conducting Rod

When a straight conducting rod moves translationally in a uniform magnetic field, every point on the rod has the same linear velocity $v$. However, when a rod of length $l$ rotates about one of its ends with a constant angular velocity $\omega$ in a plane perpendicular to a uniform magnetic field $B$, different segments of the rod move at different speeds. A point at distance $r$ from the pivot moves with speed $v = r\omega$. Because the speed varies linearly along the rod, we cannot simply multiply $B l v$ with a single velocity; instead, we divide the rod into tiny elements and add up their contributions.

### Method 1: Integration of Elemental Motional EMFs

Consider a conducting rod of length $l$ rotating with angular velocity $\omega$ about one fixed end in a uniform magnetic field $B$ directed perpendicular to the plane of rotation. Take a small element of length $dr$ at a distance $r$ from the axis of rotation.

The linear speed of this small segment is:

$$
v = r\omega
$$

Since the velocity, magnetic field, and length element are mutually perpendicular, the small EMF $d\varepsilon$ induced across this segment is:

$$
d\varepsilon = v B\,dr = r\omega B\,dr
$$

To find the total EMF induced across the entire rod of length $l$, we integrate $d\varepsilon$ from $r = 0$ (the pivoted end) to $r = l$ (the free end):

$$
\varepsilon = \int_{0}^{l} \omega B r\,dr = \omega B \left[ \frac{r^2}{2} \right]_{0}^{l} = \frac{1}{2} B \omega l^2
$$

### Method 2: Faraday's Law Using Area Swept

We can also derive the same result using Faraday's law by tracking the magnetic flux swept by the rotating rod in a tiny time interval $dt$.

In time $dt$, the rod rotates through an angle $d\theta = \omega\,dt$. The area of the circular sector swept by the rod of length $l$ is:

$$
dA = \frac{1}{2} l^2\,d\theta = \frac{1}{2} l^2 \omega\,dt
$$

The magnetic flux $d\Phi$ cut by the rod in time $dt$ is:

$$
d\Phi = B\,dA = B \left( \frac{1}{2} l^2 \omega\,dt \right)
$$

By Faraday's law, the magnitude of the induced EMF is the rate at which flux is swept:

$$
\varepsilon = \frac{d\Phi}{dt} = \frac{B \left( \frac{1}{2} l^2 \omega\,dt \right)}{dt} = \frac{1}{2} B \omega l^2
$$

Electrically, the rotating rod behaves like a cell of EMF $\frac{1}{2} B \omega l^2$ in series with its internal resistance $r$.

---

## EMF Induced in a Rotating Conducting Disc

A solid conducting disc of radius $r$ rotating about its central axis in a perpendicular uniform magnetic field $B$ can be visualized as a collection of infinitely many radial conducting rods packed side by side from the centre to the rim. Because all these radial paths connect the centre to the outer edge in parallel, the potential difference between the centre and the periphery equals the EMF developed along any single radial strip.

![Diagram of a rotating Faraday conducting disc in a magnetic field with sliding contacts at the axle and rim](assets/faraday-disc.webp)
*Figure: Faraday disc rotating in a perpendicular magnetic field, showing electrical contacts at the central axle and outer rim where the radial EMF is tapped.*

### Derivation for a Rotating Disc

Consider a conducting disc of radius $r$ rotating with constant angular velocity $\omega$ in a uniform magnetic field $B$ perpendicular to the plane of the disc.

Take a thin radial element of length $dx$ at a distance $x$ from the centre of the disc. This element moves with a linear speed:

$$
v = \omega x
$$

The induced EMF $dE$ across the small element $dx$ is:

$$
dE = B (dx) v = B\,dx (\omega x) = B \omega x\,dx
$$

Integrating from the centre ($x = 0$) to the edge of the disc ($x = r$), the total EMF between the centre and the edge is:

$$
E = \int_{0}^{r} B \omega x\,dx = B \omega \left[ \frac{x^2}{2} \right]_{0}^{r} = \frac{1}{2} B \omega r^2
$$

Notice that this expression has the exact same form as a rotating rod of length $r$.

---

## EMF Induced Due to Rotation of a Coil (Principle of AC Generator)

In the rod and disc cases, the magnetic field and area remain constant in orientation, producing a steady (DC) potential difference. What happens if a closed loop or coil rotates in a uniform magnetic field about an axis lying in its own plane? As the coil turns, the angle $\theta$ between the area vector $\vec{A}$ and the magnetic field $\vec{B}$ changes continuously, so the magnetic flux through the coil oscillates. This continuous oscillation of flux is the operating principle of an alternating current (AC) generator.

![Schematic diagram of a simple AC alternator with a rotating magnetic field and stationary wire coil](assets/ac-generator-principle.webp)
*Figure: Simple alternator schematic illustrating how continuous relative rotation between a magnetic field and a conducting coil induces an alternating voltage.*

### Derivation for a Rotating Coil

Consider a coil of area $A$ rotating with a constant angular velocity $\omega$ about an axis in its plane, perpendicular to a uniform magnetic field $B$. Suppose at $t = 0$, the plane of the coil is perpendicular to $\vec{B}$ (so $\theta = 0$).

At any time $t$, the angle between $\vec{B}$ and $\vec{A}$ is $\theta = \omega t$. The magnetic flux through a single turn of the coil at time $t$ is:

$$
\phi = B A \cos\theta = B A \cos(\omega t)
$$

By Faraday's law, the induced EMF $e$ in a single-turn loop is:

$$
e = -\frac{d\phi}{dt} = -\frac{d}{dt}\left(B A \cos(\omega t)\right) = B A \omega \sin(\omega t)
$$

If the coil has $N$ turns, the total induced EMF is multiplied by $N$:

$$
e = N B A \omega \sin(\omega t)
$$

Here, $e_m = N B A \omega$ is the peak value (amplitude) of the induced EMF. Writing $e$ in terms of $e_m$:

$$
e = e_m \sin(\omega t)
$$

If the coil is connected to a closed circuit of total resistance $R$, the induced current $i$ at time $t$ is:

$$
i = \frac{e}{R} = \frac{e_m}{R} \sin(\omega t) = i_m \sin(\omega t)
$$

where $i_m = \frac{e_m}{R} = \frac{N B A \omega}{R}$ is the peak current. Because both $e$ and $i$ vary sinusoidally with time and reverse direction every half cycle, this rotating coil produces alternating current.

### Sinusoidal EMF vs. Time Graph

As $\omega t$ increases from $0$ to $2\pi$ (one complete rotation of time period $T = \frac{2\pi}{\omega}$), the induced EMF $e = N B A \omega \sin(\omega t)$ traces a smooth sine wave with amplitude $e_m = N B A \omega$. The key points of this sinusoidal EMF vs. time graph are summarized below before we look at how to choose the right method for any problem.

![Graph of a sinusoidal alternating voltage waveform against time showing amplitude and period](assets/sinusoidal-emf-waveform.webp)
*Figure: Sinusoidal alternating voltage waveform showing the peak amplitude, peak-to-peak swing, root-mean-square level, and wave period over one cycle.*

| Phase ($\omega t$) | Time ($t$) | Flux ($\phi = B A \cos(\omega t)$) | Induced EMF ($e = N B A \omega \sin(\omega t)$) | Physical Position of Coil |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $+B A$ (maximum) | $0$ | Plane perpendicular to $\vec{B}$ |
| $\frac{\pi}{2}$ | $\frac{T}{4}$ | $0$ | $+N B A \omega$ (positive peak) | Plane parallel to $\vec{B}$ |
| $\pi$ | $\frac{T}{2}$ | $-B A$ (minimum) | $0$ | Plane perpendicular to $\vec{B}$ |
| $\frac{3\pi}{2}$ | $\frac{3T}{4}$ | $0$ | $-N B A \omega$ (negative peak) | Plane parallel to $\vec{B}$ |
| $2\pi$ | $T$ | $+B A$ (maximum) | $0$ | Back to starting orientation |

Notice the phase relationship: when the flux through the coil is maximum ($\phi = \pm BA$), its rate of change is zero, so the induced EMF is zero. Conversely, when the flux passes through zero, it is changing fastest, so the induced EMF reaches its peak amplitude $\pm N B A \omega$.

### Choosing the Right Approach for Rotational EMF

```mermaid
flowchart TD
    A["Conductor or Loop in Magnetic Field"] --> B{"Is it an open rod/disc or a closed coil?"}
    B -- "Rod of length l rotating about one end" --> C["E = (1/2) B omega l^2"]
    B -- "Disc of radius r rotating about centre" --> D["E = (1/2) B omega r^2 between centre & edge"]
    B -- "Closed coil / ring rotating" --> E{"Does flux phi = B.A change with time?"}
    E -- "Axis parallel to constant B" --> F["phi is constant -> EMF = 0"]
    E -- "Axis in plane, perpendicular to B" --> G["phi = B A cos(omega t) -> e = N B A omega sin(omega t)"]
```

---

## Worked Examples

### Example 1: Segmented Rotating Rod

A rod $PQ$ of length $2l$ is rotating about one end $P$ in a uniform magnetic field $B$ which is perpendicular to the plane of rotation of the rod. Point $M$ is the midpoint of the rod. Find the induced EMF between $M$ and $Q$ if the induced EMF between $P$ and $Q$ is $100\text{ V}$.

**Idea / Strategy:** The EMF across a rotating rod depends on the square of the distance from the pivot $P$, not linearly on length. Treat the rod $PQ$ as two segments $PM$ and $MQ$ in series, and find $E_{PM}$ using the same $\frac{1}{2} B \omega (\text{length})^2$ relation from the pivot $P$.

**Step 1:** Relate the EMFs across the segments starting from the pivot $P$.
Since $M$ lies between $P$ and $Q$:

$$
E_{MQ} + E_{PM} = E_{PQ}
$$

**Step 2:** Write the total EMF $E_{PQ}$ for length $2l$.

$$
E_{PQ} = \frac{1}{2} B \omega (2l)^2 = 100\text{ V}
$$

Simplifying $(2l)^2 = 4l^2$:

$$
2 B \omega l^2 = 100 \implies B \omega l^2 = 50\text{ V}
$$

**Step 3:** Find the EMF $E_{PM}$ across the inner half of length $l$.

$$
E_{PM} = \frac{1}{2} B \omega l^2 = \frac{50}{2} = 25\text{ V}
$$

**Step 4:** Subtract $E_{PM}$ from $E_{PQ}$ to get $E_{MQ}$.

$$
E_{MQ} = E_{PQ} - E_{PM} = 100 - 25 = 75\text{ V}
$$

---

### Example 2: Rotating Rod on a Conducting Ring

A rod of length $l$ and resistance $r$ rotates about one end $O$ with angular velocity $\omega$ in a uniform magnetic field $B$ perpendicular to the plane of rotation. Its other end touches a conducting ring of negligible resistance. A resistance $R$ is connected between the centre $O$ and the periphery of the ring. Draw/describe the electrical equivalence and find the current in the resistance $R$.

**Idea / Strategy:** Replace the rotating rod with an ideal battery of EMF $\frac{1}{2} B \omega l^2$ in series with its internal resistance $r$. Because the outer conducting ring has negligible resistance, every point on the periphery is at the same potential, forming a simple single-loop circuit with $R$.

**Step 1:** Determine the equivalent EMF of the rotating rod.
The rod of length $l$ rotating about $O$ acts as a source of EMF:

$$
\varepsilon = \frac{1}{2} B \omega l^2
$$

with an internal resistance $r$ connected in series between the centre $O$ and the contact point $A$ on the ring.

**Step 2:** Identify the equivalent circuit.
Since the conducting ring has negligible resistance, the contact point $A$ on the rim and the point $C$ where resistor $R$ meets the rim are at the exact same electrical potential. Therefore, the equivalent circuit consists of:
- One branch containing the cell $\varepsilon = \frac{1}{2} B \omega l^2$ in series with internal resistance $r$, connected between $O$ and the rim.
- The external resistor $R$ connected between $O$ and the rim, completing a single series loop with total resistance $R + r$.

**Step 3:** Calculate the current $i$ through the resistance $R$.

$$
i = \frac{\varepsilon}{R + r} = \frac{\frac{1}{2} B \omega l^2}{R + r}
$$

---

### Example 3: Ring Rotating About an Axis Parallel to a Constant Magnetic Field

A conducting ring rotates with angular velocity $\omega$ about an axis perpendicular to the plane of the ring passing through the centre of the ring. A constant magnetic field $B$ exists parallel to the axis. Find the EMF induced in the ring.

**Idea / Strategy:** Check whether the magnetic flux $\phi = \vec{B} \cdot \vec{A}$ through the ring changes as it rotates.

**Step 1:** Evaluate the magnetic flux through the ring.
Here, the area vector $\vec{A}$ of the ring is perpendicular to the plane of the ring, which is parallel to the axis of rotation and parallel to the constant magnetic field $\vec{B}$. Thus, the angle $\theta$ between $\vec{B}$ and $\vec{A}$ remains $0^\circ$ at all times:

$$
\phi = \vec{B} \cdot \vec{A} = B A = \text{constant}
$$

**Step 2:** Apply Faraday's law.
Because the flux $\phi$ does not change with time:

$$
e = -\frac{d\phi}{dt} = 0
$$

Every point on this ring is at the same potential by symmetry, so the induced EMF is zero.

---

### Example 4: Ring Rotating About an Axis in Its Plane Perpendicular to $B$

A conducting ring of area $A$ and resistance $R$ rotates with constant angular velocity $\omega$ about an axis in the plane of the ring passing through its centre. A constant magnetic field $B$ exists perpendicular to the plane of the ring at $t = 0$. Find the EMF and current induced in the ring as a function of time (and generalize to $N$ turns).

**Idea / Strategy:** Express the angle $\theta$ between $\vec{B}$ and $\vec{A}$ as $\omega t$, write the instantaneous magnetic flux $\phi(t)$, and differentiate with respect to time using Faraday's law.

**Step 1:** Write the magnetic flux $\phi$ at any time $t$.
At $t = 0$, the field is perpendicular to the plane of the ring, so $\theta = 0$. After time $t$, the ring has rotated by $\theta = \omega t$:

$$
\phi = B A \cos\theta = B A \cos(\omega t)
$$

**Step 2:** Differentiate $\phi$ to find the induced EMF $e$ in the single-turn ring.

$$
e = -\frac{d\phi}{dt} = -\frac{d}{dt}\left(B A \cos(\omega t)\right) = B A \omega \sin(\omega t)
$$

**Step 3:** Generalize to $N$ turns and find the induced current $i$.
If the coil has $N$ turns, the induced EMF is:

$$
e = N B A \omega \sin(\omega t) = e_m \sin(\omega t)
$$

where $e_m = N B A \omega$ is the amplitude of the EMF. Dividing by the resistance $R$ gives the sinusoidal current:

$$
i = \frac{e}{R} = \frac{e_m}{R} \sin(\omega t) = i_m \sin(\omega t)
$$

---

### Example 5: Double-Loop Wire Frame in a Time-Varying Magnetic Field

A wire frame $PQSTXYZ$ consists of two square loops: $PQST$ of side $a$ and $TXYZ$ of side $b$ (with $b > a$), joined at corner $T$ so that the wire forms a single continuous figure-eight circuit. It is placed in a uniform time-varying magnetic field directed into the plane of the frame, given by $B = \beta t$, where $\beta$ is a positive constant. The resistance per unit length of the wire is $\lambda$. Find the current induced in the wire and describe its electrical equivalent circuit.

**Idea / Strategy:** Calculate the induced EMF and resistance for each square loop separately using Faraday's law and Lenz's law, then combine them into an equivalent circuit and apply Kirchhoff's Voltage Law (KVL).

**Step 1:** Find the induced EMF in each square loop.
Since $B = \beta t$ is directed into the page and increasing ($\beta > 0$), the inward magnetic flux is increasing in both loops. By Lenz's law, each loop develops an EMF tending to drive current anticlockwise (to produce an outward opposing field):
- For part $PQST$ (area $a^2$):

$$
\varepsilon_1 = \frac{d}{dt}(B a^2) = \beta a^2 \quad \text{(anticlockwise)}
$$

- For part $TXYZ$ (area $b^2$):

$$
\varepsilon_2 = \frac{d}{dt}(B b^2) = \beta b^2 \quad \text{(anticlockwise)}
$$

**Step 2:** Find the resistance of each square loop.
With resistance per unit length $\lambda$:
- Total length of $PQST$ is $4a$, so its resistance is $R_1 = 4\lambda a$.
- Total length of $TXYZ$ is $4b$, so its resistance is $R_2 = 4\lambda b$.

**Step 3:** Construct the equivalent circuit and apply KVL.
In the figure-eight wire frame, tracing a single continuous path through both loops shows that the two anticlockwise EMFs oppose each other around the combined circuit. Since $b > a$, we have $\beta b^2 > \beta a^2$, so the larger EMF $\beta b^2$ dominates and drives the current $i$ anticlockwise in $TXYZ$ (and clockwise in $PQST$).

Writing KVL along the direction of the current $i$:

$$
\beta b^2 - \beta a^2 - 4\lambda a i - 4\lambda b i = 0
$$

**Step 4:** Solve for the induced current $i$.

$$
i (4\lambda a + 4\lambda b) = \beta(b^2 - a^2)
$$

$$
i = \frac{\beta(b^2 - a^2)}{4\lambda(a + b)} = \frac{\beta(b - a)(b + a)}{4\lambda(a + b)} = \frac{\beta(b - a)}{4\lambda}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Magnetic flux | $\phi = B A \cos\theta$ | Magnetic flux through area $A$ at angle $\theta$ ($\text{Wb}$) |
| Faraday's law | $e = -\frac{d\phi}{dt}$ | Induced EMF equals negative rate of flux change ($\text{V}$) |
| Rotating rod EMF | $E = \frac{1}{2} B \omega l^2$ | EMF across rod of length $l$ rotating about one end ($\text{V}$) |
| Rotating disc EMF | $E = \frac{1}{2} B \omega r^2$ | EMF between centre and rim of disc of radius $r$ ($\text{V}$) |
| Rotating coil flux | $\phi = B A \cos(\omega t)$ | Instantaneous flux for coil rotating at angular speed $\omega$ ($\text{Wb}$) |
| Rotating coil EMF | $e = N B A \omega \sin(\omega t) = e_m \sin(\omega t)$ | Sinusoidal EMF for $N$-turn coil; peak $e_m = N B A \omega$ ($\text{V}$) |
| Induced AC current | $i = \frac{e_m}{R} \sin(\omega t) = i_m \sin(\omega t)$ | Sinusoidal current in resistance $R$; peak $i_m = \frac{e_m}{R}$ ($\text{A}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming EMF along a rotating rod scales linearly with distance from the pivot**
   - *Wrong:* Thinking that the outer half of a rotating rod has the same EMF as the inner half ($50\text{ V}$ each if the total is $100\text{ V}$).
   - *Right:* EMF is proportional to $l^2$ from the pivot ($E \propto l^2$). The inner half gets $25\text{ V}$ and the outer half (moving faster) gets $75\text{ V}$.

2. **Confusing which axis of rotation produces an EMF in a ring**
   - *Wrong:* Assuming any rotating ring in a magnetic field generates an EMF.
   - *Right:* If the ring rotates about an axis parallel to a constant $\vec{B}$ (perpendicular to the ring's plane), the flux $\phi = B A$ never changes, so the induced EMF is $0$. You need a changing angle between $\vec{B}$ and $\vec{A}$, as when the axis lies in the plane of the ring perpendicular to $\vec{B}$.

3. **Adding opposing EMFs in a figure-eight wire frame**
   - *Wrong:* Adding $\beta b^2 + \beta a^2$ when two loops in a time-varying field are joined in a figure-eight configuration.
   - *Right:* Always trace the continuous current path around the loop. Both loops have anticlockwise induced EMFs individually, which oppose each other along the single continuous path, giving a net EMF of $\beta(b^2 - a^2)$.

4. **Using $E = B \omega l^2$ instead of $\frac{1}{2} B \omega l^2$**
   - *Wrong:* Using the tip speed $v = \omega l$ for the entire rod in $E = B v l$.
   - *Right:* The average speed of the rod is $\frac{0 + \omega l}{2} = \frac{1}{2}\omega l$, which gives the factor of $\frac{1}{2}$ in $E = \frac{1}{2} B \omega l^2$.

---

## Quick Check (Try It Yourself)

1. A conducting rod of length $l$ rotates with angular velocity $\omega$ about its midpoint in a uniform magnetic field $B$ perpendicular to the plane of rotation. What is the potential difference between the two ends of the rod?

<details>
<summary>Show Answer & Explanation</summary>

Each half of the rod has length $\frac{l}{2}$ measured from the pivot (the midpoint). The EMF developed between the midpoint and each end is:

$$E_{\text{half}} = \frac{1}{2} B \omega \left(\frac{l}{2}\right)^2 = \frac{1}{8} B \omega l^2$$

By symmetry, both ends are at the same potential relative to the centre (for example, both positive or both negative relative to the centre). Therefore, the potential difference between the two ends is $0$.

</details>

2. A conducting disc of radius $0.2\text{ m}$ rotates at $\omega = 10\text{ rad/s}$ in a uniform magnetic field $B = 0.5\text{ T}$ perpendicular to its plane. Find the EMF induced between the centre and the rim of the disc.

<details>
<summary>Show Answer & Explanation</summary>

Using the rotating disc formula $E = \frac{1}{2} B \omega r^2$:

$$E = \frac{1}{2} (0.5)(10)(0.2)^2 = \frac{1}{2} (5)(0.04) = 0.1\text{ V}$$

</details>

3. A circular coil of $50$ turns and area $0.04\text{ m}^2$ rotates with angular velocity $\omega = 100\text{ rad/s}$ about an axis in its plane perpendicular to a uniform magnetic field $B = 0.2\text{ T}$. If the total resistance of the coil circuit is $20\ \Omega$, find the peak induced EMF $e_m$ and the peak current $i_m$.

<details>
<summary>Show Answer & Explanation</summary>

The peak induced EMF is:

$$e_m = N B A \omega = (50)(0.2)(0.04)(100) = 40\text{ V}$$

The peak induced current is:

$$i_m = \frac{e_m}{R} = \frac{40}{20} = 2\text{ A}$$

</details>

