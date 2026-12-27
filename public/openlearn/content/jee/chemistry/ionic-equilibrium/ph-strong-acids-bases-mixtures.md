# pH of Strong Acids, Strong Bases, and Their Mixtures

## Introduction

Whether you are testing the acidity of rainwater, balancing a swimming pool, or neutralizing a chemical spill in a lab, the first question is always the same: *how acidic or basic is the solution?* In chemistry, we measure this using the **pH scale**, which turns tiny molar concentrations of hydrogen ions ($[\text{H}^+]$) into simple numbers from $0$ to $14$ at $25^\circ\text{C}$.

![The pH scale from 0 to 14 with everyday acidic, neutral, and basic examples](assets/ph-scale.webp)
*Figure: The pH scale showing acidic (pH < 7), neutral (pH = 7), and basic (pH > 7) regions with familiar chemical examples.*

Think of strong acids and strong bases like **all-in players** at a card table: the moment you dissolve them in water, they dissociate $100\%$ ($\alpha = 1$), releasing all of their $\text{H}^+$ or $\text{OH}^-$ ions at once. Unlike weak acids or bases that hold back most of their ions, strong electrolytes make pH calculations direct until a hidden player enters the game: **water itself**. When a strong acid or base becomes extremely dilute, water's own self-ionization can no longer be ignored.

### Prerequisites

Before diving in, make sure you are comfortable with:
- **Strong electrolytes:** Substances with degree of dissociation $\alpha = 1$ ($100\%$ ionized in water), such as strong acids ($\text{HCl}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{HClO}_4$, $\text{HBr}$, $\text{HI}$) and strong bases ($\text{NaOH}$, $\text{KOH}$, $\text{Ba(OH)}_2$, $\text{CsOH}$, $\text{RbOH}$).
- **Normality ($N$):** $N = M \times n$, where $M$ is molarity and $n$ is the basicity of an acid (number of $\text{H}^+$ ions released per molecule) or acidity of a base (number of $\text{OH}^-$ ions released per molecule).
- **Ionic product of water ($K_w$) at $25^\circ\text{C}$:**

$$
K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}
$$

- **Definitions of pH and pOH:**

$$
\text{pH} = -\log[\text{H}^+], \quad \text{pOH} = -\log[\text{OH}^-], \quad \text{pH} + \text{pOH} = 14 \text{ (at } 25^\circ\text{C)}
$$

---

## Choosing the Right Strategy

Different strong-electrolyte scenarios call for different calculation paths. Use this decision flowchart to pick the right method before you start computing:

```mermaid
flowchart TD
    A["Strong Acid / Base System at 25°C"] --> B{"Single solute or mixture?"}
    B -->|"Single Strong Acid"| C{"Is [H+] from acid > 10^-6 M?"}
    C -->|"Yes"| D["Neglect water: [H+] = N_acid"]
    C -->|"No (< 10^-6 M)"| E["Include water: x(x + C) = 10^-14"]
    B -->|"Single Strong Base"| F{"Is [OH-] from base > 10^-6 M?"}
    F -->|"Yes"| G["Neglect water: [OH-] = N_base, then [H+] = Kw / [OH-]"]
    F -->|"No (< 10^-6 M)"| H["Include water: x(x + C) = 10^-14"]
    B -->|"Mixture"| I{"Two strong acids, two bases, or acid + base?"}
    I -->|"Two Strong Acids"| J["NV = N1V1 + N2V2"]
    I -->|"Strong Acid + Strong Base"| K["Compare meq: N1V1 vs N2V2, use excess"]
```

---

## pH of Strong Acid Solutions

A strong acid dissociates completely in aqueous solution. However, pure water itself undergoes slight self-ionization:

$$
\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-
$$

At $25^\circ\text{C}$, pure water produces $10^{-7}\text{ M}$ of $\text{H}^+$ and $10^{-7}\text{ M}$ of $\text{OH}^-$. Whether we can ignore water's contribution depends on how concentrated the acid is.

### Case 1: Acid Concentration $[\text{H}^+] > 10^{-6}\text{ M}$ (Neglecting Water)

When the strong acid supplies more than $10^{-6}\text{ M}$ of $\text{H}^+$ ions, its concentration is at least $10$ times greater than pure water's $10^{-7}\text{ M}$ and even more so because the extra $\text{H}^+$ suppresses water's ionization via the **common ion effect**. Therefore, $\text{H}^+$ ions coming from water can be neglected:

$$
[\text{H}^+] = N_{\text{acid}} = M \times n
$$

### Case 2: Very Dilute Acid $[\text{H}^+] < 10^{-6}\text{ M}$ (Including Water)

If you naively applied $\text{pH} = -\log(10^{-8})$ to a $10^{-8}\text{ M HCl}$ solution, you would get $\text{pH} = 8$ claiming that adding acid to pure water makes it basic! That is physically impossible. When $[\text{H}^+] < 10^{-6}\text{ M}$, the $\text{H}^+$ ions coming from water cannot be neglected:

$$
[\text{H}^+]_{\text{total}} = C + x
$$

where $C$ is the normality of the strong acid and $x$ is the concentration of $\text{H}^+$ (and $\text{OH}^-$) produced by water in the presence of the acid. Applying the ionic product of water gives:

$$
K_w = [\text{H}^+][\text{OH}^-] = (C + x)x = 10^{-14}
$$

Rearranging gives a quadratic equation in $x$:

$$
x^2 + Cx - 10^{-14} = 0
$$

### Example 1: pH of a Moderately Concentrated Strong Acid

Calculate the pH of a $0.005\text{ M H}_2\text{SO}_4$ solution at $25^\circ\text{C}$ (assuming complete dissociation).

**Idea / Strategy:** Find the normality of $\text{H}_2\text{SO}_4$ using its basicity ($n = 2$). Check whether $[\text{H}^+] > 10^{-6}\text{ M}$ to see if water's contribution can be neglected.

**Step 1:** Calculate $[\text{H}^+]$ from the acid's normality:

$$
[\text{H}^+] = N = M \times n = 0.005 \times 2 = 0.01\text{ M} = 10^{-2}\text{ M}
$$

**Step 2:** Since $10^{-2}\text{ M} > 10^{-6}\text{ M}$, neglect the $\text{H}^+$ contribution from water.

**Step 3:** Compute the pH:

$$
\text{pH} = -\log(10^{-2}) = 2
$$

### Example 2: pH of a Very Dilute Strong Acid ($10^{-8}\text{ M HCl}$)

Calculate the pH of a $10^{-8}\text{ M HCl}$ solution at $25^\circ\text{C}$.

**Idea / Strategy:** Because $10^{-8}\text{ M} < 10^{-6}\text{ M}$, we cannot neglect water. Let $x$ be the $[\text{H}^+]$ and $[\text{OH}^-]$ contributed by water, and solve $K_w = x(x + C)$.

**Step 1:** Set up the equilibrium concentrations for water's self-ionization in the presence of $10^{-8}\text{ M HCl}$:

$$
[\text{H}^+] = 10^{-8} + x, \quad [\text{OH}^-] = x
$$

**Step 2:** Substitute into $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$:

$$
10^{-14} = x(x + 10^{-8})
$$

$$
x^2 + 10^{-8}x - 10^{-14} = 0
$$

**Step 3:** Solve the quadratic formula for the positive root $x$:

$$
x = \frac{-10^{-8} + \sqrt{10^{-16} + 4 \times 10^{-14}}}{2} = \frac{-10^{-8} + 10^{-7}\sqrt{4 + \frac{1}{100}}}{2} = \frac{(\sqrt{401} - 1) \times 10^{-8}}{2}
$$

Since $\sqrt{401} \approx 20.025$:

$$
x \approx \frac{19.025 \times 10^{-8}}{2} \approx 0.95 \times 10^{-7}\text{ M}
$$

**Step 4:** Find total $[\text{H}^+]$ and compute pH:

$$
[\text{H}^+] = 10^{-8} + 9.5 \times 10^{-8} = 10.5 \times 10^{-8} = 1.05 \times 10^{-7}\text{ M}
$$

$$
\text{pH} = -\log(1.05 \times 10^{-7}) = 7 - \log(1.05) \approx 6.98
$$

Notice that $\text{pH} \approx 6.98$ is just slightly below $7$, confirming that the solution is very mildly acidic.

---

## pH of Strong Base Solutions

Strong bases dissociate $100\%$ to release $\text{OH}^-$ ions. First, calculate $[\text{OH}^-]$, which equals the normality of the strong base solution ($N = M \times n$, where $n$ is the acidity of the base). Then use $K_w = [\text{H}^+][\text{OH}^-] = 10^{-14}$ (or $\text{pH} = 14 - \text{pOH}$) to find $[\text{H}^+]$ and pH.

![Relationship between hydronium ion concentration, hydroxide ion concentration, pH, and pOH](assets/ph-poh-relationship.webp)
*Figure: Inverse relationship between [H3O+] and [OH-] across the pH and pOH scales at 25 degrees Celsius.*

Just like with strong acids, if the strong base is very dilute ($[\text{OH}^-] \le 10^{-6}\text{ M}$), the $\text{OH}^-$ contribution from water ($x$) cannot be neglected. Due to the common ion effect of $\text{OH}^-$ from the base, $x < 10^{-7}\text{ M}$, and we solve:

$$
K_w = [\text{H}^+][\text{OH}^-] = x(x + C) = 10^{-14}
$$

### Example 3: pH of a Very Dilute Strong Base ($10^{-7}\text{ M NaOH}$)

Calculate the pH of a $10^{-7}\text{ M NaOH}$ solution at $25^\circ\text{C}$.

**Idea / Strategy:** Since $[\text{OH}^-]$ from $\text{NaOH}$ is $10^{-7}\text{ M}$ (not $> 10^{-6}\text{ M}$), include water's contribution $x$ using $K_w = x(x + 10^{-7})$.

**Step 1:** Write the concentrations from $\text{NaOH}$ and water:

$$
[\text{OH}^-]_{\text{from NaOH}} = 10^{-7}\text{ M}, \quad [\text{OH}^-]_{\text{from water}} = x < 10^{-7}\text{ M}
$$

$$
[\text{OH}^-]_{\text{total}} = x + 10^{-7}, \quad [\text{H}^+] = x
$$

**Step 2:** Apply $K_w = 10^{-14}$:

$$
10^{-14} = x(x + 10^{-7})
$$

$$
x^2 + 10^{-7}x - 10^{-14} = 0
$$

**Step 3:** Solve for $x$ (using $\sqrt{5} = 2.236$):

$$
x = \frac{-10^{-7} + \sqrt{10^{-14} + 4 \times 10^{-14}}}{2} = \frac{\sqrt{5} - 1}{2} \times 10^{-7} = 0.618 \times 10^{-7}\text{ M}
$$

**Step 4:** Calculate total $[\text{OH}^-]$, pOH, and pH:

$$
[\text{OH}^-] = 10^{-7} + 0.618 \times 10^{-7} = 1.618 \times 10^{-7}\text{ M}
$$

$$
\text{pOH} = -\log(1.618 \times 10^{-7}) = 7 - \log(1.618) = 6.79
$$

$$
\text{pH} = 14 - 6.79 = 7.21
$$

---

## pH of a Mixture of Two Strong Acids

When two strong acid solutions are mixed, neither acid's dissociation equilibrium is disturbed because both are already $100\%$ dissociated. Suppose volume $V_1$ of a strong acid with normality $N_1$ is mixed with volume $V_2$ of another strong acid with normality $N_2$.

- Equivalents (or milliequivalents) of $\text{H}^+$ from solution 1 $= N_1 V_1$
- Equivalents (or milliequivalents) of $\text{H}^+$ from solution 2 $= N_2 V_2$

If the final normality is $N$ and the final total volume is $V = V_1 + V_2$, then conserving total $\text{H}^+$ equivalents gives:

$$
NV = N_1 V_1 + N_2 V_2
$$

$$
[\text{H}^+] = N = \frac{N_1 V_1 + N_2 V_2}{V_1 + V_2}
$$

where $N = M \times n$ ($n$ is the basicity of each acid). The same logic applies to mixing two strong bases:

$$
[\text{OH}^-] = N = \frac{N_1 V_1 + N_2 V_2}{V_1 + V_2}, \quad [\text{H}^+] = \frac{10^{-14}}{[\text{OH}^-]}
$$

### Example 4: Mixing Two Strong Acids with Dilution Water

Calculate the pH of a mixture of $400\text{ mL}$ of $\frac{1}{200}\text{ M H}_2\text{SO}_4$, $400\text{ mL}$ of $\frac{1}{100}\text{ M HCl}$, and $200\text{ mL}$ of water.

**Idea / Strategy:** Convert each acid's molarity to normality ($N = M \times n$), compute $N_1V_1$ and $N_2V_2$ in liters, and divide by the total volume ($1\text{ L}$). Water only adds volume here; its $\text{H}^+$ contribution is negligible.

**Step 1:** Calculate equivalents of $\text{H}^+$ from each acid:

$$
N_1 V_1 = \left(\frac{1}{200} \times 2\right) \times \frac{400}{1000} = \frac{4}{1000} = 4 \times 10^{-3}\text{ eq}
$$

$$
N_2 V_2 = \left(\frac{1}{100} \times 1\right) \times \frac{400}{1000} = \frac{4}{1000} = 4 \times 10^{-3}\text{ eq}
$$

**Step 2:** Find total equivalents and total volume:

$$
N_1 V_1 + N_2 V_2 = 8 \times 10^{-3}\text{ eq}
$$

$$
V_{\text{total}} = 400\text{ mL} + 400\text{ mL} + 200\text{ mL} = 1000\text{ mL} = 1\text{ L}
$$

**Step 3:** Compute $[\text{H}^+]$ and pH:

$$
[\text{H}^+] = \frac{8 \times 10^{-3}}{1} = 8 \times 10^{-3}\text{ M}
$$

$$
\text{pH} = -\log(8 \times 10^{-3}) = 3 - \log(8) = 3 - 0.903 = 2.097
$$

---

## pH of a Mixture of a Strong Acid and a Strong Base

When a strong acid and a strong base are mixed, an **acid-base neutralization reaction** occurs ($\text{H}^+ + \text{OH}^- \rightarrow \text{H}_2\text{O}$). The resulting solution is acidic, basic, or neutral depending on which component is present in excess.

Let volume $V_1$ of a strong acid of normality $N_1$ be mixed with volume $V_2$ of a strong base of normality $N_2$:
- Milliequivalents (or equivalents) of $\text{H}^+$ from acid $= N_1 V_1$
- Milliequivalents (or equivalents) of $\text{OH}^-$ from base $= N_2 V_2$

There are three possible outcomes:

1. **Acid in excess ($N_1 V_1 > N_2 V_2$):** The solution is acidic, and the excess $\text{H}^+$ concentration is:

$$
[\text{H}^+] = N = \frac{N_1 V_1 - N_2 V_2}{V_1 + V_2}
$$

2. **Base in excess ($N_2 V_2 > N_1 V_1$):** The solution is basic, and the excess $\text{OH}^-$ concentration is:

$$
[\text{OH}^-] = N = \frac{N_2 V_2 - N_1 V_1}{V_1 + V_2}, \quad [\text{H}^+] = \frac{10^{-14}}{[\text{OH}^-]}
$$

3. **Exact neutralization ($N_1 V_1 = N_2 V_2$):** Neither ion is in excess, so $\text{pH} = 7$ at $25^\circ\text{C}$.

### Example 5: Mixing HCl (pH 2.0) and NaOH (pH 12.0)

What will be the resultant pH when $150\text{ mL}$ of an aqueous solution of $\text{HCl}$ ($\text{pH} = 2.0$) is mixed with $350\text{ mL}$ of an aqueous solution of $\text{NaOH}$ ($\text{pH} = 12.0$)?

**Idea / Strategy:** Convert each solution's pH to its molarity (and normality, since $n = 1$ for both $\text{HCl}$ and $\text{NaOH}$), find the initial milliequivalents ($\text{meq} = N \times V_{\text{mL}}$), neutralize the limiting reactant, and compute pH from the excess $\text{OH}^-$.

**Step 1:** Determine the concentration of each solution:
- For $\text{HCl}$: $\text{pH} = 2 \implies [\text{HCl}] = 10^{-2}\text{ M}$ ($N_1 = 10^{-2}\text{ N}$)
- For $\text{NaOH}$: $\text{pH} = 12 \implies \text{pOH} = 14 - 12 = 2 \implies [\text{NaOH}] = 10^{-2}\text{ M}$ ($N_2 = 10^{-2}\text{ N}$)

**Step 2:** Set up the neutralization table in milliequivalents ($\text{meq}$):

| Species | $\text{HCl}$ | $\text{NaOH}$ | $\text{NaCl}$ | $\text{H}_2\text{O}$ |
| :--- | :--- | :--- | :--- | :--- |
| **Initial meq** | $150 \times 10^{-2} = 1.5$ | $350 \times 10^{-2} = 3.5$ | $0$ | $0$ |
| **Final meq** | $0$ | $3.5 - 1.5 = 2.0$ | $1.5$ | $1.5$ |

**Step 3:** Calculate $[\text{OH}^-]$ in the total volume $V_{\text{total}} = 150 + 350 = 500\text{ mL}$:

$$
[\text{OH}^-] = \frac{2.0\text{ meq}}{500\text{ mL}} = 4 \times 10^{-3}\text{ M}
$$

**Step 4:** Calculate pOH and pH:

$$
\text{pOH} = -\log(4 \times 10^{-3}) = 2.3979
$$

$$
\text{pH} = 14 - \text{pOH} = 14 - 2.3979 = 11.6021
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Strong acid ($[\text{H}^+] > 10^{-6}\text{ M}$) | $[\text{H}^+] = N = M \times n$ | Normality in $\text{mol L}^{-1}$ ($\text{M}$); $n =$ basicity |
| Very dilute strong acid or base ($C < 10^{-6}\text{ M}$) | $x(x + C) = K_w = 10^{-14}$ | $C =$ solute normality ($\text{M}$); $x =$ $\text{H}^+$ or $\text{OH}^-$ from water ($\text{M}$) |
| Strong base ($[\text{OH}^-] > 10^{-6}\text{ M}$) | $[\text{OH}^-] = N = M \times n$, $[\text{H}^+] = \frac{10^{-14}}{[\text{OH}^-]}$ | $n =$ acidity of base; $\text{pH} = 14 - \text{pOH}$ at $25^\circ\text{C}$ |
| Mixture of two strong acids | $[\text{H}^+] = \frac{N_1 V_1 + N_2 V_2}{V_1 + V_2}$ | $N_1, N_2$ in $\text{N}$; $V_1, V_2$ in same volume units ($\text{L}$ or $\text{mL}$) |
| Mixture of strong acid and strong base | $N_{\text{excess}} = \frac{\lvert N_1 V_1 - N_2 V_2 \rvert}{V_1 + V_2}$ | Excess gives $[\text{H}^+]$ if $N_1 V_1 > N_2 V_2$, or $[\text{OH}^-]$ if $N_2 V_2 > N_1 V_1$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring water in ultra-dilute solutions:**
   - **Wrong:** Saying the pH of $10^{-8}\text{ M HCl}$ is $8$ (or the pH of $10^{-8}\text{ M NaOH}$ is $6$).
   - **Right:** Any aqueous acid solution at $25^\circ\text{C}$ has $\text{pH} < 7$, and any aqueous base solution has $\text{pH} > 7$. Always include water's contribution via $x(x + C) = 10^{-14}$ when $C < 10^{-6}\text{ M}$.

2. **Forgetting the $n$-factor (basicity/acidity) for polyprotic/polyacidic electrolytes:**
   - **Wrong:** Using $[\text{H}^+] = 0.01\text{ M}$ for $0.01\text{ M H}_2\text{SO}_4$ or $[\text{OH}^-] = 0.01\text{ M}$ for $0.01\text{ M Ba(OH)}_2$.
   - **Right:** Multiply molarity by $n$: $0.01\text{ M H}_2\text{SO}_4$ gives $[\text{H}^+] = 0.02\text{ M}$, and $0.01\text{ M Ba(OH)}_2$ gives $[\text{OH}^-] = 0.02\text{ M}$.

3. **Forgetting to divide by total volume after mixing:**
   - **Wrong:** Mixing $150\text{ mL}$ of acid and $350\text{ mL}$ of base and treating the excess $2\text{ meq}$ directly as molarity, or dividing by only one of the volumes.
   - **Right:** Always divide the remaining milliequivalents by $V_1 + V_2$ ($500\text{ mL}$) to get the final concentration.

---

## Quick Check (Try It Yourself)

### Question 1
What is the pH of a $10^{-7}\text{ M HCl}$ aqueous solution at $25^\circ\text{C}$? (Given $\sqrt{5} = 2.236$, $\log 1.618 = 0.21$)

<details>
<summary>Show Answer & Explanation</summary>

Because $10^{-7}\text{ M} < 10^{-6}\text{ M}$, water's contribution ($x$) cannot be neglected:

$$
x(x + 10^{-7}) = 10^{-14} \implies x^2 + 10^{-7}x - 10^{-14} = 0
$$

Solving gives $x = \frac{\sqrt{5} - 1}{2} \times 10^{-7} = 0.618 \times 10^{-7}\text{ M}$.

$$
[\text{H}^+]_{\text{total}} = 10^{-7} + 0.618 \times 10^{-7} = 1.618 \times 10^{-7}\text{ M}
$$

$$
\text{pH} = 7 - \log(1.618) = 7 - 0.21 = 6.79
$$

</details>

### Question 2
Calculate the pH of a mixture of $200\text{ mL}$ of $0.01\text{ M HCl}$ and $300\text{ mL}$ of $0.02\text{ M HNO}_3$. (Given $\log 1.6 = 0.204$)

<details>
<summary>Show Answer & Explanation</summary>

Both are monoprotic strong acids ($n = 1$), so $N_1 = 0.01\text{ N}$ and $N_2 = 0.02\text{ N}$.

$$
[\text{H}^+] = \frac{N_1 V_1 + N_2 V_2}{V_1 + V_2} = \frac{(0.01 \times 200) + (0.02 \times 300)}{200 + 300} = \frac{2 + 6}{500} = \frac{8}{500} = 1.6 \times 10^{-2}\text{ M}
$$

$$
\text{pH} = -\log(1.6 \times 10^{-2}) = 2 - \log(1.6) = 2 - 0.204 = 1.796
$$

</details>

### Question 3
$100\text{ mL}$ of $0.1\text{ M HCl}$ is mixed with $100\text{ mL}$ of $0.05\text{ M NaOH}$. What is the pH of the resulting solution? (Given $\log 2.5 = 0.398$)

<details>
<summary>Show Answer & Explanation</summary>

Calculate initial milliequivalents:
- $\text{meq of HCl} = 100 \times 0.1 = 10\text{ meq}$
- $\text{meq of NaOH} = 100 \times 0.05 = 5\text{ meq}$

Acid is in excess by $10 - 5 = 5\text{ meq}$ in a total volume of $100 + 100 = 200\text{ mL}$.

$$[\text{H}^+] = \frac{5}{200} = 0.025\text{ M} = 2.5 \times 10^{-2}\text{ M}$$

$$\text{pH} = -\log(2.5 \times 10^{-2}) = 2 - \log(2.5) = 2 - 0.398 = 1.602$$

</details>

