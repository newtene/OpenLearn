## Introduction

Why do certain heavy elements like uranium and radium glow faintly in the dark, warm up their surroundings, and transform into completely different elements on their own without any heat, pressure, or chemical reaction? The answer lies inside the atomic nucleus, in a phenomenon called **radioactivity**. Understanding radioactive decay is essential not only for nuclear physics and JEE-level problem solving, but also for medical imaging, carbon dating, and nuclear energy.

Think of an unstable nucleus like an overcrowded, over-energized room where people are jostling too tightly. Eventually, the room sheds excess energy or ejects a small group of occupants so that everyone remaining can settle into a calmer, more stable arrangement. In the same way, an unstable nucleus spontaneously emits particles or high-energy photons to reach a more stable state.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic atomic notation ($_{Z}^{A}X$, where $Z$ is atomic number and $A$ is mass number), conservation of linear momentum and energy, Einstein's mass-energy equivalence ($\Delta E = \Delta m c^2$), and the motion of a charged particle in a perpendicular magnetic field ($r = mv / qB$).

---

## Discovery of Radioactivity and Nuclear Stability

Radioactivity was discovered by **Henry Becquerel** and later studied in detail by **Rutherford**. **Radioactivity** is the spontaneous emission of radiations ($\alpha$, $\beta$, and $\gamma$) from an unstable nucleus, and substances that exhibit this property are called **radioactive substances**.

In a typical radioactive decay, an unstable parent nucleus first emits an $\alpha$-particle or a $\beta$-particle. After this emission, the remaining daughter nucleus may still hold excess energy, so it can emit a $\gamma$-particle (photon) to settle into a more stable configuration.

Not all elements are naturally radioactive. Looking across the periodic table:

| Atomic Number Range ($Z$) | Stability Behavior |
| :--- | :--- |
| $Z = 1$ to $83$ | Generally stable (with only a few exceptions) |
| $Z = 84$ to $112$ | Unstable and show radioactivity |

---

## Properties of Alpha, Beta, Gamma, and Antiparticles

Before we examine how each decay changes a nucleus, let us get familiar with the particles involved. A key concept in beta decay is the **antiparticle**: one particle is called the antiparticle of another if, upon colliding, both can **annihilate** (completely destroy each other) and convert entirely into energy. For example:
- The **electron** ($-e$, mass $m_e$) and **positron** ($+e$, mass $m_e$) are antiparticles.
- The **neutrino** ($\nu$) and **antineutrino** ($\bar{\nu}$) are antiparticles.

The table below summarizes the core properties of the radiations emitted in radioactive decay:

| Radiation / Particle | Identity | Charge | Mass | Key Notes |
| :--- | :--- | :--- | :--- | :--- |
| $\alpha$-particle | Doubly charged helium nucleus ($_{2}^{4}\text{He}$) | $+2e$ | $\text{Mass of } _{2}^{4}\text{He atom} - 2m_e \approx 4m_p$ | Contains 2 protons and 2 neutrons |
| $\beta^{-}$-particle | Electron ($_{-1}^{0}e$ or $_{-1}^{0}\beta$) | $-e$ | $m_e$ | Emitted with an antineutrino ($\bar{\nu}$) |
| $\beta^{+}$-particle | Positron ($_{+1}^{0}e$ or $+_{1}^{0}\beta$) | $+e$ | $m_e$ | Antiparticle of electron; emitted with $\nu$ |
| $\gamma$-particle | Energetic photon | $0$ | Zero rest mass | Energy on the order of $\text{MeV}$ |

### Properties of Neutrinos ($\nu$) and Antineutrinos ($\bar{\nu}$)

Because neutrinos and antineutrinos carry no electric charge and barely interact with matter, they remained hidden until careful energy and momentum measurements revealed their presence. Their key properties are:
- **Rest mass and speed:** They have zero rest mass (or at most the mass equivalent of a few electron-volts) and travel at speed $c$ (or nearly $c$).
- **Charge:** They are electrically neutral (chargeless).
- **Spin:** They have a spin quantum number $s = \pm \frac{1}{2}$, which helps balance nuclear spin in beta decay (since $p$, $n$, and $e^{\pm}$ each have spin $\pm \frac{1}{2}$).
- **Penetration:** Unlike photons, they are not electromagnetic in nature, so a neutrino can pass unimpeded through vast amounts of matter.

---

## Alpha Decay

Very heavy nuclei specifically those with mass number **$A > 210$** have too many nucleons to remain stable and undergo **$\alpha$-decay**. When a parent nucleus $_{Z}^{A}X$ emits an $\alpha$-particle ($_{2}^{4}\text{He}$), its atomic number decreases by $2$ and its mass number decreases by $4$:

![Diagram showing an alpha particle being ejected from an atomic nucleus](assets/alpha-decay-svg.webp)
*Figure: An unstable heavy nucleus emits an alpha particle consisting of two protons and two neutrons.*

$$
_{Z}^{A}X \rightarrow _{Z-2}^{A-4}Y + _{2}^{4}\text{He} + Q
$$

### $Q$-Value Derivation for Alpha Decay

The **$Q$-value** of a decay is defined as the energy released during the process:

$$
Q = \text{Rest mass energy of reactants} - \text{Rest mass energy of products}
$$

This released energy appears as an increase in the kinetic energy of the products. In nuclear problems, tables give **atomic masses** (which include the electrons), so we must account for the electrons carefully. Let $M_X$, $M_Y$, and $M_{\text{He}}$ be the atomic masses of $_{Z}^{A}X$, $_{Z-2}^{A-4}Y$, and $_{2}^{4}\text{He}$, respectively.

Subtracting the electron masses from each neutral atom gives the bare nuclear masses:

$$
Q = \left[(M_X - Z m_e) - \left\{(M_Y - (Z - 2)m_e) + (M_{\text{He}} - 2m_e)\right\}\right]c^2
$$

Notice that the $Z m_e$ terms cancel out cleanly:

$$
Q = [M_X - M_Y - M_{\text{He}}]c^2
$$

Even if we track the actual electron distribution right after decay (where the daughter $Y$ initially retains $Z$ electrons with a $-2e$ charge and the $\alpha$-particle is a bare nucleus with $+2e$ charge), we still get $Q = [M_X - (M_Y + 2m_e) - (M_{\text{He}} - 2m_e)]c^2 = [M_X - M_Y - M_{\text{He}}]c^2$.

### Momentum and Kinetic Energy Partition

Imagine a stationary cannon firing a light cannonball: the cannon recoils backward slowly while the light ball shoots forward rapidly. Similarly, if the parent atom $X$ is initially at rest and no external forces act, total linear momentum must remain zero. Thus, the daughter nucleus $Y$ and the $\alpha$-particle fly apart in opposite directions with **equal magnitudes of momentum** ($p_\alpha = p_Y$):

$$
p_\alpha^2 = p_Y^2 \implies 2m_\alpha T_\alpha = 2m_Y T_Y \implies m_\alpha T_\alpha = m_Y T_Y
$$

Here $T$ denotes kinetic energy. Since the total released energy is shared as kinetic energy ($Q = T_\alpha + T_Y$), substituting $T_Y = \frac{m_\alpha}{m_Y}T_\alpha$ gives:

$$
T_\alpha = \left(\frac{m_Y}{m_\alpha + m_Y}\right)Q, \qquad T_Y = \left(\frac{m_\alpha}{m_\alpha + m_Y}\right)Q
$$

Approximating the nuclear masses as proportional to their mass numbers ($m_\alpha \propto 4$ and $m_Y \propto A - 4$):

$$
T_\alpha = \left(\frac{A - 4}{A}\right)Q, \qquad T_Y = \left(\frac{4}{A}\right)Q
$$

Because $A > 210$, the $\alpha$-particle carries away almost all of the released energy.

### Circular Paths in a Magnetic Field and Excited Daughter States

According to the two-body calculation above, every $\alpha$-particle emitted by a given parent nuclide should have the exact same kinetic energy $T_\alpha$. If we pass these $\alpha$-particles through a uniform magnetic field $B$ perpendicular to their velocity, they should all trace a circular path of a **single radius**:

$$
r = \frac{mv}{qB} = \frac{mv}{2eB} = \frac{\sqrt{2Km}}{2eB}
$$

However, **experimental observation** shows something surprising: $\alpha$-particles do not follow a single circle! Instead, they trace **several circular paths with discrete, fixed radii**. This proves that the kinetic energy of emitted $\alpha$-particles is **quantized** (discrete).

Why does this happen? Not all daughter nuclei are born in their ground state. Some are produced in an **excited state** $Y^*$, which subsequently drops to the ground state $Y$ by emitting a $\gamma$-photon of energy $E_\gamma$:

$$
X \rightarrow Y^* + \alpha + Q, \qquad Y^* \rightarrow Y + \gamma
$$

When a $\gamma$-photon of energy $E_\gamma$ is emitted, energy conservation becomes:

$$
Q = T_\alpha + T_Y + E_\gamma \implies T_\alpha + T_Y = Q - E_\gamma
$$

The remaining kinetic energy $(Q - E_\gamma)$ is shared between $\alpha$ and $Y$ in the same mass ratio:

$$
T_\alpha = \left(\frac{m_Y}{m_\alpha + m_Y}\right)(Q - E_\gamma), \qquad T_Y = \left(\frac{m_\alpha}{m_\alpha + m_Y}\right)(Q - E_\gamma)
$$

Because nuclear energy levels are quantized, $E_\gamma$ can take only specific discrete values producing discrete $\alpha$-particle kinetic energies and therefore multiple fixed circular radii in a magnetic field.

---

## Beta-Minus Decay ($\beta^-$ Decay)

A nucleus with an excess of neutrons achieves stability by converting a neutron into a proton inside the nucleus, emitting an electron ($_{-1}^{0}e$) and an antineutrino ($\bar{\nu}$):

$$
n \rightarrow p + _{-1}^{0}e + \bar{\nu}
$$

For the entire atom, the $\beta^-$-decay equation is:

$$
_{Z}^{A}X \rightarrow _{Z+1}^{A}Y + _{-1}^{0}e + \bar{\nu} + Q
$$

Notice that the mass number $A$ stays unchanged while the atomic number $Z$ increases by $1$.

### The Continuous Beta Energy Spectrum and Neutrinos

If $\beta^-$ decay only produced two particles (the daughter nucleus $Y$ and the electron $e^-$), momentum and energy conservation would give $T_e = \frac{m_Y}{m_e + m_Y}Q$. Since $m_e \ll m_Y$, the electron would carry away nearly all the energy ($T_e \approx Q$), and every emitted $\beta^-$-particle would have the same kinetic energy and the same circular radius in a perpendicular magnetic field.

![Continuous energy spectrum of electrons emitted in beta decay](assets/beta-spectrum.webp)
*Figure: Continuous energy distribution of beta particles, resulting from random energy sharing between the electron and antineutrino.*

Experimentally, however, $\beta^-$-particles trace circular paths of **continuously varying radii**, meaning their kinetic energy forms a **continuous spectrum** ranging from $0$ up to $Q$. To explain this continuous distribution (and to conserve spin quantum number), the **neutrino** ($\nu$) and **antineutrino** ($\bar{\nu}$) were introduced. Because the available energy $Q$ is shared randomly between the electron and the antineutrino, the electron can emerge with any kinetic energy from $0$ to $Q$.

### $Q$-Value Derivation for Beta-Minus Decay

Using atomic masses $M_X$ (for $_{Z}^{A}X$) and $M_Y$ (for $_{Z+1}^{A}Y$), and neglecting the negligible rest mass of the antineutrino:

$$
Q = \left[(M_X - Z m_e) - \left\{(M_Y - (Z + 1)m_e) + m_e\right\}\right]c^2
$$

Notice how $-(Z+1)m_e + m_e = -Z m_e$, so all electron masses cancel out:

$$
Q = [M_X - M_Y]c^2
$$

---

## Beta-Plus Decay ($\beta^+$ Decay)

When a nucleus has an excess of protons, a proton inside the nucleus can convert into a neutron, emitting a positron ($_{+1}^{0}e$) and a neutrino ($\nu$):

$$
p \rightarrow n + _{+1}^{0}e + \nu
$$

The overall atomic equation is:

$$
_{Z}^{A}X \rightarrow _{Z-1}^{A}Y + _{+1}^{0}e + \nu + Q
$$

Here, $A$ stays constant while $Z$ decreases by $1$. Unlike $\beta^-$ decay, **$\beta^+$ decay is a rare process**. Because a neutron is heavier than a proton, converting a proton into a neutron increases the mass and therefore *requires* energy. Thus, $\beta^+$ decay can only occur inside a nucleus where the proton can draw the required energy from the nucleus itself.

### $Q$-Value Derivation for Beta-Plus Decay

Using atomic masses $M_X$ (for $_{Z}^{A}X$) and $M_Y$ (for $_{Z-1}^{A}Y$):

$$
Q = \left[(M_X - Z m_e) - \left\{(M_Y - (Z - 1)m_e) + m_e\right\}\right]c^2
$$

Simplifying the electron terms gives $-(Z - 1)m_e + m_e = -Z m_e + 2m_e$, so two electron masses remain:

$$
Q = [M_X - M_Y - 2m_e]c^2
$$

This means $\beta^+$ decay is energetically possible ($Q > 0$) only if the parent atomic mass exceeds the daughter atomic mass by at least $2m_e$ (equivalent to $1.022\text{ MeV}$).

---

## K-Capture (Electron Capture)

**K-capture** is a rare process in which a proton-rich nucleus captures one of the atom's own innermost electrons from the **$K$-shell**. Inside the nucleus, a proton combines with this captured electron to form a neutron and emit a neutrino:

![Diagram illustrating K-shell electron capture by a proton in the nucleus](assets/electron-capture-svg.webp)
*Figure: The nucleus captures an inner-shell electron, converting a proton into a neutron and emitting a neutrino.*

$$
p + _{-1}^{0}e \rightarrow n + \nu
$$

Written in terms of neutral atoms, the reaction produces the daughter atom $Y$ along with **characteristic X-rays of $Y$** (emitted when an outer-shell electron drops down to fill the vacancy left in the $K$-shell):

$$
_{Z}^{A}X \rightarrow _{Z-1}^{A}Y + \nu + Q + \text{characteristic X-rays of } Y
$$

In terms of bare nuclei, the reaction is written as $_{Z}^{A}X + _{-1}^{0}e \rightarrow _{Z-1}^{A}Y + \nu$.

**Competition with $\beta^+$ decay:** Electron capture competes directly with positron emission because both decrease $Z$ by $1$ while keeping $A$ unchanged. In **heavy nuclides**, K-capture occurs more often than positron emission because the inner-shell electrons orbit relatively closer to the nucleus, allowing greater interaction.

---

## Gamma Decay and Attenuation

Just like electrons in an atom, protons and neutrons inside a nucleus can occupy **excited energy states** above the nuclear ground state. When an excited nucleus drops back to its ground state, it emits a high-energy photon typically on the order of several $\text{MeV}$ called a **gamma ray** ($\gamma$).

![Diagram showing an excited nucleus emitting a gamma-ray photon](assets/gamma-decay-svg.webp)
*Figure: An excited nucleus relaxes to a lower energy state by emitting a high-energy gamma photon.*

For example, $^{27}_{12}\text{Mg}$ first undergoes $\beta^-$ decay into an excited state of aluminium ($^{27}_{13}\text{Al}^*$), which then relaxes to the ground state by emitting a $\gamma$-photon:

$$
_{12}^{27}\text{Mg} \rightarrow _{13}^{27}\text{Al}^* + _{-1}^{0}e
$$

$$
_{13}^{27}\text{Al}^* \rightarrow _{13}^{27}\text{Al} + \gamma
$$

### Exponential Attenuation of Gamma Rays

When $\gamma$-rays pass through a solid slab of thickness $x$, photons are absorbed or scattered along the way, causing the beam intensity to decrease exponentially:

$$
I = I_0 e^{-\mu x}
$$

Here, $I_0$ is the incident intensity, $I$ is the transmitted intensity after thickness $x$, and $\mu$ is the **absorption coefficient**, which depends on the material of the slab.

---

## Worked Examples

### Example 1: $Q$-Value of Beta-Minus Decay of $^{19}\text{O}$

**Idea / Strategy:** Identify the decay as $\beta^-$ emission, where atomic electron masses cancel completely in the $Q$-value formula $Q = [m(^{19}\text{O}) - m(^{19}\text{F})]c^2$, and convert atomic mass units ($\text{u}$) to $\text{MeV}$ using $1\text{ u} = 931\text{ MeV}/c^2$.

**Problem:** Calculate the $Q$-value for the decay $^{19}\text{O} \rightarrow ^{19}\text{F} + e^{-} + \bar{\nu}$, given the atomic masses $m(^{19}\text{O}) = 19.003576\text{ u}$ and $m(^{19}\text{F}) = 18.998403\text{ u}$.

**Solution:**

1. Write the $Q$-value expression for $\beta^-$ decay:

$$
Q = [m(^{19}\text{O}) - m(^{19}\text{F})]c^2
$$

2. Substitute the given atomic masses:

$$
Q = [19.003576\text{ u} - 18.998403\text{ u}] \times 931\text{ MeV/u}
$$

$$
Q = (0.005173\text{ u}) \times (931\text{ MeV/u}) = 4.816\text{ MeV}
$$

---

### Example 2: $Q$-Value of Beta-Plus Decay of $^{25}\text{Al}$

**Idea / Strategy:** In $\beta^+$ decay, atomic masses do *not* cancel all electron masses we must subtract $2m_e c^2 = 2 \times 0.511\text{ MeV} = 1.022\text{ MeV}$ from the atomic mass difference.

**Problem:** Calculate the $Q$-value for the decay $^{25}\text{Al} \rightarrow ^{25}\text{Mg} + e^{+} + \nu$, given $m(^{25}\text{Al}) = 24.990432\text{ u}$, $m(^{25}\text{Mg}) = 24.985839\text{ u}$, and $m_e = 0.511\text{ MeV}/c^2$.

**Solution:**

1. Write the $Q$-value expression for $\beta^+$ decay:

$$
Q = [m(^{25}\text{Al}) - m(^{25}\text{Mg}) - 2m_e]c^2
$$

2. Compute the atomic mass difference in $\text{MeV}$:

$$
[24.990432\text{ u} - 24.985839\text{ u}] \times 931\text{ MeV/u} = (0.004593\text{ u}) \times (931\text{ MeV/u}) = 4.276\text{ MeV}
$$

3. Subtract $2m_e c^2 = 2 \times 0.511\text{ MeV} = 1.022\text{ MeV}$:

$$
Q = 4.276\text{ MeV} - 1.022\text{ MeV} = 3.254\text{ MeV}
$$

---

### Example 3: Kinetic Energy Partition in Alpha Decay with Gamma Emission

**Idea / Strategy:** When the daughter nucleus is left in an excited state and emits a $\gamma$-photon of energy $E_\gamma$, only the remaining energy $(Q - E_\gamma)$ is partitioned as kinetic energy between the $\alpha$-particle and the daughter nucleus in the ratio $(A-4):4$.

**Problem:** A parent nucleus of mass number $A = 212$ undergoes $\alpha$-decay with a total $Q$-value of $6.0\text{ MeV}$, leaving the daughter nucleus in an excited state that decays to the ground state by emitting a $0.7\text{ MeV}$ $\gamma$-photon. Find the kinetic energies $T_\alpha$ and $T_Y$.

**Solution:**

1. Find the total kinetic energy available to the $\alpha$-particle and daughter nucleus:

$$
T_\alpha + T_Y = Q - E_\gamma = 6.0\text{ MeV} - 0.7\text{ MeV} = 5.3\text{ MeV}
$$

2. Apply the kinetic energy partition formulas with $A = 212$:

$$
T_\alpha = \left(\frac{A - 4}{A}\right)(Q - E_\gamma) = \frac{208}{212} \times 5.3\text{ MeV} = 5.2\text{ MeV}
$$

$$
T_Y = \left(\frac{4}{A}\right)(Q - E_\gamma) = \frac{4}{212} \times 5.3\text{ MeV} = 0.1\text{ MeV}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| $\alpha$-decay $Q$-value | $Q = [M_X - M_Y - M_{\text{He}}]c^2$ | Energy released ($\text{MeV}$); $M$ are atomic masses |
| $\alpha$-particle KE | $T_\alpha = \left(\frac{A - 4}{A}\right)(Q - E_\gamma)$ | Kinetic energy of $\alpha$-particle ($\text{MeV}$) |
| Daughter recoil KE ($\alpha$-decay) | $T_Y = \left(\frac{4}{A}\right)(Q - E_\gamma)$ | Recoil kinetic energy of daughter ($\text{MeV}$) |
| $\alpha$-particle magnetic radius | $r = \frac{mv}{2eB} = \frac{\sqrt{2Km}}{2eB}$ | Radius in perpendicular magnetic field $B$ ($\text{m}$) |
| $\beta^{-}$-decay $Q$-value | $Q = [M_X - M_Y]c^2$ | Energy released ($\text{MeV}$); $M$ are atomic masses |
| $\beta^{+}$-decay $Q$-value | $Q = [M_X - M_Y - 2m_e]c^2$ | Energy released ($\text{MeV}$); $2m_e c^2 \approx 1.022\text{ MeV}$ |
| $\gamma$-ray attenuation | $I = I_0 e^{-\mu x}$ | Transmitted intensity through slab of thickness $x$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $2m_e$ term in $\beta^+$ decay $Q$-values:**
   - **Wrong:** Using $Q = [M_X - M_Y]c^2$ for $\beta^+$ decay just like $\beta^-$ decay.
   - **Right:** Always use $Q = [M_X - M_Y - 2m_e]c^2$ when working with neutral atomic masses, because the daughter atom has one fewer orbital electron while a positron of mass $m_e$ is created.

2. **Confusing neutrino ($\nu$) and antineutrino ($\bar{\nu}$):**
   - **Wrong:** Writing $\nu$ in $\beta^-$ decay or $\bar{\nu}$ in $\beta^+$ decay.
   - **Right:** Whenever a neutron is *produced* ($p \rightarrow n + e^+ + \nu$ or $p + e^- \rightarrow n + \nu$), a **neutrino** ($\nu$) is emitted. Whenever a neutron is *converted into a proton* ($n \rightarrow p + e^- + \bar{\nu}$), an **antineutrino** ($\bar{\nu}$) is emitted.

3. **Assuming $\alpha$-particles always have a single energy:**
   - **Wrong:** Thinking $T_\alpha$ is always $\frac{A-4}{A}Q$ for every $\alpha$ emitted by a nuclide.
   - **Right:** Daughter nuclei can be formed in excited states, emitting $\gamma$-photons of energy $E_\gamma$. In that case, $T_\alpha = \frac{A-4}{A}(Q - E_\gamma)$, giving multiple discrete circular radii in a magnetic field.

---

## Quick Check (Try It Yourself)

1. Why do $\beta^-$-particles emitted from a radioactive sample follow a continuous range of circular radii in a uniform perpendicular magnetic field, whereas $\alpha$-particles follow only discrete, fixed radii?

<details>
<summary>Show Answer & Explanation</summary>

In $\beta^-$ decay, the available energy $Q$ is shared randomly among three products (daughter nucleus, electron, and antineutrino $\bar{\nu}$), so the electron can take any kinetic energy from $0$ to $Q$, producing a continuous range of radii in a magnetic field. In $\alpha$-decay, energy is shared between two massive bodies ($\alpha$ and $Y$) plus any discrete $\gamma$-photon energy $E_\gamma$ from quantized nuclear transitions, so $T_\alpha$ takes only discrete values and produces discrete radii.

</details>

2. Why does K-capture occur more frequently than positron ($\beta^+$) emission in heavy nuclides?

<details>
<summary>Show Answer & Explanation</summary>

In heavy nuclides, the inner $K$-shell electrons are relatively closer to the nucleus, which increases the probability of interaction between a nuclear proton and a $K$-shell electron ($p + e^- \rightarrow n + \nu$).

</details>

3. A $\gamma$-ray beam of initial intensity $I_0$ passes through a slab of thickness $x$ with absorption coefficient $\mu$. What happens to the transmitted intensity if the slab thickness is doubled to $2x$?

<details>
<summary>Show Answer & Explanation</summary>

Using $I = I_0 e^{-\mu x}$, doubling the thickness to $2x$ gives:

$$I' = I_0 e^{-\mu (2x)} = I_0 \left(e^{-\mu x}\right)^2 = \frac{I^2}{I_0}$$

The transmitted intensity drops by the square of the original attenuation factor $e^{-\mu x}$.

</details>

