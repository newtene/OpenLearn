---
deckId: "jee-chemistry-chemical-kinetics-first-order-kinetics-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-first-order-kinetics"
title: "First Order Reactions Deck 1"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Comprehensive flashcards covering definition, differential rate law, integrated rate law, and half-life of first order reactions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, definition, rate-law]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is a first order reaction in chemical kinetics?

**Hint:**
Think about how the instantaneous rate depends on the reactant concentration raised to a power.

**Solution:**
**Answer:** A reaction in which the rate of reaction is directly proportional to the concentration of the reactant raised to the first power. Doubling the reactant concentration doubles the rate.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [kinetics, rate-law, differential]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the differential rate law expression for a first-order decomposition of reactant $A \rightarrow B$?

**Hint:**
Express rate as the negative change in concentration of $A$ with respect to time, proportional to $[A]^1$.

**Solution:**
**Answer:** $-\frac{d[A]}{dt} = k[A]$, where $k$ is the rate constant and $[A]$ is the instantaneous concentration of reactant $A$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, rate-constant, units]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What are the SI units of the rate constant $k$ for a first order reaction, and why are they unique compared to zero order reactions?

**Hint:**
Divide rate units ($\text{mol L}^{-1}\text{ s}^{-1}$) by concentration units ($\text{mol L}^{-1}$).

**Solution:**
**Answer:** The units are $\text{s}^{-1}$ (or $\text{time}^{-1}$). Unlike zero order reactions, the units of $k$ for a first order reaction are independent of concentration units entirely.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinetics, examples, nuclear]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
Name two classic chemical decomposition reactions and one major physical process that strictly follow first order kinetics.

**Hint:**
Consider the thermal decomposition of $\text{N}_2\text{O}_5$, $\text{NH}_4\text{NO}_2$, and nuclear decay.

**Solution:**
**Answer:** 
1. Decomposition of dinitrogen pentoxide ($2\text{N}_2\text{O}_5 \rightarrow 4\text{NO}_2 + \text{O}_2$)
2. Decomposition of ammonium nitrite ($\text{NH}_4\text{NO}_2 \rightarrow \text{N}_2 + 2\text{H}_2\text{O}$)
3. All radioactive decay processes.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [kinetics, integrated-rate-law, calculus]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
Starting from the differential rate law $-\frac{d[A]}{dt} = k[A]$, set up the definite integral from initial concentration $C_0$ at $t = 0$ to $C_t$ at time $t$.

**Hint:**
Separate variables by putting $[A]$ on one side and $dt$ on the other before integrating.

**Solution:**
**Answer:** 
1. Separate variables: $\frac{d[A]}{[A]} = -k\,dt$.
2. Set up definite integrals: $\int_{C_0}^{C_t} \frac{d[A]}{[A]} = \int_{0}^{t} -k\,dt$.
3. Evaluate to get $\ln\left(\frac{C_t}{C_0}\right) = -kt$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, integrated-rate-law, logarithmic-form]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the standard base-10 logarithmic working formula for calculating the rate constant $k$ in terms of initial concentration $a$ and remaining concentration $(a - x)$?

**Hint:**
Convert natural logarithm $\ln$ to base-10 $\log$ using the factor $2.303$.

**Solution:**
**Answer:** $k = \frac{2.303}{t}\log\left(\frac{a}{a - x}\right)$, where $a$ is the initial concentration and $(a - x)$ is the concentration remaining at time $t$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, exponential-form, concentration]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
How do you express the remaining reactant concentration $C_t$ or $(a - x)$ as an exponential function of time $t$ and rate constant $k$?

**Hint:**
Exponentiate both sides of the natural log integrated equation $\ln\left(\frac{C_t}{C_0}\right) = -kt$.

**Solution:**
**Answer:** $C_t = C_0 e^{-kt}$, or in terms of initial amount $a$ and reacted amount $x$: $(a - x) = a e^{-kt}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [kinetics, product-form, exponential]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the expression for the amount of product formed ($x$ or $B_t$) at time $t$ in a first order reaction $A \rightarrow B$?

**Hint:**
Subtract the remaining reactant concentration $(a - x)$ from the initial concentration $a$.

**Solution:**
**Answer:** $x = a\left(1 - e^{-kt}\right)$ or $B_t = C_0\left(1 - e^{-kt}\right)$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinetics, half-life, definition]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
Define the half-life ($t_{1/2}$) of a chemical reaction.

**Hint:**
It is the time required for a specific fractional depletion of the reactant.

**Solution:**
**Answer:** The half-life ($t_{1/2}$) is the time taken for half of the initial reactant concentration to react or decay.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [kinetics, half-life, derivation]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
Derive the expression for the half-life $t_{1/2}$ of a first order reaction starting from the integrated rate law.

**Hint:**
Substitute $t = t_{1/2}$ and $C_t = \frac{C_0}{2}$ into $kt = \ln\left(\frac{C_0}{C_t}\right)$.

**Solution:**
**Answer:** 
1. Substitute $C_t = C_0 / 2$: $kt_{1/2} = \ln\left(\frac{C_0}{C_0 / 2}\right) = \ln 2$.
2. Use $\ln 2 \approx 0.693$: $t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kinetics, half-life, concentration-independence]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
How does the half-life of a first order reaction depend on its initial reactant concentration $C_0$?

**Hint:**
Look at the derived formula $t_{1/2} = \frac{0.693}{k}$ and check if $C_0$ appears in it.

**Solution:**
**Answer:** The half-life is completely independent of the initial concentration $C_0$. Whether you start with $10\text{ M}$ or $0.1\text{ M}$, the half-life remains constant for a given temperature.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetics, completion-time, infinity]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
How long does it theoretically take for a first order reaction to reach $100\%$ completion ($C_t = 0$)?

**Hint:**
Examine the exponential decay equation $C_t = C_0 e^{-kt}$ and consider when $e^{-kt}$ equals exactly zero.

**Solution:**
**Answer:** It takes infinite time ($T_{\text{completion}} = \infty$). The exponential term $e^{-kt}$ approaches zero asymptotically as $t \rightarrow \infty$, so the reaction never truly finishes in finite time.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kinetics, graphs, exponential-decay]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the shape of the concentration versus time ($[A]$ vs $t$) graph for a first order reaction, and what point does it start at?

**Hint:**
Think about exponential decay curves.

**Solution:**
**Answer:** It is an exponential decay curve starting at $[A] = C_0$ at $t = 0$ and approaching the time axis asymptotically as $t$ increases.

---

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kinetics, graphs, rate-vs-concentration]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the shape and slope of the graph of $\text{Rate}$ versus reactant concentration $[A]$ for a first order reaction?

**Hint:**
Recall the differential rate law: $\text{Rate} = k[A]$.

**Solution:**
**Answer:** It is a straight line passing through the origin ($y = mx$) with a positive slope equal to the rate constant $k$ ($\text{slope} = k$).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kinetics, graphs, half-life]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What does the plot of half-life ($t_{1/2}$) versus initial concentration $[A]$ look like for a first order reaction?

**Hint:**
Recall how $t_{1/2}$ relates to $C_0$.

**Solution:**
**Answer:** It is a horizontal straight line parallel to the concentration axis, reflecting that $t_{1/2}$ is constant and independent of $[A]$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetics, shortcuts, half-life-ratios]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
How many half-lives are required for a first order reaction to reach $75\%$ completion, and what is the time formula $t_{75\%}$?

**Hint:**
After $1\,t_{1/2}$, $50\%$ remains ($50\%$ done). What remains after $2\,t_{1/2}$?

**Solution:**
**Answer:** It takes $2$ half-lives. After $1\,t_{1/2}$, $50\%$ remains; after $2\,t_{1/2}$, $25\%$ remains, meaning $75\%$ is complete. Thus, $t_{75\%} = 2\,t_{1/2}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [kinetics, shortcuts, high-completion]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
Approximately how many half-lives does it take for a first order reaction to reach $99.9\%$ completion, a standard benchmark in chemical kinetics?

**Hint:**
Calculate $n$ such that $1 - (1/2)^n = 0.999$, or recall the shortcut ratio rule.

**Solution:**
**Answer:** It takes $10$ half-lives ($t_{99.9\%} = 10\,t_{1/2}$), since $(1/2)^{10} = \frac{1}{1024}$, leaving less than $0.1\%$ reactant unreacted.

---

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [kinetics, two-time-formula, non-initial-concentration]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
How do you calculate the rate constant $k$ when you are given concentrations $C_1$ and $C_2$ at two arbitrary times $t_1$ and $t_2$ (without knowing the initial concentration $C_0$ at $t = 0$)?

**Hint:**
Treat $t_1$ as the new starting time with concentration $C_1$.

**Solution:**
**Answer:** Use the two-time formula: $k = \frac{1}{t_2 - t_1}\ln\left(\frac{C_1}{C_2}\right)$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [kinetics, common-mistakes, denominator-trap]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
What is the most common beginner error when setting up $\log\left(\frac{a}{a - x}\right)$ for a $90\%$ complete first order reaction, and what is the correct denominator value?

**Hint:**
Check whether the denominator should be the amount reacted ($x$) or the amount remaining ($a - x$).

**Solution:**
**Answer:** 
1. **Wrong error:** Putting $x = 90$ in the denominator.
2. **Correct value:** The denominator must be the **remaining** concentration $(a - x) = 100 - 90 = 10$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [kinetics, practice, exam-problem]
- **Source:** public/openlearn/content/jee/chemistry/chemical-kinetics/first-order-kinetics.md

**Front:**
A first order reaction has a rate constant $k = 2.303 \times 10^{-2}\text{ min}^{-1}$. How long will it take for the reactant concentration to drop from $1.0\text{ M}$ to $0.1\text{ M}$?

**Hint:**
Use $t = \frac{2.303}{k}\log\left(\frac{C_0}{C_t}\right)$ and note that $\log(1.0 / 0.1) = \log 10 = 1$.

**Solution:**
**Answer:** 
1. Formula: $t = \frac{2.303}{2.303 \times 10^{-2}}\log\left(\frac{1.0}{0.1}\right)$.
2. Simplify: $\frac{1}{10^{-2}} \times \log 10 = 100 \times 1 = 100\text{ min}$.
3. Result: $100\text{ minutes}$.
