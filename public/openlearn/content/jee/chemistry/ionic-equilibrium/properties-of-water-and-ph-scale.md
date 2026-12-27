## Introduction

Even the purest glass of water is not 100% neutral molecules a tiny fraction of water molecules constantly collide and split into hydrogen ions ($\text{H}^+$) and hydroxide ions ($\text{OH}^-$). This subtle self-ionization sets the baseline for all acid-base chemistry in aqueous solutions. Understanding how water behaves on its own and how we measure that behavior using the pH scale is essential before calculating the pH of acids, bases, salts, or buffers.

Think of pure water like a bustling marketplace where almost everyone holds onto their goods, but a few pairs constantly trade a single coin back and forth. At any instant, the number of buyers and sellers holding a coin is tiny and equal, keeping the market balanced. Adding an acid or a base simply tips that balance toward one side, while changing the temperature changes how energetically people trade.

**Prerequisites:** Basic familiarity with molarity ($\text{mol L}^{-1}$), logarithms ($\log_{10}$), chemical equilibrium constants ($K_{\text{eq}}$), and the Arrhenius concept of acids ($\text{H}^+$ donors) and bases ($\text{OH}^-$ donors).

---

## Properties of Pure Water

### Molarity (Molar Concentration) of Pure Water

Before we can measure what fraction of water ionizes, we need to know how many moles of water molecules are packed into one litre of pure water. Because pure water has a fixed density at room temperature, its molarity is a constant.

Take $1\text{ L}$ ($1000\text{ mL}$) of pure water with density $1\text{ g/cc}$ ($1\text{ g/mL}$). Its mass is $1000\text{ g}$, and the molar mass of $\text{H}_2\text{O}$ is $18\text{ g/mol}$.

$$
\text{Molarity of pure water} = \frac{\text{Number of moles}}{\text{Volume in litres}} = \frac{1000\text{ g/L}}{18\text{ g/mol}} = 55.55\text{ mol/L} = 55.55\text{ M}
$$

So every litre of pure water contains $55.55\text{ mol}$ of $\text{H}_2\text{O}$ molecules.

### Auto-Ionization and the Ionic Product of Water ($K_w$)

According to the Arrhenius concept, water undergoes slight self-ionization (auto-ionization):

$$
\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-
$$

Because pure water is in huge excess ($55.55\text{ M}$) and barely dissociates, its concentration remains essentially constant. Multiplying the equilibrium constant by $[\text{H}_2\text{O}]$ gives the **ionic product of water** ($K_w$), defined as the product of the molar concentrations of $\text{H}^+$ and $\text{OH}^-$ ions:

$$
K_w = [\text{H}^+][\text{OH}^-]
$$

Experimentally, at $25^\circ\text{C}$ ($298\text{ K}$):

$$
K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}
$$

In pure water at $25^\circ\text{C}$, every dissociated $\text{H}_2\text{O}$ molecule produces one $\text{H}^+$ and one $\text{OH}^-$, so $[\text{H}^+] = [\text{OH}^-] = 10^{-7}\text{ M}$.

### Effect of Temperature on $K_w$ and $pK_w$

Breaking the $\text{O}-\text{H}$ covalent bond during water dissociation requires energy, so the ionization of water is an **endothermic** process ($\Delta H > 0$). By Le Chatelier's principle, increasing the temperature shifts the equilibrium forward, producing more $\text{H}^+$ and $\text{OH}^-$ ions:

![Curve showing how the water ionization constant changes with temperature](assets/kw-vs-temperature-svg.webp)
*Figure: Temperature dependence of the water ionization constant, illustrating that water dissociation increases upon heating.*

- As temperature **increases**, $K_w$ **increases**.
- Since $pK_w = -\log K_w$, an increase in $K_w$ means $pK_w$ **decreases** with increasing temperature.
- Conversely, at temperatures below $25^\circ\text{C}$, $K_w < 10^{-14}$ and $pK_w > 14$.

### Degree of Dissociation of Water ($\alpha$)

How small is the fraction of water molecules that actually ionize at $25^\circ\text{C}$? We can calculate the **degree of dissociation** ($\alpha$) by dividing the concentration of dissociated water ($10^{-7}\text{ M}$) by the initial concentration of pure water ($55.55\text{ M}$).

$$
\alpha = \frac{\text{Decrease in concentration}}{\text{Initial concentration}} = \frac{10^{-7}}{55.55} = 1.8 \times 10^{-9} = 18 \times 10^{-10}
$$

Expressed as a percentage at $25^\circ\text{C}$:

$$
\% \text{ dissociation} = 1.8 \times 10^{-9} \times 100\% = 1.8 \times 10^{-7}\%
$$

Only about $1.8$ molecules out of every billion water molecules are ionized at any moment at $25^\circ\text{C}$!

### Dissociation (Ionization) Constant of Water ($K_a$ and $K_b$)

Water acts as both an acid (releasing $\text{H}^+$) and a base (releasing $\text{OH}^-$). Unlike $K_w$, which absorbs $[\text{H}_2\text{O}]$, the true **dissociation constant** ($K_a$ or $K_b$) explicitly includes $[\text{H}_2\text{O}] = 55.55\text{ M}$ in the denominator.

For the equilibrium $\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$ at $25^\circ\text{C}$:

$$
K_a = K_b = \frac{[\text{H}^+][\text{OH}^-]}{[\text{H}_2\text{O}]} = \frac{10^{-7} \times 10^{-7}}{55.55} = 1.8 \times 10^{-16}
$$

Taking the negative logarithm gives $pK_a$ and $pK_b$:

$$
pK_a = pK_b = -\log(1.8 \times 10^{-16}) = 16 - \log(1.8) = 15.74
$$

| Property of Pure Water (at $25^\circ\text{C}$) | Value |
| :--- | :--- |
| Molarity ($[\text{H}_2\text{O}]$) | $55.55\text{ M}$ |
| Ionic product ($K_w$) | $10^{-14}$ |
| Degree of dissociation ($\alpha$) | $1.8 \times 10^{-9}$ ($1.8 \times 10^{-7}\%$) |
| Dissociation constant ($K_a = K_b$) | $1.8 \times 10^{-16}$ |
| $pK_a = pK_b$ | $15.74$ |

---

## Acidity, Basicity, and Sorenson's pH Scale

![Sorenson's pH scale from 0 to 14 with acidic, neutral, and basic regions](assets/ph-scale.webp)
*Figure: The pH scale showing acidic (< 7), neutral (= 7), and basic (> 7) regions with common examples.*

### Acidic and Basic Strength

- **Acidic strength** is the tendency of an acid to donate $\text{H}_3\text{O}^+$ or $\text{H}^+$ ions in water. Greater tendency to give $\text{H}^+$ means higher acidic strength.
- **Basic strength** is the tendency of a base to donate $\text{OH}^-$ ions in water. Greater tendency to give $\text{OH}^-$ means higher basic strength.

### Sorenson's pH Scale and Activity

Because $[\text{H}^+]$ in aqueous solutions spans many orders of magnitude (such as $10^{-1}\text{ M}$ to $10^{-14}\text{ M}$), Sorenson introduced the **pH scale** to write hydrogen ion concentration in a compact logarithmic form.

$$
\text{pH} = -\log(a_{\text{H}^+})
$$

Here, $a_{\text{H}^+}$ is the **activity** of $\text{H}^+$ ions. In a dilute solution, $a_{\text{H}^+}$ equals the molar concentration of free $\text{H}^+$ (or $\text{H}_3\text{O}^+$) ions, but it is **unitless**. Similarly, $\text{pOH} = -\log[\text{OH}^-]$.

### Neutral, Acidic, and Basic Solutions at $25^\circ\text{C}$

For pure water at $25^\circ\text{C}$, $[\text{H}^+] = [\text{OH}^-] = 10^{-7}\text{ M}$, so:

$$
\text{pH} = -\log(10^{-7}) = 7 \quad \text{and} \quad \text{pOH} = -\log(10^{-7}) = 7
$$

This gives the classification of aqueous solutions at $25^\circ\text{C}$:

| Solution Type (at $25^\circ\text{C}$) | $\text{pH}$ Condition | $\text{pOH}$ Condition |
| :--- | :--- | :--- |
| Neutral | $\text{pH} = 7$ | $\text{pOH} = 7$ |
| Acidic | $\text{pH} < 7$ | $\text{pOH} > 7$ |
| Basic | $\text{pH} > 7$ | $\text{pOH} < 7$ |

As $\text{pH}$ decreases from $7$ toward $0$, acidic strength increases; as $\text{pH}$ increases from $7$ toward $14$, basic strength increases.

---

## Worked Examples

### Example 1: Ionic Product and Degree of Dissociation of Heavy Water ($\text{D}_2\text{O}$)

The dissociation constant ($K_d$) of heavy water ($\text{D}_2\text{O}$) is $4 \times 10^{-15}$ at $35^\circ\text{C}$. If its density is $1.04\text{ g/mL}$, calculate its ionic product ($K_w$) and degree of dissociation ($\alpha$).

**Idea / Strategy:** First find the molar concentration $C = [\text{D}_2\text{O}]$ using density and molar mass ($20\text{ g/mol}$ for $\text{D}_2\text{O}$). Then compute $K_w = K_d[\text{D}_2\text{O}]$, and finally use $[\text{D}^+] = \sqrt{K_w}$ to find $\alpha = \frac{[\text{D}^+]}{C} = \frac{\sqrt{K_w}}{C}$.

1. **Calculate the molarity of $\text{D}_2\text{O}$:**
   With density $1.04\text{ g/mL}$, $1\text{ L}$ ($1000\text{ mL}$) of $\text{D}_2\text{O}$ has a mass of $1040\text{ g}$. Since the molar mass of $\text{D}_2\text{O}$ is $20\text{ g/mol}$:

$$
C = [\text{D}_2\text{O}] = \frac{1040\text{ g/L}}{20\text{ g/mol}} = 52\text{ M}
$$

2. **Calculate the ionic product ($K_w$):**

$$
K_w = K_d [\text{D}_2\text{O}] = (4 \times 10^{-15}) \times 52 = 2.08 \times 10^{-13}
$$

3. **Calculate the degree of dissociation ($\alpha$):**
   In pure $\text{D}_2\text{O}$, $[\text{D}^+] = [\text{OD}^-] = \sqrt{K_w}$, so:

$$
\alpha = \frac{[\text{D}^+]}{C} = \frac{\sqrt{K_w}}{C} = \frac{\sqrt{2.08 \times 10^{-13}}}{52} \approx \frac{4.56 \times 10^{-7}}{52} \approx 8.77 \times 10^{-9}
$$

### Example 2: Ionic Product of $\text{H}_2\text{O}$ at $50^\circ\text{C}$

Calculate the ionic product of $\text{H}_2\text{O}$ at $50^\circ\text{C}$, given that $\Delta H = 13.7\text{ kcal}$ and $K_w = 10^{-14}$ at $25^\circ\text{C}$.

**Idea / Strategy:** Use the van 't Hoff equation relating equilibrium constants $K_1$ and $K_2$ at temperatures $T_1 = 298\text{ K}$ ($25^\circ\text{C}$) and $T_2 = 323\text{ K}$ ($50^\circ\text{C}$) with $R = 2\text{ cal mol}^{-1}\text{ K}^{-1}$ and $\Delta H = 13.7 \times 10^3\text{ cal}$.

1. **Set up the van 't Hoff equation:**

$$
\log\left(\frac{K_2}{K_1}\right) = \frac{\Delta H}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

2. **Substitute the known values:**

$$
\log\left(\frac{K_2}{10^{-14}}\right) = \frac{13.7 \times 10^3}{2.303 \times 2}\left(\frac{1}{298} - \frac{1}{323}\right)
$$

3. **Solve for $K_2$:**

$$
\log\left(\frac{K_2}{10^{-14}}\right) = \frac{13700}{4.606}\left(\frac{25}{298 \times 323}\right) \approx 2974.38 \times 2.597 \times 10^{-4} \approx 0.7725
$$

$$
\frac{K_2}{10^{-14}} = 10^{0.7725} \approx 5.92 \implies K_2 \approx 5.92 \times 10^{-14}
$$

As expected for an endothermic dissociation, $K_w$ increases from $10^{-14}$ at $25^\circ\text{C}$ to about $5.92 \times 10^{-14}$ at $50^\circ\text{C}$.

### Example 3: Finding $[\text{OH}^-]$ in an Aqueous $\text{H}_2\text{CO}_3$ Solution

The hydronium ion concentration in an aqueous $\text{H}_2\text{CO}_3$ solution is $4 \times 10^{-4}\text{ M}$ at $25^\circ\text{C}$. What is the $\text{OH}^-$ ion concentration in the solution?

(A) $0$
(B) $2.5 \times 10^{-10}\text{ M}$
(C) $2.5 \times 10^{3}\text{ M}$
(D) $2.5 \times 10^{-11}\text{ M}$

**Idea / Strategy:** In any aqueous solution at $25^\circ\text{C}$, the product $[\text{H}^+][\text{OH}^-]$ always equals $K_w = 10^{-14}$. Substitute $[\text{H}^+] = 4 \times 10^{-4}\text{ M}$ and solve for $[\text{OH}^-]$.

$$
K_w = [\text{H}^+][\text{OH}^-]
$$

$$
10^{-14} = (4 \times 10^{-4})[\text{OH}^-]
$$

$$
[\text{OH}^-] = \frac{10^{-14}}{4 \times 10^{-4}} = 0.25 \times 10^{-10} = 2.5 \times 10^{-11}\text{ M}
$$

**Correct Answer:** **(D)** $2.5 \times 10^{-11}\text{ M}$.

### Example 4: Temperature Dependence of $pK_w$

Select the correct option from the following:
1. $pK_w$ increases with increase of temperature
2. $pK_w$ decreases with increase of temperature
3. $pK_w = 14$ at all temperatures
4. $pK_w = \text{pH}$ at all temperatures

**Idea / Strategy:** Recall that water dissociation is endothermic, so $K_w$ increases as temperature rises, and examine how $pK_w = -\log K_w$ responds.

1. Because $\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$ is endothermic, heating shifts the equilibrium forward and increases $K_w$.
2. Since $pK_w = -\log K_w$, a larger $K_w$ gives a smaller $pK_w$.
3. $pK_w = 14$ only at $25^\circ\text{C}$, not at all temperatures. For pure water, $\text{pH} = \frac{pK_w}{2}$, not $pK_w$.

**Correct Answer:** **Option 2** ($pK_w$ decreases with increase of temperature).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Molarity of pure water | $[\text{H}_2\text{O}] = \frac{1000\text{ g/L}}{18\text{ g/mol}} = 55.55\text{ M}$ | Moles of $\text{H}_2\text{O}$ per litre ($\text{mol L}^{-1}$) |
| Ionic product of water | $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ (at $25^\circ\text{C}$) | Equilibrium ion product ($\text{mol}^2\text{ L}^{-2}$ or unitless in activity form) |
| Degree of dissociation | $\alpha = \frac{[\text{H}^+]}{[\text{H}_2\text{O}]} = \frac{10^{-7}}{55.55} = 1.8 \times 10^{-9}$ (at $25^\circ\text{C}$) | Fraction of water ionized (dimensionless) |
| Ionization constant of water | $K_a = K_b = \frac{[\text{H}^+][\text{OH}^-]}{[\text{H}_2\text{O}]} = 1.8 \times 10^{-16}$ (at $25^\circ\text{C}$) | True dissociation constant ($pK_a = pK_b = 15.74$) |
| Sorenson's pH | $\text{pH} = -\log(a_{\text{H}^+}) \approx -\log[\text{H}^+]$ | Acidity measure; $a_{\text{H}^+}$ is unitless activity |
| Neutrality at $25^\circ\text{C}$ | $\text{pH} = \text{pOH} = 7$ | Neutral ($\text{pH} < 7$ acidic, $\text{pH} > 7$ basic) |

---

## Common Mistakes and JEE Traps

- **Wrong:** Assuming $pK_w = 14$ and neutral $\text{pH} = 7$ at all temperatures.
  **Right:** $K_w = 10^{-14}$ ($pK_w = 14$, neutral $\text{pH} = 7$) holds only at $25^\circ\text{C}$. At higher temperatures, $K_w$ increases, $pK_w$ decreases, and the neutral $\text{pH} = \frac{pK_w}{2}$ drops below $7$.
- **Wrong:** Confusing the ionic product $K_w = 10^{-14}$ with the dissociation constant $K_a = 1.8 \times 10^{-16}$.
  **Right:** $K_w = [\text{H}^+][\text{OH}^-]$ omits $[\text{H}_2\text{O}]$, whereas $K_a = K_b = \frac{[\text{H}^+][\text{OH}^-]}{[\text{H}_2\text{O}]} = \frac{K_w}{55.55} = 1.8 \times 10^{-16}$, giving $pK_a = pK_b = 15.74$.
- **Wrong:** Thinking $a_{\text{H}^+}$ has units of $\text{mol/L}$ inside $\text{pH} = -\log(a_{\text{H}^+})$.
  **Right:** Activity $a_{\text{H}^+}$ equals the numerical molar concentration of free $\text{H}^+$ (or $\text{H}_3\text{O}^+$) ions in a dilute solution, but it is unitless.

---

## Quick Check (Try It Yourself)

1. Why does $pK_w$ decrease when pure water is heated from $25^\circ\text{C}$ to $50^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

The self-ionization of water ($\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$) is an endothermic process. Increasing temperature shifts the equilibrium forward and increases $K_w$. Since $pK_w = -\log K_w$, a larger value of $K_w$ results in a smaller value of $pK_w$.

</details>

2. At $25^\circ\text{C}$, an aqueous solution has $[\text{H}^+] = 2 \times 10^{-5}\text{ M}$. Calculate $[\text{OH}^-]$ and state whether the solution is acidic, basic, or neutral.

<details>
<summary>Show Answer & Explanation</summary>

Using $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ at $25^\circ\text{C}$:

$$
[\text{OH}^-] = \frac{10^{-14}}{2 \times 10^{-5}} = 5 \times 10^{-10}\text{ M}
$$

Since $[\text{H}^+] > 10^{-7}\text{ M}$ (so $\text{pH} < 7$ at $25^\circ\text{C}$), the solution is **acidic**.

</details>

3. What is the percentage dissociation of pure water at $25^\circ\text{C}$, and how is it calculated from $K_w$ and the molarity of water?

<details>
<summary>Show Answer & Explanation</summary>

At $25^\circ\text{C}$, $[\text{H}^+] = 10^{-7}\text{ M}$ and $[\text{H}_2\text{O}] = 55.55\text{ M}$:

$$
\alpha = \frac{10^{-7}}{55.55} = 1.8 \times 10^{-9}
$$

Multiplying by $100$ gives the percentage dissociation: $1.8 \times 10^{-7}\%$.

</details>

