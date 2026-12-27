---
deckId: "jee-physics-semiconductors-resistivity-and-conductivity-of-semiconductors-deck-01"
lessonId: "jee-physics-semiconductors-resistivity-and-conductivity-of-semiconductors"
title: "Resistivity and Conductivity of Semiconductors - Fundamentals and Conduction"
subject: "Physics"
chapter: "Semiconductors"
description: "Core concepts of conductivity, drift velocity, current density, mobility, and microscopic Ohm's law in conductors."
cardCount: 20
---

# Resistivity and Conductivity of Semiconductors - Fundamentals and Conduction

Core concepts of conductivity, drift velocity, current density, mobility, and microscopic Ohm's law in conductors.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** semiconductors, conductivity, resistivity, introduction
- **Source:** Introduction

**Front:**
How does the electrical behavior of a semiconductor fundamentally differ from that of a metallic conductor at absolute zero ($0\text{ K}$) and at room temperature?

**Hint:**
Consider whether pure silicon has free charge carriers when no thermal energy is present.

**Solution:**
**Answer:** At absolute zero ($0\text{ K}$), a pure semiconductor acts as a perfect insulator with no free charge carriers, whereas metals maintain a high conductivity. At room temperature, thermal excitation enables semiconductors to conduct moderately.

- At $0\text{ K}$, all valence electrons in a semiconductor are locked in covalent bonds.
- Thermal energy at room temperature breaks covalent bonds, creating electron-hole pairs.
- Metals possess an abundance of free electrons even at $0\text{ K}$.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** drift-velocity, conductors, current
- **Source:** Conduction in Conductors

**Front:**
What physical term describes the steady average velocity acquired by free electrons inside a metallic conductor when an external electric field is applied?

**Hint:**
It is not the thermal random velocity, which averages to zero without an electric field.

**Solution:**
**Answer:** Drift velocity ($v_d$).

- Free electrons undergo random thermal motion with zero net displacement.
- An electric field superimposes a slow, steady net directional drift.
- Drift velocity is typically on the order of $10^{-4}\text{ m/s}$ in standard conductors.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** mobility, charge-carriers, electric-field
- **Source:** Current Density and Mobility

**Front:**
What does the mobility ($\mu$) of a charge carrier measure, and what is its standard S.I. unit?

**Hint:**
Think of mobility as the ratio of drift velocity to the driving electric field.

**Solution:**
**Answer:** Mobility measures how easily charge carriers drift through a medium under an electric field. Its S.I. unit is $\text{m}^2\text{/(V s)}$.

- Defined numerically as $\mu = \frac{v_d}{E}$.
- Higher mobility means greater drift velocity per unit electric field.
- Electrons generally have higher mobility than holes in the same semiconductor.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** current, drift-velocity, carrier-concentration
- **Source:** Relating Current and Drift Velocity

**Front:**
Write the exact algebraic expression relating electric current $I$ in a uniform cylindrical conductor to electron number density $n$, cross-sectional area $A$, drift velocity $v_d$, and electronic charge $e$.

**Hint:**
Consider the total charge contained in a volume cylinder of length $v_d \Delta t$ crossing a section in time $\Delta t$.

**Solution:**
**Answer:** $I = n e A v_d$.

- $\Delta Q = n e A v_d \Delta t$ is the charge crossing area $A$ in time $\Delta t$.
- Dividing $\Delta Q$ by $\Delta t$ yields $I = n e A v_d$.
- $n$ is free electron concentration ($\text{m}^{-3}$).

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** current-density, vector-fields, cross-sectional-area
- **Source:** Current Density and Mobility

**Front:**
How is **current density** ($J$) defined in terms of electric current $I$ and uniform cross-sectional area $A$, and what is its relation with drift velocity $v_d$?

**Hint:**
Current density is current flowing perpendicularly per unit area.

**Solution:**
**Answer:** $J = \frac{I}{A} = n e v_d$.

- S.I. unit of current density $J$ is $\text{A/m}^2$.
- Derived from $I = n e A v_d$ by dividing both sides by $A$.
- Represents the directional flow rate of charge per unit area.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** mobility, drift-velocity, electric-field
- **Source:** Current Density and Mobility

**Front:**
Write the formula connecting current density $J$, carrier concentration $n$, electronic charge $e$, carrier mobility $\mu$, and electric field $E$.

**Hint:**
Substitute the relation between drift velocity $v_d$ and mobility $\mu$ into the current density equation.

**Solution:**
**Answer:** $J = n e \mu E$.

- Since mobility is $\mu = \frac{v_d}{E}$, we have $v_d = \mu E$.
- Substituting $v_d$ into $J = n e v_d$ yields $J = n e \mu E$.
- Directly relates microscopic particle motion to macroscopic electric field.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** conductivity, resistivity, microscopic-ohms-law
- **Source:** Conductivity and Resistivity of a Conductor

**Front:**
What is the microscopic form of Ohm's law linking current density $J$, electrical conductivity $\sigma$, and electric field $E$?

**Hint:**
It is the field-theoretic equivalent of $V = IR$.

**Solution:**
**Answer:** $J = \sigma E$.

- Derived by combining macroscopic resistance $R = \frac{\rho \ell}{A}$ with $E = \frac{V}{\ell}$ and $J = \frac{I}{A}$.
- $\sigma = \frac{1}{\rho}$ is electrical conductivity ($\text{mho/m}$).
- Valid at any local point inside a uniform conducting medium.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** conductivity, carrier-concentration, mobility, resistivity
- **Source:** Conductivity and Resistivity of a Conductor

**Front:**
Write the fundamental expression for the electrical conductivity $\sigma$ of a metallic conductor in terms of electron density $n$, electronic charge $e$, and electron mobility $\mu$.

**Hint:**
Compare $J = \sigma E$ with the microscopic drift equation $J = n e \mu E$.

**Solution:**
**Answer:** $\sigma = \frac{1}{\rho} = n e \mu$.

- Equating $J = \sigma E$ and $J = n e \mu E$ gives $\sigma = n e \mu$.
- Resistivity $\rho$ is the reciprocal: $\rho = \frac{1}{n e \mu}$.
- Units: $\sigma$ in $\text{ohm}^{-1}\text{m}^{-1}$ and $\rho$ in $\Omega\text{m}$.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** current, drift-velocity, volume-element
- **Source:** Relating Current and Drift Velocity

**Front:**
Outline the key steps in deriving $I = n e A v_d$ for a cylindrical conductor of length $\ell$ and area $A$.

**Hint:**
Consider the volume of electrons that pass through cross-section $A$ in time interval $\Delta t$.

**Solution:**
**Answer:** 
1. In time $\Delta t$, an electron with drift velocity $v_d$ travels distance $L = v_d \Delta t$.
2. All electrons within a cylinder of volume $V = A v_d \Delta t$ cross the area $A$.
3. Total charge $\Delta Q = (n \cdot A v_d \Delta t) e$.
4. Current $I = \frac{\Delta Q}{\Delta t} = n e A v_d$.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** microscopic-ohms-law, conductivity, derivation
- **Source:** Conductivity and Resistivity of a Conductor

**Front:**
Show how the microscopic Ohm's law $J = \sigma E$ is obtained from macroscopic resistance $R = \frac{\rho \ell}{A}$.

**Hint:**
Express $I$ in terms of $V, \rho, \ell, A$ and use $J = \frac{I}{A}$ and $E = \frac{V}{\ell}$.

**Solution:**
**Answer:**
1. Macroscopic resistance is $R = \frac{\rho \ell}{A}$.
2. Current $I = \frac{V}{R} = \frac{V A}{\rho \ell}$.
3. Current density $J = \frac{I}{A} = \frac{V}{\rho \ell} = \frac{1}{\rho} \left(\frac{V}{\ell}\right)$.
4. Since $\frac{V}{\ell} = E$ and $\frac{1}{\rho} = \sigma$, $J = \sigma E$.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** drift-velocity, numerical, current
- **Source:** Conduction in Conductors

**Front:**
A copper wire of cross-sectional area $1.0 \times 10^{-6}\text{ m}^2$ carries $3.2\text{ A}$. If free electron density is $8.0 \times 10^{28}\text{ m}^{-3}$ and $e = 1.6 \times 10^{-19}\text{ C}$, what is the electron drift velocity?

**Hint:**
Use the rearranged formula $v_d = \frac{I}{n e A}$.

**Solution:**
**Answer:** $v_d = 2.5 \times 10^{-4}\text{ m/s}$.

- $v_d = \frac{3.2}{(8.0 \times 10^{28})(1.6 \times 10^{-19})(1.0 \times 10^{-6})}$
- $v_d = \frac{3.2}{1.28 \times 10^{4}} = 2.5 \times 10^{-4}\text{ m/s}$.
- Demonstrates that drift velocity is extremely small despite rapid electrical signal propagation.

## Card 12

- **Type:** application
- **Difficulty:** hard
- **Tags:** mobility, electric-field, drift-velocity
- **Source:** Current Density and Mobility

**Front:**
An electric field of $500\text{ V/m}$ is applied across a semiconductor rod, causing electrons to drift at $2.5\text{ m/s}$. Calculate the electron mobility $\mu$.

**Hint:**
Use the defining ratio of drift velocity to electric field.

**Solution:**
**Answer:** $\mu = 5.0 \times 10^{-3}\text{ m}^2\text{/(V s)}$.

- $\mu = \frac{v_d}{E}$
- $\mu = \frac{2.5\text{ m/s}}{500\text{ V/m}} = 0.005\text{ m}^2\text{/(V s)}$
- $\mu = 5.0 \times 10^{-3}\text{ m}^2\text{/(V s)}$.

## Card 13

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** conductors, semiconductors, temperature-coefficient
- **Source:** Energy Bands and Temperature Behavior

**Front:**
Compare the temperature coefficient of resistivity ($\alpha$) between metallic conductors and intrinsic semiconductors.

**Hint:**
Think about how resistance changes upon heating for copper versus silicon.

**Solution:**
**Answer:** Metals have a **positive** temperature coefficient ($\alpha > 0$), meaning resistance increases with temperature. Semiconductors have a **negative** temperature coefficient ($\alpha < 0$), meaning resistance decreases with temperature.

- Metals: Increased lattice vibrations hinder electron flow, raising resistivity.
- Semiconductors: Thermal energy breaks covalent bonds, exponentially increasing carrier concentration $n$, which lowers resistivity.

## Card 14

- **Type:** trap
- **Difficulty:** medium
- **Tags:** temperature-dependence, traps, resistivity
- **Source:** Common Mistakes and JEE Traps

**Front:**
**JEE Trap:** A student claims that heating any material always increases its electrical resistance because thermal agitation disrupts electron flow. Why is this incorrect for semiconductors?

**Hint:**
Consider the effect of temperature on carrier concentration $n$ in covalent semiconductor crystals.

**Solution:**
**Answer:** While thermal agitation does scatter carriers (reducing mobility), in semiconductors heating primarily breaks covalent bonds, causing carrier concentration $n$ to rise dramatically. This exponential rise in $n$ outweighs mobility reduction, causing resistance to **decrease**.

- Applies to thermistors and semiconductor devices.
- $\alpha$ is negative for semiconductors.

## Card 15

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** energy-bands, band-gap, conductors, semiconductors
- **Source:** Energy Bands and Temperature Behavior

**Asset:** content/jee/chemistry/solid-state/assets/band-gap-comparison.webp

**Front:**
Based on the energy band diagram for solids, what distinguishes a semiconductor from an insulator in terms of the forbidden energy gap ($E_g$)?

**Hint:**
Examine the magnitude of $E_g$ between the valence band and conduction band.

**Solution:**
**Answer:** Semiconductors possess a **narrow forbidden gap** ($E_g \approx 1\text{ eV}$), allowing thermal excitation to bridge electrons into the conduction band. Insulators possess a **wide forbidden gap** ($E_g > 5\text{ eV}$), preventing thermal excitation.

- Metals: Valence and conduction bands overlap (zero gap).
- Semiconductors: Moderate gap easily overcome at room temperature.

## Card 16

- **Type:** quiz
- **Difficulty:** easy
- **Tags:** mobility, definition, quiz-derived
- **Source:** Conduction in Conductors

**Front:**
Which mathematical expression correctly defines the mobility $\mu$ of a charge carrier having drift velocity $v_d$ in an electric field $E$?

**Hint:**
Mobility is drift velocity per unit electric field strength.

**Solution:**
**Answer:** $\mu = \frac{v_d}{E}$.

- Option check: $\mu = \frac{v_d}{E}$ is the standard defining equation.
- Units: $(\text{m/s}) / (\text{V/m}) = \text{m}^2\text{/(V s)}$.
- Measures carrier agility in response to an electric field.

## Card 17

- **Type:** definition
- **Difficulty:** medium
- **Tags:** energy-bands, valence-band, conduction-band
- **Source:** Energy Bands and Temperature Behavior

**Front:**
What is the physical role of the **valence band** versus the **conduction band** in solid-state electrical conduction?

**Hint:**
Which band contains tightly bound electrons, and which contains mobile free electrons?

**Solution:**
**Answer:** The **valence band** contains bonded valence electrons that do not contribute to net current under normal conditions. The **conduction band** contains free electrons that move freely under an electric field to constitute electric current.

- Conduction requires electrons to be promoted across the forbidden energy gap $E_g$.

## Card 18

- **Type:** formula
- **Difficulty:** easy
- **Tags:** current-density, Ohm-law, macroscopic
- **Source:** Conductivity and Resistivity of a Conductor

**Front:**
Write the macroscopic resistance formula $R$ in terms of resistivity $\rho$, length $\ell$, and cross-sectional area $A$, and state how it relates to conductance $G$.

**Hint:**
Resistance is directly proportional to length and inversely proportional to cross-sectional area.

**Solution:**
**Answer:** $R = \frac{\rho \ell}{A}$, and conductance $G = \frac{1}{R} = \frac{A}{\rho \ell} = \sigma \frac{A}{\ell}$.

- $\rho$ is material resistivity ($\Omega\text{m}$).
- $\sigma$ is conductivity ($\text{mho/m}$).
- S.I. unit of $R$ is ohm ($\Omega$) and $G$ is siemens ($\text{S}$).

## Card 19

- **Type:** application
- **Difficulty:** medium
- **Tags:** current-density, electric-field, conductivity
- **Source:** Conductivity and Resistivity of a Conductor

**Front:**
A conductor has a conductivity of $5.0 \times 10^7\text{ }\Omega^{-1}\text{m}^{-1}$ and experiences an electric field of $0.2\text{ V/m}$. Calculate the current density $J$ inside the conductor.

**Hint:**
Use the microscopic Ohm's law equation $J = \sigma E$.

**Solution:**
**Answer:** $J = 1.0 \times 10^7\text{ A/m}^2$.

- $J = \sigma E = (5.0 \times 10^7\text{ }\Omega^{-1}\text{m}^{-1})(0.2\text{ V/m})$
- $J = 1.0 \times 10^7\text{ A/m}^2$.
- Represents the current flowing per square meter of cross-section.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** drift-velocity, numerical, quiz-derived
- **Source:** Conduction in Conductors

**Front:**
A metallic wire of cross-sectional area $2.0 \times 10^{-6}\text{ m}^2$ carries $6.4\text{ A}$. Given free electron density $8.0 \times 10^{28}\text{ m}^{-3}$ and $e = 1.6 \times 10^{-19}\text{ C}$, what is the electron drift velocity?

**Hint:**
Apply $v_d = \frac{I}{n e A}$.

**Solution:**
**Answer:** $v_d = 2.5 \times 10^{-4}\text{ m/s}$.

- $n e A = (8.0 \times 10^{28})(1.6 \times 10^{-19})(2.0 \times 10^{-6}) = 2.56 \times 10^4\text{ C/m}^3 \cdot \text{m}^2 \dots$ wait, denominator $n e A = 8 \times 10^{28} \times 1.6 \times 10^{-19} \times 2 \times 10^{-6} = 2.56 \times 10^4$.
- $v_d = \frac{6.4}{2.56 \times 10^4} = 2.5 \times 10^{-4}\text{ m/s}$.
- Matches standard JEE numerical evaluation.
