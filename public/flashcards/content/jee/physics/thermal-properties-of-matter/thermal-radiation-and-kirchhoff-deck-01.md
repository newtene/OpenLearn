---
deckId: "jee-physics-thermal-properties-of-matter-thermal-radiation-and-kirchhoff-deck-01"
lessonId: "jee-physics-thermal-properties-of-matter-thermal-radiation-and-kirchhoff"
title: "Thermal Radiation, Energy Coefficients, and Prevost Theory"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Core flashcards covering thermal radiation properties, incident radiation energy splitting, surface coefficients, ideal blackbodies, and Prevost's exchange theory."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [thermal-radiation, heat-transfer, vacuum]
- **Source:** notes.md#key-properties-of-thermal-radiation
- **Asset:** assets/blackbody-cavity.webp

**Front:** What is thermal radiation, and how does it differ from conduction and convection regarding a medium?

**Hint:** Think about how sunlight reaches Earth through empty space.

**Solution:**
**Answer:** Thermal radiation is the transmission of heat energy via electromagnetic waves. Unlike conduction and convection, it requires **no intervening medium** and travels freely through a vacuum at the speed of light ($3 \times 10^8\text{ m/s}$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [incident-radiation, energy-conservation, coefficients]
- **Source:** notes.md#what-happens-when-radiation-hits-a-surface

**Front:** Write the conservation of energy equation for radiant energy $Q$ incident on a body's surface, defining each component.

**Hint:** Incident energy splits into three distinct fates when hitting a surface.

**Solution:**
**Answer:** The equation is $Q = Q_r + Q_a + Q_t$, where $Q$ is total incident radiant energy, $Q_r$ is reflected energy, $Q_a$ is absorbed energy, and $Q_t$ is transmitted energy through the body.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reflectance, absorptance, transmittance, coefficients]
- **Source:** notes.md#what-happens-when-radiation-hits-a-surface

**Front:** What dimensionless relation connects the reflection coefficient ($r$), absorptive coefficient ($a$), and transmittive coefficient ($t$) of a surface?

**Hint:** Divide the energy conservation equation $Q = Q_r + Q_a + Q_t$ by total incident energy $Q$.

**Solution:**
**Answer:** The relation is $r + a + t = 1$, where $r = Q_r/Q$ is reflectance, $a = Q_a/Q$ is absorptance, and $t = Q_t/Q$ is transmittance.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [blackbody, ideal-absorber, coefficients]
- **Source:** notes.md#limiting-cases-and-ideal-blackbodies

**Front:** What are the numerical values of the reflection ($r$), absorption ($a$), and transmission ($t$) coefficients for an ideal blackbody?

**Hint:** An ideal blackbody absorbs 100% of all electromagnetic waves falling on it.

**Solution:**
**Answer:** For an ideal blackbody, $a = 1$, $r = 0$, and $t = 0$. It absorbs all incident radiation without reflecting or transmitting any.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [perfect-reflector, reflector, coefficients]
- **Source:** notes.md#limiting-cases-and-ideal-blackbodies

**Front:** What are the coefficients $r$, $a$, and $t$ for a perfect reflector (ideal mirror)?

**Hint:** It bounces back 100% of incident radiation.

**Solution:**
**Answer:** For a perfect reflector, $r = 1$, $a = 0$, and $t = 0$. It reflects 100% of incident radiation and absorbs nothing.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [lampblack, polished-silver, absorption, sunlight]
- **Source:** notes.md#lampblack-vs-polished-silver-in-sunlight

**Front:** Why does a metal block coated with rough lampblack heat up much faster in sunlight than an identical block with polished silver?

**Hint:** Compare the absorptive coefficient ($a$) of soot versus polished metal.

**Solution:**
**Answer:** Lampblack absorbs about $97\%$ of incident solar radiation ($a \approx 0.97$), whereas polished silver reflects like a mirror and absorbs only about $10\%$ ($a \approx 0.10$). Thus, lampblack captures much more energy and heats rapidly.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [prevost-theory, heat-exchange, continuous-emission]
- **Source:** notes.md#prevosts-theory-of-heat-energy-exchange

**Front:** State Prevost's theory of heat energy exchange regarding bodies at temperatures above absolute zero.

**Hint:** Does emission of radiation ever stop for an object sitting in a room?

**Solution:**
**Answer:** Every body continuously emits as well as absorbs thermal radiation at all temperatures above absolute zero ($0\text{ K}$), regardless of the temperature of its surroundings.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [prevost-theory, emission, absorption, temperature]
- **Source:** notes.md#prevosts-theory-of-heat-energy-exchange

**Front:** What factors control the rate of emission versus the rate of absorption of thermal radiation by a body according to Prevost's theory?

**Hint:** One depends on the body's properties and temperature; the other depends on the surroundings.

**Solution:**
**Answer:** 
1. **Emission rate** depends on the nature of the body's surface and its own temperature ($T_b$).
2. **Absorption rate** depends on the nature of the body's surface and the temperature of its surroundings ($T_s$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [heating, cooling, thermal-equilibrium, prevost-theory]
- **Source:** notes.md#the-three-regimes-of-exchange

**Front:** According to Prevost's theory, what happens to a body's temperature when its rate of emission is less than its rate of absorption?

**Hint:** Think about a cold object placed in a warm room.

**Solution:**
**Answer:** When emission rate < absorption rate ($T_b < T_s$), the body experiences a net gain of heat energy, causing its temperature ($T_b$) to rise (heating regime).

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [thermal-equilibrium, prevost-theory, misconceptions]
- **Source:** notes.md#the-three-regimes-of-exchange

**Front:** (JEE Trap) True or False: When a body reaches thermal equilibrium with its surroundings ($T_b = T_s$), it stops emitting thermal radiation. Explain.

**Hint:** Remember that Prevost's exchange mechanisms do not turn off at equilibrium.

**Solution:**
**Answer:** **False.** Emission and absorption do not stop at equilibrium. The energy radiated per unit time exactly equals the energy absorbed per unit time, resulting in zero *net* heat exchange, so temperature remains constant.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [absolute-zero, limiting-temperature, prevost-theory]
- **Source:** notes.md#limiting-temperature-of-prevosts-theory-0-k

**Front:** Why does Prevost's theory fail or cease to apply at absolute zero ($0\text{ K}$)?

**Hint:** Consider the quantum state of atoms at $0\text{ K}$.

**Solution:**
**Answer:** 
1. At $0\text{ K}$, all atoms remain in their lowest possible (ground) energy state.
2. No atomic transitions are available to release electromagnetic energy.
3. Therefore, thermal emission becomes impossible, making $0\text{ K}$ the limiting temperature of Prevost's theory.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [absorptive-power, coefficient, definition]
- **Source:** notes.md#absorptive-power-a

**Front:** Define the absorptive power ($a$) of a surface as a ratio, and state its range for real surfaces versus ideal blackbodies.

**Hint:** Think of absorbed radiant energy versus total incident radiant energy.

**Solution:**
**Answer:** Absorptive power $a = \frac{Q_a}{Q}$ is the ratio of absorbed radiant energy to total incident energy. For real surfaces, $0 < a < 1$; for an ideal blackbody, $a = 1$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [emissive-power, units, intensity]
- **Source:** notes.md#emissive-power-e

**Front:** What is the physical definition and SI unit of emissive power ($E$) of a surface?

**Hint:** Think of energy emitted per unit area per unit time.

**Solution:**
**Answer:** Emissive power $E = \frac{\Delta Q}{\Delta t \, A}$ is the total radiant heat energy emitted per unit surface area per unit time. Its SI unit is $\text{W/m}^2$ (or $\text{J m}^{-2}\text{ s}^{-1}$).

---

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [spectral-emissive-power, wavelength, distribution]
- **Source:** notes.md#spectral-emissive-power-e_lambda

**Front:** What is spectral emissive power ($E_\lambda$), and how is total emissive power ($E$) obtained from it?

**Hint:** Integration across all wavelengths recovers total emission.

**Solution:**
**Answer:** Spectral emissive power $E_\lambda = \frac{dE}{d\lambda}$ is the emissive power per unit wavelength. Total emissive power $E$ is obtained by integrating across all wavelengths: $E = \int_0^\infty E_\lambda \, d\lambda$.

---

## Card 15
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [emissivity, definition, range]
- **Source:** notes.md#emissivity-e

**Front:** Write the formula for emissivity ($e$) of a real body in terms of its emissive power $E$ and blackbody emissive power $E_0$, and state its range.

**Hint:** Emissivity compares a real body to an ideal blackbody at the same temperature.

**Solution:**
**Answer:** Emissivity is defined as $e = \frac{E}{E_0}$. Its value ranges from $0$ to $1$ ($0 \le e \le 1$), where $e = 1$ for an ideal blackbody and $e = 0$ for a perfect reflector.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [energy-conservation, transmittance, coefficient-calculation]
- **Source:** notes.md#example-1-energy-conservation-for-incident-radiation

**Front:** A glass plate receives $500\text{ J}$ of radiation, reflects $75\text{ J}$, and absorbs $125\text{ J}$. Calculate its transmittive coefficient ($t$).

**Hint:** Use $r + a + t = 1$ after finding $r$ and $a$.

**Solution:**
**Answer:** 
1. Find reflectance $r = \frac{75}{500} = 0.15$.
2. Find absorptance $a = \frac{125}{500} = 0.25$.
3. From $r + a + t = 1$, transmittive coefficient $t = 1 - (0.15 + 0.25) = 0.60$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [emissive-power, emissivity-calculation]
- **Source:** notes.md#example-2-emissive-power-and-emissivity

**Front:** A metal body with surface area $0.10\text{ m}^2$ radiates $300\text{ J}$ of energy in $5\text{ s}$. If an ideal blackbody at the same temperature has emissive power $E_0 = 1000\text{ W/m}^2$, what is the body's emissivity $e$?

**Hint:** First compute $E = \frac{\Delta Q}{\Delta t \, A}$, then divide by $E_0$.

**Solution:**
**Answer:** 
1. Emissive power $E = \frac{300\text{ J}}{(5\text{ s})(0.10\text{ m}^2)} = 600\text{ W/m}^2$.
2. Emissivity $e = \frac{E}{E_0} = \frac{600}{1000} = 0.60$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [blackbody, visible-light, absorption, trap]
- **Source:** notes.md#common-mistakes-and-jee-traps

**Front:** (JEE Trap) Why is it incorrect to assume that only black-painted objects can be ideal blackbodies or that shiny objects absorb zero radiation?

**Hint:** Think about whether absorption applies only to visible light or all electromagnetic wavelengths.

**Solution:**
**Answer:** An ideal blackbody absorbs *all* electromagnetic wavelengths ($a = 1$), not just visible light. Furthermore, polished silver still absorbs about $10\%$ of incident solar radiation, and lampblack absorbs about $97\%$, showing real surfaces are never $100\%$ absorbing across all spectra.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [hollow-cavity, pinhole, blackbody, asset]
- **Source:** notes.md#limiting-cases-and-ideal-blackbodies
- **Asset:** assets/blackbody-cavity.webp

**Front:** How does a hollow cavity with a tiny pinhole successfully simulate an ideal blackbody in practice?

**Hint:** Consider multiple internal reflections.

**Solution:**
**Answer:** Any radiation entering the tiny pinhole undergoes multiple internal reflections inside the cavity walls. With each reflection, a fraction is absorbed, making the probability of escape effectively zero, achieving an effective absorptance of nearly $1$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [prevost-theory, equilibrium, conceptual-quiz]
- **Source:** notes.md#quick-check-try-it-yourself

**Front:** A hot iron ball at $400\text{ K}$ is placed inside a chamber whose walls are at $300\text{ K}$. Does the ball absorb any radiation from the walls while cooling?

**Hint:** Recall Prevost's universal principle for bodies above absolute zero.

**Solution:**
**Answer:** **Yes.** By Prevost's theory, bodies above $0\text{ K}$ continuously emit and absorb radiation. The ball absorbs radiation from the $300\text{ K}$ walls, but because its emission exceeds absorption ($T_b > T_s$), it experiences a net heat loss.
