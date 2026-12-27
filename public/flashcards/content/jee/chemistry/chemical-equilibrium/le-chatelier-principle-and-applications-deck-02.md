---
deckId: "jee-chemistry-chemical-equilibrium-le-chatelier-principle-and-applications-deck-02"
lessonId: "jee-chemistry-chemical-equilibrium-le-chatelier-principle-and-applications"
title: "Le Chatelier Principle Temperature Effects and Industrial Applications"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Temperature effects on equilibrium constants, Van't Hoff equation, solubility of solids, Haber's process, and complex chemical equilibria."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [temperature-effect, exothermic, endothermic, equilibrium-constant]
- **Source:** lesson-section-3
- **Front:** How does a change in temperature uniquely affect a chemical equilibrium system compared to changes in concentration or pressure?
- **Hint:** Concentration and pressure only alter $Q$, but temperature alters what constant?
- **Solution:** **Answer:** 
1. Concentration and pressure disturbances temporarily alter $Q$ while leaving $K_{eq}$ unchanged.
2. Temperature changes actually alter the numerical value of the **equilibrium constant $K_{eq}$ itself**.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vant-hoff-equation, equilibrium-constant, enthalpy]
- **Source:** lesson-section-3
- **Front:** State the differential/integrated Van't Hoff equation relating $K_{eq}$ to temperature $T$, enthalpy change $\Delta H$, and gas constant $R$.
- **Hint:** $K_{eq} = A e^{-\Delta H / RT}$. Taking natural logs gives the linear form.
- **Solution:** **Answer:** 
1. $K_{eq} = A e^{-\Delta H / RT}$
2. $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vant-hoff-derivation, rate-constants, arrhenius]
- **Source:** lesson-section-3
- **Front:** Derive $K_{eq} = A e^{-\Delta H / RT}$ starting from $K_{eq} = \frac{k_f}{k_b}$ and the Arrhenius rate constant expression $k = A e^{-E_a / RT}$.
- **Hint:** Substitute $k_f$ and $k_b$ into $K_{eq}$ and use $E_{af} - E_{ab} = \Delta H$.
- **Solution:** **Answer:** 
1. $K_{eq} = \frac{k_f}{k_b} = \frac{A_f e^{-E_{af} / RT}}{A_b e^{-E_{ab} / RT}} = \frac{A_f}{A_b} e^{-(E_{af} - E_{ab}) / RT}$
2. Setting $A = \frac{A_f}{A_b}$ and $\Delta H = E_{af} - E_{ab}$ yields $K_{eq} = A e^{-\Delta H / RT}$.

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [exothermic, endothermic, temperature-response]
- **Source:** lesson-section-3
- **Front:** Compare how increasing temperature affects the equilibrium constant $K_{eq}$ for (a) an endothermic reaction ($\Delta H > 0$) versus (b) an exothermic reaction ($\Delta H < 0$).
- **Hint:** Use the sign of $\Delta H$ in $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$.
- **Solution:** **Answer:** 
1. **Endothermic ($\Delta H > 0$):** When $T$ increases ($T_2 > T_1$), $K_2 > K_1$ ($K_{eq}$ increases); reaction shifts forward.
2. **Exothermic ($\Delta H < 0$):** When $T$ increases ($T_2 > T_1$), $K_2 < K_1$ ($K_{eq}$ decreases); reaction shifts backward.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [habers-process, ammonia-synthesis, industrial-conditions]
- **Source:** lesson-applications
- **Front:** What optimal temperature and pressure conditions are predicted by Le Chatelier's principle for the industrial synthesis of ammonia ($\text{N}_2(\text{g}) + 3\text{H}_2(\text{g}) \rightleftharpoons 2\text{NH}_3(\text{g}) + 22.4\text{ kcal}$)?
- **Hint:** Check $\Delta n_g = -2$ and $\Delta H < 0$ (exothermic).
- **Solution:** **Answer:** 
1. Exothermic ($\Delta H < 0$) $\implies$ **Low temperature** favours the forward reaction.
2. Fewer moles of gas on product side ($\Delta n_g = -2$) $\implies$ **High pressure** favours the forward reaction.

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [habers-process, compromise-conditions, common-mistakes]
- **Source:** lesson-common-mistakes
- **Front:** **Common Mistake & Trap:** In Haber's process for ammonia synthesis, Le Chatelier's principle indicates that very low temperatures and extremely high pressures maximize equilibrium yield. Why are compromise conditions (~450–500°C and ~200–300 atm) used in practice?
- **Hint:** Equilibrium yield versus reaction rate (kinetics).
- **Solution:** **Answer:** 
1. Although low temperature maximizes equilibrium yield, it makes the reaction rate extremely slow (poor kinetics).
2. Extremely high pressures pose severe engineering and safety hazards. Compromise conditions balance reasonable yield with practical reaction rates.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [vant-hoff-calculation, numerical, log-form]
- **Source:** lesson-section-3
- **Front:** Write the base-10 logarithmic form of the Van't Hoff relation used to calculate $\Delta H^\circ$ from $K_1$ at $T_1$ and $K_2$ at $T_2$, including the numerical constant $2.303R$.
- **Hint:** $\ln x = 2.303 \log_{10} x$ and $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.
- **Solution:** **Answer:** 
1. $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$
2. $2.303 \times 8.314 = 19.147\text{ J mol}^{-1}\text{ K}^{-1}$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [dissociation-hi, alpha-expression, equilibrium-constant]
- **Source:** lesson-applications
- **Front:** For the dissociation $2\text{HI}(\text{g}) \rightleftharpoons \text{H}_2(\text{g}) + \text{I}_2(\text{g})$ starting with $1\text{ mol}$ of $\text{HI}$, derive the expression for degree of dissociation $\alpha$ in terms of $K_C$.
- **Hint:** Equilibrium moles: $1-\alpha$ of $\text{HI}$, $\alpha/2$ of $\text{H}_2$, $\alpha/2$ of $\text{I}_2$. Volume cancels out because $\Delta n_g = 0$.
- **Solution:** **Answer:** 
1. $K_C = \frac{[\text{H}_2][\text{I}_2]}{[\text{HI}]^2} = \frac{(\alpha/2)(\alpha/2)}{(1-\alpha)^2} = \frac{\alpha^2}{4(1-\alpha)^2}$
2. Taking square roots: $\frac{\alpha}{2(1-\alpha)} = \sqrt{K_C} \implies \alpha = \frac{2\sqrt{K_C}}{1 + 2\sqrt{K_C}}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solubility-solids, temperature-effect, endothermic-exothermic]
- **Source:** lesson-applications
- **Front:** How does Le Chatelier's principle explain the effect of temperature on the solubility of (a) endothermic solutes ($\Delta H > 0$) versus (b) exothermic solutes ($\Delta H < 0$)?
- **Hint:** Treat "dissolution + heat" as a reactant or product in the equilibrium.
- **Solution:** **Answer:** 
1. **Endothermic ($\Delta H > 0$):** Solute + Solvent + Heat $\rightleftharpoons$ Solution. Increasing temperature shifts equilibrium forward, so **solubility increases** (e.g., urea, glucose).
2. **Exothermic ($\Delta H < 0$):** Solute + Solvent $\rightleftharpoons$ Solution + Heat. Increasing temperature shifts equilibrium backward, so **solubility decreases** (e.g., $\text{NaOH}$).

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [potential-energy, activation-energy, exothermic]
- **Source:** lesson-section-3
- **Front:** In a potential energy profile for an exothermic reaction, how do the activation energies of the forward ($E_{af}$) and backward ($E_{ab}$) reactions compare, and what does this imply for $\Delta H$?
- **Hint:** $\Delta H = E_{af} - E_{ab}$. For exothermic, products are lower in energy than reactants ($E_P < E_R$).
- **Solution:** **Answer:** 
1. For an exothermic reaction, $E_P < E_R$, which means the forward activation energy is smaller than the backward activation energy ($E_{af} < E_{ab}$).
2. Thus $\Delta H = E_{af} - E_{ab} < 0$.

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [catalyst, equilibrium-position, common-mistakes]
- **Source:** lesson-common-mistakes
- **Front:** **Common Mistake & Trap:** A student states that adding a finely divided iron catalyst to Haber's process increases the equilibrium yield of ammonia by lowering activation energy. Correct this misconception.
- **Hint:** Does a catalyst alter $K_{eq}$ or equilibrium composition?
- **Solution:** **Answer:** 
1. A catalyst lowers $E_a$ equally for both forward and backward reactions, accelerating both rates by the exact same factor.
2. It has **zero effect** on $K_{eq}$ or equilibrium yield; it only helps the system attain equilibrium faster.

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, van-t-hoff, temperature-dependence]
- **Source:** lesson-quick-check
- **Front:** **Practice MCQ:** For a reversible endothermic reaction, if the absolute temperature of the system is doubled, what happens to the value of the equilibrium constant $K_{eq}$?
- **Hint:** For $\Delta H > 0$, $K_{eq}$ increases with temperature.
- **Solution:** **Answer:** 
1. Since the reaction is endothermic ($\Delta H > 0$), raising the temperature increases $K_{eq}$ according to the Van't Hoff equation ($\ln(K_2/K_1) > 0$).
2. Therefore, the value of $K_{eq}$ **increases**.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [activation-energy-sensitivity, temperature-rate]
- **Source:** lesson-section-3
- **Front:** According to Arrhenius kinetics and Van't Hoff's relation, when a reaction system at equilibrium is heated, which reaction (forward or backward) experiences a greater percentage increase in its rate constant?
- **Hint:** Look at the exponential temperature dependence $e^{-E_a / RT}$; reactions with larger activation energy are more temperature sensitive.
- **Solution:** **Answer:** 
1. The reaction with the **higher activation energy** ($E_a$) is more sensitive to temperature change.
2. Its rate constant increases more sharply on heating and decreases more sharply on cooling than the reaction with the lower activation energy.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [combined-equilibria, thermicity, van-t-hoff]
- **Source:** lesson-section-3
- **Front:** If the equilibrium constant $K$ of a reaction increases from $4.4$ at $1000\text{ K}$ to $9.7 \times 10^7$ at $2000\text{ K}$, is the reaction endothermic or exothermic?
- **Hint:** As $T$ increases ($1000\text{ K} \to 2000\text{ K}$), $K$ increases ($4.4 \to 9.7 \times 10^7$).
- **Solution:** **Answer:** 
1. Since $T \uparrow$ results in $K \uparrow$, $\ln(K_2/K_1) > 0$ when $T_2 > T_1$.
2. By the Van't Hoff relation, this requires $\Delta H > 0$, confirming the reaction is **endothermic**.

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dissociation-hi, temperature-dependence, alpha]
- **Source:** lesson-applications
- **Front:** For the dissociation of hydrogen iodide $2\text{HI}(\text{g}) \rightleftharpoons \text{H}_2(\text{g}) + \text{I}_2(\text{g})$, how does the degree of dissociation $\alpha = \frac{2\sqrt{K_C}}{1 + 2\sqrt{K_C}}$ respond to changes in temperature if the forward dissociation is endothermic?
- **Hint:** Endothermic forward reaction means $K_C$ increases with temperature.
- **Solution:** **Answer:** 
1. If forward dissociation is endothermic ($\Delta H > 0$), increasing temperature increases $K_C$.
2. Since $\alpha$ is a strictly increasing function of $K_C$, raising the temperature **increases the degree of dissociation $\alpha$**.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [solubility-gases-solids, temperature-effect]
- **Source:** lesson-applications
- **Front:** Contrast the effect of increasing temperature on the solubility of **gases** in liquids versus **most solid solutes** in liquids.
- **Hint:** Gas dissolution is generally exothermic ($\Delta H < 0$), whereas many solid dissolutions are endothermic ($\Delta H > 0$).
- **Solution:** **Answer:** 
1. **Gases:** Dissolution is exothermic ($\text{gas} \rightleftharpoons \text{solution} + \text{heat}$). Increasing temperature decreases gas solubility.
2. **Solids:** Most solid dissolutions are endothermic ($\text{solute} + \text{heat} \rightleftharpoons \text{solution}$). Increasing temperature increases solid solubility.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [le-chatelier-scope, physical-chemical, common-mistakes]
- **Source:** lesson-common-mistakes
- **Front:** **Common Mistake & Trap:** A student states that Le Chatelier's principle applies exclusively to chemical reactions in closed vessels and cannot be used for physical processes like phase changes. Correct this statement.
- **Hint:** Does phase equilibrium (ice-water, vapour-liquid) obey Le Chatelier's principle?
- **Solution:** **Answer:** 
1. The statement is incorrect. Le Chatelier's principle applies universally to **both chemical and physical equilibria** (such as vaporization, melting, and gas solubility).
2. For instance, increasing pressure on ice-water shifts equilibrium toward liquid because liquid occupies a smaller volume.

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, vant-hoff-calculation, enthalpy]
- **Source:** lesson-quick-check
- **Front:** **Practice MCQ:** A reversible reaction has $K_1 = 1.0$ at $400\text{ K}$ and $K_2 = 4.0$ at $500\text{ K}$. Assuming $\Delta H^\circ$ is constant, what is the sign of $\Delta H^\circ$ and does the forward reaction rate constant increase more than the backward rate constant on heating?
- **Hint:** $T$ increased and $K$ increased ($1 \to 4$).
- **Solution:** **Answer:** 
1. Since $T \uparrow$ causes $K \uparrow$, $\Delta H^\circ > 0$ (endothermic).
2. $K_{eq} = k_f / k_b$. An increase in $K_{eq}$ on heating implies that the forward rate constant $k_f$ increases more than the backward rate constant $k_b$ (since $E_{af} > E_{ab}$).

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [activation-energy, enthalpy-relation, definition]
- **Source:** lesson-section-3
- **Front:** State the exact thermodynamic relation connecting the enthalpy change of a reaction $\Delta H$ to the forward ($E_{af}$) and backward ($E_{ab}$) activation energies.
- **Hint:** Energy of products minus energy of reactants, or $E_{af} - E_{ab}$.
- **Solution:** **Answer:** 
1. $\Delta H = E_P - E_R$ (where $E_P$ and $E_R$ are potential energies of products and reactants).
2. In terms of activation energies, $\Delta H = E_{af} - E_{ab}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, industrial-process, habers-process]
- **Source:** lesson-quick-check
- **Front:** **Practice MCQ:** In the manufacturing of ammonia by Haber's process, why is it counterproductive to operate at extremely low temperatures even though low temperature favours the forward equilibrium?
- **Hint:** Equilibrium yield versus reaction kinetics (rate).
- **Solution:** **Answer:** 
1. Although low temperature shifts the equilibrium favourably toward ammonia, it exponentially decreases the reaction rate constants ($k_f$ and $k_b$), making the reaction too slow to be industrially viable.
2. A moderate (compromise) temperature is used alongside a catalyst to ensure an acceptable rate of production.
