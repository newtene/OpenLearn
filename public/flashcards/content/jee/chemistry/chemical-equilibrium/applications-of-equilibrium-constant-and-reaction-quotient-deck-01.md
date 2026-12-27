---
deckId: "jee-chemistry-chemical-equilibrium-applications-of-equilibrium-constant-and-reaction-quotient-deck-01"
lessonId: "jee-chemistry-chemical-equilibrium-applications-of-equilibrium-constant-and-reaction-quotient"
title: "Applications of Equilibrium Constant and Reaction Quotient - Deck 1"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Core concepts, reaction quotient Q versus K, extent of reaction, and gas-phase equilibrium expressions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium-constant, reaction-quotient, fundamentals]
- **Source:** lesson-intro

**Front:** What does the numerical value of the equilibrium constant $K_C$ or $K_P$ primarily indicate about a reversible chemical reaction?

**Hint:** Think about whether $K$ tells you about how fast a reaction goes or how far it goes.

**Solution:**
**Answer:**
1. $K$ indicates the **extent** to which a reaction proceeds toward products before reaching equilibrium.
2. It gives the ratio of product concentrations to reactant concentrations at equilibrium.
3. It provides **zero information** about the rate or speed at which equilibrium is reached.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reaction-quotient, q-versus-k, prediction]
- **Source:** lesson-section-2

**Front:** What is the reaction quotient $Q$ ($Q_C$ or $Q_P$), and how is its mathematical expression different from $K$?

**Hint:** Look at when $Q$ is evaluated compared to $K$.

**Solution:**
**Answer:**
1. $Q$ has the **exact same mathematical form** as $K$ (products over reactants raised to stoichiometric powers).
2. Unlike $K$, which requires equilibrium concentrations or partial pressures, $Q$ is evaluated using **instantaneous** (arbitrary) concentrations or pressures at any stage of the reaction.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [extent-of-reaction, equilibrium-constant, regimes]
- **Source:** lesson-section-1
- **Asset:** assets/chemical-equilibrium-conc.webp

**Front:** How is the numerical magnitude of $K_C$ classified into three practical regimes regarding reaction extent?

**Hint:** Think of the thresholds $10^{-3}$ and $10^3$.

**Solution:**
**Answer:**
1. **$K_C > 10^3$:** Products predominate; reaction proceeds almost to completion.
2. **$10^{-3} \le K_C \le 10^3$:** Appreciable concentrations of both reactants and products coexist at equilibrium.
3. **$K_C < 10^{-3}$:** Reactants predominate; reaction proceeds hardly at all.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reaction-quotient, qc-expression]
- **Source:** lesson-section-2

**Front:** Write the general reaction quotient expression in terms of molar concentrations ($Q_C$) for the reversible reaction $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$.

**Hint:** Products go in the numerator, reactants in the denominator, raised to stoichiometric coefficients.

**Solution:**
**Answer:**
1. Numerator: product concentrations $[\text{C}]^c [\text{D}]^d$.
2. Denominator: reactant concentrations $[\text{A}]^a [\text{B}]^b$.
3. Expression: \( Q_C = \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b} \).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [q-versus-k, shift-direction]
- **Source:** lesson-section-2

**Front:** State the three conditions when comparing the reaction quotient $Q$ to the equilibrium constant $K$ and the corresponding net reaction direction.

**Hint:** Compare whether $Q$ is smaller than, equal to, or greater than $K$.

**Solution:**
**Answer:**
1. **$Q < K$:** Forward direction ($\text{Reactants} \rightarrow \text{Products}$) until $Q = K$.
2. **$Q = K$:** System is at equilibrium; no net change.
3. **$Q > K$:** Reverse direction ($\text{Reactants} \leftarrow \text{Products}$) until $Q = K$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [homogenous-equilibrium, delta-ng-zero, ice-table]
- **Source:** lesson-section-4-1

**Front:** For $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$ starting with $a$ moles of $\text{H}_2$, $b$ moles of $\text{I}_2$, and $0$ moles of $\text{HI}$ in volume $V$, derive the equilibrium moles after $x$ moles react.

**Hint:** Construct a 3-row ICE table (Initial, Change, Equilibrium).

**Solution:**
**Answer:**
1. Initial moles: $\text{H}_2 = a$, $\text{I}_2 = b$, $\text{HI} = 0$.
2. Change: $\text{H}_2 = -x$, $\text{I}_2 = -x$, $\text{HI} = +2x$.
3. Equilibrium moles: $\text{H}_2 = a - x$, $\text{I}_2 = b - x$, $\text{HI} = 2x$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kc-kp-relationship, delta-ng-zero, volume-cancelling]
- **Source:** lesson-section-4-1

**Front:** Show why $K_C = K_P$ and why volume $V$ cancels out completely in the equilibrium constant expression for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$.

**Hint:** Evaluate $\Delta n_g$ for this reaction.

**Solution:**
**Answer:**
1. Calculate $\Delta n_g = \text{moles of gaseous products} - \text{moles of gaseous reactants} = 2 - (1 + 1) = 0$.
2. For $K_C$, each concentration term has $\frac{1}{V}$, so $\left(\frac{1}{V}\right)^2 / \left[\left(\frac{1}{V}\right)\left(\frac{1}{V}\right)\right]$ cancels out.
3. Since $\Delta n_g = 0$, $K_C = K_P = \frac{4x^2}{(a - x)(b - x)}$, independent of $V$ and $P$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [qc-calculation, worked-example]
- **Source:** lesson-section-2-example-1

**Front:** For $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$ with $K_C = 46$ at $783\text{ K}$, if instantaneous concentrations are $[\text{H}_2] = 0.1\text{ M}$, $[\text{I}_2] = 0.2\text{ M}$, and $[\text{HI}] = 0.4\text{ M}$, calculate $Q_C$ and predict the shift.

**Hint:** Compute $Q_C = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]}$ and compare with 46.

**Solution:**
**Answer:**
1. Substitute values: $Q_C = \frac{(0.4)^2}{(0.1)(0.2)} = \frac{0.16}{0.02} = 8$.
2. Compare: Since $Q_C = 8 < K_C = 46$, $Q < K$.
3. Prediction: The reaction proceeds in the **forward direction**.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kc-vs-qp, homogenous-equilibria]
- **Source:** lesson-section-4-1

**Front:** Compare the expressions for $K_C$ and $K_P$ for the dissociation reaction $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$ starting with $a$ moles of $\text{NO}$.

**Hint:** Find equilibrium moles using stoichiometry ($2 : 1 : 1$) and check $\Delta n_g$.

**Solution:**
**Answer:**
1. Equilibrium moles: $\text{NO} = a - x$, $\text{N}_2 = \frac{x}{2}$, $\text{O}_2 = \frac{x}{2}$.
2. Since $\Delta n_g = (1 + 1) - 2 = 0$, volume and pressure terms cancel.
3. Expressions: $K_C = K_P = \frac{x^2}{4(a - x)^2}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, reaction-rate, equilibrium-extent]
- **Source:** lesson-common-mistakes-1

**Front:** What is the common misconception regarding a reaction with an extremely large equilibrium constant ($K_C = 10^{30}$) and how should it be corrected?

**Hint:** Think about thermodynamics versus kinetics.

**Solution:**
**Answer:**
*Wrong:* Assuming a reaction with a massive $K_C$ occurs instantaneously.
*Right:* $K_C$ only dictates the **thermodynamic extent** at equilibrium, not the **rate** (speed). A catalyst or high temperature may still be required to reach equilibrium in finite time.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ice-table, methodology]
- **Source:** lesson-section-3

**Front:** Name and summarize the five systematic steps of the ICE table method used to calculate equilibrium concentrations.

**Hint:** The acronym stands for Initial, Change, Equilibrium.

**Solution:**
**Answer:**
1. **Step 1:** Write the balanced chemical equation with correct stoichiometry.
2. **Step 2:** Set up the ICE table (Initial, Change, Equilibrium rows) defining $x$ for the reacting amount.
3. **Step 3:** Substitute equilibrium expressions into $K_C$ or $K_P$ and solve for $x$.
4. **Step 4:** Calculate exact equilibrium concentrations using the valid root of $x$.
5. **Step 5:** Check results by plugging values back into the equilibrium expression.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [esterification, liquid-phase, kc-expression]
- **Source:** lesson-section-4-3

**Front:** Write the equilibrium constant $K_C$ expression for the liquid-phase esterification reaction:
$\text{CH}_3\text{COOH}(l) + \text{C}_2\text{H}_5\text{OH}(l) \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l)$
starting with $a$ moles of acid and $b$ moles of alcohol in volume $V$.

**Hint:** All species are liquids; check $\Delta n_g$.

**Solution:**
**Answer:**
1. Equilibrium moles: acid $= a - x$, alcohol $= b - x$, ester $= x$, water $= x$.
2. Since $\Delta n_g = (1 + 1) - (1 + 1) = 0$, volume $V$ cancels.
3. Expression: $K_C = \frac{x^2}{(a - x)(b - x)}$. (Note: $K_P$ is not defined for liquid-phase reactions).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, volume-dependence, delta-ng]
- **Source:** lesson-common-mistakes-2

**Front:** Explain why dividing equilibrium moles by volume $V$ to find concentrations is critical when calculating $K_C$ for $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$, unlike the $\text{H}_2 + \text{I}_2$ reaction.

**Hint:** Look at $\Delta n_g$ for both reactions.

**Solution:**
**Answer:**
1. For $\text{PCl}_5$ dissociation, $\Delta n_g = 2 - 1 = +1 \neq 0$, so volume $V$ does **not** cancel in $K_C$: $K_C = \frac{x^2}{(a - x)V}$.
2. Ignoring $V$ when $\Delta n_g \neq 0$ leads to incorrect dimensional units and wrong numerical answers.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [kp-expression, delta-ng-positive, partial-pressure]
- **Source:** lesson-section-4-4

**Front:** Derive the expression for $K_P$ for $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ starting with $a$ moles of $\text{PCl}_5$ at total equilibrium pressure $P$.

**Hint:** Total moles at equilibrium is $a + x$; use partial pressure $p_i = X_i P$.

**Solution:**
**Answer:**
1. Equilibrium moles: $\text{PCl}_5 = a - x$, $\text{PCl}_3 = x$, $\text{Cl}_2 = x$; total moles $= a + x$.
2. Partial pressures: $p_{\text{PCl}_5} = \frac{a - x}{a + x}P$, $p_{\text{PCl}_3} = \frac{x}{a + x}P$, $p_{\text{Cl}_2} = \frac{x}{a + x}P$.
3. Substitute into $K_P$: $K_P = \frac{\left(\frac{x}{a+x}P\right)\left(\frac{x}{a+x}P\right)}{\left(\frac{a-x}{a+x}P\right)} = \frac{x^2 P}{a^2 - x^2}$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, delta-ng-positive, quadratic]
- **Source:** lesson-section-5-example-4

**Front:** $2\text{ mol}$ of $\text{PCl}_5(g)$ is placed in a $10\text{ L}$ vessel. If $K_C = 0.2\text{ M}$ for $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$, set up the equilibrium concentration equation to solve for dissociated moles $x$.

**Hint:** Equilibrium concentrations are $\frac{2 - x}{10}$, $\frac{x}{10}$, and $\frac{x}{10}$.

**Solution:**
**Answer:**
1. Substitute into $K_C$: $0.2 = \frac{(x/10)^2}{(2 - x)/10} = \frac{x^2}{10(2 - x)}$.
2. Simplify: $2(2 - x) = x^2 \implies x^2 + 2x - 4 = 0$.
3. Solve for positive root: $x = \sqrt{5} - 1 \approx 1.24\text{ mol}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [liquid-vs-gas, kp-definition]
- **Source:** lesson-common-mistakes-3

**Front:** Contrast how equilibrium constants are expressed for gas-phase reactions versus pure liquid-phase reactions (like esterification).

**Hint:** Can you define partial pressures for liquids?

**Solution:**
**Answer:**
1. **Gas-phase reactions:** Both $K_C$ (molar concentration) and $K_P$ (partial pressure) are fully defined and related by $K_P = K_C(RT)^{\Delta n_g}$.
2. **Liquid-phase reactions:** Only $K_C$ (or mole fraction $K_x$) is defined; **$K_P$ is not applicable** because liquids do not exert partial pressures in condensed solution.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [total-moles, partial-pressure, ammonia-synthesis]
- **Source:** lesson-common-mistakes-4

**Front:** What error do students frequently make when calculating equilibrium mole fractions for the ammonia synthesis reaction $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$?

**Hint:** Look at the denominator when calculating mole fractions from initial moles $a$ and $b$.

**Solution:**
**Answer:**
*Wrong:* Using initial total moles $(a + b)$ as the denominator for equilibrium mole fractions.
*Right:* Because $4$ moles of reactants form $2$ moles of products ($\Delta n_g = -2$), the correct total moles at equilibrium is **$a + b - 2x$**.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [flowchart, q-versus-k, visual-summary]
- **Source:** lesson-section-2-flowchart
- **Asset:** assets/chemical-equilibrium-conc.webp

**Front:** According to the reaction quotient decision flowchart, what action occurs when $Q > K$?

**Hint:** There are too many products relative to equilibrium.

**Solution:**
**Answer:**
1. $Q > K$ indicates excess products (or deficient reactants) relative to equilibrium.
2. The system shifts in the **reverse direction** ($\text{Reactants} \leftarrow \text{Products}$).
3. Net reaction continues backward until $Q$ decreases to equal $K$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ammonia-synthesis, delta-ng-negative, kp-expression]
- **Source:** lesson-section-4-5

**Front:** For $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ starting with $a$ moles of $\text{N}_2$ and $b$ moles of $\text{H}_2$, write the general expression for $K_P$ at total pressure $P$ when $x$ moles of $\text{N}_2$ react.

**Hint:** Use equilibrium moles $(a-x)$, $(b-3x)$, $2x$, and total moles $a + b - 2x$.

**Solution:**
**Answer:**
1. Equilibrium partial pressures: $p_{\text{N}_2} = \frac{a-x}{n_t}P$, $p_{\text{H}_2} = \frac{b-3x}{n_t}P$, $p_{\text{NH}_3} = \frac{2x}{n_t}P$, where $n_t = a+b-2x$.
2. Substitute into $K_P$: $K_P = \frac{(p_{\text{NH}_3})^2}{(p_{\text{N}_2})(p_{\text{H}_2})^3}$.
3. Result: $K_P = \frac{4x^2 (a + b - 2x)^2}{(a - x)(b - 3x)^3 P^2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [self-test, q-calculation, review]
- **Source:** lesson-quick-check-1

**Front:** For $\text{NOBr}(g) \rightleftharpoons \text{NO}(g) + \frac{1}{2}\text{Br}_2(g)$ with $K_P = 0.15\text{ atm}^{1/2}$, if partial pressures are $P_{\text{NOBr}} = 0.5\text{ atm}$, $P_{\text{NO}} = 0.4\text{ atm}$, and $P_{\text{Br}_2} = 0.2\text{ atm}$, will $\text{Br}_2$ be formed or consumed?

**Hint:** Compute $Q_P = \frac{P_{\text{NO}} (P_{\text{Br}_2})^{1/2}}{P_{\text{NOBr}}}$ and compare with $0.15$.

**Solution:**
**Answer:**
1. Compute $Q_P = \frac{(0.4)(0.20)^{1/2}}{0.50} \approx 0.36$.
2. Compare: $Q_P = 0.36 > K_P = 0.15$.
3. Conclusion: Since $Q > K$, the reaction shifts reverse, so **$\text{Br}_2$ will be consumed**.
