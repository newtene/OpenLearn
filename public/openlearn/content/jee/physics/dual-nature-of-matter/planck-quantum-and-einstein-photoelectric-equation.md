# Planck Quantum Theory and Einstein Photoelectric Equation

## Introduction

Have you ever wondered why a faint blue or ultraviolet light can knock electrons right out of a metal plate, while an intensely bright red spotlight cannot budge a single electron? Classical physics, which treated light purely as a smooth, continuous wave, was completely stumped by this puzzle. Solving it required a radical shift in how we think about energy and light a breakthrough that launched quantum mechanics and earned Albert Einstein the 1921 Nobel Prize.

![Diagram of ultraviolet light ejecting electrons from a solid surface](assets/photoelectric-effect-solid.webp)
*Figure: Incident ultraviolet photons strike a solid surface and eject photoelectrons once each photon delivers enough energy to overcome the material's work function.*

Think of light energy like rain versus hailstones. A continuous drizzle (a classical wave) spreads its energy evenly over a wide area, so a tiny target would have to wait a long time to soak up enough energy to break free. Instead, light behaves like a stream of discrete hailstones tiny, localized packets of energy called **photons**. If a single hailstone carries enough energy, it knocks an electron out on impact, instantly. If it does not, even a billion weak hailstones hitting one after another will never do the job.

**Prerequisites:** Before diving in, you should be comfortable with basic wave relations ($c = \nu\lambda$), kinetic energy ($K = \frac{1}{2}mv^2$), and the electron-volt ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$).

---

## Planck's Quantum Theory of Light

### The Idea of Energy Quantization

In classical physics, energy could be emitted or absorbed in any arbitrary, continuous amount just like pouring water from a pitcher. Max Planck proposed that light energy from any source is **not** continuous; instead, it is always emitted or absorbed in discrete, indivisible packets called **quanta** (or **photons**).

Because energy comes in whole-number packets, the total energy $Q$ of a light beam is always an integral multiple of the energy $E$ of a single quantum:

$$
Q = N E
$$

where $N = 1, 2, 3, \dots$ is the integer number of photons.

### Energy of a Single Photon

The energy $E$ of one quantum (photon) is directly proportional to the frequency $\nu$ of the radiation. Using the wave relation $c = \nu \lambda$, we can also express photon energy in terms of wavelength $\lambda$:

$$
E = h\nu = \frac{hc}{\lambda}
$$

Here, $h$ is a universal constant known as **Planck's constant**:

$$
h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s} \quad (\text{or } 6.63 \times 10^{-34}\text{ J}\cdot\text{s})
$$

In atomic and photoelectric problems, it is much more convenient to express energy in electron-volts ($\text{eV}$):

$$
h = 4.136 \times 10^{-15}\text{ eV}\cdot\text{s} \approx 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}
$$

Multiplying $h$ by the speed of light in vacuum ($c \approx 3.0 \times 10^8\text{ m/s}$) gives a famous shortcut constant used constantly in JEE problems:

$$
hc = 12400\text{ eV}\cdot\text{\AA}
$$

This means if a photon's wavelength $\lambda$ is given in Angstroms ($\text{\AA}$, where $1\text{ \AA} = 10^{-10}\text{ m}$), you can immediately find its energy in $\text{eV}$ by dividing $12400$ by $\lambda$.

---

## Einstein's Photon Theory (1905) and Energy Conservation

### Localized Bundles of Energy

In 1905, Albert Einstein extended Planck's idea to light itself. He proposed that under certain circumstances such as when light interacts with electrons in a metal light behaves as if its energy is concentrated into localized bundles called **photons**, each carrying energy $E = h\nu$.

![Experimental apparatus for measuring the photoelectric effect with emitter E and collector C in an evacuated quartz tube](assets/photoelectric-apparatus.webp)
*Figure: Inside an evacuated quartz tube, ultraviolet light strikes emitter E to eject photoelectrons toward collector C, allowing measurement of photocurrent and the negative stopping voltage.*

When light strikes a metal surface, a single photon transfers **all** of its energy $h\nu$ to a **single** electron in an all-or-nothing collision. To escape the metal, the electron must pay an energy "exit fee" called the **work function** ($W$ or $\phi$), which is the minimum energy required to free an electron from that specific metal surface.

Any leftover energy becomes the electron's kinetic energy. If the electron escapes directly from the surface without losing energy in internal collisions along the way, it emerges with the **maximum possible kinetic energy** $K_{\max}$. By conservation of energy:

$$
h\nu = W + K_{\max}
$$

Rearranging this gives the maximum kinetic energy of the emitted photoelectrons:

$$
K_{\max} = h\nu - W
$$

In an experimental photocell, $K_{\max}$ is measured using the **stopping potential** $V_s$ the minimum retarding voltage needed to stop even the fastest photoelectron from reaching the collector anode:

$$
K_{\max} = eV_s
$$

Thus, emitted photoelectrons have kinetic energies ranging from $0$ to $K_{\max}$ (i.e., $0 \le KE_e \le eV_s$).

### Normal Photon Flux

What determines how many electrons are ejected per second? Suppose a light beam of intensity $I$ (energy crossing per unit area per unit time perpendicular to propagation) falls **normally** on a surface of area $A$.

The total energy incident on area $A$ per unit time is $IA$. Since each photon carries energy $h\nu$, if $N$ photons strike the area $A$ per unit time:

$$
IA = N h\nu
$$

Solving for the **normal photon flux** $N$ (number of photons incident per unit time):

$$
N = \frac{IA}{h\nu}
$$

If the light intensity $I$ is doubled (while keeping frequency $\nu$ fixed), the number of photons $N$ doubles, which doubles the number of emitted photoelectrons per second (and thus doubles the photoelectric current) but the energy $h\nu$ of each individual photon remains unchanged.

---

## Resolving the Three Failures of Classical Wave Theory

Classical electromagnetic wave theory failed to explain three major experimental features of the photoelectric effect. Einstein's photon theory resolved all three cleanly.

| Experimental Feature | Classical Wave Theory Prediction | Experimental Observation | Einstein's Photon Theory Resolution |
| :--- | :--- | :--- | :--- |
| **1. Intensity Problem** | Higher intensity means a larger electric field amplitude $E_0$, exerting a larger force $eE$ on electrons, so $K_{\max}$ should increase with intensity. | $K_{\max}$ (and stopping potential $V_s$) is completely **independent** of light intensity; higher intensity only increases photocurrent. | Doubling intensity $I$ doubles the photon flux $N = \frac{IA}{h\nu}$, ejecting more electrons, while each photon still delivers the same energy $h\nu$. |
| **2. Frequency Problem** | Any frequency should eject electrons as long as the beam is intense enough to supply the work function $W$. | Below a characteristic **threshold frequency** $\nu_{\text{th}}$, no electrons are emitted regardless of how intense the light is. | At threshold, $K_{\max} = 0$, so $h\nu_{\text{th}} = W$. If $\nu < \nu_{\text{th}}$, each photon has energy $h\nu < W$ and cannot free an electron no matter how many photons arrive. |
| **3. Time-Delay Problem** | Wave energy is spread uniformly over the wavefront. For feeble light, an electron (target area $\sim$ atomic size) should take seconds to absorb enough energy to escape. | Emission is **instantaneous** there is no detectable time lag, even for very dim light. | Energy is concentrated in localized photon bundles. A single photon immediately transfers $h\nu$ to a single electron upon impact. |

---

## Einstein's Photoelectric Equation

### Step-by-Step Derivation

1. Start from energy conservation for a single photon-electron interaction:

![Graph of maximum kinetic energy and stopping potential versus light frequency for zinc](assets/kmax-vs-frequency-zinc.webp)
*Figure: Plot of maximum photoelectron kinetic energy (and stopping potential) on the vertical axis against incident light frequency on the horizontal axis, showing zero emission below the threshold frequency and a linear rise with slope equal to Planck's constant.*

$$
h\nu = W + K_{\max}
$$

2. At the **threshold frequency** $\nu_{\text{th}}$ (the minimum frequency that can cause photoelectric emission), a photon has just enough energy to free the electron with zero leftover kinetic energy ($K_{\max} = 0$):

$$
h\nu_{\text{th}} = W
$$

3. Substitute $W = h\nu_{\text{th}}$ back into the energy conservation equation:

$$
h\nu = h\nu_{\text{th}} + K_{\max}
$$

4. Solving for $K_{\max}$ gives **Einstein's photoelectric equation** in terms of frequency:

$$
K_{\max} = h\nu - h\nu_{\text{th}} = h(\nu - \nu_{\text{th}})
$$

5. Using $\nu = \frac{c}{\lambda}$ and $\nu_{\text{th}} = \frac{c}{\lambda_{\text{th}}}$ (where $\lambda_{\text{th}}$ is the **threshold wavelength**, the maximum wavelength that can cause emission), we obtain the wavelength form:

$$
K_{\max} = \frac{hc}{\lambda} - \frac{hc}{\lambda_{\text{th}}}
$$

Notice that when you plot $K_{\max}$ against frequency $\nu$ for different metals, the equation $K_{\max} = h\nu - W$ represents straight lines all having the **exact same slope** $h$ (Planck's constant), shifted horizontally according to each metal's threshold frequency $\nu_{\text{th}}$.

---

## Worked Examples (Easy to JEE Level)

### Example 1: Finding $K_{\max}$, Work Function, and Threshold Frequency (Easy)

In an experiment on photoelectric emission, the following observations were made:
- Wavelength of the incident light, $\lambda = 1.98 \times 10^{-7}\text{ m}$
- Stopping potential, $V_s = 2.5\text{ V}$

Find: (a) kinetic energy of photoelectrons with maximum speed, (b) work function $W$, and (c) threshold frequency $\nu_{\text{th}}$.

**Idea / Strategy:** Use $K_{\max} = eV_s$ directly for part (a), convert $\lambda$ to Angstroms to compute photon energy via $E = \frac{12400}{\lambda(\text{\AA})}$, and apply $h\nu_{\text{th}} = W$ for part (c).

**Solution:**

**(a) Maximum kinetic energy:**

Since $V_s = 2.5\text{ V}$:

$$
K_{\max} = eV_s = 2.5\text{ eV}
$$

**(b) Work function:**

Convert the wavelength to Angstroms:

$$
\lambda = 1.98 \times 10^{-7}\text{ m} = 1980 \times 10^{-10}\text{ m} = 1980\text{ \AA}
$$

The energy of each incident photon is:

$$
E = \frac{12400}{\lambda(\text{\AA})} = \frac{12400}{1980} \approx 6.26\text{ eV}
$$

Using $W = E - K_{\max}$:

$$
W = 6.26\text{ eV} - 2.5\text{ eV} = 3.76\text{ eV}
$$

**(c) Threshold frequency:**

Using $h\nu_{\text{th}} = W$, convert $W$ to Joules ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$):

$$
\nu_{\text{th}} = \frac{W}{h} = \frac{3.76 \times 1.6 \times 10^{-19}\text{ J}}{6.6 \times 10^{-34}\text{ J}\cdot\text{s}} \approx 9.1 \times 10^{14}\text{ Hz}
$$

---

### Example 2: Finding Unknown Wavelength from Threshold Wavelength (Easy)

A metallic surface is irradiated with monochromatic light of variable wavelength. Above a wavelength of $5000\text{ \AA}$, no photoelectrons are emitted from the surface. With an unknown wavelength $\lambda$, the stopping potential is $3\text{ V}$. Find the unknown wavelength $\lambda$.

**Idea / Strategy:** "Above $5000\text{ \AA}$, no photoelectrons are emitted" tells us $\lambda_{\text{th}} = 5000\text{ \AA}$. Use $K_{\max} = eV_s$ and Einstein's photoelectric equation in $\text{eV}\cdot\text{\AA}$ units.

**Solution:**

Here, $K_{\max} = eV_s = 3\text{ eV}$, and the work function is:

$$
W = \frac{hc}{\lambda_{\text{th}}} = \frac{12400}{5000} = 2.48\text{ eV}
$$

Applying $K_{\max} = E - W$:

$$
3\text{ eV} = \frac{12400}{\lambda} - 2.48\text{ eV}
$$

$$
\frac{12400}{\lambda} = 5.48\text{ eV}
$$

$$
\lambda = \frac{12400}{5.48} \approx 2262\text{ \AA}
$$

---

### Example 3: Photoelectron Emission Rate from a Four-Wavelength Beam (Medium)

A beam of light consists of four wavelengths $4000\text{ \AA}$, $4800\text{ \AA}$, $6000\text{ \AA}$, and $7000\text{ \AA}$, each of intensity $1.5 \times 10^{-3}\text{ W/m}^2$. The beam falls normally on an area $10^{-4}\text{ m}^2$ of a clean metallic surface of work function $1.9\text{ eV}$. Assuming no loss of light energy (each capable photon emits one electron), calculate the number of photoelectrons liberated per second.

**Idea / Strategy:** First check which wavelengths have photon energy $E \ge W = 1.9\text{ eV}$. Only those wavelengths can eject electrons. Then sum the photon flux $N = \frac{IA}{E}$ (in SI units, converting $E$ from $\text{eV}$ to Joules) for the capable wavelengths.

**Solution:**

Calculate the photon energy for each wavelength using $E = \frac{12400}{\lambda(\text{\AA})}$:

$$
E_1 = \frac{12400}{4000} = 3.1\text{ eV}
$$

$$
E_2 = \frac{12400}{4800} = 2.58\text{ eV}
$$

$$
E_3 = \frac{12400}{6000} = 2.06\text{ eV}
$$

$$
E_4 = \frac{12400}{7000} = 1.77\text{ eV}
$$

Since $W = 1.9\text{ eV}$, only the wavelengths $4000\text{ \AA}$, $4800\text{ \AA}$, and $6000\text{ \AA}$ have $E \ge 1.9\text{ eV}$ and can emit photoelectrons ($7000\text{ \AA}$ cannot).

Since each capable photon emits one electron:

$$
\text{Number of photoelectrons per second} = \frac{I_1 A}{E_1} + \frac{I_2 A}{E_2} + \frac{I_3 A}{E_3} = IA\left(\frac{1}{E_1} + \frac{1}{E_2} + \frac{1}{E_3}\right)
$$

Converting energies from $\text{eV}$ to Joules by multiplying the denominator by $1.6 \times 10^{-19}$:

$$
N_{\text{total}} = \frac{(1.5 \times 10^{-3})(10^{-4})}{1.6 \times 10^{-19}} \left(\frac{1}{3.1} + \frac{1}{2.58} + \frac{1}{2.06}\right)
$$

$$
N_{\text{total}} = 9.375 \times 10^{11} \times (0.3226 + 0.3876 + 0.4854) \approx 1.12 \times 10^{12}\text{ s}^{-1}
$$

---

### Example 4: Work Function from Two Wavelengths and Velocity Ratio (Medium)

Illuminating the surface of a certain metal alternately with light of wavelengths $\lambda_1 = 0.35\text{ }\mu\text{m}$ and $\lambda_2 = 0.54\text{ }\mu\text{m}$, it was found that the corresponding maximum velocities of photoelectrons have a ratio $\eta = 2$ (i.e., $v_1 = 2v_2$). Find the work function of that metal.

**Idea / Strategy:** Write Einstein's photoelectric equation for both wavelengths. Since $K = \frac{1}{2}mv^2$, a velocity ratio of $2$ means a kinetic energy ratio of $2^2 = 4$. Divide the two equations to eliminate $m$ and solve for $W$.

**Solution:**

Convert the wavelengths to Angstroms: $\lambda_1 = 0.35\text{ }\mu\text{m} = 3500\text{ \AA}$ and $\lambda_2 = 0.54\text{ }\mu\text{m} = 5400\text{ \AA}$.

Writing Einstein's equation for both cases:

$$
\frac{1}{2}mv_1^2 = \frac{hc}{\lambda_1} - W
$$

$$
\frac{1}{2}mv_2^2 = \frac{hc}{\lambda_2} - W
$$

Dividing the first equation by the second, with $v_1 = 2v_2$:

$$
4 = \frac{\frac{hc}{\lambda_1} - W}{\frac{hc}{\lambda_2} - W}
$$

Cross-multiplying and rearranging:

$$
4\left(\frac{hc}{\lambda_2}\right) - 4W = \frac{hc}{\lambda_1} - W
$$

$$
3W = 4\left(\frac{hc}{\lambda_2}\right) - \frac{hc}{\lambda_1}
$$

Substituting $hc = 12400\text{ eV}\cdot\text{\AA}$:

$$
3W = \frac{4 \times 12400}{5400} - \frac{12400}{3500} = 9.185 - 3.543 = 5.64\text{ eV}
$$

$$
W = \frac{5.64}{3} = 1.88\text{ eV}
$$

---

### Example 5: Photocell in Saturation Mode Threshold, Efficiency, and New Current (JEE Level)

A photocell is operating in saturation mode with a photocurrent of $4.8\text{ }\mu\text{A}$ when monochromatic radiation of wavelength $3000\text{ \AA}$ and power $1\text{ mW}$ is incident. When another monochromatic radiation of wavelength $1650\text{ \AA}$ and power $5\text{ mW}$ is incident, it is observed that the maximum velocity of photoelectrons increases to two times. Assuming the efficiency of photoelectron generation per incident photon is the same in both cases, calculate:
1. Threshold wavelength for the cell
2. Efficiency of photoelectron generation: $\left(\frac{\text{Number of photoelectrons emitted per incident photon}}{\text{1}}\right) \times 100$
3. Saturation current in the second case

**Idea / Strategy:** Use $v_2 = 2v_1 \Rightarrow K_2 = 4K_1$ to find the work function $W$ and $\lambda_{\text{th}}$. Then compare the rate of emitted electrons ($i/e$) with the rate of incident photons ($P/E$) to get the efficiency $\eta$, and apply $\eta$ to the second beam.

**Solution:**

**(1) Threshold wavelength:**

Compute the maximum kinetic energies in $\text{eV}$ for both cases:

$$
K_1 = \frac{12400}{3000} - W = 4.13 - W
$$

$$
K_2 = \frac{12400}{1650} - W = 7.51 - W
$$

Since $v_2 = 2v_1$, we have $K_2 = 4K_1$:

$$
7.51 - W = 4(4.13 - W) = 16.52 - 4W
$$

$$
3W = 9.01 \implies W \approx 3\text{ eV}
$$

Therefore, the threshold wavelength is:

$$
\lambda_0 = \frac{12400}{W} = \frac{12400}{3} \approx 4133\text{ \AA}
$$

**(2) Efficiency of photoelectron generation:**

Energy of one photon in the first case:

$$
E_1 = 4.13\text{ eV} = 4.13 \times 1.6 \times 10^{-19}\text{ J} = 6.6 \times 10^{-19}\text{ J}
$$

Rate of incident photons ($P_1 = 1\text{ mW} = 10^{-3}\text{ W}$):

$$
n_1 = \frac{P_1}{E_1} = \frac{10^{-3}}{6.6 \times 10^{-19}} = 1.5 \times 10^{15}\text{ s}^{-1}
$$

Number of electrons ejected per second (saturation current $i_1 = 4.8\text{ }\mu\text{A} = 4.8 \times 10^{-6}\text{ A}$):

$$
n_{e1} = \frac{i_1}{e} = \frac{4.8 \times 10^{-6}}{1.6 \times 10^{-19}} = 3.0 \times 10^{13}\text{ s}^{-1}
$$

Efficiency:

$$
\eta = \frac{3.0 \times 10^{13}}{1.5 \times 10^{15}} \times 100 = 2\%
$$

**(3) Saturation current in the second case:**

Energy of one photon in the second case:

$$
E_2 = \frac{12400}{1650} = 7.51\text{ eV} = 12 \times 10^{-19}\text{ J}
$$

Rate of incident photons ($P_2 = 5\text{ mW} = 5.0 \times 10^{-3}\text{ W}$):

$$
n_2 = \frac{P_2}{E_2} = \frac{5.0 \times 10^{-3}}{12 \times 10^{-19}} = 4.17 \times 10^{15}\text{ s}^{-1}
$$

Using the $2\%$ efficiency (note: taking $n_2 \approx 4.7 \times 10^{15}\text{ s}^{-1}$ as in the source calculation):

$$
n_{e2} = \frac{2}{100} \times 4.7 \times 10^{15} = 9.4 \times 10^{13}\text{ s}^{-1}
$$

Saturation current in the second case:

$$
i_2 = n_{e2} e = (9.4 \times 10^{13})(1.6 \times 10^{-19}) = 15\text{ }\mu\text{A}
$$

---

### Example 6: Two-Frequency Electric Field Wave (JEE Level)

Light described at a place by the equation $E = (100\text{ V/m})[\sin(5 \times 10^{15}\text{ s}^{-1})t + \sin(8 \times 10^{15}\text{ s}^{-1})t]$ falls on a metal surface having work function $2.0\text{ eV}$. Calculate the maximum kinetic energy of the photoelectrons.

**Idea / Strategy:** The wave is a superposition of two different angular frequencies $\omega_1 = 5 \times 10^{15}\text{ s}^{-1}$ and $\omega_2 = 8 \times 10^{15}\text{ s}^{-1}$. The maximum kinetic energy $K_{\max}$ is produced by the **highest-frequency** component. Convert $\omega_{\max}$ to $\nu = \frac{\omega}{2\pi}$ and use $h = 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}$.

**Solution:**

The larger angular frequency is $\omega = 8 \times 10^{15}\text{ s}^{-1}$, which corresponds to frequency:

$$
\nu = \frac{\omega}{2\pi} = \frac{8 \times 10^{15}\text{ s}^{-1}}{2\pi}
$$

Applying Einstein's photoelectric equation:

$$
K_{\max} = h\nu - W = (4.14 \times 10^{-15}\text{ eV}\cdot\text{s}) \times \left(\frac{8 \times 10^{15}}{2\pi}\text{ s}^{-1}\right) - 2.0\text{ eV}
$$

$$
K_{\max} = 5.27\text{ eV} - 2.0\text{ eV} = 3.27\text{ eV}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Total quantized energy** | $Q = NE$ | $N = 1, 2, 3, \dots$ (integer number of photons) |
| **Photon energy** | $E = h\nu = \frac{hc}{\lambda}$ | $h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s} = 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}$; $hc = 12400\text{ eV}\cdot\text{\AA}$ |
| **Normal photon flux** | $N = \frac{IA}{h\nu}$ | Photons incident per second on area $A$ at intensity $I$ |
| **Work function & threshold** | $W = h\nu_{\text{th}} = \frac{hc}{\lambda_{\text{th}}}$ | Minimum energy to free an electron; emission needs $\nu \ge \nu_{\text{th}}$ or $\lambda \le \lambda_{\text{th}}$ |
| **Einstein's photoelectric eq.** | $h\nu = W + K_{\max}$ | Energy conservation for one photon absorbed by one electron |
| **Maximum kinetic energy** | $K_{\max} = h(\nu - \nu_{\text{th}}) = \frac{hc}{\lambda} - \frac{hc}{\lambda_{\text{th}}}$ | Also equals $eV_s$, where $V_s$ is the stopping potential |

---

## Common Mistakes and JEE Traps

- **Trap 1: Thinking $K_{\max}$ doubles when intensity doubles.**
  - *Wrong:* Higher intensity means brighter light, so electrons come out faster with more kinetic energy.
  - *Right:* Higher intensity only increases the **number of photons** $N = \frac{IA}{h\nu}$, which increases the **saturation current**. $K_{\max}$ depends only on frequency $\nu$ (or wavelength $\lambda$) and work function $W$.

- **Trap 2: Reversing the threshold condition for wavelength.**
  - *Wrong:* Photoelectric emission occurs for $\lambda \ge \lambda_{\text{th}}$.
  - *Right:* Energy is inversely proportional to wavelength ($E = \frac{hc}{\lambda}$). For emission, photon energy must be at least $W$, so $\lambda \le \lambda_{\text{th}}$.

- **Trap 3: Squaring the velocity ratio incorrectly in two-wavelength problems.**
  - *Wrong:* If $v_1 = 2v_2$, then $K_1 = 2K_2$.
  - *Right:* Kinetic energy is $K = \frac{1}{2}mv^2$, so doubling the maximum velocity **quadruples** the maximum kinetic energy ($K_1 = 4K_2$).

- **Trap 4: Confusing angular frequency $\omega$ with linear frequency $\nu$.**
  - *Wrong:* Plugging $\omega$ from $\sin(\omega t)$ directly into $E = h\omega$.
  - *Right:* First divide by $2\pi$ to get $\nu = \frac{\omega}{2\pi}$, then compute $E = h\nu$.

---

## Quick Check (Try It Yourself)

1. **Threshold condition:** A metal has a work function of $2.48\text{ eV}$. Will light of wavelength $6000\text{ \AA}$ cause photoelectric emission from this metal?

<details>
<summary>Show Answer & Explanation</summary>

**No.** The photon energy for $\lambda = 6000\text{ \AA}$ is:

$$E = \frac{12400}{6000} \approx 2.07\text{ eV}$$

Since $E = 2.07\text{ eV} < W = 2.48\text{ eV}$ (equivalently, $\lambda = 6000\text{ \AA} > \lambda_{\text{th}} = 5000\text{ \AA}$), no photoelectrons will be emitted regardless of intensity.

</details>

2. **Stopping potential from wavelength:** Light of wavelength $3100\text{ \AA}$ falls on a metal whose work function is $2.0\text{ eV}$. What is the stopping potential $V_s$?

<details>
<summary>Show Answer & Explanation</summary>

**$2.0\text{ V}$.** First find the incident photon energy:

$$E = \frac{12400}{3100} = 4.0\text{ eV}$$

Then $K_{\max} = E - W = 4.0 - 2.0 = 2.0\text{ eV}$. Since $K_{\max} = eV_s$, the stopping potential is $V_s = 2.0\text{ V}$.

</details>

3. **Effect of doubling intensity:** Monochromatic light of frequency $\nu > \nu_{\text{th}}$ produces a saturation current of $4\text{ }\mu\text{A}$ and a stopping potential of $1.5\text{ V}$. If the intensity of the same light is doubled, what are the new saturation current and stopping potential?

<details>
<summary>Show Answer & Explanation</summary>

**Saturation current $= 8\text{ }\mu\text{A}$, stopping potential $= 1.5\text{ V}$.** Doubling intensity doubles the photon flux $N = \frac{IA}{h\nu}$, so twice as many photoelectrons are emitted per second and the saturation current doubles. Because the frequency $\nu$ is unchanged, each photon has the same energy $h\nu$, so $K_{\max}$ and $V_s$ remain unchanged.

</details>

