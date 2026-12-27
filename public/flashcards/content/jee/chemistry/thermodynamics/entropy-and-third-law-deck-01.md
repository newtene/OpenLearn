---
deckId: "jee-chemistry-thermodynamics-entropy-and-third-law-deck-01"
lessonId: "jee-chemistry-thermodynamics-entropy-and-third-law"
title: "Entropy Changes and the Third Law of Thermodynamics - Deck 1"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Master entropy definitions, second law criteria, calculating entropy changes for ideal gas processes, phase transitions, and the third law absolute entropy."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [entropy, spontaneous-process, disorder]
- **Source:** entropy-and-third-law.md

**Front:** What physical property does **entropy** ($S$) quantify in a thermodynamic system, and why does nature naturally favor increases in entropy?

**Hint:** Think about tossing a neat stack of playing cards into the air vs. how they scatter.

**Solution:**
**Answer:**
1. **Entropy** ($S$) is a state function that measures the degree of **disorder, randomness, or molecular dispersal** of energy and matter in a system.
2. Nature naturally favors increases in entropy because disordered (high-probability) states have vastly more microstates available than ordered (low-probability) states.
3. Spontaneous processes drive the universe toward states of higher dispersal and probability.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [entropy-definition, reversible-heat, temperature]
- **Source:** entropy-and-third-law.md

**Front:** Write the mathematical definition for the infinitesimal entropy change of a system ($dS_{\text{system}}$) during a reversible process involving heat $dq_{\text{rev}}$ at absolute temperature $T$.

**Hint:** Consider how temperature in the denominator affects the fractional change in molecular disorder when adding heat.

**Solution:**
**Answer:**
1. The infinitesimal entropy change is defined as:
   $$dS_{\text{system}} = \frac{dq_{\text{rev}}}{T}$$
2. Here, $dq_{\text{rev}}$ is the reversible heat absorbed by the system, and $T$ is the absolute temperature in Kelvin.
3. Because $S$ is a state function, integrating $dS_{\text{system}}$ depends only on the initial and final states, not the path.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [second-law, universe-entropy, spontaneity]
- **Source:** entropy-and-third-law.md

**Front:** State the **Second Law of Thermodynamics** in terms of universe (total) entropy change for both spontaneous and reversible processes.

**Hint:** Combine system and surroundings entropy changes into a single universal criterion.

**Solution:**
**Answer:**
1. Total universe entropy change is defined as:
   $$\Delta S_{\text{total}} = \Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surrounding}}$$
2. For any **spontaneous (irreversible) process**: $\Delta S_{\text{universe}} > 0$.
3. For any **reversible (equilibrium) process**: $\Delta S_{\text{universe}} = 0$.

---

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [entropy-calculation, reversible-vs-irreversible, system-vs-surroundings]
- **Source:** entropy-and-third-law.md

**Front:** Why must $\Delta S_{\text{system}}$ always be evaluated along a **hypothetical reversible path** even when the actual process is irreversible?

**Hint:** Think about why we cannot plug shifting, non-uniform temperatures and pressures into $dq / T$ during a rapid real process.

**Solution:**
**Answer:**
1. During a real irreversible process, temperature and pressure are not uniform throughout the system, so $dq$ and $T$ are ill-defined during intermediate non-equilibrium states.
2. Because entropy $S$ is a state function, its change depends solely on initial and final states.
3. We connect the exact same initial and final states with an imaginary reversible path where $dq_{\text{rev}}$ and $T$ are known at every step to correctly compute $\Delta S_{\text{system}}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [surrounding-entropy, irreversible-heat, thermal-reservoir]
- **Source:** entropy-and-third-law.md

**Front:** How is the entropy change of the surroundings ($\Delta S_{\text{surrounding}}$) calculated for an irreversible process where the system exchanges actual heat $q_{\text{irr}}$ at a constant temperature $T$?

**Hint:** Treat the surroundings as a massive thermal reservoir whose internal equilibrium is undisturbed by the system's heat.

**Solution:**
**Answer:**
1. Because the surroundings act as a massive thermal reservoir, any heat gained or lost by them is a reversible-like exchange at constant temperature $T$.
2. The heat gained/lost by the surroundings is equal in magnitude and opposite in sign to the actual heat exchanged by the system: $(q_{\text{rev}})_{\text{surr}} = -q_{\text{irr}}$.
3. Therefore:
   $$\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T}$$

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ideal-gas-entropy, derivation, first-law, internal-energy]
- **Source:** entropy-and-third-law.md

**Front:** Outline the derivation steps from the First Law and thermodynamic definition to obtain the general entropy change equation for an ideal gas in terms of temperature and volume: $\Delta S = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right)$.

**Hint:** Start with $dS = \frac{dq_{\text{rev}}}{T}$, substitute $dq_{\text{rev}} = dU + P\,dV$, and use ideal gas relations.

**Solution:**
**Answer:**
1. Start with $dS = \frac{dq_{\text{rev}}}{T}$ and substitute the First Law for reversible $P\text{--}V$ work: $dq_{\text{rev}} = n C_{V,m} dT + P \, dV$.
2. Substitute the ideal gas law $P = \frac{nRT}{V}$:
   $$dq_{\text{rev}} = n C_{V,m} dT + \frac{nRT}{V} dV$$
3. Divide by $T$ and integrate between states $1$ and $2$ assuming constant $C_{V,m}$:
   $$\Delta S = \int_{T_1}^{T_2} \frac{n C_{V,m}}{T} dT + \int_{V_1}^{V_2} \frac{nR}{V} dV = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right)$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ideal-gas-entropy, temperature-pressure, heat-capacity]
- **Source:** entropy-and-third-law.md

**Front:** Write the general entropy change formula for $n$ moles of an ideal gas in terms of **temperature ($T$) and pressure ($P$)**, using molar heat capacity at constant pressure $C_{P,m}$.

**Hint:** Substitute $\frac{V_2}{V_1} = \frac{T_2 P_1}{T_1 P_2}$ and use Mayer's relation $C_{P,m} = C_{V,m} + R$.

**Solution:**
**Answer:**
1. Starting from the $(T, V)$ entropy equation and substituting volume ratios with pressure ratios:
   $$\Delta S = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right) - nR \ln\left(\frac{P_2}{P_1}\right)$$
2. Here $C_{P,m} = C_{V,m} + R$ is the molar heat capacity at constant pressure.
3. This equation applies to any ideal gas process (reversible or irreversible) between two states.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isothermal-process, ideal-gas, entropy-change]
- **Source:** entropy-and-third-law.md

**Front:** Simplify the general entropy change equation for an **isothermal process** of an ideal gas. Express $\Delta S_{\text{system}}$ in terms of volume ratio and pressure ratio.

**Hint:** Note that isothermal means $T_1 = T_2$, so $\ln(T_2/T_1) = 0$.

**Solution:**
**Answer:**
1. Since temperature is constant ($T_1 = T_2$), the temperature logarithmic term vanishes ($\ln(T_2/T_1) = 0$).
2. In terms of volumes:
   $$\Delta S_{\text{system}} = nR \ln\left(\frac{V_2}{V_1}\right)$$
3. In terms of pressures (using Boyle's law):
   $$\Delta S_{\text{system}} = nR \ln\left(\frac{P_1}{P_2}\right)$$

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isochoric-process, isobaric-process, entropy-formula]
- **Source:** entropy-and-third-law.md

**Front:** Give the formulas for $\Delta S_{\text{system}}$ of an ideal gas undergoing (1) a constant-volume (**isochoric**) heating from $T_1$ to $T_2$, and (2) a constant-pressure (**isobaric**) heating from $T_1$ to $T_2$.

**Hint:** Set $\ln(V_2/V_1) = 0$ for isochoric and $\ln(P_2/P_1) = 0$ for isobaric in the general equations.

**Solution:**
**Answer:**
1. **Isochoric process ($V = \text{constant}$):**
   $$\Delta S = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right)$$
2. **Isobaric process ($P = \text{constant}$):**
   $$\Delta S = n C_{P,m} \ln\left(\frac{T_2}{T_1}\right)$$

---

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [adiabatic-process, reversible-vs-irreversible, entropy-change]
- **Source:** entropy-and-third-law.md

**Front:** Compare the system entropy change ($\Delta S_{\text{system}}$) for a **reversible adiabatic process** versus an **irreversible adiabatic process** of an ideal gas.

**Hint:** Consider $q_{\text{rev}} = 0$ vs. the Second Law requirement for $\Delta S_{\text{total}}$ in irreversible changes.

**Solution:**
**Answer:**
1. **Reversible adiabatic process:** $q_{\text{rev}} = 0$, so $dS = \frac{dq_{\text{rev}}}{T} = 0 \implies \Delta S_{\text{system}} = 0$ (and $\Delta S_{\text{surr}} = 0$, $\Delta S_{\text{total}} = 0$).
2. **Irreversible adiabatic process:** Since $q_{\text{irr}} = 0$, $\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T} = 0$. By the Second Law, $\Delta S_{\text{total}} = \Delta S_{\text{system}} + 0 > 0$, which strictly requires:
   $$\Delta S_{\text{system}} > 0$$

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [adiabatic-entropy, entropy-cancellation, derivation]
- **Source:** entropy-and-third-law.md

**Front:** Show mathematically why $\Delta S = 0$ for a reversible adiabatic expansion or compression of an ideal gas, even though temperature and volume both change.

**Hint:** Set $\Delta S = n C_{V,m} \ln(T_2/T_1) + nR \ln(V_2/V_1) = 0$ and use adiabatic Poisson relations ($TV^{\gamma - 1} = \text{constant}$).

**Solution:**
**Answer:**
1. For a reversible adiabatic process ($q_{\text{rev}} = 0$), $\Delta S = n C_{V,m} \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right) = 0$.
2. Dividing by $n$:
   $$C_{V,m} \ln\left(\frac{T_2}{T_1}\right) = -R \ln\left(\frac{V_2}{V_1}\right) = R \ln\left(\frac{V_1}{V_2}\right)$$
3. Using $R = C_{P,m} - C_{V,m}$ and Poisson's ratio $\gamma = \frac{C_{P,m}}{C_{V,m}}$, the temperature cooling term and volume expansion term exactly cancel out in magnitude:
   $$\ln\left(\frac{T_2}{T_1}\right) = (\gamma - 1) \ln\left(\frac{V_1}{V_2}\right) \implies \Delta S = 0$$

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [phase-transition, fusion, vaporization, entropy]
- **Source:** entropy-and-third-law.md

**Front:** How is the entropy change of a system calculated during a reversible phase transition (such as melting or vaporization) at constant temperature $T_{\text{transition}}$ and pressure?

**Hint:** At transition points, phases are in equilibrium at constant $T$ and $P$, and $q_{\text{rev}} = \Delta H$.

**Solution:**
**Answer:**
1. A reversible phase transition is isothermal and isobaric, with reversible heat equal to the enthalpy of transition ($q_{\text{rev}} = \Delta H_{P,T}$).
2. The entropy change is:
   $$\Delta S_{\text{system}} = \frac{\Delta H_{P,T}}{T_{\text{transition}}}$$
3. For vaporization: $\Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_b}$; for fusion: $\Delta S_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{T_f}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reservoir-heat-transfer, entropy-source-sink, spontaneity]
- **Source:** entropy-and-third-law.md

**Front:** $100\text{ kJ}$ of heat is transferred from a hot thermal reservoir at $400\text{ K}$ to a cold reservoir at $300\text{ K}$. Calculate $\Delta S_{\text{source}}$, $\Delta S_{\text{sink}}$, and $\Delta S_{\text{universe}}$, and determine if the process is spontaneous.

**Hint:** Use $\Delta S = q / T$ with $-100\text{ kJ}$ for the hot source and $+100\text{ kJ}$ for the cold sink.

**Solution:**
**Answer:**
1. Source ($400\text{ K}$, loses $100{,}000\text{ J}$):
   $$\Delta S_{\text{source}} = \frac{-100{,}000}{400} = -250\text{ J/K}$$
2. Sink ($300\text{ K}$, gains $100{,}000\text{ J}$):
   $$\Delta S_{\text{sink}} = \frac{+100{,}000}{300} = +333.33\text{ J/K}$$
3. Total entropy change:
   $$\Delta S_{\text{universe}} = -250 + 333.33 = +83.33\text{ J/K} > 0$$
4. Since $\Delta S_{\text{universe}} > 0$, the heat transfer is **spontaneous**.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [free-expansion, common-mistakes, system-vs-surrounding-entropy]
- **Source:** entropy-and-third-law.md

**Front:** **JEE Trap Alert:** A student claims that because free expansion of an ideal gas into a vacuum is adiabatic ($q_{\text{actual}} = 0$), both $\Delta S_{\text{system}} = 0$ and $\Delta S_{\text{surr}} = 0$. Identify the error(s) in this reasoning.

**Hint:** Remember how $\Delta S_{\text{system}}$ must be calculated versus how $\Delta S_{\text{surr}}$ is determined.

**Solution:**
**Answer:**
1. **Surroundings error:** While $\Delta S_{\text{surr}} = 0$ is correct because $q_{\text{irr}} = 0$ (no heat exchanged with surroundings), the claim that $\Delta S_{\text{system}} = 0$ is **false**.
2. **System error:** $\Delta S_{\text{system}}$ must be evaluated along a *reversible* path between the same initial and final states. For isothermal expansion ($V_2 > V_1$), $\Delta S_{\text{system}} = nR \ln(V_2/V_1) > 0$.
3. Thus, $\Delta S_{\text{universe}} = \Delta S_{\text{system}} + 0 > 0$, satisfying the Second Law for an irreversible process.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [third-law, absolute-zero, crystal-entropy]
- **Source:** entropy-and-third-law.md

**Front:** State the **Third Law of Thermodynamics** and give the exact mathematical value of entropy for a perfectly crystalline substance at absolute zero ($0\text{ K}$).

**Hint:** At $0\text{ K}$, thermal motion ceases and every atom locks into a single ordered position.

**Solution:**
**Answer:**
1. **Third Law of Thermodynamics:** At absolute zero ($0\text{ K}$), the entropy of a perfectly crystalline substance is zero.
2. Mathematically:
   $$S_{0\text{ K}} = 0$$
3. This provides an absolute reference zero point, allowing us to determine the absolute entropy $S_T$ of any pure substance at temperature $T$.

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [absolute-entropy, third-law-formula, heat-capacity-integral]
- **Source:** entropy-and-third-law.md

**Front:** Write the mathematical expression for the **absolute entropy** $S_T$ of a pure substance at temperature $T$, starting from absolute zero ($0\text{ K}$).

**Hint:** Integrate reversible heat increments from $0\text{ K}$ to $T$ at constant pressure.

**Solution:**
**Answer:**
1. Using the definition $dS = \frac{dq_{\text{rev}}}{T}$ and $dq_{\text{rev}} = C_{P} dT$ at constant pressure:
   $$S_T - S_{0\text{ K}} = \int_0^T \frac{C_{P,\text{m}}}{T} dT$$
2. Since the Third Law establishes $S_{0\text{ K}} = 0$:
   $$S_T = \int_0^T \frac{C_{P,\text{m}}}{T} dT$$
3. To compute $S_T$ across phase changes, we must also add fusion and vaporization entropy terms ($\Delta H / T$).

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [entropy-temperature-graph, phase-transitions, absolute-entropy]
- **Asset:** assets/entropy-at-0k.webp
- **Source:** entropy-and-third-law.md

**Front:** Based on the entropy vs. temperature heating curve for a pure substance, why do **vertical jumps** occur in entropy at melting point $T_f$ and boiling point $T_b$?

**Hint:** Look at what happens to temperature and molecular order during phase transitions.

**Solution:**
**Answer:**
1. Vertical jumps occur because phase transitions (fusion at $T_f$ and vaporization at $T_b$) are **isothermal and isobaric**.
2. Heat absorbed at constant temperature increases molecular disorder and degrees of freedom without changing temperature.
3. The magnitude of the jump is given by $\Delta S_{\text{fus}} = \frac{\Delta H_{\text{fus}}}{T_f}$ and $\Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_b}$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, boiling-point, vaporization-entropy]
- **Source:** entropy-and-third-law.md

**Front:** A liquid has an enthalpy of vaporization $\Delta H_{\text{vap}} = 30\text{ kJ mol}^{-1}$ and an entropy of vaporization $\Delta S_{\text{vap}} = 75\text{ J mol}^{-1}\text{K}^{-1}$. Calculate its normal boiling point $T_b$.

**Hint:** Use the phase transition entropy relation $\Delta S_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{T_b}$ after converting units.

**Solution:**
**Answer:**
1. Convert $\Delta H_{\text{vap}}$ to Joules: $30\text{ kJ mol}^{-1} = 30{,}000\text{ J mol}^{-1}$.
2. Rearrange the phase transition entropy formula for $T_b$:
   $$T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}}$$
3. Substitute values:
   $$T_b = \frac{30{,}000\text{ J mol}^{-1}}{75\text{ J mol}^{-1}\text{K}^{-1}} = 400\text{ K}$$

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, units-trap, phase-transition-entropy]
- **Source:** entropy-and-third-law.md

**Front:** **JEE Trap Alert:** A student computes the entropy change of vaporization by dividing $\Delta H_{\text{vap}} = 40\text{ kJ mol}^{-1}$ directly by $T_b = 350\text{ K}$, obtaining $0.114\text{ J K}^{-1}\text{mol}^{-1}$. Explain why this result is catastrophically wrong.

**Hint:** Check the units of enthalpy ($\text{kJ}$ vs $\text{J}$).

**Solution:**
**Answer:**
1. **Unit mismatch error:** Enthalpy was left in kilojoules ($\text{kJ}$) while temperature was in Kelvin ($\text{K}$), yielding $\text{kJ K}^{-1}\text{mol}^{-1}$ ($0.114$) instead of Joules ($\text{J K}^{-1}\text{mol}^{-1}$).
2. **Correct calculation:** $\Delta H_{\text{vap}}$ must be multiplied by $1000$ to convert to Joules:
   $$\Delta S_{\text{vap}} = \frac{40{,}000\text{ J mol}^{-1}}{350\text{ K}} = 114.28\text{ J K}^{-1}\text{mol}^{-1}$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, irreversible-adiabatic, entropy-sign]
- **Source:** entropy-and-third-law.md

**Front:** During an **irreversible adiabatic compression** of an ideal gas, what are the exact signs of $\Delta S_{\text{surr}}$, $\Delta S_{\text{system}}$, and $\Delta S_{\text{total}}$?

**Hint:** Recall adiabatic means $q_{\text{irr}} = 0$, and irreversibility imposes a strict inequality on total entropy.

**Solution:**
**Answer:**
1. **Surroundings:** $\Delta S_{\text{surr}} = -\frac{q_{\text{irr}}}{T} = 0$ because $q_{\text{irr}} = 0$ for any adiabatic process.
2. **Total (Universe):** By the Second Law for irreversible processes, $\Delta S_{\text{total}} > 0$.
3. **System:** Since $\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}} = \Delta S_{\text{system}} + 0 > 0$, we conclude that **$\Delta S_{\text{system}} > 0$**.
