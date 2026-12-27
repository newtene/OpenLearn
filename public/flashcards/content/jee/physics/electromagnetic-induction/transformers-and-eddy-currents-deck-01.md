---
deckId: "jee-physics-electromagnetic-induction-transformers-and-eddy-currents-deck-01"
lessonId: "jee-physics-electromagnetic-induction-transformers-and-eddy-currents"
title: "Transformers and Eddy Currents - Deck 1"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Core principles, ideal transformer equations, power conservation, turns ratio, and energy losses."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformers, mutual-induction, alternating-current]
- **Source:** lesson-intro

**Front:** What physical principle is the fundamental operational basis of a transformer?
**Hint:** It involves two magnetically coupled coils where changing current in one induces EMF in the other.
**Solution:**
**Answer:** Mutual induction between the primary and secondary windings through a shared magnetic core.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transformers, construction, core]
- **Source:** lesson-structure

**Front:** What is the primary purpose of the laminated soft iron core in a transformer?
**Hint:** It links the magnetic flux and minimizes unwanted energy dissipation inside the core.
**Solution:**
**Answer:** To guide and concentrate the magnetic flux from the primary to the secondary winding while minimizing eddy current and hysteresis heating losses.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [eddy-currents, foucault-currents, magnetism]
- **Source:** eddy-currents-definition

**Front:** What are eddy currents (also known as Foucault's currents)?
**Hint:** They are induced currents swirling inside bulk metal rather than flowing along thin wires.
**Solution:**
**Answer:** Circulating loops of induced current produced inside bulk metal bodies when exposed to a time-varying magnetic field or when moving through a magnetic field.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformers, faraday-law, emf]
- **Source:** ideal-transformer-equations

**Front:** Write the equation relating the induced EMF $E_1$ in the primary coil to the rate of change of magnetic flux $\frac{d\phi_B}{dt}$ and number of turns $N_1$.
**Hint:** Apply Faraday's law of electromagnetic induction for $N_1$ turns.
**Solution:**
**Answer:** $E_1 = -N_1 \frac{d\phi_B}{dt}$, where the negative sign indicates Lenz's law opposition.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [transformers, turns-ratio, voltage]
- **Source:** step-2-turns-ratio

**Front:** What is the fundamental relation between the ratio of secondary to primary voltages ($\frac{V_2}{V_1}$) and the turns ratio ($\frac{N_2}{N_1}$) for an ideal transformer?
**Hint:** Voltage scales directly with the number of turns.
**Solution:**
**Answer:** $\frac{V_2}{V_1} = \frac{N_2}{N_1}$, assuming zero winding resistance and negligible flux leakage.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transformers, power-conservation, current-ratio]
- **Source:** step-3-power-conservation

**Front:** State the power conservation equation for an ideal 100% efficient transformer linking primary voltage $V_1$, primary current $I_1$, secondary voltage $V_2$, and secondary current $I_2$.
**Hint:** Input electrical power equals output electrical power.
**Solution:**
**Answer:** $I_1 V_1 = I_2 V_2$, which leads to the current ratio $\frac{I_2}{I_1} = \frac{V_1}{V_2} = \frac{N_1}{N_2}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [transformers, induced-emf, calculus]
- **Source:** worked-example-6

**Front:** If the magnetic flux per turn in an ideal transformer core varies as $\phi_B(t) = \phi_0 \sin(\omega t)$, write the expression for the peak primary induced EMF $E_{1,\text{max}}$ for $N_1$ turns.
**Hint:** Differentiate flux with respect to time and take the maximum amplitude.
**Solution:**
**Answer:** $E_{1,\text{max}} = N_1 \omega \phi_0$, obtained by taking the time derivative of $\phi_B(t)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transformers, derivation, turns-ratio]
- **Source:** step-2-turns-ratio

**Front:** Outline the two key steps to derive the voltage ratio equation $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ for an ideal transformer.
**Hint:** Write Faraday's law for both coils and divide the two equations.
**Solution:**
**Answer:** 
1. Write $E_1 = -N_1 \frac{d\phi_B}{dt}$ and $E_2 = -N_2 \frac{d\phi_B}{dt}$ assuming shared flux.
2. Divide $E_2$ by $E_1$ to eliminate $-\frac{d\phi_B}{dt}$, yielding $\frac{E_2}{E_1} = \frac{N_2}{N_1}$, and equate EMFs to terminal voltages $V_2, V_1$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [transformers, derivation, power-conservation]
- **Source:** step-3-power-conservation

**Front:** Show how the current ratio $\frac{I_2}{I_1} = \frac{N_1}{N_2}$ is derived from power conservation in an ideal transformer.
**Hint:** Equate input power to output power and substitute the voltage turns ratio.
**Solution:**
**Answer:**
1. Assume 100% efficiency so input power equals output power: $V_1 I_1 = V_2 I_2$.
2. Rearrange to $\frac{I_2}{I_1} = \frac{V_1}{V_2}$.
3. Substitute $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ to get $\frac{I_2}{I_1} = \frac{N_1}{N_2}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [transformers, step-up, power-transmission]
- **Source:** lesson-intro

**Front:** Why are step-up transformers used at power generation stations for long-distance electrical power transmission?
**Hint:** Think about $I^2 R$ resistive heating losses in transmission cables.
**Solution:**
**Answer:** Step-up transformers increase voltage and proportionately decrease current, significantly reducing $I^2 R$ resistive power losses along long transmission lines.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [transformers, efficiency, losses]
- **Source:** energy-losses-table

**Front:** How do engineers eliminate or minimize flux leakage in a practical transformer?
**Hint:** It relates to the physical arrangement of the primary and secondary windings on the core.
**Solution:**
**Answer:** By winding the primary and secondary coils tightly **one over the other** on the same core limb rather than placing them on separate limbs.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [eddy-currents, induction-stove, damping]
- **Source:** eddy-currents-applications

**Front:** Explain how induction cooktops utilize eddy currents to heat cooking vessels.
**Hint:** High-frequency AC coils generate rapidly changing magnetic fields beneath the vessel base.
**Solution:**
**Answer:** An alternating magnetic field induces intense eddy currents in the ferromagnetic base of the pot, generating rapid Joule ($I^2 R$) heating directly inside the vessel.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [transformers, step-up, step-down]
- **Source:** step-2-turns-ratio

**Front:** Compare step-up and step-down transformers in terms of turns ratio ($N_2/N_1$), voltage relation, and current relation.
**Hint:** Contrast $N_2 > N_1$ versus $N_2 < N_1$.
**Solution:**
**Answer:** 
- **Step-up:** $N_2 > N_1$, $V_2 > V_1$, $I_2 < I_1$.
- **Step-down:** $N_2 < N_1$, $V_2 < V_1$, $I_2 > I_1$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [eddy-currents, metal-loop, metal-sheet]
- **Source:** metal-loop-vs-metal-sheet

**Front:** Contrast the opposing magnetic braking force experienced by a thin wire loop ($F_1$) versus a solid metal sheet ($F_2$) when both exit a uniform magnetic field at equal speed.
**Hint:** Compare the effective electrical resistance and resulting induced current magnitude.
**Solution:**
**Answer:** The solid metal sheet supports massive circulating eddy-current loops with much lower resistance than the thin wire loop, producing a vastly stronger magnetic damping force ($F_1 \lll F_2$).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [transformers, frequency, misconceptions]
- **Source:** step-3-power-conservation

**Front:** **JEE Trap:** A student claims that a step-up transformer increases both the voltage and the frequency of the AC signal. Why is this incorrect?
**Hint:** Check whether energy or periodicity is altered by mutual induction.
**Solution:**
**Answer:** Incorrect. A transformer changes voltage and current levels via mutual induction, but the frequency of the alternating magnetic flux and output voltage **remains exactly equal** to the input AC source frequency.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [transformers, dc, misconceptions]
- **Source:** lesson-intro

**Front:** **JEE Trap:** Can a transformer operate when connected to a steady Direct Current (DC) source? Explain why or why not.
**Hint:** Transformers require a time-varying magnetic flux $\frac{d\phi_B}{dt}$.
**Solution:**
**Answer:** No. DC produces a constant magnetic flux ($\frac{d\phi_B}{dt} = 0$), so no induced EMF is produced in the secondary coil, and the primary coil may overheat due to pure ohmic resistance without inductive reactance.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [transformers, core, laminated-core]
- **Source:** laminated-core-eddy-currents-figure

**Front:** In a transformer core diagram, why are the thin steel sheets coated with a non-conductive varnish layer?
**Hint:** It acts as an electrical barrier between adjacent laminations.
**Solution:**
**Answer:** To electrically insulate adjacent steel sheets from one another, breaking up continuous transverse paths and suppressing large circulating eddy currents to minimize core heating.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [transformers, turns-ratio, numerical]
- **Source:** quiz-question-3-adapted

**Front:** An ideal transformer has $200$ primary turns and $800$ secondary turns. If connected to a $100\text{ V}$ AC source supplying a $20\text{ A}$ primary current, what are the secondary voltage and secondary current?
**Hint:** Use $\frac{V_2}{V_1} = \frac{N_2}{N_1}$ and $I_2 = I_1 \frac{N_1}{N_2}$.
**Solution:**
**Answer:** 
1. Secondary voltage: $V_2 = 100 \times \frac{800}{200} = 400\text{ V}$.
2. Secondary current: $I_2 = 20 \times \frac{200}{800} = 5\text{ A}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [eddy-currents, magnetic-braking, deadbeat]
- **Source:** eddy-currents-applications

**Front:** What is "dead-beat damping" in sensitive moving-coil galvanometer needles, and how is it achieved using eddy currents?
**Hint:** Oscillating needles need to come to rest quickly without continuous swinging.
**Solution:**
**Answer:** Rapid cessation of needle oscillations achieved by winding the coil on a non-magnetic metallic (e.g., aluminum) frame; eddy currents induced in the frame create opposing magnetic braking forces that bring the pointer quickly to rest.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [eddy-currents, induction-furnace, high-temperature]
- **Source:** eddy-currents-applications

**Front:** How do induction furnaces exploit eddy currents to melt high-purity metals inside a crucible?
**Hint:** High-frequency, high-current alternating magnetic fields create massive Joule heating.
**Solution:**
**Answer:** Passing a very high-frequency, high-current AC through surrounding coils induces extremely intense eddy currents within the metal charge inside the crucible, generating localized melting temperatures without combustion flames.
