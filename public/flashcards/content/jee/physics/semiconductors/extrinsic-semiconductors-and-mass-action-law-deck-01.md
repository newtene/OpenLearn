---
deckId: "jee-physics-semiconductors-extrinsic-semiconductors-and-mass-action-law-deck-01"
lessonId: "jee-physics-semiconductors-extrinsic-semiconductors-and-mass-action-law"
title: "Extrinsic Semiconductors and Mass Action Law Deck 1"
subject: "Physics"
chapter: "Semiconductors"
description: "Core definitions, formulas, derivations, applications, comparisons, traps, and diagrams covering extrinsic semiconductors and the mass action law."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [doping, extrinsic-semiconductors, definition]
- **Source:** lesson notes section "Doping and Extrinsic Semiconductors"

**Front:**
What is doping in the context of semiconductors, and what is the resulting material called?

**Hint:**
Think of adding a tiny pinch of salt to pure water to make it conductive.

**Solution:**
**Answer:**
1. Doping is the deliberate addition of tiny, controlled impurity atoms (dopants) to a pure semiconductor to increase its electrical conductivity.
2. The resulting material is called an extrinsic semiconductor.
3. The doping ratio is typically between $1 : 10^6$ and $1 : 10^{10}$ parts.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [n-type, pentavalent, dopants]
- **Source:** lesson notes section "N-Type Semiconductor"

**Front:**
What type of impurity atom is used to create an N-type semiconductor, and name two examples from the periodic table.

**Hint:**
These elements belong to Group 15 and possess five valence electrons.

**Solution:**
**Answer:**
1. A pentavalent donor impurity (Group 15) is used.
2. Two common examples are Phosphorus ($\text{P}$) and Arsenic ($\text{As}$) (or Antimony $\text{Sb}$ and Bismuth $\text{Bi}$).
3. Four electrons form covalent bonds, while the fifth is loosely bound and acts as a free electron.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [p-type, trivalent, dopants]
- **Source:** lesson notes section "P-Type Semiconductor"

**Front:**
What type of impurity atom is used to create a P-type semiconductor, and name two examples from the periodic table.

**Hint:**
These elements belong to Group 13 and possess three valence electrons.

**Solution:**
**Answer:**
1. A trivalent acceptor impurity (Group 13) is used.
2. Two common examples are Boron ($\text{B}$) and Aluminium ($\text{Al}$) (or Indium $\text{In}$ and Gallium $\text{Ga}$).
3. Three electrons form covalent bonds, leaving an incomplete bond that creates a hole in the valence band.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [n-type, carrier-concentration, approximation]
- **Source:** lesson notes section "N-Type Semiconductor"

**Front:**
In an N-type semiconductor with donor concentration $N_D$, what are the approximate relationships between free electron concentration $n_e$, hole concentration $n_h$, and $N_D$?

**Hint:**
Donor atoms supply free electrons far outnumbering thermally generated holes.

**Solution:**
**Answer:**
1. The free electron concentration is approximately equal to the donor concentration: $n_e \approx N_D$.
2. The hole concentration is vastly smaller than the electron concentration: $n_h \ll n_e$.
3. Thus, electrons are the majority charge carriers and holes are the minority charge carriers.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [p-type, carrier-concentration, approximation]
- **Source:** lesson notes section "P-Type Semiconductor"

**Front:**
In a P-type semiconductor with acceptor concentration $N_A$, what are the approximate relationships between hole concentration $n_h$, electron concentration $n_e$, and $N_A$?

**Hint:**
Acceptor atoms accept electrons from the valence band, creating mobile holes.

**Solution:**
**Answer:**
1. The hole concentration is approximately equal to the acceptor concentration: $n_h \approx N_A$.
2. The electron concentration is vastly smaller than the hole concentration: $n_e \ll n_h$.
3. Thus, holes are the majority charge carriers and electrons are the minority charge carriers.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mass-action-law, formula, equilibrium]
- **Source:** lesson notes section "Electron-Hole Recombination and Mass Action Law"

**Front:**
State the Mass Action Law equation for a semiconductor at thermal equilibrium and define all variables.

**Hint:**
The product of majority and minority carrier concentrations equals the square of the intrinsic carrier concentration.

**Solution:**
**Answer:**
1. The Mass Action Law is given by: $n_e n_h = n_i^2$.
2. $n_e$: Free electron concentration ($\text{m}^{-3}$).
3. $n_h$: Hole concentration ($\text{m}^{-3}$).
4. $n_i$: Intrinsic carrier concentration of the pure semiconductor ($\text{m}^{-3}$).

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [mass-action-law, derivation, recombination-rate]
- **Source:** lesson notes section "Derivation of the Mass Action Law"

**Front:**
Outline the thermodynamic derivation of the Mass Action Law by equating the thermal generation rate to the electron-hole recombination rate.

**Hint:**
Express recombination rate as proportional to $n_e n_h$ and generation rate as $R n_i^2$.

**Solution:**
**Answer:**
1. Recombination rate is proportional to the collision rate of electrons and holes: $\text{Recombination} = R \, n_e n_h$, where $R$ is the recombination coefficient.
2. In an intrinsic semiconductor, $n_e = n_h = n_i$, so the intrinsic recombination rate is $R \, n_i^2$.
3. At thermal equilibrium, generation rate equals recombination rate, so thermal generation is fixed at $R \, n_i^2$.
4. Equating doped recombination $R \, n_e n_h$ to thermal generation $R \, n_i^2$ yields $n_e n_h = n_i^2$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [conductivity, current, n-type]
- **Source:** lesson notes section "N-Type Semiconductor"

**Front:**
Starting from general semiconductor conductivity $\sigma = e(n_e \mu_e + n_h \mu_h)$, derive the simplified conductivity formula for an N-type semiconductor.

**Hint:**
Use the approximation that $n_e \gg n_h$ in N-type material.

**Solution:**
**Answer:**
1. General conductivity is $\sigma = e(n_e \mu_e + n_h \mu_h)$.
2. In an N-type semiconductor, electron concentration vastly exceeds hole concentration ($n_e \gg n_h$), so the $n_h \mu_h$ term becomes negligible.
3. Substituting $n_e \approx N_D$, the conductivity simplifies to $\sigma \approx e n_e \mu_e \approx e N_D \mu_e$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, minority-carrier, n-type]
- **Source:** lesson notes section "Example 1: Minority Carrier Concentration in an N-Type Semiconductor"

**Front:**
If a silicon crystal with $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$ is doped with phosphorus to $N_D = 5.0 \times 10^{22}\text{ m}^{-3}$, what is the minority hole concentration?

**Hint:**
Apply the Mass Action Law $n_h = \frac{n_i^2}{n_e}$ where $n_e \approx N_D$.

**Solution:**
**Answer:**
1. Majority electron concentration $n_e \approx N_D = 5.0 \times 10^{22}\text{ m}^{-3}$.
2. Using Mass Action Law: $n_h = \frac{(1.5 \times 10^{16})^2}{5.0 \times 10^{22}}$.
3. $n_h = \frac{2.25 \times 10^{32}}{5.0 \times 10^{22}} = 4.5 \times 10^{9}\text{ m}^{-3}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, conductivity, p-type]
- **Source:** lesson notes section "Example 2: Comparing Conductivities of Intrinsic and P-Type Germanium"

**Front:**
Germanium has $n_i = 2.5 \times 10^{19}\text{ m}^{-3}$, $\mu_e = 0.39\text{ m}^2\text{V}^{-1}\text{s}^{-1}$, $\mu_h = 0.19\text{ m}^2\text{V}^{-1}\text{s}^{-1}$. Doped with indium to $N_A = 1.0 \times 10^{23}\text{ m}^{-3}$ ($e = 1.6 \times 10^{-19}\text{ C}$), find the P-type conductivity $\sigma_P$.

**Hint:**
Use $\sigma_P \approx e n_h \mu_h$ since $n_h \gg n_e$.

**Solution:**
**Answer:**
1. Hole concentration $n_h \approx N_A = 1.0 \times 10^{23}\text{ m}^{-3}$.
2. P-type conductivity formula: $\sigma_P \approx e n_h \mu_h$.
3. Substitute values: $\sigma_P = (1.6 \times 10^{-19}) \times (1.0 \times 10^{23}) \times 0.19$.
4. $\sigma_P = 3.04 \times 10^{3}\text{ S m}^{-1}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lattice, substitution, crystal-requirements]
- **Source:** lesson notes section "Doping and Extrinsic Semiconductors"

**Front:**
What are the four strict physical requirements for successful semiconductor doping without ruining the crystal lattice?

**Hint:**
Consider concentration, lattice position, atomic size, and method.

**Solution:**
**Answer:**
1. **Tiny concentration:** Imputity ratio between $1 : 10^6$ and $1 : 10^{10}$ (typically $1 \text{ ppm}$).
2. **Lattice substitution:** Dopant atoms must replace semiconductor atoms in the crystal lattice.
3. **Matching atomic size:** Dopant size must closely match $\text{Si}$ or $\text{Ge}$ to prevent lattice distortion.
4. **Doping methods:** Done via alloy method or diffusion method (diffusion is widely preferred).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, donor-level, acceptor-level]
- **Source:** lesson notes sections "N-Type Semiconductor" and "P-Type Semiconductor"

**Front:**
Compare the energy band positions of the donor impurity level and the acceptor impurity level relative to the allowed bands.

**Hint:**
One sits just below the conduction band, the other just above the valence band.

**Solution:**
**Answer:**
1. **Donor impurity level:** Located *just below* the conduction band (CB) in N-type semiconductors, allowing easy thermal excitation of electrons into the CB.
2. **Acceptor impurity level:** Located *just above* the valence band (VB) in P-type semiconductors, allowing easy acceptance of valence electrons and creation of holes.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [comparison, mobile-carriers, immobile-ions]
- **Source:** lesson notes section "Comparison of Intrinsic, N-Type, and P-Type Semiconductors"

**Front:**
Compare the immobile ions left behind in N-type versus P-type semiconductor crystal lattices.

**Hint:**
Think of pentavalent loss versus trivalent gain of electrons.

**Solution:**
**Answer:**
1. **N-type:** Immobile positive donor ions ($\text{As}^+$ etc.) are left behind after donating their fifth valence electron.
2. **P-type:** Immobile negative acceptor ions ($\text{Al}^-$ etc.) are left behind after accepting an electron to complete covalent bonding.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, electrical-neutrality, misconception]
- **Source:** lesson notes section "Common Mistakes and JEE Traps"

**Front:**
True or False: An N-type semiconductor is negatively charged because it has an excess of free electrons, and a P-type semiconductor is positively charged because of holes. Explain why.

**Hint:**
Consider the immobile ions inside the crystal lattice.

**Solution:**
**Answer:**
1. **False.** Both N-type and P-type semiconductors are **entirely electrically neutral**.
2. In N-type, every extra free electron is balanced by an immobile positive donor ion.
3. In P-type, every mobile hole is balanced by an immobile negative acceptor ion.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, mass-action-law, minority-concentration]
- **Source:** lesson notes section "Common Mistakes and JEE Traps"

**Front:**
If you dope pure silicon to create an N-type semiconductor, what happens to the minority hole concentration $n_h$ compared to the intrinsic concentration $n_i$? Does it stay $n_i$?

**Hint:**
Use the Mass Action Law $n_e n_h = n_i^2$.

**Solution:**
**Answer:**
1. It does **not** stay equal to $n_i$.
2. By the Mass Action Law ($n_e n_h = n_i^2$), increasing $n_e$ through doping increases electron-hole recombination rate.
3. This forces the minority hole concentration to **decrease** below $n_i$ ($n_h = n_i^2 / N_D \ll n_i$).

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [mermaid, flowchart, semiconductor-classification]
- **Source:** lesson notes section "Doping and Extrinsic Semiconductors"

**Front:**
Describe the classification tree of semiconductors starting from basic semiconductor material down to N-type and P-type extrinsic semiconductors using the structured hierarchy.

**Hint:**
Divided into intrinsic (pure) and extrinsic (doped: donor vs acceptor).

**Solution:**
**Answer:**
1. Semiconductor splits into **Intrinsic** ($n_e = n_h = n_i$) and **Extrinsic** (doped).
2. Extrinsic splits into **N-type** (pentavalent donor $N_D$, $n_e \gg n_h$) and **P-type** (trivalent acceptor $N_A$, $n_h \gg n_e$).

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, impurity-levels, band-diagram]
- **Source:** corresponding quiz question ext-3

**Front:**
In an extrinsic semiconductor band diagram, why is the donor level positioned just below the conduction band rather than in the middle of the bandgap?

**Hint:**
Thermal energy required to excite donor electrons into conduction band should be very small.

**Solution:**
**Answer:**
1. The fifth electron of a pentavalent donor is loosely bound to the impurity atom.
2. Placing the donor energy level just below the conduction band means very little thermal energy is needed at room temperature to excite donor electrons into the conduction band.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, conductivity-ratio, p-type]
- **Source:** corresponding quiz question ext-6

**Front:**
A germanium sample ($n_i = 2.0 \times 10^{19}\text{ m}^{-3}$) is doped with gallium to $N_A = 4.0 \times 10^{22}\text{ m}^{-3}$. If $\mu_e = 0.36$ and $\mu_h = 0.18\text{ m}^2\text{V}^{-1}\text{s}^{-1}$, what is the ratio of hole conductivity to electron conductivity $\frac{\sigma_h}{\sigma_e}$?

**Hint:**
Find $n_e$ using Mass Action Law, then compute $\frac{n_h \mu_h}{n_e \mu_e}$.

**Solution:**
**Answer:**
1. $n_h \approx N_A = 4.0 \times 10^{22}\text{ m}^{-3}$.
2. $n_e = \frac{n_i^2}{n_h} = \frac{(2.0 \times 10^{19})^2}{4.0 \times 10^{22}} = 1.0 \times 10^{16}\text{ m}^{-3}$.
3. $\frac{\sigma_h}{\sigma_e} = \frac{n_h \mu_h}{n_e \mu_e} = \frac{4.0 \times 10^{22} \times 0.18}{1.0 \times 10^{16} \times 0.36} = 2.0 \times 10^{6}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [recombination, thermal-equilibrium, generation]
- **Source:** lesson notes section "Electron-Hole Recombination"

**Front:**
What is electron-hole recombination, and what condition determines the steady-state carrier concentrations in a semiconductor?

**Hint:**
Free electron drops into a valence band vacancy; thermal generation equals recombination.

**Solution:**
**Answer:**
1. **Recombination:** A process where a free electron from the conduction band drops into a hole in the valence band, causing both charge carriers to vanish.
2. **Steady state:** Maintained at thermal equilibrium when the rate of thermal generation of electron-hole pairs exactly equals the rate of electron-hole recombination.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, current-ratio, n-type]
- **Source:** lesson notes section "Example 3: Finding Doping Ratio and Current Contribution"

**Front:**
In an N-type silicon crystal where $N_D = 5.0 \times 10^{20}\text{ m}^{-3}$, $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$, $\mu_e = 0.135$, and $\mu_h = 0.048\text{ m}^2\text{V}^{-1}\text{s}^{-1}$, what is the physical reason why the electron current vastly exceeds the hole current?

**Hint:**
Examine the ratio $\frac{I_e}{I_h} = \frac{n_e \mu_e}{n_h \mu_h}$.

**Solution:**
**Answer:**
1. Current ratio is proportional to carrier concentration ratio times mobility ratio: $\frac{I_e}{I_h} = \frac{n_e \mu_e}{n_h \mu_h}$.
2. Because $n_e \approx 5.0 \times 10^{20}$ while minority $n_h = 4.5 \times 10^{11}$, the electron concentration is over $10^9$ times larger than the hole concentration.
3. Thus, electron current is over three billion times larger than hole current ($I \approx I_e$).
