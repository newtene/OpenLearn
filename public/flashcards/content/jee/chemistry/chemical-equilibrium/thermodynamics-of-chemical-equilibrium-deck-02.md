---
deckId: "jee-chemistry-chemical-equilibrium-thermodynamics-of-chemical-equilibrium-deck-02"
lessonId: "jee-chemistry-chemical-equilibrium-thermodynamics-of-chemical-equilibrium"
title: "Thermodynamics of Chemical Equilibrium Deck 2"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Covers Van't Hoff equation, temperature dependence of equilibrium constants, and Le Chatelier's principle from a thermodynamic perspective."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vant-hoff, temperature-dependence, equilibrium-constant]
- **Source:** lesson-section-4

**Front:**
What physical parameter does the Van't Hoff equation describe regarding chemical equilibrium, which is untouched by concentration or pressure changes?

**Hint:**
Think about what happens to $K_{\text{eq}}$ when the reaction vessel is heated or cooled.

**Solution:**
**Answer:**
1. **Temperature Dependence:** The Van't Hoff equation describes how the numerical value of the equilibrium constant ($K_{\text{eq}}$) changes as a function of absolute temperature ($T$).
2. **Contrast:** Unlike pressure or concentration shifts that alter $Q$, temperature changes directly alter $K_{\text{eq}}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vant-hoff, linear-form, equation]
- **Source:** lesson-section-4

**Front:**
Write the linear form of the Van't Hoff equation relating $\ln K_{\text{eq}}$ to $1/T$, enthalpy change ($\Delta H^\circ$), entropy change ($\Delta S^\circ$), and gas constant ($R$).

**Hint:**
Derived by dividing $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$ by $-RT$.

**Solution:**
**Answer:**
1. **Linear Formula:** $\ln K_{\text{eq}} = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}$.
2. **Structure:** Matches the straight-line equation $y = mx + c$, where $y = \ln K_{\text{eq}}$ and $x = 1/T$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vant-hoff-plot, slope, enthalpy]
- **Source:** lesson-section-4

**Front:**
In a linear Van't Hoff plot of $\ln K_{\text{eq}}$ versus $1/T$, what thermodynamic property does the slope of the line represent?

**Hint:**
Identify the coefficient of $1/T$ in the linear Van't Hoff equation.

**Solution:**
**Answer:**
1. **Slope Expression:** Slope $m = \frac{-\Delta H^\circ}{R}$.
2. **Enthalpy Extraction:** By multiplying the measured slope by $-R$, one obtains the standard enthalpy of reaction ($\Delta H^\circ$).

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vant-hoff-plot, intercept, entropy]
- **Source:** lesson-section-4

**Front:**
In a linear Van't Hoff plot of $\ln K_{\text{eq}}$ versus $1/T$, what does the y-intercept represent?

**Hint:**
Identify the constant term $c$ in the linear equation $\ln K_{\text{eq}} = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}$.

**Solution:**
**Answer:**
1. **y-Intercept Expression:** Intercept $c = \frac{\Delta S^\circ}{R}$.
2. **Entropy Extraction:** Multiplying the y-intercept by the gas constant $R$ yields the standard entropy of reaction ($\Delta S^\circ$).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vant-hoff, two-temperature, equation]
- **Source:** lesson-section-4

## Asset: assets/vant-hoff-endothermic.webp

**Front:**
State the two-temperature integrated Van't Hoff equation relating equilibrium constants $K_1$ at $T_1$ and $K_2$ at $T_2$ to standard reaction enthalpy $\Delta H^\circ$.

**Hint:**
Combines $\ln(K_2/K_1)$ with temperatures $T_1$ and $T_2$.

**Solution:**
**Answer:**
1. **Integrated Equation ($\ln$ form):** $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
2. **Alternative Fraction Form:** $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vant-hoff, log-base-10, equation]
- **Source:** lesson-section-4

**Front:**
Write the base-10 logarithmic ($\log_{10}$) version of the two-temperature integrated Van't Hoff equation.

**Hint:**
Include the conversion factor $2.303$ in the denominator alongside $R$.

**Solution:**
**Answer:**
1. **Base-10 Equation:** $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
2. **Usage:** Used when solving numerical problems with common logarithms ($\log_{10}$).

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [endothermic, temperature-shift, le-chatelier]
- **Source:** lesson-section-5

**Front:**
For an endothermic reaction ($\Delta H^\circ > 0$), how does an increase in temperature affect the numerical value of $K_{\text{eq}}$ and the direction of equilibrium shift?

**Hint:**
Check the sign of the right-hand side in the Van't Hoff equation when $T_2 > T_1$.

**Solution:**
**Answer:**
1. **Effect on $K_{\text{eq}}$:** $K_{\text{eq}}$ **increases** as temperature increases ($K_2 > K_1$).
2. **Shift Direction:** The equilibrium shifts in the **forward** direction.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exothermic, temperature-shift, le-chatelier]
- **Source:** lesson-section-5

## Asset: assets/vant-hoff-exothermic.webp

**Front:**
For an exothermic reaction ($\Delta H^\circ < 0$), how does an increase in temperature affect the numerical value of $K_{\text{eq}}$ and the direction of equilibrium shift?

**Hint:**
Since $\Delta H^\circ < 0$, the slope $-\Delta H^\circ / R$ is positive.

**Solution:**
**Answer:**
1. **Effect on $K_{\text{eq}}$:** $K_{\text{eq}}$ **decreases** as temperature increases ($K_2 < K_1$).
2. **Shift Direction:** The equilibrium shifts in the **backward** direction.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [thermoneutral, temperature-independence, equilibrium]
- **Source:** lesson-section-5

**Front:**
If a chemical reaction has a standard enthalpy change of zero ($\Delta H^\circ = 0$), how does its equilibrium constant $K_{\text{eq}}$ respond to temperature changes?

**Hint:**
Examine the Van't Hoff equation when $\Delta H^\circ = 0$.

**Solution:**
**Answer:**
1. **Independence:** $K_{\text{eq}}$ is **completely independent of temperature** ($K_1 = K_2$).
2. **Reasoning:** Since $\Delta H^\circ = 0$, $\ln(K_2/K_1) = 0$, meaning temperature fluctuations cause no shift in equilibrium constant.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [worked-examples, enthalpy, vant-hoff]
- **Source:** lesson-worked-examples-3

**Front:**
What formula is used to calculate $\Delta H^\circ$ when given two equilibrium constants $K_1, K_2$ at temperatures $T_1, T_2$ using base-10 logarithms?

**Hint:**
Use the integrated Van't Hoff equation with $\log_{10}$.

**Solution:**
**Answer:**
1. **Formula:** $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
2. **Application:** Rearranging yields $\Delta H^\circ = \frac{2.303 R \log_{10}(K_2/K_1)}{(1/T_1 - 1/T_2)}$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vant-hoff-plot, slope-sign, endothermic]
- **Source:** lesson-section-5

**Front:**
What is the slope of a Van't Hoff plot ($\ln K_{\text{eq}}$ vs. $1/T$) for an **endothermic** reaction ($\Delta H^\circ > 0$), and what does the plot look like?

**Hint:**
Since $\Delta H^\circ > 0$, what is the sign of $-\Delta H^\circ / R$?

**Solution:**
**Answer:**
1. **Slope Sign:** **Negative** ($-\Delta H^\circ / R < 0$).
2. **Plot Appearance:** The line slopes downwards from left to right (as $1/T$ decreases, $\ln K_{\text{eq}}$ increases, meaning higher $T$ gives higher $K$).

---

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vant-hoff-plot, slope-sign, exothermic]
- **Source:** lesson-section-5

**Front:**
What is the slope of a Van't Hoff plot ($\ln K_{\text{eq}}$ vs. $1/T$) for an **exothermic** reaction ($\Delta H^\circ < 0$), and what does the plot look like?

**Hint:**
Since $\Delta H^\circ < 0$, what is the sign of $-\Delta H^\circ / R$?

**Solution:**
**Answer:**
1. **Slope Sign:** **Positive** ($-\Delta H^\circ / R > 0$).
2. **Plot Appearance:** The line slopes upwards from left to right (as $1/T$ decreases, $\ln K_{\text{eq}}$ decreases, meaning higher $T$ gives lower $K$).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [vant-hoff, temperature-order, sign-trap]
- **Source:** lesson-common-mistakes

**Front:**
Identify the common sign and order trap in the two-temperature Van't Hoff equation $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$. What happens if you accidentally write $(1/T_2 - 1/T_1)$?

**Hint:**
Check consistency between indices $2$ and $1$.

**Solution:**
**Answer:**
1. **The Trap:** Swapping the temperature order to $(1/T_2 - 1/T_1)$ inverts the sign of the right-hand side.
2. **Correct Order:** $K_2$ is in the numerator of $\ln(K_2/K_1)$, so its corresponding temperature $T_2$ must appear in the **subtracted** position ($\frac{1}{T_1} - \frac{1}{T_2}$).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reverse-reaction, enthalpy-sign, vant-hoff]
- **Source:** lesson-worked-examples-2

**Front:**
For a gas-phase reaction $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$ with $\Delta H = -43.5\text{ kcal}$, how does the equilibrium constant $K$ of the **reverse** reaction ($\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g)$) respond when temperature decreases?

**Hint:**
First reverse the sign of $\Delta H$ for the target reaction.

**Solution:**
**Answer:**
1. **Target Enthalpy:** Reversing the equation gives $\Delta H = +43.5\text{ kcal}$ (endothermic).
2. **Temperature Response:** For an endothermic reaction, decreasing temperature decreases $K_{\text{eq}}$, so $K$ decreases as $T$ decreases.

---

## Card 15
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [vant-hoff, self-test, mcq-anchor]
- **Source:** lesson-quiz-3

**Front:**
(Self-Test Anchor) For a reversible reaction with $\Delta H^\circ = 0$, what is the relationship between equilibrium constants $K_1$ and $K_2$ at temperatures $T_1$ and $T_2$?

**Hint:**
Evaluate the Van't Hoff equation when $\Delta H^\circ = 0$.

**Solution:**
**Answer:**
1. **Relationship:** $K_1 = K_2$ at any temperature.
2. **Reasoning:** Zero enthalpy change means temperature changes cause no variation in $K_{\text{eq}}$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [assumption, vant-hoff, constant-enthalpy]
- **Source:** lesson-section-4

**Front:**
What key thermodynamic assumption is made regarding $\Delta H^\circ$ and $\Delta S^\circ$ when integrating the Van't Hoff equation between two temperatures $T_1$ and $T_2$?

**Hint:**
Are $\Delta H^\circ$ and $\Delta S^\circ$ strictly independent of temperature over wide ranges?

**Solution:**
**Answer:**
1. **Assumption:** $\Delta H^\circ$ and $\Delta S^\circ$ are assumed to remain **constant** over the temperature range from $T_1$ to $T_2$.
2. **Validity:** This approximation holds well over narrow temperature intervals.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [high-temperature, industrial, ammonia-synthesis]
- **Source:** lesson-section-5

**Front:**
Ammonia synthesis ($\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$) is exothermic ($\Delta H^\circ < 0$). Why is a compromise temperature used in industry rather than excessively low temperatures, even though low temperatures maximize $K_{\text{eq}}$?

**Hint:**
Consider reaction rate versus equilibrium yield.

**Solution:**
**Answer:**
1. **Yield vs. Rate:** While low temperature maximizes $K_{\text{eq}}$ (equilibrium yield), it drastically reduces the **reaction rate** (activation kinetics).
2. **Compromise:** An intermediate temperature is chosen to ensure a reasonable production rate alongside acceptable equilibrium conversion.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [concentration-shift, temperature-shift, equilibrium]
- **Source:** lesson-section-4

**Front:**
Compare how adding a reactant shifts equilibrium versus how raising the temperature shifts equilibrium in terms of whether $Q$ or $K_{\text{eq}}$ is altered.

**Hint:**
Which one shifts position via $Q \neq K$, and which one changes the numerical value of $K$?

**Solution:**
**Answer:**
1. **Concentration Change:** Alters $Q$ (leaves $K_{\text{eq}}$ constant), forcing the system to shift until $Q$ returns to $K_{\text{eq}}$.
2. **Temperature Change:** Alters the numerical value of $K_{\text{eq}}$ itself, establishing a new equilibrium constant at the new temperature.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, integrated-vant-hoff, subtraction]
- **Source:** lesson-section-4

**Front:**
Show the key subtraction step in deriving the integrated Van't Hoff equation from the linear form evaluated at $T_1$ and $T_2$.

**Hint:**
Write $\ln K_2$ and $\ln K_1$ equations and subtract the second from the first.

**Solution:**
**Answer:**
1. **Equations at $T_1$ and $T_2$:** $\ln K_2 = \frac{-\Delta H^\circ}{R T_2} + \frac{\Delta S^\circ}{R}$ and $\ln K_1 = \frac{-\Delta H^\circ}{R T_1} + \frac{\Delta S^\circ}{R}$.
2. **Subtraction:** $\ln K_2 - \ln K_1 = \frac{-\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, anchor, vant-hoff-plot]
- **Source:** lesson-quiz-6

**Front:**
(Self-Test Anchor) In a linear Van't Hoff plot of $\ln K_{\text{eq}}$ versus $1/T$, what are the correct slope and y-intercept?

**Hint:**
Match terms with $y = mx + c$.

**Solution:**
**Answer:**
1. **Slope:** $-\Delta H^\circ / R$.
2. **y-Intercept:** $\Delta S^\circ / R$.
