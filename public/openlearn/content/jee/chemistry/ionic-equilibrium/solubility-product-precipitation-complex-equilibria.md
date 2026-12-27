## Introduction

Have you ever stirred table salt into a glass of water until no more will dissolve, leaving extra crystals sitting at the bottom? At that moment, the water is not "idle"   ions are continuously leaving the solid crystal and entering the water at the exact same rate that dissolved ions are returning to the solid. In chemistry, many important salts   such as silver chloride ($\text{AgCl}$), barium sulfate ($\text{BaSO}_4$), and calcium sulfate ($\text{CaSO}_4$)   dissolve only to a tiny extent, yet their slight solubility governs everything from kidney stone formation and water hardness to separating metal ions in a qualitative analysis lab.

Before diving in, make sure you are comfortable with writing equilibrium constants using the Law of Mass Action, applying Le-Chatelier's principle to predict equilibrium shifts, and working with molarity ($\text{mol L}^{-1}$ or $\text{mol dm}^{-3}$).

## Solubility and Factors Affecting It

At a constant temperature, **solubility ($s$)** is defined as the maximum number of moles of a solute that can be dissolved in a solvent to obtain $1\text{ L}$ of a saturated solution. A **saturated solution** is one that remains in contact with undissolved solute, meaning the solution holds the maximum amount of dissolved solute possible under those conditions.

Three main factors control how much of a substance dissolves:

1. **Temperature:** Changing the temperature alters the equilibrium between the solid and its dissolved ions, changing the solubility.
2. **Presence of a common ion:** Adding another electrolyte that shares an ion with the sparingly soluble salt suppresses its dissolution and decreases its solubility.
3. **Nature of the solvent:** A solvent with a higher dielectric constant ($\mu$) separates oppositely charged ions more effectively, increasing dissociation and solubility. For instance, water ($\text{H}_2\text{O}$, $\mu = 81$) and heavy water ($\text{D}_2\text{O}$, $\mu = 79$) strongly promote ionization, whereas nonpolar solvents like benzene ($\text{C}_6\text{H}_6$, $\mu = 2.5$) and carbon tetrachloride ($\text{CCl}_4$, $\mu = 0$) do not.

## Saturated Solutions and the Solubility Product ($K_{sp}$)

When a sparingly soluble salt such as $\text{AgCl}$ is placed in water, only a tiny fraction dissolves and dissociates into $\text{Ag}^+$ and $\text{Cl}^-$ ions, while most of the solid remains undissolved. In this saturated solution, a dynamic equilibrium is established between the undissolved solid and its aqueous ions.

### Deriving $K_{sp}$ for $\text{AgCl}$

Consider the dissolution equilibrium of solid silver chloride:

$$
\text{AgCl(s)} \rightleftharpoons \text{Ag}^+\text{(aq)} + \text{Cl}^-\text{(aq)}
$$

Applying the Law of Mass Action gives the equilibrium constant $K$:

$$
K = \frac{[\text{Ag}^+][\text{Cl}^-]}{[\text{AgCl}]}
$$

Because the concentration of an undissolved pure solid $[\text{AgCl}]$ is constant, we combine $K$ and $[\text{AgCl}]$ into a single constant called the **solubility product ($K_{sp}$)**:

$$
K_{sp} = K[\text{AgCl}] = [\text{Ag}^+][\text{Cl}^-]
$$

Thus, the **solubility product** is the product of the concentrations of the ions, each raised to a power equal to the number of ions produced by the dissociation of one formula unit of the electrolyte at a given temperature in a saturated solution.

### $K_{sp}$ Expressions for $\text{CaCl}_2$ and $\text{AlCl}_3$

For $\text{CaCl}_2$, each formula unit produces one $\text{Ca}^{2+}$ ion and two $\text{Cl}^-$ ions:

$$
\text{CaCl}_2\text{(s)} \rightleftharpoons \text{Ca}^{2+}\text{(aq)} + 2\text{Cl}^-\text{(aq)}
$$

$$
K_{sp} = [\text{Ca}^{2+}][\text{Cl}^-]^2
$$

For $\text{AlCl}_3$, each formula unit produces one $\text{Al}^{3+}$ ion and three $\text{Cl}^-$ ions:

$$
\text{AlCl}_3\text{(s)} \rightleftharpoons \text{Al}^{3+}\text{(aq)} + 3\text{Cl}^-\text{(aq)}
$$

$$
K_{sp} = [\text{Al}^{3+}][\text{Cl}^-]^3
$$

### General Salt $\text{A}_x\text{B}_y$ and Relation Between $K_{sp}$ and $s$

Suppose a general sparingly soluble salt $\text{A}_x\text{B}_y$ has molar solubility $s$ ($\text{mol L}^{-1}$). If $a$ moles of solid are initially placed in $1\text{ L}$ of water, $s$ moles dissolve at equilibrium, leaving $(a - s)$ moles of solid and producing $xs$ moles of $\text{A}^{+y}$ and $ys$ moles of $\text{B}^{-x}$:

$$
\text{A}_x\text{B}_y\text{(s)} \rightleftharpoons x\text{A}^{+y}\text{(aq)} + y\text{B}^{-x}\text{(aq)}
$$

The solubility product is:

$$
K_{sp} = [\text{A}^{+y}]^x [\text{B}^{-x}]^y
$$

Substituting the equilibrium concentrations $[\text{A}^{+y}] = xs$ and $[\text{B}^{-x}] = ys$:

$$
K_{sp} = (xs)^x (ys)^y = x^x y^y s^{x+y}
$$

## Applications of $K_{sp}$ to Find Solubility ($s$)

Using the general formula $K_{sp} = x^x y^y s^{x+y}$, we can immediately relate $K_{sp}$ and molar solubility $s$ for common salt types.

### $\text{AB}$ Type Salts (1:1, 2:2, or 3:3 Valency)

Examples include $\text{NaCl}$, $\text{BaSO}_4$, $\text{CH}_3\text{COONa}$, $\text{CaCO}_3$, $\text{NaCN}$, $\text{KCN}$, $\text{NH}_4\text{CN}$, and $\text{NH}_4\text{Cl}$. Here $x = 1$ and $y = 1$:

$$
\text{AB(s)} \rightleftharpoons \text{A}^+\text{(aq)} + \text{B}^-\text{(aq)}
$$

If $s$ moles per litre dissolve, $[\text{A}^+] = s$ and $[\text{B}^-] = s$, so:

$$
K_{sp} = s \times s = s^2 \implies s = \sqrt{K_{sp}}
$$

### $\text{AB}_2$ or $\text{A}_2\text{B}$ Type Salts (1:2 or 2:1 Valency)

Examples include $\text{CaCl}_2$, $\text{CaBr}_2$, $\text{K}_2\text{S}$, $(\text{NH}_4)_2\text{SO}_4$, $\text{K}_2\text{SO}_4$, and $\text{K}_2\text{CO}_3$. For $\text{AB}_2$, $x = 1$ and $y = 2$:

$$
\text{AB}_2\text{(s)} \rightleftharpoons \text{A}^{2+}\text{(aq)} + 2\text{B}^-\text{(aq)}
$$

At equilibrium, $[\text{A}^{2+}] = s$ and $[\text{B}^-] = 2s$, giving:

$$
K_{sp} = s \times (2s)^2 = 4s^3 \implies s = \left(\frac{K_{sp}}{4}\right)^{1/3}
$$

### Example 1: Finding $[\text{OH}^-]$ from $K_{sp}$ of $\text{M(OH)}_3$

**Idea / Strategy:** $\text{M(OH)}_3$ is an $\text{AB}_3$ type base ($x = 1, y = 3$). Express $K_{sp}$ in terms of its molar solubility $s$, solve for $s$, and then multiply by $3$ to get $[\text{OH}^-]$.

Write the dissociation equilibrium:

$$
\text{M(OH)}_3\text{(s)} \rightleftharpoons \text{M}^{3+}\text{(aq)} + 3\text{OH}^-\text{(aq)}
$$

Let the molar solubility be $s$. Then $[\text{M}^{3+}] = s$ and $[\text{OH}^-] = 3s$.

$$
K_{sp} = [\text{M}^{3+}][\text{OH}^-]^3 = s(3s)^3 = 27s^4
$$

Given $K_{sp} = 2.7 \times 10^{-11}$:

$$
27s^4 = 2.7 \times 10^{-11} \implies s^4 = 1.0 \times 10^{-12} \implies s = 10^{-3}\text{ mol L}^{-1}
$$

Therefore, the hydroxide ion concentration is:

$$
[\text{OH}^-] = 3s = 3 \times 10^{-3}\text{ mol L}^{-1}
$$

### Example 2: Estimating $K_{sp}$ of $\text{BaSO}_4$ from Solubility

**Idea / Strategy:** $\text{BaSO}_4$ is an $\text{AB}$ type salt, so $K_{sp} = s^2$.

The solubility equilibrium is:

$$
\text{BaSO}_4\text{(s)} \rightleftharpoons \text{Ba}^{2+}\text{(aq)} + \text{SO}_4^{2-}\text{(aq)}
$$

Given $s = 1.07 \times 10^{-5}\text{ mol dm}^{-3}$:

$$
K_{sp} = s^2 = (1.07 \times 10^{-5})^2 = 1.145 \times 10^{-10}
$$

### Example 3: Calculating $\text{AgBr}$ Solubility in $\text{mol dm}^{-3}$ and $\text{g dm}^{-3}$

**Idea / Strategy:** Use $s = \sqrt{K_{sp}}$ for the $\text{AB}$ salt $\text{AgBr}$, then multiply by its molar mass ($187.8\text{ g mol}^{-1}$) to convert to $\text{g dm}^{-3}$.

The solubility equilibrium of $\text{AgBr}$ ($K_{sp} = 5.2 \times 10^{-13}$) is:

$$
\text{AgBr(s)} \rightleftharpoons \text{Ag}^+\text{(aq)} + \text{Br}^-\text{(aq)}
$$

The molar solubility is:

$$
s = \sqrt{K_{sp}} = \sqrt{5.2 \times 10^{-13}} = 7.2 \times 10^{-7}\text{ mol dm}^{-3}
$$

Multiplying by the molar mass gives the solubility in $\text{g dm}^{-3}$:

$$
\text{Solubility in g dm}^{-3} = (7.2 \times 10^{-7}\text{ mol dm}^{-3})(187.8\text{ g mol}^{-1}) = 1.35 \times 10^{-4}\text{ g dm}^{-3}
$$

### Example 4: Maximum Volume of Water to Dissolve $1\text{ g}$ of $\text{CaSO}_4$

**Idea / Strategy:** Find the molar solubility $s$ of $\text{CaSO}_4$ ($K_{sp} = 9.0 \times 10^{-6}$) at $25^\circ\text{C}$, convert it to $\text{g L}^{-1}$ using the molar mass ($136\text{ g mol}^{-1}$), and invert to find the volume needed for $1\text{ g}$.

For $\text{CaSO}_4\text{(s)} \rightleftharpoons \text{Ca}^{2+}\text{(aq)} + \text{SO}_4^{2-}\text{(aq)}$:

$$
s = \sqrt{K_{sp}} = \sqrt{9.0 \times 10^{-6}} = 3 \times 10^{-3}\text{ mol L}^{-1}
$$

Converting to grams per litre:

$$
s = 3 \times 10^{-3} \times 136\text{ g L}^{-1} = 0.408\text{ g L}^{-1}
$$

Since $1\text{ L}$ of water dissolves $0.408\text{ g}$ of $\text{CaSO}_4$, the volume required to dissolve $1\text{ g}$ is:

$$
V = \frac{1}{0.408}\text{ L} = 2.45\text{ L}
$$

## Common Ion Effect on Solubility

Imagine trying to dissolve $\text{AgCl}$ not in pure water, but in a solution that already contains $\text{Cl}^-$ ions from $\text{NaCl}$. According to **Le-Chatelier's principle**, increasing the concentration of a common ion shifts the dissolution equilibrium in the backward direction until equilibrium is re-established. As a result, the solubility of a sparingly soluble salt **always decreases** in the presence of a common ion.

### Deriving Solubility of $\text{AgCl}$ in $C\text{ M}$ $\text{NaCl}$

In pure water, $\text{AgCl}$ has solubility $s$:

$$
K_{sp} = [\text{Ag}^+][\text{Cl}^-] = s^2
$$

Now suppose we dissolve $\text{AgCl}$ in a $C\text{ M}$ $\text{NaCl}$ solution. Since $\text{NaCl}$ is a strong electrolyte, it dissociates completely:

$$
\text{NaCl(aq)} \longrightarrow \text{Na}^+\text{(aq)} + \text{Cl}^-\text{(aq)}
$$

Let the new solubility of $\text{AgCl}$ in this solution be $s'\text{ mol L}^{-1}$. Then $[\text{Ag}^+] = s'$ and $[\text{Cl}^-] = s' + C$. Substituting into $K_{sp}$:

$$
K_{sp} = s'(s' + C) = (s')^2 + s'C
$$

Because $s'$ is very small compared to $C$, we can neglect the $(s')^2$ term:

$$
K_{sp} \approx s'C \implies s' = \frac{K_{sp}}{C}
$$

## Simultaneous Solubility and Non-Interfering Buffers

### Simultaneous Solubility of Two Salts with a Common Ion

When two sparingly soluble salts sharing a common ion are added to water together, two simultaneous equilibria exist in the same solution. The common ion produced by each salt suppresses the dissolution of the other, so the simultaneous solubility of both salts is **less than their respective solubilities in separate solutions**.

### Example 5: Simultaneous Solubility of $\text{AgSCN}$ and $\text{AgBr}$ in Water

**Idea / Strategy:** Both $\text{AgSCN}$ ($K_{sp} = 10^{-12}$) and $\text{AgBr}$ ($K_{sp} = 5 \times 10^{-13}$) produce $\text{Ag}^+$ ions. Set the total $[\text{Ag}^+] = x + y$, write both $K_{sp}$ equations, and divide them to find the ratio $x/y$.

Let the simultaneous solubility of $\text{AgSCN}$ be $x$ and that of $\text{AgBr}$ be $y$. Then $[\text{SCN}^-] = x$, $[\text{Br}^-] = y$, and $[\text{Ag}^+] = x + y$:

$$
10^{-12} = x(x + y)
$$

$$
5 \times 10^{-13} = y(x + y)
$$

Dividing the first equation by the second gives:

$$
\frac{x}{y} = \frac{10^{-12}}{5 \times 10^{-13}} = 2 \implies x = 2y
$$

Substituting $x = 2y$ into the second equation:

$$
5 \times 10^{-13} = y(2y + y) = 3y^2 \implies y = \sqrt{\frac{5 \times 10^{-13}}{3}} = 4.08 \times 10^{-7}\text{ mol L}^{-1}
$$

And therefore:

$$
x = 2y = 8.16 \times 10^{-7}\text{ mol L}^{-1}
$$

### Example 6: Conceptual Check on Simultaneous Solubility

**Idea / Strategy:** Compare the solubility of two sparingly soluble salts $\text{A}$ and $\text{B}$ when dissolved together (with a common ion) versus separately in pure water.

Suppose two sparingly soluble salts $\text{A}$ and $\text{B}$ share a common ion. How do their simultaneous solubilities compare with their solubilities in separate solutions?

Because the common ion produced by $\text{A}$ shifts the dissolution equilibrium of $\text{B}$ backward (and vice versa) via the common ion effect, the simultaneous solubility of both $\text{A}$ and $\text{B}$ is **less than their respective solubilities in separate solutions**.

### Solubility in Appropriate Buffer Solutions

When calculating solubility in a buffer, an **appropriate buffer** is one whose components do not interfere with the salt   meaning the buffer's conjugate acid/base species do not react or precipitate with the salt's ions, so that only $\text{H}^+$ or $\text{OH}^-$ ions interact with the ions of the salt.

## Condition of Precipitation and Ionic Product ($IP$ or $Q_{sp}$)

How do we predict whether mixing two solutions will form a solid precipitate? We compare $K_{sp}$ with the **ionic product ($IP$ or $Q_{sp}$)**. The ionic product has the exact same mathematical form as $K_{sp}$, except that it uses the **initial** concentrations (or concentrations at any given moment), whereas $K_{sp}$ uses **equilibrium** concentrations. For $\text{AgCl}$:

![Diagram comparing a dissolved solution, a suspension, and a precipitate settled beneath a supernate](assets/chemical-precipitation.webp)
*Figure: Visual comparison of dissolved ions in solution, suspended solid particles, and a settled precipitate beneath the supernatant liquid.*

$$
IP = [\text{Ag}^+]_i [\text{Cl}^-]_i \quad \text{and} \quad K_{sp} = [\text{Ag}^+]_{\text{eq}} [\text{Cl}^-]_{\text{eq}}
$$

Unlike $K_{sp}$ (which is constant at a given temperature), $IP$ changes as concentrations change. Comparing $IP$ and $K_{sp}$ gives three cases:

| Condition | Solution State | Outcome |
| :--- | :--- | :--- |
| $IP < K_{sp}$ | Unsaturated | No precipitation occurs |
| $IP = K_{sp}$ | Saturated | Solubility equilibrium exists |
| $IP > K_{sp}$ | Supersaturated | Precipitation occurs until $IP = K_{sp}$ |

## Selective Precipitation in Qualitative Analysis

**Selective precipitation** is the technique of precipitating cations from a solution one at a time by adding reagents sequentially. The entire scheme of inorganic qualitative analysis relies on this principle.

Consider an aqueous mixture containing $\text{Ag}^+$, $\text{Cu}^{2+}$, and $\text{Fe}^{3+}$:

```mermaid
flowchart TD
    A["Mixture: Ag+, Cu2+, Fe3+"] -->|"Step 1: Add dil. HCl"| B["AgCl precipitates (filtered out)"]
    B --> C["Filtrate: Cu2+, Fe3+"]
    C -->|"Step 2: Pass H2S"| D["CuS precipitates (filtered out)"]
    D --> E["Filtrate: Fe3+"]
    E -->|"Step 3: Add NH4OH or NaOH"| F["Fe(OH)3 precipitates"]
```

1. **Step 1:** Add dilute $\text{HCl}$ to the mixture. $\text{Ag}^+$ precipitates as $\text{AgCl}$ and is removed by filtration.
2. **Step 2:** Pass $\text{H}_2\text{S}$ gas through the remaining filtrate. $\text{Cu}^{2+}$ precipitates as $\text{CuS}$ and is removed by filtration.
3. **Step 3:** Add $\text{NH}_4\text{OH}$ or $\text{NaOH}$ solution to the remaining filtrate. $\text{Fe}^{3+}$ precipitates as $\text{Fe(OH)}_3$.

## Complex Ion Formation and Precipitation Equilibrium

Just as a common ion decreases solubility, forming a **complex ion** removes free metal ions from solution and pulls the dissolution equilibrium forward, dramatically increasing solubility. For example, the solubility of $\text{AgCl}$ in aqueous $\text{NH}_3$ is roughly $10{,}000$ times its solubility in pure water because $\text{Ag}^+$ reacts with $\text{NH}_3$ to form the soluble diamminesilver(I) complex:

$$
\text{AgCl(s)} \rightleftharpoons \text{Ag}^+\text{(aq)} + \text{Cl}^-\text{(aq)}
$$

$$
\text{Ag}^+\text{(aq)} + 2\text{NH}_3\text{(aq)} \rightleftharpoons [\text{Ag(NH}_3)_2]^+\text{(aq)}
$$

The equilibrium constant for complex formation is called the **formation constant ($K_f$)** or **stability constant ($K_{\text{stability}}$)**:

$$
K_f = K_{\text{stability}} = \frac{[[\text{Ag(NH}_3)_2]^+]}{[\text{Ag}^+][\text{NH}_3]^2}
$$

Its reciprocal is the **dissociation constant ($K_d$)** or **instability constant ($K_{\text{instability}}$)**:

$$
K_d = K_{\text{instability}} = \frac{1}{K_f} = \frac{[\text{Ag}^+][\text{NH}_3]^2}{[[\text{Ag(NH}_3)_2]^+]}
$$

### Example 7: Checking $\text{AgCl}$ Precipitation in Aqueous $\text{NH}_3$

**Idea / Strategy:** First assume all $\text{Ag}^+$ reacts with $\text{NH}_3$ to form $[\text{Ag(NH}_3)_2]^+$, then use $K_d$ to find the tiny equilibrium concentration of free $\text{Ag}^+$, and finally compare $IP = [\text{Ag}^+][\text{Cl}^-]$ with $K_{sp}(\text{AgCl})$.

Find the concentration of $\text{Ag}^+$ ions in $0.01\text{ M}$ $\text{AgNO}_3$ that is also $1.0\text{ M}$ $\text{NH}_3$. Will $\text{AgCl}$ precipitate from a solution that is $0.01\text{ M}$ $\text{AgNO}_3$, $0.01\text{ M}$ $\text{NaCl}$, and $1.0\text{ M}$ $\text{NH}_3$? Given $K_d([\text{Ag(NH}_3)_2]^+) = 5.88 \times 10^{-8}$ and $K_{sp}(\text{AgCl}) = 1.8 \times 10^{-10}$.

**Step 1: Complex formation.** Assume $0.01\text{ M}$ $\text{Ag}^+$ combines with $0.02\text{ M}$ $\text{NH}_3$ to form $0.01\text{ M}$ $[\text{Ag(NH}_3)_2]^+$, leaving:

$$
[\text{NH}_3] = 1.0 - 0.02 = 0.98\text{ M}
$$

**Step 2: Dissociation equilibrium of the complex.** Let $x$ be the tiny concentration of free $\text{Ag}^+$ produced by dissociation:

$$
[\text{Ag(NH}_3)_2]^+ \rightleftharpoons \text{Ag}^+ + 2\text{NH}_3
$$

At equilibrium, $[[\text{Ag(NH}_3)_2]^+] = 0.01 - x \approx 0.01\text{ M}$, $[\text{Ag}^+] = x$, and $[\text{NH}_3] = 0.98 + 2x \approx 0.98\text{ M}$ (since $x \ll 1$). Using $K_d$:

$$
K_d = \frac{[\text{Ag}^+][\text{NH}_3]^2}{[[\text{Ag(NH}_3)_2]^+]} = 5.88 \times 10^{-8}
$$

$$
[\text{Ag}^+] = \frac{5.88 \times 10^{-8} \times 0.01}{(0.98)^2} = 6.12 \times 10^{-10}\text{ M}
$$

**Step 3: Check precipitation condition.** With $[\text{Cl}^-] = 0.01\text{ M}$, the ionic product of $\text{AgCl}$ is:

$$
IP = [\text{Ag}^+][\text{Cl}^-] = (6.12 \times 10^{-10})(0.01) = 6.12 \times 10^{-12}
$$

Since $IP = 6.12 \times 10^{-12} < K_{sp} = 1.8 \times 10^{-10}$, **no $\text{AgCl}$ precipitate forms**.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| General $K_{sp}$ | $K_{sp} = x^x y^y s^{x+y}$ | $\text{A}_x\text{B}_y$ salt; $s$ in $\text{mol L}^{-1}$ |
| $\text{AB}$ salt solubility | $s = \sqrt{K_{sp}}$ | $1:1$, $2:2$, or $3:3$ salts ($\text{mol L}^{-1}$) |
| $\text{AB}_2$ / $\text{A}_2\text{B}$ solubility | $s = \left(\frac{K_{sp}}{4}\right)^{1/3}$ | $1:2$ or $2:1$ salts ($\text{mol L}^{-1}$) |
| Common ion solubility ($\text{AB}$) | $s' \approx \frac{K_{sp}}{C}$ | In $C\text{ M}$ common ion ($s' \ll C$) |
| Ionic product ($IP$ or $Q_{sp}$) | $IP = [\text{A}^{+y}]_i^x [\text{B}^{-x}]_i^y$ | Uses initial/instantaneous concentrations |
| Stability vs. dissociation | $K_d = \frac{1}{K_f}$ | Complex ion dissociation vs. formation |

## Common Mistakes and JEE Traps

1. **Forgetting stoichiometric coefficients in $K_{sp}$:** Writing $K_{sp} = s^2$ for $\text{CaCl}_2$ or $\text{M(OH)}_3$ is wrong. Always raise each ion's concentration to its stoichiometric coefficient: $K_{sp} = 4s^3$ for $\text{AB}_2$ and $K_{sp} = 27s^4$ for $\text{AB}_3$.
2. **Confusing $s$ with individual ion concentrations:** In $\text{M(OH)}_3$, the molar solubility is $s$, but $[\text{OH}^-] = 3s$, not $s$.
3. **Forgetting dilution when mixing equal volumes:** When equal volumes of two solutions are mixed, the total volume doubles, so every initial concentration is halved before computing $IP$.
4. **Treating $IP$ as a constant:** $K_{sp}$ is constant at a fixed temperature, whereas $IP$ changes whenever ion concentrations change. Precipitation occurs only when $IP > K_{sp}$.

## Quick Check (Try It Yourself)

1. What is the relationship between $K_{sp}$ and molar solubility $s$ for $\text{AlCl}_3$?

<details>
<summary>Show Answer & Explanation</summary>

$\text{AlCl}_3\text{(s)} \rightleftharpoons \text{Al}^{3+}\text{(aq)} + 3\text{Cl}^-\text{(aq)}$, so $x = 1$ and $y = 3$.

$$K_{sp} = s(3s)^3 = 27s^4$$

</details>

2. Equal volumes of $0.04\text{ M}$ $\text{CaCl}_2$ and $0.0008\text{ M}$ $\text{Na}_2\text{SO}_4$ are mixed. Will $\text{CaSO}_4$ ($K_{sp} = 2.4 \times 10^{-5}$) precipitate?

<details>
<summary>Show Answer & Explanation</summary>

Mixing equal volumes doubles the total volume, halving both concentrations:

$$[\text{Ca}^{2+}] = \frac{0.04}{2} = 0.02\text{ M}, \quad [\text{SO}_4^{2-}] = \frac{0.0008}{2} = 0.0004\text{ M}$$

$$IP = [\text{Ca}^{2+}][\text{SO}_4^{2-}] = (0.02)(0.0004) = 8 \times 10^{-6}$$

Since $IP = 8 \times 10^{-6} < K_{sp} = 2.4 \times 10^{-5}$, $\text{CaSO}_4$ will **not** precipitate.

</details>

3. What happens to the solubility of $\text{AgCl}$ when $\text{NaCl}$ is added, and why?

<details>
<summary>Show Answer & Explanation</summary>

The solubility of $\text{AgCl}$ **decreases** due to the common ion effect. Adding $\text{NaCl}$ increases $[\text{Cl}^-]$, which by Le-Chatelier's principle shifts $\text{AgCl(s)} \rightleftharpoons \text{Ag}^+\text{(aq)} + \text{Cl}^-\text{(aq)}$ in the backward direction.

</details>

