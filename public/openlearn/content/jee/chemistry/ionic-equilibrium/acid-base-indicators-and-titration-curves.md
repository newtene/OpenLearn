## Introduction

Imagine you are baking and need to add just enough lemon juice to neutralize baking soda in a batter. If you add too little, the reaction is incomplete; if you add too much, the mixture turns sour. In a chemistry laboratory, an **acid-base titration** faces the exact same challenge: both the acid (like $\text{HCl}$) and the base (like $\text{NaOH}$) are colourless aqueous solutions, so you cannot see with the naked eye when the reaction has finished.

An **acid-base indicator** acts like a molecular traffic light. Added in just a drop or two, it changes colour sharply right as the reaction reaches completion, signalling the exact moment to stop adding titrant. Understanding how indicators work and how pH changes during different types of titrations lets you pick the right indicator for any acid-base reaction and avoid major experimental errors.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Calculating $\text{pH}$ and $\text{pOH}$ for strong acids, strong bases, and weak acids/bases
- The Henderson-Hasselbalch equation for buffer solutions
- Salt hydrolysis (acidic, basic, and neutral salts)

---

## Equivalence Point, End Point, and Acid-Base Indicators

When you slowly add a base from a burette into an acid in a flask (or vice versa), two distinct milestones occur:

1. **Equivalence Point:** The exact theoretical stage of the titration where a complete stoichiometric reaction occurs between the acid and the base meaning the equivalents (or milliequivalents) of acid equal the equivalents of base.
2. **End Point:** The observable experimental stage of the titration where a sudden change in the colour of the solution is seen.

An **indicator** is a substance that produces a sudden colour change at the end point (or neutral point) of an acid-base titration. A perfect indicator changes colour at the exact instant the reaction is complete, making the end point coincide with the equivalence point.

At the end point of a titration between two solutions, the normality-volume relation holds:

$$
N_1 V_1 = N_2 V_2
$$

where $N_1$ and $V_1$ are the normality and volume of the first solution, and $N_2$ and $V_2$ are the normality and volume of the second solution.

---

## How Indicators Work: Indicator Equilibrium and pH Range

Why does an indicator change colour when the $\text{pH}$ changes? All acid-base indicators are either **weak organic acids** or **weak organic bases** whose unionised form and ionised form have different colours. As the $\text{pH}$ of the solution shifts, the equilibrium between these two forms shifts, changing the dominant colour we see.

### Weak Organic Acid Indicator ($\text{HA}$ or $\text{HIn}$)

Consider a weak organic acid indicator $\text{HA}$, where the unionised molecule $\text{HA}$ has colour $X$ and its conjugate base ion $\text{A}^-$ has colour $Y$:

$$
\text{HA (colour } X\text{)} \rightleftharpoons \text{A}^-\text{ (colour } Y\text{)} + \text{H}^+
$$

Its dissociation (ionisation) constant is:

$$
K_a = K_{\text{In}} = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}
$$

Taking the negative logarithm on both sides gives the Henderson-Hasselbalch form for the indicator:

$$
\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{A}^-]}{[\text{HA}]}
$$

### The 10x Concentration Ratio Criterion and pH Range

Our eyes cannot detect a tiny trace of a second colour against a dominant one. A mixture of two colours is perceived as a **single colour** when the concentration of one form is **10 times or more** than that of the other (this factor of 10 is a flexible rule of thumb):

1. **Only colour $Y$ (basic/ionised form) is visible** when $\frac{[\text{A}^-]}{[\text{HA}]} \ge 10$:

$$
\text{pH} \ge \text{p}K_{\text{In}} + \log(10) = \text{p}K_{\text{In}} + 1
$$

2. **Only colour $X$ (acidic/unionised form) is visible** when $\frac{[\text{A}^-]}{[\text{HA}]} \le \frac{1}{10}$:

$$
\text{pH} \le \text{p}K_{\text{In}} + \log\left(\frac{1}{10}\right) = \text{p}K_{\text{In}} - 1
$$

The $\text{pH}$ interval between these two boundaries below which the solution appears purely in the acidic colour and above which it appears purely in the basic colour is called the **pH range of the indicator**:

$$
\text{pH range} = \text{p}K_{\text{In}} - 1 \text{ to } \text{p}K_{\text{In}} + 1
$$

### Weak Organic Base Indicator ($\text{BOH}$)

If the indicator is a weak organic base $\text{BOH}$:

$$
\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-
$$

the same 10x ratio criterion applies in terms of $\text{pOH}$:

$$
\text{pOH} = \text{p}K_b + \log\frac{[\text{B}^+]}{[\text{BOH}]}
$$

So its $\text{pOH}$ transition range is $\text{p}K_b - 1$ to $\text{p}K_b + 1$, which you convert to a $\text{pH}$ range using $\text{pH} = 14 - \text{pOH}$ (at $25^\circ\text{C}$).

---

## Common Acid-Base Indicators

Different indicators change colour in different $\text{pH}$ windows depending on their $\text{p}K_a$ (or $\text{p}K_{\text{In}}$) values. The table below summarizes five standard indicators and their transition ranges.

![Chart showing pH transition ranges and colour changes of common acid-base indicators](assets/acid-base-indicators.webp)
*Figure: Comparison of pH transition ranges and colour changes for common acid-base indicators.*

| Indicator | pH Range | Colour Change (Acidic to Basic) | $\text{p}K_a$ |
| :--- | :--- | :--- | :--- |
| Methyl orange | $3.2 - 4.5$ | Pink to yellow | $3.7$ |
| Methyl red | $4.4 - 6.5$ | Red to yellow | $5.1$ |
| Litmus | $5.5 - 7.5$ | Red to blue | $7.0$ |
| Phenol red | $6.8 - 8.4$ | Yellow to red | $7.8$ |
| Phenolphthalein | $8.3 - 10.5$ | Colourless to pink | $9.6$ |

---

## Titration Curves and Choosing a Suitable Indicator

A **titration curve** is a plot of solution $\text{pH}$ against the volume of titrant (base or acid) added. For an indicator to work reliably, its **entire $\text{pH}$ range must lie within the steep vertical jump** of the titration curve around the equivalence point. That way, a single drop of titrant swings the $\text{pH}$ across the indicator's entire transition window and triggers an instantaneous colour change.

```mermaid
flowchart TD
    A["Check Acid-Base Titration Type"] --> B["Strong Acid vs Strong Base"]
    A --> C["Strong Acid vs Weak Base"]
    A --> D["Weak Acid vs Strong Base"]
    A --> E["Weak Acid vs Weak Base"]
    B --> B1["Sharp jump: pH 3.5 to 10\nUse Phenolphthalein, Methyl orange, or Bromothymol blue"]
    C --> C1["Sharp jump: pH 3.5 to 7.0\nUse Methyl orange, Methyl red, or Bromocresol green\n(Phenolphthalein unsuitable)"]
    D --> D1["Sharp jump: pH 7.0 to 10.6\nUse Phenolphthalein\n(Methyl orange unsuitable)"]
    E --> E1["No sharp jump\nNo suitable indicator"]
```

### (A) Strong Acid vs Strong Base ($\text{HCl}$ vs $\text{NaOH}$)

Consider titrating $50\text{ cm}^3$ of $0.1\text{ M HCl}$ with $0.1\text{ M NaOH}$:

$$
\text{NaOH(aq)} + \text{HCl(aq)} \longrightarrow \text{NaCl(aq)} + \text{H}_2\text{O(l)}
$$

- **Initial pH:** A $0.1\text{ M}$ solution of $\text{HCl}$ starts at $\text{pH} = 1$.
- **Before the equivalence point:** As $\text{NaOH}$ is added, $\text{pH}$ rises slowly at first. When $49.8\text{ cm}^3$ of $0.1\text{ M NaOH}$ has been added, $\text{pH}$ is $3.7$.
- **At the equivalence point:** The $\text{pH}$ jumps sharply from about $3.5$ to $10$ after adding just $50.1\text{ cm}^3$ of $\text{NaOH}$, the $\text{pH}$ reaches $10$.
- **Suitable indicators:** Any indicator whose $\text{pH}$ range falls between $3.5$ and $10$ works well. Therefore, **phenolphthalein**, **methyl orange**, or **bromothymol blue** can be used.

### (B) Strong Acid vs Weak Base ($\text{HCl}$ vs $\text{NH}_4\text{OH}$)

Consider titrating $50\text{ cm}^3$ of $0.1\text{ M HCl}$ with $0.1\text{ M NH}_3$ ($\text{NH}_4\text{OH}$):

![Titration curve of a weak base with a strong acid showing the equivalence point below pH 7](assets/titration-weakbase-strongacid.webp)
*Figure: Titration curve for a weak base titrated with a strong acid, with the steep pH jump occurring in the acidic region.*

$$
\text{HCl(aq)} + \text{NH}_4\text{OH(aq)} \longrightarrow \text{NH}_4\text{Cl(aq)} + \text{H}_2\text{O(l)}
$$

- **At the equivalence point:** Because $\text{NH}_4\text{Cl}$ is a salt of a strong acid and a weak base, its hydrolysis makes the equivalence-point solution acidic ($\text{pH} < 7$). The $\text{pH}$ changes rapidly from **$3.5$ to $7.0$**.
- **Suitable indicators:** **Methyl orange**, **methyl red**, and **bromocresol green** are suitable because their ranges lie within $3.5 - 7.0$.
- **Unsuitable indicator:** **Phenolphthalein** ($8.3 - 10.5$) is unsuitable because its $\text{pH}$ range lies completely outside the vertical portion of the curve.

### (C) Weak Acid vs Strong Base ($\text{CH}_3\text{COOH}$ vs $\text{NaOH}$)

Consider titrating $50\text{ cm}^3$ of $0.1\text{ M CH}_3\text{COOH}$ with $0.1\text{ M NaOH}$:

![Titration curve of a weak acid with a strong base showing buffer region and basic equivalence point](assets/titration-weakacid-strongbase.webp)
*Figure: Titration curve of a weak acid with a strong base, showing the buffer region and equivalence point in the basic pH range.*

$$
\text{CH}_3\text{COOH(aq)} + \text{NaOH(aq)} \longrightarrow \text{CH}_3\text{COONa(aq)} + \text{H}_2\text{O(l)}
$$

- **At the equivalence point:** $\text{CH}_3\text{COONa}$ hydrolyses to produce a basic solution ($\text{pH} > 7$). The vertical portion of the curve lies between **$\text{pH } 7$ and $10.6$**.
- **Suitable indicator:** **Phenolphthalein** ($8.3 - 10.5$) is suitable.
- **Unsuitable indicator:** **Methyl orange** ($3.2 - 4.5$) is unsuitable because its $\text{pH}$ range falls on the flat buffer portion of the curve well before the equivalence point.

### (D) Weak Acid vs Weak Base ($\text{CH}_3\text{COOH}$ vs $\text{NH}_4\text{OH}$)

Consider titrating $50\text{ cm}^3$ of $0.1\text{ M CH}_3\text{COOH}$ with $0.1\text{ M NH}_3$ ($\text{NH}_4\text{OH}$):

$$
\text{CH}_3\text{COOH(aq)} + \text{NH}_4\text{OH(aq)} \longrightarrow \text{CH}_3\text{COONH}_4\text{(aq)} + \text{H}_2\text{O(l)}
$$

- **At the equivalence point:** There is **no sharp increase in pH** at the equivalence point the curve slopes gradually throughout.
- **Suitable indicator:** **No indicator is suitable** for this type of titration.

---

## Titration of a Polyprotic Acid vs Strong Base ($\text{H}_3\text{PO}_4$ vs $\text{NaOH}$)

A triprotic acid like phosphoric acid ($\text{H}_3\text{PO}_4$) loses its three protons one by one in three distinct stages. As a result, its titration curve against a strong base ($\text{NaOH}$) shows **three buffer regions** separated by **three equivalence points**!

Let us track the $\text{pH}$ step by step when titrating **$50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$** ($50 \times 0.1 = 5\text{ mmol}$) with **$0.1\text{ M NaOH}$**, given:

$$
\text{p}K_{a1} = 3, \quad \text{p}K_{a2} = 7, \quad \text{p}K_{a3} = 11
$$

### At $0\text{ mL NaOH}$ (Initial Weak Acid)

Only $0.1\text{ M H}_3\text{PO}_4$ is present. Using the weak-acid approximation with $\text{p}K_{a1}$:

$$
\text{pH} = \frac{1}{2}(\text{p}K_{a1} - \log C) = \frac{1}{2}(3 - \log 0.1) = \frac{1}{2}(3 + 1) = 2
$$

### At $25\text{ mL NaOH}$ (First Buffer Region, Half-Equivalence)

$25\text{ mL} \times 0.1\text{ M} = 2.5\text{ mmol NaOH}$ reacts with $5\text{ mmol H}_3\text{PO}_4$:

$$
\text{H}_3\text{PO}_4 + \text{NaOH} \longrightarrow \text{NaH}_2\text{PO}_4 + \text{H}_2\text{O}
$$

After reaction, $2.5\text{ mmol H}_3\text{PO}_4$ and $2.5\text{ mmol NaH}_2\text{PO}_4$ remain. This is an equimolar acidic buffer:

$$
\text{pH} = \text{p}K_{a1} + \log\frac{2.5}{2.5} = \text{p}K_{a1} + \log(1) = 3
$$

### At $50\text{ mL NaOH}$ (1st Equivalence Point)

$5\text{ mmol NaOH}$ completely converts $\text{H}_3\text{PO}_4$ into $\text{NaH}_2\text{PO}_4$. The solution contains the **amphoteric species** $\text{H}_2\text{PO}_4^-$:

$$
\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2} = \frac{3 + 7}{2} = 5
$$

### At $75\text{ mL NaOH}$ (Second Buffer Region, Half-Equivalence)

After the 1st equivalence point, the extra $25\text{ mL}$ ($2.5\text{ mmol}$) of $\text{NaOH}$ converts half of the $5\text{ mmol NaH}_2\text{PO}_4$ into $\text{Na}_2\text{HPO}_4$:

$$
\text{NaH}_2\text{PO}_4 + \text{NaOH} \longrightarrow \text{Na}_2\text{HPO}_4 + \text{H}_2\text{O}
$$

This leaves $2.5\text{ mmol NaH}_2\text{PO}_4$ and $2.5\text{ mmol Na}_2\text{HPO}_4$:

$$
\text{pH} = \text{p}K_{a2} + \log\frac{1}{1} = 7
$$

### At $90\text{ mL NaOH}$ (Inside the Second Buffer Region)

Beyond the $50\text{ mL}$ needed for the 1st equivalence point, $40\text{ mL}$ ($4\text{ mmol}$) of $\text{NaOH}$ reacts with $5\text{ mmol NaH}_2\text{PO}_4$:

$$
\text{NaH}_2\text{PO}_4\text{ (5 mmol)} + \text{NaOH}\text{ (4 mmol)} \longrightarrow \text{Na}_2\text{HPO}_4\text{ (4 mmol)} + \text{H}_2\text{O}
$$

This leaves $1\text{ mmol NaH}_2\text{PO}_4$ and $4\text{ mmol Na}_2\text{HPO}_4$:

$$
\text{pH} = \text{p}K_{a2} + \log\frac{4}{1} = 7 + 0.6 = 7.6
$$

### At $100\text{ mL NaOH}$ (2nd Equivalence Point)

$10\text{ mmol NaOH}$ completely converts the acid into $\text{Na}_2\text{HPO}_4$. The solution contains the **amphoteric species** $\text{HPO}_4^{2-}$:

$$
\text{pH} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2} = \frac{7 + 11}{2} = 9
$$

### At $125\text{ mL NaOH}$ (Third Buffer Region, Half-Equivalence)

The extra $25\text{ mL}$ ($2.5\text{ mmol}$) of $\text{NaOH}$ converts half of the $5\text{ mmol Na}_2\text{HPO}_4$ into $\text{Na}_3\text{PO}_4$:

$$
\text{Na}_2\text{HPO}_4 + \text{NaOH} \longrightarrow \text{Na}_3\text{PO}_4 + \text{H}_2\text{O}
$$

This leaves $2.5\text{ mmol Na}_2\text{HPO}_4$ and $2.5\text{ mmol Na}_3\text{PO}_4$:

$$
\text{pH} = \text{p}K_{a3} + \log\frac{1}{1} = 11
$$

### At $150\text{ mL NaOH}$ (3rd Equivalence Point)

$15\text{ mmol NaOH}$ completely converts the acid into $5\text{ mmol Na}_3\text{PO}_4$ in a total volume of $50 + 150 = 200\text{ mL}$. Thus:

$$
[\text{Na}_3\text{PO}_4] = \frac{5}{200} = \frac{1}{40}\text{ M}
$$

Since $\text{Na}_3\text{PO}_4$ is a salt of weak acid ($\text{HPO}_4^{2-}$, $\text{p}K_{a3} = 11$) and strong base ($\text{NaOH}$):

$$
\text{pH} = \frac{1}{2}(\text{p}K_w + \text{p}K_{a3} + \log C) = \frac{1}{2}\left(14 + 11 + \log\frac{1}{40}\right) = \frac{1}{2}(14 + 11 - 2 + 0.4) = 11.7
$$

### At $200\text{ mL NaOH}$ (Excess Strong Base)

$20\text{ mmol NaOH}$ is added, leaving $5\text{ mmol}$ of excess $\text{NaOH}$ in a total volume of $50 + 200 = 250\text{ mL}$. In the presence of strong base $\text{NaOH}$, the hydrolysis of $\text{Na}_3\text{PO}_4$ can be neglected:

$$
[\text{NaOH}] = \frac{5}{250} = \frac{1}{50}\text{ M}
$$

$$
\text{pOH} = -\log\left(\frac{1}{50}\right) = 1.7 \implies \text{pH} = 14 - 1.7 = 12.3
$$

| Volume of $0.1\text{ M NaOH}$ (mL) | Dominant Species / Stage | pH |
| :--- | :--- | :--- |
| $0$ | Pure $\text{H}_3\text{PO}_4$ | $2.0$ |
| $25$ | Buffer: $\text{H}_3\text{PO}_4 / \text{H}_2\text{PO}_4^-$ ($1:1$) | $3.0$ |
| $50$ | 1st equivalence point ($\text{H}_2\text{PO}_4^-$) | $5.0$ |
| $75$ | Buffer: $\text{H}_2\text{PO}_4^- / \text{HPO}_4^{2-}$ ($1:1$) | $7.0$ |
| $90$ | Buffer: $\text{H}_2\text{PO}_4^- / \text{HPO}_4^{2-}$ ($1:4$) | $7.6$ |
| $100$ | 2nd equivalence point ($\text{HPO}_4^{2-}$) | $9.0$ |
| $125$ | Buffer: $\text{HPO}_4^{2-} / \text{PO}_4^{3-}$ ($1:1$) | $11.0$ |
| $150$ | 3rd equivalence point ($\text{PO}_4^{3-}$ hydrolysis) | $11.7$ |
| $200$ | Excess $\text{NaOH}$ | $12.3$ |

---

## Worked Examples

### Example 1: pH Range of a Basic Indicator

The dissociation constant of a basic indicator is $K_b = 2 \times 10^{-7}$. Calculate its $\text{pH}$ range.

**Idea / Strategy:** A basic indicator undergoes $\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-$, so its transition range is naturally centered at $\text{p}K_b$ on the **$\text{pOH}$ scale** ($\text{p}K_b \pm 1$). Find the $\text{pOH}$ range first, then convert both bounds to $\text{pH}$ using $\text{pH} = 14 - \text{pOH}$.

**Step 1: Calculate $\text{p}K_b$.**

$$
\text{p}K_b = -\log(2 \times 10^{-7}) = 7 - \log 2 = 7 - 0.3 = 6.7
$$

**Step 2: Find the $\text{pOH}$ range using the 10x ratio criterion.**

$$
\text{pOH range} = \text{p}K_b - 1 \text{ to } \text{p}K_b + 1 = 5.7 - 7.7
$$

**Step 3: Convert the $\text{pOH}$ range to the $\text{pH}$ range.**

$$
\text{pH} = 14 - \text{pOH}
$$

- Upper $\text{pOH} = 7.7 \implies \text{pH} = 14 - 7.7 = 6.3$
- Lower $\text{pOH} = 5.7 \implies \text{pH} = 14 - 5.7 = 8.3$

Therefore, the $\text{pH}$ range of the basic indicator is **$6.3 - 8.3$**.

---

### Example 2: Dissociation Constant and Single-Colour Ratio of an Acidic Indicator

The $\text{pH}$ range of an acidic indicator $\text{HIn}$ is $4.0 - 5.2$. Calculate its dissociation constant. Also calculate the concentration ratio required for the appearance of the solution in a single colour.

**Idea / Strategy:** The midpoint of an acidic indicator's $\text{pH}$ range equals $\text{p}K_{\text{In}}$, which immediately gives $K_{\text{In}}$. The half-width of the $\text{pH}$ range ($\Delta\text{pH}$) equals $\log\left(\frac{[\text{In}^-]}{[\text{HIn}]}\right)$ at the single-colour boundary.

**Step 1: Find $\text{p}K_{\text{In}}$ from the midpoint of the $\text{pH}$ range.**

$$
\text{p}K_{\text{In}} = \frac{4.0 + 5.2}{2} = 4.6
$$

**Step 2: Calculate the dissociation constant $K_{\text{In}}$.**

$$
K_{\text{In}} = 10^{-4.6} = 10^{0.4} \times 10^{-5} = 2.5 \times 10^{-5}
$$

**Step 3: Find the concentration ratio for single-colour appearance.**

At the upper boundary ($\text{pH} = 5.2$):

$$
\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{In}^-]}{[\text{HIn}]}
$$

$$
5.2 = 4.6 + \log\frac{[\text{In}^-]}{[\text{HIn}]} \implies \log\frac{[\text{In}^-]}{[\text{HIn}]} = 0.6
$$

$$
\frac{[\text{In}^-]}{[\text{HIn}]} = 10^{0.6} \approx 4
$$

Thus, the dissociation constant is **$2.5 \times 10^{-5}$**, and a concentration ratio of **$4$** (one form $4$ times the other) is needed for the solution to appear in a single colour.

---

### Example 3: Working pH and Percentage Basic Form of Bromophenol Blue

Bromophenol blue is an indicator with $K_a = 6.84 \times 10^{-6}$. At what $\text{pH}$ will it work as an indicator? Also report the percentage of this indicator in its basic form at a $\text{pH}$ of $5.84$.

**Idea / Strategy:** An indicator works best around its midpoint where the concentrations of its acidic and basic forms are equal ($[\text{HBPh}] = [\text{BPh}^-]$), which means $[\text{H}^+] = K_a$. For the second part, set the degree of dissociation of the indicator to $\alpha$ and substitute $[\text{H}^+] = 10^{-5.84}$ into the $K_a$ expression.

**Step 1: Find the working $\text{pH}$.**

$$
\text{HBPh} \rightleftharpoons \text{H}^+ + \text{BPh}^-
$$

$$
K_a = \frac{[\text{H}^+][\text{BPh}^-]}{[\text{HBPh}]}
$$

When $[\text{BPh}^-] = [\text{HBPh}]$, the indicator is right at its colour-change midpoint:

$$
[\text{H}^+] = K_a = 6.84 \times 10^{-6}\text{ M}
$$

$$
\text{pH} = -\log(6.84 \times 10^{-6}) = 6 - \log(6.84) = 5.165
$$

**Step 2: Calculate the percentage in the basic form ($\text{BPh}^-$) at $\text{pH} = 5.84$.**

At $\text{pH} = 5.84$:

$$
[\text{H}^+] = 10^{-5.84} = 1.44 \times 10^{-6}\text{ M}
$$

Let $C$ be the total indicator concentration and $\alpha$ be the fraction in the basic form ($\text{BPh}^-$):

$$
K_a = \frac{[\text{H}^+] \times C\alpha}{C(1 - \alpha)}
$$

$$
6.84 \times 10^{-6} = \frac{1.44 \times 10^{-6} \times \alpha}{1 - \alpha}
$$

$$
\frac{\alpha}{1 - \alpha} = \frac{6.84}{1.44} = 4.75 \implies \alpha = 0.83 \text{ (or } 83\%\text{)}
$$

Thus, bromophenol blue works around **$\text{pH} = 5.165$**, and **$83\%$** of the indicator is in its basic form at $\text{pH} = 5.84$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| End-point equivalence relation | $N_1 V_1 = N_2 V_2$ | Normality ($N$) and volume ($V$) of acid and base |
| Acidic indicator equilibrium | $\text{pH} = \text{p}K_{\text{In}} + \log\frac{[\text{A}^-]}{[\text{HA}]}$ | $\text{p}K_{\text{In}} = -\log K_{\text{In}}$ (dimensionless) |
| Indicator $\text{pH}$ range (10x rule) | $\text{p}K_{\text{In}} - 1 \text{ to } \text{p}K_{\text{In}} + 1$ | $\text{pH}$ window for colour transition |
| Basic indicator $\text{pOH}$ relation | $\text{pOH} = \text{p}K_b + \log\frac{[\text{B}^+]}{[\text{BOH}]}$ | Convert to $\text{pH}$ via $\text{pH} = 14 - \text{pOH}$ |
| Polyprotic half-equivalence $\text{pH}$ | $\text{pH} = \text{p}K_{ai}$ | At $i$-th half-equivalence point ($1:1$ buffer) |
| Polyprotic equivalence $\text{pH}$ (amphoteric) | $\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$ | At 1st (or 2nd, using $\text{p}K_{a2}, \text{p}K_{a3}$) equivalence point |

---

## Common Mistakes and JEE Traps

1. **Using phenolphthalein for strong acid vs weak base ($\text{HCl}$ vs $\text{NH}_4\text{OH}$):**
   - *Wrong:* Assuming phenolphthalein works for every titration involving a strong reagent.
   - *Right:* In $\text{HCl}$ vs $\text{NH}_4\text{OH}$, the vertical jump is $\text{pH } 3.5 - 7.0$, so phenolphthalein ($8.3 - 10.5$) lies outside the jump and fails; use **methyl orange** or **methyl red**.
2. **Using methyl orange for weak acid vs strong base ($\text{CH}_3\text{COOH}$ vs $\text{NaOH}$):**
   - *Wrong:* Choosing methyl orange because $\text{NaOH}$ is strong.
   - *Right:* The vertical jump is $\text{pH } 7.0 - 10.6$; methyl orange ($3.2 - 4.5$) falls on the flat buffer region, so use **phenolphthalein**.
3. **Forgetting to convert $\text{pOH}$ to $\text{pH}$ for a basic indicator:**
   - *Wrong:* Reporting $\text{p}K_b \pm 1$ directly as the $\text{pH}$ range.
   - *Right:* $\text{p}K_b \pm 1$ gives the **$\text{pOH}$ range**; always subtract from $14$ to get the $\text{pH}$ range.
4. **Treating the 3rd equivalence point of $\text{H}_3\text{PO}_4$ like an amphoteric species:**
   - *Wrong:* Averaging $\text{p}K_a$ values at the 3rd equivalence point ($150\text{ mL NaOH}$).
   - *Right:* At the 3rd equivalence point, $\text{PO}_4^{3-}$ is not amphoteric it is the anion of a weak acid-strong base salt ($\text{Na}_3\text{PO}_4$), so use $\text{pH} = \frac{1}{2}(\text{p}K_w + \text{p}K_{a3} + \log C)$.

---

## Quick Check (Try It Yourself)

1. Why is no acid-base indicator suitable for titrating $50\text{ cm}^3$ of $0.1\text{ M CH}_3\text{COOH}$ with $0.1\text{ M NH}_3$?

<details>
<summary>Show Answer & Explanation</summary>

Because both $\text{CH}_3\text{COOH}$ and $\text{NH}_4\text{OH}$ are weak, there is **no sharp increase in $\text{pH}$** at the equivalence point. Without a steep vertical jump, no indicator can undergo a sudden, complete colour change at the equivalence point.

</details>

2. An acidic indicator $\text{HIn}$ has $\text{p}K_{\text{In}} = 5.1$. Using the 10x concentration ratio criterion, what is its $\text{pH}$ range?

<details>
<summary>Show Answer & Explanation</summary>

By the 10x concentration ratio criterion, the $\text{pH}$ range is $\text{p}K_{\text{In}} - 1$ to $\text{p}K_{\text{In}} + 1$:

$$\text{pH range} = (5.1 - 1) \text{ to } (5.1 + 1) = 4.1 \text{ to } 6.1$$

</details>

3. In the titration of $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ ($\text{p}K_{a1} = 3$, $\text{p}K_{a2} = 7$, $\text{p}K_{a3} = 11$) with $0.1\text{ M NaOH}$, what is the $\text{pH}$ when $100\text{ mL}$ of $\text{NaOH}$ has been added?

<details>
<summary>Show Answer & Explanation</summary>

Adding $100\text{ mL}$ of $0.1\text{ M NaOH}$ ($10\text{ mmol}$) to $50\text{ mL}$ of $0.1\text{ M H}_3\text{PO}_4$ ($5\text{ mmol}$) reaches the **2nd equivalence point**, where the solution contains the amphoteric species $\text{HPO}_4^{2-}$:

$$\text{pH} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2} = \frac{7 + 11}{2} = 9$$

</details>

