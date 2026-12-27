---
deckId: "jee-chemistry-chemical-kinetics-zero-order-kinetics-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-zero-order-kinetics"
title: "Zero Order Reactions: Concepts, Rate Laws & Graphs"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Core definitions, integrated rate laws, units, and graphical representations of zero order reactions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [zero-order, rate-law, fundamentals]
- **Source:** zero-order-kinetics.md

**Front:** What is a zero order chemical reaction in terms of reactant concentration and rate?

**Hint:** Think about how the speed of the reaction responds when the amount of reactant changes.

**Solution:**
**Answer:** A zero order reaction is a reaction in which the rate of reaction remains completely independent of the concentration of the reactant, meaning $\text{Rate} = k[A]^0 = k$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [zero-order, physical-examples, mechanisms]
- **Source:** zero-order-kinetics.md

**Front:** Why are zero order reactions relatively uncommon under standard laboratory conditions?

**Hint:** Consider what factors usually govern reaction rates as reactants are consumed over time.

**Solution:**
**Answer:** They are uncommon because reaction rates typically decrease as reactants are consumed; zero order only occurs under special bottlenecked conditions such as surface saturation or enzyme limitation.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [zero-order, heterogeneous-catalysis, adsorption]
- **Source:** zero-order-kinetics.md

**Front:** Why does the thermal decomposition of ammonia on a platinum surface at high pressure follow zero order kinetics?

**Hint:** Consider what happens to the active catalytic sites on the metal surface when gas pressure is very high.

**Solution:**
**Answer:** At high pressure, all active sites on the platinum surface are completely occupied by adsorbed ammonia molecules, making the surface saturated and independent of further pressure increases.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [zero-order, differential-rate-law]
- **Source:** zero-order-kinetics.md

**Front:** Write the differential rate law expression for a single-reactant zero order reaction $A \longrightarrow B$.

**Hint:** Express rate as the negative derivative of reactant concentration with respect to time, equated to $k[A]^0$.

**Solution:**
**Answer:** $-\frac{d[A]}{dt} = k[A]^0 = k$, where $k$ is the zero order rate constant.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [zero-order, integrated-rate-law]
- **Source:** zero-order-kinetics.md

**Front:** State the integrated rate law equation for a zero order reaction giving concentration $[A]_t$ at time $t$.

**Hint:** Integrate $-d[A] = k \, dt$ from initial concentration $C_0$ to $C_t$.

**Solution:**
**Answer:** $[A]_t = [A]_0 - kt$ (or $C_t = C_0 - kt$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [zero-order, rate-constant, units]
- **Source:** zero-order-kinetics.md

**Front:** What is the SI unit of the rate constant $k$ for a zero order reaction?

**Hint:** Use the general unit formula $(\text{mol L}^{-1})^{1-n} \text{ time}^{-1}$ with $n = 0$.

**Solution:**
**Answer:** $\text{mol L}^{-1} \text{ s}^{-1}$ (or $\text{mol L}^{-1} \text{ min}^{-1}$), which is identical to the unit of the reaction rate itself.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [zero-order, integration, rate-law]
- **Source:** zero-order-kinetics.md

**Front:** Outline the three main steps to derive the integrated rate law $[A]_t = [A]_0 - kt$ from $-\frac{d[A]}{dt} = k$.

**Hint:** Separate variables, set up definite integrals for concentration and time, and evaluate the limits.

**Solution:**
**Answer:** 
1. Separate variables: $-d[A] = k \, dt$.
2. Integrate both sides from initial state $[A]_0$ at $t=0$ to $[A]_t$ at time $t$.
3. Evaluate to get $-([A]_t - [A]_0) = kt$, which rearranges to $[A]_t = [A]_0 - kt$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [zero-order, half-life, completion-time]
- **Source:** zero-order-kinetics.md

**Front:** Derive the formula for the total time required for $100\%$ completion ($t_{100\%}$) of a zero order reaction.

**Hint:** Set the final concentration $[A]_t$ equal to zero in the integrated rate law and solve for time $t$.

**Solution:**
**Answer:** 
1. Substitute $[A]_t = 0$ into $[A]_t = [A]_0 - kt$.
2. Obtain $0 = [A]_0 - kt_{100\%}$.
3. Solve for $t_{100\%} = \frac{[A]_0}{k}$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [zero-order, photochemical-reactions]
- **Source:** zero-order-kinetics.md

**Front:** Give a classic photochemical example of a zero order reaction involving hydrogen and chlorine gases.

**Hint:** Think about the reaction forming hydrogen chloride in the presence of light.

**Solution:**
**Answer:** $\text{H}_2(g) + \text{Cl}_2(g) \xrightarrow{h\nu} 2\text{HCl}(g)$, which proceeds at a constant rate governed by light intensity rather than reactant concentration.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [zero-order, problem-solving, rate-constant]
- **Source:** zero-order-kinetics.md

**Front:** A zero order reaction has $k = 2 \times 10^{-3} \text{ mol L}^{-1} \text{ s}^{-1}$. If initial concentration $[A]_0 = 0.5 \text{ M}$, calculate its half-life $t_{1/2}$.

**Hint:** Use the half-life formula for zero order reactions: $t_{1/2} = \frac{[A]_0}{2k}$.

**Solution:**
**Answer:** $t_{1/2} = \frac{0.5}{2 \times 2 \times 10^{-3}} = \frac{0.5}{4 \times 10^{-3}} = 125 \text{ s}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [zero-order, percentage-completion, calculations]
- **Source:** zero-order-kinetics.md

**Front:** For a zero order reaction, $75\%$ completion takes $15 \text{ min}$. How long does $100\%$ completion take?

**Hint:** Note that for zero order, completion time $t_{100\%}$ is exactly double the half-life $t_{50\%}$, and relate $75\%$ completion time.

**Solution:**
**Answer:** 
1. Let $[A]_0 = 100$. At $75\%$ completion, $[A]_t = 25$ at $t = 15 \text{ min}$.
2. $25 = 100 - 15k \implies k = 5 \text{ min}^{-1}$.
3. $t_{100\%} = \frac{100}{5} = 20 \text{ min}$ (or recognize that $t_{75\%} = 1.5 t_{1/2} \implies t_{100\%} = \frac{4}{3} t_{75\%} = 20 \text{ min}$).

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [zero-order, first-order, half-life]
- **Source:** zero-order-kinetics.md

**Front:** Compare how the half-life ($t_{1/2}$) depends on initial concentration $[A]_0$ for zero order versus first order reactions.

**Hint:** Recall $t_{1/2} = \frac{[A]_0}{2k}$ for zero order and $t_{1/2} = \frac{\ln 2}{k}$ for first order.

**Solution:**
**Answer:** For zero order, $t_{1/2}$ is directly proportional to initial concentration ($t_{1/2} \propto [A]_0$). For first order, $t_{1/2}$ is completely independent of initial concentration.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [zero-order, reaction-completion, kinetics]
- **Source:** zero-order-kinetics.md

**Front:** Contrast the time taken for complete consumption ($100\%$ completion) between zero order and first order reactions.

**Hint:** Think about whether theoretical completion takes finite or infinite time for each reaction type.

**Solution:**
**Answer:** A zero order reaction reaches $100\%$ completion in a finite time ($t_{100\%} = \frac{[A]_0}{k}$), whereas a first order reaction theoretically takes an infinite amount of time to reach completion.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [zero-order, common-mistakes, half-life-traps]
- **Source:** zero-order-kinetics.md

**Front:** What is the common misconception regarding consecutive half-lives in a zero order reaction, and what is the correct relation?

**Hint:** Do not assume all half-lives are equal. Check how $t_{1/2}$ scales with remaining concentration.

**Solution:**
**Answer:** **Wrong:** Assuming half-lives are constant. **Right:** Because $t_{1/2} = \frac{[A]_t}{2k}$, each successive half-life is shorter; the first half-life is twice as long as the second half-life.

---

## Card 15
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [zero-order, units-trap, rate-constant]
- **Source:** zero-order-kinetics.md

**Front:** Why is it incorrect to report the unit of a zero order rate constant as $\text{s}^{-1}$?

**Hint:** Match the order $n$ in the general rate constant unit formula $(\text{mol L}^{-1})^{1-n} \text{ time}^{-1}$.

**Solution:**
**Answer:** $\text{s}^{-1}$ is the unit for a **first order** rate constant. For a zero order reaction, $n = 0$, so the unit must be $\text{mol L}^{-1} \text{ s}^{-1}$.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [zero-order, graphs, concentration-time]
- **Source:** zero-order-kinetics.md

**Front:** Describe the graphical plot of reactant concentration $[A]_t$ versus time $t$ for a zero order reaction.

**Hint:** Consider the linear equation $[A]_t = [A]_0 - kt$ in $y = c + mx$ form.

**Solution:**
**Answer:** A straight line with a negative slope equal to $-k$, a y-intercept equal to $[A]_0$, and intersecting the time axis at $t = \frac{[A]_0}{k}$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [zero-order, graphs, half-life]
- **Source:** zero-order-kinetics.md

**Front:** What shape and features does the graph of half-life ($t_{1/2}$) versus initial concentration $[A]_0$ exhibit for a zero order reaction?

**Hint:** Use the formula $t_{1/2} = \frac{1}{2k} [A]_0$.

**Solution:**
**Answer:** A straight line passing directly through the origin $(0,0)$ with a positive slope of $\frac{1}{2k}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [zero-order, graphs, rate-concentration]
- **Source:** zero-order-kinetics.md

**Front:** What does the graph of Rate versus reactant concentration $[A]$ look like for a zero order reaction?

**Hint:** Recall that rate = $k$ regardless of concentration.

**Solution:**
**Answer:** A horizontal straight line parallel to the concentration axis at a constant height equal to $k$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [zero-order, practice-mcq, calculation]
- **Source:** zero-order-kinetics.quiz.json

**Front:** A zero order reaction has $[A]_0 = 0.2 \text{ M}$ and $k = 5 \times 10^{-3} \text{ mol L}^{-1} \text{ s}^{-1}$. What are $t_{1/2}$ and $t_{100\%}$?

**Hint:** Calculate $t_{1/2} = \frac{[A]_0}{2k}$ and $t_{100\%} = \frac{[A]_0}{k}$.

**Solution:**
**Answer:** 
1. $t_{1/2} = \frac{0.2}{2 \times 5 \times 10^{-3}} = 20 \text{ s}$.
2. $t_{100\%} = \frac{0.2}{5 \times 10^{-3}} = 40 \text{ s}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [zero-order, practice-mcq, advanced]
- **Source:** zero-order-kinetics.quiz.json

**Front:** In a zero order reaction, $80\%$ of the reactant is consumed in $40 \text{ min}$. What is the half-life $t_{50\%}$?

**Hint:** Find $k$ using $C_t = C_0 - kt$ where $C_0 = 100$ and $C_t = 20$ at $t = 40 \text{ min}$.

**Solution:**
**Answer:** 
1. $20 = 100 - 40k \implies k = 2 \text{ min}^{-1}$.
2. $t_{50\%} = \frac{50}{2} = 25 \text{ min}$.
