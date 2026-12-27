---
deckId: "jee-physics-thermal-properties-of-matter-conduction-and-thermal-resistance-deck-01"
lessonId: "jee-physics-thermal-properties-of-matter-conduction-and-thermal-resistance"
title: "Heat Conduction and Thermal Resistance Deck 1"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Covers conduction mechanisms, steady vs variable states, Fourier's law, thermal conductivity dimensions and units, thermal resistance, and slab series/parallel combinations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conduction, mechanism, atomic-level]
- **Source:** lesson notes (Modes of Heat Transfer)
- **Front:** What is the fundamental physical mechanism of heat conduction in solid metals, and how does it differ from convection?
- **Hint:** Think about whether the atoms or molecules themselves undergo bulk displacement during heat transfer.
- **Solution:**
  **Answer:** 
  1. In conduction, thermal energy is transferred through free electron collisions and atomic vibrations while all particles remain at their mean positions (no bulk motion).
  2. In convection, thermal energy is transported via actual physical motion of fluid particles (mass transfer).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [steady-state, variable-state, thermal-equilibrium]
- **Source:** lesson notes (Steady State, Variable State, and Thermal Equilibrium)
- **Front:** What is the key physical distinction between the **variable state**, **steady state**, and **thermal equilibrium** in a heat-conducting rod?
- **Hint:** Consider whether temperatures change with time and whether they are uniform across space.
- **Solution:**
  **Answer:** 
  1. **Variable state:** Temperatures at every point change with time as the rod absorbs heat ($T_1 > T_2 > T_3$).
  2. **Steady state:** Temperatures at each point remain constant with time ($dT/dt = 0$), but vary along the length ($T_1 > T_2 > T_3$).
  3. **Thermal equilibrium:** Temperature is completely uniform and identical at *every* point throughout the entire body.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [thermal-conductivity, units, dimensions]
- **Source:** lesson notes (Fourier's Law of Heat Conduction)
- **Front:** What is the SI unit and dimensional formula of thermal conductivity $K$, and what do $K = 0$ and $K = \infty$ represent?
- **Hint:** Derive dimensions from Fourier's law equation $\frac{dQ}{dt} = -KA\frac{dT}{dx}$.
- **Solution:**
  **Answer:** 
  1. **SI Unit:** $\text{W m}^{-1}\text{ K}^{-1}$ or $\text{J s}^{-1}\text{ m}^{-1}\text{ K}^{-1}$.
  2. **Dimensions:** $[M^1 L^1 T^{-3} \theta^{-1}]$.
  3. **Limits:** $K = 0$ represents an ideal (perfect) insulator; $K = \infty$ represents an ideal (perfect) conductor.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [fouriers-law, heat-current, temperature-gradient]
- **Source:** lesson notes (Fourier's Law of Heat Conduction)
- **Front:** State Fourier's law of heat conduction in differential form, explaining the physical significance of the negative sign.
- **Hint:** Relate heat flow rate to cross-sectional area and the spatial derivative of temperature.
- **Solution:**
  **Answer:** 
  1. **Equation:** $\frac{dQ}{dt} = -KA \frac{dT}{dx}$.
  2. **Significance:** The negative sign ensures that heat flows spontaneously from high temperature to low temperature (in the direction of decreasing temperature, where $dT/dx$ is negative).

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [steady-state, slab, heat-flow]
- **Source:** lesson notes (Fourier's Law of Heat Conduction)
- **Front:** Write the steady-state heat conduction equation for a uniform slab of thickness $L$, area $A$, and thermal conductivity $K$ maintained between temperatures $T_H$ and $T_C$.
- **Hint:** Integrate Fourier's law across the thickness $L$ assuming constant temperature gradient.
- **Solution:**
  **Answer:** 
  1. **Formula:** $\frac{Q}{t} = \frac{KA(T_H - T_C)}{L}$.
  2. **Variables:** $A$ is the cross-sectional area perpendicular to heat flow, and $L$ is the conduction path length.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [thermal-resistance, ohms-law-analogy]
- **Source:** lesson notes (Thermal Resistance and the Ohm's Law Analogy)
- **Front:** How is **thermal resistance** $R$ defined in analogy to electrical resistance, and how does thermal Ohm's law express thermal current?
- **Hint:** Rearrange the steady-state slab heat flow equation into the form $\Delta T / R$.
- **Solution:**
  **Answer:** 
  1. **Thermal Resistance:** $R = \frac{L}{KA}$.
  2. **Thermal Ohm's Law:** $i_T = \frac{dQ}{dt} = \frac{T_H - T_C}{R}$, analogous to $I = \frac{\Delta V}{R_{\text{elec}}}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [series-slabs, equivalent-conductivity, derivation]
- **Source:** lesson notes (Slabs in Series)
- **Front:** Derive the formula for the equivalent thermal conductivity $K_{\text{eq}}$ of two slabs of thicknesses $L_1, L_2$ and thermal conductivities $K_1, K_2$ connected in series with equal cross-sectional area $A$.
- **Hint:** Equate total thermal resistance $R_{\text{eq}} = R_1 + R_2$ using $R = L/(KA)$.
- **Solution:**
  **Answer:** 
  1. **Series Resistance:** $\frac{L_1 + L_2}{K_{\text{eq}} A} = \frac{L_1}{K_1 A} + \frac{L_2}{K_2 A}$.
  2. **Simplification:** Cancel area $A$ from all terms.
  3. **Result:** $K_{\text{eq}} = \frac{L_1 + L_2}{\frac{L_1}{K_1} + \frac{L_2}{K_2}}$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallel-slabs, equivalent-conductivity, derivation]
- **Source:** lesson notes (Slabs in Parallel)
- **Front:** Derive the formula for the equivalent thermal conductivity $K_{\text{eq}}$ of two slabs of equal thickness $L$, areas $A_1, A_2$, and conductivities $K_1, K_2$ connected in parallel.
- **Hint:** Use parallel electrical resistance addition $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}$.
- **Solution:**
  **Answer:** 
  1. **Parallel Resistance:** $\frac{K_{\text{eq}}(A_1 + A_2)}{L} = \frac{K_1 A_1}{L} + \frac{K_2 A_2}{L}$.
  2. **Simplification:** Cancel length $L$ from all terms.
  3. **Result:** $K_{\text{eq}} = \frac{K_1 A_1 + K_2 A_2}{A_1 + A_2}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cooking-utensils, thermal-conductivity, specific-heat]
- **Source:** lesson notes (Thermal Conductivity $K$ and Material Properties)
- **Front:** Why are materials with **high thermal conductivity** and **low specific heat capacity** preferred for manufacturing cooking utensils?
- **Hint:** Consider how fast heat spreads across the pan base and how quickly the pan heats up.
- **Solution:**
  **Answer:** 
  1. **High Thermal Conductivity:** Ensures rapid and uniform spreading of heat from the burner across the entire base of the utensil, preventing local burning.
  2. **Low Specific Heat:** Ensures the utensil absorbs minimal thermal energy to reach cooking temperature, saving fuel and heating up quickly.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [composite-slab, heat-flow, numerical]
- **Source:** Worked Example 1 (Heat Flow Through an Aluminium Cube)
- **Front:** An aluminium cube ($K = 209\text{ W/m-}^\circ\text{C}$) of edge $2\text{ m}$ has opposite faces maintained at $100^\circ\text{C}$ and $0^\circ\text{C}$ (adiabatic sides). Calculate the heat flowing through the cube in $5\text{ s}$.
- **Hint:** Compute $A = 2^2\text{ m}^2$ and $L = 2\text{ m}$, then apply $Q = \frac{KA\Delta T t}{L}$.
- **Solution:**
  **Answer:** 
  1. **Parameters:** $A = 4\text{ m}^2$, $L = 2\text{ m}$, $\Delta T = 100^\circ\text{C}$, $t = 5\text{ s}$.
  2. **Calculation:** $Q = \frac{209 \times 4 \times 100 \times 5}{2} = 209,000\text{ J}$.
  3. **Final Result:** $209\text{ kJ}$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-vs-parallel, thermal-conductivity, mean]
- **Source:** Common Mistakes and JEE Traps
- **Front:** Contrast the equivalent thermal conductivity formulas for two equal-length slabs in **series** versus two equal-area slabs in **parallel**.
- **Hint:** Series uses harmonic mean of $K$ values; parallel uses arithmetic mean weighted by area.
- **Solution:**
  **Answer:** 
  1. **Series (equal length $L$):** $K_{\text{eq}} = \frac{2K_1 K_2}{K_1 + K_2}$ (harmonic mean).
  2. **Parallel (equal area $A$):** $K_{\text{eq}} = \frac{K_1 + K_2}{2}$ (arithmetic mean).
  3. **Trap:** Never use arithmetic averaging for series slabs.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [steady-state, misconception, temperature-distribution]
- **Source:** Common Mistakes and JEE Traps (Trap 1)
- **Front:** Why is it incorrect to assume that a uniform metal rod in steady state is in thermal equilibrium?
- **Hint:** Check whether temperature varies spatially along the rod in steady state.
- **Solution:**
  **Answer:** 
  1. **Steady State:** Temperature at each point is constant *with time* ($dT/dt = 0$), but varies *with position* ($T_1 > T_2 > T_3$).
  2. **Thermal Equilibrium:** Requires temperature to be uniform and identical at *every* point throughout the body.

## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [adiabatic-sides, steady-state, experiment]
- **Source:** lesson notes (The Three-Thermometer Insulated Rod Experiment)
- **Asset:** assets/heat-conduction-rod.webp
- **Front:** In the insulated rod experiment shown in the asset, why are the sides of the metal rod wrapped in poor thermal conductors like felt or cotton?
- **Hint:** Prevent lateral heat exchange with the surrounding environment.
- **Solution:**
  **Answer:** 
  1. **Purpose:** To ensure adiabatic boundary conditions (zero radial heat leakage through the sides).
  2. **Result:** All heat flows strictly longitudinally from end $A$ to end $B$, making Fourier's 1D law strictly applicable.

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, equivalent-conductivity, series-slabs]
- **Source:** Adapted from Quiz Question con-3
- **Front:** Two slabs of equal cross-sectional area have lengths $2\ell$ and $\ell$ and thermal conductivities $K$ and $3K$ in series. What is $K_{\text{eff}}$?
- **Hint:** Set $\frac{3\ell}{K_{\text{eff}}} = \frac{2\ell}{K} + \frac{\ell}{3K}$.
- **Solution:**
  **Answer:** 
  1. **Equation:** $\frac{3\ell}{K_{\text{eff}} A} = \frac{2\ell}{KA} + \frac{\ell}{3KA} = \frac{7\ell}{3KA}$.
  2. **Simplification:** $\frac{3}{K_{\text{eff}}} = \frac{7}{3K}$.
  3. **Result:** $K_{\text{eff}} = \frac{9K}{7}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [junction-temperature, kirchhoffs-laws, thermal-currents]
- **Source:** lesson notes (Junction Temperature Problems)
- **Front:** Three identical rods of conductivities $K_1, K_2, K_3$ meet at a common junction. Set up the equation to determine the steady-state junction temperature $T$.
- **Hint:** Apply Kirchhoff's current law to thermal currents flowing away from the junction.
- **Solution:**
  **Answer:** 
  1. **Condition:** Net outgoing thermal current at the junction is zero: $\sum i_{T,\text{outgoing}} = 0$.
  2. **Equation:** $\frac{T - T_1}{R_1} + \frac{T - T_2}{R_2} + \frac{T - T_3}{R_3} = 0$.
  3. **Solution:** Solve the linear equation for $T$.

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [modes, heat-transfer, comparison-table]
- **Source:** lesson notes (Modes of Heat Transfer Table)
- **Front:** Compare conduction, convection, and radiation with respect to medium requirement and transfer speed.
- **Hint:** Radiation needs no medium and travels at light speed; conduction and convection require matter.
- **Solution:**
  **Answer:** 
  1. **Conduction:** Requires solid (or fluid) medium; slow process via particle collisions.
  2. **Convection:** Requires fluid medium; slow process via bulk fluid motion.
  3. **Radiation:** No medium required; extremely fast ($3 \times 10^8\text{ m/s}$ via electromagnetic waves).

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [composite-slab, interface-temperature, series]
- **Source:** Worked Example 5 (Compound Plate in Series)
- **Front:** For two series plates $A$ ($x_A, K_A$) and $B$ ($x_B, K_B$) between temperatures $T_1$ and $T_2$ ($T_1 > T_2$), how do you determine the interface temperature $T_i$?
- **Hint:** Equate the heat current through plate $A$ to the heat current through plate $B$.
- **Solution:**
  **Answer:** 
  1. **Condition:** In steady state, $i_{T,A} = i_{T,B}$.
  2. **Equation:** $\frac{K_A A (T_1 - T_i)}{x_A} = \frac{K_B A (T_i - T_2)}{x_B}$.
  3. **Solution:** Solve algebraically for $T_i$.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [radial-conduction, cylindrical-shell, thermal-resistance]
- **Source:** lesson notes (Thick Cylindrical Shell)
- **Front:** Derive the radial thermal resistance $R_{\text{eq}}$ of a hollow cylindrical shell of length $L$, inner radius $a$, outer radius $b$, and thermal conductivity $k$.
- **Hint:** Integrate elemental cylindrical shells of thickness $dx$ from $a$ to $b$ with area $A(x) = 2\pi x L$.
- **Solution:**
  **Answer:** 
  1. **Elemental Resistance:** $dR = \frac{dx}{k(2\pi x L)}$.
  2. **Integration:** $R_{\text{eq}} = \int_a^b \frac{dx}{2\pi k L x} = \frac{1}{2\pi k L} \ln\left(\frac{b}{a}\right)$.
  3. **Result:** $R_{\text{eq}} = \frac{\ln(b/a)}{2\pi k L}$.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cylindrical-shell, geometry, resistance-formula]
- **Source:** Common Mistakes and JEE Traps (Trap 4)
- **Front:** Why is using the flat slab resistance formula $R = \frac{L}{KA}$ incorrect for calculating radial heat flow through a thick cylindrical pipe?
- **Hint:** In cylindrical geometry, the cross-sectional area $A$ perpendicular to heat flow increases with radius $r$.
- **Solution:**
  **Answer:** 
  1. **Reason:** In a flat slab, area $A$ is constant. In a cylinder, radial heat flows through concentric cylindrical surfaces of area $A(r) = 2\pi r L$, which grows with radius $r$.
  2. **Correction:** Must integrate over $r$, resulting in a logarithmic resistance $\frac{\ln(b/a)}{2\pi k L}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, ice-melting-ratio, series-parallel]
- **Source:** Adapted from Quiz Question con-4
- **Front:** Two identical slabs ($2K$ and $K$) are placed between $100^\circ\text{C}$ and $0^\circ\text{C}$ in series (setup 1) and parallel (setup 2). What is the ratio of ice melting rates $(dQ/dt)_1 / (dQ/dt)_2$?
- **Hint:** Melting rate is proportional to $\Delta T / R_{\text{eq}}$. Compute $R_{\text{eq,series}}$ and $R_{\text{eq,parallel}}$.
- **Solution:**
  **Answer:** 
  1. **Series Resistance:** $(R_{\text{eq}})_1 = \frac{\ell}{2KA} + \frac{\ell}{KA} = \frac{3\ell}{2KA}$.
  2. **Parallel Resistance:** $(R_{\text{eq}})_2 = \left(\frac{2KA}{\ell} + \frac{KA}{\ell}\right)^{-1} = \frac{\ell}{3KA}$.
  3. **Ratio:** $\frac{(R_{\text{eq}})_2}{(R_{\text{eq}})_1} = \frac{\ell / 3KA}{3\ell / 2KA} = \frac{2}{9}$.
