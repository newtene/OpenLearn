# Dalton Law, Aqueous Tension, and Amagat Law

## Introduction

Think about the air you are breathing right now. It is not a single pure substance it is a mixture of nitrogen, oxygen, water vapour, and trace gases all sharing the same room. Yet, when you inflate a bicycle tyre or collect oxygen in a chemistry lab over water, how does each individual gas contribute to the total pressure or total volume of that mixture?

In this lesson, you will learn two foundational laws of gas mixtures **Dalton's Law of Partial Pressures** and **Amagat's Law of Partial Volumes** along with how to handle **moist gases collected over water** using **aqueous tension** and **relative humidity**.

### Everyday Analogy

Imagine a crowded bus where passengers are pushing against the walls. Even though everyone is inside the same bus, the total force on the walls is simply the sum of the pushes from each group of passengers assuming they are not holding onto each other or reacting in any way. Similarly, in a mixture of non-reacting gases, each gas acts as if it were alone in the container, and the total pressure is just the sum of their individual pressures.

### Prerequisites

Before diving in, make sure you are comfortable with:

- The ideal gas equation: $PV = nRT$
- Boyle's law ($P_1 V_1 = P_2 V_2$ at constant $n$ and $T$)
- Basic mole concept and mole fraction ($x_A = \frac{n_A}{n_{\text{Total}}}$)

---

## Partial Pressure and Dalton's Law of Partial Pressures

![Diagram illustrating Dalton's law of partial pressures where individual gas pressures sum to the total pressure](assets/daltons-law-partial-pressures.webp)
*Figure: Partial pressures of individual non-reacting gases adding up to the total pressure of the mixture.*

### What Is Partial Pressure?

Before we add pressures together, we need a clear definition of what one gas's share of the pressure means. In a mixture of non-reacting gases, the **partial pressure** of any component gas is defined as the pressure exerted by that individual gas if the entire volume of the mixture had been occupied by that component alone at the same temperature.

If a container of volume $V$ at temperature $T$ holds three non-reacting gases $A$, $B$, and $C$ with $n_A$, $n_B$, and $n_C$ moles respectively, we apply the ideal gas law to each gas individually:

$$
P_A = \frac{n_A RT}{V}
$$

$$
P_B = \frac{n_B RT}{V}
$$

$$
P_C = \frac{n_C RT}{V}
$$

Here, $P_A$, $P_B$, and $P_C$ are the partial pressures of gases $A$, $B$, and $C$.

### Statement and Derivation of Dalton's Law

**Dalton's law of partial pressures** states that at a given temperature, the total pressure exerted by two or more non-reacting gases occupying a definite volume is equal to the sum of the partial pressures of the component gases:

$$
P_{\text{Total}} = p_1 + p_2 + p_3 + \dots \quad (\text{at constant } V \text{ and } T)
$$

Let us derive how this connects to the total number of moles. Substituting the ideal gas expression for each partial pressure:

$$
P_{\text{Total}} = \left(\frac{n_1}{V} + \frac{n_2}{V} + \frac{n_3}{V} + \dots\right) RT = \frac{(n_1 + n_2 + n_3 + \dots)RT}{V} = \frac{nRT}{V}
$$

where $n = n_1 + n_2 + n_3 + \dots$ is the total number of moles of gas and $V$ is the total volume. In compact summation notation:

$$
P_{\text{Total}} = \sum p_i = \frac{RT}{V} \sum n_i
$$

### Connecting Partial Pressure to Mole Fraction

Suppose two non-reacting gases $A$ and $B$, having $n_A$ and $n_B$ moles respectively, are filled in a vessel of volume $V$ at temperature $T$. Taking the ratio of the partial pressure of $A$ to the total pressure $P$:

$$
\frac{p_A}{P} = \frac{n_A RT / V}{(n_A + n_B) RT / V} = \frac{n_A}{n_A + n_B} = x_A
$$

where $x_A$ is the **mole fraction** of gas $A$. Rearranging gives:

$$
p_A = x_A P_{\text{Total}}
$$

Similarly, for gas $B$:

$$
p_B = x_B P_{\text{Total}}
$$

In words: **Partial pressure of a component = Mole fraction $\times$ Total pressure.**

### Crucial Restriction: Non-Reacting Gases Only

Dalton's law of partial pressures is applicable **only to non-reacting gases**. If the gases react chemically with one another (for example, $\text{NH}_3(g)$ reacting with $\text{HCl}(g)$ to form solid $\text{NH}_4\text{Cl}(s)$), the number of moles of gas changes, so you cannot simply add the initial partial pressures. You must first complete the stoichiometry to find the remaining moles of gas, and then calculate the pressure.

Additionally, if you add or remove a non-reacting gas to or from a rigid container at constant temperature, the **partial pressures of the other gases already present remain unchanged** because their moles, volume, and temperature do not change.

```mermaid
flowchart TD
    A["Gas Mixture in Container (V, T)"] --> B{"Do the gases react?"}
    B -- "No (Non-reacting)" --> C["Apply Dalton's Law directly: P_Total = sum(p_i)"]
    C --> D["p_A = x_A * P_Total = n_A * RT / V"]
    B -- "Yes (Reacting)" --> E["Do NOT apply Dalton's Law to initial moles"]
    E --> F["Solve stoichiometry first to find remaining gas moles"]
    F --> G["Apply P_Total = n_remaining * RT / V"]
```

---

## Moist Gas Collected Over Water and Aqueous Tension

In laboratory experiments, gases such as $\text{O}_2$, $\text{H}_2$, or $\text{N}_2$ are frequently collected by bubbling them through water into an inverted jar. Because the gas passes through water, it mixes with water vapour and becomes **moist gas**.

![Graph of water vapour pressure (aqueous tension) in Torr versus temperature in degrees Celsius, reaching 760 Torr at 100 degrees Celsius](content/jee/chemistry/solutions/assets/water-vapor-pressure-curve.webp)
*Figure: Variation of water vapour pressure (aqueous tension) with temperature, reaching 760 mm Hg at 100 °C.*

By Dalton's law, the total pressure of this moist gas is the sum of the pressure exerted by the dry gas and the pressure exerted by the water vapour:

$$
P_{\text{moist gas}} = P_{\text{dry gas}} + P_{\text{water vapour}}
$$

Rearranging gives the pressure of the dry gas alone:

$$
P_{\text{dry gas}} = P_{\text{moist gas}} - \text{aqueous tension}
$$

### What Is Aqueous Tension?

When water vapour is in equilibrium with liquid water at a particular temperature, the pressure exerted by the water vapour is constant at that temperature. This constant pressure is called the **vapour pressure of water** or **aqueous tension**.

Key facts about aqueous tension:

- It depends **only on temperature** (it increases as temperature increases).
- It does **not** depend on the volume of the container, as long as liquid water is present in equilibrium with its vapour.
- At $100^\circ\text{C}$ (the normal boiling point of water), aqueous tension reaches $760\text{ mm}$ of $\text{Hg}$.

### Relative Humidity (RH)

In everyday meteorology and gas problems involving moist air, the air is not always saturated with water vapour. **Relative Humidity (RH)** measures how close the water vapour in the air is to saturation at that temperature:

$$
\text{Relative Humidity (RH)} = \frac{\text{Partial pressure of water in air}}{\text{Vapour pressure of water (aqueous tension)}}
$$

When $\text{RH} = 1$ (or $100\%$), the air is completely saturated and the partial pressure of water vapour equals the aqueous tension.

---

## Amagat's Law of Partial Volume

While Dalton's law fixes the **volume** and **temperature** and adds up **pressures**, **Amagat's law** fixes the **pressure** and **temperature** and adds up **volumes**.

### What Is Partial Volume?

The **partial volume** of any component gas in a mixture is defined as the volume occupied by that particular component when it is kept at the same total pressure $P$ and temperature $T$ as the mixture.

### Statement and Derivation of Amagat's Law

**Amagat's law of partial volume** states that at constant temperature and pressure, the total volume of a mixture of non-reacting gases is equal to the sum of the partial volumes of each component present in the mixture:

$$
V_T = V_1 + V_2 + V_3 + \dots
$$

Consider three non-reacting gases $A$, $B$, and $C$ present in a container with $n_A$, $n_B$, and $n_C$ moles respectively at total pressure $P$ and temperature $T$. The partial volume of each gas is:

$$
V_A = n_A \left(\frac{RT}{P}\right)
$$

$$
V_B = n_B \left(\frac{RT}{P}\right)
$$

$$
V_C = n_C \left(\frac{RT}{P}\right)
$$

Adding them together gives the total volume $V_T$:

$$
V_T = V_A + V_B + V_C = (n_A + n_B + n_C) \left(\frac{RT}{P}\right) = n_T \left(\frac{RT}{P}\right)
$$

Now, divide the partial volume of gas $A$ by the total volume $V_T$:

$$
\frac{V_A}{V_T} = \frac{n_A}{n_T} = x_A \quad (\text{mole fraction of gas } A)
$$

Similarly, for gases $B$ and $C$:

$$
\frac{V_B}{V_T} = \frac{n_B}{n_T} = x_B
$$

$$
\frac{V_C}{V_T} = \frac{n_C}{n_T} = x_C
$$

Rearranging this gives:

$$
V_A = x_A V_T
$$

In words: **Partial volume of a gas = Mole fraction $\times$ Total volume.**

---

## Progressive Worked Examples

### Example 1: Multi-Gas Mixture Before and After Adding a Third Gas

A container of volume $8.21\text{ L}$ contains $2\text{ moles}$ of gas $A$ and $3\text{ moles}$ of gas $B$ at $300\text{ K}$.

1. Find the total pressure and the partial pressure of each component.
2. What will be the final total pressure and partial pressure of each component if $5\text{ moles}$ of a non-reacting gas $C$ is also added to the container at the same temperature? (Use $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$.)

**Idea / Strategy:** Calculate the partial pressure of each non-reacting gas using $P_i = \frac{n_i RT}{V}$, then sum them for $P_T$. When a third non-reacting gas is added at constant $V$ and $T$, the partial pressures of the original gases stay unchanged.

**Solution:**

**Part 1 (Before adding gas $C$):**

Calculate $P_A$ and $P_B$ using $P_i = \frac{n_i RT}{V}$:

$$
P_A = \frac{n_A RT}{V} = \frac{2 \times 0.0821 \times 300}{8.21} = 6\text{ atm}
$$

$$
P_B = \frac{n_B RT}{V} = \frac{3 \times 0.0821 \times 300}{8.21} = 9\text{ atm}
$$

By Dalton's law, the total pressure is:

$$
P_T = P_A + P_B = 6 + 9 = 15\text{ atm}
$$

**Part 2 (After adding $5\text{ moles}$ of gas $C$):**

Calculate the partial pressure of gas $C$:

$$
P_C = \frac{n_C RT}{V} = \frac{5 \times 0.0821 \times 300}{8.21} = 15\text{ atm}
$$

Because $A$, $B$, and $C$ are non-reacting gases and $V$ and $T$ are unchanged, the partial pressures of $A$ and $B$ remain unchanged ($P_A = 6\text{ atm}$, $P_B = 9\text{ atm}$). The new total pressure is:

$$
P_T = P_A + P_B + P_C = 6 + 9 + 15 = 30\text{ atm}
$$

---

### Example 2: Why Dalton's Law Fails for Reacting Gases

$2\text{ moles}$ of $\text{NH}_3(g)$ and $1\text{ mole}$ of $\text{HCl}(g)$ are taken in a container of capacity $8.21\text{ L}$ at $300\text{ K}$ to produce $\text{NH}_4\text{Cl}(s)$. Find the total pressure after the reaction.

**Idea / Strategy:** Because $\text{NH}_3(g)$ and $\text{HCl}(g)$ react with each other, Dalton's law cannot be applied to the initial moles. First find the limiting reagent and remaining moles of gas, ignoring any solid product.

**Solution:**

Write the balanced chemical equation and track moles before and after reaction:

$$
\text{NH}_3(g) + \text{HCl}(g) \longrightarrow \text{NH}_4\text{Cl}(s)
$$

| Stage | $\text{NH}_3(g)$ (mol) | $\text{HCl}(g)$ (mol) | $\text{NH}_4\text{Cl}(s)$ (mol) |
| --- | --- | --- | --- |
| Initial | $2$ | $1$ | $0$ |
| After reaction | $1$ | $0$ | $1$ |

Here, $\text{HCl}$ is the limiting reagent and is completely consumed. We do not consider pressure due to the solid $\text{NH}_4\text{Cl}(s)$, so only $1\text{ mole}$ of $\text{NH}_3(g)$ remains to exert pressure:

$$
P_T = \frac{nRT}{V} = \frac{1 \times 0.0821 \times 300}{8.21} = 3\text{ atm}
$$

---

### Example 3: Moist $\text{O}_2$ Pressure When Container Volume Is Halved or Doubled

A closed container containing $\text{O}_2$ and some liquid water exerts a total pressure of $740\text{ mm}$ at $27^\circ\text{C}$. Aqueous tension at $27^\circ\text{C}$ is $20\text{ mm}$. (Consider the volume of liquid water to be negligible.)

1. Calculate the pressure exerted by dry $\text{O}_2$.
2. What will be the final total pressure if the volume is reduced to half at the same temperature?
3. What will be the final total pressure if the volume is doubled at the same temperature?

**Idea / Strategy:** Subtract aqueous tension from the moist gas pressure to isolate the dry $\text{O}_2$ pressure. Apply Boyle's law ($P_1 V_1 = P_2 V_2$) **only** to dry $\text{O}_2$, because aqueous tension remains constant ($20\text{ mm}$) at constant temperature. Finally, add aqueous tension back to get the total pressure.

**Solution:**

**Part 1 (Dry $\text{O}_2$ pressure):**

$$
P_T = P_{\text{dry gas}} + P_{\text{aq. tension}}
$$

$$
740 = P_{\text{O}_2} + 20 \implies P_{\text{O}_2} = 740 - 20 = 720\text{ mm}
$$

**Part 2 (Volume reduced to half, $V_{\text{final}} = \frac{V}{2}$):**

Apply Boyle's law to dry $\text{O}_2$:

$$
(P_{\text{O}_2} V_{\text{O}_2})_{\text{initial}} = (P_{\text{O}_2} V_{\text{O}_2})_{\text{final}}
$$

$$
720 \times V = P_{\text{O}_2} \times \frac{V}{2} \implies P_{\text{O}_2} = 1440\text{ mm}
$$

Since temperature is constant at $27^\circ\text{C}$, aqueous tension remains $20\text{ mm}$:

$$
P_T = P_{\text{O}_2} + P_{\text{aq.}} = 1440 + 20 = 1460\text{ mm}
$$

**Part 3 (Volume doubled, $V_{\text{final}} = 2V$):**

Apply Boyle's law to dry $\text{O}_2$:

$$
(P_{\text{O}_2} V_{\text{O}_2})_{\text{initial}} = (P_{\text{O}_2} V_{\text{O}_2})_{\text{final}}
$$

$$
720 \times V = P_{\text{O}_2} \times 2V \implies P_{\text{O}_2} = 360\text{ mm}
$$

Add the unchanged aqueous tension:

$$
P_T = P_{\text{O}_2} + P_{\text{aq.}} = 360 + 20 = 380\text{ mm}
$$

---

### Example 4: Partial Volumes Using Amagat's Law

A non-reacting gas mixture contains $2\text{ moles}$ of $\text{N}_2$ and $3\text{ moles}$ of $\text{O}_2$ at a constant pressure of $1\text{ atm}$ and temperature of $300\text{ K}$. Find the partial volume of each gas and the total volume of the mixture. (Use $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$.)

**Idea / Strategy:** Calculate each component's partial volume using $V_i = n_i \left(\frac{RT}{P}\right)$, then sum them using Amagat's law ($V_T = V_{\text{N}_2} + V_{\text{O}_2}$). Verify with $V_i = x_i V_T$.

**Solution:**

Compute the partial volumes:

$$
V_{\text{N}_2} = n_{\text{N}_2} \left(\frac{RT}{P}\right) = 2 \times \frac{0.0821 \times 300}{1} = 49.26\text{ L}
$$

$$
V_{\text{O}_2} = n_{\text{O}_2} \left(\frac{RT}{P}\right) = 3 \times \frac{0.0821 \times 300}{1} = 73.89\text{ L}
$$

By Amagat's law, the total volume is:

$$
V_T = V_{\text{N}_2} + V_{\text{O}_2} = 49.26 + 73.89 = 123.15\text{ L}
$$

Check using mole fraction: $x_{\text{N}_2} = \frac{2}{2 + 3} = 0.4$, so $V_{\text{N}_2} = 0.4 \times 123.15 = 49.26\text{ L}$, which matches.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Partial Pressure | $P_A = \frac{n_A RT}{V}$ | Pressure of gas $A$ if alone in volume $V$ at temperature $T$ (atm, mm Hg, Pa) |
| Dalton's Law | $P_{\text{Total}} = \sum p_i = \frac{RT}{V} \sum n_i$ | Total pressure of non-reacting gases at constant $V$ and $T$ |
| Partial Pressure via Mole Fraction | $p_A = x_A P_{\text{Total}}$ | Partial pressure equals mole fraction ($x_A$) times total pressure |
| Dry Gas Pressure | $P_{\text{dry gas}} = P_{\text{moist gas}} - \text{aqueous tension}$ | Pressure of gas collected over water after subtracting water vapour pressure |
| Relative Humidity | $\text{RH} = \frac{P_{\text{water in air}}}{\text{Vapour pressure of water}}$ | Ratio of actual water vapour pressure to saturation vapour pressure |
| Partial Volume | $V_A = n_A \left(\frac{RT}{P}\right)$ | Volume of gas $A$ at total pressure $P$ and temperature $T$ (L, mL) |
| Amagat's Law | $V_T = V_1 + V_2 + \dots$ | Total volume of non-reacting gases at constant $P$ and $T$ |
| Partial Volume via Mole Fraction | $V_A = x_A V_T$ | Partial volume equals mole fraction ($x_A$) times total volume |

---

## Common Mistakes and JEE Traps

1. **Applying Boyle's law to the total moist gas pressure instead of only the dry gas pressure**
   - **Wrong:** Doubling $P_{\text{moist}}$ directly when volume is halved ($740 \times 2 = 1480\text{ mm}$).
   - **Right:** Subtract aqueous tension first ($740 - 20 = 720\text{ mm}$), apply $P_1 V_1 = P_2 V_2$ to the dry gas ($720 \times 2 = 1440\text{ mm}$), and add back the constant aqueous tension ($1440 + 20 = 1460\text{ mm}$).

2. **Using Dalton's law on reacting gas mixtures**
   - **Wrong:** Adding the initial pressures of $\text{NH}_3(g)$ and $\text{HCl}(g)$ to find the final pressure.
   - **Right:** Dalton's law applies **only** to non-reacting gases. Always run stoichiometry first, find the remaining moles of gas, and ignore solids or liquids.

3. **Thinking adding a third non-reacting gas changes the partial pressures of existing gases**
   - **Wrong:** Assuming $P_A$ decreases when gas $C$ is pumped into a rigid container at constant $T$.
   - **Right:** $P_A = \frac{n_A RT}{V}$ depends only on $n_A$, $T$, and $V$. Adding a non-reacting gas increases $P_{\text{Total}}$ (and lowers $x_A$), but $P_A$ itself remains unchanged.

---

## Quick Check (Try It Yourself)

1. A $10\text{ L}$ rigid flask at $300\text{ K}$ contains $1\text{ mol}$ of $\text{N}_2$ and $3\text{ mol}$ of $\text{O}_2$ exerting a total pressure of $12\text{ atm}$. What are the partial pressures of $\text{N}_2$ and $\text{O}_2$? If $2\text{ mol}$ of $\text{He}$ is added at the same temperature, does the partial pressure of $\text{N}_2$ change?

<details>
<summary>Show Answer & Explanation</summary>

The total moles before adding $\text{He}$ are $n_T = 1 + 3 = 4\text{ mol}$. Using $p_i = x_i P_{\text{Total}}$:

$$P_{\text{N}_2} = \frac{1}{4} \times 12 = 3\text{ atm}$$

$$P_{\text{O}_2} = \frac{3}{4} \times 12 = 9\text{ atm}$$

When $2\text{ mol}$ of non-reacting $\text{He}$ is added at constant $V$ and $T$, the partial pressure of $\text{N}_2$ **does not change** (it stays $3\text{ atm}$) because $n_{\text{N}_2}$, $V$, and $T$ are unchanged.

</details>

2. Oxygen gas is collected over water at $27^\circ\text{C}$ in a container where the total pressure is $755\text{ mm Hg}$. If the aqueous tension at $27^\circ\text{C}$ is $25\text{ mm Hg}$, what is the pressure of dry $\text{O}_2$? What is the pressure of dry $\text{O}_2$ if the container volume is doubled at $27^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

First, subtract aqueous tension to find the initial dry $\text{O}_2$ pressure:

$$P_{\text{O}_2, \text{initial}} = 755 - 25 = 730\text{ mm Hg}$$

When the volume is doubled at constant temperature, apply Boyle's law to the dry $\text{O}_2$:

$$730 \times V = P_{\text{O}_2, \text{final}} \times 2V \implies P_{\text{O}_2, \text{final}} = 365\text{ mm Hg}$$

</details>

3. A mixture of non-reacting gases at $1\text{ atm}$ and $298\text{ K}$ has a total volume of $50\text{ L}$ and contains $30\text{ mol}\%$ $\text{CO}_2$ and $70\text{ mol}\%$ $\text{N}_2$. Using Amagat's law, find the partial volume of $\text{CO}_2$.

<details>
<summary>Show Answer & Explanation</summary>

The mole fraction of $\text{CO}_2$ is $x_{\text{CO}_2} = 0.30$. By Amagat's law, partial volume equals mole fraction times total volume:

$$V_{\text{CO}_2} = x_{\text{CO}_2} V_T = 0.30 \times 50 = 15\text{ L}$$

</details>

