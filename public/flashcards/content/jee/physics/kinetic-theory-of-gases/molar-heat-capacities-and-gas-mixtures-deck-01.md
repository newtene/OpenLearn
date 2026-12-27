---
deckId: "jee-physics-kinetic-theory-of-gases-molar-heat-capacities-and-gas-mixtures-deck-01"
lessonId: "jee-physics-kinetic-theory-of-gases-molar-heat-capacities-and-gas-mixtures"
title: "Molar Heat Capacities and Gas Mixtures Deck 1"
subject: "Physics"
chapter: "Kinetic Theory of Gases"
description: "Core principles of internal energy, molar heat capacities C_V and C_P, Mayer's relation, adiabatic index, and degrees of freedom."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [internal-energy, equipartition-of-energy, kinetic-theory]
- **Source:** lesson notes on internal energy of an ideal gas

**Front:** What physical definition represents the internal energy $U$ of an ideal gas according to kinetic theory?
**Hint:** Think about interactions between ideal gas molecules and what forms of energy they possess.
**Solution:**
**Answer:** For an ideal gas with zero intermolecular forces, internal energy $U$ is purely the total kinetic energy of translational, rotational, and vibrational motions of all constituent molecules.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [degrees-of-freedom, equipartition-of-energy, energy-per-molecule]
- **Source:** lesson notes on internal energy per molecule

**Front:** According to the Law of Equipartition of Energy, what is the average thermal energy carried by each active degree of freedom ($f$) of a molecule at absolute temperature $T$?
**Hint:** Each quadratic term in energy contributes a specific fraction of $KT$.
**Solution:**
**Answer:** Each active degree of freedom carries an average thermal energy of $\frac{1}{2}KT$, where $K$ is the Boltzmann constant.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [internal-energy, moles, universal-gas-constant]
- **Source:** lesson notes scaling internal energy to $n$ moles

**Front:** How do you derive the total internal energy formula $U = n\left(\frac{fR}{2}\right)T$ for $n$ moles of an ideal gas from the per-molecule energy?
**Hint:** Multiply by total molecules $N = n N_A$ and use $N_A K = R$.
**Solution:**
**Answer:** 
1. Total energy for one molecule is $U_{\text{1 mol}} = f\left(\frac{1}{2}KT\right)$.
2. For $n$ moles, multiply by $N = n N_A$ molecules: $U = n N_A f\left(\frac{1}{2}KT\right)$.
3. Substitute $N_A K = R$ to get $U = n\left(\frac{fR}{2}\right)T$.

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [molar-heat-capacity, thermodynamics, constant-volume]
- **Source:** lesson notes on molar heat capacity at constant volume

**Front:** What is the fundamental physical meaning of molar heat capacity at constant volume ($C_V$) for a gas?
**Hint:** Consider the amount of substance and the process constraint ($dV = 0$).
**Solution:**
**Answer:** $C_V$ is the amount of heat required to raise the temperature of $1\text{ mol}$ of gas by $1\text{ K}$ (or $1^\circ\text{C}$) while keeping its volume strictly constant ($dV = 0$).

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cv, degrees-of-freedom, molar-heat-capacity]
- **Source:** lesson notes relating $C_V$ to degrees of freedom

**Front:** What is the formula for the molar heat capacity at constant volume ($C_V$) of an ideal gas in terms of its degrees of freedom $f$?
**Hint:** Differentiate total internal energy $U = n\left(\frac{fR}{2}\right)T$ with respect to $T$ per mole.
**Solution:**
**Answer:** $C_V = \frac{fR}{2}$, derived directly from $dU = n C_V dT = d\left(n\frac{fR}{2}T\right)$.

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [monoatomic-gas, cv, cp, gamma]
- **Source:** lesson notes standard values table

**Front:** What are the numerical values of degrees of freedom $f$, $C_V$, $C_P$, and $\gamma$ for a monoatomic ideal gas (such as $\text{He}$ or $\text{Ar}$) at ordinary temperature?
**Hint:** Monoatomic gases only possess translational motion in 3 dimensions.
**Solution:**
**Answer:** 
1. $f = 3$ (translational).
2. $C_V = \frac{3R}{2}$.
3. $C_P = \frac{5R}{2}$.
4. $\gamma = \frac{5}{3} \approx 1.67$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [diatomic-gas, ordinary-temperature, degrees-of-freedom]
- **Source:** lesson notes standard values for diatomic gases

**Front:** Why do diatomic gases (like $\text{N}_2$ or $\text{O}_2$) have $f = 5$ at ordinary room temperature instead of $f = 6$?
**Hint:** Consider the rotation axis aligned along the bond connecting the two atoms.
**Solution:**
**Answer:** At ordinary temperatures, diatomic molecules possess 3 translational and 2 rotational degrees of freedom (rotation about the internuclear bond axis has negligible moment of inertia and is frozen out), totaling $f = 5$.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cv-vs-cp, work-done, constant-pressure]
- **Source:** lesson notes comparing constant volume and constant pressure heating

**Front:** Why is the molar heat capacity at constant pressure ($C_P$) always greater than the molar heat capacity at constant volume ($C_V$) for any ideal gas?
**Hint:** Think about what happens to a gas piston when heated at constant pressure versus a rigid box.
**Solution:**
**Answer:** At constant pressure, supplied heat must not only raise internal energy ($dU$) but also perform mechanical expansion work ($P\,dV$) against surroundings, requiring more total heat per Kelvin.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [mayers-relation, cp-cv, thermodynamics]
- **Source:** lesson notes deriving Mayer's relation

**Front:** State and derive Mayer's relation connecting $C_P$ and $C_V$ for an ideal gas.
**Hint:** Use the First Law of Thermodynamics at constant pressure and the ideal gas law $P\,dV = nR\,dT$.
**Solution:**
**Answer:** 
1. First Law at constant pressure: $(dQ)_P = dU + P\,dV$.
2. Express as moles: $n C_P dT = n C_V dT + n R dT$.
3. Dividing by $n dT$ yields Mayer's relation: $C_P - C_V = R$.

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [adiabatic-index, gamma, cp-cv]
- **Source:** lesson notes on adiabatic index definition

**Front:** How is the adiabatic index $\gamma$ defined in terms of molar heat capacities, and what is its expression in terms of degrees of freedom $f$?
**Hint:** $\gamma$ is the ratio of heat capacities.
**Solution:**
**Answer:** $\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [heat-capacities, gamma, equations]
- **Source:** lesson notes expressing $C_V$ and $C_P$ using $\gamma$

**Front:** Express $C_V$ and $C_P$ purely in terms of the universal gas constant $R$ and the adiabatic index $\gamma$.
**Hint:** Solve the simultaneous equations $\frac{C_P}{C_V} = \gamma$ and $C_P - C_V = R$.
**Solution:**
**Answer:** 
1. $C_V = \frac{R}{\gamma - 1}$.
2. $C_P = \frac{\gamma R}{\gamma - 1}$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [temperature-dependence, vibrational-modes, high-temperature]
- **Source:** lesson notes on temperature dependence of heat capacity

**Front:** What happens to the molar heat capacity $C_V$ of a diatomic gas when heated to very high temperatures (e.g., above $2500\text{ K}$), and why?
**Hint:** Think about internal oscillations between atoms within the molecule.
**Solution:**
**Answer:** $C_V$ increases because high thermal energy activates vibrational degrees of freedom (adding vibrational kinetic and potential energy modes, increasing $f$ from $5$ to $7$).

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [assets, pv-diagram, adiabatic-process]
- **Source:** lesson notes adiabatic process PV diagram figure

**Front:** What does the adiabatic index $\gamma$ govern on a pressure-volume ($P$-$V$) diagram during an adiabatic expansion or compression?
**Hint:** Look at the steepness of the curve $PV^\gamma = \text{constant}$ compared to isothermal curves.
**Solution:**
**Answer:** $\gamma$ determines the steepness (slope $\frac{dP}{dV} = -\gamma \frac{P}{V}$) of adiabatic curves on a $P$-$V$ diagram, making them steeper than isothermal curves.

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-linear-polyatomic, degrees-of-freedom, heat-capacity]
- **Source:** lesson notes standard values for polyatomic gases

**Front:** What are the degrees of freedom $f$ and molar heat capacity $C_V$ of a non-linear polyatomic gas (like $\text{CH}_4$ or $\text{H}_2\text{O}$ vapor) at ordinary temperature?
**Hint:** Non-linear molecules can rotate about 3 independent orthogonal axes.
**Solution:**
**Answer:** $f = 6$ (3 translational + 3 rotational), giving $C_V = \frac{6R}{2} = 3R$ at ordinary temperature.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [internal-energy, diatomic-gas, formula]
- **Source:** worked example 1 in lesson notes

**Front:** Calculate the total internal energy $U$ in terms of $R$ for $2\text{ mol}$ of a diatomic ideal gas at $T = 300\text{ K}$.
**Hint:** Use $U = n\left(\frac{fR}{2}\right)T$ with $f = 5$, $n = 2$, and $T = 300$.
**Solution:**
**Answer:** 
1. For diatomic gas at ordinary temperature, $f = 5$.
2. $U = 2 \times \frac{5R}{2} \times 300 = 1500R$.

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cv, cp, monoatomic-gas, formula]
- **Source:** lesson notes on monoatomic gas properties

**Front:** Find the formulas for $C_V$ and $C_P$ of a monoatomic gas in terms of the universal gas constant $R$.
**Hint:** Substitute $f = 3$ into $C_V = \frac{fR}{2}$ and $C_P = C_V + R$.
**Solution:**
**Answer:** 
1. $C_V = \frac{3R}{2}$.
2. $C_P = \frac{5R}{2}$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [units, calories, mayers-relation]
- **Source:** note on Mayer's relation in calories

**Front:** When $C_P$ and $C_V$ are expressed in calories per mole per Kelvin ($\text{cal/(mol}\cdot\text{K)}$), how does Mayer's relation modify?
**Hint:** Include the mechanical equivalent of heat $J \approx 4.18\text{ J/cal}$.
**Solution:**
**Answer:** $C_P - C_V = \frac{R}{J}$, where $J = 4.18\text{ J/cal}$ is Joule's mechanical equivalent of heat.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [degrees-of-freedom, adiabatic-index, formula-proof]
- **Source:** lesson notes derivation of $\gamma = 1 + \frac{2}{f}$

**Front:** Derive the formula $\gamma = 1 + \frac{2}{f}$ starting from $C_V = \frac{fR}{2}$ and $C_P = C_V + R$.
**Hint:** Write $\gamma = \frac{C_P}{C_V} = \frac{C_V + R}{C_V} = 1 + \frac{R}{C_V}$ and substitute $C_V$.
**Solution:**
**Answer:** 
1. $\gamma = \frac{C_P}{C_V} = \frac{C_V + R}{C_V} = 1 + \frac{R}{C_V}$.
2. Substitute $C_V = \frac{fR}{2}$: $\gamma = 1 + \frac{R}{fR/2} = 1 + \frac{2}{f}$.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gamma-comparison, monoatomic, diatomic]
- **Source:** lesson notes comparison of adiabatic indices

**Front:** Between a monoatomic gas and a diatomic gas, which has the higher adiabatic index $\gamma$, and why physically?
**Hint:** Compare $f = 3$ versus $f = 5$ in $\gamma = 1 + \frac{2}{f}$.
**Solution:**
**Answer:** Monoatomic gas has $\gamma = \frac{5}{3} \approx 1.67$, whereas diatomic gas has $\gamma = \frac{7}{5} = 1.40$. Monoatomic has fewer degrees of freedom, so a larger fraction of heat goes directly into translational temperature rise rather than internal rotational storage.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, internal-energy, degrees-of-freedom]
- **Source:** lesson quiz question mix-1 adapted

**Front:** What is the total internal energy $U$ of $2\text{ mol}$ of $\text{CO}_2$ gas at ordinary temperature ($f = 5$) at absolute temperature $T$?
**Hint:** Apply $U = n\left(\frac{fR}{2}\right)T$ with $n = 2$ and $f = 5$.
**Solution:**
**Answer:** 
1. Given $n = 2$, $f = 5$, $T$.
2. $U = 2 \times \frac{5R}{2} \times T = 5RT$.
