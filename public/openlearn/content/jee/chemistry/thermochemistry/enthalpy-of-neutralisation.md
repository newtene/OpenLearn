## Introduction

When you mix an acid and a base in water, the solution warms up. That temperature rise is not an accident: neutralisation reactions are exothermic, meaning they release heat into the surroundings. Whether you are studying how antacids soothe excess stomach acid or how chemical plants safely neutralise acidic waste, knowing how much heat is released per equivalent of acid and base is essential.

Think of neutralisation like snapping together two complementary puzzle pieces. Strong acids supply ready-to-use hydrogen ions ($\text{H}^+$), and strong bases supply ready-to-use hydroxide ions ($\text{OH}^-$). Whenever one mole of $\text{H}^+$ meets one mole of $\text{OH}^-$ in dilute water, they snap together to form liquid water ($\text{H}_2\text{O}$) and release a fixed packet of heat. If either the acid or the base is weak, however, part of that heat must first be "spent" to pull the weak molecule apart into ions before the water-forming step can happen.

Before diving in, make sure you are comfortable with:
- Basic stoichiometry and the concept of **gram equivalents** (number of equivalents $=$ moles $\times$ $n$-factor, where $n$-factor for an acid is its basicity, i.e., replaceable $\text{H}^+$ ions).
- **Enthalpy change ($\Delta H$)** and sign conventions ($\Delta H < 0$ for exothermic processes; $\Delta H > 0$ for endothermic processes).
- **Hess's Law**, which states that the total enthalpy change of a reaction is the same regardless of the pathway taken.

---

## Defining Enthalpy of Neutralisation

A **neutralisation reaction** is a reaction in which an acid and a base react to form a salt and water. In thermochemistry, we standardize the amount of acid and base so that different reactions can be compared fairly.

The **enthalpy of neutralisation ($\Delta_{\text{neut}} H^\ominus$)** is defined as the enthalpy change when **one gram equivalent** of an acid and **one gram equivalent** of a base neutralise each other completely in a **dilute aqueous solution**.

For example:

$$
\text{HCl(aq)} + \text{NaOH(aq)} \longrightarrow \text{NaCl(aq)} + \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -57.1\text{ kJ}
$$

$$
\text{CH}_3\text{COOH(aq)} + \text{NaOH(aq)} \longrightarrow \text{CH}_3\text{COONa(aq)} + \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -55.9\text{ kJ}
$$

Notice that both values are negative, confirming that neutralisation is an exothermic process, yet the magnitude for acetic acid ($\text{CH}_3\text{COOH}$) is slightly smaller than that for hydrochloric acid ($\text{HCl}$). To understand why, we first need to see why the definition uses *gram equivalents* instead of *moles*.

---

## Why Use Gram Equivalents Instead of Moles?

At the ionic level, neutralisation is always the formation of $1\text{ mol}$ of water from $1\text{ mol}$ of $\text{H}^+$ ions and $1\text{ mol}$ of $\text{OH}^-$ ions:

$$
\text{H}^+\text{(aq)} + \text{OH}^-\text{(aq)} \longrightarrow \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -57.1\text{ kJ}
$$

Different acids, however, release different numbers of $\text{H}^+$ ions per mole depending on their basicity:
- $1\text{ mol}$ of $\text{HCl}$ gives $1\text{ mol}$ of $\text{H}^+$ ions.
- $1\text{ mol}$ of $\text{H}_2\text{SO}_4$ gives $2\text{ mol}$ of $\text{H}^+$ ions on complete dissociation.
- $1\text{ mol}$ of $\text{H}_3\text{PO}_4$ gives $3\text{ mol}$ of $\text{H}^+$ ions on complete dissociation.

If we defined enthalpy of neutralisation *per mole of acid*, then neutralising $1\text{ mol}$ of $\text{H}_2\text{SO}_4$ would release twice as much heat as $1\text{ mol}$ of $\text{HCl}$, and $1\text{ mol}$ of $\text{H}_3\text{PO}_4$ would release three times as much even though the underlying chemical event ($\text{H}^+ + \text{OH}^- \rightarrow \text{H}_2\text{O}$) is identical!

By contrast, **$1\text{ gram equivalent}$** of *any* acid on complete dissociation liberates **only $1\text{ mol}$ of $\text{H}^+$ ions** (for example, $1\text{ g-eq}$ of $\text{H}_2\text{SO}_4$ is $0.5\text{ mol}$, which yields $1\text{ mol}$ of $\text{H}^+$; $1\text{ g-eq}$ of $\text{H}_3\text{PO}_4$ is $\frac{1}{3}\text{ mol}$, which also yields $1\text{ mol}$ of $\text{H}^+$). Defining $\Delta_{\text{neut}} H$ per gram equivalent puts every acid and base on the same footing.

| Acid | Moles of $\text{H}^+$ per $1\text{ mol}$ acid | Moles of acid in $1\text{ g-eq}$ | Moles of $\text{H}^+$ per $1\text{ g-eq}$ |
| :--- | :--- | :--- | :--- |
| $\text{HCl}$ | $1\text{ mol}$ | $1\text{ mol}$ | $1\text{ mol}$ |
| $\text{H}_2\text{SO}_4$ | $2\text{ mol}$ | $0.5\text{ mol}$ | $1\text{ mol}$ |
| $\text{H}_3\text{PO}_4$ | $3\text{ mol}$ | $\frac{1}{3}\text{ mol}$ | $1\text{ mol}$ |

---

## Strong Acid + Strong Base: The Constant Value

Why is the enthalpy of neutralisation nearly identical for *any* strong acid and *any* strong base?

Strong acids and strong bases are completely ionised in dilute aqueous solutions. Therefore:
- A dilute solution containing $1\text{ g-eq}$ of *any* strong acid contains the exact same number of free $\text{H}^+$ ions ($1\text{ mol}$).
- A dilute solution containing $1\text{ g-eq}$ of *any* strong base contains the exact same number of free $\text{OH}^-$ ions ($1\text{ mol}$).

The counter-ions (such as $\text{Cl}^-$ and $\text{Na}^+$) remain dissolved and unchanged before and after mixing. Let us see this step by step for $\text{HCl}$ and $\text{NaOH}$:

### Step 1: Write the Complete Ionic Equation

$$
\text{H}^+\text{(aq)} + \text{Cl}^-\text{(aq)} + \text{Na}^+\text{(aq)} + \text{OH}^-\text{(aq)} \longrightarrow \text{Na}^+\text{(aq)} + \text{Cl}^-\text{(aq)} + \text{H}_2\text{O(l)} \quad ; \quad \Delta H = -57.1\text{ kJ}
$$

### Step 2: Cancel the Common Spectator Ions

Cancelling $\text{Na}^+\text{(aq)}$ and $\text{Cl}^-\text{(aq)}$ from both sides leaves the net ionic equation:

$$
\text{H}^+\text{(aq)} + \text{OH}^-\text{(aq)} \longrightarrow \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -57.1\text{ kJ/eq} = -13.7\text{ kcal/eq}
$$

Because the *only* chemical change taking place in any strong-acid plus strong-base neutralisation is the combination of $\text{H}^+\text{(aq)}$ and $\text{OH}^-\text{(aq)}$ to form unionised $\text{H}_2\text{O(l)}$, the enthalpy of neutralisation for any strong acid by any strong base is constant:

$$
\Delta_{\text{neut}} H(\text{H}^+/\text{OH}^-) = -57.1\text{ kJ/eq} = -13.7\text{ kcal/eq}
$$

---

## Weak Acids and Weak Bases: Role of Enthalpy of Ionisation

What happens when either the acid, the base, or both are **weak**?

In thermochemical calculations, **the weak component is assumed to be completely unionised in solution** before neutralisation begins. Before $\text{H}^+$ and $\text{OH}^-$ can combine to form water, the weak acid $\text{HA}$ (or weak base $\text{BOH}$) must first be ionised into free ions. Breaking apart a unionised weak electrolyte absorbs energy this endothermic requirement is the **enthalpy of ionisation** ($\Delta H_{\text{ion}} > 0$).

Because part of the $-57.1\text{ kJ/eq}$ (or $-13.7\text{ kcal/eq}$) released during water formation is consumed to ionise the weak component, **the numerical magnitude of $\Delta_{\text{neut}} H$ decreases** (becomes less negative).

For example, when $1\text{ g-eq}$ of weak acetic acid ($\text{CH}_3\text{COOH}$) is neutralised by strong $\text{NaOH}$:

$$
\text{CH}_3\text{COOH(aq)} + \text{NaOH(aq)} \longrightarrow \text{CH}_3\text{COONa(aq)} + \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -55.9\text{ kJ}
$$

Here, the magnitude drops from $57.1\text{ kJ}$ to $55.9\text{ kJ}$, meaning $57.1 - 55.9 = 1.2\text{ kJ/eq}$ of heat was absorbed to ionise $\text{CH}_3\text{COOH(aq)}$.

---

## Thermochemical Cycle and General Formula

To handle the general case where a weak acid $\text{HA}$ reacts with a weak base $\text{BOH}$ in dilute aqueous solution, we can break the overall neutralisation into a thermochemical cycle using Hess's Law.

```mermaid
flowchart TD
    R["HA(aq) + BOH(aq)"] -->|"Delta H_neut(HA/BOH)"| P["A-(aq) + B+(aq) + H2O(l)"]
    R -->|"Delta H_ion(HA) for acid"| IA["H+(aq) + A-(aq)"]
    R -->|"Delta H_ion(BOH) for base"| IB["B+(aq) + OH-(aq)"]
    IA -->|"H+(aq) + OH-(aq) -> H2O(l): Delta H_neut(H+/OH-)"| P
    IA -->|"A-(aq) spectator: Delta H = 0"| P
    IB -->|"B+(aq) spectator: Delta H = 0"| P
```

### Deriving the General Relation

Following the indirect pathway from reactants $\text{HA(aq)} + \text{BOH(aq)}$ to products $\text{A}^-\text{(aq)} + \text{B}^+\text{(aq)} + \text{H}_2\text{O(l)}$:

1. **Ionise the weak acid $\text{HA}$:** Absorb $\Delta H_{\text{ion}}(\text{HA})$ to form $\text{H}^+\text{(aq)} + \text{A}^-\text{(aq)}$.
2. **Ionise the weak base $\text{BOH}$:** Absorb $\Delta H_{\text{ion}}(\text{BOH})$ to form $\text{B}^+\text{(aq)} + \text{OH}^-\text{(aq)}$.
3. **Neutralise $\text{H}^+$ and $\text{OH}^-$:** Release $\Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)$ to form $\text{H}_2\text{O(l)}$ (the remaining ions $\text{A}^-\text{(aq)}$ and $\text{B}^+\text{(aq)}$ undergo no enthalpy change, $\Delta H = 0$).

By Hess's Law, the direct enthalpy change equals the sum of the steps along the indirect path:

$$
\Delta H_{\text{neut}}(\text{BOH}/\text{HA}) = \Delta H_{\text{ion}}(\text{HA}) + \Delta H_{\text{ion}}(\text{BOH}) + \Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)
$$

This relation serves as the **general formula** for calculating the enthalpy of neutralisation in *any* case:
- If $\text{HA}$ is a strong acid, $\Delta H_{\text{ion}}(\text{HA}) = 0$.
- If $\text{BOH}$ is a strong base, $\Delta H_{\text{ion}}(\text{BOH}) = 0$.
- If both are strong, the formula reduces cleanly to $\Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-) = -57.1\text{ kJ/eq} = -13.7\text{ kcal/eq}$.

---

## Worked Examples

### Example 1: Enthalpy of Ionisation of a Weak Monobasic Acid

Given that the enthalpy of neutralisation of $\text{CH}_3\text{COOH(aq)}$ by $\text{NaOH(aq)}$ is $-55.9\text{ kJ/eq}$, calculate the enthalpy of ionisation of $\text{CH}_3\text{COOH(aq)}$.

**Idea / Strategy:** $\text{NaOH}$ is a strong base ($\Delta H_{\text{ion}}(\text{NaOH}) = 0$), while $\text{CH}_3\text{COOH}$ is a weak acid. Substitute into the general neutralisation formula and solve for $\Delta H_{\text{ion}}(\text{CH}_3\text{COOH})$.

**Step 1:** Write the general formula for $\text{HA} = \text{CH}_3\text{COOH}$ and $\text{BOH} = \text{NaOH}$:

$$
\Delta H_{\text{neut}}(\text{NaOH}/\text{CH}_3\text{COOH}) = \Delta H_{\text{ion}}(\text{CH}_3\text{COOH}) + \Delta H_{\text{ion}}(\text{NaOH}) + \Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)
$$

**Step 2:** Substitute the known values ($\Delta H_{\text{ion}}(\text{NaOH}) = 0$ and $\Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-) = -57.1\text{ kJ/eq}$):

$$
-55.9 = \Delta H_{\text{ion}}(\text{CH}_3\text{COOH}) + 0 + (-57.1)
$$

**Step 3:** Solve for $\Delta H_{\text{ion}}(\text{CH}_3\text{COOH})$:

$$
\Delta H_{\text{ion}}(\text{CH}_3\text{COOH}) = 57.1 - 55.9 = +1.2\text{ kJ/eq}
$$

Since $\text{CH}_3\text{COOH}$ is monobasic ($1\text{ eq} = 1\text{ mol}$), its enthalpy of ionisation is $+1.2\text{ kJ/mol}$.

---

### Example 2: Comparing Acidic Strength Using $\Delta_{\text{neut}} H$

Three acids $\text{HA}$, $\text{HB}$, and $\text{HC}$ are neutralised separately by $\text{NaOH}$. Their enthalpies of neutralisation are $-12.1$, $-3.9$, and $-7.2\text{ kcal/eq}$, respectively. Arrange the acids in increasing order of their acidic strength.

**Idea / Strategy:** A stronger acid ionises more easily, so it requires less energy to ionise ($\Delta H_{\text{ion}}$ is smaller). Consequently, less of the $-13.7\text{ kcal/eq}$ neutralisation heat is consumed, making $\Delta_{\text{neut}} H$ closer to $-13.7\text{ kcal/eq}$ (larger in magnitude).

**Step 1:** Compute $\Delta H_{\text{ion}}$ for each acid using $\Delta H_{\text{ion}} = \Delta H_{\text{neut}} - (-13.7)$:
- For $\text{HA}$: $\Delta H_{\text{ion}}(\text{HA}) = -12.1 + 13.7 = +1.6\text{ kcal/eq}$
- For $\text{HB}$: $\Delta H_{\text{ion}}(\text{HB}) = -3.9 + 13.7 = +9.8\text{ kcal/eq}$
- For $\text{HC}$: $\Delta H_{\text{ion}}(\text{HC}) = -7.2 + 13.7 = +6.5\text{ kcal/eq}$

**Step 2:** Compare the ionisation enthalpies. The smallest $\Delta H_{\text{ion}}$ corresponds to the strongest acid:

$$
\Delta H_{\text{ion}}(\text{HA}) < \Delta H_{\text{ion}}(\text{HC}) < \Delta H_{\text{ion}}(\text{HB})
$$

**Step 3:** Write the increasing order of acidic strength:

$$
\text{HB} < \text{HC} < \text{HA}
$$

---

### Example 3: Polybasic Weak Acid on a Per-Mole Basis

The enthalpy of neutralisation of oxalic acid ($\text{H}_2\text{C}_2\text{O}_4$) by $\text{NaOH}$ is $-8.7\text{ kcal/mol}$. Calculate the enthalpy of ionisation ($\Delta_{\text{ion}} H$) of oxalic acid in $\text{kcal/mol}$.

**Idea / Strategy:** Pay close attention to units! The given $\Delta_{\text{neut}} H$ is per **mole** of $\text{H}_2\text{C}_2\text{O}_4$, not per equivalent. Since $\text{H}_2\text{C}_2\text{O}_4$ is a dibasic acid ($1\text{ mol} = 2\text{ equivalents}$), it produces $2\text{ mol}$ of $\text{H}^+$ upon complete ionisation, so the strong-acid/strong-base neutralisation contribution for $1\text{ mol}$ is $2 \times (-13.7\text{ kcal/eq}) = -27.4\text{ kcal/mol}$.

**Step 1:** Write the general relation for $1\text{ mol}$ of $\text{H}_2\text{C}_2\text{O}_4$ ($\text{NaOH}$ is a strong base, so $\Delta H_{\text{ion}}(\text{NaOH}) = 0$):

$$
\Delta H_{\text{neut}}(\text{H}_2\text{C}_2\text{O}_4 / \text{NaOH}) = \Delta H_{\text{ion}}(\text{H}_2\text{C}_2\text{O}_4) + 2 \times \Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)
$$

**Step 2:** Substitute $-8.7\text{ kcal/mol}$ and $2 \times (-13.7) = -27.4\text{ kcal/mol}$:

$$
-8.7 = \Delta H_{\text{ion}}(\text{H}_2\text{C}_2\text{O}_4) - 27.4
$$

**Step 3:** Solve for $\Delta H_{\text{ion}}(\text{H}_2\text{C}_2\text{O}_4)$:

$$
\Delta H_{\text{ion}}(\text{H}_2\text{C}_2\text{O}_4) = 27.4 - 8.7 = +18.7\text{ kcal/mol}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Strong acid + strong base neutralisation | $\text{H}^+\text{(aq)} + \text{OH}^-\text{(aq)} \longrightarrow \text{H}_2\text{O(l)}$ | $\Delta_{\text{neut}} H = -57.1\text{ kJ/eq} = -13.7\text{ kcal/eq}$ |
| General neutralisation (1 g-eq basis) | $\Delta H_{\text{neut}}(\text{BOH}/\text{HA}) = \Delta H_{\text{ion}}(\text{HA}) + \Delta H_{\text{ion}}(\text{BOH}) + \Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)$ | $\text{kJ/eq}$ or $\text{kcal/eq}$; $\Delta H_{\text{ion}} = 0$ for strong components |
| Ionisation enthalpy of weak acid (with strong base) | $\Delta H_{\text{ion}}(\text{HA}) = \Delta H_{\text{neut}}(\text{HA}/\text{strong base}) - \Delta H_{\text{neut}}(\text{H}^+/\text{OH}^-)$ | Always positive ($\Delta H_{\text{ion}} > 0$) |

---

## Common Mistakes and JEE Traps

1. **Confusing "per mole" with "per gram equivalent" for polybasic acids:**
   - **Wrong:** Using $-13.7\text{ kcal}$ directly when neutralising $1\text{ mol}$ of $\text{H}_2\text{SO}_4$ or $\text{H}_2\text{C}_2\text{O}_4$.
   - **Right:** Check the $n$-factor (basicity/acidity). $1\text{ mol}$ of $\text{H}_2\text{SO}_4$ or $\text{H}_2\text{C}_2\text{O}_4$ contains $2\text{ g-eq}$, so the baseline strong-acid/strong-base heat is $2 \times (-13.7) = -27.4\text{ kcal/mol}$ (or $2 \times (-57.1) = -114.2\text{ kJ/mol}$).

2. **Sign errors when finding $\Delta H_{\text{ion}}$:**
   - **Wrong:** Writing $\Delta H_{\text{ion}} = -55.9 - 57.1 = -113.0\text{ kJ/eq}$, or forgetting that $\Delta H_{\text{neut}}$ is negative.
   - **Right:** Ionisation of a weak acid or weak base is endothermic ($\Delta H_{\text{ion}} > 0$). Using $-55.9 = \Delta H_{\text{ion}} + (-57.1)$ gives $\Delta H_{\text{ion}} = +1.2\text{ kJ/eq}$.

3. **Reversing the acidic strength order from $\Delta_{\text{neut}} H$:**
   - **Wrong:** Thinking $-3.9\text{ kcal/eq}$ indicates a stronger acid than $-12.1\text{ kcal/eq}$ because $-3.9 > -12.1$ algebraically.
   - **Right:** Compare the *magnitude* of heat evolved ($|\Delta_{\text{neut}} H|$). A larger magnitude ($12.1 > 3.9$) means less heat was spent on ionisation, so the acid is *stronger*.

---

## Quick Check (Try It Yourself)

### Question 1
Why is the enthalpy of neutralisation of $1\text{ g-eq}$ of $\text{HNO}_3\text{(aq)}$ by $1\text{ g-eq}$ of $\text{KOH(aq)}$ equal to $-57.1\text{ kJ/eq}$, the same as for $\text{HCl(aq)}$ and $\text{NaOH(aq)}$?

<details>
<summary>Show Answer & Explanation</summary>

Both $\text{HNO}_3$ and $\text{KOH}$ (like $\text{HCl}$ and $\text{NaOH}$) are strong electrolytes that are completely ionised in dilute aqueous solution. After cancelling the spectator ions ($\text{K}^+$ and $\text{NO}_3^-$), the only chemical process occurring is:

$$
\text{H}^+\text{(aq)} + \text{OH}^-\text{(aq)} \longrightarrow \text{H}_2\text{O(l)} \quad ; \quad \Delta_{\text{neut}} H = -57.1\text{ kJ/eq}
$$

</details>

### Question 2
If $1\text{ g-eq}$ of a weak base $\text{BOH}$ is neutralised by $1\text{ g-eq}$ of strong acid $\text{HCl}$ and the enthalpy of neutralisation is $-51.5\text{ kJ/eq}$, what is the enthalpy of ionisation of $\text{BOH}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the general formula with $\Delta H_{\text{ion}}(\text{HCl}) = 0$:

$$
\Delta H_{\text{neut}}(\text{BOH}/\text{HCl}) = 0 + \Delta H_{\text{ion}}(\text{BOH}) + (-57.1)
$$

$$
-51.5 = \Delta H_{\text{ion}}(\text{BOH}) - 57.1
$$

$$
\Delta H_{\text{ion}}(\text{BOH}) = 57.1 - 51.5 = +5.6\text{ kJ/eq}
$$

</details>

### Question 3
How many moles of $\text{H}_3\text{PO}_4$ correspond to $1\text{ gram equivalent}$ of $\text{H}_3\text{PO}_4$ upon complete neutralisation, and how many moles of $\text{H}^+$ ions does it liberate?

<details>
<summary>Show Answer & Explanation</summary>

Since $1\text{ mol}$ of $\text{H}_3\text{PO}_4$ gives $3\text{ mol}$ of $\text{H}^+$ ions on complete dissociation, $1\text{ gram equivalent}$ of $\text{H}_3\text{PO}_4$ equals $\frac{1}{3}\text{ mol}$ of $\text{H}_3\text{PO}_4$, which liberates exactly $1\text{ mol}$ of $\text{H}^+$ ions.

</details>

