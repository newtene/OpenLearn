# Photon Theory of Light

## Introduction

Have you ever wondered why a faint beam of ultraviolet light can knock electrons right off a metal plate almost instantaneously, while a blindingly bright red spotlight cannot knock off even a single electron? Understanding how light delivers energy at the microscopic level is the foundation of modern physics, powering everything from solar cells and digital camera sensors to lasers and medical imaging.

To picture the difference between the classical and modern views of light, imagine watering a garden. If you use a gentle mist from a sprinkler, water spreads smoothly and continuously across the entire lawn every blade of grass slowly gets wet over time. Now imagine throwing a handful of tiny pebbles instead: each pebble delivers its entire punch to one specific spot the instant it hits. Light behaves like that continuous wave in some situations, and like a stream of tiny energy packets called **photons** in others.

Before starting this lesson, you only need basic familiarity with wave quantities (wavelength $\lambda$, frequency $\nu$, and speed $c$), kinetic energy, and linear momentum from classical mechanics.

---

## Wave Character vs. Particle Character of Light

Light has both **wave character** and **particle character**. Depending on the physical situation, one of these two characters dominates:

![Diagram of the double-slit experiment showing waves passing through two slits and forming an interference pattern on a screen](assets/double-slit-interference.webp)
*Figure: Waves passing through two narrow slits overlap to create an interference pattern of bright and dark fringes on the observation screen, demonstrating the wave character of light.*

- **When wave character dominates:** If you pass light through a double slit, it produces an interference pattern of bright and dark fringes. This observation can only be understood in terms of the wave theory of light.
- **When particle character dominates:** When light of sufficiently low wavelength falls on a metal surface, electrons are ejected. This phenomenon is called the **photoelectric effect** and can only be understood in terms of the particle nature of light.

| Phenomenon | Dominant Character of Light | Why Classical Wave Theory Succeeds or Fails |
| :--- | :--- | :--- |
| Double-slit interference | Wave character | Explained by overlapping wavefronts interfering constructively and destructively |
| Photoelectric effect | Particle character | Wave theory fails to explain instantaneous emission, cutoff frequency $\nu_{\text{th}}$, and intensity-independent maximum kinetic energy |

### Why Classical Wave Theory Fails for the Photoelectric Effect

In classical wave theory, light energy is spread uniformly across a continuous wavefront, and intensity is proportional to the square of the electric field amplitude ($I = \frac{1}{2}\varepsilon_0 E_0^2 c$). This leads to three major contradictions with experiment:

![Diagram of the photoelectric effect showing different wavelengths of light striking a metal surface and ejecting electrons only above the threshold frequency](assets/photoelectric-effect.webp)
*Figure: Incident light ejects electrons from a metal surface only when its frequency exceeds the threshold frequency (sufficiently short wavelength), illustrating why classical wave theory fails.*

1. **The Intensity Problem:** Classical theory predicts that a brighter light (larger electric field $E_0$) exerts a larger force $eE$ on electrons, increasing their kinetic energy. Experimentally, maximum kinetic energy is independent of light intensity.
2. **The Frequency Problem:** Classical theory predicts that any frequency of light should eject electrons if the beam is intense enough. Experimentally, each metal has a characteristic cutoff (threshold) frequency $\nu_{\text{th}}$; below $\nu_{\text{th}}$, no electrons are emitted regardless of intensity.
3. **The Time Delay Problem:** Classical theory predicts that if a beam is very dim, an electron confined to an atomic-scale target area must soak up energy from the wavefront over a measurable time lag before escaping. Experimentally, electron emission is instantaneous, with no detectable time delay (early experiments set an upper limit of about $10^{-9}\text{ s}$).

---

## The Six Properties of Photons

The particles of light are called **photons**. They share some properties with ordinary material particles (such as carrying energy and momentum) while differing in others (such as having zero rest mass and always moving at $c$ in vacuum).

### 1. Constant Speed in Vacuum

Before writing any equation, note that unlike a baseball or a car whose measured speed depends on how fast you are moving, a photon's speed in vacuum is an absolute invariant of nature.

A photon always travels at a speed:

$$
c = 299,792,458\text{ m/s} \approx 3.0 \times 10^8\text{ m/s}
$$

in vacuum. This is true for **any frame of reference** used to observe the photon.

### 2. Zero Rest Mass

In Newtonian mechanics, mass is defined as a measure of inertia for objects that can be brought to rest. Because a photon can never be at rest in any frame of reference, its mass is not defined in the sense of Newtonian mechanics. We simply state that the **rest mass of a photon is zero**.

### 3. Definite Energy and Definite Linear Momentum

Each photon has a definite energy $E$ and a definite linear momentum $p$. Suppose a light beam has frequency $\nu$ and wavelength $\lambda$ when it behaves as a wave. The energy of a single photon is directly proportional to its wave frequency $\nu$:

![Electromagnetic spectrum chart showing the relationship between wavelength, frequency, and photon energy across radiation types](assets/electromagnetic-spectrum-photon-energy.webp)
*Figure: The electromagnetic spectrum shows how photon energy increases with frequency and decreases with wavelength across different types of radiation.*

$$
E = h\nu
$$

Since wave speed in vacuum relates frequency and wavelength by $c = \nu\lambda$, substituting $\nu = \frac{c}{\lambda}$ gives the photon energy in terms of wavelength:

$$
E = \frac{hc}{\lambda}
$$

Here, $h$ is a universal constant known as the **Planck constant**:

$$
h = 4.136 \times 10^{-15}\text{ eV}\cdot\text{s} = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}
$$

A handy shortcut for quick calculations in electron-volts and angstroms is $hc \approx 12400\text{ eV}\cdot\text{\AA}$ (or $1240\text{ eV}\cdot\text{nm}$).

The linear momentum $p$ of a photon is related to its energy and wavelength by:

$$
p = \frac{h}{\lambda} = \frac{E}{c}
$$

Thus, all photons of light of a particular wavelength $\lambda$ have the exact same energy $E = \frac{hc}{\lambda}$ and the exact same momentum $p = \frac{h}{\lambda}$.

### 4. Quantization of Light Energy

For a given wavelength $\lambda$, the total energy of light is always an integer multiple of the single-photon energy $\frac{hc}{\lambda}$:

$$
Q = N E = N h\nu = N \frac{hc}{\lambda} \quad (N = 1, 2, 3, \dots)
$$

Because the energy of light can be varied only in discrete steps (quanta) of $\frac{hc}{\lambda}$, the photon theory is also called the **quantum theory of light**.

### 5. Conservation Laws in Photon-Particle Collisions

A photon may collide with a material particle (such as an electron or an atom). In any such collision:

![Diagram of a photon colliding with a stationary target electron and scattering at an angle while transferring energy and momentum](assets/photon-electron-collision.webp)
*Figure: An incoming photon collides with a stationary electron and scatters at an angle, conserving total energy and total linear momentum between the scattered photon and recoiling electron.*

- **Total energy is conserved.**
- **Total linear momentum is conserved.**
- **The number of photons may NOT be conserved:** a photon may be completely absorbed, or a new photon may be emitted.

### 6. Intensity and Photon Flux

What changes when you turn up the dimmer switch on a monochromatic lamp? The color (wavelength $\lambda$) stays the same, so the energy $E = \frac{hc}{\lambda}$ of each individual photon does not change. Instead, you increase the **photon flux** the number of photons crossing a given area in a given time.

Intensity $I$ is defined as the energy crossing per unit area per unit time perpendicular to the direction of propagation:

$$
I = \frac{\text{Energy}}{A \cdot t} = \frac{P}{A}
$$

If $N$ photons, each of energy $h\nu$, strike an area $A$ normally in time $t$, the total energy is $N h\nu$. Let $n = \frac{N}{t}$ be the number of photons incident per unit time (photon rate). Then:

$$
I A = n h\nu \implies n = \frac{I A}{h\nu} = \frac{I A \lambda}{hc}
$$

If you double the intensity of light of a fixed wavelength, you double the number of photons crossing the area per second, while the energy of each individual photon remains unchanged.

---

## Worked Examples

### Example 1: Photon Energy, Momentum, and Flux in a Laser-Like Beam (Easy)

Consider a parallel beam of light of wavelength $600\text{ nm}$ and intensity $100\text{ W/m}^2$.
1. Find the energy and linear momentum of each photon.
2. How many photons cross a $1\text{ cm}^2$ area perpendicular to the beam in one second?

**Idea / Strategy:** Use $E = \frac{hc}{\lambda}$ with $h$ in $\text{eV}\cdot\text{s}$ to get energy directly in $\text{eV}$, then find momentum from $p = \frac{E}{c}$. For part 2, convert the total energy crossing $1\text{ cm}^2$ in $1\text{ s}$ (in joules) and divide by the energy of one photon (also in joules).

**Step 1: Energy of each photon**

Given $\lambda = 600\text{ nm} = 600 \times 10^{-9}\text{ m}$, $h \approx 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}$, and $c = 3 \times 10^8\text{ m/s}$:

$$
E = \frac{hc}{\lambda} = \frac{(4.14 \times 10^{-15}\text{ eV}\cdot\text{s}) \times (3 \times 10^8\text{ m/s})}{600 \times 10^{-9}\text{ m}} = 2.07\text{ eV}
$$

**Step 2: Linear momentum of each photon**

$$
p = \frac{E}{c} = \frac{2.07\text{ eV}}{3 \times 10^8\text{ m/s}} = 0.69 \times 10^{-8}\text{ eV}\cdot\text{s/m}
$$

**Step 3: Total energy crossing $1\text{ cm}^2$ in $1\text{ s}$**

Convert the area to $\text{m}^2$: $A = 1\text{ cm}^2 = 10^{-4}\text{ m}^2$. The energy crossing in $t = 1\text{ s}$ is:

$$
U = I \cdot A \cdot t = (100\text{ W/m}^2) \times (10^{-4}\text{ m}^2) \times (1\text{ s}) = 1.0 \times 10^{-2}\text{ J}
$$

**Step 4: Number of photons per second**

Convert the single-photon energy to joules using $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$:

$$
n = \frac{U}{E} = \frac{1.0 \times 10^{-2}\text{ J}}{2.07 \times 1.6 \times 10^{-19}\text{ J}} = 3.0 \times 10^{16}\text{ photons/s}
$$

---

### Example 2: Classical Wave "Soak-Up Time" vs. Quantum Reality (Medium)

A small potassium foil is placed perpendicular to the direction of incidence of light at a distance $r = 0.5\text{ m}$ from a point light source whose output power $P_0$ is $1.0\text{ W}$. Assuming the wave nature of light, how long would it take for the foil to soak up enough energy ($1.8\text{ eV}$) from the beam to eject an electron? Assume the ejected photoelectron collects its energy from a circular area of the foil whose radius equals the radius of a potassium atom ($1.3 \times 10^{-10}\text{ m}$).

**Idea / Strategy:** Under the classical wave model, a point source spreads power uniformly over a sphere of area $4\pi r^2$. Find the intensity at $r = 0.5\text{ m}$, multiply by the atomic target area to get the energy absorption rate, and divide the required escape energy ($1.8\text{ eV}$) by this rate.

**Step 1: Intensity at distance $r$**

$$
I = \frac{P_0}{4\pi r^2} = \frac{1.0\text{ W}}{4\pi (0.5\text{ m})^2} = 0.32\text{ W/m}^2
$$

**Step 2: Effective atomic target area**

$$
A = \pi r_{\text{atom}}^2 = \pi (1.3 \times 10^{-10}\text{ m})^2 = 5.3 \times 10^{-20}\text{ m}^2
$$

**Step 3: Rate of energy falling on the target**

$$
\text{Power on target} = I \cdot A = (0.32\text{ W/m}^2) \times (5.3 \times 10^{-20}\text{ m}^2) = 1.7 \times 10^{-20}\text{ J/s}
$$

**Step 4: Classical soak-up time**

Convert $1.8\text{ eV}$ to joules and divide by the absorption rate:

$$
t = \left(\frac{1.8\text{ eV}}{1.7 \times 10^{-20}\text{ J/s}}\right) \left(\frac{1.6 \times 10^{-19}\text{ J}}{1\text{ eV}}\right) = 17\text{ s}
$$

**Physical takeaway:** Classical wave theory predicts a macroscopic delay of $17\text{ s}$, which would be easy to measure with a stopwatch. Yet in experiments, no time delay has ever been observed early experiments set an upper limit of about $10^{-9}\text{ s}$. This dramatic discrepancy proves that light energy arrives in concentrated packets (photons) rather than spreading smoothly over the wavefront.

---

### Example 3: Photon Flux and Radiation Force on an Absorbing Surface (JEE Level)

Monochromatic light of wavelength $3000\text{ \AA}$ ($300\text{ nm}$) and intensity $15 \times 10^{-2}\text{ W/m}^2$ is incident normally on a perfectly absorbing flat surface of area $4\text{ cm}^2$. Find:
1. The energy of each photon in $\text{eV}$ and in $\text{J}$.
2. The rate at which photons strike the surface.
3. The force exerted by the light beam on the surface.

**Idea / Strategy:** First compute the single-photon energy $E = \frac{hc}{\lambda}$. Next, find the incident power $P = IA$ and divide by $E$ to get the photon strike rate $n$. Finally, by conservation of linear momentum, each absorbed photon transfers its full momentum $p = \frac{E}{c}$ to the surface, so the force equals $n \cdot p$.

**Step 1: Energy of each photon**

Using $hc = 12400\text{ eV}\cdot\text{\AA}$:

$$
E = \frac{12400\text{ eV}\cdot\text{\AA}}{3000\text{ \AA}} \approx 4.13\text{ eV}
$$

In joules (using $h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$ and $\lambda = 3000 \times 10^{-10}\text{ m} = 3 \times 10^{-7}\text{ m}$):

$$
E = \frac{(6.6 \times 10^{-34}\text{ J}\cdot\text{s})(3 \times 10^8\text{ m/s})}{3 \times 10^{-7}\text{ m}} = 6.6 \times 10^{-19}\text{ J}
$$

**Step 2: Rate at which photons strike the surface**

Convert area $A = 4\text{ cm}^2 = 4 \times 10^{-4}\text{ m}^2$. The total incident power is:

$$
P = I A = (15 \times 10^{-2}\text{ W/m}^2)(4 \times 10^{-4}\text{ m}^2) = 6.0 \times 10^{-5}\text{ W}
$$

The photon strike rate is:

$$
n = \frac{P}{E} = \frac{6.0 \times 10^{-5}\text{ J/s}}{6.6 \times 10^{-19}\text{ J}} \approx 9.1 \times 10^{13}\text{ photons/s}
$$

**Step 3: Force exerted on the perfectly absorbing surface**

When a photon is absorbed at normal incidence, its momentum changes from $p = \frac{E}{c}$ to $0$, so the momentum transferred to the surface per photon is $\Delta p = \frac{E}{c}$. By Newton's second law and momentum conservation, the force is the total momentum transferred per unit time:

$$
F = n \cdot \Delta p = \left(\frac{P}{E}\right) \left(\frac{E}{c}\right) = \frac{P}{c} = \frac{6.0 \times 10^{-5}\text{ W}}{3 \times 10^8\text{ m/s}} = 2.0 \times 10^{-13}\text{ N}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Speed of photon in vacuum | $c = 299,792,458\text{ m/s} \approx 3.0 \times 10^8\text{ m/s}$ | Same in all frames of reference; rest mass is $0$ |
| Planck constant | $h = 4.136 \times 10^{-15}\text{ eV}\cdot\text{s} = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$ | $hc \approx 12400\text{ eV}\cdot\text{\AA}$ |
| Photon energy | $E = h\nu = \frac{hc}{\lambda}$ | Units: $\text{J}$ or $\text{eV}$ ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$) |
| Photon linear momentum | $p = \frac{h}{\lambda} = \frac{E}{c}$ | Units: $\text{kg}\cdot\text{m/s}$ or $\text{eV}\cdot\text{s/m}$ |
| Quantized light energy | $Q = N h\nu = N \frac{hc}{\lambda}$ | $N = 1, 2, 3, \dots$ (integer number of photons) |
| Photon strike rate (normal incidence) | $n = \frac{I A}{h\nu} = \frac{I A \lambda}{hc}$ | Number of photons per second; $I = \frac{P}{A}$ in $\text{W/m}^2$ |
| Force on perfectly absorbing surface | $F = \frac{P}{c} = \frac{IA}{c}$ | Normal incidence; each absorbed photon transfers $\frac{E}{c}$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking higher intensity means higher photon energy**
   - **Wrong:** Doubling the intensity of a red light beam doubles the energy of each photon.
   - **Right:** For a fixed wavelength $\lambda$, each photon's energy $E = \frac{hc}{\lambda}$ is fixed. Doubling the intensity doubles the **number of photons** crossing a unit area per second.

2. **Trap: Mixing $\text{eV}$ and $\text{J}$ when computing photon flux**
   - **Wrong:** Dividing power in watts ($\text{J/s}$) directly by photon energy in $\text{eV}$.
   - **Right:** Always convert photon energy to joules ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$) before dividing into power in watts, or use $h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$.

3. **Trap: Assuming photon number is conserved in collisions**
   - **Wrong:** Treating photons like billiard balls whose total count before and after a collision must stay equal.
   - **Right:** Total energy and total linear momentum are always conserved, but photons can be absorbed or newly emitted, so **photon number is not conserved**.

4. **Trap: Applying classical $\frac{1}{2}mv^2$ or variable speed to photons**
   - **Wrong:** Writing $E = \frac{1}{2}mc^2$ or $p = mc$ using Newtonian mass, or changing $c$ when switching to a moving observer's frame.
   - **Right:** A photon has zero rest mass and always moves at $c \approx 3.0 \times 10^8\text{ m/s}$ in vacuum in **every** frame of reference. Its energy and momentum are $E = \frac{hc}{\lambda}$ and $p = \frac{E}{c}$.

---

## Quick Check (Try It Yourself)

1. **Color vs. Brightness:** A $100\text{ W}$ blue lamp ($\lambda = 450\text{ nm}$) and a $100\text{ W}$ red lamp ($\lambda = 650\text{ nm}$) emit light at the same total power. Which lamp emits more photons per second, and why?

<details>
<summary>Show Answer & Explanation</summary>

The **red lamp** emits more photons per second.

Since $E = \frac{hc}{\lambda}$, a longer wavelength ($\lambda = 650\text{ nm}$) means each red photon carries **less energy** than a blue photon ($\lambda = 450\text{ nm}$). Because both lamps deliver the same total energy per second ($100\text{ J/s}$), the red lamp must emit more photons each second ($n = \frac{P}{E}$) to match the power output.

</details>

2. **Momentum of a High-Energy Photon:** What is the linear momentum of a $12.0\text{ MeV}$ photon in units of $\text{MeV}/c$ and in $\text{kg}\cdot\text{m/s}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $p = \frac{E}{c}$:

$$
p = \frac{12.0\text{ MeV}}{c} = 12.0\text{ MeV}/c
$$

Converting $12.0\text{ MeV} = 12.0 \times 10^6 \times 1.6 \times 10^{-19}\text{ J} = 1.92 \times 10^{-12}\text{ J}$:

$$
p = \frac{1.92 \times 10^{-12}\text{ J}}{3.0 \times 10^8\text{ m/s}} = 6.4 \times 10^{-21}\text{ kg}\cdot\text{m/s}
$$

</details>

3. **Observer Frames:** Suppose a spaceship moves toward a distant star at $0.5c$. What speed does an astronaut inside the spaceship measure in vacuum for the starlight photons reaching the ship?

<details>
<summary>Show Answer & Explanation</summary>

The astronaut measures **$c = 299,792,458\text{ m/s} \approx 3.0 \times 10^8\text{ m/s}$**.

A fundamental property of photons is that they always travel at speed $c$ in vacuum in **any frame of reference**, regardless of the motion of the observer or the source.

</details>

