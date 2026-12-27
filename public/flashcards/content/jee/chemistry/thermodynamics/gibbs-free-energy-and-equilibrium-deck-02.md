---
deckId: "jee-chemistry-thermodynamics-gibbs-free-energy-and-equilibrium-deck-02"
lessonId: "jee-chemistry-thermodynamics-gibbs-free-energy-and-equilibrium"
title: "Chemical Equilibrium and van 't Hoff Analysis"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Master non-PV work, reaction Gibbs energy, equilibrium constants, and temperature dependence via the van 't Hoff equation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [gibbs-energy, non-pv-work, useful-work]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Why is Gibbs free energy historically referred to as "free" energy, and what does the decrease in $G$ at constant temperature and pressure represent?

**Hint:**
Consider work done beyond expansion ($PV$-work), such as electrical work in batteries.

**Solution:**
**Answer:**
1. The word "free" signifies the energy available (free) from a system to perform useful, non-$PV$ work (like electrical or biological work).
2. For a reversible process at constant $T$ and $P$, the decrease in Gibbs energy equals the maximum non-$PV$ work obtainable: $-(dG)_{T,P} = w_{\text{non-}PV}$.

---

## Card 2
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, non-pv-work, fundamental-equation]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Starting from $dG = dH - TdS - SdT$ and the First Law with non-$PV$ work ($dU = dq - PdV - w_{\text{non-}PV}$), derive $(dG)_{T,P} = -w_{\text{non-}PV}$ for a reversible process.

**Hint:**
Substitute $dH = dU + PdV + VdP$, plug in $dU$, and apply reversible constant $T, P$ conditions ($dq = TdS$).

**Solution:**
**Answer:**
1. Substitute $dU = dq - PdV - w_{\text{non-}PV}$ into $dH = dU + PdV + VdP$ to get $dH = dq - w_{\text{non-}PV} + VdP$.
2. Substitute into $dG$: $dG = dq - w_{\text{non-}PV} + VdP - TdS - SdT$.
3. For reversible constant $T$ and $P$ ($dq = TdS$, $dT=0, dP=0$), $TdS$ cancels $dq$, and $(dG)_{T,P} = -w_{\text{non-}PV}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reaction-gibbs, reaction-quotient, standard-state]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Write the fundamental reaction Gibbs energy equation ($\Delta_r G$) linking standard reaction Gibbs energy ($\Delta_r G^\circ$) to the reaction quotient ($Q$).

**Hint:**
Include the gas constant $R$, temperature $T$, and $\ln Q$.

**Solution:**
**Answer:**
1. The equation is:
   $\Delta_r G = \Delta_r G^\circ + RT \ln Q$.
2. Here, $\Delta_r G^\circ$ is the standard reaction Gibbs energy and $Q$ is the reaction quotient based on partial pressures or concentrations.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [chemical-equilibrium, reaction-gibbs, equilibrium-constant]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is the thermodynamic condition for a chemical reaction system at constant temperature and pressure to reach chemical equilibrium in terms of $\Delta_r G$ and $Q$?

**Hint:**
Think about when the driving force drops to zero and $Q$ equals $K_P$.

**Solution:**
**Answer:**
1. At chemical equilibrium, the net driving force is zero, so the instantaneous reaction Gibbs energy is **$\Delta_r G = 0$**.
2. The reaction quotient equals the equilibrium constant ($Q = K_P$).
3. The total Gibbs energy of the system reaches a minimum.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilibrium-constant, standard-gibbs, delta-g-zero]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Derive the relation between standard reaction Gibbs energy ($\Delta_r G^\circ$) and the equilibrium constant ($K_{\text{eq}}$) starting from $\Delta_r G = \Delta_r G^\circ + RT \ln Q$.

**Hint:**
Set $\Delta_r G = 0$ and $Q = K_{\text{eq}}$ at equilibrium.

**Solution:**
**Answer:**
1. At equilibrium, $\Delta_r G = 0$ and $Q = K_{\text{eq}}$.
2. Substitute into $\Delta_r G = \Delta_r G^\circ + RT \ln Q$:
   $0 = \Delta_r G^\circ + RT \ln K_{\text{eq}}$.
3. Rearranging yields:
   $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [delta-r-g, standard-vs-instantaneous, equilibrium]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is the fundamental conceptual difference between $\Delta_r G$ (reaction Gibbs energy) and $\Delta_r G^\circ$ (standard reaction Gibbs energy)?

**Hint:**
Consider whether conditions are arbitrary/instantaneous or strictly standard state ($1\text{ bar}$ / $1\text{ atm}$).

**Solution:**
**Answer:**
1. **$\Delta_r G$:** The instantaneous Gibbs energy change at *any* arbitrary or current reaction composition ($Q$). It dictates the direction of spontaneity.
2. **$\Delta_r G^\circ$:** The standard Gibbs energy change when all reactants and products are in their standard states ($1\text{ bar}$ or $1\text{ atm}$). It is a constant at a given temperature linked directly to $K_{\text{eq}}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vant-hoff, linear-equation, temperature-dependence]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Write the linear form of the van 't Hoff equation, and state what the slope and intercept represent on a plot of $\ln K_{\text{eq}}$ versus $1/T$.

**Hint:**
Combine $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$ with $\Delta_r G^\circ = \Delta_r H^\circ - T\Delta_r S^\circ$ and divide by $-RT$.

**Solution:**
**Answer:**
1. Linear van 't Hoff equation:
   $\ln K_{\text{eq}} = -\frac{\Delta_r H^\circ}{RT} + \frac{\Delta_r S^\circ}{R}$.
2. On a plot of $\ln K_{\text{eq}}$ (y-axis) vs $\frac{1}{T}$ (x-axis):
   - **Slope:** $-\frac{\Delta_r H^\circ}{R}$
   - **Intercept:** $\frac{\Delta_r S^\circ}{R}$

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [vant-hoff, two-temperature, equilibrium-constant]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Write the two-temperature van 't Hoff equation relating equilibrium constants $K_1$ and $K_2$ at temperatures $T_1$ and $T_2$.

**Hint:**
Subtract the linear van 't Hoff equation at $T_1$ from that at $T_2$ to eliminate $\Delta_r S^\circ$.

**Solution:**
**Answer:**
1. The two-temperature van 't Hoff equation is:
   $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
2. This allows calculation of $K_2$ at $T_2$ knowing $K_1$ at $T_1$ and standard enthalpy change $\Delta_r H^\circ$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exothermic, vant-hoff, temperature-effect]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
For an exothermic chemical reaction ($\Delta_r H^\circ < 0$), how does the equilibrium constant $K_{\text{eq}}$ respond when the temperature is increased? Explain using the van 't Hoff equation.

**Hint:**
Examine the sign of the slope $-\Delta_r H^\circ / R$ when $\Delta_r H^\circ$ is negative.

**Solution:**
**Answer:**
1. For an exothermic reaction, $\Delta_r H^\circ < 0$, making the slope $-\frac{\Delta_r H^\circ}{R}$ **positive**.
2. As temperature $T$ increases, $\frac{1}{T}$ decreases.
3. Because the slope is positive, $\ln K_{\text{eq}}$ (and thus $K_{\text{eq}}$) **decreases** as $T$ increases.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [endothermic, vant-hoff, temperature-effect]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
For an endothermic chemical reaction ($\Delta_r H^\circ > 0$), what happens to $K_{\text{eq}}$ when the temperature is raised? Explain using the van 't Hoff slope.

**Hint:**
Check the sign of $-\Delta_r H^\circ / R$ when $\Delta_r H^\circ$ is positive.

**Solution:**
**Answer:**
1. For an endothermic reaction, $\Delta_r H^\circ > 0$, making the van 't Hoff slope $-\frac{\Delta_r H^\circ}{R}$ **negative**.
2. When temperature $T$ increases, $\frac{1}{T}$ decreases.
3. Multiplying a negative slope by a decreasing $\frac{1}{T}$ means $\ln K_{\text{eq}}$ increases, so **$K_{\text{eq}}$ increases** at higher temperatures.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, equilibrium-trap, delta-g-zero]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is the major misconception regarding $\Delta_r G^\circ = 0$ versus $\Delta_r G = 0$ at chemical equilibrium?

**Hint:**
Does $\Delta_r G^\circ$ equal zero at equilibrium for all reactions, or only when $K_{\text{eq}} = 1$?

**Solution:**
**Answer:**
1. **Trap:** Assuming $\Delta_r G^\circ = 0$ at equilibrium.
2. **Correction:** At equilibrium, **$\Delta_r G = 0$** always. However, $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$ is zero **only** when $K_{\text{eq}} = 1$. For any reaction where $K_{\text{eq}} \neq 1$, $\Delta_r G^\circ \neq 0$ even at equilibrium.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, vant-hoff, sign-flip]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
What is a common sign or index error when applying the two-temperature van 't Hoff equation $\ln(K_2/K_1) = \frac{\Delta_r H^\circ}{R}(\frac{1}{T_1} - \frac{1}{T_2})$, and how do you avoid it?

**Hint:**
Check the order inside the temperature parentheses: $1/T_1 - 1/T_2$ vs $1/T_2 - 1/T_1$.

**Solution:**
**Answer:**
1. **Trap:** Writing $\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$ inside the parentheses.
2. **Correction:** The correct order matched with $K_2/K_1$ is **$\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$**. Alternatively, verify physically: raising $T$ for an endothermic reaction ($\Delta H^\circ > 0$) must increase $K$ ($K_2 > K_1$).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilibrium-constant, spontaneity, delta-g-zero]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
If a reaction has a negative standard Gibbs energy change ($\Delta_r G^\circ < 0$ at $300\text{ K}$), what can you deduce about its equilibrium constant $K_{\text{eq}}$?

**Hint:**
Use $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$ and solve for the sign of $\ln K_{\text{eq}}$.

**Solution:**
**Answer:**
1. From $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$, we get $\ln K_{\text{eq}} = -\frac{\Delta_r G^\circ}{RT}$.
2. Since $\Delta_r G^\circ < 0$ and $RT > 0$, $\ln K_{\text{eq}} > 0$.
3. Therefore, **$K_{\text{eq}} > 1$**, meaning products are favored at equilibrium under standard conditions.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilibrium-constant, unfavorable, delta-g-zero]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
If $\Delta_r G^\circ > 0$ for a reaction at room temperature, what does this indicate about the equilibrium position and $K_{\text{eq}}$?

**Hint:**
Evaluate $\ln K_{\text{eq}} = -\Delta_r G^\circ / RT$ when $\Delta_r G^\circ$ is positive.

**Solution:**
**Answer:**
1. Using $\ln K_{\text{eq}} = -\frac{\Delta_r G^\circ}{RT}$, a positive $\Delta_r G^\circ$ yields $\ln K_{\text{eq}} < 0$.
2. Therefore, **$K_{\text{eq}} < 1$**, indicating that reactants are heavily favored and the reaction is non-spontaneous under standard conditions.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [gibbs-energy, equilibrium-shift, reaction-quotient]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Using $\Delta_r G = \Delta_r G^\circ + RT \ln Q$, explain what happens to a system when $Q < K_{\text{eq}}$ versus when $Q > K_{\text{eq}}$.

**Hint:**
Compare the magnitude of $Q$ to $K_{\text{eq}}$ ($-\Delta_r G^\circ = RT \ln K_{\text{eq}}$) and find the sign of $\Delta_r G$.

**Solution:**
**Answer:**
1. **When $Q < K_{\text{eq}}$:** $\ln(Q/K_{\text{eq}}) < 0$, making $\Delta_r G < 0$, so the reaction proceeds spontaneously in the **forward** direction.
2. **When $Q > K_{\text{eq}}$:** $\ln(Q/K_{\text{eq}}) > 0$, making $\Delta_r G > 0$, so the reaction proceeds spontaneously in the **reverse** direction.

---

## Card 16
- **Asset:** content/jee/chemistry/chemical-equilibrium/assets/vant-hoff-plot.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vant-hoff-plot, slope, enthalpy]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
On a van 't Hoff plot of $\ln K_{\text{eq}}$ versus $1/T$, how does an endothermic reaction ($\Delta_r H^\circ > 0$) differ in visual slope from an exothermic reaction ($\Delta_r H^\circ < 0$)?

**Hint:**
Recall that slope equals $-\Delta_r H^\circ / R$.

**Solution:**
**Answer:**
1. **Endothermic ($\Delta_r H^\circ > 0$):** The slope $= -\frac{\Delta_r H^\circ}{R}$ is **negative**, so the line slopes downward from left to right.
2. **Exothermic ($\Delta_r H^\circ < 0$):** The slope is **positive**, so the line slopes upward from left to right.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, reaction-gibbs, ideal-gas-chemical]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
Outline the key steps in deriving $\Delta_r G = \Delta_r G^\circ + RT \ln Q$ for a gas-phase reaction $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$.

**Hint:**
Write molar Gibbs energy for each gas $i$ as $G_i = G_i^\circ + RT \ln(P_i / P_0)$, then compute $\Delta_r G = \sum \nu_i G_i$.

**Solution:**
**Answer:**
1. Express molar Gibbs energy of each ideal gas component as $G_i = G_i^\circ + RT \ln(P_i / P_0)$.
2. Write reaction Gibbs energy as $\Delta_r G = cG_C + dG_D - aG_A - bG_B$.
3. Group standard terms into $\Delta_r G^\circ$ and logarithmic terms into $RT \ln Q$, yielding $\Delta_r G = \Delta_r G^\circ + RT \ln Q$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilibrium-constant, pressure-units, standard-pressure]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
How is the equilibrium constant $K_P$ expressed dimensionlessly in terms of partial pressures $P_i$ and standard pressure $P_0$?

**Hint:**
Consider the ratio $P_i / P_0$ inside the reaction quotient expression.

**Solution:**
**Answer:**
1. $K_P = \left(\frac{P_C^c P_D^d}{P_A^a P_B^b}\right)_{\text{eq}} \left(\frac{1}{P_0}\right)^{\Delta n_g}$, where $\Delta n_g = (c + d) - (a + b)$.
2. Dividing each partial pressure by standard pressure $P_0$ ($1\text{ bar}$ or $1\text{ atm}$) ensures $K_P$ is strictly dimensionless.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [vant-hoff-calculation, endothermic, equilibrium-constant]
- **Source:** gibbs-free-energy-and-equilibrium.md

**Front:**
For an endothermic reaction with $\Delta_r H^\circ = +50.0\text{ kJ mol}^{-1}$, if $K_1 = 1.0 \times 10^{-2}$ at $300\text{ K}$, why is $K_2$ at $400\text{ K}$ significantly larger ($1.50$)?

**Hint:**
Apply the exponential factor from the two-temperature van 't Hoff equation when $\Delta H^\circ > 0$ and $T$ increases.

**Solution:**
**Answer:**
1. Because $\Delta_r H^\circ > 0$, raising temperature from $300\text{ K}$ to $400\text{ K}$ favors product formation according to Le Chatelier's principle and van 't Hoff equation.
2. The positive exponent $\frac{50{,}000}{8.314}(\frac{1}{300} - \frac{1}{400}) \approx 5.012$ yields $e^{5.012} \approx 150.2$, multiplying $K_1$ by over $150$-fold.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, vant-hoff, equilibrium-slope]
- **Source:** gibbs-free-energy-and-equilibrium.quiz.json

**Front:**
[Quiz Anchor] A chemist plots $\ln K_{\text{eq}}$ versus $1/T$ for a reversible gas-phase reaction and observes a negative slope. What is the sign of $\Delta_r H^\circ$, and how does $K_{\text{eq}}$ behave as temperature is increased?

**Hint:**
Recall the linear van 't Hoff equation slope formula slope $= -\Delta_r H^\circ / R$.

**Solution:**
**Answer:**
1. The slope of a van 't Hoff plot is $-\frac{\Delta_r H^\circ}{R}$.
2. A negative slope indicates that $\Delta_r H^\circ > 0$ (endothermic reaction).
3. As temperature increases, $1/T$ decreases, causing $\ln K_{\text{eq}}$ and $K_{\text{eq}}$ to **increase**.

---
