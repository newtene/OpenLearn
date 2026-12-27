---
deckId: "jee-physics-waves-and-sound-sound-waves-and-speed-of-longitudinal-waves-deck-01"
lessonId: "jee-physics-waves-and-sound-sound-waves-and-speed-of-longitudinal-waves"
title: "Sound Waves and Speed of Longitudinal Waves - Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Comprehensive 20-card flashcard deck covering nature of sound, pressure waves, speed in fluids and solids, and Laplace correction."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sound-waves, mechanical-waves, longitudinal]
- **Source:** lesson notes ("Nature of Sound Waves")
- **Asset:** assets/sound-compression-rarefaction.webp
- **Front:** Why are sound waves classified as mechanical waves rather than electromagnetic waves?
- **Hint:** Think about what happens to sound in the vacuum of outer space.
- **Solution:** **Answer:** 
1. Sound waves rely on mechanical interactions (collisions and restoring forces) between neighboring particles of a material medium.
2. They cannot travel through a vacuum, whereas electromagnetic waves require no medium.
3. Therefore, sound is strictly a mechanical wave.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [compressions, rarefactions, pressure-waves]
- **Source:** lesson notes ("Nature of Sound Waves")
- **Asset:** assets/sound-compression-rarefaction.webp
- **Front:** What physical changes characterize compressions and rarefactions in a propagating sound wave?
- **Hint:** Consider particle crowding vs spacing and local pressure.
- **Solution:** **Answer:** 
1. **Compressions:** Regions where particles are crowded together, resulting in higher local density and higher pressure above equilibrium.
2. **Rarefactions:** Regions where particles are spread apart, resulting in lower local density and lower pressure below equilibrium.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transverse-waves, longitudinal-waves, fluids]
- **Source:** lesson notes ("Nature of Sound Waves")
- **Front:** Why can transverse mechanical waves propagate in solids but not in liquids or gases (fluids)?
- **Hint:** Consider shearing stress and fluid flow.
- **Solution:** **Answer:** 
1. Transverse waves require restoring forces against shearing (lateral) deformation.
2. Fluids flow readily under shearing stress and cannot sustain static shear forces.
3. Thus, mechanical waves in fluids are purely longitudinal, whereas solids can sustain both shear and compression.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [bulk-modulus, volume-strain, pressure]
- **Source:** lesson notes ("Relating Excess Pressure to Displacement")
- **Front:** What is the fundamental differential relationship between excess pressure $p$ in a fluid element and its volume strain $\frac{\Delta V}{V}$?
- **Hint:** Involves the bulk modulus $B$ and a negative sign.
- **Solution:** **Answer:** 
1. The bulk modulus $B$ relates volume stress (excess pressure $p$) to volume strain.
2. The relation is $p = -B \frac{\Delta V}{V}$.
3. The minus sign ensures that compression ($\Delta V < 0$) produces a positive excess pressure ($p > 0$).

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [displacement-wave, pressure-wave, wave-equation]
- **Source:** lesson notes ("Relating Excess Pressure to Displacement")
- **Front:** If the particle displacement wave is given by $y = y_0 \sin\left[\omega\left(t - \frac{x}{v}\right)\right]$, what is the exact expression for the excess pressure wave $p(x,t)$?
- **Hint:** Use $p = -B \frac{\partial y}{\partial x}$ and differentiate the sine function.
- **Solution:** **Answer:** 
1. Differentiate displacement with respect to $x$: $\frac{\partial y}{\partial x} = -\frac{y_0 \omega}{v} \cos\left[\omega\left(t - \frac{x}{v}\right)\right]$.
2. Multiply by $-B$: $p = -B \frac{\partial y}{\partial x}$.
3. Result: $p = \frac{B y_0 \omega}{v} \cos\left[\omega\left(t - \frac{x}{v}\right)\right]$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pressure-amplitude, bulk-modulus, wave-speed]
- **Source:** lesson notes ("Pressure Amplitude and the $\pi/2$ Phase Shift")
- **Front:** What are two equivalent expressions for the pressure amplitude $p_0$ in terms of displacement amplitude $A$, angular frequency $\omega$, wave speed $v$, and density $\rho$?
- **Hint:** Use $p_0 = \frac{B \omega}{v} A$ and substitute $B = \rho v^2$.
- **Solution:** **Answer:** 
1. In terms of bulk modulus $B$: $p_0 = \frac{B \omega}{v} A = B k A$.
2. In terms of density $\rho$ and wave speed $v$: since $B = \rho v^2$, substituting gives $p_0 = \rho v A \omega$.

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [phase-shift, displacement, pressure]
- **Source:** lesson notes ("Pressure Amplitude and the $\pi/2$ Phase Shift")
- **Front:** What is the phase difference between the particle displacement wave and the excess pressure wave in a longitudinal sound wave, and what does it imply at displacement nodes?
- **Hint:** Displacement is sine, pressure is cosine.
- **Solution:** **Answer:** 
1. The phase difference is $\frac{\pi}{2}$ ($90^\circ$), because displacement varies as sine while excess pressure varies as cosine.
2. At displacement nodes (where particle displacement is zero), excess pressure is at its maximum or minimum ($\pm p_0$).

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [newton-second-law, fluid-element, wave-equation]
- **Source:** lesson notes ("Derivation in a Fluid Element")
- **Front:** Starting from Newton's second law applied to a fluid slice of thickness $\Delta x$ and cross-section $S$, how do we arrive at $-\frac{\partial p}{\partial x} = \rho \frac{\partial^2 y}{\partial t^2}$?
- **Hint:** Equate net force from pressure difference $(\Delta P_1 - \Delta P_2)S$ to mass times acceleration.
- **Solution:** **Answer:** 
1. Net force on element: $F_{\text{net}} = (\Delta P_1 - \Delta P_2)S$.
2. Mass $m = \rho S \Delta x$ and acceleration $a = \frac{\partial^2 y}{\partial t^2}$.
3. Equating $F = ma$: $(\Delta P_1 - \Delta P_2)S = \rho S \Delta x \frac{\partial^2 y}{\partial t^2}$. Dividing by $S \Delta x$ as $\Delta x \to 0$ gives $-\frac{\partial p}{\partial x} = \rho \frac{\partial^2 y}{\partial t^2}$.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [longitudinal-speed, bulk-modulus, density]
- **Source:** lesson notes ("Derivation in a Fluid Element")
- **Front:** By combining the force equation $-\frac{\partial p}{\partial x} = \rho \frac{\partial^2 y}{\partial t^2}$ with the pressure relation $p = -B \frac{\partial y}{\partial x}$, derive the wave speed formula $v = \sqrt{\frac{B}{\rho}}$.
- **Hint:** Substitute $p$ into the derivative and compare with the standard wave equation $\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$.
- **Solution:** **Answer:** 
1. Substitute $p$: $-\frac{\partial}{\partial x}\left(-B \frac{\partial y}{\partial x}\right) = \rho \frac{\partial^2 y}{\partial t^2} \implies B \frac{\partial^2 y}{\partial x^2} = \rho \frac{\partial^2 y}{\partial t^2}$.
2. Rearrange: $\frac{\partial^2 y}{\partial t^2} = \frac{B}{\rho} \frac{\partial^2 y}{\partial x^2}$.
3. Comparing with $\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$ yields $v = \sqrt{\frac{B}{\rho}}$.

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [solid-rod, young-modulus, wave-speed]
- **Source:** lesson notes ("Speed of a Longitudinal Wave in a Solid Rod")
- **Front:** How does the formula for the speed of a longitudinal wave in a solid rod differ from that in a fluid, and why?
- **Hint:** Think about lateral expansion and which elastic modulus applies.
- **Solution:** **Answer:** 
1. In a solid rod, the formula is $v = \sqrt{\frac{Y}{\rho}}$, where $Y$ is Young's modulus.
2. In a fluid, it is $v = \sqrt{\frac{B}{\rho}}$, where $B$ is the bulk modulus.
3. This is because a solid rod is free to bulge sideways when compressed longitudinally, making Young's modulus the relevant restoring elasticity.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solid-vs-gas, speed-of-sound, elasticity]
- **Source:** lesson notes ("Speed of a Longitudinal Wave in a Solid Rod")
- **Front:** Why does sound travel much faster in solids and liquids than in gases despite gases often having lower densities?
- **Hint:** Compare the magnitudes of elastic moduli ($Y$ and $B$) versus pressure/bulk modulus in gases.
- **Solution:** **Answer:** 
1. Wave speed depends on the ratio $\sqrt{\text{Elasticity}/\text{Density}}$.
2. Solid moduli ($Y \sim 10^{11} \text{ N/m}^2$) are enormously larger than gas bulk moduli ($B \sim 10^5 \text{ N/m}^2$).
3. Even though solid densities are higher, the massive increase in elasticity dominates, resulting in much higher sound speeds.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [isothermal-vs-adiabatic, newton, laplace]
- **Source:** lesson notes ("Speed of Sound in an Ideal Gas (Laplace Correction)")
- **Front:** What was Isaac Newton's original assumption regarding sound propagation in air, and why did his calculated speed disagree with experimental values?
- **Hint:** Newton assumed temperature remained constant.
- **Solution:** **Answer:** 
1. Newton assumed sound propagation in air was an **isothermal** process ($PV = \text{constant}$).
2. This gave $B = P$, leading to $v = \sqrt{P/\rho} \approx 280 \text{ m/s}$ at STP.
3. The actual measured speed is $\approx 332 \text{ m/s}$. The process is actually **adiabatic** because compressions and rarefactions happen too fast for heat exchange.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [adiabatic-bulk-modulus, laplace-correction, gamma]
- **Source:** lesson notes ("Deriving the Adiabatic Bulk Modulus")
- **Front:** Starting from the adiabatic relation $PV^\gamma = \text{constant}$, derive the adiabatic bulk modulus $B_{\text{ad}} = \gamma P$.
- **Hint:** Differentiate $PV^\gamma = C$ with respect to $V$, solve for $-V \frac{dP}{dV}$, and identify it as bulk modulus $B$.
- **Solution:** **Answer:** 
1. Differentiate $PV^\gamma = C$: $V^\gamma dP + \gamma P V^{\gamma-1} dV = 0$.
2. Divide by $V^{\gamma-1}$: $V \frac{dP}{dV} + \gamma P = 0 \implies -V \frac{dP}{dV} = \gamma P$.
3. By definition, bulk modulus $B = -V \frac{dP}{dV}$, so $B_{\text{ad}} = \gamma P$.

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [laplace-formula, ideal-gas, sound-speed]
- **Source:** lesson notes ("Speed of Sound in an Ideal Gas")
- **Front:** What is Laplace's final formula for the speed of sound in an ideal gas in terms of pressure $P$, density $\rho$, and adiabatic index $\gamma$?
- **Hint:** Substitute $B_{\text{ad}} = \gamma P$ into $v = \sqrt{B/\rho}$.
- **Solution:** **Answer:** 
1. Using $v = \sqrt{\frac{B}{\rho}}$ with $B = \gamma P$, we get $v = \sqrt{\frac{\gamma P}{\rho}}$.
2. Here $\gamma = \frac{C_P}{C_V}$ is the ratio of principal specific heats.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [temperature-dependence, ideal-gas-law, kelvin]
- **Source:** lesson notes ("Speed of Sound Temperature Dependence")
- **Front:** Express the speed of sound in an ideal gas in terms of absolute temperature $T$, molar mass $M$, and universal gas constant $R$.
- **Hint:** Use the ideal gas law $P = \frac{\rho R T}{M}$ in Laplace's formula.
- **Solution:** **Answer:** 
1. From ideal gas law, $\frac{P}{\rho} = \frac{RT}{M}$.
2. Substitute into $v = \sqrt{\frac{\gamma P}{\rho}}$: $v = \sqrt{\frac{\gamma R T}{M}}$.
3. This shows $v \propto \sqrt{T}$ (where $T$ is in Kelvin).

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [temperature-scaling, sound-speed, kelvin-ratio]
- **Source:** lesson notes ("Temperature Scaling Problem")
- **Front:** If the absolute temperature of air increases by a factor of $4$ (e.g. from $300\text{ K}$ to $1200\text{ K}$), by what factor does the speed of sound increase?
- **Hint:** Use $v \propto \sqrt{T}$.
- **Solution:** **Answer:** 
1. Since $v = \sqrt{\frac{\gamma R T}{M}}$, wave speed is directly proportional to the square root of absolute temperature ($v \propto \sqrt{T}$).
2. If $T$ increases by a factor of $4$, $\sqrt{4} = 2$.
3. Therefore, the speed of sound doubles.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [pressure-independence, isothermal-vs-adiabatic, density]
- **Source:** lesson notes ("Pressure Independence Trap")
- **Front:** If the pressure of an ideal gas is doubled at constant temperature, why doesn't the speed of sound change?
- **Hint:** Check how density $\rho$ changes when pressure $P$ doubles at constant $T$.
- **Solution:** **Answer:** 
1. The formula $v = \sqrt{\frac{\gamma P}{\rho}}$ involves both $P$ and $\rho$.
2. By Boyle's law ($P/\rho = \text{constant}$ at constant $T$), doubling $P$ also doubles density $\rho$.
3. The ratio $\frac{P}{\rho}$ remains unchanged, so pressure changes at constant temperature have zero effect on sound speed.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [humidity-effect, molar-mass, water-vapor]
- **Source:** lesson notes ("Effect of Humidity")
- **Front:** Why is the speed of sound higher in humid air compared to dry air at the same temperature and pressure?
- **Hint:** Compare the molar mass of water vapor ($18\text{ g/mol}$) with dry air ($29\text{ g/mol}$).
- **Solution:** **Answer:** 
1. Water vapor ($H_2O$, $M = 18$) has a lower molar mass than dry air ($N_2$ and $O_2$, average $M \approx 29$).
2. Humid air has a lower average molar mass $\rho$ for the same pressure.
3. Since $v = \sqrt{\frac{\gamma R T}{M}}$, a smaller molar mass $M$ results in a higher speed of sound.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [monatomic-diatomic, gamma, sound-speed]
- **Source:** lesson notes ("Effect of Atomicity ($\gamma$)")
- **Front:** Compare the speed of sound in helium (monatomic, $\gamma = 1.67$) versus hydrogen (diatomic, $\gamma = 1.40$) at the same temperature, given that hydrogen has a much lower molar mass ($2\text{ g/mol}$ vs $4\text{ g/mol}$). Which factor dominates?
- **Hint:** Calculate $\sqrt{\gamma/M}$ for both gases.
- **Solution:** **Answer:** 
1. For Helium: $\gamma = 5/3 \approx 1.67$, $M = 4 \text{ g/mol}$. Ratio term $\sqrt{1.67/4} \approx 0.645$.
2. For Hydrogen: $\gamma = 7/5 = 1.40$, $M = 2 \text{ g/mol}$. Ratio term $\sqrt{1.40/2} \approx 0.837$.
3. Hydrogen has a much higher speed of sound because the lower molar mass $M$ dominates over the difference in $\gamma$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [comprehensive-quiz, pressure-amplitude, formula-application]
- **Source:** lesson notes & quiz ("Comprehensive Practice")
- **Front:** A longitudinal sound wave in a fluid has frequency $f$, displacement amplitude $y_0$, density $\rho$, and bulk modulus $B$. What is the exact formula for its pressure amplitude $p_0$, and how does it scale with frequency?
- **Hint:** Combine $p_0 = \rho v y_0 \omega$ with $v = \sqrt{B/\rho}$ and $\omega = 2\pi f$.
- **Solution:** **Answer:** 
1. Substituting $v = \sqrt{B/\rho}$ and $\omega = 2\pi f$ into $p_0 = \rho v y_0 \omega$ gives $p_0 = 2\pi f y_0 \sqrt{B\rho}$.
2. The pressure amplitude is directly proportional to frequency $f$ and displacement amplitude $y_0$.
