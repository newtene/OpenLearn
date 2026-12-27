---
deckId: "jee-chemistry-chemical-kinetics-reaction-rates-and-stoichiometry-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-reaction-rates-and-stoichiometry"
title: "Introduction and Reaction Rates Deck 1"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Core concepts of chemical kinetics, classification of reactions by rate, average and instantaneous reaction rates, and fundamental rate definitions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, fundamentals, thermodynamics]
- **Source:** lesson notes introduction

**Front:**
What fundamental distinction separates thermodynamics from chemical kinetics regarding a chemical reaction?

**Hint:**
Think about energy states versus speeds of transformation.

**Solution:**
**Answer:**
1. Thermodynamics predicts *whether* a reaction is feasible (spontaneous) based on free energy change ($\Delta G$), but gives no information about how fast it occurs.
2. Chemical kinetics measures and explains the *rate* or speed at which reactants are converted into products.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, definition, rate-measurement]
- **Source:** lesson notes introduction

**Front:**
In chemical kinetics, what physical quantity is primarily tracked over time to measure reaction progress in liquid solutions?

**Hint:**
Think of the analogue of position change in physics road trips.

**Solution:**
**Answer:**
1. In liquid solutions, the **molar concentration** (molarity, $\text{mol L}^{-1}$) of reactants or products is tracked over time.
2. For gaseous reactions, partial pressure is often tracked instead of concentration.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, reaction-classification, ionic-reactions]
- **Source:** lesson notes classification table

**Front:**
Why are ionic reactions such as $\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$ classified as very fast or instantaneous reactions?

**Hint:**
Consider the nature of the chemical bonds and species involved when mixing reactants.

**Solution:**
**Answer:**
1. Ionic reactions involve already formed ions in aqueous solution.
2. They require virtually zero activation energy to break covalent bonds, occurring almost instantaneously within $10^{-14}\text{ s}$ to $10^{-16}\text{ s}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kinetics, rate-expression, concentration-change]
- **Source:** lesson notes rate of disappearance

**Front:**
Write the general mathematical expression for the rate of disappearance of a reactant $R$ and the rate of appearance of a product $P$ over a time interval $\Delta t$.

**Hint:**
Remember the sign convention used to keep reaction speeds positive.

**Solution:**
**Answer:**
1. Rate of disappearance of reactant $R$: $\text{ROD} = -\frac{\Delta [R]}{\Delta t}$.
2. Rate of appearance of product $P$: $\text{ROA} = +\frac{\Delta [P]}{\Delta t}$.
3. The minus sign ensures the rate is positive since reactant concentration decreases ($\Delta [R] < 0$).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, units, rate-units]
- **Source:** lesson notes rate definition

**Front:**
What are the standard SI-derived units for the rate of disappearance or appearance of a species in a solution-phase reaction?

**Hint:**
Combine the unit of concentration and the unit of time.

**Solution:**
**Answer:**
1. Concentration is measured in moles per liter ($\text{mol L}^{-1}$ or $\text{M}$).
2. Time is measured in seconds ($\text{s}$) or minutes ($\text{min}$).
3. Therefore, the standard unit is $\text{M s}^{-1}$ (or $\text{mol L}^{-1}\text{ s}^{-1}$).

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [kinetics, stoichiometry, rate-relation]
- **Source:** lesson notes step-by-step derivation

**Front:**
For a hypothetical reaction $2\text{A} \to 3\text{B}$, derive the relationship between the rate of disappearance of $\text{A}$ and the rate of appearance of $\text{B}$ using moles reacted $2x$ in time $t$.

**Hint:**
Set up an ICE-style table for concentrations at $t = 0$ and $t = t$, then compute each derivative rate.

**Solution:**
**Answer:**
1. At $t = t$, $[\text{A}] = a - 2x$ and $[\text{B}] = 3x$.
2. $\text{ROD}(\text{A}) = -\frac{\Delta [\text{A}]}{\Delta t} = \frac{2x}{t}$ and $\text{ROA}(\text{B}) = \frac{\Delta [\text{B}]}{\Delta t} = \frac{3x}{t}$.
3. Equating the common mole-advance parameter $x/t$: $\text{ROR} = \frac{1}{2}\text{ROD}(\text{A}) = \frac{1}{3}\text{ROA}(\text{B})$, so $-\frac{1}{2}\frac{d[\text{A}]}{dt} = \frac{1}{3}\frac{d[\text{B}]}{dt}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, stoichiometric-coefficients, calculation]
- **Source:** lesson notes worked example 1

**Front:**
For $2\text{A} \to 3\text{B} + 4\text{C}$, if $[\text{B}]$ increases by $6 \times 10^{-4}\text{ M}$ in $10\text{ s}$, calculate the rate of appearance of $\text{C}$.

**Hint:**
Find $\text{ROA}(\text{B})$ first, then use the stoichiometric relation $\frac{1}{3}\frac{d[\text{B}]}{dt} = \frac{1}{4}\frac{d[\text{C}]}{dt}$.

**Solution:**
**Answer:**
1. $\text{ROA}(\text{B}) = \frac{6 \times 10^{-4}\text{ M}}{10\text{ s}} = 6 \times 10^{-5}\text{ M s}^{-1}$.
2. Using stoichiometry: $\frac{1}{3}\text{ROA}(\text{B}) = \frac{1}{4}\text{ROA}(\text{C})$.
3. $\text{ROA}(\text{C}) = \frac{4}{3} \times (6 \times 10^{-5}) = 8 \times 10^{-5}\text{ M s}^{-1}$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kinetics, average-rate, instantaneous-rate]
- **Source:** lesson notes average vs instantaneous rates

**Front:**
What is the fundamental physical difference between the **average rate** ($r_{\text{avg}}$) and the **instantaneous rate** ($r_{\text{inst}}$) of a chemical reaction?

**Hint:**
Think of driving a car: tracking odometer distance over a 2-hour trip versus glancing at the speedometer right now.

**Solution:**
**Answer:**
1. **Average rate** is measured over a finite, measurable time interval $\Delta t = t_2 - t_1$, representing the overall average speed of reaction during that window.
2. **Instantaneous rate** is measured at one precise microscopic instant $t$ by taking the limit as $\Delta t \to 0$, equal to the derivative $-\frac{d[R]}{dt}$.

---

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kinetics, graphical-analysis, tangent-slope]
- **Source:** lesson notes instantaneous rate graph

**Front:**
On a plot of reactant concentration $[R]$ versus time $t$, how do you graphically determine the instantaneous rate at a specific time $t$?

**Hint:**
Consider geometric slopes on a curved concentration-time profile.

**Solution:**
**Answer:**
1. Draw a tangent line touching the concentration-time curve exactly at time $t$.
2. Measure the slope of this tangent line ($\frac{d[R]}{dt}$, which is negative).
3. The instantaneous rate is the negative of this slope: $r_{\text{inst}} = -\text{slope}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kinetics, misconceptions, sign-convention]
- **Source:** lesson notes common mistakes trap 3

**Front:**
A student calculates the rate of disappearance of reactant $\text{A}$ and writes: $\text{ROD}(\text{A}) = -5 \times 10^{-4}\text{ M s}^{-1}$ because $[\text{A}]$ decreases. Why is this incorrect in chemical kinetics?

**Hint:**
Recall the fundamental rule regarding the numerical sign of all kinetic rates.

**Solution:**
**Answer:**
1. All rates in chemical kinetics (ROD, ROA, and ROR) must be **strictly positive quantities** ($\geq 0$).
2. The minus sign in $-\frac{\Delta [\text{A}]}{\Delta t}$ is explicitly included in the definition to cancel out the negative sign of $\Delta [\text{A}]$, yielding a positive rate value.

---

## Card 11
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [kinetics, ror-vs-rod, stoichiometry]
- **Source:** lesson notes common mistakes trap 2

**Front:**
How does the **Rate of Reaction (ROR)** differ conceptually from the **Rate of Disappearance (ROD)** of a reactant when stoichiometric coefficients are different from $1$?

**Hint:**
Think about whether normalization by stoichiometric coefficients is applied.

**Solution:**
**Answer:**
1. **Rate of Disappearance (ROD)** ($-\frac{d[\text{A}]}{dt}$) measures the specific consumption speed of reactant $\text{A}$ alone and depends directly on its stoichiometric coefficient.
2. **Rate of Reaction (ROR)** ($\frac{1}{a}(-\frac{d[\text{A}]}{dt})$) is normalized by the stoichiometric coefficient $a$, providing a single unique rate value for the overall chemical equation regardless of which species is monitored.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kinetics, mass-vs-moles, stoichiometric-traps]
- **Source:** lesson notes common mistakes trap 1

**Front:**
Why is it a critical error to directly equate mass disappearance rates (e.g., $\text{g min}^{-1}$) using stoichiometric coefficients in a balanced chemical equation?

**Hint:**
Remember what physical quantity stoichiometric coefficients actually relate in a balanced reaction.

**Solution:**
**Answer:**
1. Stoichiometric coefficients relate **molar** rates (moles per unit time), not mass rates (grams per unit time).
2. Different species have different molar masses. To apply stoichiometry, mass rates must first be converted to molar rates (moles per unit time) using molar masses.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetics, gaseous-reactions, ideal-gas-law]
- **Source:** lesson notes gaseous reaction rates

**Front:**
For a gas-phase reaction studied at constant temperature $T$, how is the pressure-based rate ($\pm \frac{\Delta P}{\Delta t}$) converted into a concentration-based rate ($r_{\text{conc}}$)?

**Hint:**
Start from the ideal gas law equation $PV = nRT$ and relate pressure $P$ to molar concentration $C = \frac{n}{V}$.

**Solution:**
**Answer:**
1. From $PV = nRT$, partial pressure $P = \left(\frac{n}{V}\right)RT = CRT$, so $C = \frac{P}{RT}$.
2. Differentiating with respect to time at constant temperature: $r_{\text{conc}} = \frac{dC}{dt} = \frac{1}{RT}\left(\pm \frac{dP}{dt}\right)$.
3. Thus, divide the pressure rate by $RT$ to obtain $\text{M time}^{-1}$.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, initial-rate, definition]
- **Source:** lesson notes initial rate

**Front:**
What is the **initial rate** of a chemical reaction, and how is it defined graphically?

**Hint:**
Look at the very beginning of the time scale ($t = 0$).

**Solution:**
**Answer:**
1. The **initial rate** is the instantaneous rate of the reaction evaluated at the very start ($t = 0$).
2. Graphically, it is determined by finding the negative slope of the tangent drawn to the concentration-time curve at $t = 0$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, general-rate-equation, stoichiometry]
- **Source:** lesson notes general relation between species

**Front:**
Write the complete general ROR equation connecting all four species for a balanced chemical reaction $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$.

**Hint:**
Include stoichiometric divisors and correct sign conventions for reactants versus products.

**Solution:**
**Answer:**
1. Rate of reaction equation:
$$
\text{ROR} = -\frac{1}{a}\frac{\Delta [\text{A}]}{\Delta t} = -\frac{1}{b}\frac{\Delta [\text{B}]}{\Delta t} = +\frac{1}{c}\frac{\Delta [\text{C}]}{\Delta t} = +\frac{1}{d}\frac{\Delta [\text{D}]}{\Delta t}
$$

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kinetics, coefficient-determination, rate-ratios]
- **Source:** lesson notes worked example 2

**Front:**
For a reaction $a\text{A} + b\text{B} \to c\text{C}$, if $-\frac{d[\text{A}]}{dt} = 2\left(-\frac{d[\text{B}]}{dt}\right) = 1.5\left(\frac{d[\text{C}]}{dt}\right)$, derive the simplest whole-number stoichiometric ratio $a : b : c$.

**Hint:**
Set each term equal to $k$, substitute into $\frac{1}{a}\text{ROD}(\text{A}) = \frac{1}{b}\text{ROD}(\text{B}) = \frac{1}{c}\text{ROA}(\text{C})$, and clear fractions.

**Solution:**
**Answer:**
1. Let $-\frac{d[\text{A}]}{dt} = k$, so $-\frac{d[\text{B}]}{dt} = \frac{k}{2}$ and $\frac{d[\text{C}]}{dt} = \frac{2k}{3}$.
2. Substituting into stoichiometric denominators: $\frac{k}{a} = \frac{k}{2b} = \frac{2k}{3c} \implies \frac{1}{a} = \frac{1}{2b} = \frac{2}{3c}$.
3. Inverting gives $a : b : c = 1 : \frac{1}{2} : \frac{2}{3}$. Multiplying by $6$ yields $6 : 3 : 4$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetics, mass-conversion, stoichiometry]
- **Source:** lesson notes worked example 3

**Front:**
In $2\text{NO}_2 \to 2\text{NO} + \text{O}_2$, $\text{NO}$ forms at $6\text{ g min}^{-1}$. Given molar masses $(\text{NO} = 30, \text{NO}_2 = 46\text{ g mol}^{-1})$, calculate the rate of disappearance of $\text{NO}_2$ in $\text{g min}^{-1}$.

**Hint:**
Convert grams of $\text{NO}$ per minute to moles per minute, use the $1:1$ stoichiometric molar ratio to $\text{NO}_2$, then convert back to grams per minute.

**Solution:**
**Answer:**
1. Molar rate of $\text{NO} = \frac{6\text{ g min}^{-1}}{30\text{ g mol}^{-1}} = 0.2\text{ mol min}^{-1}$.
2. From $2\text{NO}_2 \to 2\text{NO}$, molar rate of $\text{NO}_2 disappearance = molar rate of $\text{NO} formation = 0.2\text{ mol min}^{-1}$.
3. Mass rate of $\text{NO}_2 = 0.2\text{ mol min}^{-1} \times 46\text{ g mol}^{-1} = 9.2\text{ g min}^{-1}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [kinetics, container-volume, concentration-calculation]
- **Source:** lesson notes common mistakes trap 4

**Front:**
Why must mole changes ($\Delta n$) always be divided by container volume $V$ when calculating reaction rates in $\text{M s}^{-1}$?

**Hint:**
Recall the definition of molarity concentration $C$.

**Solution:**
**Answer:**
1. Reaction rates are defined in terms of **molarity** ($C = \frac{n}{V}$), not absolute moles.
2. If the container volume $V \neq 1\text{ L}$, using raw $\Delta n / \Delta t$ directly underestimates or overestimates the actual concentration change per unit time.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kinetics, reaction-speed, moderate-reactions]
- **Source:** lesson notes classification table

**Front:**
Contrast **very fast ionic reactions** with **moderate molecular reactions** in terms of measurability and suitability for kinetic studies.

**Hint:**
Consider time scales and whether concentrations can be sampled in real time.

**Solution:**
**Answer:**
1. **Very fast ionic reactions** occur in $10^{-14}$ to $10^{-16}\text{ s}$, making conventional kinetic rate measurements impossible because they finish before mixing is complete.
2. **Moderate molecular reactions** (e.g., decomposition of $\text{N}_2\text{O}_5$) proceed at measurable rates over minutes or hours, making them ideal for experimental kinetic studies.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [kinetics, stoichiometry, practice-question]
- **Source:** lesson quiz question 3 adapted

**Front:**
For the reaction $2\text{A} + 3\text{B} \to 4\text{C}$, if the rate of disappearance of $\text{B}$ is $9 \times 10^{-3}\text{ M min}^{-1}$, what is the overall rate of reaction (ROR)?

**Hint:**
Apply the stoichiometric rate factor for $\text{B}$, which is $\text{ROR} = -\frac{1}{3}\frac{d[\text{B}]}{dt}$.

**Solution:**
**Answer:**
1. Using the stoichiometric relation: $\text{ROR} = -\frac{1}{3}\frac{d[\text{B}]}{dt}$.
2. Substitute $\text{ROD}(\text{B}) = 9 \times 10^{-3}\text{ M min}^{-1}$.
3. $\text{ROR} = \frac{1}{3} \times (9 \times 10^{-3}) = 3 \times 10^{-3}\text{ M min}^{-1}$.
