---
deckId: "jee-physics-nuclear-physics-radioactive-decay-alpha-beta-gamma-deck-01"
lessonId: "jee-physics-nuclear-physics-radioactive-decay-alpha-beta-gamma"
title: "Radioactivity Fundamentals and Alpha Decay"
subject: "Physics"
chapter: "Nuclear Physics"
description: "Covers discovery of radioactivity, nuclear stability range, particle properties, alpha decay Q-value, and kinetic energy partition."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radioactivity, discovery, stability]
- **Source:** lesson notes section "Discovery of Radioactivity and Nuclear Stability"

**Front:** What is radioactivity, and which scientist is credited with its initial discovery?

**Hint:** Think about uranium salts and Becquerel rays.

**Solution:**
**Answer:** Radioactivity is the spontaneous emission of radiations ($\alpha$, $\beta$, and $\gamma$) from an unstable nucleus. It was discovered by **Henry Becquerel** and studied further by Rutherford.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [stability, atomic-number, nuclear-physics]
- **Source:** lesson notes table in section "Discovery of Radioactivity and Nuclear Stability"

**Front:** Across the periodic table, which atomic number range ($Z$) corresponds to naturally radioactive unstable nuclei?

**Hint:** Stable nuclei generally have $Z$ below 83.

**Solution:**
**Answer:** Nuclei with atomic numbers from **$Z = 84$ to $112$** are generally unstable and exhibit natural radioactivity, whereas $Z = 1$ to $83$ are mostly stable.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [antiparticles, annihilation, beta-decay]
- **Source:** lesson notes section "Properties of Alpha, Beta, Gamma, and Antiparticles"

**Front:** What is the physical definition of an antiparticle pair, and what happens when they collide?

**Hint:** Think about mass-energy conversion upon mutual destruction.

**Solution:**
**Answer:** An antiparticle has the same mass and spin as its partner but opposite electric charge. Upon colliding, both particles **annihilate** (destroy each other completely) and convert entirely into energy (photons).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [alpha-decay, nuclear-reaction, mass-number]
- **Source:** lesson notes section "Alpha Decay"

**Front:** Write the general nuclear reaction equation for the alpha decay of a parent nucleus $_{Z}^{A}X$.

**Hint:** An alpha particle is a helium nucleus $_{2}^{4}\text{He}$.

**Solution:**
**Answer:** 
$$_{Z}^{A}X \rightarrow _{Z-2}^{A-4}Y + _{2}^{4}\text{He} + Q$$
The atomic number decreases by $2$ and mass number decreases by $4$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [alpha-decay, q-value, atomic-mass]
- **Source:** lesson notes section "$Q$-Value Derivation for Alpha Decay"

**Front:** Write the formula for the $Q$-value of an alpha decay in terms of neutral atomic masses $M_X$, $M_Y$, and $M_{\text{He}}$.

**Hint:** Orbital electron masses cancel out during subtraction of neutral atoms.

**Solution:**
**Answer:** 
$$Q = [M_X - M_Y - M_{\text{He}}]c^2$$
where $M_X, M_Y,$ and $M_{\text{He}}$ are the atomic masses of the parent, daughter, and helium atom respectively.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [alpha-decay, momentum, kinetic-energy]
- **Source:** lesson notes section "Momentum and Kinetic Energy Partition"

**Front:** Derive the kinetic energy $T_\alpha$ carried by an alpha particle in terms of $Q$ and mass number $A$, assuming the parent nucleus is at rest.

**Hint:** Use conservation of linear momentum ($p_\alpha = p_Y$) and $T = \frac{p^2}{2m}$.

**Solution:**
**Answer:** 
1. Momentum conservation: $m_\alpha T_\alpha = m_Y T_Y$.
2. Total energy $Q = T_\alpha + T_Y$. Substituting $T_Y = \frac{m_\alpha}{m_Y}T_\alpha$ and approximating $m_\alpha \propto 4, m_Y \propto A-4$:
$$T_\alpha = \left(\frac{A - 4}{A}\right)Q$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [alpha-decay, daughter-recoil, kinetic-energy]
- **Source:** lesson notes section "Momentum and Kinetic Energy Partition"

**Front:** Derive the recoil kinetic energy $T_Y$ of the daughter nucleus in alpha decay in terms of $Q$ and mass number $A$.

**Hint:** Use the mass ratio from momentum conservation.

**Solution:**
**Answer:** 
1. From $m_\alpha T_\alpha = m_Y T_Y$ and $T_\alpha + T_Y = Q$, solve for $T_Y$:
$$T_Y = \left(\frac{m_\alpha}{m_\alpha + m_Y}\right)Q$$
2. Using proportional mass numbers ($m_\alpha = 4, m_Y = A-4$):
$$T_Y = \left(\frac{4}{A}\right)Q$$

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [alpha-decay, heavy-nuclei, energy-partition]
- **Source:** lesson notes section "Momentum and Kinetic Energy Partition"

**Front:** For a heavy parent nucleus with $A = 220$ undergoing alpha decay with $Q = 8\text{ MeV}$, approximately what kinetic energy does the alpha particle receive?

**Hint:** Calculate $\frac{A-4}{A} \times Q$.

**Solution:**
**Answer:** 
1. Fraction of energy to alpha: $\frac{220 - 4}{220} = \frac{216}{220}$.
2. $T_\alpha = \frac{216}{220} \times 8\text{ MeV} \approx 7.85\text{ MeV}$. The alpha particle carries almost all the released energy.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [alpha-decay, energy-levels, excited-state]
- **Source:** lesson notes section "Circular Paths in a Magnetic Field and Excited Daughter States"

**Front:** Why do alpha particles from a given radioactive source trace multiple discrete circular radii in a magnetic field instead of a single radius?

**Hint:** Think about daughter nuclei being born in excited energy states.

**Solution:**
**Answer:** Some daughter nuclei are produced in quantized excited states $Y^*$, emitting a $\gamma$-photon of energy $E_\gamma$. This leaves kinetic energy $Q - E_\gamma$ for the alpha particle, producing discrete values of $T_\alpha$ and discrete magnetic radii.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [alpha-decay, gamma-emission, energy-calculation]
- **Source:** lesson notes section "Circular Paths in a Magnetic Field and Excited Daughter States" and Example 3

**Front:** If a parent nucleus undergoes alpha decay with $Q = 6.5\text{ MeV}$, but the daughter is left in an excited state and emits a $0.5\text{ MeV}$ gamma ray, what is the available kinetic energy shared between the alpha particle and daughter?

**Hint:** Subtract the gamma photon energy from the total $Q$-value.

**Solution:**
**Answer:** 
1. Available KE = $Q - E_\gamma$.
2. Kinetic Energy = $6.5\text{ MeV} - 0.5\text{ MeV} = 6.0\text{ MeV}$. The alpha particle gets $\frac{A-4}{A} \times 6.0\text{ MeV}$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [alpha-decay, nuclear-structure, assets]
- **Source:** lesson notes section "Alpha Decay" and `assets/alpha-decay-svg.webp`

**Front:** Describe the structural change in a nucleus during alpha decay and name the associated asset diagram.

**Hint:** A helium nucleus is ejected from a heavy parent.

**Solution:**
**Answer:** An unstable heavy nucleus sheds 2 protons and 2 neutrons bundled as a helium-4 nucleus ($_{2}^{4}\text{He}$). This is illustrated in `assets/alpha-decay-svg.webp`.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [magnetic-field, alpha-particle, radius]
- **Source:** lesson notes section "Circular Paths in a Magnetic Field and Excited Daughter States"

**Front:** Write the formula for the radius $r$ of an alpha particle of kinetic energy $K$ moving perpendicular to a uniform magnetic field $B$.

**Hint:** Use $r = \frac{mv}{qB}$ with $q = 2e$ and $mv = \sqrt{2Km}$.

**Solution:**
**Answer:** 
$$r = \frac{\sqrt{2Km_\alpha}}{2eB}$$
where $m_\alpha$ is the mass of the alpha particle and $2e$ is its charge.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [neutrino, antineutrino, properties]
- **Source:** lesson notes section "Properties of Neutrinos ($\nu$) and Antineutrinos ($\bar{\nu}$)"

**Front:** State three key properties of neutrinos and antineutrinos ($\nu$ and $\bar{\nu}$).

**Hint:** Think about mass, electric charge, and penetration through matter.

**Solution:**
**Answer:** 
1. They have zero rest mass (or extremely small rest mass) and travel near speed $c$.
2. They are electrically neutral (chargeless).
3. They have spin $s = \pm \frac{1}{2}$ and extremely high penetrating power.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radiations, properties, table]
- **Source:** lesson notes section "Properties of Alpha, Beta, Gamma, and Antiparticles"

**Front:** What is the exact physical identity, charge, and mass of a $\beta^-$-particle?

**Hint:** It is an ordinary subatomic particle emitted from the nucleus during neutron conversion.

**Solution:**
**Answer:** A $\beta^-$-particle is an **electron** ($_{-1}^{0}e$), with charge $-e$ and rest mass $m_e$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radiations, positron, antimatter]
- **Source:** lesson notes section "Properties of Alpha, Beta, Gamma, and Antiparticles"

**Front:** What is the physical identity, charge, and mass of a $\beta^+$-particle (positron)?

**Hint:** It is the antiparticle of the electron.

**Solution:**
**Answer:** A $\beta^+$-particle is a **positron** ($_{+1}^{0}e$), carrying charge $+e$ and having the same rest mass $m_e$ as an electron.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [neutrino, spin, conservation]
- **Source:** lesson notes section "Properties of Neutrinos ($\nu$) and Antineutrinos ($\bar{\nu}$)"

**Front:** Why were neutrinos and antineutrinos hypothesized to exist in beta decay?

**Hint:** Consider conservation of energy, linear momentum, and angular momentum (spin).

**Solution:**
**Answer:** Without them, the continuous beta spectrum would violate energy/momentum conservation, and nuclear spin changes during beta decay would violate angular momentum conservation.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [alpha-decay, nucleus, mass-number]
- **Source:** lesson notes section "Alpha Decay"

**Front:** If a nucleus $_{88}^{226}\text{Ra}$ emits an alpha particle, what are the atomic number $Z$ and mass number $A$ of the daughter nucleus?

**Hint:** Subtract 2 from $Z$ and 4 from $A$.

**Solution:**
**Answer:** 
1. New atomic number $Z' = 88 - 2 = 86$ (Radon, Rn).
2. New mass number $A' = 226 - 4 = 222$.
Daughter nucleus is $_{86}^{222}\text{Rn}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [alpha-decay, atomic-mass, q-value]
- **Source:** lesson notes section "$Q$-Value Derivation for Alpha Decay"

**Front:** In calculating alpha decay $Q$-values, why do atomic masses $M_X, M_Y, M_{\text{He}}$ work correctly even though alpha particles are bare helium nuclei?

**Hint:** Count the number of orbital electrons in neutral atoms.

**Solution:**
**Answer:** Neutral parent $X$ has $Z$ electrons. Neutral daughter $Y$ has $(Z-2)$ and neutral He has $2$ electrons. $(Z-2) + 2 = Z$, so the $Z m_e$ electron masses cancel out perfectly on both sides.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, radioactivity, stability]
- **Source:** quiz question abg-1

**Front:** Nuclei with atomic numbers in which range are generally stable and do not show natural radioactivity?

**Hint:** Think about light vs heavy elements.

**Solution:**
**Answer:** **$Z = 1$ to $83$** are generally stable with very few exceptions, while $Z = 84$ to $112$ are radioactive.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, alpha-decay, energy]
- **Source:** quiz question abg-3

**Front:** For a stationary parent nucleus of mass number $A$ undergoing direct alpha decay to the daughter ground state with $Q$, what fraction of $Q$ is kinetic energy of the daughter nucleus?

**Hint:** Use $T_Y = \frac{m_\alpha}{m_\alpha + m_Y}Q$.

**Solution:**
**Answer:** **$\frac{4}{A}$** is the fraction carried by the daughter nucleus (while $\frac{A-4}{A}$ is carried by the alpha particle).
