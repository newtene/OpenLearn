## Introduction

When you dissolve table salt ($\text{NaCl}$) in pure water, the solution stays completely neutral at $\text{pH} = 7$. Yet dissolve washing soda ($\text{Na}_2\text{CO}_3$) or ammonium chloride ($\text{NH}_4\text{Cl}$) in the exact same water, and the $\text{pH}$ shifts dramatically turning basic in one case and acidic in the other. Why do some salts leave water alone while others act like acids or bases?

Think of a salt as the offspring of an acid and a base. When a strong acid and a strong base neutralize each other, neither parent's leftover ion has the chemical urge to pull apart water molecules. When one (or both) of the parents is weak, however, its leftover conjugate ion remembers its "weakness" and reacts with water to regenerate the weak acid or weak base a process called **salt hydrolysis**.

Before diving in, make sure you are comfortable with:
- Strong vs. weak electrolytes (complete vs. partial ionization)
- Acid and base dissociation constants ($K_a$, $K_b$, $\text{p}K_a$, $\text{p}K_b$)
- The ionic product of water ($K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25^\circ\text{C}$) and the $\text{pH}$ scale

## What Are Salts? Definition, Properties, and Classification

**Salts** are ionic compounds formed when their positive part (cation) comes from a base and their negative part (anion) comes from an acid.

### General Properties of Salts

1. Salts may taste salty, bitter, sweet, or be tasteless.
2. Aqueous solutions of salts may be acidic, basic, or neutral.
3. Fused (molten) salts and their aqueous solutions conduct electricity and undergo electrolysis.
4. Salts are generally crystalline solids.

### Classification of Salts

Depending on how completely the parent acid or base has been neutralized, salts are classified into three main types (normal, acid, and basic salts):

| Type of Salt | How It Is Formed | Key Structural Feature | Examples |
| :--- | :--- | :--- | :--- |
| **Normal Salt** | Loss of all possible replaceable $\text{H}^+$ ions from an acid | No replaceable $\text{H}$ atoms or $\text{OH}^-$ groups | $\text{NaCl}$, $\text{NaNO}_3$, $\text{K}_2\text{SO}_4$, $\text{Ca}_3(\text{PO}_4)_2$, $\text{Na}_3\text{BO}_3$, $\text{Na}_2\text{HPO}_3$, $\text{NaH}_2\text{PO}_2$ |
| **Acid Salt** | Incomplete neutralization of a polybasic acid | Contains one or more replaceable $\text{H}$ atoms; forms normal salt with a base | $\text{NaHCO}_3$, $\text{NaHSO}_4$, $\text{NaH}_2\text{PO}_4$, $\text{Na}_2\text{HPO}_4$ |
| **Basic Salt** | Incomplete neutralization of a polyacidic base | Contains one or more hydroxyl ($\text{OH}^-$) groups; forms normal salt with an acid | $\text{Zn(OH)Cl}$, $\text{Mg(OH)Cl}$, $\text{Fe(OH)}_2\text{Cl}$, $\text{Bi(OH)}_2\text{Cl}$ |

Notice a subtle trap in the table: $\text{Na}_2\text{HPO}_3$ and $\text{NaH}_2\text{PO}_2$ still contain hydrogen atoms, yet they are **normal salts**. Because $\text{H}_3\text{PO}_3$ is dibasic and $\text{H}_3\text{PO}_2$ is monobasic, those remaining hydrogens are bonded directly to phosphorus and are not replaceable $\text{H}^+$ ions.

## Salt Hydrolysis: Mechanism and Extent

**Salt hydrolysis** is the process in which water reacts with the cation, the anion, or both ions of a dissolved salt to change the concentrations of $\text{H}^+$ and $\text{OH}^-$ ions in water.

Chemically, salt hydrolysis is the **reverse process of neutralization**:

$$
\text{Water} + \text{Salt} \rightleftharpoons \text{Acid} + \text{Base} \qquad (\Delta H = +\text{ve})
$$

Because neutralization is exothermic, its reverse salt hydrolysis is endothermic ($\Delta H = +\text{ve}$). When a solid salt $\text{BA}$ is added to water, it first dissolves and dissociates completely into ions (unless otherwise specified):

$$
\text{BA}(s) \longrightarrow \text{BA}(aq) \longrightarrow \text{B}^+(aq) + \text{A}^-(aq)
$$

Once in solution, the ions may react with water in two ways:
- **Anionic hydrolysis:** The anion acts as a Brønsted–Lowry base, accepting a proton from water to produce $\text{OH}^-$ ions:

$$
\text{A}^-(aq) + \text{H}_2\text{O}(l) \rightleftharpoons \text{HA}(aq) + \text{OH}^-(aq)
$$

- **Cationic hydrolysis:** The cation acts as a Brønsted–Lowry acid, donating a proton to water to produce $\text{H}_3\text{O}^+$ ions:

$$
\text{B}^+(aq) + 2\text{H}_2\text{O}(l) \rightleftharpoons \text{BOH}(aq) + \text{H}_3\text{O}^+(aq)
$$

```mermaid
flowchart TD
    A["Salt BA dissolves in water: B+(aq) + A-(aq)"] --> B["Anionic Hydrolysis: A- + H2O <=> HA + OH-"]
    A --> C["Cationic Hydrolysis: B+ + 2H2O <=> BOH + H3O+"]
    B --> D["Complete: H-, NH2-"]
    B --> E["Limited: CN-, CH3COO-, NO2-, S2-"]
    B --> F["None: Cl-, HSO4-, NO3-, ClO4-"]
    C --> G["Complete: PH4+"]
    C --> H["Limited: NH4+, C6H5NH3+, CH3NH3+"]
    C --> I["None: Alkali & Alkaline Earth Metal Ions"]
```

### Extent of Anionic and Cationic Hydrolysis

Not every ion reacts with water to the same degree. Whether an ion undergoes complete hydrolysis, limited hydrolysis, or no hydrolysis depends on its strength relative to water and $\text{OH}^-$ / $\text{H}_3\text{O}^+$:

| Hydrolysis Category | Anionic Hydrolysis Condition & Examples | Cationic Hydrolysis Condition & Examples |
| :--- | :--- | :--- |
| **Complete hydrolysis** | Anions stronger base than $\text{OH}^-$ (conjugate acids weaker than $\text{H}_2\text{O}$).; Examples: $\text{H}^- + \text{H}_2\text{O} \longrightarrow \text{H}_2 + \text{OH}^-$; $\text{NH}_2^- + \text{H}_2\text{O} \longrightarrow \text{NH}_3 + \text{OH}^-$ | Cations stronger acid than $\text{H}_3\text{O}^+$ (conjugate bases much weaker than $\text{H}_2\text{O}$).; Example: $\text{PH}_4^+ + \text{H}_2\text{O} \longrightarrow \text{H}_3\text{O}^+ + \text{PH}_3$ |
| **Limited hydrolysis** | Anions weaker base than $\text{OH}^-$ (conjugate acids stronger than $\text{H}_2\text{O}$ but weaker than $\text{H}_3\text{O}^+$).; Examples: $\text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{HCN} + \text{OH}^-$; also $\text{CH}_3\text{COO}^-$, $\text{NO}_2^-$, $\text{S}^{2-}$ | Cations weaker acid than $\text{H}_3\text{O}^+$ (conjugate bases stronger than $\text{H}_2\text{O}$ but weaker than $\text{OH}^-$).; Examples: $\text{NH}_4^+ + 2\text{H}_2\text{O} \rightleftharpoons \text{NH}_4\text{OH} + \text{H}_3\text{O}^+$; also $\text{C}_6\text{H}_5\text{NH}_3^+$, $\text{CH}_3\text{NH}_3^+$ |
| **No hydrolysis** | Anions weaker base than $\text{OH}^-$ (conjugate acids stronger than both $\text{H}_2\text{O}$ and $\text{H}_3\text{O}^+$).; Examples: $\text{Cl}^-$, $\text{HSO}_4^-$, $\text{NO}_3^-$, $\text{ClO}_4^-$ | Cations weaker acid than $\text{H}_3\text{O}^+$ (conjugate bases stronger than both $\text{H}_2\text{O}$ and $\text{OH}^-$).; Examples: Alkali and alkaline earth metal ions (e.g., $\text{Na}^+$) |

## Hydrolysis of Strong Acid–Strong Base (SA–SB) Salts

Salts such as $\text{NaCl}$, $\text{BaCl}_2$, $\text{Na}_2\text{SO}_4$, and $\text{KClO}_4$ are formed from a strong acid and a strong base. Neither the cation (such as $\text{Na}^+$) nor the anion (such as $\text{Cl}^-$) hydrolyzes in water. Writing out the ions confirms why:

![The pH scale showing acidic values below 7, neutral at 7, and basic or alkaline values above 7](assets/ph-scale-acidic-basic.webp)
*Figure: The pH scale: SA–SB salt solutions remain neutral at pH 7, whereas SA–WB salts shift into the acidic region (pH < 7) and WA–SB salts shift into the basic region (pH > 7).*

$$
\text{Na}^+ + \text{Cl}^- + \text{H}_2\text{O} \rightleftharpoons \text{Na}^+ + \text{OH}^- + \text{H}^+ + \text{Cl}^-
$$

Cancelling the spectator ions $\text{Na}^+$ and $\text{Cl}^-$ leaves only the self-ionization of water:

$$
\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-
$$

This is not salt hydrolysis. Therefore:
1. Hydrolysis of a strong acid–strong base ($\text{SA–SB}$) salt is not possible.
2. The solution remains **neutral** ($\text{pH} = \text{pOH} = 7$ at $25^\circ\text{C}$).

## Hydrolysis of Strong Acid–Weak Base (SA–WB) Salts

Examples of $\text{SA–WB}$ salts include $\text{NH}_4\text{Cl}$, $(\text{NH}_4)_2\text{SO}_4$, $\text{CaSO}_4$, $\text{Ca(NO}_3)_2$, $\text{ZnCl}_2$, $\text{CuCl}_2$, and $\text{CaCl}_2$.

Because the anion (e.g., $\text{Cl}^-$) comes from a strong acid, it does not hydrolyze. Only the cation from the weak base (e.g., $\text{NH}_4^+$) reacts with water:

$$
\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4\text{OH} + \text{H}^+
$$

Since $\text{H}^+$ ions are produced, this is **cationic hydrolysis**, and the resulting solution is **acidic** ($\text{pH} < 7$).

### Derivation of $K_h$, $h$, and $\text{pH}$ for SA–WB Salts

For the cationic hydrolysis equilibrium of $\text{NH}_4^+$, the hydrolysis constant $K_h$ is:

$$
K_h = \frac{[\text{NH}_4\text{OH}][\text{H}^+]}{[\text{NH}_4^+]}
$$

The dissociation constant $K_b$ of the weak base $\text{NH}_4\text{OH}$ and the ionic product $K_w$ of water are:

$$
K_b = \frac{[\text{NH}_4^+][\text{OH}^-]}{[\text{NH}_4\text{OH}]}, \qquad K_w = [\text{H}^+][\text{OH}^-]
$$

Multiplying $K_h$ and $K_b$ cancels $[\text{NH}_4\text{OH}]$ and $[\text{NH}_4^+]$:

$$
K_h \times K_b = \frac{[\text{NH}_4\text{OH}][\text{H}^+]}{[\text{NH}_4^+]} \times \frac{[\text{NH}_4^+][\text{OH}^-]}{[\text{NH}_4\text{OH}]} = [\text{H}^+][\text{OH}^-] = K_w
$$

$$
K_h = \frac{K_w}{K_b}
$$

Next, let $C$ be the initial molar concentration of the salt and $h$ be the **degree of hydrolysis** (the fraction of salt hydrolyzed at equilibrium):

| Species | $\text{NH}_4^+$ | $\text{H}_2\text{O}$ | $\text{NH}_4\text{OH}$ | $\text{H}^+$ |
| :--- | :--- | :--- | :--- | :--- |
| **Initial** | $C$ | excess | $0$ | $0$ |
| **At Equilibrium** | $C(1 - h)$ | excess | $Ch$ | $Ch$ |

Substituting into the $K_h$ expression:

$$
K_h = \frac{(Ch)(Ch)}{C(1 - h)} = \frac{Ch^2}{1 - h}
$$

When $h \ll 1$, we approximate $1 - h \approx 1$, which gives $K_h = Ch^2$:

$$
h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{K_w}{K_b C}}
$$

From the equilibrium table, $[\text{H}^+] = Ch$:

$$
[\text{H}^+] = C\sqrt{\frac{K_w}{K_b C}} = \sqrt{\frac{K_w C}{K_b}}
$$

Taking $-\log$ on both sides (with $\text{p}K_w = 14$ at $25^\circ\text{C}$):

$$
\text{pH} = -\log\left(\frac{K_w C}{K_b}\right)^{1/2} = -\frac{1}{2}\log K_w - \frac{1}{2}\log C + \frac{1}{2}\log K_b
$$

$$
\text{pH} = 7 - \frac{1}{2}\text{p}K_b - \frac{1}{2}\log C
$$

### Example 1: Centinormal $\text{NH}_4\text{Cl}$ Solution

Find $K_h$, degree of hydrolysis $h$, $[\text{H}^+]$, and $\text{pH}$ of a $10^{-2}\text{ N}$ solution of $\text{NH}_4\text{Cl}$, given $K_b(\text{NH}_4\text{OH}) = 10^{-6}$ and $K_w = 10^{-14}$.

**Idea / Strategy:** $\text{NH}_4\text{Cl}$ is an $\text{SA–WB}$ salt (with $n$-factor $1$, so $C = 10^{-2}\text{ M}$). Compute $K_h$ from $K_w / K_b$, then find $h$, $[\text{H}^+]$, and $\text{pH}$ step by step.

1. Hydrolysis constant:

$$
K_h = \frac{K_w}{K_b} = \frac{10^{-14}}{10^{-6}} = 10^{-8}
$$

2. Degree of hydrolysis:

$$
h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{10^{-8}}{10^{-2}}} = \sqrt{10^{-6}} = 10^{-3}
$$

3. Hydrogen ion concentration:

$$
[\text{H}^+] = Ch = 10^{-2} \times 10^{-3} = 10^{-5}\text{ M}
$$

4. $\text{pH}$ of the solution:

$$
\text{pH} = -\log[\text{H}^+] = -\log(10^{-5}) = 5
$$

### Example 2: Mass of $\text{NH}_4\text{Cl}$ Required for a Target $\text{pH}$

How many grams of $\text{NH}_4\text{Cl}$ should be dissolved per litre of solution to have a $\text{pH}$ of $5.13$? ($K_b$ for $\text{NH}_3$ is $1.8 \times 10^{-5}$; molar mass of $\text{NH}_4\text{Cl} = 53.5\text{ g mol}^{-1}$.)

**Idea / Strategy:** Use the $\text{SA–WB}$ $\text{pH}$ formula to solve for the molar concentration $C$, then multiply by the molar mass to get grams per litre.

1. Convert $K_b$ to $\text{p}K_b$:

$$
\text{p}K_b = -\log(1.8 \times 10^{-5}) = 4.74
$$

2. Substitute into $\text{pH} = \frac{1}{2}(\text{p}K_w - \text{p}K_b - \log C)$:

$$
5.13 = \frac{1}{2}(14 - 4.74 - \log C)
$$

$$
10.26 = 14 - 4.74 - \log C = 9.26 - \log C
$$

$$
\log C = 9.26 - 10.26 = -1.0 \implies C = 10^{-1}\text{ M}
$$

3. Mass of $\text{NH}_4\text{Cl}$ per litre:

$$
\text{Mass} = C \times M = 10^{-1}\text{ mol L}^{-1} \times 53.5\text{ g mol}^{-1} = 5.35\text{ g L}^{-1}
$$

## Hydrolysis of Weak Acid–Strong Base (WA–SB) Salts

Examples of $\text{WA–SB}$ salts include $\text{KCN}$, $\text{NaCN}$, $\text{K}_2\text{CO}_3$, $\text{BaCO}_3$, $\text{K}_3\text{PO}_4$, $\text{CH}_3\text{COONa}$, and $\text{Na}_3\text{PO}_4$.

Here, the cation from the strong base (e.g., $\text{Na}^+$) does not hydrolyze. Only the anion from the weak acid (e.g., $\text{CN}^-$) reacts with water:

$$
\text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{HCN} + \text{OH}^-
$$

Because $\text{OH}^-$ ions are produced, this is **anionic hydrolysis**, and the solution is **basic** ($\text{pH} > 7$).

### Derivation of $K_h$, $h$, and $\text{pH}$ for WA–SB Salts

For $\text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{HCN} + \text{OH}^-$:

$$
K_h = \frac{[\text{HCN}][\text{OH}^-]}{[\text{CN}^-]}, \qquad K_a = \frac{[\text{H}^+][\text{CN}^-]}{[\text{HCN}]}, \qquad K_w = [\text{H}^+][\text{OH}^-]
$$

Multiplying $K_h$ and $K_a$ gives $K_h \times K_a = K_w$, so:

$$
K_h = \frac{K_w}{K_a}
$$

Setting up an equilibrium table with initial salt concentration $C$ and degree of hydrolysis $h$ gives $[\text{CN}^-] = C(1 - h)$, $[\text{HCN}] = Ch$, and $[\text{OH}^-] = Ch$:

$$
K_h = \frac{Ch^2}{1 - h}
$$

Assuming $h \ll 1$ ($1 - h \approx 1$), we get $K_h = Ch^2$:

$$
h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{K_w}{K_a C}}
$$

Now find $[\text{OH}^-]$ and $[\text{H}^+]$:

$$
[\text{OH}^-] = Ch = \sqrt{\frac{K_w C}{K_a}}
$$

$$
[\text{H}^+] = \frac{K_w}{[\text{OH}^-]} = \frac{K_w}{\sqrt{\frac{K_w C}{K_a}}} = \sqrt{\frac{K_w K_a}{C}}
$$

Taking $-\log$ on both sides (at $25^\circ\text{C}$, $\text{p}K_w = 14$):

$$
\text{pH} = -\frac{1}{2}\left[\log K_w + \log K_a - \log C\right]
$$

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C
$$

### Example 3: $0.01\text{ M}$ $\text{NaCN}$ Solution

Calculate the $\text{pH}$ and degree of hydrolysis of a $0.01\text{ M}$ solution of $\text{NaCN}$, given $K_a$ for $\text{HCN}$ is $6.2 \times 10^{-12}$.

**Idea / Strategy:** $\text{NaCN}$ is a $\text{WA–SB}$ salt. First find $K_h = K_w / K_a$. Since $K_h$ is relatively large ($1.6 \times 10^{-3}$), solve $\frac{x^2}{0.01} = K_h$ directly to find $[\text{OH}^-] = x$, then $[\text{H}_3\text{O}^+]$ and $\text{pH}$.

1. Hydrolysis constant:

$$
K_h = \frac{K_w}{K_a} = \frac{10^{-14}}{6.2 \times 10^{-12}} = 1.6 \times 10^{-3}
$$

2. Let $x$ moles per litre of $\text{CN}^-$ undergo hydrolysis. Assuming $0.01 - x \approx 0.01$:

$$
K_h = \frac{x \times x}{0.01} = 1.6 \times 10^{-3} \implies x^2 = 1.6 \times 10^{-5} \implies x = 4 \times 10^{-3}\text{ M}
$$

3. Calculate $[\text{H}_3\text{O}^+]$ and $\text{pH}$:

$$
[\text{OH}^-] = 4 \times 10^{-3}\text{ M} \implies [\text{H}_3\text{O}^+] = \frac{K_w}{[\text{OH}^-]} = \frac{10^{-14}}{4 \times 10^{-3}} = 0.25 \times 10^{-11}\text{ M}
$$

$$
\text{pH} = -\log(0.25 \times 10^{-11}) = 11.6020
$$

4. Degree of hydrolysis:

$$
h = \frac{x}{0.01} = \frac{4 \times 10^{-3}}{0.01} = 4 \times 10^{-1} = 0.4
$$

### Example 4: $0.01\text{ N}$ Sodium Acetate ($\text{CH}_3\text{COONa}$)

Calculate (i) $K_h$, (ii) degree of hydrolysis $h$, and (iii) $\text{pH}$ for a $0.01\text{ N}$ solution of $\text{CH}_3\text{COONa}$, given $K_a(\text{CH}_3\text{COOH}) = 1.9 \times 10^{-5}$.

**Idea / Strategy:** $\text{CH}_3\text{COONa}$ is a $\text{WA–SB}$ salt ($C = 0.01\text{ M}$). Compute $K_h$, then $h = \sqrt{K_h / C}$, then $[\text{OH}^-] = Ch$, $\text{pOH}$, and $\text{pH} = 14 - \text{pOH}$.

1. Hydrolysis constant:

$$
K_h = \frac{K_w}{K_a} = \frac{10^{-14}}{1.9 \times 10^{-5}} = 5.26 \times 10^{-10}
$$

2. Degree of hydrolysis:

$$
h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{5.26 \times 10^{-10}}{0.01}} = 2.29 \times 10^{-4}
$$

3. $[\text{OH}^-]$, $\text{pOH}$, and $\text{pH}$:

$$
[\text{OH}^-] = Ch = 0.01 \times 2.29 \times 10^{-4} = 2.29 \times 10^{-6}\text{ M}
$$

$$
\text{pOH} = -\log(2.29 \times 10^{-6}) = 5.64 \implies \text{pH} = 14 - 5.64 = 8.36
$$

### Example 5: $[\text{H}^+]$ in $0.1\text{ M}$ $\text{CH}_3\text{COONa}$

Find the concentration of $[\text{H}^+]$ in a $0.1\text{ M}$ $\text{CH}_3\text{COONa}$ solution ($K_a = 10^{-5}$).

**Idea / Strategy:** Apply $[\text{H}^+] = \sqrt{\frac{K_w K_a}{C}}$ directly for a $\text{WA–SB}$ salt.

$$
[\text{H}^+] = \sqrt{\frac{K_w K_a}{C}} = \sqrt{\frac{10^{-14} \times 10^{-5}}{10^{-1}}} = \sqrt{10^{-18}} = 10^{-9}\text{ M}
$$

### Example 6: $0.5\text{ M}$ $\text{Na}_3\text{PO}_4$ Solution

Calculate the $\text{pH}$ of $0.5\text{ M}$ $\text{Na}_3\text{PO}_4$ in aqueous solution, given $K_b(\text{PO}_4^{3-}) = 2.4 \times 10^{-2}$ for $\text{PO}_4^{3-} + \text{H}_2\text{O} \rightleftharpoons \text{HPO}_4^{2-} + \text{OH}^-$.

**Idea / Strategy:** $\text{HPO}_4^{2-}$ and $\text{PO}_4^{3-}$ form a conjugate acid–base pair, so $K_a(\text{HPO}_4^{2-}) = K_w / K_b(\text{PO}_4^{3-})$. Then apply the $\text{WA–SB}$ $\text{pH}$ formula.

1. Find $K_a(\text{HPO}_4^{2-})$ and $\text{p}K_a$:

$$
K_a(\text{HPO}_4^{2-}) = \frac{10^{-14}}{2.4 \times 10^{-2}} = 4.17 \times 10^{-13} \implies \text{p}K_a = -\log(4.17 \times 10^{-13}) = 12.38
$$

2. Calculate $\text{pH}$:

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C = 7 + \frac{1}{2}(12.38) + \frac{1}{2}\log(0.5) = 13.04
$$

## Hydrolysis of Weak Acid–Weak Base (WA–WB) Salts

Examples of $\text{WA–WB}$ salts include $\text{NH}_4\text{CN}$, $\text{CH}_3\text{COONH}_4$, $\text{CaCO}_3$, $(\text{NH}_4)_2\text{CO}_3$, and $\text{ZnHPO}_3$.

Here, **both** the cation and the anion hydrolyze simultaneously:

$$
\text{NH}_4^+ + \text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4\text{OH} + \text{HCN}
$$

Because both $\text{H}^+$ and $\text{OH}^-$ tendencies are present, the solution is nearly neutral ($\text{pH}$ close to $7$), and whether it leans slightly acidic or slightly basic depends on the relative strengths of the parent acid ($K_a$) and parent base ($K_b$):

| Property | $K_a > K_b$ | $K_b > K_a$ | $K_a = K_b$ |
| :--- | :--- | :--- | :--- |
| **Hydrolysis** | Cationic–anionic | Anionic–cationic | Neutral hydrolysis |
| **Nature of Solution** | Acidic | Basic | Neutral |
| **pH** | $\text{pH} < 7$ | $\text{pH} > 7$ | $\text{pH} = 7$ |

### Derivation of $K_h$, $h$, and $\text{pH}$ for WA–WB Salts

For $\text{NH}_4^+ + \text{CN}^- + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4\text{OH} + \text{HCN}$:

$$
K_h = \frac{[\text{NH}_4\text{OH}][\text{HCN}]}{[\text{NH}_4^+][\text{CN}^-]}
$$

Multiplying $K_h$ by $K_b(\text{NH}_4\text{OH})$ and $K_a(\text{HCN})$:

$$
K_h \times K_b \times K_a = \frac{[\text{NH}_4\text{OH}][\text{HCN}]}{[\text{NH}_4^+][\text{CN}^-]} \times \frac{[\text{NH}_4^+][\text{OH}^-]}{[\text{NH}_4\text{OH}]} \times \frac{[\text{H}^+][\text{CN}^-]}{[\text{HCN}]} = [\text{H}^+][\text{OH}^-] = K_w
$$

$$
K_h = \frac{K_w}{K_a K_b}
$$

For an initial salt concentration $C$, at equilibrium $[\text{NH}_4^+] = C(1 - h)$, $[\text{CN}^-] = C(1 - h)$, $[\text{NH}_4\text{OH}] = Ch$, and $[\text{HCN}] = Ch$. Thus:

$$
K_h = \frac{(Ch)(Ch)}{C(1 - h) \times C(1 - h)} = \frac{h^2}{(1 - h)^2}
$$

Notice that **$C$ cancels out completely**! Assuming $h \ll 1$ ($1 - h \approx 1$), we get $K_h = h^2$:

$$
h = \sqrt{K_h} = \sqrt{\frac{K_w}{K_a K_b}}
$$

**Key takeaway:** The degree of hydrolysis $h$ of a $\text{WA–WB}$ salt **does not depend on the concentration $C$** of the salt.

To find the $\text{pH}$, use the acid dissociation expression for $\text{HCN}$:

$$
K_a = \frac{[\text{H}^+][\text{CN}^-]}{[\text{HCN}]} \implies [\text{H}^+] = \frac{K_a [\text{HCN}]}{[\text{CN}^-]} = \frac{K_a \times Ch}{C(1 - h)} = \frac{K_a h}{1 - h}
$$

With $1 - h \approx 1$, substitute $h = \sqrt{\frac{K_w}{K_a K_b}}$:

$$
[\text{H}^+] = K_a \sqrt{\frac{K_w}{K_a K_b}} = \sqrt{\frac{K_w K_a}{K_b}}
$$

Taking $-\log$ on both sides (at $25^\circ\text{C}$, $\text{p}K_w = 14$):

$$
\text{pH} = -\frac{1}{2}\left[\log K_w + \log K_a - \log K_b\right]
$$

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b
$$

### Example 7: Mixing $25\text{ mL}$ of $0.1\text{ M}$ $\text{NH}_4\text{OH}$ and $25\text{ mL}$ of $0.1\text{ M}$ $\text{CH}_3\text{COOH}$

Calculate the $\text{pH}$ of the mixture obtained by adding $25\text{ mL}$ of $0.1\text{ M}$ $\text{NH}_4\text{OH}$ to $25\text{ mL}$ of $0.1\text{ M}$ $\text{CH}_3\text{COOH}$, given $K_a = 1.8 \times 10^{-5}$ and $K_b = 1.8 \times 10^{-5}$.

**Idea / Strategy:** Check millimoles first to see what remains after neutralization. Equal millimoles of weak acid and weak base react completely to form a $\text{WA–WB}$ salt ($\text{CH}_3\text{COONH}_4$), whose $\text{pH}$ is governed by salt hydrolysis.

| Species | $\text{NH}_4\text{OH}$ | $\text{CH}_3\text{COOH}$ | $\text{CH}_3\text{COONH}_4$ | $\text{H}_2\text{O}$ |
| :--- | :--- | :--- | :--- | :--- |
| **Initial millimoles** | $25 \times 0.1 = 2.5$ | $25 \times 0.1 = 2.5$ | $0$ | $0$ |
| **Final millimoles** | $0$ | $0$ | $2.5$ | $2.5$ |

Since only the $\text{WA–WB}$ salt $\text{CH}_3\text{COONH}_4$ is present:

$$
\text{pH} = \frac{\text{p}K_w + \text{p}K_a - \text{p}K_b}{2} = \frac{1}{2}\left(-\log 10^{-14} - \log(1.8 \times 10^{-5}) + \log(1.8 \times 10^{-5})\right) = 7
$$

### Example 8: Degree of Hydrolysis of $0.1\text{ N}$ $\text{NH}_4\text{OH}$ + $0.1\text{ N}$ $\text{HCN}$

Calculate the degree of hydrolysis of a mixture containing $0.1\text{ N}$ $\text{NH}_4\text{OH}$ and $0.1\text{ N}$ $\text{HCN}$, given $K_a = 10^{-5}$ and $K_b = 10^{-5}$.

**Idea / Strategy:** The mixture forms the $\text{WA–WB}$ salt $\text{NH}_4\text{CN}$, so apply $h = \sqrt{\frac{K_w}{K_a K_b}}$ directly.

$$
h = \sqrt{\frac{K_w}{K_a K_b}} = \sqrt{\frac{10^{-14}}{10^{-5} \times 10^{-5}}} = \sqrt{10^{-14} \times 10^{10}} = \sqrt{10^{-4}} = 10^{-2}
$$

### Example 9: Comparing Degree of Hydrolysis Across Concentrations

1. **Which of the following has the highest degree of hydrolysis?**
   (A) $0.01\text{ M}$ $\text{NH}_4\text{Cl}$  (B) $0.1\text{ M}$ $\text{NH}_4\text{Cl}$  (C) $0.001\text{ M}$ $\text{NH}_4\text{Cl}$  (D) Same

   **Idea / Strategy:** $\text{NH}_4\text{Cl}$ is an $\text{SA–WB}$ salt, so $h = \sqrt{\frac{K_h}{C}}$. As $C$ decreases, $h$ increases. Therefore, **$0.001\text{ M}$ $\text{NH}_4\text{Cl}$ (C)** has the highest degree of hydrolysis.

2. **Which of the following has the lowest degree of hydrolysis?**
   (A) $0.01\text{ M}$ $\text{CH}_3\text{COONH}_4$  (B) $0.1\text{ M}$ $\text{CH}_3\text{COONH}_4$  (C) $0.001\text{ M}$ $\text{CH}_3\text{COONH}_4$  (D) Same

   **Idea / Strategy:** $\text{CH}_3\text{COONH}_4$ is a $\text{WA–WB}$ salt, so $h = \sqrt{\frac{K_w}{K_a K_b}}$ is independent of concentration $C$. Therefore, all three have the **same (D)** degree of hydrolysis.

## Hydrolysis of Amphiprotic Anions

Salts like $\text{NaHCO}_3$, $\text{NaHS}$, $\text{NaH}_2\text{PO}_4$, and $\text{Na}_2\text{HPO}_4$ contain an **amphiprotic anion** ($\text{HCO}_3^-$, $\text{HS}^-$, $\text{H}_2\text{PO}_4^-$, $\text{HPO}_4^{2-}$) alongside a non-hydrolyzing cation ($\text{Na}^+$). An amphiprotic anion can both donate a proton (ionization) and accept a proton from water (hydrolysis).

Taking $\text{NaHCO}_3$ as the prototype:

$$
\text{NaHCO}_3 \longrightarrow \text{Na}^+ + \text{HCO}_3^-
$$

The $\text{HCO}_3^-$ ion participates in two competing equilibria:
- **Hydrolysis (basic):** $\text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{H}_2\text{CO}_3 + \text{OH}^- \qquad \left(K_h = \frac{K_w}{K_{a1}}\right)$
- **Ionization (acidic):** $\text{HCO}_3^- + \text{H}_2\text{O} \rightleftharpoons \text{CO}_3^{2-} + \text{H}_3\text{O}^+ \qquad (K_{a2})$

### Derivation of $[\text{H}^+]$ and $\text{pH}$ for Amphiprotic Anions

Because $\text{H}^+$ and $\text{OH}^-$ produced in these two reactions also react with each other, both processes proceed to nearly the same extent, so we can safely assume:

$$
[\text{H}_2\text{CO}_3] \approx [\text{CO}_3^{2-}]
$$

From the first acid dissociation constant $K_{a1}$ of $\text{H}_2\text{CO}_3$ (since $\frac{K_w}{K_{a1}} = \frac{[\text{H}_2\text{CO}_3][\text{OH}^-]}{[\text{HCO}_3^-]}$ and $K_w = [\text{H}^+][\text{OH}^-]$):

$$
\frac{1}{K_{a1}} = \frac{[\text{H}_2\text{CO}_3]}{[\text{H}^+][\text{HCO}_3^-]}
$$

From the second acid dissociation constant $K_{a2}$:

$$
K_{a2} = \frac{[\text{CO}_3^{2-}][\text{H}^+]}{[\text{HCO}_3^-]}
$$

Dividing the first expression by the second (and substituting $[\text{H}_2\text{CO}_3] \approx [\text{CO}_3^{2-}]$):

$$
\frac{1}{K_{a1} K_{a2}} = \frac{[\text{H}_2\text{CO}_3]}{[\text{CO}_3^{2-}][\text{H}^+]^2} \approx \frac{1}{[\text{H}^+]^2}
$$

$$
[\text{H}^+] = \sqrt{K_{a1} K_{a2}}
$$

Taking $-\log$ on both sides gives a $\text{pH}$ independent of concentration:

$$
\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}
$$

By the same logic for the amphiprotic anions of phosphoric acid ($\text{H}_3\text{PO}_4$):
- For $\text{H}_2\text{PO}_4^-$ (which sits between $\text{H}_3\text{PO}_4$ and $\text{HPO}_4^{2-}$):

$$
\text{pH}(\text{H}_2\text{PO}_4^-) = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}
$$

- For $\text{HPO}_4^{2-}$ (which sits between $\text{H}_2\text{PO}_4^-$ and $\text{PO}_4^{3-}$):

$$
\text{pH}(\text{HPO}_4^{2-}) = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **SA–SB Salt $\text{pH}$** | $\text{pH} = 7$ | Neutral solution at $25^\circ\text{C}$; no hydrolysis |
| **SA–WB Hydrolysis Constant** | $K_h = \frac{K_w}{K_b}$ | Equilibrium constant for $\text{B}^+ + \text{H}_2\text{O} \rightleftharpoons \text{BOH} + \text{H}^+$ ($\text{mol L}^{-1}$) |
| **SA–WB Degree of Hydrolysis** | $h = \sqrt{\frac{K_w}{K_b C}}$ | Fraction hydrolyzed when $h \ll 1$ (unitless) |
| **SA–WB $\text{pH}$** | $\text{pH} = 7 - \frac{1}{2}\text{p}K_b - \frac{1}{2}\log C$ | Acidic solution ($\text{pH} < 7$ at $25^\circ\text{C}$) |
| **WA–SB Hydrolysis Constant** | $K_h = \frac{K_w}{K_a}$ | Equilibrium constant for $\text{A}^- + \text{H}_2\text{O} \rightleftharpoons \text{HA} + \text{OH}^-$ ($\text{mol L}^{-1}$) |
| **WA–SB Degree of Hydrolysis** | $h = \sqrt{\frac{K_w}{K_a C}}$ | Fraction hydrolyzed when $h \ll 1$ (unitless) |
| **WA–SB $\text{pH}$** | $\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C$ | Basic solution ($\text{pH} > 7$ at $25^\circ\text{C}$) |
| **WA–WB Hydrolysis Constant** | $K_h = \frac{K_w}{K_a K_b}$ | Equilibrium constant for $\text{B}^+ + \text{A}^- + \text{H}_2\text{O} \rightleftharpoons \text{BOH} + \text{HA}$ (unitless) |
| **WA–WB Degree of Hydrolysis** | $h = \sqrt{\frac{K_w}{K_a K_b}}$ | Independent of concentration $C$ when $h \ll 1$ (unitless) |
| **WA–WB $\text{pH}$** | $\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b$ | Acidic if $K_a > K_b$, basic if $K_b > K_a$, neutral if $K_a = K_b$ |
| **Amphiprotic Anion $[\text{H}^+]$** | $[\text{H}^+] = \sqrt{K_{a1} K_{a2}}$ | Hydrogen ion concentration for $\text{HCO}_3^-$, $\text{HS}^-$, $\text{H}_2\text{PO}_4^-$ ($\text{mol L}^{-1}$) |
| **Amphiprotic Anion $\text{pH}$** | $\text{pH} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$ (or $\frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$ for $\text{HPO}_4^{2-}$) | Independent of salt concentration $C$ |

## Common Mistakes and JEE Traps

1. **Treating $\text{Na}_2\text{HPO}_3$ or $\text{NaH}_2\text{PO}_2$ as acid salts:**
   - *Wrong:* Assuming any salt with $\text{H}$ in its formula is an acid salt.
   - *Right:* $\text{H}_3\text{PO}_3$ is dibasic and $\text{H}_3\text{PO}_2$ is monobasic, so $\text{Na}_2\text{HPO}_3$ and $\text{NaH}_2\text{PO}_2$ have lost all replaceable $\text{H}^+$ ions and are **normal salts**.

2. **Assuming degree of hydrolysis $h$ always increases on dilution:**
   - *Wrong:* Saying $h$ increases when $C$ decreases for $\text{CH}_3\text{COONH}_4$.
   - *Right:* $h \propto \frac{1}{\sqrt{C}}$ holds for $\text{SA–WB}$ and $\text{WA–SB}$ salts, but for **$\text{WA–WB}$ salts**, $h = \sqrt{\frac{K_w}{K_a K_b}}$ is **independent of concentration $C$**.

3. **Using $K_h = C h^2$ when $h$ is not small:**
   - *Wrong:* Blindly applying $h = \sqrt{K_h / C}$ even when $K_h / C$ is large (e.g., $0.01\text{ M}$ $\text{NaCN}$ where $h = 0.4$).
   - *Right:* $K_h = Ch^2$ requires $h \ll 1$. Always verify that $h < 0.1$ ($10\%$); otherwise, solve the exact quadratic $\frac{Ch^2}{1 - h} = K_h$.

4. **Using $\text{p}K_{a1}$ and $\text{p}K_{a2}$ for $\text{HPO}_4^{2-}$:**
   - *Wrong:* Calculating $\text{pH}(\text{Na}_2\text{HPO}_4)$ as $\frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$.
   - *Right:* $\text{HPO}_4^{2-}$ is in equilibrium with $\text{H}_2\text{PO}_4^-$ ($K_{a2}$) and $\text{PO}_4^{3-}$ ($K_{a3}$), so $\text{pH}(\text{HPO}_4^{2-}) = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$.

## Quick Check (Try It Yourself)

1. Classify $\text{Na}_2\text{HPO}_3$, $\text{NaHCO}_3$, and $\text{Zn(OH)Cl}$ as normal, acid, or basic salts.

<details>
<summary>Show Answer & Explanation</summary>

- $\text{Na}_2\text{HPO}_3$: **Normal salt** (all replaceable $\text{H}^+$ ions of dibasic $\text{H}_3\text{PO}_3$ are neutralized).
- $\text{NaHCO}_3$: **Acid salt** (incomplete neutralization of dibasic $\text{H}_2\text{CO}_3$; retains one replaceable $\text{H}$ atom).
- $\text{Zn(OH)Cl}$: **Basic salt** (incomplete neutralization of diacidic base $\text{Zn(OH)}_2$; retains one $\text{OH}^-$ group).

</details>

2. Calculate the $\text{pH}$ of a $0.1\text{ M}$ $\text{CH}_3\text{COONa}$ solution at $25^\circ\text{C}$, given $\text{p}K_a(\text{CH}_3\text{COOH}) = 4.74$.

<details>
<summary>Show Answer & Explanation</summary>

$\text{CH}_3\text{COONa}$ is a $\text{WA–SB}$ salt, so:

$$
\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C
$$

Substitute $\text{p}K_a = 4.74$ and $C = 0.1 = 10^{-1}\text{ M}$ ($\log C = -1$):

$$
\text{pH} = 7 + \frac{1}{2}(4.74) + \frac{1}{2}(-1) = 7 + 2.37 - 0.5 = 8.87
$$

</details>

3. What is the $\text{pH}$ of an aqueous solution of $\text{Na}_2\text{HPO}_4$ if $\text{p}K_{a1} = 3$, $\text{p}K_{a2} = 7$, and $\text{p}K_{a3} = 11$ for $\text{H}_3\text{PO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

$\text{HPO}_4^{2-}$ is an amphiprotic anion governed by $K_{a2}$ and $K_{a3}$:

$$
\text{pH} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2} = \frac{7 + 11}{2} = 9
$$

</details>

