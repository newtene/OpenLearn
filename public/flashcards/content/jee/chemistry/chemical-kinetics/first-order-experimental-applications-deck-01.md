---
deckId: "jee-chemistry-chemical-kinetics-first-order-experimental-applications-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-first-order-experimental-applications"
title: "Experimental Applications of First Order Kinetics Deck 1"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Comprehensive flashcards covering gaseous pressure and volume methods, titration techniques, polarimetry, bacterial growth, reversible reactions, and common experimental traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, experimental-methods, first-order]
- **Source:** lesson notes introduction

**Front:**
Why do chemists monitor physical or chemical properties (such as pressure, volume, or optical rotation) rather than direct molarity when studying reaction kinetics in the lab?

**Hint:**
Consider the practical limitations of directly probing reactant molecules while a rapid reaction is actively running.

**Solution:**
**Answer:**
1. In a real laboratory setting, direct probes that measure molarity in real-time are rarely available or practical.
2. Instead, observable physical or chemical properties that change proportionally with reactant consumption or product formation are measured to track progress.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, gaseous-reactions, partial-pressure]
- **Source:** lesson notes Case 1

**Front:**
Under what constant conditions can the partial pressure of a gas be directly used as a measure of its molar concentration in first-order kinetic studies?

**Hint:**
Think about the ideal gas law relationship between pressure, moles, volume, and temperature ($PV = nRT$).

**Solution:**
**Answer:**
1. At constant temperature and constant volume, the partial pressure of an ideal gas is directly proportional to its number of moles.
2. Consequently, partial pressure is also directly proportional to molar concentration ($P \propto C$), allowing pressure data to replace concentration in rate laws.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [kinetics, polarimetry, optical-activity]
- **Source:** lesson notes Case 3

**Front:**
What fundamental property must at least one reactant or product possess for polarimetry to be successfully used as an experimental method to track reaction kinetics?

**Hint:**
Think about how plane-polarized light interacts with chiral molecules.

**Solution:**
**Answer:**
1. At least one species in the reaction mixture must be **optically active** (chiral), meaning it rotates the plane of polarization of plane-polarized light.
2. The change in the angle of optical rotation over time serves as a direct measure of the extent of the reaction without disturbing the mixture.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, gaseous-reactions, rate-formula]
- **Source:** lesson notes Case 1 derivation

**Front:**
Write the integrated first-order rate constant formula for a gaseous decomposition reaction $A(g) \rightarrow nB(g)$ starting with pure $A$ at initial pressure $P_0$, in terms of total pressure $P_t$ at time $t$.

**Hint:**
Recall how the partial pressure of reactant $A$ ($P_A$) is expressed as $\frac{nP_0 - P_t}{n - 1}$.

**Solution:**
**Answer:**
1. The partial pressure of reactant $A$ at time $t$ is $P_A = \frac{nP_0 - P_t}{n - 1}$.
2. Substituting into the first-order rate law gives:
   $$
   k = \frac{2.303}{t} \log \left[ \frac{P_0 (n - 1)}{nP_0 - P_t} \right]
   $$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kinetics, gaseous-reactions, final-pressure]
- **Source:** lesson notes Case 1 stoichiometry

**Front:**
For a gaseous reaction $A(g) \rightarrow nB(g)$ with initial pressure $P_0$ of pure $A$, what is the final total pressure $P_f$ of the system as $t \rightarrow \infty$?

**Hint:**
Consider what happens when every mole of reactant $A$ is completely converted into products at infinite time.

**Solution:**
**Answer:**
1. After infinite time ($t \rightarrow \infty$), all of reactant $A$ is completely consumed.
2. By stoichiometry, initial moles of $A$ produce $n$ times that amount of moles of gas $B$.
3. Therefore, the final total pressure is $P_f = nP_0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, gas-volume, rate-formula]
- **Source:** lesson notes gas volume measurement

**Front:**
What is the integrated first-order rate equation when tracking a reaction by measuring the volume $V_t$ of gas evolved at time $t$ and total volume $V_\infty$ at $t = \infty$?

**Hint:**
Relate the gas volumes $V_t$ and $V_\infty$ directly to the extent of reaction $x$ and initial amount $a$.

**Solution:**
**Answer:**
1. The volume of gas evolved at time $t$ is proportional to $x$, and total volume at $t = \infty$ is proportional to initial reactant $a$.
2. Substituting $a \propto V_\infty$ and $(a - x) \propto (V_\infty - V_t)$ into the first-order rate equation gives:
   $$
   k = \frac{2.303}{t} \log \left( \frac{V_\infty}{V_\infty - V_t} \right)
   $$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, titration, hydrogen-peroxide]
- **Source:** lesson notes Case 2 $\text{H}_2\text{O}_2$

**Front:**
State the rate constant formula for the decomposition of aqueous $\text{H}_2\text{O}_2$ monitored by titrating fixed aliquots against standard $\text{KMnO}_4$, where $V_0$ and $V_t$ are titre volumes at $t = 0$ and $t$.

**Hint:**
Remember that $\text{KMnO}_4$ reacts directly with undecomposed $\text{H}_2\text{O}_2$.

**Solution:**
**Answer:**
1. The titre volume $V_0$ at $t = 0$ is proportional to initial concentration $a$.
2. The titre volume $V_t$ at time $t$ is proportional to remaining concentration $(a - x)$.
3. The rate constant is given by:
   $$
   k = \frac{2.303}{t} \log \left( \frac{V_0}{V_t} \right)
   $$

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [kinetics, titration, ester-hydrolysis]
- **Source:** lesson notes acid hydrolysis of methyl acetate

**Front:**
Write the rate constant formula for the acid-catalyzed hydrolysis of methyl acetate when titrated against standard $\text{NaOH}$, using titre volumes $V_0$, $V_t$, and $V_\infty$.

**Hint:**
Account for the constant $\text{HCl}$ catalyst contribution that must be subtracted from all titre readings.

**Solution:**
**Answer:**
1. $V_0$ measures the $\text{HCl}$ catalyst alone; $V_t$ and $V_\infty$ measure $\text{HCl}$ plus the acetic acid produced up to time $t$ and infinity.
2. The net proportional terms are $(V_\infty - V_0) \propto a$ and $(V_\infty - V_t) \propto (a - x)$.
3. Thus, $k = \frac{2.303}{t} \log \left( \frac{V_\infty - V_0}{V_\infty - V_t} \right)$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kinetics, gaseous-reactions, derivation]
- **Source:** lesson notes Case 1 derivation

**Front:**
Derive the expression for the partial pressure of reactant $A$ ($P_A$) at time $t$ in terms of initial pressure $P_0$, total pressure $P_t$, and stoichiometric coefficient $n$ for the gaseous reaction $A(g) \rightarrow nB(g)$.

**Hint:**
Set up a stoichiometry table at $t = 0$ and time $t$ with pressure drop $x$.

**Solution:**
**Answer:**
1. At time $t$, $P_A = P_0 - x$ and partial pressure of $B$ is $nx$.
2. Total pressure $P_t = P_A + P_B = (P_0 - x) + nx = P_0 + (n - 1)x$.
3. Solving for $x$ gives $x = \frac{P_t - P_0}{n - 1}$.
4. Substituting $x$ back into $P_A$:
   $$
   P_A = P_0 - \frac{P_t - P_0}{n - 1} = \frac{nP_0 - P_t}{n - 1}
   $$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kinetics, reversible-reactions, derivation]
- **Source:** lesson notes reversible reactions

**Front:**
Briefly outline the key differential equation step in deriving the rate expression for a first-order reversible reaction $A \underset{k_b}{\overset{k_f}{\rightleftharpoons}} B$ leading to $k_f + k_b = \frac{1}{t}\ln\left(\frac{x_{\text{eq}}}{x_{\text{eq}} - x}\right)$.

**Hint:**
Use the equilibrium condition where net rate $\frac{dx}{dt} = 0$ to substitute $k_f a$ in terms of $x_{\text{eq}}$.

**Solution:**
**Answer:**
1. The net rate of product formation is $\frac{dx}{dt} = k_f(a - x) - k_b x = k_f a - (k_f + k_b)x$.
2. At equilibrium ($x = x_{\text{eq}}$), $\frac{dx}{dt} = 0$, giving $k_f a = (k_f + k_b)x_{\text{eq}}$.
3. Substituting this back yields $\frac{dx}{dt} = (k_f + k_b)(x_{\text{eq}} - x)$, which integrates to $\ln\left(\frac{x_{\text{eq}}}{x_{\text{eq}} - x}\right) = (k_f + k_b)t$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, gaseous-reactions, calculation]
- **Source:** lesson notes Example 2

**Front:**
For the first-order gaseous reaction $A(g) \rightarrow 2B(g)$, if initial pressure $P_0 = 100\text{ mmHg}$ and total pressure $P_t = 150\text{ mmHg}$ at $t = 10\text{ min}$, what is the partial pressure $P_A$ remaining?

**Hint:**
Use $x = P_t - P_0$ when $n = 2$, then find $P_A = P_0 - x$.

**Solution:**
**Answer:**
1. For $n = 2$, the pressure drop $x = P_t - P_0 = 150 - 100 = 50\text{ mmHg}$.
2. The partial pressure of $A$ remaining at time $t$ is:
   $$
   P_A = P_0 - x = 100 - 50 = 50\text{ mmHg}
   $$

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, titration, calculation]
- **Source:** lesson notes Example 3

**Front:**
In the acid hydrolysis of methyl acetate, given titre volumes $V_0 = 20.0\text{ mL}$, $V_t = 35.0\text{ mL}$ at $t = 15\text{ min}$, and $V_\infty = 50.0\text{ mL}$, what are the proportional values for initial concentration $a$ and remaining concentration $(a - x)$?

**Hint:**
Remember to subtract the catalyst titre $V_0$ from both $V_\infty$ and $V_t$.

**Solution:**
**Answer:**
1. Initial concentration $a \propto V_\infty - V_0 = 50.0 - 20.0 = 30.0\text{ mL}$.
2. Remaining concentration $(a - x) \propto V_\infty - V_t = 50.0 - 35.0 = 15.0\text{ mL}$.
3. Their ratio $\frac{a}{a - x} = \frac{30.0}{15.0} = 2$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, polarimetry, sucrose-inversion]
- **Source:** lesson notes Case 3 inversion of cane sugar

**Front:**
During the acid-catalyzed inversion of cane sugar (sucrose to glucose and fructose), why does the measured angle of optical rotation change from positive (dextrorotatory) to negative (levorotatory)?

**Hint:**
Compare the specific optical rotation magnitudes and signs of sucrose versus the resulting invert sugar mixture.

**Solution:**
**Answer:**
1. Sucrose is strongly dextrorotatory ($+66.5^\circ$), while the resulting equimolar mixture of glucose and fructose has a net levorotatory rotation because fructose is strongly levorotatory ($-92.4^\circ$), overcoming glucose's dextrorotation ($+52.7^\circ$).
2. As sucrose is consumed and invert sugar forms, the optical rotation progressively decreases, passes through zero, and becomes negative.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, growth, generation-time]
- **Source:** lesson notes bacterial growth and Example 4

**Front:**
How is the generation time ($t_{\text{gen}}$) of a bacterial culture related to its first-order growth rate constant $k$, and what condition defines $t_{\text{gen}}$?

**Hint:**
Think about cellular reproduction and population doubling time.

**Solution:**
**Answer:**
1. Generation time is the time required for the bacterial population to double ($x = a$, so total population equals $2a$).
2. Mathematically, it is derived from the growth equation as:
   $$
   t_{\text{gen}} = \frac{\ln(2)}{k} = \frac{0.693}{k}
   $$
3. This is identical in form to the half-life of a first-order radioactive decay or chemical reaction.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kinetics, decay, growth, comparison]
- **Source:** lesson notes Case 4 vs decay

**Front:**
What is the key mathematical and conceptual difference between first-order chemical decay (e.g., reactant disappearance) and first-order biological growth (e.g., bacterial multiplication)?

**Hint:**
Look at the sign of the change in quantity over time and the logarithmic argument term.

**Solution:**
**Answer:**
1. In first-order decay, reactant concentration decreases over time, yielding $\ln\left(\frac{a}{a - x}\right)$ where $a > (a - x)$.
2. In first-order growth, population increases over time, yielding $\ln\left(\frac{a + x}{a}\right)$ where $(a + x) > a$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [kinetics, titration, comparison]
- **Source:** lesson notes Case 2 titrations

**Front:**
Compare how the titre volume changes over time in the titration of decomposing $\text{H}_2\text{O}_2$ versus the acid hydrolysis of methyl acetate.

**Hint:**
Consider whether the titrant measures the disappearing reactant or accumulating product/catalyst.

**Solution:**
**Answer:**
1. In $\text{H}_2\text{O}_2$ decomposition, $\text{KMnO}_4$ measures undecomposed reactant remaining, so titre volume **decreases** over time ($V_0 > V_t$).
2. In methyl acetate hydrolysis, $\text{NaOH}$ measures catalyst plus accumulated acetic acid product, so titre volume **increases** over time ($V_t > V_0$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kinetics, gaseous-reactions, common-mistakes]
- **Source:** lesson notes common mistakes

**Front:**
What is the classic beginner trap when applying the first-order rate formula to a gaseous reaction $A(g) \rightarrow nB(g)$ using pressure data?

**Hint:**
Check what $P_t$ actually represents physically in the reaction container.

**Solution:**
**Answer:**
1. **Trap:** Directly substituting total pressure $P_t$ into $k = \frac{2.303}{t}\log\left(\frac{P_0}{P_t}\right)$ as if it were the partial pressure of $A$.
2. **Correction:** $P_t$ is the *total* pressure of the system ($P_A + P_B$). You must always determine the partial pressure of reactant $A$ using $P_A = \frac{nP_0 - P_t}{n - 1}$ before calculating $k$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kinetics, titration, common-mistakes]
- **Source:** lesson notes common mistakes

**Front:**
Why is it incorrect to use $k = \frac{2.303}{t}\log\left(\frac{V_0}{V_t}\right)$ for the acid hydrolysis of methyl acetate titrated with $\text{NaOH}$?

**Hint:**
Recall what $V_0$ and $V_t$ titrate in the presence of an $\text{HCl}$ catalyst.

**Solution:**
**Answer:**
1. **Trap:** Treating $V_0$ as initial ester concentration and $V_t$ as remaining ester concentration.
2. **Correction:** $V_0$ only neutralizes the constant $\text{HCl}$ catalyst, while $V_t$ neutralizes $\text{HCl}$ plus newly formed acetic acid. The correct formula requires subtracting $V_0$ to isolate ester terms: $k = \frac{2.303}{t}\log\left(\frac{V_\infty - V_0}{V_\infty - V_t}\right)$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kinetics, polarimetry, optical-rotation]
- **Source:** lesson notes Case 3 polarimetry
- **Asset:** content/jee/chemistry/isomerism/assets/polarimeter-schematic.webp

**Front:**
Refer to the polarimeter diagram. What role does the sample tube play in measuring the kinetics of an optically active reaction like sucrose inversion?

**Hint:**
Think about where the reaction mixture is held while plane-polarized light passes through it.

**Solution:**
**Answer:**
1. The sample tube holds the reaction mixture at constant temperature.
2. As the reaction proceeds, the optical rotation angle $r_t$ is read directly from the analyzer, reflecting the changing concentrations of chiral reactants and products without stopping the reaction.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [kinetics, reversible-reactions, quiz-practice]
- **Source:** lesson notes reversible reactions & quiz app-6

**Front:**
In a first-order reversible reaction $A \underset{k_b}{\overset{k_f}{\rightleftharpoons}} B$ starting with pure $A$, if equilibrium product concentration $x_{\text{eq}} = 0.60\text{ M}$ and product concentration at $t = 10\text{ s}$ is $x = 0.45\text{ M}$, what is the value of $k_f + k_b$?

**Hint:**
Apply the integrated rate expression for first-order reversible reactions: $k_f + k_b = \frac{1}{t}\ln\left(\frac{x_{\text{eq}}}{x_{\text{eq}} - x}\right)$.

**Solution:**
**Answer:**
1. Substitute $t = 10$, $x_{\text{eq}} = 0.60$, and $x = 0.45$ into the formula:
   $$
   k_f + k_b = \frac{1}{10} \ln \left( \frac{0.60}{0.60 - 0.45} \right)
   $$
2. Simplify the logarithmic argument: $\frac{0.60}{0.15} = 4$.
3. Result: $k_f + k_b = \frac{1}{10}\ln(4)$.
