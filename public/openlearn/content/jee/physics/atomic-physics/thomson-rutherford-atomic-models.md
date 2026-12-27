# Thomson and Rutherford Atomic Models

## Introduction

Before we can understand how atoms emit light, form chemical bonds, or power modern electronics, we have to answer a fundamental question: **what does an atom look like on the inside?** For a long time, atoms were thought to be indivisible solid spheres. The discovery of the electron shattered that picture and sparked a race to build the first working model of atomic structure.

Think of the shift between the two models in this lesson like two ways of organizing a city:

- **Thomson's model** imagines the atom as a soft, positively charged "fruit cake" or "plum pudding" with tiny negatively charged electrons scattered throughout it like raisins.
- **Rutherford's model** replaces that uniform cake with a **miniature solar system**: almost all the mass and all the positive charge sit in a tiny, dense central "sun" (the nucleus), while lightweight electrons orbit through mostly empty space around it.

To follow the derivations in this lesson comfortably, you only need two basic ideas from mechanics and electrostatics:

- **Centripetal force** for circular motion of speed $v$ and radius $r$: $F_c = \frac{mv^2}{r}$.
- **Coulomb's law** for the electrostatic force between charges $q_1$ and $q_2$ separated by distance $r$: $F = \frac{k q_1 q_2}{r^2}$, where $k = \frac{1}{4\pi\varepsilon_0}$, and the corresponding electrostatic potential energy $U = \frac{k q_1 q_2}{r}$ (taking zero potential energy at infinite separation).

---

## Thomson's Atomic Model

### Discovery of the Electron

At the end of the nineteenth century, experiments with **gas discharge tubes** revealed mysterious rays traveling from the negative electrode (cathode) to the positive electrode (anode). J.J. Thomson played a pivotal role in studying these **cathode rays** and demonstrating that they consist of negatively charged particles what we now call **electrons**.

![Diagram of J.J. Thomson's cathode ray tube experiment showing cathode rays deflected by an electric field](content/jee/chemistry/structure-of-atom/assets/thomson-em-experiment.webp)
*Figure: J.J. Thomson's cathode ray tube setup, showing the cathode, anode slits, deflecting electric-field plates, and the deflected path of the negatively charged cathode ray beam.*

Because ordinary atoms are electrically neutral, the existence of negatively charged electrons inside matter meant there had to be an equal amount of positive charge balancing them out.

### The Plum Pudding Model

To explain how negative electrons and positive charge coexist inside a neutral atom, J.J. Thomson proposed the **plum pudding model**. In this picture:

![Diagram of Thomson's plum pudding atomic model with negative electrons distributed inside a positively charged sphere](content/jee/chemistry/structure-of-atom/assets/thomson-plum-pudding.webp)
*Figure: Thomson's plum pudding model depicting negatively charged electrons embedded throughout a uniform, positively charged spherical region.*

- An atom is a **positively charged lump of matter** (a uniform sphere of positive charge).
- Negatively charged **electrons are embedded** inside this positively charged matter, much like **raisins in a fruit cake** (or plums in a pudding).

Thomson's idea was taken seriously because it offered a simple, intuitive way to make an atom electrically neutral. However, subsequent experiments showed that the real atom is organized very differently.

---

## Rutherford's Nuclear Atom

### The Central Nucleus and Planetary Orbits

Rutherford proposed a radically different structure for the atom:

![Diagram of Rutherford's nuclear atomic model showing a central nucleus and orbiting electrons](content/jee/physics/nuclear-physics/assets/rutherford-atom-model.webp)
*Figure: Rutherford's planetary model of the atom, illustrating a small, dense central nucleus surrounded by electrons moving in circular orbits.*

- **All the positive charge** and **nearly all the mass** of the atom are concentrated in a **very small volume at the center**, called the **nucleus**.
- The **electrons move in circular orbits** around the nucleus, much like planets orbiting the Sun.

Why don't the electrons simply fly off in a straight line? Just as gravity keeps planets in orbit around the Sun, the **electrostatic attraction** between the positively charged nucleus and the negatively charged electron provides the inward **centripetal force** required for circular motion.

### Centripetal Force Balance and Orbital Speed

Consider a single electron of mass $m$ and charge $-e$ moving at speed $v$ in a circular orbit of radius $r$ around a nucleus of positive charge $+Ze$ (where $Z$ is the atomic number).

The inward electrostatic force between the nucleus and the electron must equal the required centripetal force:

$$
\frac{mv^2}{r} = \frac{kZe^2}{r^2}
$$

where $k = \frac{1}{4\pi\varepsilon_0}$.

We can solve this directly for the electron's orbital speed $v$ by multiplying both sides by $\frac{r}{m}$:

$$
v^2 = \frac{kZe^2}{mr}
$$

Taking the square root gives:

$$
v = \sqrt{\frac{kZe^2}{mr}} = \sqrt{\frac{Ze^2}{4\pi\varepsilon_0 m r}}
$$

Notice the physical intuition here: the closer the electron is to the nucleus (smaller $r$), the stronger the electrostatic pull, so the faster the electron must move to stay in a circular orbit.

### Kinetic, Potential, and Total Energy

To understand why Rutherford's atom is a **bound system** and why it runs into trouble under classical physics we need to find the electron's total mechanical energy $E = PE + KE$.

**Step 1: Kinetic Energy ($KE$)**

From the centripetal force balance $\frac{mv^2}{r} = \frac{kZe^2}{r^2}$, multiply both sides by $\frac{r}{2}$:

$$
KE = \frac{1}{2}mv^2 = \frac{kZe^2}{2r}
$$

Kinetic energy is always positive.

**Step 2: Potential Energy ($PE$)**

Taking the potential energy to be zero when the electron is infinitely far from the nucleus ($r \to \infty$), the electrostatic potential energy between $+Ze$ and $-e$ at separation $r$ is:

$$
PE = -\frac{kZe^2}{r}
$$

Potential energy is negative because the force is attractive you would have to do positive work to pull the electron away to infinity.

**Step 3: Total Energy ($E$)**

Adding the potential energy and kinetic energy together:

$$
E = PE + KE = -\frac{kZe^2}{r} + \frac{kZe^2}{2r}
$$

$$
E = -\frac{kZe^2}{2r}
$$

Look closely at the three energy expressions:

- $KE = +\frac{kZe^2}{2r}$
- $PE = -\frac{kZe^2}{r}$
- $E = -\frac{kZe^2}{2r}$

This gives two very useful relationships for any circular orbit under an inverse-square force:

$$
KE = -E \qquad \text{and} \qquad PE = 2E
$$

Because $E$ is negative, the electron is bound to the nucleus. And notice what happens if $E$ decreases (becomes *more* negative): the denominator $r$ must **decrease**, meaning the electron moves closer to the nucleus.

### Comparing Thomson's and Rutherford's Models

| Feature | Thomson's Plum Pudding Model | Rutherford's Nuclear Model |
| :--- | :--- | :--- |
| **Distribution of positive charge** | Spread throughout the entire atom as a positively charged lump of matter | Concentrated in a tiny central nucleus |
| **Distribution of mass** | Spread uniformly across the positively charged matter | Nearly all mass concentrated in the central nucleus |
| **State of electrons** | Embedded inside the positive matter like raisins in a fruit cake | Moving in circular orbits around the nucleus like planets around the Sun |
| **Holding mechanism** | Electrostatic balance inside the positive sphere | Electrostatic attraction provides centripetal force $\frac{mv^2}{r} = \frac{kZe^2}{r^2}$ |

---

## Classical Defects of Rutherford's Model

Although Rutherford's nuclear model was strongly supported by experimental evidence for the existence of the nucleus, it is inconsistent with **classical physics**. Specifically, the model suffers from **two major defects**.

```mermaid
flowchart TD
    A["Electron in circular orbit"] --> B["Centripetal acceleration (a = v^2 / r)"]
    B --> C["Classical EM theory: accelerating charge radiates energy continuously"]
    C --> D["Total energy E decreases (becomes more negative)"]
    D --> E["Orbital radius r shrinks continuously"]
    E --> F["Defect 1: Electron spirals into nucleus in a fraction of a second (Atom unstable)"]
    E --> G["Defect 2: Revolution frequency changes continuously -> Continuous spectrum"]
```

### Defect 1: Stability of the Atom

An electron moving in a circular orbit around a nucleus is **continuously accelerating** (because the direction of its velocity is constantly changing toward the center). According to **classical electromagnetic theory**, an accelerating charged particle must emit electromagnetic radiation continuously and thereby **lose energy**.

As the electron loses energy, its total energy $E = -\frac{kZe^2}{2r}$ becomes more negative, which forces the orbital radius $r$ to **decrease**. Consequently, the electron should follow a tightening spiral and **collapse into the nucleus in a fraction of a second**.

Yet real atoms are completely stable and do not collapse. In 1913, Niels Bohr resolved this paradox using quantum theory.

### Defect 2: Explanation of Line Spectra

In Rutherford's model, as the electron loses energy and its orbital radius $r$ changes continuously, its **frequency of revolution** must also change continuously.

![Comparison of a continuous spectrum, an emission line spectrum, and an absorption line spectrum](assets/continuous-vs-line-spectra.webp)
*Figure: Comparison of a continuous spectrum, discrete bright emission lines, and dark absorption lines, illustrating the sharp spectral lines that Rutherford's classical model could not explain.*

Because a classically radiating charge emits electromagnetic waves at its frequency of revolution, a continuously changing orbital frequency means the electron would radiate electromagnetic waves of **all frequencies**. In other words, the emitted spectrum would be **continuous** in nature.

Experimentally, however, atomic spectra are **not continuous** atoms emit light only at sharp, discrete wavelengths, forming **line spectra**. Rutherford's classical model cannot explain why only specific lines appear.

---

## Worked Examples

### Example 1: Orbital Speed as a Function of Radius

An electron rotates in a circle around a nucleus with positive charge $Ze$. How is the electron's velocity related to the radius of its orbit?

**Idea / Strategy:**  
The electrostatic attraction between the nucleus ($+Ze$) and the electron ($-e$) provides the inward centripetal force needed for circular motion. Equate the two forces and solve for $v$.

**Solution:**  
The electrostatic force on the electron due to the nucleus is:

$$
F_{\text{elec}} = \frac{1}{4\pi\varepsilon_0} \frac{(Ze)(e)}{r^2} = \frac{Ze^2}{4\pi\varepsilon_0 r^2}
$$

This force provides the required centripetal force $\frac{mv^2}{r}$:

$$
\frac{1}{4\pi\varepsilon_0} \frac{Ze^2}{r^2} = \frac{mv^2}{r}
$$

Multiply both sides by $\frac{r}{m}$:

$$
v^2 = \frac{Ze^2}{4\pi\varepsilon_0 m r}
$$

Taking the positive square root for speed:

$$
v = \sqrt{\frac{Ze^2}{4\pi\varepsilon_0 m r}}
$$

Thus, the electron's speed is inversely proportional to the square root of the orbital radius ($v \propto \frac{1}{\sqrt{r}}$).

---

### Example 2: Finding Potential and Total Energy from Kinetic Energy

In a Rutherford-type nuclear atom, an electron moves in a circular orbit around a nucleus and has a kinetic energy of $13.6\text{ eV}$. Find its (a) potential energy and (b) total energy in this orbit.

**Idea / Strategy:**  
Use the standard circular-orbit relationships derived from the force balance: $KE = \frac{kZe^2}{2r}$, $PE = -\frac{kZe^2}{r}$, and $E = -\frac{kZe^2}{2r}$. That means $PE = -2\,KE$ and $E = -KE$.

**Solution:**  
Given $KE = 13.6\text{ eV}$:

**(a) Potential Energy:**

$$
PE = -2\,KE = -2(13.6\text{ eV}) = -27.2\text{ eV}
$$

**(b) Total Energy:**

$$
E = PE + KE = -27.2\text{ eV} + 13.6\text{ eV} = -13.6\text{ eV}
$$

(Alternatively, $E = -KE = -13.6\text{ eV}$.)

---

### Example 3: Effect of Changing Orbital Radius on Speed and Energy

Suppose an electron in a circular orbit of radius $r$ around a nucleus of charge $+Ze$ is moved to a larger circular orbit of radius $4r$. By what factor do its (a) orbital speed, (b) kinetic energy, and (c) total energy magnitude change?

**Idea / Strategy:**  
Write the scaling dependencies on $r$ from the Rutherford orbit equations: $v \propto r^{-1/2}$, $KE \propto r^{-1}$, and $|E| \propto r^{-1}$.

**Solution:**  
Let the initial radius be $r_1 = r$ and the new radius be $r_2 = 4r$.

**(a) Orbital Speed:**  
Since $v = \sqrt{\frac{kZe^2}{mr}}$, we have $v \propto \frac{1}{\sqrt{r}}$:

$$
\frac{v_2}{v_1} = \sqrt{\frac{r_1}{r_2}} = \sqrt{\frac{r}{4r}} = \frac{1}{2}
$$

The orbital speed becomes **half** its original value.

**(b) Kinetic Energy:**  
Since $KE = \frac{kZe^2}{2r}$, we have $KE \propto \frac{1}{r}$:

$$
\frac{KE_2}{KE_1} = \frac{r_1}{r_2} = \frac{r}{4r} = \frac{1}{4}
$$

The kinetic energy becomes **one-fourth** its original value.

**(c) Total Energy Magnitude:**  
Since $E = -\frac{kZe^2}{2r}$, the magnitude $|E| \propto \frac{1}{r}$:

$$
\frac{|E_2|}{|E_1|} = \frac{r_1}{r_2} = \frac{1}{4}
$$

The magnitude of the total energy becomes **one-fourth** its original value (meaning $E$ itself increases from $E_1$ to $\frac{E_1}{4}$, becoming less negative).

---

### Example 4: Frequency of Revolution and Continuous Spectrum

Derive an expression for the frequency of revolution $f$ of an electron in a circular orbit of radius $r$ around a nucleus of charge $+Ze$, and explain how this leads to the second classical defect of Rutherford's model.

**Idea / Strategy:**  
Frequency of revolution is $f = \frac{v}{2\pi r}$ (number of revolutions per second). Substitute $v = \sqrt{\frac{kZe^2}{mr}}$ to express $f$ in terms of $r$.

**Solution:**  
From the centripetal force balance, the orbital speed is:

$$
v = \sqrt{\frac{kZe^2}{mr}}
$$

The frequency of revolution is:

$$
f = \frac{v}{2\pi r} = \frac{1}{2\pi r} \sqrt{\frac{kZe^2}{mr}} = \frac{1}{2\pi} \sqrt{\frac{kZe^2}{mr^3}}
$$

Thus, $f \propto r^{-3/2}$.

**Connection to the Continuous Spectrum Defect:**  
According to classical electromagnetic theory, an accelerating electron continuously radiates energy, causing $r$ to decrease continuously. Because $f \propto r^{-3/2}$, the revolution frequency $f$ increases continuously as $r$ shrinks. Since the emitted radiation has the same frequency as the electron's revolution, the atom would emit **all frequencies continuously** producing a continuous spectrum rather than the discrete line spectra observed in experiments.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Centripetal force balance** | $\frac{mv^2}{r} = \frac{kZe^2}{r^2}$ | $k = \frac{1}{4\pi\varepsilon_0}$; $Z$ = atomic number |
| **Orbital speed** | $v = \sqrt{\frac{kZe^2}{mr}}$ | Inversely proportional to $\sqrt{r}$ |
| **Kinetic energy ($KE$)** | $KE = \frac{kZe^2}{2r}$ | Always positive; $KE = -E$ |
| **Potential energy ($PE$)** | $PE = -\frac{kZe^2}{r}$ | Zero reference at $r \to \infty$; $PE = 2E$ |
| **Total energy ($E$)** | $E = PE + KE = -\frac{kZe^2}{2r}$ | Negative for a bound electron |
| **Frequency of revolution ($f$)** | $f = \frac{1}{2\pi}\sqrt{\frac{kZe^2}{mr^3}}$ | Proportional to $r^{-3/2}$ |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing "energy decreases" with "radius increases" when $E$ is negative.**  
  - *Wrong:* Thinking that when a radiating electron loses energy, its orbital radius $r$ increases because $E \propto \frac{1}{r}$.  
  - *Right:* $E = -\frac{kZe^2}{2r}$ is **negative**. Losing energy means $E$ becomes *more negative* (larger magnitude $|E|$), which means $r$ **decreases** and the electron spirals inward.

- **Trap 2: Forgetting the factor of $2$ and the minus sign between $KE$, $PE$, and $E$.**  
  - *Wrong:* Writing $PE = -\frac{kZe^2}{2r}$ or assuming $E = +KE$.  
  - *Right:* $PE = -\frac{kZe^2}{r}$ (no factor of $2$ in the denominator), while $KE = +\frac{kZe^2}{2r}$ and $E = -\frac{kZe^2}{2r}$. Always check that $KE : PE : E = 1 : -2 : -1$.

- **Trap 3: Mixing up $r^2$ in force with $r$ in energy.**  
  - *Wrong:* Writing $E = -\frac{kZe^2}{2r^2}$.  
  - *Right:* Electrostatic force falls off as $\frac{1}{r^2}$, but energy (force $\times$ distance) falls off as $\frac{1}{r}$.

---

## Quick Check (Try It Yourself)

1. **Thomson's Model:** How did J.J. Thomson discover the electron, and how are positive and negative charges arranged in his plum pudding model?

<details>
<summary>Show Answer & Explanation</summary>

Thomson discovered the electron by studying **cathode rays** in a **gas discharge tube**. In his **plum pudding model**, the atom is a positively charged lump of matter with negatively charged electrons embedded inside it like raisins in a fruit cake.

</details>

2. **Energy Ratios:** If the total energy of an electron in a circular orbit around a nucleus is $-3.4\text{ eV}$, what are its kinetic energy and potential energy?

<details>
<summary>Show Answer & Explanation</summary>

Using $KE = -E$ and $PE = 2E$:

$$
KE = -(-3.4\text{ eV}) = +3.4\text{ eV}
$$

$$
PE = 2(-3.4\text{ eV}) = -6.8\text{ eV}
$$

</details>

3. **Classical Collapse:** Why does classical electromagnetic theory predict that a Rutherford atom should emit a continuous spectrum instead of a line spectrum?

<details>
<summary>Show Answer & Explanation</summary>

An orbiting electron is accelerating, so classical electromagnetic theory predicts it radiates energy continuously. As it loses energy, its orbital radius $r$ shrinks continuously, causing its frequency of revolution ($f \propto r^{-3/2}$) to change continuously. Because it radiates at its revolution frequency, it would emit electromagnetic waves of all frequencies, producing a **continuous spectrum** rather than discrete line spectra.

</details>

