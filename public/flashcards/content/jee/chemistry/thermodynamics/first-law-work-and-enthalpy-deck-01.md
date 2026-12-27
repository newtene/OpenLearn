---
deckId: "jee-chemistry-thermodynamics-first-law-work-and-enthalpy-deck-01"
lessonId: "jee-chemistry-thermodynamics-first-law-work-and-enthalpy"
title: "First Law of Thermodynamics, Work, and Internal Energy"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Core definitions, IUPAC sign conventions, mechanical PV work, and internal energy fundamentals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, system, surroundings, state-functions
- **Source:** lesson notes / Introduction

**Front:** What is the fundamental distinction between a thermodynamic state function and a path function? Give one example of each.
**Hint:** Think about whether the property depends on the current state of the system or on the exact historical route taken to reach that state.
**Solution:**
**Answer:** A state function (e.g., internal energy $U$, enthalpy $H$, pressure $P$) depends solely on the current state of the system and is independent of how that state was attained. A path function (e.g., heat $q$, work $w$) depends entirely on the specific path or manner by which the change is carried out.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, work, IUPAC, sign-convention
- **Source:** lesson notes / Work ($w$) and Sign Conventions

**Front:** State the IUPAC (chemistry) sign convention for work ($w$) when energy is transferred into versus out of a thermodynamic system.
**Hint:** Consider whether the external surroundings or internal gas is the reference agent, and what happens to internal energy during compression versus expansion.
**Solution:**
**Answer:** In the IUPAC (chemistry) convention, work done *on* the system by the external surroundings (compression, $\Delta V < 0$) is positive ($w > 0$), whereas work done *by* the system on the surroundings (expansion, $\Delta V > 0$) is negative ($w < 0$).

---

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** thermodynamics, work, physics-vs-chemistry, conventions
- **Source:** lesson notes / Sign Convention: Physics vs. Chemistry

**Front:** Contrast the reference frame and the sign of work for an expanding gas in physics versus chemistry (IUPAC convention).
**Hint:** Physics uses the internal gas as the reference, while chemistry uses the external surroundings as the reference.
**Solution:**
**Answer:** 
1. **Reference Frame:** Physics uses the gas (internal agent) as reference, whereas chemistry uses the external surroundings.
2. **Expansion Sign ($dV > 0$):** In physics, work done *by* the system is positive ($W > 0$). In chemistry, work done *by* the system is negative ($w < 0$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** thermodynamics, pv-work, mechanics, integrals
- **Source:** lesson notes / Deriving Mechanical ($PV$) Work

**Front:** Write the general differential and integral formulas for mechanical $PV$ work in chemistry under the IUPAC convention.
**Hint:** Relate work to opposing external pressure $P_{\text{ext}}$ and volume change $dV$.
**Solution:**
**Answer:** 
1. **Differential form:** $dw = -P_{\text{ext}}\,dV$
2. **Integral form:** $w = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV$
where $P_{\text{ext}}$ is the external opposing pressure and $V_1, V_2$ are initial and final volumes.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** thermodynamics, pv-work, piston, derivation
- **Source:** lesson notes / Deriving Mechanical ($PV$) Work

**Front:** Starting from mechanics ($W = F\ell$) and pressure ($P = F/A$), derive the magnitude formula for mechanical work done by a gas pushing a piston.
**Hint:** Express force $F$ in terms of pressure and area $A$, then substitute $A\ell = \Delta V$.
**Solution:**
**Answer:** 
1. Force acting on piston: $F = P_{\text{ext}} A$.
2. Work from mechanics: $W = F \ell = P_{\text{ext}} (A\ell)$.
3. Since $A\ell = V_2 - V_1 = \Delta V$, the magnitude is $W = P_{\text{ext}}\Delta V$.
4. Applying IUPAC sign for expansion yields $w = -P_{\text{ext}}\Delta V$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** thermodynamics, units, energy-conversion, joules
- **Source:** lesson notes / Units of Heat and Work

**Front:** Arrange the following energy units in increasing order of magnitude: $1\text{ J}$, $1\text{ cal}$, $1\text{ L-atm}$, and $1\text{ erg}$. Give the conversion factor between $1\text{ L-atm}$ and joules.
**Hint:** Recall that $1\text{ cal} \approx 4.184\text{ J}$ and $1\text{ L-atm} = 101.3\text{ J}$.
**Solution:**
**Answer:** 
1. **Increasing order:** $1\text{ erg} < 1\text{ J} < 1\text{ cal} < 1\text{ L-atm}$.
2. **Conversion factor:** $1\text{ L-atm} = 101.3\text{ J}$ (since $1\text{ cal} = 4.184\text{ J}$ and $1\text{ erg} = 10^{-7}\text{ J}$).

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, internal-energy, state-function, extensivity
- **Source:** lesson notes / Internal Energy ($E$ or $U$)

**Front:** What is internal energy ($U$ or $E$), and why is it impossible to measure its absolute value for any thermodynamic system?
**Hint:** Think of the microscopic components (electronic, nuclear, kinetic, potential) and whether we can isolate and measure all of them simultaneously.
**Solution:**
**Answer:** 
1. **Definition:** Internal energy is the total microscopic energy stored within a system, comprising kinetic, potential, electronic, and nuclear energies of its particles.
2. **Absolute value:** It is impossible to measure absolute $U$ because we cannot simultaneously track every microscopic interaction and quantum state; only changes ($\Delta U$) can be measured experimentally.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamics, bomb-calorimeter, constant-volume, internal-energy
- **Source:** lesson notes / Measuring Internal Energy Change: The Bomb Calorimeter

**Front:** Explain how a bomb calorimeter measures the change in internal energy ($\Delta U$) of a combustion reaction.
**Hint:** Consider the rigidity and sealing of the steel bomb vessel and how it affects volume change and work.
**Solution:**
**Answer:** 
1. A bomb calorimeter is a rigid, sealed steel vessel, ensuring constant volume ($\Delta V = 0$).
2. Because volume is constant, no $PV$ work is done ($w = 0$).
3. By the First Law, $\Delta U = q_V + w = q_V$. Thus, the measured heat released at constant volume equals $\Delta U$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** thermodynamics, ideal-gas, real-gas, internal-energy
- **Source:** lesson notes / Ideal Gas vs. Real Gas Dependence and Differential Form

**Front:** Contrast the dependencies of internal energy ($U$) on temperature and pressure for an **ideal gas** versus a **real gas**.
**Hint:** Consider intermolecular forces ($U_{\text{potential}}$) in ideal versus real gases.
**Solution:**
**Answer:** 
1. **Ideal gas:** Molecules have no intermolecular forces ($U_{\text{potential}} = 0$), so internal energy depends **only on temperature** ($T$).
2. **Real gas:** Intermolecular forces exist, so changing pressure alters average intermolecular distances and potential energy; thus internal energy depends on **both temperature and pressure**.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** thermodynamics, first-law, energy-conservation, delta-u
- **Source:** lesson notes / The First Law of Thermodynamics

**Front:** State the First Law of Thermodynamics mathematically in terms of internal energy change ($\Delta U$), heat ($q$), and work ($w$). Explain the sign meaning of $q > 0$ and $w > 0$.
**Hint:** Think of energy conservation where heat and work are the two pathways of energy transfer into or out of a closed system.
**Solution:**
**Answer:** 
1. **Formula:** $\Delta U = q + w$.
2. **Sign meanings:** $q > 0$ means heat is absorbed by the system from surroundings, and $w > 0$ means work is done on the system by surroundings. Both increase internal energy.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** thermodynamics, cyclic-process, state-functions, first-law-trap
- **Source:** lesson notes / The First Law of Thermodynamics

**Front:** A system undergoes a complete cyclic process (returning to its initial state). What are $\Delta U$ and $\Delta H$ for the cycle? Does this mean $q_{\text{net}}$ and $w_{\text{net}}$ must also be zero? Explain.
**Hint:** Remember that $U$ and $H$ are state functions, while $q$ and $w$ are path functions.
**Solution:**
**Answer:** 
1. **State functions:** $\Delta U = 0$ and $\Delta H = 0$ because state functions depend only on state.
2. **Heat and work:** By First Law, $0 = q_{\text{net}} + w_{\text{net}} \implies q_{\text{net}} = -w_{\text{net}}$. However, $q_{\text{net}}$ and $w_{\text{net}}$ individually are **not zero**; net heat can be converted to net work over a cycle (e.g., heat engines).

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, enthalpy, state-function, definition
- **Source:** lesson notes / Enthalpy ($H$) and Its Relationship to $\Delta U$

**Front:** Define enthalpy ($H$) mathematically in terms of internal energy, pressure, and volume. Why is enthalpy particularly useful for chemical reactions in open laboratory beakers?
**Hint:** Think about open containers where reactions occur at constant atmospheric pressure and volume changes require work against the atmosphere.
**Solution:**
**Answer:** 
1. **Definition:** $H = U + PV$.
2. **Utility:** Most laboratory reactions occur in open vessels at constant pressure ($P$). Enthalpy bundles internal energy with the $PV$ work needed to displace the atmosphere, making heat measured at constant pressure directly equal to enthalpy change ($\Delta H = q_p$).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** thermodynamics, enthalpy, constant-pressure, heat
- **Source:** lesson notes / Constant Pressure Heat ($q_p$) vs. Constant Volume Heat ($q_V$)

**Front:** Derive the relationship $\Delta H = q_p$ starting from the definition of enthalpy change at constant pressure and the First Law of Thermodynamics.
**Hint:** Substitute $\Delta H = \Delta U + P\Delta V$ and $\Delta U = q_p + w$ where $w = -P\Delta V$.
**Solution:**
**Answer:** 
1. $\Delta H = \Delta U + P\Delta V$ (at constant pressure).
2. From First Law: $\Delta U = q_p + w = q_p - P\Delta V$ (since $w = -P\Delta V$).
3. Substitute $\Delta U$ into enthalpy equation: $\Delta H = (q_p - P\Delta V) + P\Delta V = q_p$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** thermodynamics, delta-h, delta-u, ideal-gas-law
- **Source:** lesson notes / Relating $\Delta H$ and $\Delta U$

**Front:** State the general equation relating enthalpy change ($\Delta H$) and internal energy change ($\Delta U$) for a chemical reaction at constant temperature $T$. Define every term.
**Hint:** Relate $\Delta(PV)$ to change in moles of gas $\Delta n_g$ using the ideal gas law.
**Solution:**
**Answer:** 
**Formula:** $\Delta H = \Delta U + \Delta n_g RT$, where:
- $\Delta H$ = enthalpy change
- $\Delta U$ = internal energy change
- $\Delta n_g$ = moles of gaseous products minus moles of gaseous reactants ($n_{\text{prod(g)}} - n_{\text{react(g)}}$)
- $R$ = universal gas constant
- $T$ = absolute temperature in Kelvin.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamics, delta-n-g, reaction-enthalpy, prediction
- **Source:** lesson notes / Relating $\Delta H$ and $\Delta U$

**Front:** For each of the following reactions, predict whether $\Delta H > \Delta U$, $\Delta H < \Delta U$, or $\Delta H = \Delta U$:
1. $\text{H}_2(g) + \text{I}_2(g) \to 2\text{HI}(g)$
2. $\text{PCl}_5(g) \to \text{PCl}_3(g) + \text{Cl}_2(g)$
3. $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$
**Hint:** Calculate $\Delta n_g$ for each reaction and use $\Delta H = \Delta U + \Delta n_g RT$.
**Solution:**
**Answer:** 
1. $\Delta n_g = 2 - (1+1) = 0 \implies \Delta H = \Delta U$.
2. $\Delta n_g = (1+1) - 1 = +1 > 0 \implies \Delta H > \Delta U$.
3. $\Delta n_g = 2 - (1+3) = -2 < 0 \implies \Delta H < \Delta U$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, isothermal-process, temperature, ideal-gas
- **Source:** lesson notes / Isothermal Processes: Reversible, Irreversible, and Free Expansion

**Front:** What is an isothermal process? For an ideal gas undergoing an isothermal process, what are $\Delta U$ and $\Delta H$, and what does the First Law simplify to?
**Hint:** Recall that internal energy and enthalpy of an ideal gas depend strictly on temperature ($T$).
**Solution:**
**Answer:** 
1. **Definition:** A process occurring at constant temperature ($\Delta T = 0$).
2. **State changes:** For an ideal gas, $\Delta U = n C_{V,m}\Delta T = 0$ and $\Delta H = n C_{P,m}\Delta T = 0$.
3. **First Law simplification:** Since $\Delta U = q + w = 0$, it simplifies to $q = -w$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** thermodynamics, reversible-work, isothermal, ideal-gas
- **Source:** lesson notes / Reversible Isothermal Work

**Front:** Write the formula for the work done during a reversible isothermal expansion of an ideal gas from volume $V_1$ to $V_2$ (or pressure $P_1$ to $P_2$). Give both natural log and base-10 log forms.
**Hint:** Integrate $-P\,dV$ substituting $P = nRT/V$ with limits $V_1$ to $V_2$, and use Boyle's law for pressure ratio.
**Solution:**
**Answer:** 
1. **Volume form:** $w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2.303\,nRT \log_{10}\left(\frac{V_2}{V_1}\right)$.
2. **Pressure form (using $P_1V_1 = P_2V_2$):** $w_{\text{rev}} = -nRT \ln\left(\frac{P_1}{P_2}\right) = -2.303\,nRT \log_{10}\left(\frac{P_1}{P_2}\right)$.

---

## Card 18
- **Type:** formula
- **Difficulty:** easy
- **Tags:** thermodynamics, irreversible-work, constant-pressure, pv-work
- **Source:** lesson notes / Irreversible Isothermal Work and Free Expansion

**Front:** Write the formula for work done in an irreversible isothermal expansion against a constant external pressure $P_{\text{ext}}$, and explain what happens to $w$ and $q$ in free expansion into a vacuum.
**Hint:** In free expansion, the gas expands against zero opposing pressure ($P_{\text{ext}} = 0$).
**Solution:**
**Answer:** 
1. **Irreversible formula:** $w_{\text{irr}} = -P_{\text{ext}}(V_2 - V_1)$.
2. **Free expansion ($P_{\text{ext}} = 0$):** $w = 0$. Since $\Delta U = 0$ for isothermal ideal gas, $q = \Delta U - w = 0$ as well ($q = 0, w = 0$).

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** thermodynamics, work-magnitude, reversible-vs-irreversible, pv-diagram
- **Source:** lesson notes / Magnitude Comparison of Work: Reversible vs. Multi-Step Irreversible

**Front:** Compare the magnitudes of work for **expansion** versus **compression** between reversible and multi-step irreversible processes connecting the same initial and final states.
**Hint:** Recall which path encloses a larger area on a $P$–$V$ diagram for expansion versus compression.
**Solution:**
**Answer:** 
1. **Expansion magnitude ($-w_{\text{exp}}$):** Reversible expansion yields the maximum work magnitude: $\text{Reversible} > n\text{-step} > \dots > \text{single-step}$.
2. **Compression magnitude ($w_{\text{comp}}$):** Reversible compression requires the minimum work magnitude: $\text{Reversible} < n\text{-step} < \dots < \text{single-step}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** thermodynamics, exam-prep, practice-mcq, first-law
- **Source:** quiz / flw-2 adapted

**Front:** A chemical reaction is carried out inside a rigid, sealed steel container immersed in a water bath. Which of the following correctly identifies $q$, $w$, and the thermodynamic property measured directly by the heat flow?
**Options:**
A) $w > 0$, $q = q_p$, measures $\Delta H$
B) $w = 0$, $q = q_V$, measures $\Delta U$
C) $w < 0$, $q = q_V$, measures $\Delta H$
D) $w = 0$, $q = q_p$, measures $\Delta U$
**Hint:** Consider whether a rigid sealed container allows volume change and $PV$ work.
**Solution:**
**Answer:** **B** ($w = 0$, $q = q_V$, measures $\Delta U$).
**Explanation:** A rigid sealed container has constant volume ($\Delta V = 0$), so no $PV$ work is done ($w = 0$). By the First Law ($\Delta U = q + w$), the heat measured at constant volume ($q_V$) equals the change in internal energy ($\Delta U$).
