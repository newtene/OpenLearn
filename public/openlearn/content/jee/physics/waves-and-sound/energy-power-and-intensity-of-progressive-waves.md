## Introduction

When you pluck a guitar string, the vibration does not stay in one spot it travels along the string, pushes the surrounding air, and carries energy all the way to your ears. Similarly, when a loudspeaker vibrates or a pebble drops into a pond, the wave transports mechanical energy from the source to distant receivers without carrying matter along with it. Understanding **energy, power, and intensity** tells us how much energy a wave packs, how fast that energy flows, and why a sound grows quieter as you walk away from its source.

![Diagram of a sinusoidal wave illustrating amplitude and wavelength](assets/wave-characteristics.webp)
*Figure: Key wave parameters amplitude A and wavelength lambda that determine particle speed and energy transport in a progressive wave.*

Think of a bucket brigade passing water down a line of people. Each person stays at their own position, oscillating back and forth to hand the bucket to their neighbor, yet water (energy) steadily moves down the line. In a progressive wave, each tiny element of the medium oscillates about its equilibrium position like a simple harmonic oscillator, passing mechanical energy to the next element at the wave speed $v$.

Before diving in, make sure you are comfortable with the equation of a plane progressive harmonic wave:

$$
y(x, t) = A \sin(\omega t - kx)
$$

Here, $A$ is the displacement amplitude, $\omega = 2\pi f$ is the angular frequency, $k = \frac{2\pi}{\lambda}$ is the propagation constant (wave number), and $v = \frac{\omega}{k} = f\lambda$ is the wave (phase) velocity.

## Energy of a Plane Progressive Wave

### Visualizing the Cylindrical Medium Element

Imagine a plane progressive wave travelling along the positive $x$-axis with wave velocity $v$ through a medium of density $\rho$ (in $\text{kg/m}^3$). Picture a long cylindrical tube of cross-sectional area $s$ aligned with the direction of wave propagation. Inside this cylinder, focus on a thin, shaded slice (element) of thickness $dx$ perpendicular to the $x$-axis.

The volume of this cylindrical element is:

$$
dV = s \, dx
$$

Because the medium has density $\rho$, the mass $m$ of this thin slice is:

$$
m = \rho \, s \, dx
$$

As the wave passes through this element, every particle inside the slice oscillates in simple harmonic motion (SHM) with the same amplitude $A$ and angular frequency $\omega$.

### Step-by-Step Derivation of Total Mechanical Energy ($dE$)

To find the total mechanical energy $dE$ of the element, we first find the velocity of the oscillating particles. Differentiating the wave equation $y = A \sin(\omega t - kx)$ with respect to time $t$ gives the particle velocity $v_{\text{Pa}}$:

$$
v_{\text{Pa}} = \frac{\partial y}{\partial t} = A\omega \cos(\omega t - kx)
$$

The particle velocity reaches its maximum value when $\cos(\omega t - kx) = 1$, which happens as the particle passes through its equilibrium (mean) position:

$$
v_{\max} = A\omega
$$

At the equilibrium position, the potential energy of the oscillating element is zero, so its entire mechanical energy is in the form of kinetic energy. Therefore, the total mechanical energy $dE$ of the element (averaged over a complete time period) equals its maximum kinetic energy:

$$
dE = \frac{1}{2} m v_{\max}^2
$$

Substitute $m = \rho \, s \, dx$ and $v_{\max} = A\omega$:

$$
dE = \frac{1}{2} (\rho \, s \, dx) (A\omega)^2
$$

Now substitute $\omega = 2\pi f$:

$$
dE = \frac{1}{2} (\rho \, s \, dx) (2\pi f A)^2 = \frac{1}{2} (\rho \, s \, dx) (4\pi^2 f^2 A^2)
$$

Simplifying the numerical factor gives the total mechanical energy of the element:

$$
dE = 2\pi^2 f^2 A^2 \rho \, s \, dx
$$

We can also see this from the instantaneous kinetic energy per unit volume, $\frac{1}{2}\rho \left(\frac{dy}{dt}\right)^2 = \frac{1}{2}\rho A^2 \omega^2 \cos^2(\omega t - kx)$. Because the maximum kinetic energy equals the maximum potential energy in SHM, the total energy per unit volume equals the maximum kinetic energy per unit volume.

### Energy Density ($U$)

Knowing the total energy of a slice is useful, but it depends on how thick a slice $dx$ we picked. To describe how tightly energy is packed in the medium regardless of the slice size, we divide $dE$ by the element's volume $dV = s \, dx$. This gives the **energy density** $U$ (energy per unit volume, in $\text{J/m}^3$):

$$
U = \frac{dE}{s \, dx} = 2\pi^2 f^2 A^2 \rho = \frac{1}{2} \rho \omega^2 A^2
$$

Notice that energy density depends on the square of both the frequency $f$ and the amplitude $A$, as well as the density $\rho$ of the medium.

### Energy per Unit Length (and Taut Strings)

When a wave travels along a one-dimensional medium like a stretched string, cross-sectional area $s$ and density $\rho$ combine into a single measurable property: the **linear mass density** $\mu$ (mass per unit length, in $\text{kg/m}$):

$$
\mu = \rho s
$$

Dividing $dE$ by the length $dx$ gives the **energy per unit length** (in $\text{J/m}$):

$$
\frac{dE}{dx} = 2\pi^2 f^2 A^2 \rho s
$$

For a taut string, replacing $\rho s$ with $\mu$ yields:

$$
\frac{dE}{dx} = 2\pi^2 f^2 A^2 \mu = \frac{1}{2} \mu \omega^2 A^2
$$

## Power Transmitted by a Progressive Wave

Energy density tells us how much energy sits in a given region at a snapshot in time, while **power** $P$ tells us the rate at which that energy flows past a cross-section (in $\text{J/s}$ or $\text{W}$).

Suppose the wave advances by a distance $dx$ in time $dt$. Then all the energy $dE$ contained in the cylinder of length $dx$ passes through the cross-sectional area $s$ in time $dt$. Since $\frac{dx}{dt} = v$ (the wave velocity), the average power transmitted is:

$$
P = \frac{dE}{dt} = 2\pi^2 f^2 A^2 \rho s \left(\frac{dx}{dt}\right)
$$

$$
P = 2\pi^2 f^2 A^2 \rho s v = \frac{1}{2} \rho v \omega^2 A^2 s
$$

For a wave on a taut string where $\rho s = \mu$, the average power transmitted is:

$$
P = 2\pi^2 f^2 A^2 \mu v = \frac{1}{2} \mu v \omega^2 A^2
$$

```mermaid
flowchart LR
    A["Particle SHM<br/>v_max = A * omega"] --> B["Element Energy<br/>dE = 2 pi^2 f^2 A^2 rho s dx"]
    B --> C["Energy Density<br/>U = dE / (s dx) = 2 pi^2 f^2 A^2 rho"]
    B --> D["Power Transmitted<br/>P = dE / dt = U * s * v"]
    D --> E["Wave Intensity<br/>I = P / s = U * v"]
```

## Wave Intensity ($I$)

When you stand in front of a speaker, your eardrum has a small, fixed area. What determines how loud the sound feels is not the total power of the speaker, but how much power crosses **each unit area** perpendicular to the wave's direction of travel. This quantity is the **intensity** $I$ of the wave (in $\text{W/m}^2$).

Dividing the transmitted power $P$ by the cross-sectional area $s$:

$$
I = \frac{P}{s} = 2\pi^2 f^2 A^2 \rho v = \frac{1}{2} \rho v \omega^2 A^2
$$

Notice a clean relationship between intensity and energy density:

$$
I = U v
$$

That is, **Intensity = Energy density $\times$ Wave velocity**. Remember that $I$ represents the average energy transmitted per unit normal area per second over one complete time period.

For a given medium and a fixed frequency ($\rho$, $v$, and $f$ constant), intensity is directly proportional to the square of the amplitude:

$$
I \propto A^2
$$

If you double the amplitude of a wave while keeping its frequency and medium unchanged, the intensity increases by a factor of $4$.

For sound waves specifically, the displacement amplitude $A$ is related to the pressure amplitude $p_0$ by $p_0 = \rho v A \omega$, which allows us to write intensity in terms of pressure amplitude as well:

$$
I = \frac{1}{2} \frac{p_0^2}{\rho v}
$$

## Spherical Wave Propagation and the Inverse-Square Law

So far, we considered a plane wave moving through a cylinder of constant cross-sectional area $s$, where the intensity stays constant. Now imagine an **isotropic point source** like a small buzzer or a light bulb radiating waves uniformly in all directions with total power $P$.

![Diagram showing spherical wave flux spreading over four times the area when distance from a point source doubles](assets/inverse-square-law.webp)
*Figure: As distance r from an isotropic point source doubles, the same total power spreads over four times the spherical area, reducing intensity to one-fourth.*

As the wave spreads outward, the same total power $P$ must pass through larger and larger concentric spherical surfaces of radius $r$. Since the surface area of a sphere is $S = 4\pi r^2$, the intensity at a distance $r$ from the source is:

$$
I = \frac{P}{S} = \frac{P}{4\pi r^2}
$$

Because $P$ is constant for a given source, intensity falls off rapidly with distance:

$$
I \propto \frac{1}{r^2}
$$

We already know that for a given medium and frequency, $I \propto A^2$. Combining $I \propto A^2$ with $I \propto \frac{1}{r^2}$ gives $A^2 \propto \frac{1}{r^2}$. Taking the square root shows how the displacement amplitude decreases with distance for spherical waves:

$$
A \propto \frac{1}{r}
$$

In short, if you move twice as far from a point source, the amplitude drops to half, and the intensity drops to one-fourth.

## Worked Examples

### Example 1: Energy per Unit Length and Power on a Taut String

A transverse progressive wave of frequency $f = 50\text{ Hz}$ and amplitude $A = 0.01\text{ m}$ travels along a taut string of linear mass density $\mu = 0.02\text{ kg/m}$ at a speed $v = 20\text{ m/s}$. Taking $\pi^2 \approx 10$, calculate (a) the energy per unit length of the string and (b) the average power transmitted along the string.

**Idea / Strategy:** Because the wave travels on a 1D string, replace $\rho s$ with the linear mass density $\mu$. First compute the energy per unit length $\frac{dE}{dx}$, then multiply by the wave speed $v$ to get the power $P$.

**Step 1: Calculate the energy per unit length.**

$$
\frac{dE}{dx} = 2\pi^2 f^2 A^2 \mu
$$

Substitute $\pi^2 = 10$, $f = 50\text{ Hz}$, $A = 0.01\text{ m}$, and $\mu = 0.02\text{ kg/m}$:

$$
\frac{dE}{dx} = 2 \times 10 \times (50)^2 \times (0.01)^2 \times 0.02
$$

$$
\frac{dE}{dx} = 20 \times 2500 \times 10^{-4} \times 0.02 = 50000 \times 10^{-4} \times 0.02 = 5 \times 0.02 = 0.1\text{ J/m}
$$

**Step 2: Calculate the average power transmitted.**

$$
P = \left(\frac{dE}{dx}\right) v = 0.1\text{ J/m} \times 20\text{ m/s} = 2\text{ W}
$$

**Answer:** The energy per unit length is $0.1\text{ J/m}$ and the average power transmitted is $2\text{ W}$.

### Example 2: Intensity and Amplitude Scaling for a Spherical Wave

An isotropic point source emits sound waves into air. At a distance $r_1 = 2\text{ m}$ from the source, the wave intensity is $I_1 = 0.36\text{ W/m}^2$ and the displacement amplitude is $A_1 = 6 \times 10^{-5}\text{ m}$. Find the intensity $I_2$ and the displacement amplitude $A_2$ at a distance $r_2 = 6\text{ m}$ from the source.

**Idea / Strategy:** For an isotropic point source emitting spherical waves, $I \propto \frac{1}{r^2}$ and $A \propto \frac{1}{r}$. Use ratios so we do not need to know the source power $P$ or air density.

**Step 1: Find the intensity $I_2$ at $r_2 = 6\text{ m}$.**

$$
\frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2 = \left(\frac{2}{6}\right)^2 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}
$$

$$
I_2 = \frac{0.36}{9} = 0.04\text{ W/m}^2
$$

**Step 2: Find the amplitude $A_2$ at $r_2 = 6\text{ m}$.**

$$
\frac{A_2}{A_1} = \frac{r_1}{r_2} = \frac{2}{6} = \frac{1}{3}
$$

$$
A_2 = \frac{6 \times 10^{-5}}{3} = 2 \times 10^{-5}\text{ m}
$$

**Answer:** At $6\text{ m}$, the intensity is $0.04\text{ W/m}^2$ and the displacement amplitude is $2 \times 10^{-5}\text{ m}$.

### Example 3: Phase Velocity, Phase Difference, and Intensity in Air

The equation of a progressive wave is given by:

$$
y = 0.05 \sin 2\pi \left(\frac{64t - x}{3.2}\right)
$$

where the amplitude and wavelength are in metres. (i) Calculate the phase velocity of the wave. (ii) Also calculate $x$, if the phase difference between two points at a distance $0.32\text{ m}$ apart along the line of propagation is $\frac{\pi}{x}$. (iii) If the wave propagates through air (density $\rho = 1.3\text{ kg/m}^3$), find the intensity of the wave (assuming $\pi^2 = 10$).

**Idea / Strategy:** Match the given wave equation to the standard form $y = A \sin \frac{2\pi}{\lambda}(vt - x)$ to read off $A$, $\lambda$, and $v$ directly. Use $\Delta \phi = \frac{2\pi}{\lambda}\Delta x$ for the phase difference, then compute frequency $f = \frac{v}{\lambda}$ and substitute into $I = \frac{1}{2}\rho v \omega^2 A^2$.

**Step 1: Find the phase velocity.**

Compare the given equation $y = 0.05 \sin \frac{2\pi}{3.2}(64t - x)$ with the standard form:

$$
y = A \sin \frac{2\pi}{\lambda}(vt - x)
$$

By direct comparison:
- Amplitude $A = 0.05\text{ m}$
- Wavelength $\lambda = 3.2\text{ m}$
- Phase velocity (wave velocity) $v = 64\text{ m/s}$

**Step 2: Find $x$ from the phase difference.**

Two points separated by a distance $\lambda$ have a phase difference of $2\pi$. For a path difference $\Delta x = 0.32\text{ m}$, the phase difference $\Delta \phi$ is:

$$
\Delta \phi = \frac{2\pi}{\lambda} \Delta x = \frac{2\pi}{3.2} \times 0.32 = \frac{\pi}{5}\text{ radians}
$$

Comparing $\frac{\pi}{5}$ with $\frac{\pi}{x}$ gives:

$$
x = 5
$$

**Step 3: Find the intensity of the wave in air.**

First, calculate the frequency $n$ (or $f$) of the wave:

$$
n = \frac{v}{\lambda} = \frac{64}{3.2} = 20\text{ Hz}
$$

Using the intensity formula $I = \frac{1}{2}\rho v \omega^2 A^2$ with $\omega = 2\pi n$ (so $\omega^2 = 4\pi^2 n^2$):

$$
I = \frac{1}{2} \left(1.3\text{ kg/m}^3\right) \left(64\text{ m/s}\right) \left(4\pi^2 n^2\right) (0.05\text{ m})^2
$$

Substitute $n = 20\text{ Hz}$, $\pi^2 = 10$, and $(0.05)^2 = 0.0025$:

$$
I = \frac{1}{2} \times 1.3 \times 64 \times 4(10) \times 400 \times 0.0025
$$

Notice that $400 \times 0.0025 = 1$, so:

$$
I = \frac{1}{2} \times 1.3 \times 64 \times 40 \times 1 = 1.3 \times 32 \times 40 = 1664\text{ W/m}^2
$$

**Answer:** (i) $v = 64\text{ m/s}$, (ii) $x = 5$, (iii) $I = 1664\text{ W/m}^2$.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Total energy of medium element | $dE = \frac{1}{2} m v_{\max}^2 = 2\pi^2 f^2 A^2 \rho \, s \, dx$ | Average mechanical energy in volume $s \, dx$ ($\text{J}$) |
| Energy density | $U = \frac{dE}{s \, dx} = 2\pi^2 f^2 A^2 \rho = \frac{1}{2}\rho \omega^2 A^2$ | Energy per unit volume ($\text{J/m}^3$) |
| Energy per unit length (string) | $\frac{dE}{dx} = 2\pi^2 f^2 A^2 \mu$ | Energy per metre for linear mass density $\mu = \rho s$ ($\text{J/m}$) |
| Power transmitted (3D medium) | $P = 2\pi^2 f^2 A^2 \rho s v = \frac{1}{2}\rho v \omega^2 A^2 s$ | Rate of energy flow across area $s$ ($\text{J/s}$ or $\text{W}$) |
| Power transmitted (string) | $P = 2\pi^2 f^2 A^2 \mu v = \frac{1}{2}\mu v \omega^2 A^2$ | Rate of energy flow along a taut string ($\text{W}$) |
| Wave intensity | $I = \frac{P}{s} = 2\pi^2 f^2 A^2 \rho v = \frac{1}{2}\rho v \omega^2 A^2 = Uv$ | Power crossing per unit normal area ($\text{W/m}^2$) |
| Intensity–amplitude relation | $I \propto A^2$ | Valid when medium and frequency are constant |
| Spherical wave intensity | $I = \frac{P}{4\pi r^2} \propto \frac{1}{r^2}$ | Isotropic point source at distance $r$ ($\text{W/m}^2$) |
| Spherical wave amplitude | $A \propto \frac{1}{r}$ | Follows from $I \propto A^2$ and $I \propto \frac{1}{r^2}$ |

## Common Mistakes and JEE Traps

1. **Confusing wave velocity ($v$) with maximum particle velocity ($v_{\max}$):**
   - **Wrong:** Substituting the wave speed $v = f\lambda$ into $dE = \frac{1}{2}m v^2$ when calculating the mechanical energy of an oscillating element.
   - **Right:** The element oscillates in SHM with maximum particle speed $v_{\max} = A\omega = 2\pi f A$. The wave speed $v$ only enters when finding how fast that energy moves forward ($P = U s v$ and $I = U v$).

2. **Forgetting that $I \propto \frac{1}{r^2}$ and $A \propto \frac{1}{r}$ apply to spherical waves, not plane waves:**
   - **Wrong:** Assuming intensity always decreases as $\frac{1}{r^2}$ for every wave problem.
   - **Right:** For a plane wave (constant cross-sectional area $s$), intensity remains constant with distance (neglecting absorption). The $\frac{1}{r^2}$ rule for $I$ and $\frac{1}{r}$ rule for $A$ apply to an isotropic point source radiating spherical waves in 3D.

3. **Mixing up $\omega$ and $f$ in the prefactor ($\frac{1}{2}$ vs. $2\pi^2$):**
   - **Wrong:** Writing $I = \frac{1}{2}\rho v f^2 A^2$ or $I = 2\pi^2 \rho v \omega^2 A^2$.
   - **Right:** Always remember $\omega = 2\pi f$, so $\omega^2 = 4\pi^2 f^2$. Thus $\frac{1}{2}\rho v \omega^2 A^2 = \frac{1}{2}\rho v (4\pi^2 f^2) A^2 = 2\pi^2 f^2 A^2 \rho v$.

4. **Using $\rho$ instead of $\mu = \rho s$ for a taut string:**
   - **Wrong:** Plugging volumetric density $\rho$ directly into string power formulas without multiplying by cross-sectional area $s$.
   - **Right:** For a string, $\rho s = \mu$ (linear mass density in $\text{kg/m}$), so $P = 2\pi^2 f^2 A^2 \mu v$.

## Quick Check (Try It Yourself)

1. A plane progressive wave carries energy density $U = 0.04\text{ J/m}^3$ while travelling through a medium at wave speed $v = 340\text{ m/s}$. What is the intensity $I$ of the wave?

<details>
<summary>Show Answer & Explanation</summary>

Intensity equals energy density multiplied by wave velocity:

$$
I = U v = 0.04\text{ J/m}^3 \times 340\text{ m/s} = 13.6\text{ W/m}^2
$$

</details>

2. If the amplitude of a progressive wave is tripled while its frequency and the medium remain unchanged, by what factor does its intensity change?

<details>
<summary>Show Answer & Explanation</summary>

For a given medium and frequency, $I \propto A^2$. When $A$ becomes $3A$, the intensity becomes $(3)^2 = 9$ times its original value.

</details>

3. A small speaker acts as an isotropic point source with a total acoustic power output of $P = 4\pi\text{ W}$. What is the sound intensity at a distance $r = 5\text{ m}$ from the speaker?

<details>
<summary>Show Answer & Explanation</summary>

For an isotropic point source, the power spreads uniformly over a sphere of area $4\pi r^2$:

$$
I = \frac{P}{4\pi r^2} = \frac{4\pi}{4\pi \times 5^2} = \frac{1}{25} = 0.04\text{ W/m}^2
$$

</details>

