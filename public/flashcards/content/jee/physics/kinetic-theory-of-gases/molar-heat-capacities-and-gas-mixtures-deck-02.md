---
deckId: "jee-physics-kinetic-theory-of-gases-molar-heat-capacities-and-gas-mixtures-deck-02"
lessonId: "jee-physics-kinetic-theory-of-gases-molar-heat-capacities-and-gas-mixtures"
title: "Molar Heat Capacities and Gas Mixtures Deck 2"
subject: "Physics"
chapter: "Kinetic Theory of Gases"
description: "Gas mixtures, mole-weighted averages of C_V and C_P, equivalent adiabatic index formulas, and partial dissociation problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gas-mixtures, internal-energy, conservation-of-energy]
- **Source:** lesson notes on mixing non-reacting ideal gases

**Front:** When several non-reacting ideal gases are mixed in a single container, how is the total internal energy change of the mixture related to the individual components?
**Hint:** Invoke the principle of conservation of energy for non-interacting systems.
**Solution:**
**Answer:** By conservation of energy, the total internal energy change of the mixture equals the algebraic sum of the internal energy changes of each individual gas component.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cv-mix, mole-weighted-average, gas-mixtures]
- **Source:** lesson notes deriving $(C_V)_{\text{mix}}$

**Front:** What is the formula for the molar heat capacity at constant volume of a mixture containing $n_1, n_2, n_3$ moles of different gases?
**Hint:** Use energy conservation during a temperature rise $dT$ at constant volume.
**Solution:**
**Answer:** $(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3}$, which is a mole-weighted average.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cp-mix, gas-mixtures, molar-heat-capacity]
- **Source:** lesson notes deriving $(C_P)_{\text{mix}}$

**Front:** What is the formula for the molar heat capacity at constant pressure $(C_P)_{\text{mix}}$ of a multi-gas mixture?
**Hint:** Similar to $C_V$, equate total heat absorbed at constant pressure to the sum of individual components' heat absorption.
**Solution:**
**Answer:** $(C_P)_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2} + n_3 C_{P3}}{n_1 + n_2 + n_3}$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gamma-mix, formula-derivation, adiabatic-index]
- **Source:** lesson notes direct formula for $\gamma_{\text{mix}}$

**Front:** How do you derive the direct formula $\frac{\sum n_i}{\gamma_{\text{mix}} - 1} = \sum \frac{n_i}{\gamma_i - 1}$ for a gas mixture?
**Hint:** Substitute $C_V = \frac{R}{\gamma - 1}$ into the mole-weighted average formula for $(C_V)_{\text{mix}}$.
**Solution:**
**Answer:** 
1. Substitute $(C_V)_{\text{mix}} = \frac{R}{\gamma_{\text{mix}} - 1}$ and $C_{Vi} = \frac{R}{\gamma_i - 1}$ into $(C_V)_{\text{mix}} = \frac{\sum n_i C_{Vi}}{\sum n_i}$.
2. Cancel out the common factor $R$ from both sides and cross-multiply to get $\frac{\sum n_i}{\gamma_{\text{mix}} - 1} = \sum \frac{n_i}{\gamma_i - 1}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equimolar-mixture, monoatomic, diatomic]
- **Source:** lesson notes quick check example on equimolar mixture

**Front:** If equal moles ($n_1 = n_2 = n$) of a monoatomic gas and a diatomic gas are mixed at ordinary temperature, what is $(C_V)_{\text{mix}}$?
**Hint:** Substitute $C_{V1} = \frac{3R}{2}$ and $C_{V2} = \frac{5R}{2}$ into the mixture formula.
**Solution:**
**Answer:** 
1. $(C_V)_{\text{mix}} = \frac{n\left(\frac{3R}{2}\right) + n\left(\frac{5R}{2}\right)}{n + n}$.
2. $(C_V)_{\text{mix}} = \frac{4R}{2} = 2R$.

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, mass-vs-moles, jee-traps]
- **Source:** lesson notes common mistake on mass weighting

**Front:** Why is it a fatal error to calculate $(C_V)_{\text{mix}}$ by weighting with mass fractions ($m_1, m_2$) instead of mole fractions ($n_1, n_2$)?
**Hint:** Check the units and definitions of molar heat capacities.
**Solution:**
**Answer:** $C_V$ and $C_P$ are *molar* heat capacities (energy per mole per Kelvin). Since different gases have different molar masses, mass fractions do not correctly weight the number of degrees of freedom per mole; only mole fractions apply.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, gamma-averaging, jee-traps]
- **Source:** lesson notes common mistake on direct $\gamma$ averaging

**Front:** Why is the naive formula $\gamma_{\text{mix}} = \frac{n_1 \gamma_1 + n_2 \gamma_2}{n_1 + n_2}$ mathematically incorrect?
**Hint:** Heat capacities combine harmonically via $\frac{1}{\gamma - 1}$, not linearly.
**Solution:**
**Answer:** Heat capacities add linearly by moles ($C_V \propto \frac{1}{\gamma - 1}$), not $\gamma$ itself. Averaging $\gamma$ directly violates the conservation of internal energy across mixing.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, mixture, monoatomic-diatomic]
- **Source:** worked example 2 in lesson notes

**Front:** Find $\gamma_{\text{mix}}$ for a mixture of $1\text{ mol}$ of monoatomic gas ($\gamma_1 = \frac{5}{3}$) and $2\text{ mol}$ of diatomic gas ($\gamma_2 = \frac{7}{5}$).
**Hint:** Compute $(C_V)_{\text{mix}} = \frac{1(1.5R) + 2(2.5R)}{3}$ and $(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R$.
**Solution:**
**Answer:** 
1. $(C_V)_{\text{mix}} = \frac{13R}{6}$, $(C_P)_{\text{mix}} = \frac{19R}{6}$.
2. $\gamma_{\text{mix}} = \frac{19R/6}{13R/6} = \frac{19}{13}$.

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [partial-dissociation, chemical-change, total-moles]
- **Source:** lesson notes on gas dissociation problems

**Front:** How does partial dissociation of a diatomic gas into monoatomic atoms (e.g., $\text{O}_2 \rightarrow 2\text{O}$) affect the total number of moles and the composition of a gas mixture?
**Hint:** Count how many moles of atoms are produced per mole of dissociated molecules.
**Solution:**
**Answer:** Each mole of diatomic gas that dissociates produces $2$ moles of monoatomic atoms, thereby increasing the total number of moles in the container and shifting the mixture composition toward monoatomic behavior.

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dissociation-formula, mole-balance, advanced]
- **Source:** worked example 3 in lesson notes

**Front:** What is the formula for the total number of moles in a vessel containing $n_0$ moles of a diatomic gas $\text{X}_2$ when a fraction $\alpha$ dissociates into $2\text{X}$ atoms?
**Hint:** Remaining moles plus newly formed monoatomic moles.
**Solution:**
**Answer:** Total moles $n_{\text{total}} = n_0(1 - \alpha) + 2n_0\alpha = n_0(1 + \alpha)$.

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [dissociation-cv, cv-mix, derivation]
- **Source:** worked example 3 steps 3-4

**Front:** How do you set up the mixture heat capacity $(C_V)_{\text{mix}}$ when $n_0$ moles of diatomic gas $\text{X}_2$ dissociates with degree $\alpha$?
**Hint:** Component 1 is monoatomic $\text{X}$ ($n_1 = 2n_0\alpha$, $C_{V1} = \frac{3R}{2}$); Component 2 is diatomic $\text{X}_2$ ($n_2 = n_0(1 - \alpha)$, $C_{V2} = \frac{5R}{2}$).
**Solution:**
**Answer:** 
1. Substitute mole counts and individual $C_V$ values into $(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_{\text{total}}}$.
2. $(C_V)_{\text{mix}} = \frac{2n_0\alpha\left(\frac{3R}{2}\right) + n_0(1 - \alpha)\left(\frac{5R}{2}\right)}{n_0(1 + \alpha)}$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [mayers-relation, mixture, cp-mix]
- **Source:** lesson notes on Mayer's relation for mixtures

**Front:** Does Mayer's relation $(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R$ hold true for a mixture of different ideal gases? Why?
**Hint:** Check whether individual Mayer's relations sum up linearly per mole.
**Solution:**
**Answer:** Yes, because $(C_P)_{\text{mix}} - (C_V)_{\text{mix}} = \frac{\sum n_i C_{Pi}}{\sum n_i} - \frac{\sum n_i C_{Vi}}{\sum n_i} = \frac{\sum n_i (C_{Pi} - C_{Vi})}{\sum n_i} = \frac{\sum n_i R}{\sum n_i} = R$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polyatomic-mixture, heat-capacity, formula]
- **Source:** lesson quiz question mix-5 components

**Front:** What is the general formula for the sum $\sum n_i C_{Vi}$ in a mixture containing monoatomic, diatomic, and non-linear polyatomic gases?
**Hint:** Multiply each species' mole count by its respective heat capacity $\frac{f_i R}{2}$.
**Solution:**
**Answer:** $\sum n_i C_{Vi} = n_1\left(\frac{3R}{2}\right) + n_2\left(\frac{5R}{2}\right) + n_3(3R)$ (for ordinary temperatures).

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [cp-mix, formula, calculation]
- **Source:** lesson quiz question mix-5 solution

**Front:** Write the general expression for $(C_P)_{\text{mix}}$ in terms of $\sum n_i C_{Vi}$ and total moles $n_{\text{total}}$ for any multi-gas mixture.
**Hint:** Apply Mayer's relation to the mixture.
**Solution:**
**Answer:** $(C_P)_{\text{mix}} = \frac{\sum n_i C_{Vi}}{n_{\text{total}}} + R$.

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dissociation-gamma, formula, advanced]
- **Source:** lesson quiz question mix-6 adapted

**Front:** Write the general formula for $\gamma_{\text{mix}}$ of a partially dissociated diatomic gas $\text{X}_2$ with dissociation fraction $\alpha$.
**Hint:** Take the ratio of $(C_P)_{\text{mix}}$ to $(C_V)_{\text{mix}}$ using $n_1 = 2\alpha$, $n_2 = 1 - \alpha$, and $n_{\text{total}} = 1 + \alpha$.
**Solution:**
**Answer:** $\gamma_{\text{mix}} = \frac{3a + 5}{3a + 3}$ (or equivalent fractional ratio in terms of $\alpha$).

## Card 16
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gamma-mix, dissociation-problem, formula-expression]
- **Source:** lesson quiz question mix-6 solution

**Front:** Express $(C_V)_{\text{mix}}$ as a function of dissociation fraction $\alpha$ when $1\text{ mol}$ of diatomic gas dissociates into monoatomic atoms.
**Hint:** Substitute $n_1 = 2\alpha$, $n_2 = 1 - \alpha$, and $n_{\text{total}} = 1 + \alpha$ into $(C_V)_{\text{mix}}$.
**Solution:**
**Answer:** $(C_V)_{\text{mix}} = \frac{2\alpha\left(\frac{3R}{2}\right) + (1 - \alpha)\left(\frac{5R}{2}\right)}{1 + \alpha} = \frac{(5 + \alpha)R}{2(1 + \alpha)}$.

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gamma-mix, final-answer, dissociation]
- **Source:** lesson quiz question mix-6 final answer

**Front:** Using $(C_V)_{\text{mix}} = \frac{(5 + \alpha)R}{2(1 + \alpha)}$ and $(C_P)_{\text{mix}} = $(C_V)_{\text{mix}} + R$, what is the compact formula for $\gamma_{\text{mix}}$ in terms of $\alpha$?
**Hint:** Simplify $\frac{(C_V)_{\text{mix}} + R}{(C_V)_{\text{mix}}}$.
**Solution:**
**Answer:** $\gamma_{\text{mix}} = \frac{7 + 3\alpha}{5 + \alpha}$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reverse-problem, unknown-moles, algebra]
- **Source:** lesson quiz question mix-4 setup

**Front:** How do you set up an equation to find an unknown mole count $n_2$ when $1\text{ mol}$ of monoatomic gas ($\gamma_1 = \frac{5}{3}$) is mixed with $n_2$ moles of diatomic gas ($\gamma_2 = \frac{7}{5}$) to yield $\gamma_{\text{mix}} = 1.5$?
**Hint:** Use the inverse $(\gamma - 1)$ mixture formula: $\frac{1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$.
**Solution:**
**Answer:** 
1. $\gamma_{\text{mix}} - 1 = 1.5 - 1 = 0.5 = \frac{1}{2}$.
2. $\gamma_1 - 1 = \frac{5}{3} - 1 = \frac{2}{3}$, so $\frac{1}{\gamma_1 - 1} = \frac{3}{2}$.
3. $\gamma_2 - 1 = \frac{7}{5} - 1 = \frac{2}{5}$, so $\frac{1}{\gamma_2 - 1} = \frac{5}{2}$.
4. Equation becomes $\frac{1 + n_2}{1/2} = \frac{3}{2} + \frac{5}{2}n_2$.

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [algebra-solution, unknown-moles]
- **Source:** lesson quiz question mix-4 solution

**Front:** State the general algebraic formula for finding $n_2$ when $n_1$ moles of gas 1 are mixed with $n_2$ moles of gas 2 given their respective adiabatic indices and $\gamma_{\text{mix}}$.
**Hint:** Rearrange $\frac{n_1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$ to isolate $n_2$.
**Solution:**
**Answer:** $n_2 = n_1 \frac{\frac{1}{\gamma_{\text{mix}} - 1} - \frac{1}{\gamma_1 - 1}}{\frac{1}{\gamma_2 - 1} - \frac{1}{\gamma_{\text{mix}} - 1}}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, mixture-gamma, calculation]
- **Source:** lesson quiz question mix-3 adapted

**Front:** A gas mixture consists of $2\text{ mol}$ of a monoatomic gas ($\gamma_1 = \frac{5}{3}$) and $3\text{ mol}$ of a diatomic gas ($\gamma_2 = \frac{7}{5}$) at ordinary temperature. What is $\gamma_{\text{mix}}$?
**Hint:** Compute $(C_V)_{\text{mix}} = \frac{2(1.5R) + 3(2.5R)}{5}$ and find $\gamma_{\text{mix}} = \frac{(C_V)_{\text{mix}} + R}{(C_V)_{\text{mix}}}$.
**Solution:**
**Answer:** 
1. $(C_V)_{\text{mix}} = \frac{3R + 7.5R}{5} = \frac{10.5R}{5} = 2.1R$.
2. $(C_P)_{\text{mix}} = 2.1R + R = 3.1R$.
3. $\gamma_{\text{mix}} = \frac{3.1R}{2.1R} = \frac{31}{21}$.
