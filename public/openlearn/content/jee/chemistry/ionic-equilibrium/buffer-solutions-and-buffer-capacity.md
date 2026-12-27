## Introduction

Imagine you are running a delicate biological experiment or keeping fish in an aquarium. Adding even a single drop of a strong acid like hydrochloric acid ($\text{HCl}$) to pure water causes its $\text{pH}$ to plummet dramatically. Yet human blood which contains dissolved carbon dioxide and bicarbonate maintains a remarkably steady $\text{pH}$ even as our cells constantly release acids during metabolism.

How does a solution "absorb" added acid or base without letting its $\text{pH}$ swing wildly? Think of a **buffer solution** like a shock absorber on a car: when you hit a bump (add a small amount of strong acid or strong base, or dilute the solution), the shock absorber compresses or expands to keep the ride smooth and the $\text{pH}$ nearly constant.

Before diving into buffer solutions, make sure you are comfortable with:
- The definitions of $\text{pH}$, $\text{pOH}$, $\text{p}K_a = -\log K_a$, and $\text{p}K_b = -\log K_b$.
- Weak acids and weak bases (partial ionization) versus strong acids, strong bases, and soluble salts (complete dissociation).
- Salt hydrolysis of weak acid–weak base ($\text{WA–WB}$) and weak acid–strong base ($\text{WA–SB}$) salts.

---

## What Are Buffer Solutions, Buffer Action, and Buffer Capacity?

A **buffer solution** is a solution that resists any significant change in its $\text{pH}$ value when a small amount of a strong acid or a strong base is added to it, or when the solution is diluted.

Two closely related terms describe how a buffer works and how effective it is:
- **Buffer action**: The chemical mechanism by which a buffer solution neutralizes added $\text{H}^+$ or $\text{OH}^-$ ions so that the $\text{pH}$ remains nearly constant.
- **Buffer capacity ($\phi$)**: The quantitative measure of a solution's ability to resist alterations in its $\text{pH}$ value, defined as the number of moles of a strong acid or strong base required to change the $\text{pH}$ of $1\text{ L}$ of the buffer by one unit.

---

## Types of Buffer Solutions

Buffer solutions are broadly classified into two categories based on their composition:

```mermaid
flowchart TD
    A[Buffer Solutions] --> B[Simple Buffer Solution]
    A --> C[Mixed Buffer Solution]
    B --> B1["Salt of Weak Acid + Weak Base (e.g., CH3COONH4)"]
    C --> C1["Acidic Buffer: Weak Acid + Salt with Strong Base (e.g., CH3COOH + CH3COONa)"]
    C --> C2["Basic Buffer: Weak Base + Salt with Strong Acid (e.g., NH4OH + NH4Cl)"]
```

| Buffer Type | Components | Common Examples | $\text{pH}$ / $\text{pOH}$ Formula |
| :--- | :--- | :--- | :--- |
| Simple Buffer | Salt of weak acid and weak base ($\text{WA–WB}$) | $\text{CH}_3\text{COONH}_4$, $\text{HCOONH}_4$, $\text{AgCN}$, $\text{NH}_4\text{CN}$ | $\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b$ |
| Mixed Acidic Buffer | Weak acid ($\text{HA}$) + its salt with a strong base ($\text{NaA}$) | $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$, $\text{HCN} + \text{KCN}$, $\text{H}_2\text{CO}_3 + \text{NaHCO}_3$ (blood) | $\text{pH} = \text{p}K_a + \log\frac{[\text{Salt}]}{[\text{Acid}]}$ |
| Mixed Basic Buffer | Weak base ($\text{BOH}$) + its salt with a strong acid ($\text{BCl}$) | $\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$ | $\text{pOH} = \text{p}K_b + \log\frac{[\text{Salt}]}{[\text{Base}]}$ |

---

## Simple Buffer Solutions

A **simple buffer solution** consists of an aqueous solution of a single salt formed from a weak acid and a weak base ($\text{WA–WB}$), such as ammonium acetate ($\text{CH}_3\text{COONH}_4$), ammonium formate ($\text{HCOONH}_4$), silver cyanide ($\text{AgCN}$), or ammonium cyanide ($\text{NH}_4\text{CN}$).

### Buffer Action in a Simple Buffer ($\text{CH}_3\text{COONH}_4$)

Because $\text{CH}_3\text{COONH}_4$ is a soluble salt, it dissociates completely in water:

$$
\text{CH}_3\text{COONH}_4 \longrightarrow \text{CH}_3\text{COO}^- + \text{NH}_4^+
$$

This provides both a weak-acid-derived anion ($\text{CH}_3\text{COO}^-$) ready to trap added $\text{H}^+$ and a weak-base-derived cation ($\text{NH}_4^+$) ready to trap added $\text{OH}^-$:

- **When a strong acid ($\text{HCl}$) is added**: $\text{HCl}$ dissociates completely into $\text{H}^+$ and $\text{Cl}^-$. The added $\text{H}^+$ ions combine with $\text{CH}_3\text{COO}^-$ ions to form weakly ionized acetic acid ($\text{CH}_3\text{COOH}$), which does not ionize appreciably further:

$$
\text{CH}_3\text{COO}^- + \text{H}^+ \rightleftharpoons \text{CH}_3\text{COOH} \quad (\text{weak acid})
$$

Thus, there is no significant rise in $[\text{H}^+]$, and the $\text{pH}$ remains nearly constant.

- **When a strong base ($\text{NaOH}$) is added**: $\text{NaOH}$ dissociates completely into $\text{Na}^+$ and $\text{OH}^-$. The added $\text{OH}^-$ ions are captured by $\text{NH}_4^+$ ions to form weakly ionized ammonium hydroxide ($\text{NH}_4\text{OH}$):

$$
\text{NH}_4^+ + \text{OH}^- \rightleftharpoons \text{NH}_4\text{OH} \quad (\text{weak base})
$$

Thus, the change in $[\text{OH}^-]$ is resisted and the $\text{pH}$ remains nearly constant.

From salt hydrolysis of a $\text{WA–WB}$ salt, the $\text{pH}$ of a simple buffer solution is independent of concentration and is given by:

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b
$$

---

## Mixed Acidic Buffer Solutions

An **acidic buffer solution** is a mixture of a weak acid and its salt with a strong base. The classic example is acetic acid ($\text{CH}_3\text{COOH}$) mixed with sodium acetate ($\text{CH}_3\text{COONa}$). Other important examples include $\text{HCN} + \text{KCN}$ and the carbonic acid–bicarbonate buffer ($\text{H}_2\text{CO}_3 + \text{NaHCO}_3$) in human blood.

### Buffer Action in an Acidic Buffer ($\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$)

In solution, the two components behave very differently:

$$
\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+ \quad (\text{weakly ionized})
$$

$$
\text{CH}_3\text{COONa} \longrightarrow \text{CH}_3\text{COO}^- + \text{Na}^+ \quad (\text{highly ionized})
$$

As a result, the solution holds a large reservoir of undissociated $\text{CH}_3\text{COOH}$ molecules and a large reservoir of $\text{CH}_3\text{COO}^-$ ions.

- **Adding a few drops of strong acid ($\text{HCl}$)**: The $\text{H}^+$ ions from $\text{HCl}$ combine with the abundant $\text{CH}_3\text{COO}^-$ ions to form unionized $\text{CH}_3\text{COOH}$. There is no appreciable rise in $[\text{H}^+]$, so the $\text{pH}$ stays constant.
- **Adding a few drops of strong base ($\text{NaOH}$)**: The $\text{OH}^-$ ions from $\text{NaOH}$ react with the weak acid $\text{CH}_3\text{COOH}$ to form unionized water and acetate ions:

$$
\text{CH}_3\text{COOH} + \text{OH}^- \rightleftharpoons \text{H}_2\text{O} + \text{CH}_3\text{COO}^-
$$

Because $\text{OH}^-$ is converted into water, there is no appreciable increase in $[\text{OH}^-]$, and the $\text{pH}$ stays constant.

### Deriving the Henderson-Hasselbalch Equation

To calculate the exact $\text{pH}$ of a mixed acidic buffer, we apply the law of mass action to the weak acid equilibrium $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$.

![Simulated titration curve of a weak acid showing the flat buffer region centered around pKa.](assets/buffer-titration-graph.webp)
*Figure: Titration curve of a weak acid with a strong base, illustrating the buffer region where pH changes slowly around pH = pKa.*

Consider a buffer mixture of $\text{HA} + \text{NaA}$ (such as $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$, where $\text{A}^- = \text{CH}_3\text{COO}^-$):

$$
\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-
$$

$$
\text{NaA} \longrightarrow \text{Na}^+ + \text{A}^-
$$

Write the acid dissociation constant $K_a$:

$$
K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}
$$

Rearrange for $[\text{H}^+]$:

$$
[\text{H}^+] = \frac{K_a [\text{HA}]}{[\text{A}^-]}
$$

Take the base-10 logarithm of both sides:

$$
\log [\text{H}^+] = \log K_a + \log \frac{[\text{HA}]}{[\text{A}^-]}
$$

Multiply through by $-1$:

$$
-\log [\text{H}^+] = -\log K_a - \log \frac{[\text{HA}]}{[\text{A}^-]}
$$

Using $\text{pH} = -\log[\text{H}^+]$, $\text{p}K_a = -\log K_a$, and flipping the fraction inside the logarithm:

$$
\text{pH} = \text{p}K_a + \log \frac{[\text{A}^-]}{[\text{HA}]}
$$

Because $\text{HA}$ is weakly ionized (and further suppressed by the common ion effect), $[\text{A}^-]$ comes almost entirely from the initial concentration of the salt, and $[\text{HA}]$ equals the initial concentration of the acid. This gives the **Henderson-Hasselbalch equation**:

$$
\text{pH} = \text{p}K_a + \log \frac{[\text{Salt}]}{[\text{Acid}]}
$$

---

## Mixed Basic Buffer Solutions

A **basic buffer solution** consists of a mixture of a weak base and its salt with a strong acid. The best-known example is ammonium hydroxide ($\text{NH}_4\text{OH}$) mixed with ammonium chloride ($\text{NH}_4\text{Cl}$).

### Buffer Action in a Basic Buffer ($\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$)

In solution:

$$
\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^- \quad (\text{weakly ionized})
$$

$$
\text{NH}_4\text{Cl} \longrightarrow \text{NH}_4^+ + \text{Cl}^- \quad (\text{highly ionized})
$$

- **Adding a few drops of strong base ($\text{NaOH}$)**: The $\text{OH}^-$ ions from $\text{NaOH}$ combine with $\text{NH}_4^+$ ions (from the salt) to form feebly ionized $\text{NH}_4\text{OH}$, preventing any rise in $[\text{OH}^-]$:

$$
\text{NH}_4^+ + \text{OH}^- \rightleftharpoons \text{NH}_4\text{OH}
$$

- **Adding a few drops of strong acid ($\text{HCl}$)**: The $\text{H}^+$ ions from $\text{HCl}$ combine with $\text{NH}_4\text{OH}$ to form water and $\text{NH}_4^+$ ions, preventing any rise in $[\text{H}^+]$:

$$
\text{NH}_4\text{OH} + \text{H}^+ \rightleftharpoons \text{NH}_4^+ + \text{H}_2\text{O}
$$

### Deriving the Henderson-Hasselbalch Equation for Basic Buffers

Write the base dissociation constant $K_b$ for $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$:

$$
K_b = \frac{[\text{NH}_4^+][\text{OH}^-]}{[\text{NH}_4\text{OH}]}
$$

Rearrange for $[\text{OH}^-]$ (noting that $[\text{NH}_4^+]$ comes mainly from the salt):

$$
[\text{OH}^-] = \frac{K_b [\text{NH}_4\text{OH}]}{[\text{NH}_4^+]} = \frac{K_b [\text{Base}]}{[\text{Salt}]}
$$

Take the negative base-10 logarithm of both sides:

$$
-\log [\text{OH}^-] = -\log K_b - \log \frac{[\text{Base}]}{[\text{Salt}]}
$$

Flipping the fraction gives the basic Henderson-Hasselbalch equation, and at $25^\circ\text{C}$ ($\text{p}K_w = 14$):

$$
\text{pOH} = \text{p}K_b + \log \frac{[\text{Salt}]}{[\text{Base}]}
$$

$$
\text{pH} = 14 - \text{pOH}
$$

---

## Buffer Capacity and Maximum Buffer Capacity

Not all buffers are equally strong. A concentrated buffer resists $\text{pH}$ changes much better than a very dilute buffer, and a buffer with balanced amounts of weak acid and conjugate base resists both acid and base additions better than a lopsided one. To make this precise, we define **buffer capacity ($\phi$)**:

$$
\phi = \frac{\text{moles of strong acid or strong base added to } 1\text{ L of buffer}}{\text{change in pH } (\Delta\text{pH})} = \frac{dx}{d(\Delta\text{pH})}
$$

### Deriving the Buffer Capacity Formula

Consider $1\text{ L}$ of an acidic buffer containing $a$ moles of weak acid ($\text{HA}$) and $b$ moles of conjugate base anion ($\text{A}^-$, from the salt). Its initial $\text{pH}$ is:

$$
\text{pH}_i = \text{p}K_a + \log \frac{b}{a}
$$

Now suppose we add $x$ moles of a monobasic strong acid. The added $\text{H}^+$ converts $x$ moles of $\text{A}^-$ into $\text{HA}$, so the new $\text{pH}$ becomes:

$$
\text{pH}_f = \text{p}K_a + \log \frac{b - x}{a + x}
$$

The magnitude of the $\text{pH}$ change is:

$$
\Delta\text{pH} = \log \frac{b}{a} - \log \frac{b - x}{a + x}
$$

Differentiating $\Delta\text{pH}$ with respect to $x$ (recalling that $\frac{d}{dx}\log_{10} u = \frac{1}{2.303\,u}\frac{du}{dx}$):

$$
\frac{d(\Delta\text{pH})}{dx} = -\frac{1}{2.303} \left(\frac{a + x}{b - x}\right) \frac{-(b - x) - (a + x)}{(a + x)^2} \cdot \left(\frac{-1}{\text{sign adjustment}}\right)
$$

Carrying out the quotient rule carefully on $\log\frac{b}{a} - \log\frac{b-x}{a+x} = \log\frac{b}{a} - \log(b-x) + \log(a+x)$:

$$
\frac{d(\Delta\text{pH})}{dx} = \frac{1}{2.303}\left(\frac{1}{b - x} + \frac{1}{a + x}\right) = \frac{1}{2.303} \frac{a + b}{(a + x)(b - x)}
$$

Taking the reciprocal gives the **buffer capacity ($\phi$)**:

$$
\phi = \frac{dx}{d(\Delta\text{pH})} = \frac{2.303(a + x)(b - x)}{a + b}
$$

For a very small addition of acid ($x \ll a, b$), $(a + x) \approx a$ and $(b - x) \approx b$, so this simplifies to:

$$
\phi \approx \frac{2.303\,ab}{a + b}
$$

### Maximum Buffer Capacity and the Capacity Curve

When does a buffer achieve its **maximum buffer capacity ($\phi_{\max}$)**? Suppose the total concentration $a + b$ is fixed, or we differentiate $\phi$ with respect to $b$ while holding $a$ (or total concentration) to find the optimal ratio. Differentiating $\frac{dx}{d(\Delta\text{pH})}$ and setting it to zero gives:

$$
a - b + 2x = 0
$$

Since $x$ is very small ($x \ll a, b$), we neglect $2x$, yielding:

$$
a - b = 0 \implies b = a
$$

In other words, a buffer shows **maximum buffer capacity** when the concentration of the weak acid equals the concentration of its conjugate base (anion from the salt), or for a basic buffer when $[\text{Weak Base}] = [\text{Conjugate Acid Cation}]$:

$$
[\text{WA}] = [\text{CB}] \quad \text{and} \quad \text{pH} = \text{p}K_a
$$

At this point, $\phi_{\max} = \frac{2.303\,a^2}{2a} = \frac{2.303\,a}{2} = 1.1515\,a$. As the composition moves away from $[\text{WA}] = [\text{CB}]$, buffer capacity drops symmetrically, forming a bell-shaped curve peaking at $\phi_{\max}$ when $\text{pH} = \text{p}K_a$.

---

## Progressive Worked Examples

### Example 1: Preparing an Acetate Buffer of Target $\text{pH}$

How much volume of $0.2\text{ M}$ solution of acetic acid should be added to $100\text{ mL}$ of $0.2\text{ M}$ solution of sodium acetate to prepare a buffer solution of $\text{pH} = 6.00$? ($\text{p}K_a$ for acetic acid is $4.74$.)

**Idea / Strategy:** Use the Henderson-Hasselbalch equation for an acidic buffer to find the required mole ratio $\frac{[\text{Salt}]}{[\text{Acid}]}$, then convert moles to volume using molarity.

1. Apply the Henderson-Hasselbalch equation:

$$
\text{pH} = \text{p}K_a + \log \frac{[\text{Salt}]}{[\text{Acid}]}
$$

$$
\log \frac{[\text{Salt}]}{[\text{Acid}]} = 6.00 - 4.74 = 1.26
$$

$$
\frac{[\text{Salt}]}{[\text{Acid}]} = 10^{1.26} = 18.2
$$

2. Calculate the moles of $\text{CH}_3\text{COONa}$ present in $100\text{ mL}$ of $0.2\text{ M}$ solution:

$$
\text{Moles of CH}_3\text{COONa} = \frac{100 \times 0.2}{1000} = 0.02\text{ mol}
$$

3. Let $V\text{ mL}$ be the volume of $0.2\text{ M}$ acetic acid added. Then:

$$
\text{Moles of CH}_3\text{COOH} = \frac{V \times 0.2}{1000}
$$

4. Set the mole ratio equal to $18.2$ (since both species share the same total volume, the ratio of concentrations equals the ratio of moles):

$$
\frac{0.02}{(V \times 0.2)/1000} = 18.2 \implies V = 5.49\text{ mL}
$$

---

### Example 2: $\text{pH}$ During Partial vs. Complete Neutralization of a Weak Acid

Calculate the $\text{pH}$ after the addition of $80\text{ mL}$ and $100\text{ mL}$ respectively of $0.1\text{ N}$ $\text{NaOH}$ to $100\text{ mL}$ of $0.1\text{ N}$ $\text{CH}_3\text{COOH}$. (Given $\text{p}K_a$ for $\text{CH}_3\text{COOH} = 4.74$.)

**Idea / Strategy:** Track the equivalents before and after the neutralization reaction. At $80\text{ mL}$, excess weak acid remains alongside the salt formed, creating an acidic buffer. At $100\text{ mL}$, complete neutralization occurs, leaving only a $\text{WA–SB}$ salt that undergoes anionic hydrolysis.

**Case 1: Addition of $80\text{ mL}$ of $0.1\text{ N}$ $\text{NaOH}$**

Initial equivalents of $\text{CH}_3\text{COOH} = \frac{100 \times 0.1}{1000} = 0.01\text{ eq}$. Initial equivalents of $\text{NaOH} = \frac{80 \times 0.1}{1000} = 0.008\text{ eq}$.

| Species | $\text{CH}_3\text{COOH}$ | $\text{NaOH}$ | $\text{CH}_3\text{COONa}$ |
| :--- | :--- | :--- | :--- |
| Initial equivalents | $0.01$ | $0.008$ | $0$ |
| Final equivalents | $0.002$ | $0$ | $0.008$ |

Since both $\text{CH}_3\text{COOH}$ and $\text{CH}_3\text{COONa}$ are present, an acidic buffer is formed:

$$
\text{pH} = \text{p}K_a + \log \frac{[\text{CH}_3\text{COO}^-]}{[\text{CH}_3\text{COOH}]} = 4.74 + \log \frac{0.008}{0.002} = 4.74 + \log 4 = 5.342
$$

**Case 2: Addition of $100\text{ mL}$ of $0.1\text{ N}$ $\text{NaOH}$**

Here, $0.01\text{ eq}$ of $\text{NaOH}$ completely neutralizes $0.01\text{ eq}$ of $\text{CH}_3\text{COOH}$. No buffer remains only $\text{CH}_3\text{COONa}$ ($\text{WA–SB}$ salt) in a total volume of $200\text{ mL}$:

$$
C = [\text{CH}_3\text{COONa}] = \frac{0.1}{2} = 0.05\text{ M}
$$

Using the $\text{WA–SB}$ salt hydrolysis formula:

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C = 7 + \frac{4.74}{2} + \frac{1}{2}\log(0.05) = 8.72
$$

---

### Example 3: What Happens When Strong Acid Exceeds Buffer Capacity?

Calculate the $\text{pH}$ of a solution when $0.20\text{ mol}$ of $\text{HCl}$ is added to $1\text{ L}$ of a solution containing:
(a) $1\text{ M}$ each of acetic acid and acetate ion
(b) $0.1\text{ M}$ each of acetic acid and acetate ion
(Given $K_a$ for acetic acid is $1.8 \times 10^{-5}$.)

**Idea / Strategy:** Strong acid reacts stoichiometrically with the conjugate base ($\text{CH}_3\text{COO}^-$). If conjugate base remains, use the Henderson-Hasselbalch equation; if the conjugate base is completely consumed, the excess strong acid dictates the $\text{pH}$.

**(a) $1\text{ M}$ each of $\text{CH}_3\text{COOH}$ and $\text{CH}_3\text{COO}^-$**

| Species | $\text{HCl}$ | $\text{CH}_3\text{COO}^-$ | $\text{CH}_3\text{COOH}$ | $\text{Cl}^-$ |
| :--- | :--- | :--- | :--- | :--- |
| Moles before reaction | $0.2$ | $1.0$ | $1.0$ | $0$ |
| Moles after reaction | $0$ | $0.8$ | $1.2$ | $0.2$ |

Since the volume is $1\text{ L}$, $[\text{CH}_3\text{COOH}] = 1.2\text{ M}$ and $[\text{CH}_3\text{COO}^-] = 0.8\text{ M}$:

$$
\text{pH} = \text{p}K_a + \log \frac{[\text{CH}_3\text{COO}^-]}{[\text{CH}_3\text{COOH}]} = -\log(1.8 \times 10^{-5}) + \log \frac{0.8}{1.2} = 4.5686
$$

**(b) $0.1\text{ M}$ each of $\text{CH}_3\text{COOH}$ and $\text{CH}_3\text{COO}^-$**

| Species | $\text{HCl}$ | $\text{CH}_3\text{COO}^-$ | $\text{CH}_3\text{COOH}$ | $\text{Cl}^-$ |
| :--- | :--- | :--- | :--- | :--- |
| Moles before reaction | $0.2$ | $0.1$ | $0.1$ | $0$ |
| Moles after reaction | $0.1$ | $0$ | $0.2$ | $0.1$ |

All the acetate ion is exhausted, leaving $0.1\text{ M}$ of free $\text{HCl}$. Because $\text{CH}_3\text{COOH}$ is a weak acid whose ionization is suppressed by the strong acid $\text{HCl}$, $[\text{H}^+]$ from $\text{CH}_3\text{COOH}$ is neglected:

$$
[\text{H}^+] = 0.1\text{ M} \implies \text{pH} = 1
$$

Notice how the $1\text{ M}$ buffer kept the $\text{pH}$ near $4.57$, whereas the $0.1\text{ M}$ buffer was overwhelmed!

---

### Example 4: Preparing a Basic Buffer by Partial Neutralization

An organic base $B$ has $K_b = 1 \times 10^{-8}$. In what amounts should $0.01\text{ M}$ $\text{HCl}$ and $0.01\text{ M}$ solution of $B$ be mixed to prepare $1\text{ L}$ of a buffer solution having $\text{pH} = 7.0$?

**Idea / Strategy:** Convert the target $\text{pH}$ to $\text{pOH}$, use the basic Henderson-Hasselbalch equation to find the required $\frac{[\text{BH}^+]}{[B]}$ ratio, and relate it to the volumes mixed.

1. Find $\text{pOH}$ and $\text{p}K_b$:

$$
\text{pOH} = 14 - 7.0 = 7.0, \quad \text{p}K_b = -\log(1 \times 10^{-8}) = 8
$$

2. Apply the Henderson-Hasselbalch equation for a basic buffer ($B + \text{H}_2\text{O} \rightleftharpoons \text{BH}^+ + \text{OH}^-$):

$$
\text{pOH} = \text{p}K_b + \log \frac{[\text{BH}^+]}{[B]}
$$

$$
7 = 8 + \log \frac{[\text{BH}^+]}{[B]} \implies \log \frac{[\text{BH}^+]}{[B]} = -1 \implies \frac{[\text{BH}^+]}{[B]} = 0.1
$$

3. Let the volume of $0.01\text{ M}$ $\text{HCl}$ taken be $x\text{ L}$, so the volume of $0.01\text{ M}$ base $B$ taken is $(1 - x)\text{ L}$.

4. After $\text{HCl}$ reacts with $B$ ($B + \text{H}^+ \longrightarrow \text{BH}^+$):
   - Moles of $\text{BH}^+$ formed $= 0.01x$
   - Moles of $B$ left $= 0.01(1 - x) - 0.01x = 0.01(1 - 2x)$

5. Substitute into the ratio:

$$
\frac{[\text{BH}^+]}{[B]} = \frac{0.01x}{0.01(1 - 2x)} = \frac{x}{1 - 2x} = 0.1
$$

$$
x = 0.1 - 0.2x \implies 1.2x = 0.1 \implies x = 0.083\text{ L}
$$

Therefore, mix **$0.083\text{ L}$ of $0.01\text{ M}$ $\text{HCl}$** with **$0.917\text{ L}$ of $0.01\text{ M}$ base $B$**.

---

### Example 5: Comparing Basic Buffers for Lowest $\text{pH}$

Which of the following buffers containing $\text{NH}_4\text{OH}$ and $\text{NH}_4\text{Cl}$ shows the lowest $\text{pH}$ value?

| Option | $[\text{NH}_4\text{OH}]$ ($\text{mol L}^{-1}$) | $[\text{NH}_4\text{Cl}]$ ($\text{mol L}^{-1}$) |
| :--- | :--- | :--- |
| (A) | $0.50$ | $0.50$ |
| (B) | $0.10$ | $0.50$ |
| (C) | $0.50$ | $1.50$ |
| (D) | $0.50$ | $0.10$ |

**Idea / Strategy:** Lowest $\text{pH}$ corresponds to highest $\text{pOH}$ (since $\text{pH} = 14 - \text{pOH}$). From $\text{pOH} = \text{p}K_b + \log\frac{[\text{Salt}]}{[\text{Base}]}$, the highest $\text{pOH}$ occurs where the ratio $\frac{[\text{Salt}]}{[\text{Base}]}$ is largest.

Compute $\frac{[\text{Salt}]}{[\text{Base}]}$ for each option:
- (A) $\frac{0.50}{0.50} = 1$
- (B) $\frac{0.50}{0.10} = 5$
- (C) $\frac{1.50}{0.50} = 3$
- (D) $\frac{0.10}{0.50} = 0.2$

Option **(B)** ($0.10\text{ M}$ $\text{NH}_4\text{OH}$ and $0.50\text{ M}$ $\text{NH}_4\text{Cl}$) has the largest $\frac{[\text{Salt}]}{[\text{Base}]}$ ratio ($5$), giving the maximum $\text{pOH}$ and therefore the **lowest $\text{pH}$**.

---

### Example 6: Finding $K_b$ of a Weak Base from Titration Data

A solution of weak base $\text{BOH}$ was titrated with $0.1\text{ N}$ $\text{HCl}$. The $\text{pH}$ of the solution was found to be $10.04$ and $9.14$ after the addition of $5\text{ mL}$ and $20\text{ mL}$ of the acid respectively. Find the dissociation constant ($K_b$) of the base.

**Idea / Strategy:** Let the initial millimoles of $\text{BOH}$ be $a$. Both titration points lie in the basic buffer region, so write two Henderson-Hasselbalch equations in $\text{pOH}$ and eliminate $a$.

**Case I ($5\text{ mL}$ of $0.1\text{ N}$ $\text{HCl} = 0.5\text{ mmol}$ $\text{HCl}$):**

| Species | $\text{BOH}$ | $\text{HCl}$ | $\text{BCl}$ |
| :--- | :--- | :--- | :--- |
| Millimoles before reaction | $a$ | $0.5$ | $0$ |
| Millimoles after reaction | $a - 0.5$ | $0$ | $0.5$ |

Since $\text{pH} = 10.04$, $\text{pOH} = 14 - 10.04 = 3.96$:

$$
3.96 = -\log K_b + \log \frac{0.5}{a - 0.5} \quad \text{(Equation 1)}
$$

**Case II ($20\text{ mL}$ of $0.1\text{ N}$ $\text{HCl} = 2\text{ mmol}$ $\text{HCl}$):**

| Species | $\text{BOH}$ | $\text{HCl}$ | $\text{BCl}$ |
| :--- | :--- | :--- | :--- |
| Millimoles before reaction | $a$ | $2$ | $0$ |
| Millimoles after reaction | $a - 2$ | $0$ | $2$ |

Since $\text{pH} = 9.14$, $\text{pOH} = 14 - 9.14 = 4.86$:

$$
4.86 = -\log K_b + \log \frac{2}{a - 2} \quad \text{(Equation 2)}
$$

Subtract Equation 1 from Equation 2:

$$
4.86 - 3.96 = \log \frac{2}{a - 2} - \log \frac{0.5}{a - 0.5}
$$

$$
0.90 = \log \frac{2(a - 0.5)}{0.5(a - 2)} = \log \frac{4(a - 0.5)}{a - 2}
$$

Since $\log 8 \approx 0.903$:

$$
\frac{4(a - 0.5)}{a - 2} \approx 7.94 \implies 4a - 2 = 7.94a - 15.88 \implies 3.94a = 13.88 \implies a \approx 3.52\text{ mmol}
$$

Substitute $a \approx 3.52$ back into Equation 1:

$$
3.96 = -\log K_b + \log \frac{0.5}{3.02} = -\log K_b - 0.78 \implies -\log K_b = 4.74 \implies K_b = 1.81 \times 10^{-5}
$$

---

### Example 7: Comparing Buffer Capacities of $0.1\text{ M}$ vs. $0.2\text{ M}$ Acetate Buffers

Calculate the buffer capacity of $1\text{ L}$ solution of:
1. $0.1\text{ M}$ $\text{CH}_3\text{COOH}$ and $0.1\text{ M}$ $\text{CH}_3\text{COONa}$
2. $0.2\text{ M}$ $\text{CH}_3\text{COOH}$ and $0.2\text{ M}$ $\text{CH}_3\text{COONa}$
Given $\text{p}K_a(\text{CH}_3\text{COOH}) = 4.74$. Which will be a better buffer?

**Idea / Strategy:** Use the small-perturbation buffer capacity formula $\phi \approx \frac{2.303\,ab}{a+b}$, where $a$ and $b$ are the moles of weak acid and conjugate base in $1\text{ L}$.

1. For $0.1\text{ M}$ $\text{CH}_3\text{COOH}$ ($a = 0.1$) and $0.1\text{ M}$ $\text{CH}_3\text{COONa}$ ($b = 0.1$):

$$
\phi_1 = \frac{2.303 \times 0.1 \times 0.1}{0.1 + 0.1} = 0.11515
$$

2. For $0.2\text{ M}$ $\text{CH}_3\text{COOH}$ ($a = 0.2$) and $0.2\text{ M}$ $\text{CH}_3\text{COONa}$ ($b = 0.2$):

$$
\phi_2 = \frac{2.303 \times 0.2 \times 0.2}{0.2 + 0.2} = 0.2303
$$

Because the second buffer ($0.2\text{ M}$ each) has twice the buffer capacity ($0.2303 > 0.11515$), it can neutralize twice as much added acid or base for the same $\text{pH}$ shift and is therefore the **better buffer**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Simple buffer $\text{pH}$ | $\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b$ | $\text{WA–WB}$ salt in water at $25^\circ\text{C}$ (dimensionless) |
| Acidic buffer $\text{pH}$ | $\text{pH} = \text{p}K_a + \log\frac{[\text{Salt}]}{[\text{Acid}]}$ | Henderson-Hasselbalch equation for $\text{HA} + \text{NaA}$ (dimensionless) |
| Basic buffer $\text{pOH}$ and $\text{pH}$ | $\text{pOH} = \text{p}K_b + \log\frac{[\text{Salt}]}{[\text{Base}]}$, $\text{pH} = 14 - \text{pOH}$ | Henderson-Hasselbalch equation for $\text{BOH} + \text{BCl}$ at $25^\circ\text{C}$ |
| Buffer capacity (exact for $x$ mol acid) | $\phi = \frac{dx}{d(\Delta\text{pH})} = \frac{2.303(a+x)(b-x)}{a+b}$ | Moles of strong acid/base per unit $\Delta\text{pH}$ per $1\text{ L}$ ($\text{mol L}^{-1}\text{ pH}^{-1}$) |
| Buffer capacity (small $x$) | $\phi \approx \frac{2.303\,ab}{a+b}$ | Valid when $x \ll a, b$ ($\text{mol L}^{-1}\text{ pH}^{-1}$) |
| Maximum buffer capacity condition | $a = b$ (i.e. $[\text{WA}] = [\text{CB}]$) | Gives $\phi_{\max} = 1.1515\,a$ at $\text{pH} = \text{p}K_a$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting that complete neutralization destroys the buffer**
   - **Wrong:** Using $\text{pH} = \text{p}K_a + \log\frac{[\text{Salt}]}{[\text{Acid}]}$ when $100\text{ mL}$ of $0.1\text{ N}$ $\text{NaOH}$ neutralizes $100\text{ mL}$ of $0.1\text{ N}$ $\text{CH}_3\text{COOH}$ (giving $\log\frac{0.01}{0}$).
   - **Right:** At the equivalence point, no weak acid remains switch to the $\text{WA–SB}$ salt hydrolysis formula $\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C$.

2. **Plugging $\text{p}K_b$ directly into $\text{pH}$ instead of $\text{pOH}$ for basic buffers**
   - **Wrong:** Writing $\text{pH} = \text{p}K_b + \log\frac{[\text{Salt}]}{[\text{Base}]}$.
   - **Right:** Always compute $\text{pOH} = \text{p}K_b + \log\frac{[\text{Salt}]}{[\text{Base}]}$ first, then convert using $\text{pH} = 14 - \text{pOH}$.

3. **Confusing initial volume with remaining base after partial neutralization**
   - **Wrong:** In Example 4, taking moles of $B$ left as $0.01(1 - x)$ instead of subtracting the $0.01x$ moles neutralized by $\text{HCl}$.
   - **Right:** Every mole of strong acid $\text{HCl}$ consumes one mole of base $B$ and produces one mole of $\text{BH}^+$, so remaining $B$ is $0.01(1 - x) - 0.01x = 0.01(1 - 2x)$.

4. **Assuming a buffer works for arbitrarily large additions of strong acid or base**
   - **Wrong:** Applying the Henderson-Hasselbalch equation even when added $\text{HCl}$ exceeds the moles of conjugate base present.
   - **Right:** Check stoichiometry first. Once the limiting buffer component is exhausted, the excess strong acid or strong base controls the $\text{pH}$ directly.

---

## Quick Check (Try It Yourself)

1. A buffer is prepared by mixing $0.4\text{ M}$ $\text{CH}_3\text{COOH}$ ($\text{p}K_a = 4.74$) and $0.4\text{ M}$ $\text{CH}_3\text{COONa}$ in $1\text{ L}$ of solution. What is its $\text{pH}$ and its buffer capacity $\phi$?

<details>
<summary>Show Answer & Explanation</summary>

Since $[\text{Salt}] = [\text{Acid}] = 0.4\text{ M}$, the buffer is at its maximum buffer capacity:

$$
\text{pH} = \text{p}K_a + \log\frac{0.4}{0.4} = 4.74 + 0 = 4.74
$$

Using $\phi \approx \frac{2.303\,ab}{a+b}$ with $a = 0.4$ and $b = 0.4$:

$$
\phi = \frac{2.303 \times 0.4 \times 0.4}{0.4 + 0.4} = 2.303 \times 0.2 = 0.4606
$$

</details>

2. Explain why adding a few drops of $\text{NaOH}$ to an $\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$ buffer does not cause a sharp rise in $\text{pH}$.

<details>
<summary>Show Answer & Explanation</summary>

The $\text{OH}^-$ ions from the added $\text{NaOH}$ combine with the abundant $\text{NH}_4^+$ ions supplied by the completely dissociated salt $\text{NH}_4\text{Cl}$ to form feebly ionized $\text{NH}_4\text{OH}$:

$$
\text{NH}_4^+ + \text{OH}^- \rightleftharpoons \text{NH}_4\text{OH}
$$

Because $\text{OH}^-$ is removed to form a weak base, there is no significant increase in $[\text{OH}^-]$, and the $\text{pH}$ remains nearly constant.

</details>

3. Equal volumes of $0.1\text{ M}$ $\text{NH}_4\text{OH}$ ($\text{p}K_b = 4.74$) and $0.1\text{ M}$ $\text{CH}_3\text{COOH}$ ($\text{p}K_a = 4.74$) are mixed. What type of buffer is formed, and what is its $\text{pH}$ at $25^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

Complete neutralization occurs, forming a solution of $\text{CH}_3\text{COONH}_4$, which is a **simple buffer solution** (salt of a weak acid and a weak base). Its $\text{pH}$ is:

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b = 7 + \frac{4.74}{2} - \frac{4.74}{2} = 7.00
$$

</details>

