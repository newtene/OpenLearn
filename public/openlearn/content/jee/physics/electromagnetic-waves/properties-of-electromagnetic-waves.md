# Properties, Speed, and Energy of Electromagnetic Waves

## Introduction

Every time you feel warmth from sunlight, tune a radio, or see the colors of the world around you, you are interacting with **electromagnetic waves**. In physics, **light** itself is defined as a form of energy that generally gives the sensation of sight, and Maxwell's electromagnetic wave theory showed that light travels as electromagnetic waves that do not require any material medium to propagate.

To visualize an electromagnetic wave, imagine shaking one end of a taut rope up and down while a friend holds the other end. The disturbance travels forward along the rope, even though your hand only moves up and down perpendicular to the rope's length. An electromagnetic wave works similarly, except instead of a physical rope vibrating, two invisible fields an **electric field** ($\vec{E}$) and a **magnetic field** ($\vec{B}$) oscillate perpendicular to each other and to the direction the wave travels.

Before diving in, it helps to be comfortable with basic vector directions ($X$, $Y$, and $Z$ axes), the idea of wave frequency and amplitude, and the constants for vacuum permittivity ($\varepsilon_0$) and vacuum permeability ($\mu_0$).

---

## How Electromagnetic Waves Are Produced and Structured

### Source of Electromagnetic Waves

A stationary electric charge creates only a static electric field, and a charge moving at a constant velocity creates steady electric and magnetic fields. Neither of these radiates a wave outward into space. Instead, an **accelerated charge** or an **oscillating charge** is the source of electromagnetic waves. When a charge speeds up, slows down, or oscillates back and forth, it continually disturbs the surrounding electric and magnetic fields, sending self-sustaining ripples outward.

![Four-frame sequence of an oscillating electric dipole radiating electric field loops](assets/oscillating-dipole-radiation.webp)
*Figure: Four sequential frames showing oscillating positive (+) and negative (-) charges on a vertical dipole with current arrows generating closed electric field loops that detach and radiate outward as electromagnetic waves.*

### Mutual Oscillations of Electric and Magnetic Fields

In an electromagnetic wave, both the electric field vector ($\vec{E}$) and the magnetic field vector ($\vec{B}$) vary with time and space. Crucially, they share two key properties:

- **Same frequency:** Both $\vec{E}$ and $\vec{B}$ complete the exact same number of oscillations per second.
- **Same phase:** Both $\vec{E}$ and $\vec{B}$ reach their maximum values, pass through zero, and reverse direction at the exact same instants in time and positions in space.

### 3D Propagation Geometry and Transverse Nature

Because the oscillations of $\vec{E}$ and $\vec{B}$ are perpendicular to the direction in which the wave moves, Maxwell concluded that electromagnetic waves are **transverse in nature**.

![Three-dimensional diagram of a transverse electromagnetic wave with perpendicular electric and magnetic field vectors](assets/em-wave-3d-transverse.webp)
*Figure: Three-dimensional diagram of a transverse electromagnetic wave showing the electric field vector (E) and magnetic field vector (B) oscillating in phase perpendicular to each other and to the propagation arrow, with wavelength (lambda) marked across one full cycle.*

Consider a wave propagating along the positive $X$-direction:

| Wave Component | Direction in 3D Space | Relationship to Other Components |
| :--- | :--- | :--- |
| **Electric field vector ($\vec{E}$)** | Vibrates along the **$Y$-direction** | Perpendicular to $\vec{B}$ and to propagation |
| **Magnetic field vector ($\vec{B}$)** | Vibrates along the **$Z$-direction** | Perpendicular to $\vec{E}$ and to propagation |
| **Wave propagation** | Travels along the **$X$-direction** | Perpendicular to both $\vec{E}$ and $\vec{B}$ |

In this 3D arrangement, as the wave advances along the $X$-axis, the $\vec{E}$ arrows point up and down along the $Y$-axis while the $\vec{B}$ arrows point forward and backward along the $Z$-axis, with both oscillating in step.

---

## Speed of Electromagnetic Waves

### Speed in Vacuum

Unlike sound waves, which need air or another material medium to travel, electromagnetic waves can pass through **vacuum**. According to Maxwell's electromagnetic wave theory, they travel through free space (vacuum) with the speed of light:

$$
c = 3 \times 10^8\text{ m s}^{-1}
$$

In free space, this speed is determined by the electric permittivity ($\varepsilon_0$) and magnetic permeability ($\mu_0$) of vacuum:

$$
c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}
$$

### Velocity in a Material Medium

When an electromagnetic wave enters a material medium (such as glass, water, or air), the electric and magnetic properties of the medium slow the wave down. If the medium has relative permeability $\mu_r$ and relative permittivity $\varepsilon_r$, its absolute permeability is $\mu_0 \mu_r$ and its absolute permittivity is $\varepsilon_0 \varepsilon_r$.

Replacing $\mu_0$ and $\varepsilon_0$ with the medium's permeability and permittivity gives the velocity $v$ of the electromagnetic wave in that medium:

$$
v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}}
$$

where:
- $\mu_0$ is the absolute permeability of free space and $\mu_r$ is the relative permeability of the medium.
- $\varepsilon_0$ is the absolute permittivity of free space and $\varepsilon_r$ is the relative permittivity of the medium.

We can connect $v$ directly to the vacuum speed $c$ by factoring out $\frac{1}{\sqrt{\mu_0 \varepsilon_0}}$:

$$
v = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} \cdot \frac{1}{\sqrt{\mu_r \varepsilon_r}} = \frac{c}{\sqrt{\mu_r \varepsilon_r}}
$$

Since $\mu_r \ge 1$ and $\varepsilon_r > 1$ for ordinary transparent media, the wave always travels slower in a medium than in vacuum.

### Frequency Independence in Vacuum vs. Frequency Dependence in a Medium

In **vacuum**, the velocity of electromagnetic waves of different frequencies is the **same** ($c = 3 \times 10^8\text{ m s}^{-1}$). Whether the wave is red light, violet light, or a radio wave, all frequencies travel together at $c$ in empty space.

![White light dispersing into a visible spectrum from red to violet through a triangular prism](assets/prism-light-dispersion.webp)
*Figure: Diagram of white light entering a triangular prism and dispersing into a visible spectrum from red to violet due to frequency-dependent wave speed in a material medium.*

In a **material medium**, however, the velocity of electromagnetic waves is **different** for different frequencies. Specifically, for visible light in a medium:
- The speed is **more for red light** (lower frequency).
- The speed is **less for violet light** (higher frequency).

| Property | In Vacuum | In a Material Medium |
| :--- | :--- | :--- |
| **Speed formula** | $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = 3 \times 10^8\text{ m s}^{-1}$ | $v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}}$ |
| **Dependence on frequency** | Independent of frequency (same for all frequencies) | Depends on frequency (different for different frequencies) |
| **Red vs. violet light** | $v_{\text{red}} = v_{\text{violet}} = c$ | $v_{\text{red}} > v_{\text{violet}}$ |

---

## Amplitude Ratio and Energy Density

### Amplitude Ratio Relation

In free space, the amplitudes of the oscillating electric field ($E_0$) and magnetic field ($B_0$) are not independent they are locked together by the speed of light $c$. The velocity $c$ of an electromagnetic wave in free space is equal to the ratio of the amplitude of the electric field vector ($E_0$) to the amplitude of the magnetic field vector ($B_0$):

$$
c = \frac{E_0}{B_0}
$$

Because $c = 3 \times 10^8\text{ m s}^{-1}$ is a very large number, the numerical magnitude of the electric field $E_0$ (in $\text{V m}^{-1}$) is much larger than the numerical magnitude of the magnetic field $B_0$ (in $\text{T}$).

### Equal Energy Sharing and Average Energy Density

An electromagnetic wave carries energy through both its electric field and its magnetic field. Remarkably, the energy is **shared equally** between the electric field vector and the magnetic field vector.

The total average energy density $U_{\text{av}}$ (average energy per unit volume, in $\text{J m}^{-3}$) can therefore be written purely in terms of $E_0$ or purely in terms of $B_0$:

$$
U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2 = \frac{B_0^2}{2 \mu_0}
$$

We can verify that these two expressions are identical using $E_0 = c B_0$ and $c^2 = \frac{1}{\mu_0 \varepsilon_0}$:

1. Start with the electric field expression:

$$
U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2
$$

2. Substitute $E_0 = c B_0$:

$$
U_{\text{av}} = \frac{1}{2} \varepsilon_0 (c B_0)^2 = \frac{1}{2} \varepsilon_0 c^2 B_0^2
$$

3. Substitute $c^2 = \frac{1}{\mu_0 \varepsilon_0}$:

$$
U_{\text{av}} = \frac{1}{2} \varepsilon_0 \left(\frac{1}{\mu_0 \varepsilon_0}\right) B_0^2 = \frac{B_0^2}{2 \mu_0}
$$

Because the energy is shared equally, each field contributes half of the total average energy density.

---

## Worked Examples

### Example 1: Finding the Magnetic Field Amplitude in Vacuum (Easy)

An electromagnetic wave travelling in vacuum has an electric field amplitude of $E_0 = 60\text{ V m}^{-1}$. Calculate the amplitude of its magnetic field vector $B_0$.

**Idea / Strategy:** Use the free-space amplitude ratio $c = \frac{E_0}{B_0}$ with $c = 3 \times 10^8\text{ m s}^{-1}$.

1. Rearrange $c = \frac{E_0}{B_0}$ to solve for $B_0$:

$$
B_0 = \frac{E_0}{c}
$$

2. Substitute $E_0 = 60\text{ V m}^{-1}$ and $c = 3 \times 10^8\text{ m s}^{-1}$:

$$
B_0 = \frac{60}{3 \times 10^8} = 2 \times 10^{-7}\text{ T}
$$

**Answer:** The magnetic field amplitude is $2 \times 10^{-7}\text{ T}$.

---

### Example 2: Speed of an Electromagnetic Wave in a Medium (Medium)

An electromagnetic wave enters a non-magnetic medium ($\mu_r = 1$) whose relative permittivity is $\varepsilon_r = 4$. Find the velocity of the wave in this medium.

**Idea / Strategy:** Relate the medium velocity $v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}}$ to the vacuum speed $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = 3 \times 10^8\text{ m s}^{-1}$.

1. Write the velocity in the medium:

$$
v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}} = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} \cdot \frac{1}{\sqrt{\mu_r \varepsilon_r}} = \frac{c}{\sqrt{\mu_r \varepsilon_r}}
$$

2. Substitute $\mu_r = 1$, $\varepsilon_r = 4$, and $c = 3 \times 10^8\text{ m s}^{-1}$:

$$
v = \frac{3 \times 10^8}{\sqrt{1 \times 4}} = \frac{3 \times 10^8}{2} = 1.5 \times 10^8\text{ m s}^{-1}
$$

**Answer:** The velocity of the electromagnetic wave in the medium is $1.5 \times 10^8\text{ m s}^{-1}$.

---

### Example 3: Energy Density and Field Amplitudes (JEE Level)

A plane electromagnetic wave propagates along the $+X$-direction in vacuum with an electric field vector vibrating along the $Y$-direction of amplitude $E_0 = 120\text{ V m}^{-1}$. Given $\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}$, find:
- The direction and amplitude $B_0$ of the magnetic field vector.
- The average energy density $U_{\text{av}}$ of the wave.

**Idea / Strategy:** Determine the direction of $\vec{B}$ from the 3D transverse geometry, find $B_0$ using $c = \frac{E_0}{B_0}$, and compute $U_{\text{av}} = \frac{1}{2}\varepsilon_0 E_0^2$.

1. **Direction of $\vec{B}$:** Since the wave propagates along the $X$-direction and $\vec{E}$ vibrates along the $Y$-direction, the magnetic field vector $\vec{B}$ vibrates along the **$Z$-direction** (perpendicular to both $\vec{E}$ and propagation).

2. **Amplitude $B_0$:** Using $c = \frac{E_0}{B_0}$:

$$
B_0 = \frac{E_0}{c} = \frac{120}{3 \times 10^8} = 4 \times 10^{-7}\text{ T}
$$

3. **Average energy density $U_{\text{av}}$:** Using $U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2$:

$$
U_{\text{av}} = \frac{1}{2} \times (8.85 \times 10^{-12}) \times (120)^2
$$

$$
U_{\text{av}} = 4.425 \times 10^{-12} \times 14400 = 6.372 \times 10^{-8}\text{ J m}^{-3}
$$

**Answer:** $\vec{B}$ vibrates along the $Z$-direction with amplitude $4 \times 10^{-7}\text{ T}$, and the average energy density is $6.37 \times 10^{-8}\text{ J m}^{-3}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Speed in vacuum** | $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = 3 \times 10^8\text{ m s}^{-1}$ | Same for all frequencies in vacuum |
| **Velocity in a medium** | $v = \frac{1}{\sqrt{\mu_0 \mu_r \varepsilon_0 \varepsilon_r}}$ | $\mu_r$: relative permeability; $\varepsilon_r$: relative permittivity |
| **Amplitude ratio** | $c = \frac{E_0}{B_0}$ | Ratio of electric to magnetic field amplitude in free space |
| **Average energy density** | $U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2 = \frac{B_0^2}{2 \mu_0}$ | Units: $\text{J m}^{-3}$; energy is shared equally between $\vec{E}$ and $\vec{B}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $\vec{E}$ and $\vec{B}$ have a phase difference:**
   - **Wrong:** Thinking $\vec{E}$ and $\vec{B}$ are $90^\circ$ out of phase because they are perpendicular in space.
   - **Right:** $\vec{E}$ and $\vec{B}$ are perpendicular in *space* (e.g., $Y$-axis and $Z$-axis), but they have the **same frequency and same phase** in time.

2. **Thinking violet light travels faster than red light in a medium:**
   - **Wrong:** Assuming higher frequency means higher speed in glass or water.
   - **Right:** In vacuum, both travel at $c$. In a material medium, velocity is **more for red light** and **less for violet light**.

3. **Confusing total energy density with half the energy density:**
   - **Wrong:** Adding $\frac{1}{2}\varepsilon_0 E_0^2 + \frac{B_0^2}{2\mu_0}$ to get $\varepsilon_0 E_0^2$ as the total average energy density.
   - **Right:** The average energy density is $U_{\text{av}} = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$; each formula already represents the **total** average energy density (since each field carries half of $U_{\text{av}}$).

4. **Thinking any moving charge emits electromagnetic waves:**
   - **Wrong:** Stating that a charge moving with constant velocity radiates EM waves.
   - **Right:** Only an **accelerated** or **oscillating** charge is a source of electromagnetic waves.

---

## Quick Check (Try It Yourself)

1. **Wave Direction and Axes:** In an electromagnetic wave propagating along the $X$-direction, the electric field vector $\vec{E}$ vibrates along the $Y$-direction. Along which direction does the magnetic field vector $\vec{B}$ vibrate, and what is the phase difference between $\vec{E}$ and $\vec{B}$?

<details>
<summary>Show Answer & Explanation</summary>

The magnetic field vector $\vec{B}$ vibrates along the **$Z$-direction**, and the phase difference between $\vec{E}$ and $\vec{B}$ is **$0$ (same phase)**. Both field vectors are mutually perpendicular to each other and to the direction of wave propagation, and they oscillate with the same frequency and same phase.

</details>

2. **Red vs. Violet Light:** Compare the speeds of red light and violet light (a) in vacuum and (b) in a glass medium.

<details>
<summary>Show Answer & Explanation</summary>

In **vacuum**, both red light and violet light travel at the **same speed** $c = 3 \times 10^8\text{ m s}^{-1}$ because speed in vacuum is independent of frequency. In a **glass medium**, their speeds are different: **red light travels faster** and **violet light travels slower**.

</details>

3. **Scaling Energy Density:** If the electric field amplitude $E_0$ of an electromagnetic wave in vacuum is doubled, by what factor does its average energy density $U_{\text{av}}$ change?

<details>
<summary>Show Answer & Explanation</summary>

The average energy density increases by a factor of **$4$**. Since

$$
U_{\text{av}} = \frac{1}{2} \varepsilon_0 E_0^2
$$

doubling $E_0$ to $2E_0$ gives $U_{\text{av}}' = \frac{1}{2} \varepsilon_0 (2E_0)^2 = 4 \left(\frac{1}{2} \varepsilon_0 E_0^2\right) = 4U_{\text{av}}$.

</details>

