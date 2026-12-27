---
deckId: "jee-physics-electromagnetic-induction-mutual-inductance-and-coupled-coils-deck-02"
lessonId: "jee-physics-electromagnetic-induction-mutual-inductance-and-coupled-coils"
title: "Mutual Inductance and Coupled Coils: Series Combinations and Magnetic Energy"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Series aiding and opposing coils, laboratory measurement of M, coupled magnetic energy, and RC transient circuits."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** series-combination, coupled-coils, aiding
- **Source:** lesson-series-aiding

**Front:** What is a **series aiding** connection for two mutually coupled inductors, and how do their magnetic fluxes interact?

**Hint:** Current enters both coils in the same winding sense.

**Solution:**
**Answer:** Series aiding occurs when two coupled inductors are connected so that current flows through both in the same winding direction, causing their magnetic fluxes to reinforce and add constructively.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** equivalent-inductance, series-aiding, coupled-coils
- **Source:** lesson-series-aiding-formula

**Front:** Write the formula for the equivalent inductance $L_{\text{eq}}$ of two coils with self-inductances $L_A$ and $L_B$ and mutual inductance $M$ connected in series aiding.

**Hint:** Add self-inductances and account for both mutual flux interactions ($+2M$).

**Solution:**
**Answer:** The equivalent inductance for series aiding is:
$$L_1 = L_A + L_B + 2M$$

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** series-combination, coupled-coils, opposing
- **Source:** lesson-series-opposing

**Front:** What is a **series opposing** connection for two mutually coupled inductors, and how do their magnetic fluxes interact?

**Hint:** Current flows in opposite winding senses through the two coils.

**Solution:**
**Answer:** Series opposing occurs when two coupled inductors are connected so that current flows in opposite winding senses, causing their mutual magnetic fluxes to oppose and partially cancel their self-fluxes.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** equivalent-inductance, series-opposing, coupled-coils
- **Source:** lesson-series-opposing-formula

**Front:** Write the formula for the equivalent inductance $L_{\text{eq}}$ of two coils ($L_A, L_B, M$) connected in series opposing.

**Hint:** Mutual fluxes subtract from the self-inductances.

**Solution:**
**Answer:** The equivalent inductance for series opposing is:
$$L_2 = L_A + L_B - 2M$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** measurement, mutual-inductance, lab-formula
- **Source:** lesson-measuring-m

**Front:** Derive the laboratory formula for determining mutual inductance $M$ by measuring the total equivalent inductances $L_1$ (aiding) and $L_2$ (opposing).

**Hint:** Subtract $L_2$ from $L_1$.

**Solution:**
**Answer:** 
1. Given $L_1 = L_A + L_B + 2M$ and $L_2 = L_A + L_B - 2M$.
2. Subtracting the two equations gives $L_1 - L_2 = 4M$.
3. Solving for $M$ yields $M = \frac{L_1 - L_2}{4}$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** series-combination, calculation, numbers
- **Source:** quiz-adaptation-3

**Front:** Two coupled coils in series aiding give $20\text{ mH}$, and in series opposing give $12\text{ mH}$. Calculate their mutual inductance $M$.

**Hint:** Use $M = \frac{L_1 - L_2}{4}$.

**Solution:**
**Answer:** 
1. Substitute $L_1 = 20\text{ mH}$ and $L_2 = 12\text{ mH}$.
2. $M = \frac{20 - 12}{4} = \frac{8}{4} = 2\text{ mH}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** magnetic-energy, derivation, reciprocity
- **Source:** lesson-energy-derivation

**Front:** Outline the three-step energy-building derivation that proves the total magnetic energy stored in two coupled circuits is $U_M = \frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \frac{1}{2}L_2 I_2^2$.

**Hint:** Ramp $I_1$ with $I_2=0$, then ramp $I_2$ while holding $I_1$ constant against back-EMF.

**Solution:**
**Answer:** 
1. Ramp $I_1$ from 0 to final value while keeping $I_2 = 0$, storing $\frac{1}{2}L_1 I_1^2$.
2. Ramp $I_2$ from 0 to $I_2$ while holding $I_1$ constant; source in circuit 1 supplies $I_1 M \frac{di_2}{dt}$, contributing $M I_1 I_2$.
3. Add self-energy of circuit 2 ($\frac{1}{2}L_2 I_2^2$) to get the total $U_M$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** reciprocity-proof, energy-invariance, mutual-inductance
- **Source:** lesson-reciprocity-proof

**Front:** How does the path-independence of stored magnetic energy prove the Reciprocity Theorem $M_{12} = M_{21}$?

**Hint:** Compare ramping circuit 1 first vs. ramping circuit 2 first.

**Solution:**
**Answer:** Since magnetic energy depends only on final currents, ramping circuit 2 first gives $U_M = \frac{1}{2}L_1 I_1^2 + M_{21} I_1 I_2 + \frac{1}{2}L_2 I_2^2$. Comparing with the reverse order ($M_{12}$) proves $M_{12} = M_{21} = M$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** magnetic-energy, total-flux, symmetric-form
- **Source:** lesson-energy-flux-form

**Front:** Express the total magnetic energy $U_M$ of two coupled circuits in terms of their total magnetic fluxes $\phi_1$ and $\phi_2$ and currents $I_1$ and $I_2$.

**Hint:** Factor $U_M = \frac{1}{2}I_1(L_1 I_1 + M I_2) + \dots$

**Solution:**
**Answer:** The symmetric energy form is:
$$U_M = \frac{1}{2} I_1 \phi_1 + \frac{1}{2} I_2 \phi_2$$
where $\phi_1 = L_1 I_1 + M I_2$ and $\phi_2 = L_2 I_2 + M I_1$ are the total fluxes.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** magnetic-energy, calculation, numbers
- **Source:** quiz-adaptation-5

**Front:** Calculate the total magnetic energy stored when $L_1 = 2\text{ H}$, $L_2 = 3\text{ H}$, $M = 1\text{ H}$, carrying steady aiding currents $I_1 = 2\text{ A}$ and $I_2 = 2\text{ A}$.

**Hint:** Use $U_M = \frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \frac{1}{2}L_2 I_2^2$.

**Solution:**
**Answer:** 
1. $U_M = \frac{1}{2}(2)(2)^2 + (1)(2)(2) + \frac{1}{2}(3)(2)^2$.
2. $U_M = 4 + 4 + 6 = 14\text{ J}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** transient-circuits, rc-circuit, differential-equation
- **Source:** worked-example-6

**Front:** Describe the differential equation setup for finding the capacitor current $i_{\text{cap}}(t)$ in an outer $R$-$C$ loop coupled to an inner loop carrying current $i = 2t^2$.

**Hint:** Apply KVL: induced EMF minus capacitor voltage minus resistor drop equals zero, then differentiate.

**Solution:**
**Answer:** 
1. Induced EMF in outer loop: $e(t) = M \frac{di}{dt} = \frac{2\mu_0 \pi a^2 t}{b}$.
2. KVL: $e(t) - \frac{q}{C} - i_{\text{cap}} R = 0$.
3. Differentiating with respect to $t$ yields $R \frac{di_{\text{cap}}}{dt} + \frac{i_{\text{cap}}}{C} = \frac{2\mu_0 \pi a^2}{b}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** transient-circuits, steady-state, exponential
- **Source:** worked-example-6-steady

**Front:** For the $R$-$C$ outer loop in Card 11 with inner current $i = 2t^2$, what steady-state current is approached as $t \to \infty$?

**Hint:** Solve the first-order linear differential equation and take the limit as $e^{-t/RC} \to 0$.

**Solution:**
**Answer:** 
1. Solution is $i_{\text{cap}}(t) = \frac{2\mu_0 \pi a^2 C}{b}\left(1 - e^{-t/RC}\right)$.
2. As $t \to \infty$, the exponential term vanishes.
3. Steady-state current is $I_{\text{steady}} = \frac{2\mu_0 \pi a^2 C}{b}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** series-aiding, series-opposing, comparison
- **Source:** lesson-comparison-series

**Front:** Compare series aiding and series opposing inductor connections in terms of equivalent inductance and magnetic flux alignment.

**Hint:** Do fluxes reinforce or cancel? Is $L_{\text{eq}}$ larger or smaller?

**Solution:**
**Answer:** 
1. **Aiding:** Fluxes reinforce ($L_1 = L_A + L_B + 2M$), yielding a higher equivalent inductance.
2. **Opposing:** Fluxes cancel ($L_2 = L_A + L_B - 2M$), yielding a lower equivalent inductance.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, series-coils, sign-convention
- **Source:** lesson-series-trap

**Front:** **JEE Trap:** A student uses $L_{\text{eq}} = L_1 + L_2 - M$ for series aiding coupled coils. What is the error?

**Hint:** Recall the number of mutual inductance terms in series combinations.

**Solution:**
**Answer:** The error is twofold: first, aiding coils add mutual flux, so the term is $+2M$, not $-M$; second, mutual flux links *both* coils mutually, contributing $+M$ from $A$ to $B$ and $+M$ from $B$ to $A$, totaling $2M$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** visualization, series-connections, terminals
- **Source:** lesson-assets-series

**Front:** Describe how terminal connections (dot convention or winding sense) determine whether two series coils are aiding or opposing.

**Hint:** Trace current entry and winding orientation.

**Solution:**
**Answer:** Connecting the finish terminal of coil $A$ to the start terminal of coil $B$ with current flowing in the same winding sense produces series aiding. Reversing one connection forces opposite current flow senses, producing series opposing.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** conceptual, test-prep, review
- **Source:** quiz-adaptation-3-review

**Front:** Why does subtracting series opposing inductance ($L_2$) from series aiding inductance ($L_1$) eliminate the self-inductances $L_A$ and $L_B$?

**Hint:** Look at $L_1 - L_2 = (L_A + L_B + 2M) - (L_A + L_B - 2M)$.

**Solution:**
**Answer:** Self-inductances $L_A$ and $L_B$ appear with identical positive signs in both $L_1$ and $L_2$, so their difference is zero, leaving exactly $4M$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** energy, test-prep, calculation
- **Source:** quiz-adaptation-5-review

**Front:** In a coupled system with $L_1 = 2\text{ H}$, $L_2 = 3\text{ H}$, and $M = 1\text{ H}$, what percentage of the total energy $U_M = 14\text{ J}$ (for $I_1 = I_2 = 2\text{ A}$) is contributed by the mutual interaction term?

**Hint:** Compute the mutual energy term divided by total energy.

**Solution:**
**Answer:** 
1. Mutual energy contribution = $M I_1 I_2 = (1)(2)(2) = 4\text{ J}$.
2. Total energy = $14\text{ J}$.
3. Percentage = $\frac{4}{14} \times 100\% \approx 28.6\%$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** energy, conservative-system, definitions
- **Source:** lesson-energy-summary

**Front:** Why is the stored magnetic energy $U_M$ independent of the path taken to establish the currents $I_1$ and $I_2$?

**Hint:** Magnetic fields in ideal inductors form a conservative system.

**Solution:**
**Answer:** The magnetic field is conservative; work done in establishing currents is stored entirely as potential energy in the magnetic field, independent of the temporal order or rate at which currents are ramped up.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** rotating-coils, mechanical-adjustment, mutual-inductance
- **Source:** lesson-rotating-coils

**Front:** How can you experimentally switch between series aiding and series opposing inductances *without* rewiring the physical circuit leads?

**Hint:** Recall what physical transformation is equivalent to swapping terminals.

**Solution:**
**Answer:** You can keep the electrical leads fixed and physically rotate one coil through $180^\circ$, reversing its relative winding orientation and switching the system from aiding to opposing.

---

## Card 20
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** summary, formulas, review
- **Source:** lesson-summary-deck2

**Front:** Summarize the key formulas for mutual inductance: coaxial solenoids, concentric small/large coils, and series aiding equivalent inductance.

**Hint:** Recall $M$ for solenoids, concentric coils, and aiding series.

**Solution:**
**Answer:** 
1. Solenoids: $M = \frac{\mu_0 N_1 N_2 A}{\ell}$.
2. Concentric coils ($a \ll b$): $M = \frac{\mu_0 \pi a^2}{2b}$.
3. Series aiding: $L_1 = L_A + L_B + 2M$.
