---
deckId: "jee-physics-thermal-properties-of-matter-thermal-radiation-and-kirchhoff-deck-02"
lessonId: "jee-physics-thermal-properties-of-matter-thermal-radiation-and-kirchhoff"
title: "Kirchhoff's Law, Spectral Radiation, and Applications"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Advanced flashcards covering Kirchhoff's law of radiation, spectral emissive versus absorptive power, experimental verification via Leslie container, and desert temperature phenomena."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kirchhoffs-law, spectral-ratio, thermal-radiation]
- **Source:** notes.md#kirchhoffs-law-of-radiation

**Front:** State Kirchhoff's law of radiation in terms of spectral emissive power ($e_\lambda$), spectral absorptive power ($a_\lambda$), and blackbody spectral emissive power ($E_\lambda$).

**Hint:** At a given temperature $T$ and wavelength $\lambda$, the ratio is a universal constant.

**Solution:**
**Answer:** At a given temperature $T$, the ratio of spectral emissive power ($e_\lambda$) to spectral absorptive power ($a_\lambda$) for any body is constant and equals the spectral emissive power ($E_\lambda$) of an ideal blackbody: $\frac{e_\lambda}{a_\lambda} = E_\lambda$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kirchhoffs-law, proportionality, good-absorbers]
- **Source:** notes.md#kirchhoffs-law-of-radiation

**Front:** What qualitative principle regarding emission and absorption is derived directly from Kirchhoff's law?

**Hint:** Think about how good absorbers behave when heated to the same temperature.

**Solution:**
**Answer:** **Good absorbers are good emitters, and bad absorbers are bad emitters.** Mathematically, since $E_\lambda$ is constant at fixed $T$, emissivity is proportional to absorptivity ($e_\lambda \propto a_\lambda$, or $e = a$).

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [leslie-container, ritchie-apparatus, experimental-verification]
- **Source:** notes.md#experimental-confirmation-ritchie-apparatus-and-leslie-container

**Front:** How does the Leslie container in the Ritchie apparatus experimentally confirm Kirchhoff's law?

**Hint:** Fill a hollow metal cube with hot water and compare its blackened versus polished faces.

**Solution:**
**Answer:** A Leslie container maintains all faces at the same temperature using hot water. The matte black face (a good absorber) emits significantly more thermal radiation than the polished metallic face (a poor absorber), proving $e_\lambda \propto a_\lambda$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [deserts, diurnal-temperature, radiation, applications]
- **Source:** notes.md#everyday-application-why-deserts-have-hot-days-and-cold-nights

**Front:** Why do deserts experience extremely hot days but very cold nights? Explain using absorption and Kirchhoff's law.

**Hint:** Sand is rough, dark, and acts as a strong absorber/emitter.

**Solution:**
**Answer:** Desert sand has a high absorptance ($a$ is large), so it absorbs intense solar radiation rapidly during the day (hot days). By Kirchhoff's law, good absorbers are also good emitters, so the sand radiates heat away rapidly at night under clear skies (cold nights).

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kirchhoffs-law, calculation, spectral-power]
- **Source:** notes.md#example-3-applying-kirchhoffs-law-across-two-surfaces

**Front:** At temperature $T$, a blackbody has $E_\lambda = 5.0 \times 10^5\text{ W/m}^3$. If a surface has spectral absorptive power $a_\lambda = 0.70$ at this wavelength, what is its spectral emissive power $e_\lambda$?

**Hint:** Multiply $a_\lambda$ by the blackbody spectral emissive power $E_\lambda$.

**Solution:**
**Answer:** 
1. From Kirchhoff's law, $e_\lambda = a_\lambda E_\lambda$.
2. Substituting values: $e_\lambda = 0.70 \times (5.0 \times 10^5\text{ W/m}^3) = 3.5 \times 10^5\text{ W/m}^3$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kirchhoffs-law, absorptance-calculation]
- **Source:** notes.md#example-3-applying-kirchhoffs-law-across-two-surfaces

**Front:** At temperature $T$, a blackbody has $E_\lambda = 4.0 \times 10^5\text{ W/m}^3$. A surface at the same temperature has spectral emissive power $e_\lambda = 1.2 \times 10^5\text{ W/m}^3$. Calculate its spectral absorptive power $a_\lambda$.

**Hint:** Use $a_\lambda = \frac{e_\lambda}{E_\lambda}$.

**Solution:**
**Answer:** 
1. Rearrange Kirchhoff's law: $a_\lambda = \frac{e_\lambda}{E_\lambda}$.
2. Substituting values: $a_\lambda = \frac{1.2 \times 10^5}{4.0 \times 10^5} = 0.30$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [spectral-distribution, blackbody-spectrum, asset]
- **Source:** notes.md#spectral-emissive-power-e_lambda
- **Asset:** assets/blackbody-spectrum.webp

**Front:** What does a spectral energy distribution curve ($E_\lambda$ versus $\lambda$) for an ideal blackbody illustrate?

**Hint:** How does radiated intensity change across wavelengths at a fixed temperature?

**Solution:**
**Answer:** It illustrates that a blackbody emits continuous radiation across a broad spectrum of wavelengths rather than a single wavelength, with emissive intensity peaking at a specific characteristic wavelength $\lambda_m$ depending on temperature $T$.

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [leslies-cube, thermal-imaging, asset]
- **Source:** notes.md#experimental-confirmation-ritchie-apparatus-and-leslie-container
- **Asset:** assets/leslies-cube.webp

**Front:** What do infrared thermal images of Leslie's cube reveal about polished metal faces versus black-painted faces at uniform temperature?

**Hint:** Look at thermal radiation emission intensity differences.

**Solution:**
**Answer:** Infrared thermal images show that the black-painted face glows brightly (high thermal emission), whereas the polished metal face appears dark (low thermal emission), visually confirming that surface emissivity matches absorptivity.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kirchhoffs-law, temperature-dependence, misconceptions]
- **Source:** notes.md#common-mistakes-and-jee-traps

**Front:** (JEE Trap) True or False: The ratio $\frac{e_\lambda}{a_\lambda}$ remains constant if Body 1 is at $300\text{ K}$ and Body 2 is compared at $600\text{ K}$. Explain.

**Hint:** Kirchhoff's law requires a specific condition on temperature.

**Solution:**
**Answer:** **False.** Kirchhoff's law applies **at a given temperature**. Changing the temperature alters the blackbody spectral emissive power $E_\lambda$, so comparing ratios across different temperatures is invalid.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [good-absorbers, good-emitters, reflection, Kirchhoff]
- **Source:** notes.md#kirchhoffs-law-of-radiation

**Front:** Why are polished teapots or shiny thermos flasks silvered on the outside, in light of Kirchhoff's law?

**Hint:** Shiny surfaces are poor absorbers and therefore poor emitters.

**Solution:**
**Answer:** Shiny metal surfaces have very low absorptivity ($a$ is small). By Kirchhoff's law, they also have very low emissivity ($e$ is small), preventing them from radiating away internal heat and keeping hot liquids hot for longer.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sodium-absorption, spectral-lines, Kirchhoff-application]
- **Source:** notes.md#kirchhoffs-law-of-radiation

**Front:** Explain the appearance of Fraunhofer dark lines in the solar spectrum using Kirchhoff's law.

**Hint:** Cooler outer solar atmosphere absorbs specific wavelengths emitted by the hot solar core.

**Solution:**
**Answer:** The hot solar core emits a continuous spectrum. When this radiation passes through the cooler solar atmosphere containing sodium vapor, sodium atoms absorb specific wavelengths corresponding to their excitation energy (acting as good absorbers at those frequencies), creating dark absorption lines in the solar spectrum.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [summary-table, radiation-quantities, formulas]
- **Source:** notes.md#quick-formula-summary

**Front:** Summarize the defining formulas for total emissive power ($E$), spectral emissive power ($E_\lambda$), and emissivity ($e$).

**Hint:** Think of energy per unit area per second, derivative per wavelength, and ratio to blackbody.

**Solution:**
**Answer:** 
1. $E = \frac{\Delta Q}{\Delta t \, A}$ ($\text{W/m}^2$)
2. $E_\lambda = \frac{dE}{d\lambda}$ ($\text{W/m}^3$)
3. $e = \frac{E}{E_0}$ (unitless, $0 \le e \le 1$)

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transmittance, reflection, absorption, conservation]
- **Source:** notes.md#what-happens-when-radiation-hits-a-surface

**Front:** What is the physical meaning of a transmittive coefficient $t = 1$ versus $t = 0$?

**Hint:** Consider whether radiation passes through or is blocked/reflected.

**Solution:**
**Answer:** 
- $t = 1$ means a perfect transmitter (e.g., ideal vacuum or transparent quartz) letting 100% of radiation pass through.
- $t = 0$ means an opaque body (e.g., metals) transmitting zero radiation.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [prevost-theory, cooling-body, absorption, trap]
- **Source:** notes.md#common-mistakes-and-jee-traps

-- **Front:** (JEE Trap) True or False: A body cooling in a colder room emits radiation but absorbs nothing from the room. Explain.

**Hint:** Revisit Prevost's fundamental two-way exchange principle.

**Solution:**
**Answer:** **False.** According to Prevost's theory, emission and absorption occur continuously. The cooling body still absorbs radiation from the room walls; however, its emission rate exceeds its absorption rate, resulting in a net loss of heat.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [burn-injuries, medical, thermal-radiation, emission]
- **Source:** notes.md#prevosts-theory-of-heat-energy-exchange

**Front:** Why does human skin (which has an emissivity of about $0.98$ in the infrared region) act as an excellent thermal emitter and absorber?

**Hint:** Relate high emissivity to absorptivity via Kirchhoff's law.

**Solution:**
**Answer:** With $e \approx 0.98$ (very close to an ideal blackbody in the infrared spectrum), human skin readily absorbs incoming thermal radiation and efficiently radiates body heat to maintain thermal equilibrium with comfortable surroundings.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integral-emissive-power, wavelength-band, formulas]
- **Source:** notes.md#spectral-emissive-power-e_lambda

**Front:** How do you calculate the total emissive power $E$ from spectral emissive power $E_\lambda$, and how do you find emissive power between two wavelengths $\lambda_1$ and $\lambda_2$?

**Hint:** Use definite integrals over wavelength ranges.

**Solution:**
**Answer:** 
1. Total emissive power: $E = \int_0^\infty E_\lambda \, d\lambda$.
2. Emissive power between $\lambda_1$ and $\lambda_2$: $E_{\lambda_1 \to \lambda_2} = \int_{\lambda_1}^{\lambda_2} E_\lambda \, d\lambda$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reflection-power, absorption-power, transmission-power]
- **Source:** notes.md#what-happens-when-radiation-hits-a-surface

**Front:** What are reflection power, absorption power, and transmission power in percentage terms?

**Hint:** Multiply coefficients $r, a, t$ by 100%.

**Solution:**
**Answer:** They are the respective coefficients expressed as percentages: $\text{Reflection power} = r \times 100\%$, $\text{Absorption power} = a \times 100\%$, and $\text{Transmission power} = t \times 100\%$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [surface-coefficients, opacity, transmission]
- **Source:** notes.md#what-happens-when-radiation-hits-a-surface

**Front:** For an opaque body, what simplifies in the energy conservation equation $r + a + t = 1$?

**Hint:** Opaque bodies do not let light pass through.

**Solution:**
**Answer:** For an opaque body, transmittance $t = 0$. Therefore, the equation simplifies to $r + a = 1$, meaning reflectance and absorptivity sum to 1.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [cavity-blackbody, multiple-reflections, pinhole]
- **Source:** notes.md#limiting-cases-and-ideal-blackbodies
- **Asset:** assets/blackbody-cavity.webp

**Front:** In a cavity blackbody, why does the size of the pinhole need to be extremely small compared to the internal surface area of the hollow sphere?

**Hint:** Prevent radiation from bouncing back out before being absorbed.

**Solution:**
**Answer:** A tiny pinhole ensures that any ray entering undergoes numerous internal reflections across the large inner surface area, trapping and absorbing virtually 100% of the incident energy and preventing re-emission out the hole.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [kirchhoffs-law, spectral-calculation, quiz-practice]
- **Source:** notes.md#quick-check-try-it-yourself

**Front:** At temperature $T$, a blackbody has $E_\lambda = 6.0 \times 10^5\text{ W/m}^3$. A surface at the same temperature has spectral absorptive power $a_\lambda = 0.40$. If $300\text{ J}$ of radiation of wavelength $\lambda$ falls on this surface, how much energy is absorbed?

**Hint:** Use $Q_a = a_\lambda Q$ after finding $a_\lambda$ from Kirchhoff's law.

**Solution:**
**Answer:** 
1. Absorptive power is given as $a_\lambda = 0.40$ (or derived via Kirchhoff's law).
2. Absorbed energy $Q_a = a_\lambda Q = 0.40 \times 300\text{ J} = 120\text{ J}$.
