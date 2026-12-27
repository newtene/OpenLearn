## Introduction

Why can we predict the exact path of a thrown cricket ball, yet never pin down the exact trajectory of an electron inside an atom? In classical physics, matter is made of solid particles with definite positions and speeds, while light is a wave that spreads out and interferes. At the atomic scale, however, that neat boundary breaks down.

Think of a guitar string plucked between two fixed ends: only certain vibration patterns standing waves fit cleanly without cancelling themselves out. An electron bound to an atomic nucleus behaves in much the same way. Understanding this wave-like behaviour of matter, along with the fundamental limit on how precisely we can measure a microscopic particle's position and momentum simultaneously, bridges the gap between Bohr's early orbits and modern quantum mechanics.

Before starting, you should be familiar with:
- Planck's quantum relation ($E = h\nu = \frac{hc}{\lambda}$) and Planck's constant ($h = 6.626 \times 10^{-34}\text{ J s}$).
- Basic kinematics and energy definitions: momentum ($p = mv$) and kinetic energy ($\text{KE} = \frac{1}{2}mv^2$).
- Bohr's postulate of quantized angular momentum ($mvr = \frac{nh}{2\pi}$).

## Dual Behaviour of Matter and de Broglie Wavelength

In 1923, French physicist **Louis de Broglie** proposed that, just like light, matter also exhibits a **dual character** it possesses both wave-like and particle-like properties. Every moving particle is associated with a characteristic wavelength, called the **de Broglie wavelength** ($\lambda$), which is inversely proportional to its momentum ($p$).

### Deriving the de Broglie Wavelength Equation

We can see how momentum and wavelength connect by combining two key equations for a photon:

1. Einstein's mass-energy relation:

$$
E = mc^2
$$

2. Planck's quantum equation (with $\nu = \frac{c}{\lambda}$):

$$
E = h\nu = \frac{hc}{\lambda}
$$

Equating both expressions for energy $E$:

$$
mc^2 = \frac{hc}{\lambda}
$$

Cancelling $c$ from both sides gives:

$$
mc = \frac{h}{\lambda} \implies \lambda = \frac{h}{mc}
$$

Extending this relation from a photon (moving at speed $c$) to any material particle of mass $m$ moving with velocity $v$ (so momentum $p = mv$) yields the **de Broglie equation**:

$$
\lambda = \frac{h}{mv} = \frac{h}{p}
$$

### Microscopic Particles vs. Macroscopic Objects

Because $h$ is extremely small ($6.626 \times 10^{-34}\text{ J s}$), the value of $\lambda$ decreases rapidly whenever mass $m$, velocity $v$, or both increase.

| Feature | Microscopic Particles (e.g., electrons, protons, atoms) | Macroscopic Objects (e.g., cricket ball, aeroplane) |
| :--- | :--- | :--- |
| Mass ($m$) | Extremely small ($\sim 10^{-31}\text{ to }10^{-27}\text{ kg}$) | Large ($\sim 10^{-2}\text{ kg}$ or more) |
| de Broglie wavelength ($\lambda$) | Comparable to atomic dimensions (measurable) | Extremely tiny ($\sim 10^{-34}\text{ m}$, unobservable) |
| Significance of wave nature | Significant; cannot be neglected | Negligible in ordinary observation |

Although the de Broglie equation applies to all material objects in principle, wave nature is practically significant only for microscopic particles.

### Deriving Bohr's Angular Momentum Quantization Rule

Bohr's atomic model postulated that an electron can revolve only in fixed orbits where its angular momentum is an integral multiple of $\frac{h}{2\pi}$, without explaining why. De Broglie's wave hypothesis provides the physical reason.

![Diagram comparing a forbidden electron orbit with destructive interference and a permitted orbit forming a closed standing wave](assets/de-broglie-standing-waves.webp)
*Figure: According to de Broglie's hypothesis, only orbits whose circumference fits an integer number of wavelengths form stable standing waves; others interfere destructively.*

According to de Broglie, an electron bound to a nucleus behaves like a **standing wave** (also called a stationary wave a wave that remains in a constant position due to interference between waves travelling in opposite directions). Just as a plucked guitar string of length $l$ can only sustain standing waves when $l$ equals a whole number of half-wavelengths ($l = n\frac{\lambda}{2}$), a circular standing wave around the nucleus can persist only if an exact whole number $n$ of wavelengths fits into the orbit's circumference $2\pi r$. If the circumference is not an integer multiple of $\lambda$, the wave is out of phase with itself and undergoes destructive interference.

For a permitted orbit of radius $r$ containing $n$ complete waves:

$$
2\pi r = n\lambda
$$

Substituting the de Broglie wavelength $\lambda = \frac{h}{mv}$:

$$
2\pi r = \frac{nh}{mv}
$$

Rearranging gives Bohr's angular momentum quantization rule:

$$
mvr = \frac{nh}{2\pi}
$$

Here, $n$ is the shell number (for example, $2\pi r = 2\lambda$ for the 2nd shell and $2\pi r = 3\lambda$ for the 3rd shell), meaning an electron in the $n$-th orbit of any uni-electron system creates $n$ waves in one complete revolution.

### Accelerating Potential Formula for Electrons

When a charged particle of charge $q$ and mass $m$ is accelerated from rest through a potential difference $V$, the electrical work done on it becomes its kinetic energy ($\text{KE}$):

$$
E = \text{KE} = qV = \frac{1}{2}mv^2
$$

Since $p = mv = \sqrt{2mE} = \sqrt{2mqV}$, the de Broglie wavelength can be written in terms of kinetic energy $E$ or accelerating potential $V$:

$$
\lambda = \frac{h}{\sqrt{2mE}} = \frac{h}{\sqrt{2mqV}}
$$

For an **electron** ($m_e \approx 9.1 \times 10^{-31}\text{ kg}$, $q = e = 1.6 \times 10^{-19}\text{ C}$), substituting the constants simplifies this to a convenient shortcut in Angstroms ($1\text{ \AA} = 10^{-10}\text{ m}$):

$$
\lambda = \sqrt{\frac{150}{V}}\text{ \AA}
$$

If an electron's kinetic energy is given in electron-volts ($\text{eV}$), a kinetic energy of $V\text{ eV}$ corresponds to being accelerated through a potential difference of $V\text{ volts}$, so the same formula applies directly.

### Experimental Justification of Electron Wave-Particle Duality

Neither picture alone explains all observations of electrons; experiments confirm both aspects:

![Schematic of electron diffraction by the surface of a nickel crystal in the Davisson-Germer experiment](assets/electron-diffraction-ni.webp)
*Figure: Electron diffraction by a nickel crystal surface (Davisson-Germer experiment), confirming the wave-like behaviour of electrons.*

- **Particle character:**
  - When an electron strikes a zinc sulphide ($\text{ZnS}$) coated screen, it produces a single localized spot of light called a **scintillation**. One electron produces only one scintillation point, showing it is localized rather than spread out like a wave.
  - The **photoelectric effect** also demonstrates particle-like energy exchange.
  - Electrons possess a definite mass, momentum, and kinetic energy.
- **Wave character:**
  - Confirmed by classic wave phenomena such as **diffraction**, **interference**, and **reflection**.
  - **Davisson and Germer** showed that when high-speed electrons strike a **nickel ($\text{Ni}$) crystal**, they produce a diffraction pattern consisting of concentric rings just like X-rays in the electromagnetic spectrum.

## Heisenberg's Uncertainty Principle

Bohr's model treats the electron as a point particle whose exact position and momentum can be known at the same instant. However, once we recognize that an electron behaves as a wave extending throughout a region of space, pinpointing both quantities simultaneously becomes fundamentally impossible.

![Graphical representation illustrating the trade-off between position uncertainty and momentum uncertainty](assets/heisenberg-uncertainty.webp)
*Figure: Graphical representation of Heisenberg's uncertainty principle showing how localizing a wave's position increases the spread in its momentum.*

In 1927, **Werner Heisenberg** formulated the **Heisenberg uncertainty principle**:

> It is impossible to measure simultaneously the exact position and exact momentum of a body as small as an electron.

If $\Delta x$ is the uncertainty in position and $\Delta p$ is the uncertainty in momentum, they are related by:

$$
\Delta x \Delta p \ge \frac{h}{4\pi}
$$

Since $p = mv$ and $\Delta p = m\Delta v$ (for constant mass $m$), this can be written in terms of velocity uncertainty $\Delta v$:

$$
\Delta x (m\Delta v) \ge \frac{h}{4\pi}
$$

Dividing both sides by $m$ isolates the **uncertainty product** ($\Delta x \Delta v$):

$$
\Delta x \Delta v \ge \frac{h}{4\pi m}
$$

Notice the trade-off: as $\Delta x \to 0$ (position known with extreme precision), $\Delta v \to \infty$ (velocity becomes completely uncertain), and vice versa.

### Electron vs. Macroscopic Uncertainty

For an electron of mass $m = 9.10 \times 10^{-28}\text{ g}$ (using $h = 6.624 \times 10^{-27}\text{ erg s}$ in CGS units), the minimum uncertainty product is quite large:

$$
\Delta x \Delta v \ge \frac{6.624 \times 10^{-27}}{4 \times 3.14 \times 9.10 \times 10^{-28}} \approx 0.57\text{ erg s g}^{-1}
$$

For macroscopic objects with much larger masses, $\frac{h}{4\pi m}$ becomes vanishingly small, so the uncertainty principle has no observable effect in everyday life.

## Worked Examples

### Example 1: de Broglie Wavelength of a Macroscopic Ball

Calculate the de Broglie wavelength of a ball of mass $0.1\text{ kg}$ moving with a speed of $30\text{ m s}^{-1}$. (Use $h = 6.6 \times 10^{-34}\text{ J s}$.)

**Idea / Strategy:** Substitute the given mass and speed directly into $\lambda = \frac{h}{mv}$ in SI units and check the magnitude of the result.

$$
\lambda = \frac{h}{mv} = \frac{6.6 \times 10^{-34}\text{ J s}}{0.1\text{ kg} \times 30\text{ m s}^{-1}} = \frac{6.6 \times 10^{-34}}{3} = 2.2 \times 10^{-34}\text{ m}
$$

This wavelength is far too small for ordinary observation, confirming that wave nature is negligible for macroscopic objects.

### Example 2: Electron Accelerated Through Potential Differences

Calculate the de Broglie wavelength when an electron is accelerated through a potential difference of: (i) $750\text{ V}$, and (ii) $300\text{ V}$.

**Idea / Strategy:** Use the electron accelerating-potential shortcut $\lambda = \sqrt{\frac{150}{V}}\text{ \AA}$.

For $V = 750\text{ V}$:

$$
\lambda = \sqrt{\frac{150}{750}}\text{ \AA} = \sqrt{\frac{1}{5}}\text{ \AA} = \frac{1}{\sqrt{5}}\text{ \AA}
$$

For $V = 300\text{ V}$:

$$
\lambda = \sqrt{\frac{150}{300}}\text{ \AA} = \sqrt{\frac{1}{2}}\text{ \AA} = \frac{1}{\sqrt{2}}\text{ \AA}
$$

### Example 3: Electron with a Given Kinetic Energy

Find the de Broglie wavelength of an electron with kinetic energy $\text{KE} = 9.6 \times 10^{-19}\text{ J}$.

**Idea / Strategy:** Convert the kinetic energy from Joules to electron-volts ($\text{eV}$) using $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$. A kinetic energy of $V\text{ eV}$ means the electron is effectively accelerated by $V\text{ volts}$, allowing direct use of $\lambda = \sqrt{\frac{150}{V}}\text{ \AA}$.

$$
\text{KE} = \frac{9.6 \times 10^{-19}\text{ J}}{1.6 \times 10^{-19}\text{ J eV}^{-1}} = 6\text{ eV}
$$

Therefore, $V = 6\text{ V}$:

$$
\lambda = \sqrt{\frac{150}{6}}\text{ \AA} = \sqrt{25}\text{ \AA} = 5\text{ \AA}
$$

### Example 4: Wavelength Ratio of an Electron vs. an $\alpha$-Particle

Calculate the ratio of the de Broglie wavelength of an electron to that of an $\alpha$-particle ($\frac{\lambda_e}{\lambda_\alpha}$) when both are:
1. Moving at the same speed
2. Moving with the same momentum
3. Having the same kinetic energy
4. Accelerated from rest through the same potential difference

**Idea / Strategy:** Express $\lambda$ in terms of the quantity held constant in each case, then form the ratio $\frac{\lambda_e}{\lambda_\alpha}$. Recall that an $\alpha$-particle has mass $m_\alpha = 4m_p \approx 4 \times 1836\,m_e$ and charge $q_\alpha = 2e = 2q_e$.

1. **Same speed ($v$):** Since $\lambda = \frac{h}{mv}$, we have $\lambda \propto \frac{1}{m}$.

$$
\frac{\lambda_e}{\lambda_\alpha} = \frac{m_\alpha}{m_e} = \frac{4 \times 1836}{1} = 7344
$$

2. **Same momentum ($p$):** Since $\lambda = \frac{h}{p}$ depends only on $p$, the ratio is:

$$
\frac{\lambda_e}{\lambda_\alpha} = \frac{1}{1} = 1
$$

3. **Same kinetic energy ($E$):** Using $\lambda = \frac{h}{\sqrt{2mE}}$, we get $\lambda \propto \frac{1}{\sqrt{m}}$.

$$
\frac{\lambda_e}{\lambda_\alpha} = \sqrt{\frac{m_\alpha}{m_e}} = \sqrt{4 \times 1836} = 2\sqrt{1836}
$$

4. **Same accelerating potential difference ($V$):** Using $\lambda = \frac{h}{\sqrt{2mqV}}$, we get $\lambda \propto \frac{1}{\sqrt{mq}}$.

$$
\frac{\lambda_e}{\lambda_\alpha} = \sqrt{\frac{m_\alpha q_\alpha}{m_e q_e}} = \sqrt{\frac{4 \times 2}{(1/1836) \times 1}} = \sqrt{8 \times 1836}
$$

### Example 5: Position Uncertainty of a Golf Ball

A golf ball has a mass of $40\text{ g}$ and a speed of $45\text{ m s}^{-1}$. If the speed can be measured within an accuracy of $2\%$, calculate the uncertainty in its position.

**Idea / Strategy:** Convert mass to $\text{kg}$, find $\Delta v$ as $2\%$ of the speed, and solve $\Delta x = \frac{h}{4\pi m \Delta v}$.

Mass of the ball: $m = 40\text{ g} = 40 \times 10^{-3}\text{ kg}$.

Uncertainty in speed:

$$
\Delta v = 45 \times \frac{2}{100} = 0.9\text{ m s}^{-1}
$$

Uncertainty in position:

$$
\Delta x = \frac{h}{4\pi m \Delta v} = \frac{6.626 \times 10^{-34}\text{ J s}}{4 \times 3.14 \times (40 \times 10^{-3}\text{ kg}) \times (0.9\text{ m s}^{-1})} = 1.46 \times 10^{-33}\text{ m}
$$

### Example 6: Velocity Uncertainty of a Cricket Ball

Calculate the uncertainty in the velocity of a cricket ball of mass $150\text{ g}$ if the uncertainty in its position is of the order of $1\text{ \AA}$. (Given $h = 6.626 \times 10^{-34}\text{ kg m}^2\text{ s}^{-1}$.)

**Idea / Strategy:** Convert mass to $\text{kg}$ and $\Delta x$ from Angstroms to metres ($1\text{ \AA} = 10^{-10}\text{ m}$), then solve $\Delta v = \frac{h}{4\pi m \Delta x}$.

Mass of ball: $m = 150\text{ g} = 150 \times 10^{-3}\text{ kg} = 0.150\text{ kg}$.

Uncertainty in position: $\Delta x = 1\text{ \AA} = 10^{-10}\text{ m}$.

$$
\Delta v = \frac{h}{4\pi m \Delta x} = \frac{6.626 \times 10^{-34}\text{ kg m}^2\text{ s}^{-1}}{4 \times 3.14 \times 0.150\text{ kg} \times 10^{-10}\text{ m}} = 3.52 \times 10^{-24}\text{ m s}^{-1}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| de Broglie wavelength | $\lambda = \frac{h}{mv} = \frac{h}{p}$ | $\lambda$ in $\text{m}$, $h = 6.626 \times 10^{-34}\text{ J s}$, $m$ in $\text{kg}$, $v$ in $\text{m s}^{-1}$ |
| Standing-wave orbit condition | $2\pi r = n\lambda$ | $n$ = number of waves in one complete revolution ($n = 1, 2, 3, \dots$) |
| Bohr angular momentum rule | $mvr = \frac{nh}{2\pi}$ | Derived by combining $2\pi r = n\lambda$ and $\lambda = \frac{h}{mv}$ |
| Wavelength via KE or potential | $\lambda = \frac{h}{\sqrt{2mE}} = \frac{h}{\sqrt{2mqV}}$ | $E = qV$ = kinetic energy ($\text{J}$), $q$ = charge ($\text{C}$), $V$ = potential ($\text{V}$) |
| Electron wavelength shortcut | $\lambda = \sqrt{\frac{150}{V}}\text{ \AA}$ | Valid for an electron accelerated through $V\text{ volts}$ (or with $\text{KE} = V\text{ eV}$) |
| Heisenberg uncertainty (momentum) | $\Delta x \Delta p \ge \frac{h}{4\pi}$ | $\Delta x$ = position uncertainty ($\text{m}$), $\Delta p$ = momentum uncertainty ($\text{kg m s}^{-1}$) |
| Heisenberg uncertainty (velocity) | $\Delta x \Delta v \ge \frac{h}{4\pi m}$ | $\Delta x \Delta v$ = uncertainty product ($\sim 0.57\text{ erg s g}^{-1}$ for an electron) |

## Common Mistakes and JEE Traps

1. **Using $\lambda = \sqrt{\frac{150}{V}}\text{ \AA}$ for particles other than electrons**
   - **Wrong:** Applying $\lambda = \sqrt{\frac{150}{V}}\text{ \AA}$ directly to a proton or an $\alpha$-particle.
   - **Right:** The constant $150$ is specific to the mass and charge of an electron. For a proton, you must include its mass ratio ($m_p \approx 1836\,m_e$), giving $\lambda = \sqrt{\frac{150}{1836 V}}\text{ \AA}$, or use the general formula $\lambda = \frac{h}{\sqrt{2mqV}}$.

2. **Forgetting to convert grams to kilograms or Angstroms to metres in SI equations**
   - **Wrong:** Plugging $m = 40\text{ g}$ or $\Delta x = 1\text{ \AA}$ directly into $\frac{h}{4\pi m \Delta v}$ when $h = 6.626 \times 10^{-34}\text{ J s}$.
   - **Right:** Always convert mass to $\text{kg}$ ($1\text{ g} = 10^{-3}\text{ kg}$) and length to $\text{m}$ ($1\text{ \AA} = 10^{-10}\text{ m}$) when using $h$ in $\text{J s}$.

3. **Confusing percentage accuracy of speed with speed itself in uncertainty problems**
   - **Wrong:** Using $\Delta v = v$ instead of $\Delta v = (\%\text{ accuracy}) \times v$.
   - **Right:** If a speed $v$ is measured within $2\%$ accuracy, the uncertainty is $\Delta v = 0.02 \times v$.

## Quick Check (Try It Yourself)

1. An electron is in the 3rd Bohr orbit of a hydrogen atom. How many complete de Broglie waves does it form in one full revolution around the nucleus?

<details>
<summary>Show Answer & Explanation</summary>

The electron forms **$3$ complete waves**.

From the standing-wave condition $2\pi r = n\lambda$, the shell number $n$ equals the number of waves made by the electron in one complete revolution. For the 3rd orbit ($n = 3$), $2\pi r = 3\lambda$.

</details>

2. What is the de Broglie wavelength (in $\text{\AA}$) of an electron accelerated from rest through a potential difference of $600\text{ V}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the electron accelerating-potential formula:

$$
\lambda = \sqrt{\frac{150}{V}}\text{ \AA} = \sqrt{\frac{150}{600}}\text{ \AA} = \sqrt{\frac{1}{4}}\text{ \AA} = 0.5\text{ \AA}
$$

</details>

3. Why does the Davisson and Germer experiment support the wave nature of electrons rather than their particle nature?

<details>
<summary>Show Answer & Explanation</summary>

When high-speed electrons strike a nickel ($\text{Ni}$) crystal in the Davisson and Germer experiment, they produce a **diffraction pattern** consisting of concentric rings just like X-rays. Diffraction is a characteristic wave phenomenon that cannot be explained by localized particles alone.

</details>

