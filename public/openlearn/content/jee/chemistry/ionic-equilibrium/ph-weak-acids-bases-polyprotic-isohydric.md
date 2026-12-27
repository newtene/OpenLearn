## Introduction

Unlike strong acids such as hydrochloric acid ($\text{HCl}$), which split apart completely in water, most acids and bases in chemistry, biology, and the environment are **weak electrolytes**. Vinegar ($\text{CH}_3\text{COOH}$), ammonia ($\text{NH}_4\text{OH}$), dissolved hydrogen sulfide ($\text{H}_2\text{S}$), and hypochlorous acid ($\text{HOCl}$) only partially ionize in water. Knowing how to calculate the pH of these solutions whether alone, mixed with another acid, or donating protons in multiple steps is essential for understanding everything from acid rain to buffer systems in blood.

![The pH scale showing acidic, neutral, and basic ranges with common substances](assets/ph-scale.webp)
*Figure: The pH scale illustrating how hydrogen ion concentration maps to acidic, neutral, and basic solutions.*

Think of a **strong electrolyte** like a crowd of people who all walk through an open exit door at once ($\alpha = 1$, or $100\%$ dissociation). A **weak electrolyte** is like a room where only a small fraction of people step outside while others keep stepping back in ($\alpha < 1$); an equilibrium is established between intact molecules and separated ions.

### Prerequisites

Before diving in, make sure you are comfortable with:

- The **pH and pOH definitions** at $25^\circ\text{C}$: $\text{pH} = -\log[\text{H}^+]$, $\text{pOH} = -\log[\text{OH}^-]$, and $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ (so $\text{pH} + \text{pOH} = 14$).
- **$\text{p}K_a$ and $\text{p}K_b$ notation**: $\text{p}K_a = -\log K_a$ and $\text{p}K_b = -\log K_b$, where a larger $K_a$ (smaller $\text{p}K_a$) means a stronger acid.
- **Le Chatelier's principle** (common ion effect): adding an ion that already exists in an equilibrium shifts the equilibrium backward, suppressing further dissociation.

---

## Monoprotic Weak Acids and Weak Bases: Ostwald's Dilution Law

![Speciation graph for a monoprotic weak acid HA dissociating into A- and H3O+](assets/weak-acid-speciation.webp)
*Figure: Relative fractions of undissociated weak acid (HA) and its conjugate base (A-) across pH.*

### Intuition

Because a weak acid $\text{HA}$ or weak base $\text{BOH}$ does not dissociate $100\%$, we cannot simply set $[\text{H}^+]$ equal to the initial concentration $C$. Instead, we track the **degree of dissociation** $\alpha$ the fraction of molecules that ionize at equilibrium. As you dilute a solution (lowering $C$, increasing volume $V$), ions are farther apart and recombine less often, so $\alpha$ increases.

### Derivation of Ostwald's Dilution Law

Consider a monoprotic weak acid $\text{HA}$ dissolved in water at an initial molar concentration $C$. At equilibrium, a fraction $\alpha$ dissociates:

$$
\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-
$$

| Stage | $[\text{HA}]$ | $[\text{H}^+]$ | $[\text{A}^-]$ |
| :--- | :--- | :--- | :--- |
| Initial ($t = 0$) | $C$ | $0$ | $0$ |
| Equilibrium ($t_{\text{eq}}$) | $C(1 - \alpha)$ | $C\alpha$ | $C\alpha$ |

Applying the law of mass action gives the acid dissociation constant $K_a$:

$$
K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} = \frac{(C\alpha)(C\alpha)}{C(1 - \alpha)} = \frac{C\alpha^2}{1 - \alpha}
$$

In terms of dilution $V = \frac{1}{C}$ (the volume containing $1\text{ mol}$ of electrolyte), this is written as $K_a = \frac{\alpha^2}{(1 - \alpha)V}$.

### The Small-$\alpha$ Approximation ($\alpha < 0.1$)

When $\alpha$ is very small compared to $1$ (specifically, when $\alpha < 0.1$, or less than $10\%$ dissociated), we can approximate $1 - \alpha \approx 1$. The expression simplifies to:

$$
K_a \approx C\alpha^2 \implies \alpha = \sqrt{\frac{K_a}{C}} = \sqrt{K_a V}
$$

Notice that $\alpha \propto \frac{1}{\sqrt{C}}$: as concentration decreases (dilution increases), $\alpha$ increases, while $[\text{H}^+]$ decreases and pH increases. At **infinite dilution**, $\alpha$ approaches its maximum value of $1$ ($100\%$ dissociation), so even a weak electrolyte behaves like a strong electrolyte.

Substituting $\alpha = \sqrt{\frac{K_a}{C}}$ into $[\text{H}^+] = C\alpha$ gives:

$$
[\text{H}^+] = C\sqrt{\frac{K_a}{C}} = \sqrt{K_a C}
$$

Taking $-\log$ on both sides yields the convenient pH formula:

$$
\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)
$$

For a **monoprotic weak base** $\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-$ with dissociation constant $K_b$, the exact same logic applies:

$$
K_b = \frac{C\alpha^2}{1 - \alpha}, \qquad \alpha \approx \sqrt{\frac{K_b}{C}} \quad (\text{for } \alpha < 0.1)
$$

$$
[\text{OH}^-] = C\alpha = \sqrt{K_b C}, \qquad \text{pOH} = \frac{1}{2}(\text{p}K_b - \log C), \qquad \text{pH} = 14 - \text{pOH}
$$

### When the Approximation Fails ($\alpha \ge 0.1$)

If $\sqrt{\frac{K_a}{C}} \ge 0.1$ (or at very low concentrations where $\alpha$ even exceeds $1$ if approximated), $1 - \alpha$ is no longer close to $1$. You **must** solve the exact quadratic equation:

$$
\frac{C\alpha^2}{1 - \alpha} = K_a \implies C\alpha^2 + K_a\alpha - K_a = 0
$$

```mermaid
flowchart TD
    A["Monoprotic Weak Acid HA (C, Ka)"] --> B["Test alpha_approx = sqrt(Ka / C)"]
    B --> C{"Is alpha_approx < 0.1 (10%)?"}
    C -- "Yes" --> D["Use approximation: [H+] = sqrt(Ka * C)"]
    D --> E["pH = 1/2 (pKa - log C)"]
    C -- "No (alpha >= 0.1)" --> F["Solve exact quadratic: C*alpha^2 + Ka*alpha - Ka = 0"]
    F --> G["[H+] = C * alpha, then pH = -log[H+]"]
```

---

### Example 1: pH of Acetic Acid ($\text{CH}_3\text{COOH}$) Across Concentrations

Calculate the pH of aqueous $\text{CH}_3\text{COOH}$ solutions ($K_a = 2 \times 10^{-5}$) at: (a) $10^{-1}\text{ M}$, (b) $10^{-3}\text{ M}$, and (c) $10^{-6}\text{ M}$.

**Idea / Strategy:** Always test $\alpha \approx \sqrt{K_a / C}$ first. Use the shortcut if $\alpha < 0.1$; otherwise solve the exact quadratic equation $K_a = \frac{C\alpha^2}{1 - \alpha}$.

#### Part (a): $C = 10^{-1}\text{ M}$

1. Test the approximation:

$$
\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{2 \times 10^{-5}}{10^{-1}}} = \sqrt{2 \times 10^{-4}} = \sqrt{2} \times 10^{-2} \approx 0.01414
$$

2. Since $\alpha \ll 0.1$, the approximation is valid. Find $[\text{H}^+]$ and pH:

$$
[\text{H}^+] = C\alpha = 10^{-1} \times \sqrt{2} \times 10^{-2} = \sqrt{2} \times 10^{-3}\text{ M}
$$

$$
\text{pH} = -\log(\sqrt{2} \times 10^{-3}) = 3 - \frac{1}{2}\log 2 = 3 - 0.15 = 2.85
$$

#### Part (b): $C = 10^{-3}\text{ M}$

1. Test the approximation:

$$
\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{2 \times 10^{-5}}{10^{-3}}} = \sqrt{2 \times 10^{-2}} \approx 0.1414 > 0.1
$$

2. Because $\alpha > 0.1$, the approximation is **invalid**. Solve the exact quadratic equation:

$$
2 \times 10^{-5} = \frac{10^{-3}\alpha^2}{1 - \alpha} \implies \alpha^2 + 0.02\alpha - 0.02 = 0
$$

Solving for the positive root gives $\alpha = 0.1314$ ($13.14\%$).

3. Find $[\text{H}^+]$ and pH:

$$
[\text{H}^+] = C\alpha = 10^{-3} \times 0.1314 = 1.314 \times 10^{-4}\text{ M}
$$

$$
\text{pH} = 4 - \log(1.314) \approx 3.88 \text{ (or } \approx 3.8\text{)}
$$

#### Part (c): $C = 10^{-6}\text{ M}$

1. Test the approximation:

$$
\alpha = \sqrt{\frac{2 \times 10^{-5}}{10^{-6}}} = \sqrt{20} > 1
$$

An $\alpha > 1$ is physically impossible, so exact calculation is mandatory.

2. Solve the exact quadratic equation:

$$
2 \times 10^{-5} = \frac{10^{-6}\alpha^2}{1 - \alpha} \implies \alpha^2 + 20\alpha - 20 = 0
$$

This yields $\alpha \approx 0.95$ ($95\%$ dissociated nearly behaving like a strong acid at this very low concentration).

3. Find $[\text{H}^+]$ and pH:

$$
[\text{H}^+] = 0.95 \times 10^{-6} = 9.5 \times 10^{-7}\text{ M}
$$

$$
\text{pH} = 7 - \log(9.5) = 6.022
$$

*(Notice that $\text{pH}$ of $10^{-6}\text{ M CH}_3\text{COOH}$ is $\approx 6.02$, very close to the $\text{pH} = 6$ of $10^{-6}\text{ M HCl}$.)*

---

### Example 2: Decimolar Weak Acid $\text{HA}$

Given $K_a = 2.5 \times 10^{-8}$ for a weak acid $\text{HA}$ at $25^\circ\text{C}$, calculate for its decimolar ($C = \frac{1}{10}\text{ M}$) solution: (a) percentage dissociation, (b) pH, and (c) $[\text{OH}^-]$.

**Idea / Strategy:** Use $\alpha = \sqrt{K_a / C}$ since $K_a$ is very small, then find $[\text{H}^+] = C\alpha$, $\text{pH}$, and $[\text{OH}^-] = \frac{K_w}{[\text{H}^+]}$.

1. **Percentage dissociation:**

$$
\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{2.5 \times 10^{-8}}{1/10}} = \sqrt{2.5 \times 10^{-7}} = \sqrt{25 \times 10^{-8}} = 5 \times 10^{-4}
$$

$$
\text{Percentage dissociation} = 5 \times 10^{-4} \times 100\% = 0.05\%
$$

2. **pH of the solution:**

$$
[\text{H}^+] = C\alpha = \frac{1}{10} \times 5 \times 10^{-4} = 5 \times 10^{-5}\text{ mol/L}
$$

$$
\text{pH} = -\log(5 \times 10^{-5}) = 5 - \log 5 = 4.30
$$

3. **Hydroxide ion concentration:**

$$
[\text{OH}^-] = \frac{1 \times 10^{-14}}{[\text{H}^+]} = \frac{10^{-14}}{5 \times 10^{-5}} = 2 \times 10^{-10}\text{ mol/L}
$$

---

### Example 3: Degree of Dissociation of a Weak Base ($\text{NH}_4\text{OH}$)

Determine the degree of dissociation of $0.05\text{ M NH}_4\text{OH}$ at $25^\circ\text{C}$ in a solution of $\text{pH} = 10$.

**Idea / Strategy:** Convert $\text{pH}$ into $[\text{H}^+]$, use $K_w$ to find $[\text{OH}^-]$, and then apply $[\text{OH}^-] = C\alpha$.

1. Given $\text{pH} = 10$, we have $[\text{H}^+] = 10^{-10}\text{ M}$.
2. Using $[\text{H}^+][\text{OH}^-] = 1 \times 10^{-14}$:

$$
[\text{OH}^-] = \frac{1 \times 10^{-14}}{10^{-10}} = 10^{-4}\text{ M}
$$

3. For $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$, $[\text{OH}^-] = C\alpha$, so:

$$
\alpha = \frac{[\text{OH}^-]}{C} = \frac{10^{-4}}{0.05} = 2 \times 10^{-3} \text{ (or } 0.2\% \text{)}
$$

---

### Example 4: $[\text{H}^+]$ and $[\text{OH}^-]$ from Percentage Ionisation

Find the concentrations of $[\text{H}^+]$ and $[\text{OH}^-]$ in a $10^{-1}\text{ M}$ aqueous solution of a weak acid that is $2\%$ ionised.

**Idea / Strategy:** Convert percentage ionisation to $\alpha$ ($\alpha = \frac{2}{100} = 0.02$), compute $[\text{H}^+] = C\alpha$, and divide $10^{-14}$ by $[\text{H}^+]$.

1. $[\text{H}^+] = C\alpha = 10^{-1} \times 0.02 = 2 \times 10^{-3}\text{ M}$.
2. $[\text{OH}^-] = \frac{10^{-14}}{[\text{H}^+]} = \frac{10^{-14}}{2 \times 10^{-3}} = 5 \times 10^{-12}\text{ M}$.

---

### Example 5: Hydroxide Concentration of a $0.1\text{ N}$ Weak Acid

A $0.1\text{ N}$ solution of a monoprotic acid at $25^\circ\text{C}$ has a degree of ionisation of $4\%$. What is the concentration of $\text{OH}^-$ present?

**Idea / Strategy:** For a monoprotic acid, normality equals molarity ($C = 0.1$). Calculate $[\text{H}^+] = C\alpha$, then find $[\text{OH}^-]$.

1. $[\text{H}^+] = C\alpha = 0.1 \times 4 \times 10^{-2} = 4 \times 10^{-3}\text{ M}$.
2. $[\text{OH}^-] = \frac{10^{-14}}{[\text{H}^+]} = \frac{10^{-14}}{4 \times 10^{-3}} = 2.5 \times 10^{-12}\text{ N}$.

---

### Example 6: Finding $K_a$ and $\text{p}K_a$ from Degree of Dissociation

The degree of dissociation of acetic acid in a $0.1\text{ M}$ solution is $1.32 \times 10^{-2}$. Calculate the dissociation constant $K_a$ and its $\text{p}K_a$ value.

**Idea / Strategy:** Substitute $C$ and $\alpha$ directly into the exact Ostwald dilution law expression $K_a = \frac{C\alpha^2}{1 - \alpha}$, then take $-\log K_a$.

1. Set up the equilibrium for $\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+$:
   - $[\text{CH}_3\text{COOH}] = 0.1(1 - 0.0132)$
   - $[\text{CH}_3\text{COO}^-] = [\text{H}^+] = 0.1 \times 0.0132$
2. Substitute into $K_a$:

$$
K_a = \frac{[\text{CH}_3\text{COO}^-][\text{H}^+]}{[\text{CH}_3\text{COOH}]} = \frac{(0.1 \times 0.0132)(0.1 \times 0.0132)}{0.1(1 - 0.0132)} = 1.76 \times 10^{-5}
$$

3. Calculate $\text{p}K_a$:

$$
\text{p}K_a = -\log K_a = -\log(1.76 \times 10^{-5}) = 4.75
$$

---

## pH of a Mixture of a Weak Acid and a Strong Acid

### Intuition: Common Ion Suppression

When you mix a strong acid (concentration $C_1$) with a weak monoprotic acid $\text{HA}$ (concentration $C_2$), the strong acid dissociates $100\%$ and floods the solution with $\text{H}^+$ ions ($C_1\text{ M}$). By Le Chatelier's principle, this excess $\text{H}^+$ acts as a **common ion** that pushes the weak acid's equilibrium backward, heavily suppressing its dissociation ($\alpha \ll 1$).

### Derivation

Let $[\text{SA}] = C_1$ and $[\text{WA}] = C_2$. The strong acid provides $[\text{H}^+] = C_1$, and the weak acid dissociates in that presence:

$$
\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-
$$

| Stage | $[\text{HA}]$ | $[\text{H}^+]$ | $[\text{A}^-]$ |
| :--- | :--- | :--- | :--- |
| Initial | $C_2$ | $C_1$ | $0$ |
| Equilibrium | $C_2(1 - \alpha)$ | $C_2\alpha + C_1$ | $C_2\alpha$ |

Writing $K_a$ and applying $\alpha \ll 1$ (so $1 - \alpha \approx 1$):

$$
K_a = \frac{(C_2\alpha + C_1)(C_2\alpha)}{C_2(1 - \alpha)} \approx (C_2\alpha + C_1)\alpha
$$

The total hydrogen ion concentration from both acids is:

$$
[\text{H}^+] = C_1 + C_2\alpha
$$

- **First approximation:** Often $C_2\alpha \ll C_1$, so we can neglect $\text{H}^+$ from the weak acid and take $[\text{H}^+] \approx C_1$ to get the pH from the strong acid alone.
- **Water contribution rule:** If total $[\text{H}^+]$ from the acids is greater than $10^{-6}\text{ M}$, the $\text{H}^+$ contribution from water can be neglected. If total $[\text{H}^+]$ is less than $10^{-6}\text{ M}$, water's contribution must also be included.

---

### Example 7: Mixture of $0.1\text{ M HCl}$ and $0.1\text{ M H}_2\text{S}$

Calculate $\text{pH}$, $[\text{HS}^-]$, $[\text{S}^{2-}]$, $[\text{Cl}^-]$, $\alpha_1$, and $\alpha_2$ in a solution that is $0.1\text{ M HCl}$ and $0.1\text{ M H}_2\text{S}$, given $K_{a1}(\text{H}_2\text{S}) = 10^{-7}$ and $K_{a2}(\text{H}_2\text{S}) = 10^{-14}$.

**Idea / Strategy:** $\text{HCl}$ is a strong acid that sets $[\text{H}^+] = 0.1\text{ M}$ (so $\text{pH} = 1$). Use this fixed $[\text{H}^+]$ to find the suppressed degrees of dissociation $\alpha_1$ and $\alpha_2$ of $\text{H}_2\text{S}$ step by step.

1. **pH and $[\text{Cl}^-]$:**
   Since $\text{HCl}$ dissociates completely, $[\text{Cl}^-] = 0.1\text{ M}$ and nearly all $\text{H}^+$ comes from $\text{HCl}$, giving $[\text{H}^+] \approx 0.1 = 10^{-1}\text{ M}$ and $\text{pH} = 1$.

2. **First dissociation of $\text{H}_2\text{S}$ ($\text{H}_2\text{S} \rightleftharpoons \text{H}^+ + \text{HS}^-$):**
   At equilibrium with $C = 0.1\text{ M}$:
   - $[\text{H}_2\text{S}] = C(1 - \alpha_1)$
   - $[\text{HS}^-] = C\alpha_1 = 0.1\alpha_1$
   - $[\text{H}^+] = 10^{-1}\text{ M}$

   

$$
K_{a1} = \frac{C\alpha_1 \times 10^{-1}}{C(1 - \alpha_1)} \implies 10^{-7} = \alpha_1 \times 10^{-1} \implies \alpha_1 = 10^{-6}
$$

   Therefore:

   

$$
[\text{HS}^-] = C\alpha_1(1 - \alpha_2) \approx C\alpha_1 = 10^{-1} \times 10^{-6} = 10^{-7}\text{ M}
$$

3. **Second dissociation of $\text{H}_2\text{S}$ ($\text{HS}^- \rightleftharpoons \text{S}^{2-} + \text{H}^+$):**
   At equilibrium:
   - $[\text{HS}^-] = C\alpha_1(1 - \alpha_2)$
   - $[\text{S}^{2-}] = C\alpha_1\alpha_2$
   - $[\text{H}^+] = 0.1\text{ M}$

   

$$
K_{a2} = \frac{(C\alpha_1\alpha_2)(0.1)}{C\alpha_1(1 - \alpha_2)} \implies 10^{-14} = 0.1 \times \alpha_2 \implies \alpha_2 = 10^{-13}
$$

   Therefore:

   

$$
[\text{S}^{2-}] = C\alpha_1\alpha_2 = 10^{-1} \times 10^{-6} \times 10^{-13} = 10^{-20}\text{ M}
$$

---

## pH of a Mixture of Two Weak Acids

### Intuition

When two monoprotic weak acids $\text{HA}_1$ and $\text{HA}_2$ share the same beaker, both dissociate partially and both contribute $\text{H}^+$ to the same pool. Each acid's $\text{H}^+$ ions suppress the other, so we solve both equilibria simultaneously using the shared $[\text{H}^+]$.

### Derivation

Let the final concentrations of $\text{HA}_1$ and $\text{HA}_2$ in the mixture be $C_1$ and $C_2$, with degrees of dissociation $\alpha_1$ and $\alpha_2$:

| Acid | Equilibrium | $[\text{Acid}]$ at eq. | $[\text{H}^+]$ at eq. | $[\text{Anion}]$ at eq. |
| :--- | :--- | :--- | :--- | :--- |
| $\text{HA}_1$ | $\text{HA}_1 \rightleftharpoons \text{H}^+ + \text{A}_1^-$ | $C_1(1 - \alpha_1)$ | $C_1\alpha_1 + C_2\alpha_2$ | $C_1\alpha_1$ |
| $\text{HA}_2$ | $\text{HA}_2 \rightleftharpoons \text{H}^+ + \text{A}_2^-$ | $C_2(1 - \alpha_2)$ | $C_1\alpha_1 + C_2\alpha_2$ | $C_2\alpha_2$ |

Assuming $\alpha_1, \alpha_2 \ll 1$ (so $1 - \alpha_1 \approx 1$ and $1 - \alpha_2 \approx 1$):

$$
K_{a1} = \frac{C_1\alpha_1(C_1\alpha_1 + C_2\alpha_2)}{C_1(1 - \alpha_1)} \approx (C_1\alpha_1 + C_2\alpha_2)\alpha_1
$$

$$
K_{a2} = \frac{C_2\alpha_2(C_1\alpha_1 + C_2\alpha_2)}{C_2(1 - \alpha_2)} \approx (C_1\alpha_1 + C_2\alpha_2)\alpha_2
$$

Dividing the two equations shows that the ratio of degrees of dissociation equals the ratio of acid strengths:

$$
\frac{K_{a1}}{K_{a2}} = \frac{\alpha_1}{\alpha_2}
$$

Now multiply $K_{a1}$ by $C_1$ and $K_{a2}$ by $C_2$ and add them together:

$$
K_{a1}C_1 + K_{a2}C_2 = (C_1\alpha_1 + C_2\alpha_2)(C_1\alpha_1 + C_2\alpha_2) = [\text{H}^+]^2
$$

Taking the square root gives the master formula for a mixture of two weak acids:

$$
[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}
$$

**Special case:** If $K_{a1} \gg K_{a2}$ (one acid is much stronger than the other, assuming comparable concentrations), the contribution from the weaker acid can be neglected:

$$
[\text{H}^+] = C_1\alpha_1 + C_2\alpha_2 \approx C_1\alpha_1
$$

---

### Example 8: Mixing $\text{HOCl}$ and $\text{CH}_3\text{COOH}$

Calculate $\text{pH}$, $[\text{OH}^-]$, $[\text{OCl}^-]$, and $[\text{CH}_3\text{COO}^-]$ in a mixture of $\text{HOCl}$ ($K_{a1} = 2 \times 10^{-4}$) and $\text{CH}_3\text{COOH}$ ($K_{a2} = 2 \times 10^{-5}$) where $C_1 = 0.01\text{ M}$ and $C_2 = 0.1\text{ M}$.

**Idea / Strategy:** First find total $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$. Then use $[\text{H}^+]$ to find $\alpha_1 = \frac{K_{a1}}{[\text{H}^+]}$ and $\alpha_2 = \frac{K_{a2}}{[\text{H}^+]}$, which immediately give the conjugate base concentrations.

1. **Calculate $[\text{H}^+]$ and $\text{pH}$:**

$$
[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2} = \sqrt{(2 \times 10^{-4} \times 0.01) + (2 \times 10^{-5} \times 0.1)}
$$

$$
[\text{H}^+] = \sqrt{2 \times 10^{-6} + 2 \times 10^{-6}} = \sqrt{4 \times 10^{-6}} = 2 \times 10^{-3}\text{ M}
$$

$$
\text{pH} = -\log(2 \times 10^{-3}) = 3 - \log 2 = 3 - 0.3010 = 2.69
$$

2. **Calculate degrees of dissociation:**

$$
\alpha_1 = \frac{K_{a1}}{[\text{H}^+]} = \frac{2 \times 10^{-4}}{2 \times 10^{-3}} = 10^{-1}, \qquad \alpha_2 = \frac{K_{a2}}{[\text{H}^+]} = \frac{2 \times 10^{-5}}{2 \times 10^{-3}} = 10^{-2}
$$

3. **Calculate ion and molecule concentrations:**

$$
[\text{OCl}^-] = C_1\alpha_1 = 0.01 \times 10^{-1} = 1 \times 10^{-3}\text{ M}
$$

$$
[\text{CH}_3\text{COO}^-] = C_2\alpha_2 = 0.1 \times 10^{-2} = 1 \times 10^{-3}\text{ M}
$$

$$
[\text{OH}^-] = \frac{K_w}{[\text{H}^+]} = \frac{10^{-14}}{2 \times 10^{-3}} = 0.5 \times 10^{-11} = 5 \times 10^{-12}\text{ M}
$$

*(Also, $[\text{HOCl}] = 10^{-2}(1 - 0.1) = 9 \times 10^{-3}\text{ M}$ and $[\text{CH}_3\text{COOH}] = 10^{-1}(1 - 0.01) \approx 10^{-1}\text{ M}$.)*

---

## pH of a Polyprotic (Diprotic) Weak Acid

### Intuition

A **diprotic acid** $\text{H}_2\text{A}$ can donate two protons per molecule in water, one after the other. The first proton leaves from a neutral molecule ($\text{H}_2\text{A}$), whereas the second proton must leave from a negatively charged ion ($\text{HA}^-$). Pulling a positive $\text{H}^+$ away from a negative ion is much harder, so $K_{a2}$ is almost always much smaller than $K_{a1}$ ($K_{a2} \ll K_{a1}$).

### Two-Step Equilibria and Exact Expressions

Consider a weak diprotic acid $\text{H}_2\text{A}$ of initial concentration $c\text{ M}$:
- Let $\alpha_1$ be the degree of ionization of $\text{H}_2\text{A}$ (in the presence of $\text{HA}^-$), with first ionization constant $K_{a1}$.
- Let $\alpha_2$ be the degree of ionization of $\text{HA}^-$ (in the presence of $\text{H}_2\text{A}$), with second ionization constant $K_{a2}$.

| Step | Equilibrium | $[\text{Acid}]$ at eq. | $[\text{Conjugate Base}]$ at eq. | Total $[\text{H}_3\text{O}^+]_T$ |
| :--- | :--- | :--- | :--- | :--- |
| Step I | $\text{H}_2\text{A} + \text{H}_2\text{O} \rightleftharpoons \text{HA}^- + \text{H}_3\text{O}^+$ | $c(1 - \alpha_1)$ | $c\alpha_1(1 - \alpha_2)$ | $c\alpha_1 + c\alpha_1\alpha_2$ |
| Step II | $\text{HA}^- + \text{H}_2\text{O} \rightleftharpoons \text{A}^{2-} + \text{H}_3\text{O}^+$ | $c\alpha_1(1 - \alpha_2)$ | $c\alpha_1\alpha_2$ | $c\alpha_1 + c\alpha_1\alpha_2$ |

Writing the exact equilibrium constant expressions:

$$K_{a1} = \frac{[\text{H}_3\text{O}^+][\text{HA}^-]}{[\text{H}_2\text{A}]} = \frac{(c\alpha_1 + c\alpha_1\alpha_2)[c\alpha_1(1 - \alpha_2)]}{c(1 - \alpha_1)} = \frac{[c\alpha_1(1 + \alpha_2)][\alpha_1(1 - \alpha_2)]}{1 - \alpha_1}$$

$$K_{a2} = \frac{[\text{H}_3\text{O}^+][\text{A}^{2-}]}{[\text{HA}^-]} = \frac{(c\alpha_1 + c\alpha_1\alpha_2)(c\alpha_1\alpha_2)}{c\alpha_1(1 - \alpha_2)} = \frac{[c\alpha_1(1 + \alpha_2)]\alpha_2}{1 - \alpha_2}$$

Knowing $K_{a1}$, $K_{a2}$, and $c$, one can solve these two equations for $\alpha_1$ and $\alpha_2$, and compute the total hydronium concentration:

$$[\text{H}_3\text{O}^+]_T = c\alpha_1 + c\alpha_1\alpha_2$$

- If $[\text{H}_3\text{O}^+]_T < 10^{-6}\text{ M}$, add the $\text{H}_3\text{O}^+$ contribution from water.
- If $[\text{H}_3\text{O}^+]_T > 10^{-6}\text{ M}$, ignore water's contribution.

### First-Step Approximation ($K_{a2} \ll K_{a1}$)

For typical diprotic (and polyprotic) weak acids, $K_{a2} \ll K_{a1}$ and $\alpha_2$ is even smaller than $\alpha_1$. Therefore, $1 - \alpha_2 \approx 1$ and $1 + \alpha_2 \approx 1$, which reduces the $K_{a1}$ equation to:

$$K_{a1} = \frac{c\alpha_1^2}{1 - \alpha_1}$$

This is identical to the formula for a **monoprotic weak acid**! Thus, provided $K_{a2} \ll K_{a1}$, you can calculate $[\text{H}_3\text{O}^+]$ and pH from the **first dissociation step alone**.

---

## Isohydric Solutions

### Intuition and Definition

Two solutions are called **isohydric solutions** if they already contain the **same concentration of the common ion** (such as $\text{H}^+$ for two acids). Because their $[\text{H}^+]$ values are already identical before mixing, pouring them together does not change $[\text{H}^+]$, so **no change occurs in the degree of dissociation of either electrolyte**.

### Condition for Isohydric Weak Acids

Consider two weak monoprotic acids $\text{HA}_1$ (concentration $C_1$, constant $K_{a1}$) and $\text{HA}_2$ (concentration $C_2$, constant $K_{a2}$) that obey the small-$\alpha$ approximation:

$$[\text{H}^+]_1 = \sqrt{K_{a1}C_1}, \qquad [\text{H}^+]_2 = \sqrt{K_{a2}C_2}$$

Setting $[\text{H}^+]_1 = [\text{H}^+]_2$ gives the isohydric condition:

$$K_{a1}C_1 = K_{a2}C_2 \quad \text{or} \quad \frac{K_{a1}}{K_{a2}} = \frac{C_2}{C_1}$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Ostwald's Dilution Law | $K_a = \frac{C\alpha^2}{1 - \alpha}$ | Exact relation for weak acid ($C$ in $\text{M}$, $\alpha$ unitless) |
| Degree of dissociation (approx.) | $\alpha = \sqrt{\frac{K_a}{C}}$ | Valid only when $\alpha < 0.1$ ($10\%$) |
| $[\text{H}^+]$ and pH (weak acid, approx.) | $[\text{H}^+] = \sqrt{K_a C}$, $\text{pH} = \frac{1}{2}(\text{p}K_a - \log C)$ | $[\text{H}^+]$ in $\text{M}$ ($\text{mol/L}$); valid for $\alpha < 0.1$ |
| $[\text{OH}^-]$ and pOH (weak base, approx.) | $[\text{OH}^-] = \sqrt{K_b C}$, $\text{pOH} = \frac{1}{2}(\text{p}K_b - \log C)$ | $[\text{OH}^-]$ in $\text{M}$; $\text{pH} = 14 - \text{pOH}$ at $25^\circ\text{C}$ |
| Weak acid + strong acid ($C_1$ SA, $C_2$ WA) | $K_a \approx (C_2\alpha + C_1)\alpha$, $[\text{H}^+] = C_1 + C_2\alpha$ | Common ion suppresses WA; include water if $[\text{H}^+] < 10^{-6}\text{ M}$ |
| Mixture of two weak acids | $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$, $\frac{K_{a1}}{K_{a2}} = \frac{\alpha_1}{\alpha_2}$ | $C_1, C_2$ are final concentrations in the mixture ($\text{M}$) |
| Diprotic weak acid (exact) | $[\text{H}_3\text{O}^+]_T = c\alpha_1 + c\alpha_1\alpha_2$ | Reduces to $K_{a1} = \frac{c\alpha_1^2}{1 - \alpha_1}$ when $K_{a2} \ll K_{a1}$ |
| Isohydric weak acids | $K_{a1}C_1 = K_{a2}C_2$ or $\frac{K_{a1}}{K_{a2}} = \frac{C_2}{C_1}$ | Equal $[\text{H}^+]$; no change in $\alpha$ upon mixing |

---

## Common Mistakes and JEE Traps

1. **Blindly using $\alpha = \sqrt{K_a / C}$ when $\alpha \ge 0.1$**
   - *Wrong:* Using $[\text{H}^+] = \sqrt{2 \times 10^{-5} \times 10^{-6}}$ for $10^{-6}\text{ M CH}_3\text{COOH}$, which gives $\alpha = \sqrt{20} > 1$.
   - *Right:* Always check $\sqrt{K_a / C} < 0.1$. If $\alpha \ge 0.1$, solve the exact quadratic $C\alpha^2 + K_a\alpha - K_a = 0$.

2. **Forgetting to convert $\text{pOH}$ to $\text{pH}$ for a weak base**
   - *Wrong:* Computing $\frac{1}{2}(\text{p}K_b - \log C)$ and reporting that number directly as $\text{pH}$.
   - *Right:* $\frac{1}{2}(\text{p}K_b - \log C)$ gives $\text{pOH}$; always subtract from $14$ at $25^\circ\text{C}$ ($\text{pH} = 14 - \text{pOH}$).

3. **Adding independent $[\text{H}^+]$ values when mixing two weak acids**
   - *Wrong:* Calculating $[\text{H}^+] = \sqrt{K_{a1}C_1} + \sqrt{K_{a2}C_2}$.
   - *Right:* Each acid suppresses the other's dissociation; combine them under one square root as $[\text{H}^+] = \sqrt{K_{a1}C_1 + K_{a2}C_2}$.

4. **Using $\alpha_1$ and $\alpha_2$ of a pure diprotic acid when a strong acid is present**
   - *Wrong:* Computing $\alpha_1 = \sqrt{K_{a1}/c}$ for $\text{H}_2\text{S}$ when $0.1\text{ M HCl}$ is also in the solution.
   - *Right:* In a mixture with a strong acid, $[\text{H}^+]$ is fixed by the strong acid ($0.1\text{ M}$), which suppresses both steps of $\text{H}_2\text{S}$ dramatically.

---

## Quick Check (Try It Yourself)

1. A $0.01\text{ M}$ solution of a monoprotic weak acid $\text{HA}$ has $K_a = 1 \times 10^{-6}$. Can you use the approximation $\alpha = \sqrt{K_a / C}$? What is the pH of the solution?

<details>
<summary>Show Answer & Explanation</summary>

First, test the approximation:

$$\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{1 \times 10^{-6}}{10^{-2}}} = \sqrt{10^{-4}} = 10^{-2} = 0.01$$

Since $\alpha = 0.01 < 0.1$ ($1\% < 10\%$), the approximation is valid.

$$[\text{H}^+] = \sqrt{K_a C} = \sqrt{10^{-6} \times 10^{-2}} = 10^{-4}\text{ M} \implies \text{pH} = 4$$

</details>

2. Two weak monoprotic acids $\text{HA}_1$ ($K_{a1} = 4 \times 10^{-5}$) and $\text{HA}_2$ ($K_{a2} = 1 \times 10^{-5}$) form isohydric solutions. If the concentration of $\text{HA}_1$ is $C_1 = 0.05\text{ M}$, what is the concentration $C_2$ of $\text{HA}_2$?

<details>
<summary>Show Answer & Explanation</summary>

For isohydric weak acids, $K_{a1}C_1 = K_{a2}C_2$:

$$C_2 = \frac{K_{a1}C_1}{K_{a2}} = \frac{(4 \times 10^{-5})(0.05)}{1 \times 10^{-5}} = 0.20\text{ M}$$

</details>

3. For a $0.1\text{ M}$ solution of a diprotic weak acid $\text{H}_2\text{A}$ with $K_{a1} = 10^{-5}$ and $K_{a2} = 10^{-11}$, find the approximate pH.

<details>
<summary>Show Answer & Explanation</summary>

Since $K_{a2} \ll K_{a1}$, we can calculate $[\text{H}_3\text{O}^+]$ from the first dissociation step alone:

$$[\text{H}_3\text{O}^+] \approx \sqrt{K_{a1} c} = \sqrt{10^{-5} \times 0.1} = \sqrt{10^{-6}} = 10^{-3}\text{ M}$$

$$\text{pH} = -\log(10^{-3}) = 3$$

</details>

