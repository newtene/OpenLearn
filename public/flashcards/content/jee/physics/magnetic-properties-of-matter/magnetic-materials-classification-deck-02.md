---
deckId: "jee-physics-magnetic-properties-of-matter-magnetic-materials-classification-deck-02"
lessonId: "jee-physics-magnetic-properties-of-matter-magnetic-materials-classification"
title: "Paramagnetism, Ferromagnetism, and Curie's Law"
subject: "Physics"
chapter: "Magnetic Properties of Matter"
description: "Paramagnetic atomic dipoles, Curie's law, ferromagnetic domain theory, Curie temperature, and magnetic material calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** paramagnetism, atomic-dipoles, thermal-agitation
- **Source:** lesson notes section 4.1

**Front:** What distinguishes the atomic magnetic structure of a paramagnetic material from a diamagnetic material?
**Hint:** Think about permanent dipole moments versus zero net atomic moment.
**Solution:**
**Answer:**
1. Paramagnetic atoms, ions, or molecules possess a permanent magnetic dipole moment of their own.
2. In contrast, diamagnetic atoms have zero net atomic magnetic moment in the absence of an external field.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ferromagnetism, domain-theory, spontaneous-alignment
- **Source:** lesson notes section 5.1

**Front:** What is a magnetic domain in a ferromagnetic material?
**Hint:** Think about macroscopic regions with spontaneous alignment.
**Solution:**
**Answer:**
1. A magnetic domain is a macroscopic region (typically $\sim 1\text{ mm}$ across) where atomic magnetic moments strongly interact and spontaneously align in a common direction.
2. Each domain is magnetised to saturation even in unmagnetised bulk samples.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** curie-temperature, phase-transition, ferromagnetism
- **Source:** lesson notes section 5.3

**Front:** What is the Curie temperature ($T_c$) of a ferromagnetic substance?
**Hint:** Think about thermal energy disrupting domain structure.
**Solution:**
**Answer:**
1. The Curie temperature is the critical temperature above which thermal agitation completely disrupts spontaneous domain alignment.
2. Above $T_c$, a ferromagnetic material transitions into a paramagnetic phase.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** formula, curies-law, magnetisation
- **Source:** lesson notes section 4.2

**Front:** Write Curie's law equation relating magnetisation ($M$) to applied external magnetic field ($B_0$) and absolute temperature ($T$).
**Hint:** Magnetisation is proportional to field and inversely proportional to Kelvin temperature.
**Solution:**
**Answer:**
1. Curie's law is given by $M = \frac{C B_0}{T}$.
2. Here $C$ is Curie's constant and $T$ is absolute temperature in Kelvin.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** formula, susceptibility, temperature
- **Source:** lesson notes section 4.2

**Front:** Write the formula for magnetic susceptibility ($\chi$) of a paramagnetic substance in terms of Curie's constant ($C$), vacuum permeability ($\mu_0$), and Kelvin temperature ($T$).
**Hint:** Substitute $M = \chi H$ and $B_0 = \mu_0 H$ into Curie's law $M = \frac{C B_0}{T}$.
**Solution:**
**Answer:**
1. Using $M = \chi H$ and $B_0 = \mu_0 H$, substitution gives $\chi H = \frac{C (\mu_0 H)}{T}$.
2. Simplifying yields $\chi = \frac{C \mu_0}{T}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** formula, curie-weiss-law, ferromagnetism
- **Source:** lesson notes section 5.3

**Front:** Write the modified susceptibility formula (Curie-Weiss law) for a ferromagnetic material at temperatures above its Curie temperature ($T > T_c$).
**Hint:** Account for the offset temperature in the denominator.
**Solution:**
**Answer:**
1. For temperatures above the Curie temperature ($T > T_c$), susceptibility follows $\chi = \frac{C}{T - T_c}$.
2. Here $T_c$ is the material's specific Curie temperature and $C$ is a constant.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** formula, magnetic-moment, domain
- **Source:** lesson notes section 5.4 (Example 3)

**Front:** Write the formula for the maximum possible magnetic moment ($m_{\max}$) of a magnetic domain containing $N$ atoms, each with atomic dipole moment $m_{\text{atom}}$.
**Hint:** Multiply total atom count by individual atomic dipole moment under perfect alignment.
**Solution:**
**Answer:**
1. The maximum magnetic moment is $m_{\max} = N \cdot m_{\text{atom}}$.
2. This represents total alignment of all atomic dipoles in the domain.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** formula, magnetisation, domain-volume
- **Source:** lesson notes section 5.4 (Example 3)

**Front:** Write the formula for maximum domain magnetisation ($M_{\max}$) in terms of maximum magnetic moment ($m_{\max}$) and domain volume ($V$).
**Hint:** Magnetisation is magnetic moment per unit volume.
**Solution:**
**Answer:**
1. Maximum magnetisation is given by $M_{\max} = \frac{m_{\max}}{V}$.
2. Units are $\text{A/m}$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, curies-law, susceptibility-ratio
- **Source:** lesson notes section 4.2 (Example 2a)

**Front:** Derive the temperature scaling relation $\frac{\chi_2}{\chi_1} = \frac{T_1}{T_2}$ for a paramagnetic substance using Curie's law.
**Hint:** Use $\chi \propto \frac{1}{T}$ assuming constant field and Curie constant.
**Solution:**
**Answer:**
1. From Curie's law, susceptibility is $\chi = \frac{C \mu_0}{T}$, meaning $\chi T = \text{constant}$.
2. For two different temperatures $T_1$ and $T_2$ at constant field, $\chi_1 T_1 = \chi_2 T_2$.
3. Rearranging gives the ratio $\frac{\chi_2}{\chi_1} = \frac{T_1}{T_2}$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, curie-weiss-law, iron-susceptibility
- **Source:** lesson notes section 5.3 (Example 2b)

**Front:** Derive the ratio of susceptibilities for iron ($T_c = 770^\circ\text{C}$) heated from $870^\circ\text{C}$ to $970^\circ\text{C}$ using the Curie-Weiss law.
**Hint:** Use $\chi = \frac{C}{T - T_c}$ and calculate $T - T_c$ for both states.
**Solution:**
**Answer:**
1. At $870^\circ\text{C}$, $T_1 - T_c = 870 - 770 = 100\text{ K}$. At $970^\circ\text{C}$, $T_2 - T_c = 970 - 770 = 200\text{ K}$.
2. Using $\chi = \frac{C}{T - T_c}$, the ratio is $\frac{\chi_{970}}{\chi_{870}} = \frac{100}{200} = \frac{1}{2}$.
3. Susceptibility halves when heated from $870^\circ\text{C}$ to $970^\circ\text{C}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** application, soft-iron, transformers
- **Source:** lesson notes section 5.2

**Front:** Why is soft iron used extensively in transformer cores and electromagnets rather than hard steel or Alnico?
**Hint:** Think about soft ferromagnets losing magnetisation when the external field is removed.
**Solution:**
**Answer:**
1. Soft iron is a soft ferromagnet whose magnetisation disappears immediately when the external field is switched off.
2. This low retentivity prevents permanent residual magnetism, making it ideal for rapid U-turn switching in transformers.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** application, non-uniform-field, paramagnetism
- **Source:** lesson notes section 4.3

**Front:** How does a paramagnetic substance behave when placed in a non-uniform magnetic field?
**Hint:** Consider force direction in field gradients for weakly attracted materials.
**Solution:**
**Answer:**
1. Paramagnetic substances are weakly attracted by magnetic fields.
2. When placed in a non-uniform magnetic field, they tend to move from the weaker part to the stronger part of the field.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** application, u-tube, paramagnetism
- **Source:** lesson notes section 4.3

**Front:** When a paramagnetic solution is poured into a U-tube and one arm is placed between strong magnetic poles, what happens to the liquid level in that arm?
**Hint:** Paramagnets are pulled into stronger field regions.
**Solution:**
**Answer:**
1. Paramagnetic solutions are attracted toward regions of stronger magnetic field.
2. Therefore, the liquid level in the arm placed between the magnetic poles rises.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** application, permanent-magnets, hard-ferromagnets
- **Source:** lesson notes section 5.2

**Front:** What type of ferromagnetic material is used to manufacture permanent magnets (such as compass needles), and why?
**Hint:** Think about persistence of magnetisation after field removal.
**Solution:**
**Answer:**
1. Hard ferromagnets (such as Alnico or lodestone) are used.
2. They retain their magnetisation persistently even after the external aligning field is removed.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** comparison, domain-processes, ferromagnetism
- **Source:** lesson notes section 5.1

**Front:** What are the two simultaneous microscopic processes that occur inside a ferromagnetic sample when an external magnetic field is applied?
**Hint:** Think about domain orientation versus domain boundary expansion.
**Solution:**
**Answer:**
1. **Domain rotation:** Individual domains rotate toward the direction of the applied external field.
2. **Domain growth:** Domains already aligned with the field expand in size at the expense of neighboring unaligned domains.

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** comparison, susceptibility-magnitude, magnetism
- **Source:** lesson notes section 2

**Front:** How do the magnitudes of magnetic susceptibility ($\chi$) compare between paramagnetic materials and ferromagnetic materials?
**Hint:** Check the table ranges: small positive vs very large positive.
**Solution:**
**Answer:**
1. Paramagnetic materials have small positive susceptibility ($0 < \chi < \varepsilon$, typically $\sim 10^{-5}$).
2. Ferromagnetic materials have very large positive susceptibility ($\chi \gg 1$, often $> 1000$).

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** trap, curies-law, celsius-kelvin
- **Source:** lesson notes section 4.2 & common mistakes

**Front:** Trap / Misconception: A student calculates that doubling a paramagnet's Celsius temperature from $27^\circ\text{C}$ to $54^\circ\text{C}$ halves its susceptibility using Curie's law. Is this correct? Explain.
**Hint:** Which temperature scale does Curie's law require?
**Solution:**
**Answer:**
1. **Wrong:** Using Celsius temperature ratios directly ($27^\circ\text{C}$ to $54^\circ\text{C}$).
2. **Right:** Curie's law requires absolute temperature in Kelvin ($T$). Here $T_1 = 300\text{ K}$ and $T_2 = 327\text{ K}$, so susceptibility drops by $\frac{300}{327}$, not $\frac{1}{2}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** trap, saturation, curies-law
- **Source:** lesson notes section 4.2 & common mistakes

**Front:** Trap / Misconception: Does Curie's law ($M = \frac{C B_0}{T}$) hold true at extremely low temperatures or very high magnetic fields? Explain.
**Hint:** What happens when all atomic dipoles are fully aligned?
**Solution:**
**Answer:**
1. **Wrong:** Assuming susceptibility keeps increasing infinitely as $T \to 0\text{ K}$.
2. **Right:** Once all permanent atomic dipoles are completely aligned with the field, magnetisation reaches saturation ($M_s$), and Curie's law breaks down.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** diagram, curie-law, susceptibility-plots
- **Source:** lesson notes section 4.2
- **Asset:** assets/curie-law-susceptibility-plot.webp

**Front:** Referring to the Curie's law plots in the lesson notes, how does the graph of inverse magnetic susceptibility ($\frac{1}{\chi}$) versus temperature ($T$) appear for a paramagnetic substance?
**Hint:** Linear relationship with positive slope.
**Solution:**
**Answer:**
1. The graph of inverse susceptibility ($\frac{1}{\chi}$) versus absolute temperature ($T$) is a straight line with a positive slope passing through the origin.
2. This reflects $\chi \propto \frac{1}{T}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz, curie-law, temperature-ratio
- **Source:** lesson notes section 4.2 (adapted from quiz Q4)

**Front:** According to Curie's law, how does the magnetic susceptibility of a paramagnetic material change if its temperature is raised from $27^\circ\text{C}$ to $327^\circ\text{C}$?
**Hint:** Convert both temperatures to Kelvin and compute the ratio $\frac{T_1}{T_2}$.
**Solution:**
**Answer:**
1. Convert to Kelvin: $T_1 = 27 + 273 = 300\text{ K}$ and $T_2 = 327 + 273 = 600\text{ K}$.
2. Since $\chi \propto \frac{1}{T}$, the new susceptibility is $\chi_2 = \chi_1 \times \frac{300}{600} = \frac{\chi_1}{2}$.
3. Therefore, it becomes half of its initial value.
