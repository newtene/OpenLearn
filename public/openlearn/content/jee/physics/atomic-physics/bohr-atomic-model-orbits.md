## Introduction

Why don't atoms collapse? In the early twentieth century, Rutherford's nuclear model pictured electrons orbiting a dense positive nucleus like planets around the Sun. According to classical electromagnetic theory, however, any accelerating charged particle must continuously radiate energy. An orbiting electron constantly changes direction, so it is always accelerating meaning it should lose energy, spiral inward, and crash into the nucleus in a fraction of a second. Moreover, as its orbital frequency changed continuously, it should emit a continuous smear of light rather than the sharp, discrete **line spectra** observed in experiments.

In 1913, Niels Bohr resolved both paradoxes by applying Planck's quantum ideas to the atom. Imagine a staircase instead of a smooth ramp: a ball can rest on the first step, the second step, or the third step, but never in between. Similarly, Bohr proposed that an electron in an atom is restricted to specific, discrete **stationary orbits** with fixed energies, radiating or absorbing light only when it jumps from one allowed "step" to another.

**Prerequisites:** Basic electrostatics (Coulomb's law and electrostatic potential energy), uniform circular motion (centripetal force), and basic angular momentum ($L = mvr$).

---

## Bohr's Three Postulates

To bridge classical mechanics and the observed stability and line spectra of atoms, Bohr introduced three foundational postulates.

### Postulate 1: Stationary Non-Radiating Orbits

An electron moves around the nucleus only in certain permitted circular orbits, called **stationary orbits**. Contrary to classical electromagnetic theory, while an electron remains in one of these stationary orbits, it does **not** emit electromagnetic radiation. This immediately explains why atoms are stable and do not collapse.

### Postulate 2: Frequency Condition for Transitions

Each stationary orbit has a definite, fixed energy associated with it. An atom emits or absorbs radiation **only** when the electron makes a transition from one stationary orbit to another. If $E_2$ is the energy of the electron in the higher orbit and $E_1$ is the energy in the lower orbit, the frequency $\nu$ of the emitted (or absorbed) photon is given by:

![Bohr model of the atom showing concentric circular orbits and a photon emitted during an electron jump](assets/bohr-atom-model.webp)
*Figure: Bohr model of the atom illustrating discrete stationary orbits around the nucleus and the emission of a photon when an electron transitions to a lower orbit.*

$$
h\nu = E_2 - E_1
$$

Equivalently, the frequency of the radiated wave is:

$$
\nu = \frac{E_2 - E_1}{h}
$$

where $h$ is Planck's constant. Because the orbit energies are discrete, the energy differences $E_2 - E_1$ are also discrete, producing sharp spectral lines rather than a continuous spectrum.

### Postulate 3: Quantization of Angular Momentum

Not every circular orbit is allowed. Bohr postulated that the magnitude of the electron's orbital angular momentum $L = mvr$ must be an integral multiple of $\frac{h}{2\pi}$:

$$
L = m v_n r_n = \frac{nh}{2\pi}, \qquad n = 1, 2, 3, \dots
$$

Here, $m$ is the mass of the electron, $v_n$ is its speed in the $n$-th orbit, $r_n$ is the radius of the $n$-th orbit, and $n$ is a positive integer called the **principal quantum number**. Each value of $n$ labels one permitted stationary orbit.

---

## Deriving Orbital Radius and Speed in Hydrogen

To find the exact size and speed of each allowed orbit in a hydrogen atom (a single electron of charge $-e$ orbiting a proton of charge $+e$), we combine classical circular motion with Bohr's angular momentum quantization.

### Centripetal Force Balance

By Newton's second law, an electron moving in a circle of radius $r_n$ at speed $v_n$ requires a radially inward centripetal force $\frac{mv_n^2}{r_n}$. This force is provided by the electrostatic attraction between the positive proton and the negative electron:

![Diagram of uniform circular motion with an inward centripetal force vector and tangential velocity vector](content/jee/physics/circular-motion/assets/centripetal-force-diagram.webp)
*Figure: Circular motion diagram showing the tangential velocity vector perpendicular to the radially inward centripetal force that keeps the orbiting particle on a circular path.*

$$
\frac{m v_n^2}{r_n} = \frac{1}{4\pi\varepsilon_0} \frac{e^2}{r_n^2}
$$

where $\varepsilon_0$ is the permittivity of free space.

### Step-by-Step Derivation of Orbital Radius ($r_n$)

We have two equations in two unknowns ($r_n$ and $v_n$):

1. From angular momentum quantization:

$$
v_n = \frac{nh}{2\pi m r_n}
$$

2. Substitute this expression for $v_n$ into the centripetal force balance:

$$
\frac{m}{r_n} \left( \frac{nh}{2\pi m r_n} \right)^2 = \frac{e^2}{4\pi\varepsilon_0 r_n^2}
$$

3. Simplify the left-hand side:

$$
\frac{n^2 h^2}{4\pi^2 m r_n^3} = \frac{e^2}{4\pi\varepsilon_0 r_n^2}
$$

4. Multiply both sides by $r_n^3$ and solve for $r_n$:

$$
r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m e^2}
$$

The smallest permitted orbit corresponds to $n = 1$. This minimum radius is called the **Bohr radius**, denoted by $a_0$:

$$
a_0 = \frac{\varepsilon_0 h^2}{\pi m e^2}
$$

Substituting the standard physical constants ($\varepsilon_0$, $h$, $\pi$, $m$, and $e$) yields:

$$
a_0 = 0.529 \times 10^{-10}\text{ m} = 0.529\text{ \AA}
$$

Writing $r_n$ in terms of $a_0$, we see that the orbit radii grow as the square of $n$:

$$
r_n = n^2 a_0 \qquad \implies \qquad r_n \propto n^2
$$

### Step-by-Step Derivation of Orbital Speed ($v_n$)

Now substitute $r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m e^2}$ back into $v_n = \frac{nh}{2\pi m r_n}$:

$$
v_n = \frac{nh}{2\pi m} \cdot \frac{\pi m e^2}{\varepsilon_0 n^2 h^2} = \frac{e^2}{2\varepsilon_0 n h}
$$

Notice that the mass $m$ cancels out! For the ground-state orbit ($n = 1$), substituting the values of $e$, $\varepsilon_0$, and $h$ gives the greatest possible speed of an electron in the hydrogen atom:

$$
v_1 = 2.19 \times 10^6\text{ m/s} \approx \frac{c}{137}
$$

where $c$ is the speed of light in vacuum. In terms of $v_1$, the speed in the $n$-th orbit is inversely proportional to $n$:

$$
v_n = \frac{v_1}{n} \qquad \implies \qquad v_n \propto \frac{1}{n}
$$

As the electron moves to higher orbits (larger $n$), its orbit gets much wider ($r_n \propto n^2$) and it moves slower ($v_n \propto 1/n$).

---

## Energy Levels of the Hydrogen Atom

An electron in the $n$-th stationary orbit possesses both **kinetic energy** ($K_n$) due to its motion and **electrostatic potential energy** ($U_n$) due to its attraction to the nucleus.

![Energy level diagram of the hydrogen atom showing E in eV from -13.6 eV at n = 1 converging toward 0](content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp)
*Figure: Hydrogen atom energy level diagram plotting energy E on the left axis against principal quantum number n on the right axis, from the -13.6 eV ground state at n = 1 converging toward zero.*

### Kinetic Energy ($K_n$)

From the centripetal force equation $\frac{mv_n^2}{r_n} = \frac{e^2}{4\pi\varepsilon_0 r_n^2}$, we multiply both sides by $\frac{r_n}{2}$ or substitute $v_n = \frac{e^2}{2\varepsilon_0 n h}$ directly into $K_n = \frac{1}{2} m v_n^2$:

$$
K_n = \frac{1}{2} m \left( \frac{e^2}{2\varepsilon_0 n h} \right)^2 = \frac{m e^4}{8\varepsilon_0^2 n^2 h^2}
$$

### Potential Energy ($U_n$)

Assuming the potential energy is zero when the electron is infinitely far from the nucleus ($r \to \infty$), the electrostatic potential energy at distance $r_n$ is:

$$
U_n = -\frac{1}{4\pi\varepsilon_0} \frac{e^2}{r_n}
$$

Substituting $r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m e^2}$:

$$
U_n = -\frac{e^2}{4\pi\varepsilon_0} \cdot \frac{\pi m e^2}{\varepsilon_0 n^2 h^2} = -\frac{m e^4}{4\varepsilon_0^2 n^2 h^2}
$$

### Total Energy ($E_n$)

The total mechanical energy $E_n$ in the $n$-th orbit is the sum of kinetic and potential energies:

$$
E_n = K_n + U_n = \frac{m e^4}{8\varepsilon_0^2 n^2 h^2} - \frac{m e^4}{4\varepsilon_0^2 n^2 h^2} = -\frac{m e^4}{8\varepsilon_0^2 n^2 h^2}
$$

Notice the remarkably clean relationship between the three energies (valid whenever $U_\infty = 0$):

$$
K_n = -E_n \qquad \text{and} \qquad U_n = 2E_n = -2K_n
$$

Because $E_n$ is negative, the electron is **bound** to the nucleus. Substituting the constants $m$, $e$, $\varepsilon_0$, and $h$ for $n = 1$ gives the lowest (ground-state) energy of the hydrogen atom:

$$
E_1 = -13.6\text{ eV}
$$

Thus, for any orbit $n$:

$$
E_n = \frac{E_1}{n^2} = -\frac{13.6}{n^2}\text{ eV}
$$

Evaluating $E_n$ for the first few orbits and $n \to \infty$:

| Principal Quantum Number ($n$) | Orbit Name | Total Energy $E_n$ (eV) | Kinetic Energy $K_n$ (eV) | Potential Energy $U_n$ (eV) |
| :--- | :--- | :--- | :--- | :--- |
| $n = 1$ | Ground state | $-13.6$ | $+13.6$ | $-27.2$ |
| $n = 2$ | First excited state | $-3.40$ | $+3.40$ | $-6.80$ |
| $n = 3$ | Second excited state | $-1.51$ | $+1.51$ | $-3.02$ |
| $n \to \infty$ | Ionized (free electron) | $0$ | $0$ | $0$ |

---

## Extension to Hydrogen-Like Atoms

A **hydrogen-like atom** (or single-electron ion) is any system with a single electron orbiting a nucleus of positive charge $+Ze$, where $Z$ is the atomic number (number of protons in the nucleus). Examples include $\text{He}^+$ ($Z = 2$) and $\text{Li}^{2+}$ ($Z = 3$).

Because the nuclear charge changes from $+e$ to $+Ze$, the electrostatic force changes from $\frac{e^2}{4\pi\varepsilon_0 r^2}$ to $\frac{Ze^2}{4\pi\varepsilon_0 r^2}$. Therefore, we simply replace $e^2$ by $Ze^2$ everywhere in our hydrogen derivations:

### Orbital Radius in Hydrogen-Like Atoms

$$
r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m Z e^2} = \frac{n^2}{Z} a_0 \qquad \implies \qquad r_n \propto \frac{n^2}{Z}
$$

where $a_0 = 0.529\text{ \AA}$.

### Orbital Speed in Hydrogen-Like Atoms

$$
v_n = \frac{Z e^2}{2\varepsilon_0 n h} = \frac{Z}{n} v_1 \qquad \implies \qquad v_n \propto \frac{Z}{n}
$$

where $v_1 = 2.19 \times 10^6\text{ m/s}$.

### Total Energy in Hydrogen-Like Atoms

Since $e^4 = (e^2)^2$ is replaced by $(Ze^2)^2 = Z^2 e^4$:

$$
E_n = -\frac{m Z^2 e^4}{8\varepsilon_0^2 n^2 h^2} = \frac{Z^2}{n^2} E_1 = -13.6 \frac{Z^2}{n^2}\text{ eV} \qquad \implies \qquad E_n \propto \frac{Z^2}{n^2}
$$

Using this scaling, the ground-state ($n = 1$) energies are:

- Hydrogen ($\text{H}$, $Z = 1$): $E_1 = -13.6\text{ eV}$
- Singly ionized helium ($\text{He}^+$, $Z = 2$): $E_1 = -13.6 \times 2^2 = -54.4\text{ eV}$
- Doubly ionized lithium ($\text{Li}^{2+}$, $Z = 3$): $E_1 = -13.6 \times 3^2 = -122.4\text{ eV}$

---

## Worked Examples

### Example 1: Electron Speed as a Function of Orbit Radius (Easy)

An electron rotates in a circle around a nucleus with positive charge $+Ze$. How is the electron's speed $v$ related to the radius $r$ of its orbit?

**Idea / Strategy:** The electrostatic attraction between the $+Ze$ nucleus and the $-e$ electron provides the exact centripetal force needed for circular motion. Equating the two forces directly relates $v$ and $r$.

**Solution:**

1. Write the centripetal force balance for an electron of mass $m$ and charge $-e$ at radius $r$:

$$
\frac{mv^2}{r} = \frac{1}{4\pi\varepsilon_0} \frac{(Ze)(e)}{r^2}
$$

2. Multiply both sides by $\frac{r}{m}$:

$$
v^2 = \frac{Ze^2}{4\pi\varepsilon_0 r m}
$$

3. Take the positive square root to find the speed $v$:

$$
v = \sqrt{\frac{Ze^2}{4\pi\varepsilon_0 r m}}
$$

Thus, $v$ is inversely proportional to $\sqrt{r}$ ($v \propto r^{-1/2}$).

---

### Example 2: Shifting the Zero of Potential Energy in Hydrogen (Medium)

Find the kinetic energy, potential energy, and total energy in the first and second orbits of a hydrogen atom if the potential energy in the first orbit is taken to be zero ($U_1 = 0$).

**Idea / Strategy:** Kinetic energy depends only on the electron's speed ($K = \frac{1}{2}mv^2$), so shifting the reference level of potential energy does not change $K_n$. Shifting $U_1$ from $-27.20\text{ eV}$ to $0\text{ eV}$ simply adds a constant $+27.20\text{ eV}$ to the potential energy (and therefore to the total energy) of every orbit.

**Solution:**

1. First, list the standard values (with $U_\infty = 0$):
   - For $n = 1$:

$$
E_1 = -13.60\text{ eV}, \qquad K_1 = -E_1 = 13.60\text{ eV}, \qquad U_1 = 2E_1 = -27.20\text{ eV}
$$

   - For $n = 2$:

$$
E_2 = \frac{E_1}{2^2} = -3.40\text{ eV}, \qquad K_2 = -E_2 = 3.40\text{ eV}, \qquad U_2 = 2E_2 = -6.80\text{ eV}
$$

2. Now shift the reference so that $U_1' = 0$. This means the potential energy everywhere increases by $\Delta U = +27.20\text{ eV}$, while kinetic energy remains unchanged.

3. For the **first orbit ($n = 1$)**:
   - $K_1' = 13.60\text{ eV}$
   - $U_1' = -27.20 + 27.20 = 0\text{ eV}$
   - $E_1' = K_1' + U_1' = 13.60 + 0 = 13.60\text{ eV}$

4. For the **second orbit ($n = 2$)**:
   - $K_2' = 3.40\text{ eV}$
   - $U_2' = -6.80 + 27.20 = 20.40\text{ eV}$
   - $E_2' = K_2' + U_2' = 3.40 + 20.40 = 23.80\text{ eV}$

Notice that the energy difference $E_2' - E_1' = 23.80 - 13.60 = 10.20\text{ eV}$ is identical to the standard difference $-3.40 - (-13.60) = 10.20\text{ eV}$.

---

### Example 3: Mu-Meson Orbiting a $+3e$ Nucleus (JEE Level)

A particle known as a $\mu$-meson has a charge equal to that of an electron ($-e$) and a mass $208$ times the mass of the electron ($m = 208\,m_e$). It moves in a circular orbit around a nucleus of charge $+3e$. Take the mass of the nucleus to be infinite. Assuming that Bohr's model is applicable to this system:

1. Derive an expression for the radius of the $n$-th Bohr orbit.
2. Find the value of $n$ for which the radius of the orbit is approximately the same as that of the first Bohr orbit for a hydrogen atom.
3. Find the wavelength of the radiation emitted when the $\mu$-meson jumps from the third orbit to the first orbit.

**Idea / Strategy:** Re-apply Bohr's two core equations (centripetal force balance and angular momentum quantization) with $Z = 3$ and $m = 208\,m_e$. Scaling the hydrogen ground-state energy $E_1 = -13.6\text{ eV}$ by $Z^2 \left(\frac{m}{m_e}\right)$ lets us compute the transition energy $\Delta E$ and wavelength $\lambda = \frac{hc}{\Delta E}$ without re-multiplying fundamental constants.

**Solution:**

**Part 1: Radius of the $n$-th orbit**

1. Centripetal force balance for nuclear charge $+Ze$ and orbiting mass $m$:

$$
\frac{mv^2}{r} = \frac{Ze^2}{4\pi\varepsilon_0 r^2} \qquad \implies \qquad v^2 r = \frac{Ze^2}{4\pi\varepsilon_0 m}
$$

2. Angular momentum quantization:

$$
mvr = \frac{nh}{2\pi} \qquad \implies \qquad vr = \frac{nh}{2\pi m}
$$

3. Divide $(vr)^2$ by $v^2 r$ to eliminate $v$ and isolate $r$:

$$
r = \frac{(vr)^2}{v^2 r} = \frac{n^2 h^2}{4\pi^2 m^2} \cdot \frac{4\pi\varepsilon_0 m}{Ze^2} = \frac{n^2 h^2 \varepsilon_0}{Z \pi m e^2}
$$

4. Substitute $Z = 3$ and $m = 208\,m_e$:

$$
r_\mu = \frac{n^2 h^2 \varepsilon_0}{3\pi (208\,m_e) e^2} = \frac{n^2 h^2 \varepsilon_0}{624\pi m_e e^2}
$$

**Part 2: Value of $n$ matching the first hydrogen Bohr orbit**

1. For hydrogen ($Z = 1, n = 1, m = m_e$), the first Bohr radius is:

$$
r_H = \frac{h^2 \varepsilon_0}{\pi m_e e^2}
$$

2. Set $r_\mu = r_H$:

$$
\frac{n^2 h^2 \varepsilon_0}{624\pi m_e e^2} = \frac{h^2 \varepsilon_0}{\pi m_e e^2}
$$

3. Cancel common factors:

$$
n^2 = 624 \qquad \implies \qquad n \approx 25
$$

**Part 3: Wavelength emitted in the $n = 3 \to n = 1$ transition**

1. Using $K = \frac{1}{2}mv^2 = \frac{Ze^2}{8\pi\varepsilon_0 r}$ and $U = -\frac{Ze^2}{4\pi\varepsilon_0 r}$, the total energy is:

$$
E_n = -\frac{Ze^2}{8\pi\varepsilon_0 r} = -\frac{Z^2 m e^4}{8\varepsilon_0^2 n^2 h^2}
$$

2. Substitute $Z = 3$ and $m = 208\,m_e$:

$$
E_n = -\frac{9 \times 208\, m_e e^4}{8\varepsilon_0^2 n^2 h^2} = \frac{1872}{n^2} \left( -\frac{m_e e^4}{8\varepsilon_0^2 h^2} \right)
$$

3. Since $-\frac{m_e e^4}{8\varepsilon_0^2 h^2} = -13.6\text{ eV}$ (the ground-state energy of hydrogen):

$$
E_n = -\frac{1872}{n^2} \times 13.6\text{ eV} = -\frac{25459.2\text{ eV}}{n^2}
$$

4. Compute $E_1$ and $E_3$:

$$
E_1 = -25459.2\text{ eV}, \qquad E_3 = \frac{-25459.2}{9}\text{ eV} = -2828.8\text{ eV}
$$

5. Find the transition energy $\Delta E = E_3 - E_1$:

$$
\Delta E = -2828.8 - (-25459.2) = 22630.4\text{ eV}
$$

6. Calculate the emitted photon wavelength using $hc = 1240\text{ eV}\cdot\text{nm}$:

$$
\lambda = \frac{hc}{\Delta E} = \frac{1240\text{ eV}\cdot\text{nm}}{22630.4\text{ eV}} \approx 0.0548\text{ nm} \approx 55\text{ pm}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Angular momentum | $L = m v_n r_n = \frac{nh}{2\pi}$ | $n = 1, 2, 3, \dots$ (principal quantum number) |
| Transition frequency | $h\nu = E_2 - E_1$ | Photon energy emitted/absorbed in a jump |
| Centripetal force balance | $\frac{mv_n^2}{r_n} = \frac{Ze^2}{4\pi\varepsilon_0 r_n^2}$ | Electrostatic attraction supplies centripetal force |
| Orbital radius | $r_n = \frac{\varepsilon_0 n^2 h^2}{\pi m Z e^2} = \frac{n^2}{Z} a_0$ | $a_0 = 0.529\text{ \AA}$ (Bohr radius for H, $n=1$) |
| Orbital speed | $v_n = \frac{Ze^2}{2\varepsilon_0 n h} = \frac{Z}{n} v_1$ | $v_1 = 2.19 \times 10^6\text{ m/s} \approx c/137$ |
| Kinetic energy | $K_n = \frac{m Z^2 e^4}{8\varepsilon_0^2 n^2 h^2} = -E_n$ | Always positive; independent of PE zero choice |
| Potential energy | $U_n = -\frac{m Z^2 e^4}{4\varepsilon_0^2 n^2 h^2} = 2E_n$ | Negative when $U_\infty = 0$ |
| Total energy | $E_n = -\frac{m Z^2 e^4}{8\varepsilon_0^2 n^2 h^2} = -13.6\frac{Z^2}{n^2}\text{ eV}$ | $E_1 = -13.6\text{ eV}$ for H ($Z=1$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting mass dependence in exotic atoms (like $\mu$-mesons or positronium):**
   - **Wrong:** Automatically plugging $r_n = \frac{n^2}{Z} a_0$ and $E_n = -13.6\frac{Z^2}{n^2}\text{ eV}$ when the orbiting particle is not an electron.
   - **Right:** Check the mass $m$ in the formulas: $r_n \propto \frac{1}{m}$ and $E_n \propto m$ (while $v_n$ is independent of $m$). If $m = 208\,m_e$, the radius shrinks by $208$ and the energy magnitude multiplies by $208$.

2. **Thinking $K_n = -E_n$ still holds when the potential energy reference changes:**
   - **Wrong:** Assuming $K_n = -E_n$ and $U_n = 2E_n$ even when a problem sets $U_1 = 0$.
   - **Right:** $K_n = -E_n$ and $U_n = 2E_n$ are valid **only** when $U_\infty = 0$. If $U$ is shifted by a constant, $K_n$ stays unchanged while both $U_n$ and $E_n$ shift by that same constant.

3. **Confusing the $Z$-dependence of radius, speed, and energy:**
   - **Wrong:** Writing $r_n \propto Z n^2$ or $E_n \propto \frac{Z}{n^2}$.
   - **Right:** Stronger nuclear charge $+Ze$ pulls the electron closer ($r_n \propto \frac{n^2}{Z}$), makes it orbit faster ($v_n \propto \frac{Z}{n}$), and binds it much more tightly ($E_n \propto \frac{Z^2}{n^2}$).

---

## Quick Check (Try It Yourself)

1. **Orbit Scaling in $\text{Li}^{2+}$:** What is the radius of the $n = 3$ orbit of a doubly ionized lithium ion ($\text{Li}^{2+}$, $Z = 3$) in terms of the Bohr radius $a_0$?

<details>
<summary>Show Answer & Explanation</summary>

The radius of the $n$-th orbit in a hydrogen-like ion is given by:

$$r_n = \frac{n^2}{Z} a_0$$

For $\text{Li}^{2+}$, $Z = 3$, and for the given orbit, $n = 3$:

$$r_3 = \frac{3^2}{3} a_0 = 3a_0 \approx 1.587\text{ \AA}$$

</details>

2. **Speed Ratio:** Compare the orbital speed of an electron in the $n = 1$ orbit of $\text{He}^+$ ($Z = 2$) to that in the $n = 2$ orbit of hydrogen ($Z = 1$).

<details>
<summary>Show Answer & Explanation</summary>

Using $v_n = \frac{Z}{n} v_1$:

- For $\text{He}^+$ ($Z = 2, n = 1$): $v_{\text{He}^+} = \frac{2}{1} v_1 = 2v_1$
- For $\text{H}$ ($Z = 1, n = 2$): $v_{\text{H}} = \frac{1}{2} v_1$

Taking the ratio:

$$\frac{v_{\text{He}^+}}{v_{\text{H}}} = \frac{2v_1}{\frac{1}{2}v_1} = 4$$

The electron in the ground state of $\text{He}^+$ moves $4$ times faster.

</details>

3. **Energy Ratios in Hydrogen:** In the $n = 3$ orbit of a hydrogen atom (with $U_\infty = 0$), what are the values of total energy $E_3$, kinetic energy $K_3$, and potential energy $U_3$?

<details>
<summary>Show Answer & Explanation</summary>

For hydrogen ($Z = 1$) in the $n = 3$ orbit:

$$E_3 = -\frac{13.6}{3^2}\text{ eV} = -\frac{13.6}{9}\text{ eV} \approx -1.51\text{ eV}$$

Using $K_n = -E_n$ and $U_n = 2E_n$:

$$K_3 = +1.51\text{ eV}, \qquad U_3 = -3.02\text{ eV}$$

</details>

