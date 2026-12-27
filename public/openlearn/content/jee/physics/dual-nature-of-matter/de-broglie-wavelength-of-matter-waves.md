# De Broglie Wavelength of Matter Waves

## Introduction

We already know that light something we traditionally think of as a wave can behave like a stream of particles called **photons** in phenomena such as the photoelectric effect. In 1924, Louis de Broglie asked a bold symmetry question: if waves like light can exhibit particle-like behavior, could particles of matter like electrons, protons, or even gas molecules exhibit **wave-like behavior**?

![Schematic diagram of the Davisson-Germer electron diffraction experiment](assets/davisson-germer-experiment.webp)
*Figure: Schematic of the Davisson-Germer experimental setup showing an electron beam from an electron gun scattering off a nickel crystal into a movable detector to observe wave diffraction.*

Think of a speedboat slicing across a calm lake: wherever the boat moves, it leaves behind a characteristic pattern of ripples. In the quantum world, every moving particle is accompanied by a guiding wave called a **matter wave**, whose wavelength depends on the particle's momentum. For everyday objects like a thrown cricket ball, this wavelength is unimaginably tiny, so we never notice it. For subatomic particles like electrons, however, the wavelength is comparable to the spacing between atoms in a crystal, making wave effects directly observable.

**Prerequisites:** Basic familiarity with photon energy ($E = h\nu = \frac{hc}{\lambda}$), linear momentum ($p = mv$), kinetic energy ($K = \frac{1}{2}mv^2$), and electrostatic potential energy ($K = qV$).

---

## From Photons to Matter Waves: De Broglie's Hypothesis

Before writing down the formula for matter waves, let us see how de Broglie bridged the gap between light (photons) and material particles.

### Equivalent Mass and Momentum of a Photon

A photon of frequency $\nu$ and wavelength $\lambda$ carries energy:

$$
E = h\nu = \frac{hc}{\lambda}
$$

where $h \approx 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$ is Planck's constant and $c \approx 3.0 \times 10^8\text{ m/s}$ is the speed of light in vacuum. Although a photon has zero rest mass, we can use Einstein's energy-mass relation $E = mc^2$ to define its **equivalent mass** $m$:

$$
m = \frac{E}{c^2} = \frac{h\nu}{c^2} = \frac{h}{\lambda c}
$$

Rearranging this expression for the wavelength $\lambda$ gives:

$$
\lambda = \frac{h}{mc} = \frac{h}{p}
$$

where $p = mc = \frac{E}{c}$ is the linear momentum of the photon.

### De Broglie Wavelength for Material Particles

By analogy with photons, de Broglie proposed that any material particle of mass $m$ moving with speed $v$ behaves like a wave called a **matter wave** with a **de Broglie wavelength** $\lambda$ inversely proportional to its momentum $p = mv$:

![Diagram illustrating the propagation of a de Broglie matter wave](assets/propagation-de-broglie-wave.webp)
*Figure: Illustration of a propagating de Broglie matter wave showing the oscillatory wave profile and localized wave packet associated with a moving particle.*

$$
\lambda = \frac{h}{mv} = \frac{h}{p}
$$

Because momentum $p$ is related to kinetic energy $K$ by $K = \frac{p^2}{2m}$, we can write $p = \sqrt{2Km}$. Furthermore, if a particle of charge $q$ starts from rest and is accelerated through a potential difference $V$, it gains kinetic energy $K = qV$. Combining all four forms gives the master equation for the de Broglie wavelength:

$$
\lambda = \frac{h}{mv} = \frac{h}{p} = \frac{h}{\sqrt{2Km}} = \frac{h}{\sqrt{2qVm}}
$$

| Form | Formula | Best Used When You Know |
| :--- | :--- | :--- |
| Velocity form | $\lambda = \frac{h}{mv}$ | Particle mass $m$ and speed $v$ |
| Momentum form | $\lambda = \frac{h}{p}$ | Linear momentum $p$ directly |
| Kinetic energy form | $\lambda = \frac{h}{\sqrt{2Km}}$ | Kinetic energy $K$ and mass $m$ |
| Accelerating potential form | $\lambda = \frac{h}{\sqrt{2qVm}}$ | Charge $q$, mass $m$, and potential $V$ |

---

## De Broglie Wavelength of an Accelerated Electron

In atomic physics and electron microscopy, we frequently accelerate electrons through a known voltage $V$. Rather than plugging in $h$, $m_e$, and $e$ every single time, we can derive a fast shortcut formula.

### Step-by-Step Derivation

When an electron of charge $q = e$ and mass $m$ is accelerated from rest through a potential difference of $V$ volts, it acquires a kinetic energy $K = eV$. Substituting $q = e$ into the potential-difference form gives:

![Diagram of a simple electron gun accelerating electrons between two plates](assets/electron-gun-acceleration.webp)
*Figure: Schematic of an electron gun in which electrons are accelerated from rest across an electrostatic potential difference between two plates to gain kinetic energy.*

$$
\lambda = \frac{h}{\sqrt{2eVm}}
$$

Substituting the standard constants ($h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$, $e = 1.6 \times 10^{-19}\text{ C}$, and $m = 9.1 \times 10^{-31}\text{ kg}$) and converting meters to Angstroms ($1\text{ Å} = 10^{-10}\text{ m}$), we obtain the simplified formula:

$$
\lambda\text{ (in Å)} = \sqrt{\frac{150}{V\text{ (in volts)}}}
$$

This shortcut is valid specifically for **electrons** (not protons, alpha particles, or other ions) and immediately tells us that accelerating an electron through around $150\text{ V}$ gives it a wavelength of $1\text{ Å}$ the same scale as atomic spacing in crystals.

---

## De Broglie Wavelength of a Gas Molecule

Just as electrons gain kinetic energy from an electric field, gas molecules in a container gain kinetic energy from thermal motion. Higher temperature means faster molecules, greater momentum, and therefore a shorter de Broglie wavelength.

### Thermal Kinetic Energy and Wavelength

For a gas molecule at absolute temperature $T$ (in Kelvin), the average translational kinetic energy is:

$$
K = \frac{3}{2}kT
$$

where $k$ is the Boltzmann constant. Substituting $K = \frac{3}{2}kT$ into the general kinetic-energy formula $\lambda = \frac{h}{\sqrt{2Km}}$:

$$
\lambda_{\text{gas}} = \frac{h}{\sqrt{2m\left(\frac{3}{2}kT\right)}} = \frac{h}{\sqrt{3mkT}}
$$

Notice the key proportionality for comparing two different gases at different temperatures:

$$
\lambda_{\text{gas}} \propto \frac{1}{\sqrt{mT}}
$$

---

## Worked Examples

### Example 1: Electron Accelerated Through a Potential Difference (Easy)

An electron is accelerated from rest by a potential difference of $50\text{ V}$. Find the de Broglie wavelength associated with it.

**Idea / Strategy:** Because the particle is an electron accelerated through a known voltage $V$, we can directly apply the shortcut formula $\lambda\text{ (in Å)} = \sqrt{\frac{150}{V}}$.

**Step 1:** Substitute $V = 50\text{ V}$ into the electron shortcut formula:

$$
\lambda = \sqrt{\frac{150}{50}} = \sqrt{3}\text{ Å}
$$

**Step 2:** Evaluate the square root:

$$
\lambda \approx 1.73\text{ Å}
$$

---

### Example 2: Macroscopic Object vs. Microscopic Particle (Medium)

Find the de Broglie wavelength of a $0.01\text{ kg}$ pellet moving with a velocity of $10\text{ m/s}$.

**Idea / Strategy:** This is a macroscopic object, not an electron, so we must use the fundamental momentum formula $\lambda = \frac{h}{mv}$ in SI units.

**Step 1:** Identify the given quantities in SI units:
- Mass, $m = 0.01\text{ kg}$
- Velocity, $v = 10\text{ m/s}$
- Planck's constant, $h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$

**Step 2:** Compute the de Broglie wavelength in meters:

$$
\lambda = \frac{h}{mv} = \frac{6.63 \times 10^{-34}\text{ J}\cdot\text{s}}{0.01\text{ kg} \times 10\text{ m/s}} = 6.63 \times 10^{-33}\text{ m}
$$

**Step 3:** Convert to Angstroms ($1\text{ m} = 10^{10}\text{ Å}$):

$$
\lambda = 6.63 \times 10^{-33} \times 10^{10}\text{ Å} = 6.63 \times 10^{-23}\text{ Å}
$$

Because this wavelength is $23$ orders of magnitude smaller than an atom, wave effects are completely undetectable for the pellet.

---

### Example 3: Ratio of De Broglie Wavelengths of Gas Molecules (JEE Level)

Find the ratio of the de Broglie wavelengths of molecules of hydrogen ($\text{H}_2$) at $27^\circ\text{C}$ and helium ($\text{He}$) at $127^\circ\text{C}$.

**Idea / Strategy:** Use the gas molecule de Broglie wavelength $\lambda_{\text{gas}} = \frac{h}{\sqrt{3mkT}}$, convert Celsius temperatures to Kelvin, and take the ratio so that constants $h$ and $k$ cancel out.

**Step 1:** Convert both temperatures to absolute temperature (Kelvin):

$$
T_{\text{H}_2} = 27 + 273 = 300\text{ K}
$$

$$
T_{\text{He}} = 127 + 273 = 400\text{ K}
$$

**Step 2:** Identify the molecular masses (in atomic mass units or molar mass ratio):
- Molecular mass of $\text{H}_2$: $m_{\text{H}_2} = 2$
- Molecular mass of $\text{He}$: $m_{\text{He}} = 4$

**Step 3:** Form the ratio using $\lambda = \frac{h}{\sqrt{3mkT}}$:

$$
\frac{\lambda_{\text{H}_2}}{\lambda_{\text{He}}} = \sqrt{\frac{m_{\text{He}} T_{\text{He}}}{m_{\text{H}_2} T_{\text{H}_2}}}
$$

**Step 4:** Substitute the values:

$$
\frac{\lambda_{\text{H}_2}}{\lambda_{\text{He}}} = \sqrt{\frac{4}{2} \times \frac{400}{300}} = \sqrt{2 \times \frac{4}{3}} = \sqrt{\frac{8}{3}}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Photon equivalent mass | $m = \frac{E}{c^2} = \frac{h\nu}{c^2} = \frac{h}{\lambda c}$ | Effective mass of a photon in motion (rest mass is $0$) |
| Photon wavelength | $\lambda = \frac{h}{mc} = \frac{h}{p}$ | Links photon momentum $p$ and wavelength $\lambda$ |
| De Broglie wavelength | $\lambda = \frac{h}{mv} = \frac{h}{p} = \frac{h}{\sqrt{2Km}} = \frac{h}{\sqrt{2qVm}}$ | General matter-wave wavelength in meters (SI) |
| Electron wavelength | $\lambda\text{ (in Å)} = \sqrt{\frac{150}{V}}$ | Valid ONLY for an electron accelerated through $V$ volts |
| Gas molecule wavelength | $\lambda_{\text{gas}} = \frac{h}{\sqrt{3mkT}}$ | $K = \frac{3}{2}kT$; $T$ must be in Kelvin ($\text{K}$) |

---

## Common Mistakes and JEE Traps

1. **Using Celsius instead of Kelvin for gas molecules:**
   - **Wrong:** Substituting $T = 27^\circ\text{C}$ and $T = 127^\circ\text{C}$ directly into $\lambda_{\text{gas}} = \frac{h}{\sqrt{3mkT}}$.
   - **Right:** Always convert to absolute temperature first: $T(\text{K}) = T(^\circ\text{C}) + 273$ (giving $300\text{ K}$ and $400\text{ K}$).

2. **Applying $\lambda = \sqrt{\frac{150}{V}}\text{ Å}$ to protons or alpha particles:**
   - **Wrong:** Using $\sqrt{\frac{150}{V}}\text{ Å}$ for a proton accelerated through $V$ volts.
   - **Right:** The constant $150$ is derived using the **electron's** mass and charge. For any other particle of mass $m$ and charge $q$, use the general formula $\lambda = \frac{h}{\sqrt{2qVm}}$.

3. **Confusing hydrogen gas ($\text{H}_2$) with a hydrogen atom ($\text{H}$):**
   - **Wrong:** Taking the mass of a hydrogen molecule as $1\text{ u}$ when comparing $\text{H}_2$ and $\text{He}$.
   - **Right:** Hydrogen gas is diatomic ($\text{H}_2$, molecular mass $2\text{ u}$), whereas helium is monatomic ($\text{He}$, mass $4\text{ u}$).

---

## Quick Check (Try It Yourself)

1. **Electron Potential:** An electron is accelerated through a potential difference of $150\text{ V}$. What is its de Broglie wavelength in Angstroms?

<details>
<summary>Show Answer & Explanation</summary>

Using the simplified electron formula:

$$
\lambda = \sqrt{\frac{150}{V}} = \sqrt{\frac{150}{150}} = 1\text{ Å}
$$

</details>

2. **Momentum and Wavelength:** If the linear momentum of a moving particle is doubled, what happens to its de Broglie wavelength?

<details>
<summary>Show Answer & Explanation</summary>

Since $\lambda = \frac{h}{p}$, the de Broglie wavelength is inversely proportional to momentum. Doubling $p$ cuts the de Broglie wavelength in **half** ($\lambda' = \frac{\lambda}{2}$).

</details>

3. **Thermal De Broglie Wavelength:** A gas molecule is heated so that its absolute temperature $T$ becomes $4$ times its initial value. By what factor does its de Broglie wavelength change?

<details>
<summary>Show Answer & Explanation</summary>

For a gas molecule, $\lambda_{\text{gas}} = \frac{h}{\sqrt{3mkT}} \propto \frac{1}{\sqrt{T}}$. Increasing $T$ by a factor of $4$ changes $\lambda_{\text{gas}}$ by a factor of $\frac{1}{\sqrt{4}} = \frac{1}{2}$ (it becomes **half**).

</details>

