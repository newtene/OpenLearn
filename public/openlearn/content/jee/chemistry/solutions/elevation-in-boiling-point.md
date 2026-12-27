## Introduction

Have you ever noticed that adding a pinch of salt to a pot of water changes how it behaves on a stove? In chemistry, dissolving a **non-volatile solute** (like sugar, urea, or salt) into a pure liquid solvent alters its physical properties in predictable ways. These properties, known as **colligative properties**, depend solely on the number of solute particles present relative to the total number of particles in the solution, irrespective of their chemical identity.

**Everyday Analogy:** Imagine a crowded dance floor where dancers represent solvent molecules trying to escape into the air as vapour. If you place stationary obstacles (non-volatile solute particles) across the floor, fewer dancers can reach the exit at any given moment. Because fewer molecules escape into the vapour phase, the solution exerts a lower vapour pressure, and you must supply more heat (reach a higher temperature) to make it boil.

**Prerequisites:** Before starting this lesson, you should be familiar with:
- **Vapour pressure** and dynamic equilibrium between a liquid and its vapour.
- **Molality ($m$)** as a temperature-independent concentration term (moles of solute per kilogram of solvent).
- **Lowering of vapour pressure** upon adding a non-volatile solute.

---

## Why Does the Boiling Point Increase?

A liquid boils when its saturated vapour pressure becomes equal to the external atmospheric pressure ($P^0 = 760\text{ mm Hg} = 1\text{ atm}$). For a pure solvent, the liquid-vapour equilibrium can be represented as:

$$
\text{Solvent}(l) \rightleftharpoons \text{Solvent}(g)
$$

When a non-volatile solute is dissolved in a pure solvent, the escaping tendency of the solvent molecules decreases. As a result, at any given temperature, the vapour pressure of the solution ($P_s$) is always lower than the vapour pressure of the pure solvent ($P^0$). Because the vapour pressure is lower, the solution must be heated to a higher temperature so that its vapour pressure rises to match $1\text{ atm}$.

Let $T_b^0$ be the boiling point of the pure solvent and $T_b$ be the boiling point of the solution. Since $T_b > T_b^0$, the **elevation in boiling point** ($\Delta T_b$), also studied under **ebullioscopy**, is defined as:

$$
\Delta T_b = T_b - T_b^0
$$

---

## Vapour Pressure vs. Temperature Graph

To visualize why $T_b$ is greater than $T_b^0$, we compare the vapour pressure curves of the pure solvent and the solution as a function of temperature (in $\text{K}$).

![Principle graph showing chemical potential against temperature for pure solvent and solution, illustrating boiling point elevation](assets/boiling-point-elevation.webp)
*Figure: Thermodynamic principle diagram illustrating why adding a solute lowers the liquid curve and shifts the boiling point to a higher temperature.*

- Because the solution always has a lower vapour pressure than the pure solvent at the same temperature, the **vapour pressure curve for the solution lies below the curve for the pure solvent**.
- At the pure solvent's normal boiling point $T_b^0$, the pure solvent reaches $P^0 = 760\text{ mm Hg} = 1\text{ atm}$, while the solution only reaches a lower vapour pressure $P_s$.
- Heating the solution further moves it along its curve from $P_s$ up to $1\text{ atm}$, which occurs at the higher temperature $T_b$.
- The horizontal distance between the two curves at $P^0 = 1\text{ atm}$ represents the elevation in boiling point, $\Delta T_b = T_b - T_b^0$.

```mermaid
flowchart LR
    A["Add non-volatile solute to pure solvent"] --> B["Escaping tendency of solvent drops"]
    B --> C["Vapour pressure curve shifts downward"]
    C --> D["Higher temperature needed to reach 1 atm"]
    D --> E["Boiling point increases: ΔTb = Tb - Tb0"]
```

---

## Proportionality to Molality and the Ebullioscopic Constant ($K_b$)

Experiments on dilute solutions show that the elevation in boiling point ($\Delta T_b$) is directly proportional to the **molal concentration** (molality, $m$) of the solute in the solution:

$$
\Delta T_b \propto m
$$

Introducing a proportionality constant gives the fundamental equation:

$$
\Delta T_b = K_b m
$$

Here, $K_b$ is called the **boiling point elevation constant**, **molal elevation constant**, or **ebullioscopic constant**.

### Physical Meaning of $K_b$

If we set $m = 1\text{ mol kg}^{-1}$ (a $1\text{ molal}$ solution), then $\Delta T_b = K_b$. Therefore, $K_b$ is defined as the elevation in boiling point produced when $1\text{ mole}$ of a non-volatile solute is dissolved in $1\text{ kg}$ ($1000\text{ g}$) of the solvent. Its units are $\text{K kg mol}^{-1}$ (or $^{\circ}\text{C kg mol}^{-1}$). Importantly, $K_b$ is a characteristic property of the **solvent only** and does not depend on the nature of the solute.

### Expressing $\Delta T_b$ in Terms of Mass and Molar Mass

Suppose $w\text{ g}$ of a non-volatile solute (with molar mass $m_{\text{solute}}$) is dissolved in $W\text{ g}$ of a solvent. The molality $m$ is:

$$
m = \frac{\text{moles of solute}}{\text{mass of solvent in kg}} = \frac{w / m_{\text{solute}}}{W / 1000} = \frac{w \times 1000}{m_{\text{solute}} \times W}
$$

Substituting this expression for molality into $\Delta T_b = K_b m$ gives the working formula used to determine unknown molar masses:

$$
\Delta T_b = \frac{w \times 1000 \times K_b}{m_{\text{solute}} \times W}
$$

---

## Thermodynamic Formula for $K_b$

Because $K_b$ depends solely on the solvent, it can be calculated from the thermodynamic properties of the pure solvent:

$$
K_b = \frac{R (T_b^0)^2 M}{1000 \Delta H_{\text{vap}}} = \frac{R (T_b^0)^2}{1000 L_{\text{vap}}}
$$

where:
- $R$ is the molar gas constant ($R = 2\text{ cal mol}^{-1}\text{ K}^{-1}$).
- $T_b^0$ is the boiling point of the pure solvent in Kelvin ($\text{K}$).
- $M$ is the molar mass of the solvent.
- $\Delta H_{\text{vap}}$ is the molar enthalpy of vaporisation of the pure solvent ($\text{cal mol}^{-1}$ or $\text{J mol}^{-1}$).
- $L_{\text{vap}} = \frac{\Delta H_{\text{vap}}}{M}$ is the latent heat of vaporisation of the solvent ($\text{cal g}^{-1}$ or $\text{J g}^{-1}$).

### Calculation of $K_b$ for Water

For pure water:
- $R = 2\text{ cal mol}^{-1}\text{ K}^{-1}$
- $T_b^0 = 373\text{ K}$
- $L_{\text{vap}} = 540\text{ cal g}^{-1}$

Substituting these values into the latent-heat form of the equation:

$$
K_b = \frac{2 \times (373)^2}{1000 \times 540} = 0.515\text{ K kg mol}^{-1}
$$

*(In many textbook problems, this value for water is rounded to $0.52\text{ K kg mol}^{-1}$.)*

---

## Reference Table of Boiling Points and $K_b$ Values

Different solvents have different boiling points and latent heats of vaporisation, leading to distinct $K_b$ values. The table below lists standard values for common laboratory solvents:

| Solvent | Boiling Point ($^{\circ}\text{C}$) | Molal Elevation Constant $K_b$ ($\text{K kg mol}^{-1}$) |
| :--- | :---: | :---: |
| Water | $100.0$ | $0.52$ |
| Acetone | $56.0$ | $1.70$ |
| Chloroform | $61.2$ | $3.63$ |
| Carbon tetrachloride | $76.8$ | $5.03$ |
| Benzene | $80.0$ | $2.53$ |
| Ethyl alcohol | $78.4$ | $1.20$ |

---

## Worked Examples

### Example 1: Determining Molecular Weight of a Solute

$0.15\text{ g}$ of a substance dissolved in $15\text{ g}$ of a solvent boiled at a temperature higher by $0.216^{\circ}\text{C}$ than that of the pure solvent. What is the molecular weight of the substance? ($K_b$ for the solvent $= 2.16\text{ K kg mol}^{-1}$)

**Idea / Strategy:** Use the expanded boiling point elevation formula $\Delta T_b = \frac{w \times 1000 \times K_b}{m_{\text{solute}} \times W}$ and solve directly for the solute's molecular weight $m_{\text{solute}}$. Note that a temperature difference of $0.216^{\circ}\text{C}$ is numerically identical to $0.216\text{ K}$.

**Step 1: List the given quantities.**
- Mass of solute, $w = 0.15\text{ g}$
- Mass of solvent, $W = 15\text{ g}$
- Elevation in boiling point, $\Delta T_b = 0.216^{\circ}\text{C} = 0.216\text{ K}$
- Molal elevation constant, $K_b = 2.16\text{ K kg mol}^{-1}$

**Step 2: Apply the formula.**

$$
\Delta T_b = \frac{w}{m_{\text{solute}} \times W} \times 1000 \times K_b
$$

$$
0.216 = \frac{0.15}{m_{\text{solute}} \times 15} \times 1000 \times 2.16
$$

**Step 3: Rearrange and solve for $m_{\text{solute}}$.**

$$
m_{\text{solute}} = \frac{0.15 \times 1000 \times 2.16}{0.216 \times 15}
$$

$$
m_{\text{solute}} = \frac{0.15}{15} \times 1000 \times \frac{2.16}{0.216} = 0.01 \times 1000 \times 10 = 100
$$

The molecular weight of the substance is **$100\text{ g mol}^{-1}$**.

---

### Example 2: Calculating $K_b$ for a Solvent Using Glucose

The rise in boiling point of a solution containing $1.8\text{ g}$ of glucose in $100\text{ g}$ of a solvent is $0.1^{\circ}\text{C}$. Calculate the molal elevation constant ($K_b$) of the liquid. (Molar mass of glucose $= 180\text{ g mol}^{-1}$)

**Idea / Strategy:** Glucose is a non-electrolyte with molar mass $m_{\text{solute}} = 180\text{ g mol}^{-1}$. Rearrange $\Delta T_b = \frac{w \times 1000 \times K_b}{m_{\text{solute}} \times W}$ to isolate $K_b$.

**Step 1: List the given quantities.**
- Mass of glucose, $w = 1.8\text{ g}$
- Molar mass of glucose, $m_{\text{solute}} = 180\text{ g mol}^{-1}$
- Mass of solvent, $W = 100\text{ g}$
- Elevation in boiling point, $\Delta T_b = 0.1^{\circ}\text{C} = 0.1\text{ K}$

**Step 2: Rearrange the formula for $K_b$ and substitute values.**

$$
K_b = \frac{\Delta T_b \times m_{\text{solute}} \times W}{1000 \times w}
$$

$$
K_b = \frac{0.1 \times 180 \times 100}{1000 \times 1.8} = \frac{1800}{1800} = 1.0
$$

The molal elevation constant of the liquid is **$1.0\text{ K kg mol}^{-1}$**.

---

### Example 3: Matching Boiling Point with $K_b$ (JEE 2003)

Match the boiling point with $K_b$ for three solvents $x$, $y$, and $z$, given that the molecular weights of $x$, $y$, and $z$ are the same:
- Boiling points: $x = 100$, $y = 27$, $z = 253$
- $K_b$ values: $0.68$, $0.53$, $0.98$

**Idea / Strategy:** Examine the thermodynamic formula $K_b = \frac{R (T_b^0)^2 M}{1000 \Delta H_{\text{vap}}}$. Since the molecular weight $M$ is the same for all three solvents, a higher boiling point $T_b^0$ corresponds to a larger $K_b$ value.

**Step 1: Rank the solvents in increasing order of boiling point.**

$$
y\,(27) < x\,(100) < z\,(253)
$$

**Step 2: Rank the $K_b$ values in increasing order.**

$$
0.53 < 0.68 < 0.98
$$

**Step 3: Match each solvent to its corresponding $K_b$.**
- $y$ (lowest boiling point, $27$) $\rightarrow K_b(y) = 0.53$
- $x$ (intermediate boiling point, $100$) $\rightarrow K_b(x) = 0.68$
- $z$ (highest boiling point, $253$) $\rightarrow K_b(z) = 0.98$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Elevation in boiling point | $\Delta T_b = T_b - T_b^0$ | Difference between solution and pure solvent boiling points ($\text{K}$ or $^{\circ}\text{C}$) |
| Boiling point elevation law | $\Delta T_b = K_b m$ | Elevation is proportional to molality $m$ ($\text{mol kg}^{-1}$) |
| Working formula (mass form) | $\Delta T_b = \frac{w \times 1000 \times K_b}{m_{\text{solute}} \times W}$ | $w$ = solute mass ($\text{g}$), $W$ = solvent mass ($\text{g}$), $m_{\text{solute}}$ = solute molar mass ($\text{g mol}^{-1}$) |
| Thermodynamic $K_b$ (molar) | $K_b = \frac{R (T_b^0)^2 M}{1000 \Delta H_{\text{vap}}}$ | $M$ = solvent molar mass, $\Delta H_{\text{vap}}$ = molar enthalpy of vaporisation |
| Thermodynamic $K_b$ (latent) | $K_b = \frac{R (T_b^0)^2}{1000 L_{\text{vap}}}$ | $L_{\text{vap}}$ = latent heat of vaporisation ($\text{cal g}^{-1}$ or $\text{J g}^{-1}$), $K_b$ in $\text{K kg mol}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Using Molarity Instead of Molality:**
   - **Wrong:** Calculating $\Delta T_b$ using molarity ($M$, moles per litre of solution).
   - **Right:** Always use **molality** ($m$, moles per kilogram of solvent), because molality is independent of temperature changes as the solution is heated to its boiling point.

2. **Confusing Solvent Mass with Solution Mass:**
   - **Wrong:** Substituting the total mass of the solution ($w + W$) for $W$ in $\Delta T_b = \frac{w \times 1000 \times K_b}{m_{\text{solute}} \times W}$.
   - **Right:** $W$ is strictly the mass of the **pure solvent** in grams.

3. **Using $^{\circ}\text{C}$ Instead of $\text{K}$ in the Thermodynamic Formula for $K_b$:**
   - **Wrong:** Plugging $T_b^0 = 100$ into $K_b = \frac{R (T_b^0)^2}{1000 L_{\text{vap}}}$ for water.
   - **Right:** While $\Delta T_b$ has the same numerical value in $^{\circ}\text{C}$ and $\text{K}$, $T_b^0$ in the $K_b$ formula **must** be in Kelvin ($373\text{ K}$ for water).

4. **Forgetting the Van't Hoff Factor ($i$) for Electrolytes:**
   - **Wrong:** Using $\Delta T_b = K_b m$ for ionic solutes like $\text{Na}_2\text{SO}_4$ or $\text{KNO}_3$.
   - **Right:** When a solute dissociates or associates in solution, use $\Delta T_b = i K_b m$ (for example, $0.01\text{ M }\text{Na}_2\text{SO}_4$ has $i = 3$, giving an effective concentration of $3 \times 0.01 = 0.03$, which boils at a higher temperature than $0.015\text{ M}$ urea where $i = 1$).

---

## Quick Check (Try It Yourself)

1. Explain briefly why the vapour pressure curve of a solution containing a non-volatile solute lies below that of the pure solvent, and how this leads to $T_b > T_b^0$.

<details>
<summary>Show Answer & Explanation</summary>

Adding a non-volatile solute reduces the escaping tendency of solvent molecules, so at any given temperature the solution has a lower vapour pressure ($P_s < P^0$). Because boiling occurs when vapour pressure equals $1\text{ atm}$ ($760\text{ mm Hg}$), the solution must be heated to a higher temperature $T_b > T_b^0$ to reach $1\text{ atm}$, producing an elevation $\Delta T_b = T_b - T_b^0$.

</details>

2. Using $R = 2\text{ cal mol}^{-1}\text{ K}^{-1}$, $T_b^0 = 373\text{ K}$, and $L_{\text{vap}} = 540\text{ cal g}^{-1}$, calculate the ebullioscopic constant $K_b$ of water.

<details>
<summary>Show Answer & Explanation</summary>

Using the thermodynamic relation:

$$
K_b = \frac{R (T_b^0)^2}{1000 L_{\text{vap}}} = \frac{2 \times (373)^2}{1000 \times 540} = 0.515\text{ K kg mol}^{-1}
$$

</details>

3. Which of the following aqueous solutions will exhibit the highest boiling point: $0.01\text{ M }\text{Na}_2\text{SO}_4$, $0.01\text{ M }\text{KNO}_3$, $0.015\text{ M}$ urea, or $0.015\text{ M}$ glucose?

<details>
<summary>Show Answer & Explanation</summary>

**$0.01\text{ M }\text{Na}_2\text{SO}_4$** exhibits the highest boiling point. Since $\Delta T_b = i K_b m$, we compare $i \times m$:
- $\text{Na}_2\text{SO}_4$: $i \times m = 3 \times 0.01 = 0.03$ (highest)
- $\text{KNO}_3$: $i \times m = 2 \times 0.01 = 0.02$
- Urea: $i \times m = 1 \times 0.015 = 0.015$
- Glucose: $i \times m = 1 \times 0.015 = 0.015$

</details>

