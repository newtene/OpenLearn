---
deckId: "jee-chemistry-thermodynamics-gibbs-free-energy-and-equilibrium-deck-01"
lessonId: "jee-chemistry-thermodynamics-gibbs-free-energy-and-equilibrium"
title: "Gibbs Free Energy and Spontaneity Foundations"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Master foundational definitions of Gibbs free energy, phase stability, entropy of the universe, and temperature dependence of spontaneity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gibbs-energy, state-function, extensive]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is the definition of Gibbs free energy ($G$), and why is it classified as a compound state function?

**Hint:**
Think of how $G$ combines enthalpy, temperature, and entropy.

**Solution:**
**Answer:**
1. Gibbs free energy is defined as $G = H - TS$.
2. It combines state functions ($H$, $T$, and $S$).
3. Because its value depends solely on the initial and final equilibrium states rather than the intermediate path taken, $G$ is a compound state function.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gibbs-energy, isothermal-change]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Write the formula for the change in Gibbs free energy ($\Delta G$) at constant temperature, and state its units.

**Hint:**
Start with $\Delta G = \Delta H - \Delta(TS)$ and apply isothermal conditions.

**Solution:**
**Answer:**
1. At constant temperature ($T$ is constant), $\Delta G = \Delta H - T\Delta S$.
2. Units of $\Delta G$ are Joules ($\text{J}$) or Kilojoules ($\text{kJ}$), or molar units ($\text{J mol}^{-1}$ / $\text{kJ mol}^{-1}$).

---

## Card 3
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [spontaneity, entropy-universe, constant-t-p]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
How does the sign of $\Delta G$ at constant temperature and pressure relate to the total entropy change of the universe ($\Delta S_{\text{universe}}$)?

**Hint:**
Recall the fundamental proportion connecting $-\Delta G$ and $\Delta S_{\text{total}}$.

**Solution:**
**Answer:**
1. The relationship is $-\Delta G = T(\Delta S_{\text{universe}})$.
2. Since absolute temperature $T > 0\text{ K}$, $\Delta G$ and $\Delta S_{\text{universe}}$ always have opposite signs.
3. $\Delta G < 0$ corresponds to $\Delta S_{\text{universe}} > 0$ (spontaneous).

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [spontaneity-criteria, exergonic, endergonic]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What are the three criteria for spontaneity and equilibrium of a system at constant temperature and pressure in terms of $\Delta G$?

**Hint:**
Consider negative, zero, and positive values of $\Delta G$.

**Solution:**
**Answer:**
1. $\Delta G < 0$: Spontaneous process (exergonic; proceeds forward).
2. $\Delta G = 0$: System is at equilibrium (reversible; no net driving force).
3. $\Delta G > 0$: Non-spontaneous process (endergonic; reverse process is spontaneous).

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pure-substance, pressure-derivative, molar-volume]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Starting from the fundamental differential $dG = VdP - SdT$ for a pure substance undergoing reversible $PV$-work, derive the pressure dependence of $G$ at constant temperature.

**Hint:**
Hold temperature constant ($dT = 0$) and isolate the derivative $\left(\frac{\partial G}{\partial P}\right)_T$.

**Solution:**
**Answer:**
1. Given $dG = VdP - SdT$.
2. At constant temperature ($dT = 0$), the $SdT$ term vanishes: $(dG)_T = V dP$.
3. Rearranging yields $\left(\frac{\partial G}{\partial P}\right)_T = V$, where $V$ is the molar volume.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [pure-substance, temperature-derivative, entropy]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Using the fundamental differential $dG = VdP - SdT$ for a pure substance, derive the temperature dependence of $G$ at constant pressure.

**Hint:**
Hold pressure constant ($dP = 0$) and examine the resulting derivative.

**Solution:**
**Answer:**
1. Given $dG = VdP - SdT$.
2. At constant pressure ($dP = 0$), the $VdP$ term vanishes: $(dG)_P = -S dT$.
3. Rearranging yields $\left(\frac{\partial G}{\partial T}\right)_P = -S$.
4. Since $S > 0$, the slope of $G$ versus $T$ is always negative.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [phase-stability, low-temperature, enthalpy]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Why are solid phases thermodynamically the most stable state of a substance at very low temperatures?

**Hint:**
Examine $G = H - TS$ as $T \to 0\text{ K}$ and compare enthalpy orders ($H_{\text{solid}} < H_{\text{liquid}} < H_{\text{gas}}$).

**Solution:**
**Answer:**
1. At very low temperatures, the $TS$ term in $G = H - TS$ is negligibly small compared to enthalpy ($H$).
2. Because $H_{\text{solid}} < H_{\text{liquid}} < H_{\text{gas}}$, the solid phase has the lowest Gibbs energy ($G_{\text{solid}} < G_{\text{liquid}} < G_{\text{gas}}$).
3. Thus, enthalpy domination makes solids the most stable phase at low temperatures.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [phase-stability, high-temperature, entropy]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Why do gases become the most stable phase at very high temperatures?

**Hint:**
Consider the magnitude of $S_{\text{gas}}$ and how the $-TS$ term behaves when $T$ is very large.

**Solution:**
**Answer:**
1. At very high temperatures, the $-TS$ term dominates over $H$ in $G = H - TS$.
2. Because $S_{\text{gas}} > S_{\text{liquid}} > S_{\text{solid}}$, subtracting a large $TS_{\text{gas}}$ lowers $G_{\text{gas}}$ the most.
3. Consequently, $G_{\text{gas}} < G_{\text{liquid}} < G_{\text{solid}}$ at high temperatures, making gases the most stable phase.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [temperature-dependence, delta-h, delta-s]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
List the four combinations of signs for $\Delta_r H^\circ$ and $\Delta_r S^\circ$ and their effect on reaction spontaneity across temperatures.

**Hint:**
Analyze $\Delta_r G = \Delta_r H - T\Delta_r S$ for all sign pairs of $\Delta H$ and $\Delta S$.

**Solution:**
**Answer:**
1. $(-)\Delta H, (+)\Delta S$: Spontaneous at **all** temperatures ($\Delta G$ always negative).
2. $(+)\Delta H, (-)\Delta S$: Non-spontaneous at **all** temperatures ($\Delta G$ always positive).
3. $(-)\Delta H, (-)\Delta S$: Spontaneous only at **low** temperatures.
4. $(+)\Delta H, (+)\Delta S$: Spontaneous only at **high** temperatures.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ideal-gas, isothermal-expansion, delta-g]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Write the formula for $\Delta G$ when an ideal gas undergoes an isothermal expansion from volume $V_1$ to $V_2$ (or pressure $P_1$ to $P_2$), and explain why $\Delta H = 0$.

**Hint:**
Recall internal energy and enthalpy dependence on temperature for ideal gases.

**Solution:**
**Answer:**
1. For an ideal gas at constant temperature ($\Delta T = 0$), enthalpy depends only on $T$, so $\Delta H = 0$.
2. Using $\Delta G = \Delta H - T\Delta S$ with $\Delta S = nR \ln(V_2/V_1)$:
   $\Delta G = -nRT \ln\left(\frac{V_2}{V_1}\right) = nRT \ln\left(\frac{P_2}{P_1}\right)$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [phase-transition, transition-temperature, equilibrium]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is the condition for Gibbs free energy change ($\Delta G$) during a phase transition (such as melting or boiling) at its normal transition temperature and $1\text{ atm}$ pressure?

**Hint:**
Think about whether coexisting phases (like liquid and vapor at boiling point) are in equilibrium.

**Solution:**
**Answer:**
1. At the normal transition temperature (e.g., $T_b$ or $T_f$) under $1\text{ atm}$, the two phases are in equilibrium.
2. Therefore, molar Gibbs energies of both phases are equal ($G_{\text{phase 1}} = G_{\text{phase 2}}$).
3. Thus, the Gibbs energy change for the phase transition is **$\Delta G = 0$**.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [boiling-point, vaporization, enthalpy-entropy]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Express the normal boiling point $T_b$ of a liquid in terms of its enthalpy and entropy of vaporization, and state the underlying thermodynamic condition.

**Hint:**
Set $\Delta G_{\text{vap}} = 0$ in $\Delta G = \Delta H - T\Delta S$.

**Solution:**
**Answer:**
1. At the boiling point, liquid and vapor are in equilibrium, so $\Delta G_{\text{vap}} = \Delta H_{\text{vap}} - T_b \Delta S_{\text{vap}} = 0$.
2. Rearranging gives $T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [phase-change, state-function, isothermal-expansion]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Explain how to calculate $\Delta G_m$ for converting liquid water at $100\,^\circ\text{C}$ and $1\text{ atm}$ to steam at $100\,^\circ\text{C}$ and $0.5\text{ atm}$ using a two-step path.

**Hint:**
Step 1: Vaporize at $100\,^\circ\text{C}, 1\text{ atm}$. Step 2: Isothermally expand steam from $1\text{ atm}$ to $0.5\text{ atm}$.

**Solution:**
**Answer:**
1. **Step 1:** Reversible vaporization at normal boiling point ($100\,^\circ\text{C}, 1\text{ atm}$): $\Delta G_1 = 0$.
2. **Step 2:** Isothermal expansion of $1\text{ mol}$ steam from $1\text{ atm}$ to $0.5\text{ atm}$: $\Delta G_2 = nRT \ln(P_2/P_1) = 1 \times RT \ln(0.5)$.
3. Total $\Delta G_m = \Delta G_1 + \Delta G_2 = 0 + RT \ln(0.5) < 0$ (spontaneous expansion).

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [universe-entropy, system-gibbs, criteria]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Why do chemists prefer using $\Delta G$ of the system over $\Delta S_{\text{universe}}$ as a criterion for spontaneity in laboratory reactions?

**Hint:**
Consider what surroundings data is required for $\Delta S_{\text{universe}}$ versus system properties for $\Delta G$.

**Solution:**
**Answer:**
1. Calculating $\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}}$ requires tracking both the system and the surroundings.
2. The Gibbs function ($G = H - TS$) depends *solely* on the thermodynamic properties and state variables of the system itself, making it much more convenient to measure and calculate.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [entropy-universe, maximum-entropy, equilibrium]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Describe how the entropy of the universe ($S_{\text{universe}}$) behaves as a closed system spontaneously approaches and finally reaches equilibrium.

**Hint:**
Think about monotonicity and the maximum value of $S_{\text{universe}}$ at equilibrium.

**Solution:**
**Answer:**
1. As the system moves spontaneously toward equilibrium, $S_{\text{universe}}$ increases monotonically ($\Delta S_{\text{universe}} > 0$).
2. As equilibrium is approached, the driving force decreases, and $S_{\text{universe}}$ flattens out.
3. Exactly at equilibrium, $S_{\text{universe}}$ reaches its **maximum** value ($\Delta S_{\text{universe}} = 0$ for a reversible shift).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, temperature-units, celsius-kelvin]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is a common beginner error when substituting temperature into $\Delta G = \Delta H - T\Delta S$ or $\Delta G^\circ = -RT \ln K$, and how should it be avoided?

**Hint:**
Check whether Celsius or Kelvin is required for thermodynamic temperature $T$.

**Solution:**
**Answer:**
1. **Trap:** Substituting temperature in degrees Celsius ($^\circ\text{C}$) directly into equations containing $T$.
2. **Correction:** Always convert Celsius to **Kelvin** ($T(\text{K}) = t(^\circ\text{C}) + 273.15$) because $T$ represents absolute thermodynamic temperature.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, unit-mismatch, joules-kilojoules]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Why does calculating $\Delta G = \Delta H - T\Delta S$ often yield a massive unit error if not carefully checked, and how do you prevent it?

**Hint:**
Compare the units of tabulated $\Delta H$ ($\text{kJ mol}^{-1}$) with $\Delta S$ ($\text{J mol}^{-1}\text{ K}^{-1}$).

**Solution:**
**Answer:**
1. **Trap:** $\Delta H$ is typically given in **$\text{kJ mol}^{-1}$**, whereas $\Delta S$ and $R$ are given in **$\text{J mol}^{-1}\text{ K}^{-1}$**.
2. **Correction:** Always convert $\Delta H$ to **$\text{J mol}^{-1}$** (multiply by $10^3$) before subtracting $T\Delta S$ in Joules.

---

## Card 18
- **Asset:** assets/gibbs-free-energy-changes.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gibbs-profile, exergonic, endergonic]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
In a Gibbs free energy reaction profile diagram showing reactants going to products, how do exergonic ($\Delta G < 0$) and endergonic ($\Delta G > 0$) reactions differ in the relative free energy levels of reactants and products?

**Hint:**
Compare $G_{\text{products}}$ versus $G_{\text{reactants}}$ for spontaneous vs non-spontaneous processes.

**Solution:**
**Answer:**
1. **Exergonic ($\Delta G < 0$):** Products lie at a lower Gibbs energy level than reactants ($G_{\text{products}} < G_{\text{reactants}}$), driving the spontaneous forward process.
2. **Endergonic ($\Delta G > 0$):** Products lie at a higher Gibbs energy level than reactants ($G_{\text{products}} > G_{\text{reactants}}$), making the forward process non-spontaneous.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [temperature-threshold, spontaneity, crossover]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
For a reaction with $\Delta H = +119\text{ kJ}$ and $\Delta S = +263\text{ J K}^{-1}$, how do you calculate the threshold temperature above which the reaction becomes spontaneous?

**Hint:**
Set $\Delta G = 0$ in $\Delta G = \Delta H - T\Delta S$ and solve for $T$.

**Solution:**
**Answer:**
1. Set $\Delta G = 0$, so $\Delta H = T\Delta S$.
2. Convert $\Delta H$ to Joules: $+119,000\text{ J}$.
3. Solve for threshold temperature: $T = \frac{\Delta H}{\Delta S} = \frac{119{,}000\text{ J}}{263\text{ J K}^{-1}} \approx 452.5\text{ K}$.
4. Above $452.5\text{ K}$, $T\Delta S > \Delta H$, so $\Delta G < 0$ (spontaneous).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, spontaneity, entropy-gibbs]
- **Source:** gibbs-free-energy-and-equilibrium.quiz.json

**Front:**
[Quiz Anchor] A closed system at constant temperature and pressure is observed during a spontaneous process. Which of the following correctly describes both $S_{\text{universe}}$ and $G$?

**Hint:**
Recall how the second law of thermodynamics links $S_{\text{universe}}$ and $G$ during spontaneous changes.

**Solution:**
**Answer:**
1. For any spontaneous process at constant $T$ and $P$, $S_{\text{universe}}$ increases ($\Delta S_{\text{universe}} > 0$).
2. Simultaneously, the Gibbs free energy of the system decreases ($\Delta G < 0$).
3. Thus, $S_{\text{universe}}$ increases while $G$ decreases until equilibrium is reached.

