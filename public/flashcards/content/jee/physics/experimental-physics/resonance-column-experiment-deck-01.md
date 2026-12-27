---
deckId: "jee-physics-experimental-physics-resonance-column-experiment-deck-01"
lessonId: "jee-physics-experimental-physics-resonance-column-experiment"
title: "Resonance Column Experiment Fundamentals and Speed of Sound"
subject: "Physics"
chapter: "Experimental Physics"
description: "Core concepts, formulas, derivations, applications, and traps for the resonance column experiment and speed of sound."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [acoustic-resonance, standing-waves, basics]
- **Source:** lesson-intro

**Front:** What physical phenomenon is demonstrated when blowing across the top of a half-empty glass bottle and hearing a distinct musical note?

**Hint:** Think about how trapped air columns respond to sound waves.

**Solution:**
**Answer:** Acoustic resonance occurs when an air column naturally amplifies sound waves whose wavelength matches its characteristic length.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [resonance-tube, apparatus, laboratory]
- **Source:** lesson-tube-construction

**Front:** In the resonance tube apparatus, what serves as the movable closed bottom of the air column?

**Hint:** The apparatus uses a flexible rubber tube connected to a glass tube and a reservoir.

**Solution:**
**Answer:** A variable column of water whose height is controlled by raising or lowering an attached water reservoir and fine-tuned with a pinch cock.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [nodes-antinodes, boundary-conditions, standing-waves]
- **Source:** lesson-end-correction

**Front:** At the water surface inside the resonance tube, what type of wave displacement boundary condition is established?

**Hint:** The water surface acts as a rigid, immovable barrier to air molecules.

**Solution:**
**Answer:** A displacement node (zero molecular displacement) is formed exactly at the water surface.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [speed-of-sound, wave-relation, elasticity-inertia]
- **Source:** lesson-speed-of-sound

**Front:** Write the general theoretical formula for the speed of sound $v$ in a fluid (liquid or gas) in terms of its bulk modulus $B$ and density $\rho$.

**Hint:** It is a square root involving elastic stiffness over inertia.

**Solution:**
**Answer:** 
$$
v = \sqrt{\frac{B}{\rho}}
$$
where $B$ is the bulk modulus of elasticity and $\rho$ is the density of the fluid.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [newton-laplace, isothermal-adiabatic, thermodynamics]
- **Source:** lesson-speed-of-sound

**Front:** State Laplace's correction formula for the speed of sound in a gas, identifying all symbols.

**Hint:** Laplace accounted for rapid adiabatic compressions by introducing the adiabatic index $\gamma$.

**Solution:**
**Answer:** 
$$
v = \sqrt{\frac{\gamma P}{\rho}}
$$
where $\gamma = C_P/C_V$ is the adiabatic index, $P$ is pressure, and $\rho$ is density.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [temperature-correction, speed-of-sound, linearized-formula]
- **Source:** lesson-speed-of-sound

**Front:** Give the linearized temperature correction formula for the speed of sound in air at temperature $t^\circ\text{C}$ in terms of the speed $v_0$ at $0^\circ\text{C}$.

**Hint:** Every degree Celsius rise increases the speed by approximately $0.61\text{ m s}^{-1}$.

**Solution:**
**Answer:** 
$$
v_t = v_0 + 0.61 t
$$
where $v_t$ is the speed at $t^\circ\text{C}$ and $v_0$ is the speed at $0^\circ\text{C}$ in $\text{m s}^{-1}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [fundamental-resonance, closed-open-pipe, wavelength]
- **Source:** lesson-theory-resonance

**Front:** Write down the equation relating the first resonance length $\ell_1$, the end correction $x$, and the wavelength $\lambda$ in a closed-open resonance tube.

**Hint:** The first resonance corresponds to the fundamental quarter-wavelength mode.

**Solution:**
**Answer:** 
$$
\ell_1 + x = \frac{\lambda}{4}
$$
where $\ell_1$ is the measured air column length and $x$ is the end correction at the open mouth.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [second-resonance, first-overtone, wavelength]
- **Source:** lesson-theory-resonance

**Front:** Write down the equation relating the second resonance length $\ell_2$, the end correction $x$, and the wavelength $\lambda$.

**Hint:** The second resonance corresponds to the first overtone (three-quarter wavelength mode).

**Solution:**
**Answer:** 
$$
\ell_2 + x = \frac{3\lambda}{4}
$$
where $\ell_2$ is the length of the air column at the second resonance position.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [wavelength-formula, eliminating-end-correction, working-formula]
- **Source:** lesson-theory-resonance

**Front:** Derive the formula for wavelength $\lambda$ by combining the first ($\ell_1$) and second ($\ell_2$) resonance equations.

**Hint:** Subtract the first resonance equation from the second resonance equation to eliminate $x$.

**Solution:**
**Answer:** 
Subtracting $\ell_1 + x = \frac{\lambda}{4}$ from $\ell_2 + x = \frac{3\lambda}{4}$ gives:
$$
\ell_2 - \ell_1 = \frac{3\lambda}{4} - \frac{\lambda}{4} = \frac{\lambda}{2} \implies \lambda = 2(\ell_2 - \ell_1)
$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [speed-calculation, tuning-fork-frequency, resonance-lengths]
- **Source:** lesson-worked-example-1

**Front:** In a resonance column experiment with a $512\text{ Hz}$ tuning fork, $\ell_1 = 16.0\text{ cm}$ and $\ell_2 = 50.0\text{ cm}$. Calculate the speed of sound in air.

**Hint:** First find $\lambda = 2(\ell_2 - \ell_1)$, then use $v = n\lambda$.

**Solution:**
**Answer:** 
1. Wavelength $\lambda = 2(50.0 - 16.0)\text{ cm} = 68.0\text{ cm} = 0.680\text{ m}$.
2. Speed $v = n\lambda = 512 \times 0.680 = 348.16\text{ m s}^{-1}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [end-correction-calculation, experimental-formula, resonance-lengths]
- **Source:** lesson-theory-resonance

**Front:** Derive the formula for the experimental end correction $x$ in terms of $\ell_1$ and $\ell_2$ without assuming Rayleigh's radius formula.

**Hint:** Express $\lambda$ from both resonance equations and equate them: $4(\ell_1 + x) = \frac{4}{3}(\ell_2 + x)$.

**Solution:**
**Answer:** 
Equating the two expressions for $\lambda$:
$$
4(\ell_1 + x) = \frac{4}{3}(\ell_2 + x) \implies 3\ell_1 + 3x = \ell_2 + x \implies 2x = \ell_2 - 3\ell_1 \implies x = \frac{\ell_2 - 3\ell_1}{2}
$$

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rayleigh-end-correction, tube-radius, tube-diameter]
- **Source:** lesson-end-correction

**Front:** State Lord Rayleigh's theoretical formula for end correction $x$ in terms of internal radius $R$ and internal diameter $D$.

**Hint:** The antinode extends beyond the open rim by a fraction of the tube dimensions.

**Solution:**
**Answer:** 
$$
x = 0.6R = 0.3D
$$
where $R$ is the internal radius and $D$ is the internal diameter of the resonance tube.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [newton-vs-laplace, isothermal-adiabatic, bulk-modulus]
- **Source:** lesson-speed-of-sound

**Front:** Why did Laplace modify Newton's formula for the speed of sound in a gas?

**Hint:** Consider whether sound wave compressions allow sufficient time for heat exchange with the surroundings.

**Solution:**
**Answer:** 
1. Newton assumed isothermal conditions ($PV = \text{constant}$), giving $B = P$.
2. Sound vibrations are too rapid for heat exchange (adiabatic, $PV^\gamma = \text{constant}$), so the correct bulk modulus is $B = \gamma P$, giving a higher predicted speed.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [pressure-effect, temperature-effect, ideal-gas]
- **Source:** lesson-speed-of-sound

**Front:** Compare the effect of changing pressure versus changing temperature on the speed of sound in an ideal gas.

**Hint:** Use the ideal gas equation of state to see how $\frac{P}{\rho}$ depends on $T$.

**Solution:**
**Answer:** 
1. At constant temperature, pressure and density increase proportionally, leaving $\frac{P}{\rho}$ constant (speed is independent of pressure).
2. When temperature changes, $\frac{P}{\rho}$ is proportional to absolute temperature $T$, so speed varies as $v \propto \sqrt{T}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, error-propagation, subtraction-uncertainty]
- **Source:** lesson-error-analysis

**Front:** When calculating the fractional random error $\frac{\delta C}{C}$ from $\ell_2 - \ell_1$, why do absolute errors add ($\delta \ell_1 + \delta \ell_2$) rather than subtract?

**Hint:** Random errors in physical measurements always represent worst-case maximum bounds.

**Solution:**
**Answer:** 
Uncertainties always add in the worst-case scenario regardless of whether quantities are added or subtracted: $\delta(\ell_2 - \ell_1) = \delta \ell_2 + \delta \ell_1$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, second-resonance, length-inequality]
- **Source:** lesson-common-mistakes

**Front:** In a resonance column experiment, why is the second resonance length $\ell_2$ slightly *greater* than $3\ell_1$ ($2x = \ell_2 - 3\ell_1$) rather than exactly equal to $3\ell_1$?

**Hint:** Account for the positive end correction $x > 0$ at the open top.

**Solution:**
**Answer:** 
Since $\ell_2 + x = 3(\ell_1 + x)$, rearranging gives $\ell_2 = 3\ell_1 + 2x$. Because the end correction $x > 0$, $\ell_2$ exceeds $3\ell_1$ by $2x$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [experimental-setup, procedural-steps, workflow]
- **Source:** lesson-experimental-procedure
- **Asset:** assets/overtones-closed-pipe.webp

**Front:** Describe how to correctly excite and position a tuning fork above the open mouth of the resonance tube during the experiment.

**Hint:** Striking surface and vibration plane orientation matter for directing sound waves into the tube.

**Solution:**
**Answer:** 
1. Strike the tuning fork gently on a rubber pad (never on hard metal).
2. Hold it just above the open mouth so its prongs vibrate in a vertical plane to direct sound waves down the tube.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [meniscus-reading, set-square, parallax-error]
- **Source:** lesson-experimental-procedure

**Front:** What optical instrument should be used alongside the metre scale to read the water meniscus accurately without parallax error?

**Hint:** It has a right-angled corner used to align the meniscus with scale markings.

**Solution:**
**Answer:** 
A set square. One perpendicular edge is kept tangential to the water meniscus and the other edge points to the exact reading on the metre scale.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, speed-calculation, numerical]
- **Source:** lesson-quick-check

**Front:** A tuning fork of frequency $480\text{ Hz}$ gives resonance at $\ell_1 = 17.0\text{ cm}$ and $\ell_2 = 52.5\text{ cm}$. What is the speed of sound in air?

**Hint:** Use $v = 2n(\ell_2 - \ell_1)$ after converting centimetres to metres.

**Solution:**
**Answer:** 
1. $\lambda = 2(52.5 - 17.0)\text{ cm} = 2(35.5)\text{ cm} = 71.0\text{ cm} = 0.710\text{ m}$.
2. $v = 480 \times 0.710 = 340.8\text{ m s}^{-1}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, random-error, fractional-error]
- **Source:** lesson-quick-check

**Front:** If $\ell_1 = 17.0\text{ cm}$, $\ell_2 = 52.5\text{ cm}$, and scale least count is $0.1\text{ cm}$, calculate the fractional random error in sound speed.

**Hint:** Fractional error equals $(\delta \ell_2 + \delta \ell_1) / (\ell_2 - \ell_1)$.

**Solution:**
**Answer:** 
1. Sum of absolute uncertainties: $0.1 + 0.1 = 0.2\text{ cm}$.
2. Length difference: $52.5 - 17.0 = 35.5\text{ cm}$.
3. Fractional error: $\frac{0.2}{35.5} \approx 0.00563$ (or $0.56\%$).
