---
deckId: "jee-chemistry-chemical-equilibrium-simultaneous-and-sequential-equilibria-deck-02"
lessonId: "jee-chemistry-chemical-equilibrium-simultaneous-and-sequential-equilibria"
title: "Simultaneous and Sequential Equilibria Advanced Problems & Worked Examples"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Advanced numerical problems, multi-step calculations, dissociation ratios, and exam-level traps for simultaneous and sequential equilibria."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [numerical-strategy, problem-solving]
- **Source:** lesson notes

**Front:** What is the recommended first step when solving a numerical problem involving two dissociating solids that share a common gas?

**Hint:** Consider how individual dissociation constants are determined before mixing.

**Solution:**
**Answer:** Determine the individual equilibrium pressure constants ($K_{P1}$ and $K_{P2}$) or concentration constants ($K_{C1}$ and $K_{C2}$) from the dissociation data of each solid acting independently before considering their mixture.

## Card 2
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [intermediate-tracking, sequential-systems]
- **Source:** lesson notes

**Front:** In complex sequential equilibria with multiple reaction stages, why is careful tracking of intermediate species concentrations essential?

**Hint:** Think about how intermediates are simultaneously produced by one step and consumed by another.

**Solution:**
**Answer:** Because an intermediate species is actively produced by the first reaction and consumed by the second, its net equilibrium concentration is the difference between its generation rate and consumption rate, which directly governs subsequent reaction quotients.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [partial-pressure, individual-dissociation]
- **Source:** lesson notes

**Front:** When a solid compound $A(s)$ dissociates alone into $A'(g)$ and $H_2S(g)$ with a total individual equilibrium pressure $P_{\text{ind}}$, what is the formula for its pressure constant $K_{P1}$?

**Hint:** In a $1:1$ stoichiometric dissociation, how is total pressure divided between the two gaseous products?

**Solution:**
**Answer:** 
1. Since $A'(g)$ and $H_2S(g)$ form in a $1:1$ ratio, each exerts half the total pressure: $P_{A'} = P_{H_2S} = \frac{P_{\text{ind}}}{2}$.
2. $K_{P1} = P_{A'} \times P_{H_2S} = \left(\frac{P_{\text{ind}}}{2}\right)^2$.

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [coupled-equilibria, equilibrium-constant]
- **Source:** lesson notes

**Front:** Given the reaction $A(g) \rightleftharpoons B(g) + 2C(g)$ with equilibrium constant $K_{C1}$, write the exact mathematical expression for $K_{C1}$ in terms of moles $a$ dissociated in a $1\text{ L}$ vessel.

**Hint:** Use initial moles $1$, moles at equilibrium $1-a$, $a$, and $2a$.

**Solution:**
**Answer:** 
1. Equilibrium concentrations: $[A] = 1 - a$, $[B] = a$, $[C] = 2a$.
2. $K_{C1} = \frac{[B][C]^2}{[A]} = \frac{(a)(2a)^2}{1 - a} = \frac{4a^3}{1 - a}$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ammonium-bisulfide, decomposition]
- **Source:** lesson notes

**Front:** For the decomposition of $NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)$ where $1\text{ mol}$ of solid decomposes in a $V\text{ liter}$ flask and $x\text{ mol}$ of $NH_3$ dissociates further into $N_2$ and $H_2$, derive the expression for $[NH_3]$ and $[H_2S]$ at equilibrium.

**Hint:** Set up the initial mole changes and account for the secondary dissociation of $NH_3$.

**Solution:**
**Answer:** 
1. Decomposition of $1\text{ mol}$ solid produces $1\text{ mol}$ of $NH_3$ and $1\text{ mol}$ of $H_2S$.
2. Secondary dissociation of $x\text{ mol}$ of $NH_3$ leaves $1 - x\text{ moles}$ of $NH_3$, while $H_2S$ remains at $1\text{ mole}$.
3. Dividing by flask volume $V$: $[NH_3] = \frac{1 - x}{V}$ and $[H_2S] = \frac{1}{V}$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [pressure-moles, proportionality]
- **Source:** lesson notes

**Front:** Show how the total equilibrium pressure $P_T$ over a mixture of two solids sharing a common gas relates to $K_{P1}$ and $K_{P2}$ using partial pressure variables $P_1$ and $P_2$.

**Hint:** Write simultaneous equations for $K_{P1}$ and $K_{P2}$, add them, and express $P_T$.

**Solution:**
**Answer:** 
1. Let $P_1$ and $P_2$ be partial pressures of unique gases, and $P_1 + P_2$ be the common gas pressure.
2. $K_{P1} = P_1(P_1 + P_2)$ and $K_{P2} = P_2(P_1 + P_2)$.
3. Adding both: $K_{P1} + K_{P2} = (P_1 + P_2)(P_1 + P_2) = (P_1 + P_2)^2$.
4. Total pressure $P_T = P_1 + P_2 + (P_1 + P_2) = 2(P_1 + P_2) = 2\sqrt{K_{P1} + K_{P2}}$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [molar-mass, stoichiometry]
- **Source:** lesson notes

**Front:** When $102\text{ g}$ of solid $NH_4HS$ (molar mass $51\text{ g mol}^{-1}$) is placed in a flask, how do you determine the initial moles of solid available for reaction?

**Hint:** Apply the standard formula relating mass, molar mass, and moles.

**Solution:**
**Answer:** Divide the given mass by the molar mass: $n = \frac{102\text{ g}}{51\text{ g mol}^{-1}} = 2\text{ moles}$. (Note: If only $1\text{ mol}$ decomposes as stated, $1\text{ mol}$ remains unreacted at equilibrium).

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [simultaneous-calculation, pressure-values]
- **Source:** lesson notes

**Front:** Two solids $A$ and $B$ have individual dissociation pressures of $50\text{ mm}$ and $68\text{ mm}$ respectively. Calculate their individual pressure constants $K_{P1}$ and $K_{P2}$.

**Hint:** Divide each total individual pressure by $2$ to get individual gas partial pressures, then multiply.

**Solution:**
**Answer:** 
1. For solid $A$: $P_{A'} = P_{H_2S} = \frac{50}{2} = 25\text{ mm}$, so $K_{P1} = (25)^2 = 625\text{ mm}^2$.
2. For solid $B$: $P_{B'} = P_{H_2S} = \frac{68}{2} = 34\text{ mm}$, so $K_{P2} = (34)^2 = 1156\text{ mm}^2$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [mole-ratio, vapour-phase]
- **Source:** lesson notes

**Front:** Using the $K_P$ values $625\text{ mm}^2$ and $1156\text{ mm}^2$ for solids $A$ and $B$, what is the mole ratio $\frac{n_{A'}}{n_{B'}}$ of their unique dissociation products in the vapour phase over the solid mixture?

**Hint:** Recall that the mole ratio of ideal gases at constant $T$ and $V$ equals their partial pressure ratio.

**Solution:**
**Answer:** 
$$\frac{n_{A'}}{n_{B'}} = \frac{P_1}{P_2} = \frac{K_{P1}}{K_{P2}} = \frac{625}{1156} \approx 0.541$$

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-evaluation, total-pressure]
- **Source:** lesson notes

**Front:** Calculate the numerical total pressure $P_T$ over a mixture of solid $A$ ($K_{P1} = 625\text{ mm}^2$) and solid $B$ ($K_{P2} = 1156\text{ mm}^2$).

**Hint:** Use the formula $P_T = 2\sqrt{K_{P1} + K_{P2}}$ and evaluate $\sqrt{625 + 1156}$.

**Solution:**
**Answer:** 
1. Sum of $K_P$ values = $625 + 1156 = 1781\text{ mm}^2$.
2. Square root $\sqrt{1781} \approx 42.2\text{ mm}$.
3. Total pressure $P_T = 2 \times 42.2 = 84.4\text{ mm}$.

## Card 11
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [concentration-vs-pressure, equilibrium-constants]
- **Source:** lesson notes

**Front:** Compare how gaseous equilibria involving solids are expressed when using molar concentrations ($K_C$) versus partial pressures ($K_P$).

**Hint:** Think about active mass units and ideal gas relationships.

**Solution:**
**Answer:** 
1. **$K_C$:** Uses molar concentrations in $\text{mol L}^{-1}$, excluding pure solids.
2. **$K_P$:** Uses partial pressures in $\text{atm}$ or $\text{mm Hg}$, also excluding pure solids. Both omit condensed pure phases because their activities are constant ($1$).

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [single-vs-simultaneous, suppression]
- **Source:** lesson notes

**Front:** Compare the dissociation extent of a solid when it is present alone in an evacuated flask versus when another solid producing the same common gas is added to the flask.

**Hint:** Consider the direction of equilibrium shift caused by adding a common product.

**Solution:**
**Answer:** When present alone, the solid dissociates fully to its individual equilibrium pressure. When a second solid producing the same common gas is added, the increased partial pressure of the common gas shifts the equilibrium backward, resulting in reduced dissociation for both solids.

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [stoichiometry, mole-calculation]
- **Source:** lesson notes

**Front:** **JEE Trap:** In calculating equilibrium concentrations for $NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)$, a student assumes all $2\text{ moles}$ of solid decompose when the problem states "one mole of solid decomposes." Why is this dangerous?

**Hint:** Always read the exact wording regarding how much reactant actually reacts.

**Solution:**
**Answer:** Initial mass provided ($102\text{ g} = 2\text{ moles}$) does not mean all of it reacts. The problem explicitly states that only $1\text{ mol}$ decomposes, leaving $1\text{ mol}$ of unreacted solid $NH_4HS(s)$ behind at equilibrium.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [volume-division, concentration-trap]
- **Source:** lesson notes

**Front:** **JEE Trap:** In a $2\text{ L}$ flask, a student sets $[NH_3] = 1 - x$ and calculates $K_{C1} = (1 - x)(1)$ directly. What key error was made?

**Hint:** Check whether moles were converted to molarity by dividing by volume $V = 2\text{ L}$.

**Solution:**
**Answer:** Moles were used instead of concentrations. In a $2\text{ L}$ flask, concentrations must be divided by volume: $[NH_3] = \frac{1 - x}{2}$ and $[H_2S] = \frac{1}{2}$, altering the numerical value of $K_C$.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [mermaid-flowchart, pressure-derivation]
- **Source:** lesson notes

**Front:** Illustrate the partial pressure relationships in a simultaneous solid dissociation system with two solids sharing $H_2S$.

**Hint:** Show how individual partial pressures combine to form total $H_2S$.

**Solution:**
**Answer:** 
```mermaid
flowchart TD
    S1["Solid A(s)"] --> P1["Partial Pressure P1 (A')"]
    S2["Solid B(s)"] --> P2["Partial Pressure P2 (B')"]
    P1 --> HS["Common H2S = P1 + P2"]
    P2 --> HS
    HS --> KP1["KP1 = P1(P1 + P2)"]
    HS --> KP2["KP2 = P2(P1 + P2)"]
```
The common gas partial pressure is the sum of unique pressure contributions from both solids.

## Card 16
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [mermaid-flowchart, coupled-system]
- **Source:** lesson notes

**Front:** Map out the reaction species flow for the coupled equilibrium where $A(g) \rightleftharpoons B(g) + 2C(g)$ and $C(g) \rightleftharpoons 2D(g) + 3B(g)$.

**Hint:** Trace how species $B$ and $C$ participate in both reactions simultaneously.

**Solution:**
**Answer:** 
```mermaid
flowchart LR
    A["A(g)"] -->|"Forms"| B["B(g) (Shared)"]
    A -->|"Forms"| C["C(g) (Intermediate)"]
    C -->|"Reacts"| D["2D(g)"]
    C -->|"Produces More"| B
```
Species $B$ is produced by both steps (simultaneous), while $C$ produced in step 1 is consumed in step 2 (sequential).

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, pressure-calculation]
- **Source:** lesson notes

**Front:** Two solids $M(s)$ and $N(s)$ dissociate simultaneously in a closed vessel as $M(s) \rightleftharpoons P(g) + G(g)$ ($K_{P1} = 16\text{ atm}^2$) and $N(s) \rightleftharpoons Q(g) + G(g)$ ($K_{P2} = 9\text{ atm}^2$). What is the total equilibrium pressure over the solid mixture?

**Hint:** Apply the formula $P_T = 2\sqrt{K_{P1} + K_{P2}}$.

**Solution:**
**Answer:** 
1. $P_T = 2\sqrt{K_{P1} + K_{P2}} = 2\sqrt{16 + 9}$.
2. $2\sqrt{25} = 2 \times 5 = 10\text{ atm}$.

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, ammonium-bisulfide]
- **Source:** lesson notes

**Front:** In the decomposition of $102\text{ g}$ of $NH_4HS(s)$ in a $2\text{ L}$ flask where $1\text{ mol}$ decomposes and $0.75\text{ mol}$ of $H_2$ is found at equilibrium from secondary $NH_3$ dissociation, what is the equilibrium concentration of $NH_3(g)$?

**Hint:** Use $H_2$ moles to find $x$, then calculate $[NH_3] = \frac{1 - x}{V}$.

**Solution:**
**Answer:** 
1. Moles of $H_2 = \frac{3x}{2} = 0.75 \implies x = 0.5\text{ mol}$.
2. Equilibrium moles of $NH_3 = 1 - 0.5 = 0.5\text{ mol}$.
3. Flask volume $V = 2\text{ L}$, so $[NH_3] = \frac{0.5}{2} = 0.25\text{ mol L}^{-1}$.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, vapour-ratio]
- **Source:** lesson notes

**Front:** If two solids $A$ and $B$ have individual dissociation pressure constants $K_{P1} = 625\text{ mm}^2$ and $K_{P2} = 1156\text{ mm}^2$, what is the relative mole ratio $\frac{n_{A'}}{n_{B'}}$ when both solids are mixed in the same vessel?

**Hint:** Recall that mole ratio equals partial pressure ratio, which equals $K_{P1} / K_{P2}$.

**Solution:**
**Answer:** 
$$\frac{n_{A'}}{n_{B'}} = \frac{K_{P1}}{K_{P2}} = \frac{625}{1156} \approx 0.541$$

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, advanced-algebra]
- **Source:** lesson notes

**Front:** In a coupled system where $1\text{ mol}$ of $A(g)$ establishes $A(g) \rightleftharpoons B(g) + 2C(g)$ ($a$ dissociated) and $C(g) \rightleftharpoons 2D(g) + 3B(g)$ ($b$ dissociated), if equilibrium pressure is $\frac{13}{6}$ times initial pressure, what is the linear equation relating $a$ and $b$?

**Hint:** Use $n_{\text{eq}} = 2a + 4b + 1$ and set it equal to $\frac{13}{6} n_{\text{initial}}$.

**Solution:**
**Answer:** 
1. Total equilibrium moles $n_{\text{eq}} = 2a + 4b + 1$.
2. Given $P_{\text{eq}} / P_{\text{initial}} = n_{\text{eq}} / 1 = \frac{13}{6}$.
3. $2a + 4b + 1 = \frac{13}{6} \implies 2a + 4b = \frac{7}{6}$.
