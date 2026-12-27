---
deckId: "jee-physics-semiconductors-resistivity-and-conductivity-of-semiconductors-deck-02"
lessonId: "jee-physics-semiconductors-resistivity-and-conductivity-of-semiconductors"
title: "Resistivity and Conductivity of Semiconductors - Intrinsic and Doped Semiconductors"
subject: "Physics"
chapter: "Semiconductors"
description: "Intrinsic conductivity, mass action law, P-type and N-type doping, and carrier mobilities."
cardCount: 20
---

# Resistivity and Conductivity of Semiconductors - Intrinsic and Doped Semiconductors

Intrinsic conductivity, mass action law, P-type and N-type doping, and carrier mobilities.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** intrinsic-semiconductor, carrier-concentration, pure-silicon
- **Source:** Intrinsic Semiconductors

**Front:**
What characterizes an **intrinsic semiconductor**, and what is the relationship between electron concentration ($n_e$) and hole concentration ($n_h$) in it?

**Hint:**
Think about pure, undoped silicon or germanium crystals at thermal equilibrium.

**Solution:**
**Answer:** An intrinsic semiconductor is a pure, undoped semiconductor crystal in which charge carriers are generated solely by thermal breaking of covalent bonds. Consequently, electron and hole concentrations are equal ($n_e = n_h = n_i$).

- $n_i$ is the intrinsic carrier concentration.
- Every thermally excited electron leaves behind one vacant covalent bond (hole).
- Thermal equilibrium maintains equal generation and recombination rates.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** doping, extrinsic-semiconductor, impurities
- **Source:** Conduction in Semiconductors

**Front:**
What is the primary purpose of **doping** a pure semiconductor crystal with impurity atoms, and what are the two resulting extrinsic types?

**Hint:**
Doping drastically alters electrical conductivity by introducing controlled amounts of group 13 or group 15 elements.

**Solution:**
**Answer:** Doping increases the electrical conductivity of a semiconductor by orders of magnitude through the introduction of controlled impurity atoms. The two types are **N-type** (donor-doped) and **P-type** (acceptor-doped).

- Pentavalent impurities (phosphorus, arsenic) yield N-type semiconductors with excess electrons.
- Trivalent impurities (boron, indium) yield P-type semiconductors with excess holes.

## Card 3

- **Type:** formula
- **Difficulty:** medium
- **Tags:** conductivity, semiconductor, electrons-holes
- **Source:** General Conductivity Formula for Any Semiconductor

**Front:**
Write the general electrical conductivity formula $\sigma$ for any semiconductor in terms of electron concentration $n_e$, hole concentration $n_h$, electronic charge $e$, and respective mobilities $\mu_e$ and $\mu_h$.

**Hint:**
Both electrons and holes contribute to conventional current in the same direction.

**Solution:**
**Answer:** $\sigma = e (n_e \mu_e + n_h \mu_h)$.

- Electron current density $J_e = n_e e \mu_e E$.
- Hole current density $J_h = n_h e \mu_h E$.
- Total conductivity $\sigma = \frac{J_e + J_h}{E} = e (n_e \mu_e + n_h \mu_h)$.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** mass-action-law, carrier-concentration, equilibrium
- **Source:** Mass Action Law

**Front:**
State the mathematical expression known as the **mass action law** for semiconductors at thermal equilibrium, defining all terms.

**Hint:**
The product of electron and hole concentrations in any semiconductor remains constant at a given temperature.

**Solution:**
**Answer:** $n_e n_h = n_i^2$.

- $n_e$: conduction electron concentration ($\text{m}^{-3}$).
- $n_h$: hole concentration ($\text{m}^{-3}$).
- $n_i$: intrinsic carrier concentration ($\text{m}^{-3}$).
- Holds true for both intrinsic and extrinsic (doped) semiconductors at thermal equilibrium.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** intrinsic-conductivity, mobility, carrier-concentration
- **Source:** Intrinsic Semiconductors

**Front:**
Express the electrical conductivity $\sigma_i$ of an intrinsic semiconductor in terms of intrinsic carrier concentration $n_i$, electronic charge $e$, and mobilities $\mu_e$ and $\mu_h$.

**Hint:**
Substitute $n_e = n_h = n_i$ into the general semiconductor conductivity formula.

**Solution:**
**Answer:** $\sigma_i = e n_i (\mu_e + \mu_h)$.

- Since $n_e = n_h = n_i$, factoring $n_i$ out of $\sigma = e (n_e \mu_e + n_h \mu_h)$ gives $\sigma_i = e n_i (\mu_e + \mu_h)$.
- Resistivity is $\rho_i = \frac{1}{e n_i (\mu_e + \mu_h)}$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** p-type, conductivity, acceptor-concentration
- **Source:** P-type Semiconductors

**Front:**
What approximations simplify the general conductivity formula $\sigma$ for a **P-type** semiconductor doped with acceptor concentration $N_A$?

**Hint:**
In P-type material, holes are the majority carriers and vastly outnumber thermally generated electrons.

**Solution:**
**Answer:** $n_h \approx N_A$ and $n_h \gg n_e$, leading to $\sigma \approx e n_h \mu_h \approx e N_A \mu_h$.

- Minority electrons are given by $n_e = \frac{n_i^2}{N_A}$.
- Hole contribution completely dominates electrical conduction.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** n-type, conductivity, donor-concentration
- **Source:** N-type Semiconductors

**Front:**
What approximations simplify the general conductivity formula $\sigma$ for an **N-type** semiconductor doped with donor concentration $N_D$?

**Hint:**
In N-type material, electrons are the majority carriers and vastly outnumber thermally generated holes.

**Solution:**
**Answer:** $n_e \approx N_D$ and $n_e \gg n_h$, leading to $\sigma \approx e n_e \mu_e \approx e N_D \mu_e$.

- Minority holes are given by $n_h = \frac{n_i^2}{N_D}$.
- Electron contribution completely dominates electrical conduction.

## Card 8

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** semiconductor-conductivity, drift-current, derivation
- **Source:** General Conductivity Formula for Any Semiconductor

**Front:**
Outline the derivation of total current density $J$ in a semiconductor containing both conduction electrons and holes moving in an electric field $E$.

**Hint:**
Add the drift current density contributions from electrons and holes separately.

**Solution:**
**Answer:**
1. Electron drift velocity $v_e = \mu_e E$; electron current density $J_e = n_e e v_e = n_e e \mu_e E$ (flowing opposite to $E$, constituting conventional current along $E$).
2. Hole drift velocity $v_h = \mu_h E$; hole current density $J_h = n_h e v_h = n_h e \mu_h E$ (flowing along $E$).
3. Total current density $J = J_e + J_h = e (n_e \mu_e + n_h \mu_h)E$.
4. Hence $\sigma = \frac{J}{E} = e (n_e \mu_e + n_h \mu_h)$.

## Card 9

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** mass-action-law, thermal-equilibrium, derivation
- **Source:** Mass Action Law

**Front:**
Explain the physical basis of the mass action law $n_e n_h = n_i^2$ in terms of thermal generation and recombination rates of electron-hole pairs.

**Hint:**
At thermal equilibrium, rate of generation equals rate of recombination.

**Solution:**
**Answer:**
1. Thermal generation rate $R_g$ depends on temperature and crystal properties ($R_g = k_1$).
2. Recombination rate $R_{\text{rec}}$ is proportional to the collision frequency between free electrons and holes ($R_{\text{rec}} = k_2 n_e n_h$).
3. At thermal equilibrium, $R_g = R_{\text{rec}} \implies k_1 = k_2 n_e n_h$, leading to $n_e n_h = \text{constant} = n_i^2$.

## Card 10

- **Type:** application
- **Difficulty:** medium
- **Tags:** mass-action-law, numerical, minority-carriers
- **Source:** Progressive Worked Examples

**Front:**
An intrinsic silicon sample has $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$. It is doped with boron ($N_A = 4.5 \times 10^{21}\text{ m}^{-3}$). Calculate the minority electron concentration $n_e$.

**Hint:**
Use $n_e = \frac{n_i^2}{N_A}$.

**Solution:**
**Answer:** $n_e = 5.0 \times 10^{10}\text{ m}^{-3}$.

- $n_i^2 = (1.5 \times 10^{16})^2 = 2.25 \times 10^{32}\text{ m}^{-6}$.
- $n_e = \frac{2.25 \times 10^{32}}{4.5 \times 10^{21}} = 0.5 \times 10^{11} = 5.0 \times 10^{10}\text{ m}^{-3}$.
- Hole concentration $n_h \approx 4.5 \times 10^{21}\text{ m}^{-3}$.

## Card 11

- **Type:** application
- **Difficulty:** hard
- **Tags:** resistivity, conductivity, p-type, numerical
- **Source:** Progressive Worked Examples

**Front:**
Pure silicon is doped with a trivalent impurity to $N_A = 5.0 \times 10^{21}\text{ m}^{-3}$. Given hole mobility $\mu_h = 0.05\text{ m}^2\text{/(V s)}$ and $e = 1.6 \times 10^{-19}\text{ C}$, find the approximate electrical resistivity $\rho$.

**Hint:**
First calculate conductivity $\sigma \approx e N_A \mu_h$, then take its reciprocal.

**Solution:**
**Answer:** $\rho = 0.025\text{ }\Omega\text{m}$.

- $\sigma \approx (1.6 \times 10^{-19})(5.0 \times 10^{21})(0.05) = 40\text{ }\Omega^{-1}\text{m}^{-1}$.
- $\rho = \frac{1}{\sigma} = \frac{1}{40} = 0.025\text{ }\Omega\text{m}$.

## Card 12

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** n-type, p-type, mobility, conductivity
- **Source:** Common Mistakes and JEE Traps

**Front:**
Two silicon samples are doped to identical majority carrier concentrations ($10^{21}\text{ m}^{-3}$): Sample 1 with arsenic (N-type) and Sample 2 with boron (P-type). Which sample has higher conductivity, and why?

**Hint:**
Compare electron mobility $\mu_e$ and hole mobility $\mu_h$ in silicon.

**Solution:**
**Answer:** **Sample 1 (N-type)** has higher conductivity because electron mobility is significantly higher than hole mobility ($\mu_e > \mu_h$).

- $\sigma_1 \approx e N_D \mu_e$ and $\sigma_2 \approx e N_A \mu_h$.
- Since $N_D = N_A$ and $\mu_e > \mu_h$, $\sigma_1 > \sigma_2$.

## Card 13

- **Type:** trap
- **Difficulty:** hard
- **Tags:** electrical-neutrality, doping, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
**JEE Trap:** A student states that an N-type semiconductor slab carries a net negative electrical charge because it contains an excess of free electrons. Evaluate this statement.

**Hint:**
Consider the charge neutrality of donor impurity atoms embedded in the crystal lattice.

**Solution:**
**Answer:** The statement is **false**. An N-type semiconductor is **entirely electrically neutral** because each donated free electron is balanced by a stationary positive donor ion fixed in the crystal lattice.

- The total net charge is zero throughout the bulk material.
- The same principle applies to P-type semiconductors (stationary negative acceptor ions balance excess holes).

## Card 14

- **Type:** trap
- **Difficulty:** medium
- **Tags:** current-direction, holes-electrons, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
**JEE Trap:** Why is the total semiconductor current calculated as $I = I_e + I_h$ rather than $I = I_e - I_h$, given that electrons and holes drift in opposite directions?

**Hint:**
Remember that electrons are negatively charged and holes are positively charged.

**Solution:**
**Answer:** Negative electrons drifting left constitute a conventional current moving right. Positive holes drifting right also constitute a conventional current moving right. Since both drift contributions drive conventional current in the **same direction**, their currents add: $I = I_e + I_h$.

- Direction of conventional current is opposite to electron flow and along hole flow.

## Card 15

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** energy-bands, intrinsic-semiconductor, fermi-level
- **Source:** Energy Bands and Temperature Behavior

**Asset:** assets/intrinsic-semiconductor-bands.webp

**Front:**
In the energy band diagram of an intrinsic semiconductor at $0\text{ K}$ and room temperature, where is the Fermi level located relative to the valence and conduction bands?

**Hint:**
Consider symmetry between electron and hole effective masses in pure intrinsic material.

**Solution:**
**Answer:** In an intrinsic semiconductor, the Fermi level lies very close to the **center of the forbidden energy gap** ($E_g$) between the valence band and the conduction band.

- Reflects equal probability of occupation for electrons and holes near band edges.

## Card 16

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** intrinsic-conductivity, formula, quiz-derived
- **Source:** Intrinsic Semiconductors

**Front:**
For an intrinsic semiconductor with carrier concentration $n_e = n_h = n$, electron mobility $\mu_e$, and hole mobility $\mu_h$, what is its electrical conductivity $\sigma$?

**Hint:**
Use $\sigma = e(n_e \mu_e + n_h \mu_h)$ with $n_e = n_h = n$.

**Solution:**
**Answer:** $\sigma = e n (\mu_e + \mu_h)$.

- Option check: $\sigma = e n (\mu_e + \mu_h)$ correctly sums electron and hole contributions.
- Fundamental formula for intrinsic electrical conductivity.

## Card 17

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** p-type, n-type, mobility, quiz-derived
- **Source:** Common Mistakes and JEE Traps

**Front:**
Two pure silicon samples are doped to identical carrier concentrations ($10^{21}\text{ m}^{-3}$) — Sample 1 with a pentavalent donor and Sample 2 with a trivalent acceptor. How do their conductivities $\sigma_1$ and $\sigma_2$ compare?

**Hint:**
Recall the relative magnitudes of electron versus hole mobilities in silicon.

**Solution:**
**Answer:** $\sigma_1 > \sigma_2$ because electron mobility is higher than hole mobility ($\mu_e > \mu_h$).

- N-type conductivity depends on $\mu_e$.
- P-type conductivity depends on $\mu_h$.

## Card 18

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** minority-carriers, mass-action-law, resistivity, quiz-derived
- **Source:** Progressive Worked Examples

**Front:**
Pure silicon ($n_i = 1.5 \times 10^{16}\text{ m}^{-3}$, $\mu_h = 0.05\text{ m}^2\text{/(V s)}$) is doped with acceptors to $N_A = 5.0 \times 10^{21}\text{ m}^{-3}$. What are minority electron concentration $n_e$ and resistivity $\rho$? ($e = 1.6 \times 10^{-19}\text{ C}$)

**Hint:**
Use $n_e = \frac{n_i^2}{N_A}$ and $\rho = \frac{1}{e N_A \mu_h}$.

**Solution:**
**Answer:** $n_e = 4.5 \times 10^{10}\text{ m}^{-3}$ and $\rho = 0.025\text{ }\Omega\text{m}$.

- $n_e = \frac{(1.5 \times 10^{16})^2}{5.0 \times 10^{21}} = 4.5 \times 10^{10}\text{ m}^{-3}$.
- $\sigma = (1.6 \times 10^{-19})(5.0 \times 10^{21})(0.05) = 40\text{ }\Omega^{-1}\text{m}^{-1} \implies \rho = 0.025\text{ }\Omega\text{m}$.

## Card 19

- **Type:** definition
- **Difficulty:** medium
- **Tags:** donor-acceptor, impurities, semiconductors
- **Source:** Conduction in Semiconductors

**Front:**
What distinguishes a **donor impurity** atom from an **acceptor impurity** atom in a semiconductor crystal lattice?

**Hint:**
Look at valence electrons (group 15 versus group 13).

**Solution:**
**Answer:** A **donor impurity** is pentavalent (5 valence electrons), providing an extra free electron to the lattice. An **acceptor impurity** is trivalent (3 valence electrons), creating a missing electron slot (hole) that accepts electrons.

- Donor atoms substitute silicon (group 14) and donate conduction electrons.
- Acceptor atoms substitute silicon and accept electrons, creating holes.

## Card 20

- **Type:** application
- **Difficulty:** medium
- **Tags:** temperature-behavior, semiconductor-resistance, thermistor
- **Source:** Energy Bands and Temperature Behavior

**Front:**
Why does the resistance of an intrinsic semiconductor decrease exponentially as temperature increases, whereas metallic resistance increases linearly?

**Hint:**
Consider thermal generation of electron-hole pairs across the band gap $E_g$.

**Solution:**
**Answer:** In semiconductors, thermal energy excites electrons across the forbidden gap $E_g$, causing carrier concentration $n_i$ to increase exponentially with temperature ($n_i \propto e^{-E_g / 2kT}$). This exponential increase in carriers overwhelms mobility reduction, causing rapid resistance drop.

- Contrast with metals, where carrier concentration is constant and lattice vibration scattering dominates.
