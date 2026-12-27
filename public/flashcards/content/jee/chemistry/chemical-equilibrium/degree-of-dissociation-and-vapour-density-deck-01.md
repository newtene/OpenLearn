---
deckId: "jee-chemistry-chemical-equilibrium-degree-of-dissociation-and-vapour-density-deck-01"
lessonId: "jee-chemistry-chemical-equilibrium-degree-of-dissociation-and-vapour-density"
title: "Degree of Dissociation and Vapour Density Deck 1"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Master definitions, molar mass relations, dissociation and association derivations, and Kp expressions for degree of dissociation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [degree-of-dissociation, definition, moles]
- **Source:** lesson notes ("What Is Degree of Dissociation?")
- **Asset:** assets/chemical-equilibrium-conc.webp
- **Front:** What is the fundamental definition of the degree of dissociation ($\alpha$) for a reactant gas in a reversible reaction?
- **Hint:** Think about the ratio of moles that have undergone reaction to the initial moles taken before equilibrium is established.
- **Solution:** **Answer:** $\alpha$ is defined as the fraction of one mole of reactant dissociated into products at equilibrium. Mathematically, $\alpha = \frac{x}{a}$, where $x$ is the number of moles dissociated and $a$ is the initial number of moles taken.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [degree-of-dissociation, percentage, conversion]
- **Source:** lesson notes ("What Is Degree of Dissociation?")
- **Front:** How is percentage dissociation related to the fractional degree of dissociation ($\alpha$), and which form is used in equilibrium constant calculations?
- **Hint:** Remember the difference between defining a percentage versus plugging into algebraic equilibrium expressions.
- **Solution:** **Answer:** Percentage dissociation is given by $\text{Percentage} = \frac{x}{a} \times 100 = \alpha \times 100$. In algebraic equilibrium formulas and $K_p$ expressions, $\alpha$ must always be used as the dimensionless fraction ($\frac{x}{a}$ between $0$ and $1$).

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vapour-density, molar-mass, definitions]
- **Source:** lesson notes ("Theoretical vs. Observed Molar Mass and Vapour Density")
- **Front:** Distinguish clearly between theoretical molar mass ($M_T$) and observed molar mass ($M_O$) in a gaseous dissociation or association system.
- **Hint:** Consider whether the quantity refers to pure undissociated reactant or the effective average mass of the equilibrium mixture.
- **Solution:** **Answer:** 
1. Theoretical molar mass ($M_T$) is the molar mass of pure, undissociated (or unassociated) reactant calculated from its chemical formula.
2. Observed molar mass ($M_O$) is the effective average molar mass of the equilibrium gas mixture, equal to $\frac{\text{Total mass}}{\text{Total moles at equilibrium}}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vapour-density, molar-mass, formula]
- **Source:** lesson notes ("Theoretical vs. Observed Molar Mass and Vapour Density")
- **Front:** State the exact mathematical relationship between vapour density ($D$) and molar mass ($M$) for any gas relative to hydrogen.
- **Hint:** Vapour density is defined as the density of a gas relative to hydrogen gas at the same temperature and pressure.
- **Solution:** **Answer:** Vapour density is exactly half of the molar mass. Therefore, theoretical vapour density is $D_T = \frac{M_T}{2}$ and observed vapour density is $D_O = \frac{M_O}{2}$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dissociation, molar-mass, formula]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Case 1")
- **Front:** Write the general formula relating the degree of dissociation $\alpha$, theoretical molar mass $M_T$, observed molar mass $M_O$, and the stoichiometric coefficient of products $n$ for $A(g) \rightleftharpoons nB(g)$.
- **Hint:** Recall how total moles at equilibrium equal $1 + (n - 1)\alpha$ and apply conservation of mass.
- **Solution:** **Answer:** The formula is:
$$\alpha = \frac{M_T - M_O}{M_O(n - 1)}$$
where $n$ is the total moles of gaseous products formed from $1$ mole of reactant.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dissociation, vapour-density, formula]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Case 1")
- **Front:** Write the formula for degree of dissociation $\alpha$ expressed in terms of theoretical vapour density $D_T$ and observed vapour density $D_O$.
- **Hint:** Use the fact that $M = 2D$ and substitute into the molar mass formula.
- **Solution:** **Answer:** Replacing $M_T = 2D_T$ and $M_O = 2D_O$ in the molar mass expression yields:
$$\alpha = \frac{D_T - D_O}{D_O(n - 1)}$$
The factor of $2$ cancels out identically in numerator and denominator.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [dissociation, derivation, moles]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Case 1")
- **Front:** Derive the total number of moles at equilibrium $n_{\text{total}}$ starting with $1$ mole of $A(g)$ undergoing dissociation into $n$ moles of $B(g)$ with degree of dissociation $\alpha$.
- **Hint:** Set up an ICE table with initial mole $1$ of $A$ and $0$ of $B$, then change by $-\alpha$ and $+n\alpha$.
- **Solution:** **Answer:** 
1. Initial moles: $A = 1$, $B = 0$.
2. Equilibrium moles: $A = 1 - \alpha$, $B = n\alpha$.
3. Total equilibrium moles: $n_{\text{total}} = (1 - \alpha) + n\alpha = 1 + (n - 1)\alpha$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [dissociation, derivation, conservation-of-mass]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Case 1")
- **Front:** Using conservation of mass ($M_T = n_{\text{total}} \times M_O$), complete the algebraic steps to obtain $\alpha = \frac{M_T - M_O}{M_O(n - 1)}$.
- **Hint:** Substitute $n_{\text{total}} = 1 + (n - 1)\alpha$ into the mass conservation equation and solve for $\alpha$.
- **Solution:** **Answer:** 
1. $M_T = [1 + (n - 1)\alpha] M_O$.
2. Divide by $M_O$: $\frac{M_T}{M_O} = 1 + (n - 1)\alpha$.
3. Rearrange: $\frac{M_T - M_O}{M_O} = (n - 1)\alpha$.
4. Isolate $\alpha$: $\alpha = \frac{M_T - M_O}{M_O(n - 1)}$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [association, molar-mass, formula]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Case 2")
- **Front:** Write the formula for degree of association $\alpha$ for a polymerization reaction $nA(g) \rightleftharpoons A_n(g)$ in terms of $M_T$, $M_O$, and association factor $n$.
- **Hint:** Recall that equilibrium moles of monomer become $1 - \alpha$ and polymer become $\frac{\alpha}{n}$.
- **Solution:** **Answer:** The formula is:
$$\alpha = \frac{M_T - M_O}{M_O\left(\frac{1}{n} - 1\right)}$$
Since $M_O > M_T$ in association, both numerator and denominator are negative, yielding a positive $\alpha$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dissociation, vapour-density, pci5]
- **Source:** lesson notes ("Quick Check - Question 1")
- **Front:** For the dissociation $PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)$, what is the stoichiometric multiplier $n$, and how does observed vapour density $D_O$ compare to theoretical vapour density $D_T$?
- **Hint:** Count total moles of gaseous products from $1$ mole of reactant $PCl_5$.
- **Solution:** **Answer:** 
1. Here $n = 2$ ($1$ mole $PCl_3$ + $1$ mole $Cl_2$).
2. The formula simplifies to $\alpha = \frac{D_T - D_O}{D_O}$.
3. Because moles increase upon dissociation, $D_O < D_T$ (observed vapour density is less than theoretical).

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [dissociation, association, molar-mass, comparison]
- **Source:** lesson notes ("Deriving Degree of Dissociation from Molar Mass and Vapour Density - Cases 1 & 2")
- **Front:** Compare how observed molar mass $M_O$ relates to theoretical molar mass $M_T$ in gaseous dissociation versus gaseous association reactions.
- **Hint:** Consider what happens to total moles in a closed container during dissociation versus association.
- **Solution:** **Answer:** 
1. In dissociation, total moles increase, so observed molar mass is smaller than theoretical ($M_O < M_T$).
2. In association, total moles decrease, so observed molar mass is greater than theoretical ($M_O > M_T$).

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kp, equilibrium-constant, n2o4]
- **Source:** lesson notes ("Equilibrium Constant Kp in Terms of alpha for N2O4")
- **Front:** State the standard expression for equilibrium constant $K_p$ in terms of degree of dissociation $\alpha$ and total pressure $P$ for $N_2O_4(g) \rightleftharpoons 2NO_2(g)$.
- **Hint:** Use partial pressures $P_{N_2O_4} = \left(\frac{1 - \alpha}{1 + \alpha}\right)P$ and $P_{NO_2} = \left(\frac{2\alpha}{1 + \alpha}\right)P$.
- **Solution:** **Answer:** The equilibrium constant $K_p$ is given by:
$$K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$$

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kp, derivation, daltons-law]
- **Source:** lesson notes ("Equilibrium Constant Kp in Terms of alpha for N2O4")
- **Front:** Outline the derivation steps for $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$ starting from equilibrium partial pressures for $N_2O_4(g) \rightleftharpoons 2NO_2(g)$.
- **Hint:** Total moles $n_{\text{total}} = 1 + \alpha$. Find mole fractions and multiply by total pressure $P$.
- **Solution:** **Answer:** 
1. Equilibrium moles: $N_2O_4 = 1 - \alpha$, $NO_2 = 2\alpha$, $n_{\text{total}} = 1 + \alpha$.
2. Partial pressures: $P_{N_2O_4} = \left(\frac{1 - \alpha}{1 + \alpha}\right)P$, $P_{NO_2} = \left(\frac{2\alpha}{1 + \alpha}\right)P$.
3. Substitute into $K_p = \frac{(P_{NO_2})^2}{P_{N_2O_4}}$ and simplify to get $\frac{4\alpha^2 P}{1 - \alpha^2}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [pressure-ratio, n2o4, numerical]
- **Source:** lesson notes ("Worked Examples - Example 1")
- **Front:** If $N_2O_4(g)$ is dissociated by $33.33\%$ at pressure $P_1$ and $50.00\%$ at pressure $P_2$ at constant temperature, what is the pressure ratio $\frac{P_1}{P_2}$?
- **Hint:** Set $\alpha_1 = \frac{1}{3}$ and $\alpha_2 = \frac{1}{2}$, and equate $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$ for both states.
- **Solution:** **Answer:** 
1. $\alpha_1 = \frac{1}{3}$, $\alpha_2 = \frac{1}{2}$.
2. $\frac{4(1/9)P_1}{1 - 1/9} = \frac{4(1/4)P_2}{1 - 1/4} \implies \frac{P_1}{2} = \frac{4P_2}{3}$.
3. Ratio $\frac{P_1}{P_2} = \frac{8}{3}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [volume-change, decomposition, n2o4]
- **Source:** lesson notes ("Worked Examples - Example 2")
- **Front:** $1\text{ L}$ of $N_2O_4$ decomposes into $NO_2$ at constant $T$ and $P$. To what extent has decomposition proceeded when the original volume is $25\%$ less than the existing volume?
- **Hint:** Use $V \propto n$ at constant temperature and pressure, so $V_{\text{initial}} = 0.75 \times V_{\text{existing}}$.
- **Solution:** **Answer:** 
1. Initial moles $= a$, equilibrium total moles $= a + x$.
2. Condition: $a = (a + x) \times 0.75 \implies 4a = 3a + 3x \implies a = 3x$.
3. Degree of dissociation $\alpha = \frac{x}{a} = \frac{1}{3} \approx 0.33$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kp, numerical, percentage-dissociation]
- **Source:** lesson notes ("Worked Examples - Example 3")
- **Front:** If $K_p = 640\text{ mm}$ for $N_2O_4(g) \rightleftharpoons 2NO_2(g)$ at total equilibrium pressure $P = 160\text{ mm}$, calculate the percentage dissociation.
- **Hint:** Substitute $K_p$ and $P$ into $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$ and solve for $\alpha$.
- **Solution:** **Answer:** 
1. $640 = \frac{4\alpha^2 \times 160}{1 - \alpha^2} \implies 1 = \frac{\alpha^2}{1 - \alpha^2}$.
2. $1 - \alpha^2 = \alpha^2 \implies 2\alpha^2 = 1 \implies \alpha = \frac{1}{\sqrt{2}}$.
3. Percentage dissociation = $\frac{100}{\sqrt{2}}\% \approx 70.71\%$.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [pressure-effect, le-chatelier, dissociation]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")
- **Front:** How does increasing the total pressure of a gaseous dissociation system (like $N_2O_4 \rightleftharpoons 2NO_2$) at constant temperature affect the degree of dissociation $\alpha$?
- **Hint:** Apply Le Chatelier's principle to a reaction where moles increase from left to right.
- **Solution:** **Answer:** 
1. Increasing pressure shifts equilibrium in the direction of fewer moles (backward, toward $N_2O_4$).
2. Consequently, the degree of dissociation $\alpha$ **decreases** when pressure increases at constant temperature.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, denominator, vapour-density]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")
- **Front:** Identify the common denominator error in calculating $\alpha$ from vapour density and state the correct denominator term.
- **Hint:** Check whether theoretical ($D_T$) or observed ($D_O$) vapour density appears in the denominator of $\alpha = \frac{D_T - D_O}{D_O(n - 1)}$.
- **Solution:** **Answer:** 
1. **Wrong error:** Using $D_T$ in the denominator ($\frac{D_T - D_O}{D_T(n - 1)}$).
2. **Correct rule:** The denominator must always be the **observed** value ($D_O$ or $M_O$), because $M_T = M_O[1 + (n - 1)\alpha]$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [equilibrium, concentration-time, graph]
- **Source:** lesson notes ("Introduction")
- **Asset:** assets/chemical-equilibrium-conc.webp
- **Front:** What physical feature in a concentration versus time graph indicates that a reversible gas reaction has reached dynamic chemical equilibrium?
- **Hint:** Look at what happens to reactant and product curves as time progresses.
- **Solution:** **Answer:** When the concentration (or partial pressure) curves of both reactants and products become perfectly flat and parallel to the time axis, rates of forward and backward reactions are equal and equilibrium is established.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-anchor, pressure-ratio, dissociation]
- **Source:** lesson notes ("Quick Check - Question 2" & Quiz)
- **Front:** If $N_2O_4(g)$ is $20\%$ dissociated at total pressure $P$, derive the exact expression for $K_p$ in terms of $P$.
- **Hint:** Convert $20\%$ to $\alpha = 0.20 = \frac{1}{5}$ and substitute into $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$.
- **Solution:** **Answer:** 
1. $\alpha = \frac{1}{5}$.
2. $K_p = \frac{4 \times (1/5)^2 P}{1 - (1/5)^2} = \frac{\frac{4}{25} P}{\frac{24}{25}}$.
3. $K_p = \frac{4P}{24} = \frac{P}{6}$.
