---
deckId: "jee-chemistry-thermodynamics-first-law-work-and-enthalpy-deck-02"
lessonId: "jee-chemistry-thermodynamics-first-law-work-and-enthalpy"
title: "Adiabatic, Isobaric, Isochoric Processes, and Limitations of the First Law"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Adiabatic processes, isobaric/isochoric heat capacities, multi-step cycles, and limitations of the First Law."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, adiabatic-process, heat-transfer, insulation
- **Source:** lesson notes / Other Ideal Gas Processes: Adiabatic, Isobaric, and Isochoric

**Front:** What defines an adiabatic process? By the First Law, what does internal energy change ($\Delta U$) equal in this process?
**Hint:** Think about thermal insulation and whether heat ($q$) enters or leaves the system.
**Solution:**
**Answer:** 
1. **Definition:** A process in which no heat is exchanged between the system and its surroundings ($q = 0$).
2. **First Law implication:** Since $q = 0$, the First Law gives $\Delta U = q + w = w$. Any change in internal energy is due entirely to work.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** thermodynamics, irreversible-adiabatic, temperature, external-pressure
- **Source:** lesson notes / Irreversible Adiabatic Process

**Front:** Write the fundamental energy balance equation used to determine the final temperature $T_2$ in an irreversible adiabatic expansion of an ideal gas against a constant external pressure $P_{\text{ext}}$.
**Hint:** Equate $\Delta U = n C_{V,m}(T_2 - T_1)$ to the irreversible work $w = -P_{\text{ext}}(V_2 - V_1)$ using the ideal gas law for volumes.
**Solution:**
**Answer:** 
**Equation:** \(n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)\), which expands using \(V = nRT/P\) to:
\(n C_{V,m}(T_2 - T_1) = -P_2\left(\frac{nRT_2}{P_2} - \frac{nRT_1}{P_1}\right)\).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** thermodynamics, enthalpy-change, adiabatic, heat-capacity
- **Source:** lesson notes / Irreversible Adiabatic Process

**Front:** How is the enthalpy change ($\Delta H$) related to the internal energy change ($\Delta U$) in any adiabatic process for an ideal gas?
**Hint:** Express both $\Delta U$ and $\Delta H$ in terms of $C_{V,m}$, $C_{P,m}$, and temperature change $\Delta T$, then use $\gamma = C_{P,m}/C_{V,m}$.
**Solution:**
**Answer:** 
**Relation:** \(\Delta H = \gamma \Delta U\), where \(\gamma = \frac{C_{P,m}}{C_{V,m}}\) is the heat capacity ratio (Poisson's ratio).
*(Derived from \(\Delta U = n C_{V,m}\Delta T\) and \(\Delta H = n C_{P,m}\Delta T\)).*

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, isobaric-process, constant-pressure
- **Source:** lesson notes / Isobaric Process

**Front:** What characterizes an isobaric process? Express $q$, $\Delta U$, $w$, and $\Delta H$ for an ideal gas undergoing an isobaric process in terms of heat capacities and temperature change $\Delta T$.
**Hint:** Constant pressure means $\Delta P = 0$, so $q_p = \Delta H$ and $w = -P\Delta V = -nR\Delta T$.
**Solution:**
**Answer:** 
1. **Definition:** A process occurring at constant pressure (\(\Delta P = 0\)).
2. **Formulas:** 
   - \(q = \Delta H = n C_{P,m}\Delta T\)
   - \(\Delta U = n C_{V,m}\Delta T\)
   - \(w = -P\Delta V = -nR\Delta T\)

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, isochoric-process, constant-volume
- **Source:** lesson notes / Isochoric Process

**Front:** What characterizes an isochoric process? Express $w$, $q$, $\Delta U$, and $\Delta H$ for an ideal gas undergoing an isochoric process.
**Hint:** Constant volume means $\Delta V = 0$, so no $PV$ work is done ($w = 0$).
**Solution:**
**Answer:** 
1. **Definition:** A process occurring at constant volume (\(\Delta V = 0\)).
2. **Formulas:**
   - \(w = 0\)
   - \(q = \Delta U = n C_{V,m}\Delta T\)
   - \(\Delta H = n C_{P,m}\Delta T = \gamma \Delta U\)

---

## Card 6
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** thermodynamics, pv-diagram, isobaric-process, assets
- **Source:** lesson notes / Isobaric Process

**Front:** Describe the appearance of an isobaric process on a $P$–$V$ diagram and state what geometric feature represents the work done.
**Hint:** Since pressure is constant, the path is a horizontal line parallel to the volume axis.
**Solution:**
**Answer:** 
1. **Appearance:** A horizontal straight line at constant pressure \(P\).
2. **Work representation:** The rectangular area under the horizontal line between initial and final volumes (\(V_1\) and \(V_2\)) represents the magnitude of work, equal to \(P(V_2 - V_1)\).
*(Reference asset: `assets/isobaric-pv.webp`)*

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** thermodynamics, pv-diagram, isothermal-curve, assets
- **Source:** lesson notes / Isothermal Processes: Reversible, Irreversible, and Free Expansion

**Front:** How is a reversible isothermal expansion represented on a $P$–$V$ diagram, and what does the shaded region under the curve signify?
**Hint:** The curve follows Boyle's law ($P = nRT/V$), and the area under the curve is the integral of $P\,dV$.
**Solution:**
**Answer:** 
1. **Representation:** A smooth rectangular hyperbola (an isotherm) sloping downward from left to right.
2. **Shaded area:** The area under the isotherm represents the exact magnitude of reversible work \(-w_{\text{rev}}\) done by the ideal gas.
*(Reference asset: `assets/isothermal-pv.webp`)*

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** thermodynamics, bomb-calorimeter, constant-volume, assets
- **Source:** lesson notes / Measuring Internal Energy Change: The Bomb Calorimeter

**Front:** In a bomb calorimeter setup, what is the role of the sealed steel vessel (the "bomb") and how does it ensure constant volume?
**Hint:** The vessel is rigid and immersed in a stirred water bath to contain combustion gases safely at fixed volume.
**Solution:**
**Answer:** 
1. **Role:** The sealed steel bomb holds the combustible sample and pressurized oxygen, providing a rigid reaction chamber.
2. **Constant volume:** Because the steel walls cannot expand, \(\Delta V = 0\), guaranteeing that \(w = 0\) and heat measured equals \(\Delta U\).
*(Reference asset: `content/jee/chemistry/thermochemistry/assets/bomb-calorimeter.webp`)*

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamics, cyclic-process, monoatomic-gas, multi-step
- **Source:** lesson notes / Multi-Step Process Summary Table

**Front:** For a cyclic process comprising multiple reversible steps, what are the net changes in state functions ($\Delta U$ and $\Delta H$), and how do net heat ($q_{\text{net}}$) and net work ($w_{\text{net}}$) relate?
**Hint:** State functions depend only on initial and final states of a complete cycle.
**Solution:**
**Answer:** 
1. **State functions:** \(\Delta U_{\text{net}} = 0\) and \(\Delta H_{\text{net}} = 0\) because the system returns to its exact starting state.
2. **Heat and work relation:** By the First Law, \(0 = q_{\text{net}} + w_{\text{net}}\), meaning \(q_{\text{net}} = -w_{\text{net}}\) (net heat absorbed equals net work done by the system over the cycle).

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermodynamics, first-law, limitation, spontaneity
- **Source:** lesson notes / Limitation of the First Law of Thermodynamics

**Front:** What is the primary limitation of the First Law of Thermodynamics in chemical and physical processes?
**Hint:** Think about whether the First Law can predict *direction* or *feasibility* (e.g., why heat never flows spontaneously from a cold body to a hot body).
**Solution:**
**Answer:** 
The First Law is based on energy conservation (\(\Delta U = q + w\)) and can calculate energy changes between states, but **it cannot predict the natural direction or spontaneity of a process** (requiring the Second Law instead).

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamics, isothermal-expansion, numerical, calculation
- **Source:** lesson notes / Example 1: Isothermal Expansion

**Front:** Two moles of an ideal gas expand isothermally at $300\text{ K}$ from $4\text{ L}$ to $20\text{ L}$ reversibly. Calculate $w$ and $q$ ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}, \ln 5 \approx 1.61$).
**Hint:** Use $w_{\text{rev}} = -nRT \ln(V_2/V_1)$ and $q = -w$.
**Solution:**
**Answer:** 
1. \(w_{\text{rev}} = -2 \times 8.314 \times 300 \times \ln(20/4) = -4988.4 \times 1.61 \approx -8028.52\text{ J}\).
2. Since \(\Delta U = 0\), \(q = -w = +8028.52\text{ J}\).

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** thermodynamics, bomb-calorimetry, calculation, delta-u
- **Source:** lesson notes / Example 2: Bomb Calorimetry and Relating $\Delta H$ to $\Delta U$

**Front:** Burning $1\text{ g}$ of graphite in a bomb calorimeter raises the temperature of the calorimeter system by $1\text{ K}$. If the calorimeter heat capacity is $20.7\text{ kJ K}^{-1}$, what is $\Delta U$ per mole of graphite? ($M_{\text{C}} = 12\text{ g mol}^{-1}$).
**Hint:** Find total heat for $1\text{ g}$, set $q_V = \Delta U$, then multiply by molar mass ($12\text{ g/mol}$).
**Solution:**
**Answer:** 
1. Heat for \(1\text{ g}\): \(q_{\text{cal}} = 20.7\text{ kJ K}^{-1} \times 1\text{ K} = 20.7\text{ kJ}\).
2. For reaction, \(\Delta U_{(1\text{ g})} = -20.7\text{ kJ}\).
3. Per mole (\(12\text{ g}\)): \(\Delta U = 12 \times (-20.7\text{ kJ}) = -248.4\text{ kJ mol}^{-1}\).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** thermodynamics, adiabatic-process, reversible-vs-irreversible, trap
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:** Why is it incorrect to apply the reversible adiabatic relation \(T_2V_2^{\gamma - 1} = T_1V_1^{\gamma - 1}\) to an **irreversible** adiabatic expansion against a constant external pressure?
**Hint:** Reversible processes assume equilibrium at every infinitesimal step, whereas irreversible processes involve finite pressure jumps.
**Solution:**
**Answer:** 
The relation \(T_2V_2^{\gamma - 1} = T_1V_1^{\gamma - 1}\) is derived by integrating \(dE = -P\,dV\) with \(P = nRT/V\) assuming infinitesimal equilibrium steps ($P_{\text{ext}} = P$). In an irreversible process, \(P_{\text{ext}}\) is constant and differs finitely from internal pressure \(P\); thus one must use energy balance \(n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)\).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** thermodynamics, units, l-atm, joules, conversion-trap
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:** A student calculates irreversible $PV$ work as $w = -1\text{ atm} \times 16\text{ L} = -16\text{ J}$ and adds it directly to internal energy in joules. Identify the error and state the correction.
**Hint:** Check the units of $P\times V$ when pressure is in atm and volume is in liters.
**Solution:**
**Answer:** 
1. **Error:** The product of pressure in atm and volume in liters gives units of \(\text{L-atm}\), not joules.
2. **Correction:** Must convert \(\text{L-atm}\) to joules using \(1\text{ L-atm} = 101.3\text{ J}\), so \(-16\text{ L-atm} = -16 \times 101.3 = -1620.8\text{ J}\).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** thermodynamics, enthalpy, delta-n-g, condensed-phases-trap
- **Source:** lesson notes / Common Mistakes and JEE Traps

**Front:** When calculating $\Delta n_g$ for a thermochemical equation like $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, a student includes all species. What is the correct $\Delta n_g$ and why?
**Hint:** Solids and liquids have negligible volume change compared to gases in $\Delta H = \Delta U + \Delta n_g RT$.
**Solution:**
**Answer:** 
1. **Correct \(\Delta n_g\):** \(\Delta n_g = 1\) (only counting gaseous \(\text{CO}_2\); solids \(\text{CaCO}_3\) and \(\text{CaO}\) are excluded).
2. **Reason:** The \(RT\Delta n_g\) term accounts for expansion work of **gases**; condensed phases (solids/liquids) contribute negligible volume change.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** thermodynamics, reversible-vs-irreversible, compression, work
- **Source:** lesson notes / Magnitude Comparison of Work: Reversible vs. Multi-Step Irreversible

**Front:** For the **compression** of an ideal gas between the same initial and final states, which requires a larger magnitude of work: reversible compression or single-step irreversible compression? Explain briefly.
**Hint:** Compare the area under the reversible curve versus the single-step rectangular compression path on a $P$–$V$ diagram.
**Solution:**
**Answer:** 
1. **Larger magnitude:** Single-step irreversible compression requires a larger magnitude of work (\(w_{\text{comp}}\)).
2. **Reason:** On a \(P\)–\(V\) diagram, the single-step rectangle at higher external pressure \(P_2\) lies above the smooth reversible curve, enclosing a larger work area.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** thermodynamics, quick-check, isothermal, first-law
- **Source:** lesson notes / Quick Check 1

**Front:** A gas absorbs $208\text{ J}$ of heat during an isothermal process. Determine the work $w$ done on or by the gas.
**Hint:** For an isothermal process of an ideal gas, $\Delta T = 0 \implies \Delta U = 0$. Apply $\Delta U = q + w$.
**Solution:**
**Answer:** 
1. By First Law: \(\Delta U = q + w \implies 0 = +208\text{ J} + w\).
2. Solving gives \(w = -208\text{ J}\). The negative sign indicates \(208\text{ J}\) of work is done **by** the gas.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** thermodynamics, quick-check, isochoric, heat-capacity
- **Source:** lesson notes / Quick Check 2

**Front:** Ten moles of an ideal gas ($\gamma = 1.2$) are heated from $27^\circ\text{C}$ to $47^\circ\text{C}$ at constant volume. Calculate $\Delta U$ in terms of $R$.
**Hint:** Find $C_{V,m} = R / (\gamma - 1)$, then use $\Delta U = n C_{V,m}\Delta T$.
**Solution:**
**Answer:** 
1. \(\Delta T = 47 - 27 = 20\text{ K}\).
2. \(C_{V,m} = \frac{R}{1.2 - 1} = 5R\).
3. \(\Delta U = n C_{V,m}\Delta T = 10 \times 5R \times 20 = 1000R\).

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** thermodynamics, exam-prep, practice-mcq, enthalpy-vs-internal-energy
- **Source:** quiz / flw-3 adapted

**Front:** For the synthesis reaction $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$ at constant temperature, how do enthalpy change ($\Delta H$) and internal energy change ($\Delta U$) compare?
**Options:**
A) $\Delta H = \Delta U$
B) $\Delta H > \Delta U$
C) $\Delta H < \Delta U$
D) $\Delta H = \Delta U + 2RT$
**Hint:** Compute $\Delta n_g = n_{\text{prod}} - n_{\text{react}}$ and apply $\Delta H = \Delta U + \Delta n_g RT$.
**Solution:**
**Answer:** **C** ($\Delta H < \Delta U$).
**Explanation:** Here \(\Delta n_g = 2 - (1 + 3) = -2\). Substituting into \(\Delta H = \Delta U + \Delta n_g RT\) yields \(\Delta H = \Delta U - 2RT\), which means \(\Delta H\) is less than \(\Delta U\).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** thermodynamics, exam-prep, practice-mcq, isobaric-process
- **Source:** quiz / flw-5 adapted

**Front:** One mole of an ideal diatomic gas ($C_{P,m} = \frac{7}{2}R$) undergoes an isobaric expansion from $27^\circ\text{C}$ to $87^\circ\text{C}$. What are $q$ and $\Delta U$?
**Options:**
A) $q = 210R$, $\Delta U = 150R$
B) $q = 150R$, $\Delta U = 210R$
C) $q = 210R$, $\Delta U = 210R$
D) $q = 60R$, $\Delta U = 150R$
**Hint:** $\Delta T = 60\text{ K}$, $q = n C_{P,m}\Delta T$, and $\Delta U = n C_{V,m}\Delta T$ where $C_{V,m} = C_{P,m} - R$.
**Solution:**
**Answer:** **A** ($q = 210R$, $\Delta U = 150R$).
**Explanation:** \(\Delta T = 87 - 27 = 60\text{ K}\). For isobaric process, \(q = \Delta H = 1 \times \frac{7}{2}R \times 60 = 210R\). Also \(C_{V,m} = \frac{7}{2}R - R = \frac{5}{2}R\), so \(\Delta U = 1 \times \frac{5}{2}R \times 60 = 150R\).
