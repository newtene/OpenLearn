---
deckId: "jee-chemistry-ionic-equilibrium-ph-weak-acids-bases-polyprotic-isohydric-deck-01"
lessonId: "jee-chemistry-ionic-equilibrium-ph-weak-acids-bases-polyprotic-isohydric"
title: "pH of Weak Acids, Weak Bases, Mixtures, Polyprotic Acids, and Isohydric Solutions Deck 1"
subject: "Chemistry"
chapter: "Ionic Equilibrium"
description: "Covers weak electrolytes, Ostwald's dilution law, dissociation constants, degree of dissociation, and approximate vs exact pH calculations for weak acids and bases."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [weak-acids, electrolytes, ionization]
- **Source:** lesson-intro

**Front:** How does the behavior of a weak electrolyte in aqueous solution fundamentally differ from that of a strong electrolyte?
**Hint:** Think about the extent of dissociation and whether an equilibrium is established between intact molecules and ions.
**Solution:**
**Answer:**
1. A strong electrolyte dissociates completely ($\alpha = 1$, $100\%$ ionization).
2. A weak electrolyte only partially ionizes ($\alpha < 1$).
3. An equilibrium is established in weak electrolytes between undissociated neutral molecules and solvated ions.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ostwald-dilution-law, weak-acids, equilibrium-constant]
- **Source:** ostwald-law-derivation

**Front:** What physical significance does dilution ($V = 1/C$) have on the degree of dissociation $\alpha$ of a weak electrolyte according to Ostwald's dilution law?
**Hint:** Consider how increasing volume affects the distance between ions and their recombination rate.
**Solution:**
**Answer:**
1. As dilution increases (concentration $C$ decreases), ions are separated by larger distances.
2. Recombination of ions becomes less frequent.
3. Therefore, the degree of dissociation $\alpha$ increases continuously, approaching $1$ ($100\%$) at infinite dilution.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ostwald-dilution-law, acid-dissociation-constant, weak-acids]
- **Source:** ostwald-law-derivation

**Front:** Write Ostwald's dilution law expression for a monoprotic weak acid $\text{HA}$ of concentration $C$ and degree of dissociation $\alpha$.
**Hint:** Set up an ICE table for $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$ and apply the law of mass action.
**Solution:**
**Answer:**
1. Initial: $[\text{HA}] = C$, $[\text{H}^+] = 0$, $[\text{A}^-] = 0$.
2. Equilibrium: $[\text{HA}] = C(1-\alpha)$, $[\text{H}^+] = C\alpha$, $[\text{A}^-] = C\alpha$.
3. $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} = \frac{C\alpha^2}{1 - \alpha}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [approximation, weak-acids, hydrogen-ion-concentration]
- **Source:** small-alpha-approximation

**Front:** Under what exact condition can the term $1 - \alpha$ in Ostwald's dilution law be approximated as $1$, and what is the resulting formula for $[\text{H}^+]$?
**Hint:** Check the threshold value of $\alpha$ relative to $1$ where dissociation is small.
**Solution:**
**Answer:**
1. Valid when $\alpha < 0.1$ ($10\%$ ionized), so $1 - \alpha \approx 1$.
2. $K_a \approx C\alpha^2 \implies \alpha = \sqrt{\frac{K_a}{C}}$.
3. $[\text{H}^+] = C\alpha = \sqrt{K_a C}$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ph-formula, weak-acids, logarithmic-form]
- **Source:** small-alpha-approximation

**Front:** Derive the logarithmic pH formula $\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)$ starting from $[\text{H}^+] = \sqrt{K_a C}$.
**Hint:** Take the negative logarithm ($\mathrm{-\log}$) of both sides and use log property rules.
**Solution:**
**Answer:**
1. Start with $[\text{H}^+] = (K_a C)^{1/2}$.
2. Take $-\log$ of both sides: $\text{pH} = -\log[\text{H}^+] = -\frac{1}{2}\log(K_a C) = -\frac{1}{2}(\log K_a + \log C)$.
3. Substitute $\text{p}K_a = -\log K_a$ to get $\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [weak-bases, pOH, hydroxide-concentration]
- **Source:** small-alpha-approximation

**Front:** State the corresponding approximate formula for $[\text{OH}^-]$ and $\text{pOH}$ for a weak base $\text{BOH}$ with dissociation constant $K_b$ and concentration $C$.
**Hint:** Mirror the weak acid formulas replacing $K_a$ with $K_b$ and $[\text{H}^+]$ with $[\text{OH}^-]$.
**Solution:**
**Answer:**
1. $[\text{OH}^-] = \sqrt{K_b C}$ (valid when $\alpha < 0.1$).
2. $\text{pOH} = \frac{1}{2}(\text{p}K_b - \log C)$.
3. $\text{pH} = 14 - \text{pOH}$ at $25^\circ\text{C}$.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [approximation-failure, quadratic-equation, weak-acids]
- **Source:** when-approximation-fails

**Front:** What mathematical procedure must be followed when the test $\alpha = \sqrt{K_a / C}$ yields a value greater than or equal to $0.1$ ($10\%$), such as in dilute acetic acid solutions?
**Hint:** Do not drop terms; expand and solve the full polynomial equation for $\alpha$.
**Solution:**
**Answer:**
1. The approximation $1 - \alpha \approx 1$ is invalid when $\alpha \ge 0.1$.
2. Write the exact quadratic equation: $K_a = \frac{C\alpha^2}{1 - \alpha} \implies C\alpha^2 + K_a\alpha - K_a = 0$.
3. Solve for the positive root $\alpha$ using the quadratic formula, then compute $[\text{H}^+] = C\alpha$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical-problem, percentage-dissociation, weak-acids]
- **Source:** example-2

**Front:** A decimolar solution ($C = 0.1\text{ M}$) of a weak acid has $K_a = 2.5 \times 10^{-8}$. What is its percentage dissociation?
**Hint:** Compute $\alpha = \sqrt{K_a / C}$ first, verify $\alpha < 0.1$, then multiply by $100\%$.
**Solution:**
**Answer:**
1. $\alpha = \sqrt{\frac{2.5 \times 10^{-8}}{0.1}} = \sqrt{2.5 \times 10^{-7}} = \sqrt{25 \times 10^{-8}} = 5 \times 10^{-4}$.
2. Verify $\alpha < 0.1$ (valid).
3. Percentage dissociation = $5 \times 10^{-4} \times 100\% = 0.05\%$.

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [weak-bases, pH, hydrogen-ion-concentration]
- **Source:** example-3

**Front:** How do you determine the degree of dissociation $\alpha$ of a weak base solution of known concentration $C$ if only the $\text{pH}$ of the solution is provided?
**Hint:** Convert $\text{pH}$ to $[\text{H}^+]$, use $K_w$ to find $[\text{OH}^-]$, then relate $[\text{OH}^-]$ to $C$ and $\alpha$.
**Solution:**
**Answer:**
1. Calculate $[\text{H}^+] = 10^{-\text{pH}}$, then $[\text{OH}^-] = \frac{10^{-14}}{[\text{H}^+]}$.
2. For a weak base $\text{BOH}$, $[\text{OH}^-] = C\alpha$.
3. Rearrange to find $\alpha = \frac{[\text{OH}^-]}{C}$.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [percentage-ionisation, hydrogen-ion, calculations]
- **Source:** example-4

**Front:** Calculate the hydrogen ion concentration $[\text{H}^+]$ in a $0.1\text{ M}$ aqueous solution of a weak acid that is $2\%$ ionised.
**Hint:** Convert percentage ionisation into decimal fraction $\alpha$, then apply $[\text{H}^+] = C\alpha$.
**Solution:**
**Answer:**
1. Degree of ionization $\alpha = \frac{2}{100} = 0.02$.
2. $[\text{H}^+] = C\alpha = 0.1\text{ M} \times 0.02 = 2 \times 10^{-3}\text{ M}$.

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [dissociation-constant, degree-of-dissociation, formula]
- **Source:** example-6

**Front:** If a weak acid solution of concentration $C$ has a measured degree of dissociation $\alpha$, what algebraic formula gives its dissociation constant $K_a$?
**Hint:** Use Ostwald's dilution law without making the small-$\alpha$ approximation.
**Solution:**
**Answer:**
1. Equilibrium concentrations: $[\text{HA}] = C(1-\alpha)$, $[\text{H}^+] = C\alpha$, $[\text{A}^-] = C\alpha$.
2. $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} = \frac{(C\alpha)(C\alpha)}{C(1-\alpha)} = \frac{C\alpha^2}{1 - \alpha}$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [dilution, weak-acids, concentration-effects]
- **Source:** ostwald-law-derivation

**Front:** A student claims that diluting a weak acid solution by a factor of $100$ increases its $[\text{H}^+]$ concentration by a factor of $10$. Is this correct? Explain.
**Hint:** Examine how $[\text{H}^+] = \sqrt{K_a C}$ scales with $C$.
**Solution:**
**Answer:**
1. Incorrect. According to $[\text{H}^+] = \sqrt{K_a C}$ (when $\alpha < 0.1$), $[\text{H}^+]$ is proportional to $\sqrt{C}$.
2. Diluting by a factor of $100$ ($C$ decreases by $100$) decreases $[\text{H}^+]$ by a factor of $\sqrt{100} = 10$.
3. pH increases by $1$ unit, not decreases.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [weak-acids, pKa, acid-strength]
- **Source:** prerequisites

**Front:** What is the relationship between the magnitude of $K_a$ and the $\text{p}K_a$ value of a weak acid, and what does a smaller $\text{p}K_a$ signify?
**Hint:** Recall the definition $\text{p}K_a = -\log K_a$.
**Solution:**
**Answer:**
1. $\text{p}K_a = -\log K_a$, meaning $\text{p}K_a$ is inversely proportional to $K_a$.
2. A smaller $\text{p}K_a$ corresponds to a larger $K_a$.
3. This signifies a stronger acid with a greater tendency to dissociate.

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [autoionization, water, ion-product]
- **Source:** prerequisites

**Front:** State the ion-product constant of water ($K_w$) at $25^\circ\text{C}$ and how it relates $[\text{H}^+]$, $[\text{OH}^-]$, $\text{pH}$, and $\text{pOH}$.
**Hint:** Consider the self-ionization equilibrium of water $\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$.
**Solution:**
**Answer:**
1. $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25^\circ\text{C}$.
2. Taking $-\log$ gives $\text{pH} + \text{pOH} = 14$.
3. Neutrality corresponds to $[\text{H}^+] = [\text{OH}^-] = 10^{-7}\text{ M}$ ($\text{pH} = 7$).

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [speciation, weak-acids, pH-fractions]
- **Source:** weak-acid-speciation-figure
- **Asset:** assets/weak-acid-speciation.webp

**Front:** What does a speciation diagram (fraction vs. pH plot) for a monoprotic weak acid $\text{HA}$ illustrate regarding $[\text{HA}]$ and $[\text{A}^-]$ at $\text{pH} = \text{p}K_a$?
**Hint:** Look at the symmetry point where the acid is half-neutralized.
**Solution:**
**Answer:**
1. At $\text{pH} = \text{p}K_a$, the concentrations of undissociated acid and conjugate base are equal ($[\text{HA}] = [\text{A}^-]$).
2. Each species accounts for exactly $50\%$ ($0.5$ fraction) of the total acid species in solution.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [ostwald-dilution-law, quiz-adapted, approximation]
- **Source:** quiz-pwp-1

**Front:** (Quiz-Style) A student evaluates Ostwald's dilution law for $0.001\text{ M CH}_3\text{COOH}$ ($K_a = 2 \times 10^{-5}$). Why must the exact quadratic equation be used instead of the approximation $\alpha = \sqrt{K_a / C}$?
**Hint:** Calculate $\alpha$ using the approximate formula and test against the $10\%$ rule.
**Solution:**
**Answer:**
1. Approximate $\alpha = \sqrt{\frac{2 \times 10^{-5}}{10^{-3}}} = \sqrt{0.02} \approx 0.1414$ ($14.14\%$).
2. Because $\alpha \ge 0.1$, the assumption $1 - \alpha \approx 1$ introduces significant error.
3. The exact quadratic equation $C\alpha^2 + K_a\alpha - K_a = 0$ must be solved.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hydroxide-concentration, weak-acid, normality]
- **Source:** example-5

**Front:** A $0.1\text{ N}$ solution of a monoprotic weak acid at $25^\circ\text{C}$ has a degree of ionisation of $4\%$. What is the concentration of $\text{OH}^-$ ions in the solution?
**Hint:** For a monoprotic acid, normality equals molarity. Compute $[\text{H}^+]$ first, then use $K_w$.
**Solution:**
**Answer:**
1. For monoprotic acid, $C = 0.1\text{ M}$. $[\text{H}^+] = C\alpha = 0.1 \times 0.04 = 4 \times 10^{-3}\text{ M}$.
2. $[\text{OH}^-] = \frac{K_w}{[\text{H}^+]} = \frac{10^{-14}}{4 \times 10^{-3}} = 2.5 \times 10^{-12}\text{ M}$.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [weak-electrolytes, physical-analogy, dissociation]
- **Source:** lesson-intro

**Front:** What everyday physical analogy is used in the text to contrast strong electrolytes with weak electrolytes?
**Hint:** Think of a crowd leaving a room through an exit door.
**Solution:**
**Answer:**
1. Strong electrolyte: A crowd where everyone walks through an open exit door at once ($\alpha = 1$).
2. Weak electrolyte: A room where only a small fraction of people step outside while others keep stepping back in ($\alpha < 1$).

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [extreme-dilution, water-autoionization, weak-acids]
- **Source:** example-1c

**Front:** When calculating the pH of extremely dilute weak acid solutions (e.g., $10^{-6}\text{ M}$ or lower), why does the simple formula $[\text{H}^+] = \sqrt{K_a C}$ fail or give unphysical results?
**Hint:** Consider what happens to the apparent dissociation degree $\alpha$ at very low $C$ and what other source of $\text{H}^+$ exists in pure water.
**Solution:**
**Answer:**
1. The approximate formula can yield $\alpha > 1$, which is physically impossible.
2. At extreme dilution, water autoionization ($10^{-7}\text{ M}$ $\text{H}^+$) contributes significantly to the total hydrogen ion pool.
3. Both the exact quadratic equation and water self-ionization must be accounted for.

## Card 20
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [summary-table, weak-acids, weak-bases]
- **Source:** formula-summary

**Front:** Summarize the approximate formulas for $[\text{H}^+]$ of a weak acid and $[\text{OH}^-]$ of a weak base in terms of concentration $C$ and dissociation constants $K_a, K_b$.
**Hint:** Recall the square root relationships derived from Ostwald's law under small $\alpha$.
**Solution:**
**Answer:**
1. Weak acid: $[\text{H}^+] = \sqrt{K_a C}$ and $\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)$.
2. Weak base: $[\text{OH}^-] = \sqrt{K_b C}$ and $\text{pOH} = \frac{1}{2}(\text{p}K_b - \log C)$.
3. Valid for $\alpha < 0.1$.
