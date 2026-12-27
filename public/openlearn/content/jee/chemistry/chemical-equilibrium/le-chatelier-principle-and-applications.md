# Le Chatelier Principle and Its Applications

## Introduction

Imagine you are riding a crowded train when the driver suddenly hits the brakes. Without thinking, you lean backward to keep your balance and counteract the forward lurch. Chemical systems at equilibrium behave in a remarkably similar way: when an external push disturbs their balance, they shift in the direction that opposes the disturbance and restores a new state of equilibrium.

Understanding this response known as **Le Chatelier's Principle** is essential in both laboratory chemistry and industrial manufacturing. Whether engineers are maximizing ammonia yield for fertilizers or predicting how pressure changes affect boiling and melting points, Le Chatelier's Principle provides a direct, reliable roadmap for steering reversible processes.

**Prerequisites:** Before starting this lesson, you should be familiar with reversible reactions, the equilibrium constants $K_C$ and $K_P$, the reaction quotient $Q$, and the basic distinction between exothermic ($\Delta H < 0$) and endothermic ($\Delta H > 0$) reactions.

---

## Statement of Le Chatelier's Principle

Le Chatelier's principle applies to any system in equilibrium (physical or chemical). When a system in equilibrium is disturbed by an external agency, the system tends to attain equilibrium once again by adjusting itself.

For a chemical reaction at equilibrium, the three main external factors that can disturb the system are:
- Changing the concentration of a reactant or product
- Changing the pressure (or volume) of the system
- Changing the temperature

Stated concisely: **if we change the concentration, pressure, or temperature of a chemical reaction in equilibrium, the equilibrium will shift to the right or the left so as to minimise the change.**

```mermaid
flowchart TD
    A["System at Equilibrium (Q = K)"] --> B{"External Disturbance"}
    B -->|"Change Concentration"| C["Compare Q_C with K_C; shift to restore Q_C = K_C"]
    B -->|"Change Pressure / Volume"| D["Shift toward fewer or more gas moles (if Δn_g ≠ 0)"]
    B -->|"Change Temperature"| E["K_eq changes; shift depends on ΔH (Endo vs Exo)"]
    B -->|"Add Inert Gas"| F["Constant V: No shift | Constant P: Shift to more gas moles"]
```

---

## 1. Effect of Change in Concentration

When you add or remove a reactant or product at constant temperature, the equilibrium constant $K_C$ stays the same, but the reaction quotient $Q_C$ changes immediately. The system then reacts to bring $Q_C$ back to $K_C$.

- **Adding a reactant or removing a product:** The ratio $Q_C$ drops below $K_C$ ($Q_C < K_C$). The reaction shifts in the **forward direction** to consume the extra reactant (or replace the removed product) until a new equilibrium is reached and more products are formed.
- **Adding a product or removing a reactant:** The ratio $Q_C$ rises above $K_C$ ($Q_C > K_C$). The reaction shifts in the **reverse direction** to consume the extra product (or replace the removed reactant) until a new equilibrium is reached and more reactants are formed.

### Example System: Decomposition of $\text{PCl}_5$

Consider the reversible gas-phase decomposition of phosphorus pentachloride:

$$
\text{PCl}_5(\text{g}) \rightleftharpoons \text{PCl}_3(\text{g}) + \text{Cl}_2(\text{g})
$$

At equilibrium, the equilibrium constant expression is:

$$
K_C = \frac{[\text{PCl}_3][\text{Cl}_2]}{[\text{PCl}_5]}
$$

Initially, the system is at equilibrium, so $Q_C = K_C$.

### Doubling $[\text{PCl}_5]$ and the Concentration-Time Graph

Suppose we disturb the equilibrium by **doubling the concentration of $\text{PCl}_5$**. Immediately after the addition, the reaction quotient becomes:

$$
Q_C = \frac{[\text{PCl}_3][\text{Cl}_2]}{2[\text{PCl}_5]} = \frac{1}{2} \left( \frac{[\text{PCl}_3][\text{Cl}_2]}{[\text{PCl}_5]} \right) = \frac{K_C}{2}
$$

Because $Q_C < K_C$, the forward rate momentarily exceeds the backward rate. To restore $Q_C = K_C$, the concentration of $\text{PCl}_5$ decreases while the concentrations of $\text{PCl}_3$ and $\text{Cl}_2$ increase.

On a **concentration vs. time graph**:
1. **Before the disturbance ($Q_C = K_C$):** Horizontal flat lines represent constant equilibrium concentrations of $[\text{PCl}_5]$, $[\text{PCl}_3]$, and $[\text{Cl}_2]$.
2. **At the instant of disturbance:** $[\text{PCl}_5]$ shows a sharp vertical spike upward, while $[\text{PCl}_3]$ and $[\text{Cl}_2]$ remain unchanged at that exact moment.
3. **Transition period ($Q_C < K_C$):** The $[\text{PCl}_5]$ curve slopes downward (though it remains above its original equilibrium level), while both $[\text{PCl}_3]$ and $[\text{Cl}_2]$ curve upward.
4. **New equilibrium ($Q_C = K_C$):** All three curves flatten out again at new constant values.

Conversely, if we **remove products** ($\text{PCl}_3$ or $\text{Cl}_2$), $Q_C$ drops below $K_C$ and the reaction shifts forward. If we **increase $[\text{Cl}_2]$**, $[\text{Cl}_2]$ spikes vertically, $Q_C > K_C$, and the reaction shifts backward so $[\text{PCl}_5]$ rises while $[\text{PCl}_3]$ and $[\text{Cl}_2]$ fall until $Q_C = K_C$ is restored.

---

## 2. Effect of Change in Pressure or Volume

For gaseous equilibria, pressure and volume are inversely related at constant temperature ($P \propto \frac{1}{V}$). Decreasing the volume of the container increases the total pressure and crowds the gas molecules together; increasing the volume decreases the pressure and gives the molecules more space.

- **Increasing pressure (decreasing volume):** The equilibrium shifts in the direction of **fewer moles of gas**.
- **Decreasing pressure (increasing volume):** The equilibrium shifts in the direction of **more moles of gas**.

Here, "moles of reactant or product" refers to the stoichiometric coefficients of the gaseous species in the balanced equation, tracked by $\Delta n_g = n_{\text{products (g)}} - n_{\text{reactants (g)}}$.

### Case 1: $\Delta n_g > 0$

Consider the general gaseous equilibrium:

$$
\text{A}_3(\text{g}) + \text{B}_3(\text{g}) \rightleftharpoons 3\text{AB}(\text{g})
$$

Here, $\Delta n_g = 3 - 2 = 1 > 0$ (moles of gaseous products $>$ moles of gaseous reactants). Suppose at equilibrium the concentrations are $[\text{A}_3] = a\text{ M}$, $[\text{B}_3] = b\text{ M}$, and $[\text{AB}] = c\text{ M}$, so:

$$
K_C = \frac{c^3}{ab}
$$

**When pressure is doubled (volume halved):** Suppose pressure increases from $0.5\text{ atm}$ to $1\text{ atm}$ by halving the container volume from $5\text{ L}$ to $2.5\text{ L}$. Since concentration is proportional to $\frac{\text{moles}}{\text{volume}}$, every concentration doubles ($2a$, $2b$, $2c$). The new reaction quotient is:

$$
Q_C = \frac{(2c)^3}{(2a)(2b)} = \frac{8c^3}{4ab} = 2 \left(\frac{c^3}{ab}\right) = 2K_C
$$

Since $Q_C > K_C$, the reaction shifts from right to left (**backward direction**, toward fewer moles). At the new equilibrium, the concentrations adjust to $2a + x$, $2b + x$, and $2c - 3x$.

**When pressure is halved (volume doubled):** Suppose pressure decreases from $1\text{ atm}$ to $0.5\text{ atm}$ by doubling the volume. Every concentration halves ($\frac{a}{2}$, $\frac{b}{2}$, $\frac{c}{2}$). The new reaction quotient is:

$$
Q_C = \frac{(c/2)^3}{(a/2)(b/2)} = \frac{1}{2} \left(\frac{c^3}{ab}\right) = \frac{K_C}{2}
$$

Since $Q_C < K_C$, the reaction shifts from left to right (**forward direction**, toward greater moles). At the new equilibrium, the concentrations become $\frac{a}{2} - x$, $\frac{b}{2} - x$, and $\frac{c}{2} + 3x$.

### Case 2: $\Delta n_g < 0$

When moles of gaseous products are fewer than moles of gaseous reactants ($\Delta n_g < 0$), such as $\text{N}_2(\text{g}) + 3\text{H}_2(\text{g}) \rightleftharpoons 2\text{NH}_3(\text{g})$ ($\Delta n_g = -2$), the behavior is reversed:
- **Increasing pressure (decreasing volume)** shifts the equilibrium **forward** (toward fewer moles).
- **Decreasing pressure (increasing volume)** shifts the equilibrium **backward** (toward greater moles).

### Case 3: $\Delta n_g = 0$

When the number of gaseous moles on both sides is equal ($\Delta n_g = 0$), such as $\text{H}_2(\text{g}) + \text{I}_2(\text{g}) \rightleftharpoons 2\text{HI}(\text{g})$, changing the pressure or volume changes the numerator and denominator of $Q_C$ by the exact same factor. Therefore, $Q_C = K_C$ always remains true, and **a change in pressure has no effect on the equilibrium**.

---

## 3. Effect of Change in Temperature

Unlike concentration and pressure changes which only alter $Q$ while leaving $K_{eq}$ untouched **changing the temperature actually changes the value of the equilibrium constant $K_{eq}$ itself**.

### Derivation of $K_{eq} = A e^{-\Delta H / RT}$

At equilibrium, the equilibrium constant equals the ratio of the forward and backward rate constants:

$$
K_{eq} = \frac{k_f}{k_b}
$$

From the Arrhenius equation, each rate constant depends on temperature $T$ and its activation energy $E_a$:

$$
k = A e^{-E_a / RT}
$$

Substituting $k_f = A_f e^{-E_{af} / RT}$ and $k_b = A_b e^{-E_{ab} / RT}$ into the expression for $K_{eq}$:

$$
K_{eq} = \frac{A_f e^{-E_{af} / RT}}{A_b e^{-E_{ab} / RT}} = \frac{A_f}{A_b} e^{-(E_{af} - E_{ab}) / RT}
$$

Defining the pre-exponential constant $A = \frac{A_f}{A_b}$ and using $\Delta H = E_{af} - E_{ab} = E_P - E_R$, we obtain **Van't Hoff's equation**:

$$
K_{eq} = A e^{-\Delta H / RT}
$$

### Potential Energy Diagrams and Activation Energy

The sign of $\Delta H = E_{af} - E_{ab}$ determines how the potential energy of the reactants ($E_R$) compares to the products ($E_P$) relative to the transition state ($E_T$):

- **Exothermic reaction ($\Delta H < 0$):** Here $E_P < E_R$, so $E_{af} < E_{ab}$ and $\Delta H = E_{af} - E_{ab} < 0$. Heat is released as reactants form products.
- **Endothermic reaction ($\Delta H > 0$):** Here $E_P > E_R$, so $E_{af} > E_{ab}$ and $\Delta H = E_{af} - E_{ab} > 0$. Heat is absorbed as reactants form products.

When temperature increases, both $k_f$ and $k_b$ increase, but **the reaction with the higher activation energy is more sensitive to temperature change** (its rate constant increases more sharply on heating and decreases more sharply on cooling).

### The Van't Hoff Relation

Evaluating $\ln K_{eq}$ at two different absolute temperatures $T_1$ and $T_2$ (with equilibrium constants $K_1$ and $K_2$, assuming $\Delta H^\circ$ is constant over the temperature range) gives the **Van't Hoff relation**:

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

In base-10 logarithm form:

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

This equation directly explains the two temperature cases:

| Reaction Type | Sign of $\Delta H$ | When $T$ Increases ($T_2 > T_1$) | When $T$ Decreases ($T_2 < T_1$) |
| :--- | :--- | :--- | :--- |
| **Endothermic** | $\Delta H > 0$ | $K_2 > K_1$ ($K_{eq} \uparrow$); shifts **forward** | $K_2 < K_1$ ($K_{eq} \downarrow$); shifts **backward** |
| **Exothermic** | $\Delta H < 0$ | $K_2 < K_1$ ($K_{eq} \downarrow$); shifts **backward** | $K_2 > K_1$ ($K_{eq} \uparrow$); shifts **forward** |

---

## 4. Effect of Addition of Inert Gas

An **inert gas** (non-reacting gas) does not participate in the chemical reaction, so whether it disturbs the equilibrium depends entirely on whether the container's volume or pressure is held constant.

### At Constant Volume

When an inert gas is added at **constant volume ($V$)**, the equilibrium remains **unaffected** for all reactions, whether $\Delta n_g = 0$ or $\Delta n_g \neq 0$.

For a general reaction $\text{A} + \text{B} \rightleftharpoons \text{C} + \text{D}$ with $a, b, c, d$ moles in volume $V$, the molar concentrations $\frac{a}{V}, \frac{b}{V}, \frac{c}{V}, \frac{d}{V}$ do not change because $V$ is fixed. Thus, $Q_C = K_C$ (and $Q_P = K_P$) remains unchanged.

### At Constant Pressure

When an inert gas is added at **constant pressure**, the container must expand so the total pressure stays constant. Therefore, adding an inert gas at constant pressure **increases the volume** of the system ($V' > V$), and **the equilibrium shifts in the direction of the greater number of moles of gas**.

To see why, consider $\text{A}_3(\text{g}) + \text{B}_3(\text{g}) \rightleftharpoons 3\text{AB}(\text{g})$ ($\Delta n_g = 1 > 0$) with equilibrium moles $a, b, c$. Before adding the inert gas (volume $V$):

$$
K_C = \frac{(c/V)^3}{(a/V)(b/V)} = \frac{1}{V} \left(\frac{c^3}{ab}\right)
$$

After adding the inert gas at constant pressure, the volume increases to $V' > V$, so each concentration drops ($\frac{a}{V'} < \frac{a}{V}$, etc.):

$$
Q_C = \frac{(c/V')^3}{(a/V')(b/V')} = \frac{1}{V'} \left(\frac{c^3}{ab}\right)
$$

Since $V' > V$, we have $\frac{1}{V'} < \frac{1}{V}$, which means $Q_C < K_C$. The reaction shifts **forward** (toward the side with more moles, $3 > 2$).

Conversely, for a reaction with $\Delta n_g < 0$, such as $3\text{AB}(\text{g}) \rightleftharpoons \text{A}_3(\text{g}) + \text{B}_3(\text{g})$, the same volume increase gives $Q_C > K_C$, so the reaction shifts **backward** again toward the side with the greater number of gaseous moles. (If $\Delta n_g = 0$, $V$ cancels out and there is no shift.)

---

## Applications of Le Chatelier's Principle

Le Chatelier's principle applies equally well to **physical equilibria** (phase transitions and solubility) and **chemical equilibria** (industrial and laboratory processes).

### Boiling Point of Water

$$
\text{H}_2\text{O}(\text{l}) \rightleftharpoons \text{H}_2\text{O}(\text{g})
$$

Because the volume of vapour is much larger than the volume of liquid water ($V_{\text{vap}} > V_{\text{water}}$), increasing the pressure favours the **backward reaction** (the direction of smaller volume). More liquid water exists at equilibrium, meaning **the boiling point of water increases with an increase in pressure** (and decreases when pressure drops).

### Melting Point of Ice vs. Normal Solids

$$
\text{Ice} \rightleftharpoons \text{Water}
$$

![Simplified pressure-temperature phase diagram of water](content/jee/chemistry/some-basic-concepts-of-chemistry/assets/water-phase-diagram.webp)
*Figure: Phase diagram of water illustrating how increasing pressure shifts the melting and boiling phase boundaries.*

Ice is unusual because it expands when it freezes, meaning $V_{\text{ice}} > V_{\text{water}}$. Increasing the pressure favours the direction of smaller volume the **forward reaction**. Thus, more ice melts, and **the melting point of ice decreases with an increase in pressure**.

For **normal solids** ($\text{Solid} \rightleftharpoons \text{Liquid}$), the liquid occupies a larger volume than the solid ($V_{\text{liquid}} > V_{\text{solid}}$). Increasing the pressure favours the **backward reaction**, so more solid exists at equilibrium and **the melting point of a normal solid increases with pressure**.

### Solubility of Gases (Henry's Law)

$$
\text{Gas} + \text{H}_2\text{O} \rightleftharpoons \text{Solution}
$$

Dissolving a gas in a liquid reduces the volume of the gas phase. Increasing the pressure favours the **forward reaction**, so **the solubility of a gas in a liquid increases with pressure** (consistent with Henry's law).

### Solid Reactants and Heterogeneous Equilibria

Consider the thermal decomposition of calcium carbonate in a closed vessel:

$$
\text{CaCO}_3(\text{s}) \rightleftharpoons \text{CaO}(\text{s}) + \text{CO}_2(\text{g})
$$

Here, $K_P = P_{\text{CO}_2}$. Pure solids have constant active mass (taken as $1$), so **adding more solid reactant ($\text{CaCO}_3$) or solid product ($\text{CaO}$) at constant temperature does not shift the equilibrium**. However, **if the volume of the container is increased**, the pressure of $\text{CO}_2$ momentarily drops, so the equilibrium shifts **forward** to produce more $\text{CO}_2(\text{g})$ and restore $P_{\text{CO}_2} = K_P$.

### Effect of Temperature on Solubility of Solids

- **Endothermic dissolution ($\Delta H > 0$):**
  

$$
\text{Solute} + \text{Solvent} + \text{Heat} \rightleftharpoons \text{Solution}
$$

  Increasing temperature shifts the equilibrium forward, so **solubility increases with temperature** (examples: **urea**, **glucose**, and $\text{NH}_4\text{Cl}$).
- **Exothermic dissolution ($\Delta H < 0$):**
  

$$
\text{Solute} + \text{Solvent} \rightleftharpoons \text{Solution} + \text{Heat}
$$

  Increasing temperature shifts the equilibrium backward, so **solubility decreases with temperature** (example: $\text{NaOH}$). Decreasing the temperature increases its solubility.

### Industrial Synthesis of Ammonia (Haber's Process)

The manufacture of ammonia from nitrogen and hydrogen is represented by:

![Potential energy diagram for ammonia synthesis in the Haber process](assets/ammonia-potential-energy-svg.webp)
*Figure: Potential energy profile for ammonia synthesis from nitrogen and hydrogen, showing an overall exothermic reaction.*

$$
\text{N}_2(\text{g}) + 3\text{H}_2(\text{g}) \rightleftharpoons 2\text{NH}_3(\text{g}) + 22.4\text{ kcal}
$$

Here, $\Delta n_g = 2 - 4 = -2 < 0$ and $\Delta H = -22.4\text{ kcal} < 0$ (exothermic).
- **High pressure** favours the forward reaction because there are fewer moles of gas on the product side ($2$ vs. $4$).
- **Low temperature** favours the forward reaction because the forward process is exothermic.

Therefore, the maximum equilibrium yield of ammonia is obtained at **high pressure and low temperature**.

### Dissociation of $\text{HI}$ and Formation of $\text{X}_3\text{Y}$

- **Dissociation of $\text{HI}$:** $2\text{HI}(\text{g}) \rightleftharpoons \text{H}_2(\text{g}) + \text{I}_2(\text{g})$
  Starting with $1\text{ mol}$ of $\text{HI}$ and degree of dissociation $\alpha$, the equilibrium moles are $1 - \alpha$ of $\text{HI}$, $\frac{\alpha}{2}$ of $\text{H}_2$, and $\frac{\alpha}{2}$ of $\text{I}_2$. Thus:
  

$$
K_C = \frac{(\alpha / 2)^2}{(1 - \alpha)^2} \implies \alpha = \frac{2\sqrt{K_C}}{1 + 2\sqrt{K_C}}
$$

  Since $\Delta n_g = 0$, pressure changes and inert gas additions have no effect; **$\alpha$ is affected only by temperature** (which changes $K_C$).
- **Formation of $\text{X}_3\text{Y}$:** $3\text{X}(\text{g}) + \text{Y}(\text{g}) \rightleftharpoons \text{X}_3\text{Y}(\text{g})$
  Since $\Delta n_g = 1 - 4 = -3 < 0$ and any reaction has a non-zero $\Delta H$ in general, **the amount of $\text{X}_3\text{Y}$ at equilibrium is affected by both temperature and pressure**, while a catalyst has no effect on the equilibrium amount (it only helps attain equilibrium faster).

---

## Progressive Worked Examples

### Example 1: Predicting Equilibrium Shift on Halving Volume

For the equilibrium $\text{A}_3(\text{g}) + \text{B}_3(\text{g}) \rightleftharpoons 3\text{AB}(\text{g})$, the equilibrium concentrations at $0.5\text{ atm}$ in a $5\text{ L}$ vessel are $[\text{A}_3] = 0.2\text{ M}$, $[\text{B}_3] = 0.5\text{ M}$, and $[\text{AB}] = 0.4\text{ M}$. If the volume is suddenly compressed to $2.5\text{ L}$ at constant temperature, calculate $K_C$ and $Q_C$ immediately after compression and determine the direction of the shift.

**Idea / Strategy:** Halving the volume doubles every molar concentration. Compute $K_C$ from the initial equilibrium values, compute $Q_C$ with doubled concentrations, and compare $Q_C$ with $K_C$.

**Step 1: Calculate $K_C$ at the initial equilibrium.**

$$
K_C = \frac{[\text{AB}]^3}{[\text{A}_3][\text{B}_3]} = \frac{(0.4)^3}{(0.2)(0.5)} = \frac{0.064}{0.10} = 0.64\text{ M}
$$

**Step 2: Find the concentrations immediately after compressing from $5\text{ L}$ to $2.5\text{ L}$.**

Since concentration is inversely proportional to volume ($C \propto \frac{1}{V}$), halving the volume doubles all concentrations:
- $[\text{A}_3]_{\text{new}} = 2 \times 0.2 = 0.4\text{ M}$
- $[\text{B}_3]_{\text{new}} = 2 \times 0.5 = 1.0\text{ M}$
- $[\text{AB}]_{\text{new}} = 2 \times 0.4 = 0.8\text{ M}$

**Step 3: Calculate $Q_C$ and compare with $K_C$.**

$$
Q_C = \frac{(0.8)^3}{(0.4)(1.0)} = \frac{0.512}{0.4} = 1.28\text{ M}
$$

Since $Q_C = 1.28 > K_C = 0.64$, the equilibrium shifts in the **backward direction** (toward the side with fewer gaseous moles, $2 < 3$).

---

### Example 2: Calculating $\Delta H$ from Equilibrium Constants at Two Temperatures

The equilibrium constant for the reaction $\text{H}_2(\text{g}) + \text{S}(\text{s}) \rightleftharpoons \text{H}_2\text{S}(\text{g})$ is $18.5$ at $925\text{ K}$ and $9.25$ at $1000\text{ K}$. Calculate the enthalpy of the reaction ($\Delta H$). (Given: $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $\log_{10}(0.5) = -0.301$).

**Idea / Strategy:** Use the Van't Hoff relation in $\log_{10}$ form relating $K_1, K_2$ at $T_1, T_2$ to $\Delta H$.

**Step 1: List the given data.**
- $T_1 = 925\text{ K}$, $K_1 = 18.5$
- $T_2 = 1000\text{ K}$, $K_2 = 9.25$
- $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$

**Step 2: Apply the Van't Hoff equation.**

$$
\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)
$$

Substitute the values:

$$
\log_{10}\left(\frac{9.25}{18.5}\right) = \frac{\Delta H}{2.303 \times 8.314}\left(\frac{1000 - 925}{925 \times 1000}\right)
$$

**Step 3: Solve for $\Delta H$.**

$$
-0.301 = \frac{\Delta H \times 75}{2.303 \times 8.314 \times 925 \times 1000}
$$

$$
\Delta H = \frac{-0.301 \times 2.303 \times 8.314 \times 925000}{75} \approx -71080.57\text{ J mol}^{-1}
$$

The negative sign confirms that the reaction is exothermic.

---

### Example 3: Determining Reaction Thermicity Using Combined Equilibria

From the following data:
1. $\text{H}_2(\text{g}) + \text{CO}_2(\text{g}) \rightleftharpoons \text{H}_2\text{O}(\text{g}) + \text{CO}(\text{g})$, $K_{2000\text{ K}} = 4.4$
2. $2\text{H}_2\text{O}(\text{g}) \rightleftharpoons 2\text{H}_2(\text{g}) + \text{O}_2(\text{g})$, $K_{2000\text{ K}} = 5.31 \times 10^{-10}$
3. $2\text{CO}(\text{g}) + \text{O}_2(\text{g}) \rightleftharpoons 2\text{CO}_2(\text{g})$, $K_{1000\text{ K}} = 2.24 \times 10^{22}$

Determine whether reaction (3) is exothermic or endothermic.

**Idea / Strategy:** Combine reactions (1) and (2) algebraically to obtain reaction (3) at $2000\text{ K}$, calculate $K_{2000\text{ K}}$ for reaction (3), and compare it with $K_{1000\text{ K}}$.

**Step 1: Construct reaction (3) from reactions (1) and (2).**

Multiply reaction (1) by $2$ and add reaction (2):

$$
2\text{H}_2(\text{g}) + 2\text{CO}_2(\text{g}) + 2\text{H}_2\text{O}(\text{g}) \rightleftharpoons 2\text{H}_2\text{O}(\text{g}) + 2\text{CO}(\text{g}) + 2\text{H}_2(\text{g}) + \text{O}_2(\text{g})
$$

Cancelling common species gives $2\text{CO}_2(\text{g}) \rightleftharpoons 2\text{CO}(\text{g}) + \text{O}_2(\text{g})$ with equilibrium constant $K_1^2 K_2$. Reversing this gives reaction (3), so:

$$
K_{2000\text{ K}}(3) = \frac{1}{K_1^2 K_2}
$$

**Step 2: Calculate $K_{2000\text{ K}}(3)$.**

$$
K_{2000\text{ K}}(3) = \frac{1}{(4.4)^2 \times 5.31 \times 10^{-10}} = 9.7 \times 10^7
$$

**Step 3: Compare $K$ at $1000\text{ K}$ and $2000\text{ K}$.**

As temperature increases from $1000\text{ K}$ to $2000\text{ K}$, the equilibrium constant decreases from $2.24 \times 10^{22}$ to $9.7 \times 10^7$ ($T \uparrow \implies K \downarrow$). Therefore, reaction (3) is **exothermic**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Van't Hoff Equation** | $K_{eq} = A e^{-\Delta H / RT}$ | $K_{eq}$: equilibrium constant (dimensionless or concentration/pressure units); $A = A_f / A_b$; $\Delta H$: enthalpy change ($\text{J mol}^{-1}$); $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$; $T$: temperature ($\text{K}$) |
| **Enthalpy & Activation Energy** | $\Delta H = E_{af} - E_{ab} = E_P - E_R$ | $E_{af}, E_{ab}$: forward and backward activation energies ($\text{J mol}^{-1}$ or $\text{kJ mol}^{-1}$) |
| **Van't Hoff Relation ($\ln$)** | $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | $K_1, K_2$: equilibrium constants at absolute temperatures $T_1, T_2$ ($\text{K}$) |
| **Van't Hoff Relation ($\log_{10}$)** | $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$ | Convenient base-10 form for numerical calculations |
| **Dissociation of $2\text{HI} \rightleftharpoons \text{H}_2 + \text{I}_2$** | $\alpha = \frac{2\sqrt{K_C}}{1 + 2\sqrt{K_C}}$ | $\alpha$: degree of dissociation (depends only on temperature since $\Delta n_g = 0$) |

---

## Common Mistakes and JEE Traps

1. **Adding solid reactants or products shifts the equilibrium.**
   - **Wrong:** Adding more $\text{CaCO}_3(\text{s})$ to $\text{CaCO}_3(\text{s}) \rightleftharpoons \text{CaO}(\text{s}) + \text{CO}_2(\text{g})$ shifts the reaction forward to produce more $\text{CO}_2$.
   - **Right:** Pure solids have constant active mass and do not appear in $K_P = P_{\text{CO}_2}$. Adding $\text{CaCO}_3(\text{s})$ or $\text{CaO}(\text{s})$ has **no effect** on the equilibrium; only changing volume or temperature shifts it.

2. **Adding an inert gas always shifts the equilibrium.**
   - **Wrong:** Adding argon to $\text{N}_2(\text{g}) + 3\text{H}_2(\text{g}) \rightleftharpoons 2\text{NH}_3(\text{g})$ at constant volume increases total pressure, so it shifts the reaction forward.
   - **Right:** At **constant volume**, adding an inert gas does not change the partial pressures or molar concentrations of any reacting gas, so there is **no shift** (even when $\Delta n_g \neq 0$). A shift toward more gas moles occurs only when the inert gas is added at **constant pressure**.

3. **Pressure or concentration changes alter $K_{eq}$.**
   - **Wrong:** Doubling $[\text{PCl}_5]$ increases $K_C$, or increasing pressure in Haber's process increases $K_P$.
   - **Right:** $K_C$ and $K_P$ depend **only on temperature**. Concentration and pressure disturbances change $Q$ temporarily; the system shifts until $Q$ returns to the unchanged $K$.

4. **Confusing the melting point behavior of ice with normal solids.**
   - **Wrong:** Increasing pressure raises the melting point of ice just like any other solid.
   - **Right:** Because $V_{\text{ice}} > V_{\text{water}}$, increasing pressure favours the denser liquid phase and **lowers** the melting point of ice (whereas for normal solids with $V_{\text{liquid}} > V_{\text{solid}}$, increasing pressure raises the melting point).

---

## Quick Check (Try It Yourself)

**Question 1:** For the equilibrium $\text{N}_2(\text{g}) + 3\text{H}_2(\text{g}) \rightleftharpoons 2\text{NH}_3(\text{g}) + 22.4\text{ kcal}$, how does adding helium gas at (a) constant volume and (b) constant pressure affect the yield of $\text{NH}_3$?

<details>
<summary>Show Answer & Explanation</summary>

(a) **At constant volume:** There is **no effect** on the yield of $\text{NH}_3$ because the molar concentrations and partial pressures of $\text{N}_2$, $\text{H}_2$, and $\text{NH}_3$ remain unchanged ($Q_C = K_C$).

(b) **At constant pressure:** Adding helium increases the total volume of the container, which shifts the equilibrium toward the side with the **greater number of gaseous moles**. Since $\Delta n_g = 2 - 4 = -2 < 0$, the reaction shifts **backward**, decreasing the yield of $\text{NH}_3$.

</details>

**Question 2:** In the decomposition $\text{CaCO}_3(\text{s}) \rightleftharpoons \text{CaO}(\text{s}) + \text{CO}_2(\text{g})$, what happens to the equilibrium amount of $\text{CO}_2(\text{g})$ if (a) more $\text{CaCO}_3(\text{s})$ is added at constant volume and temperature, and (b) the container volume is doubled at constant temperature?

<details>
<summary>Show Answer & Explanation</summary>

(a) **Adding $\text{CaCO}_3(\text{s})$:** **No effect**, because $K_P = P_{\text{CO}_2}$ does not depend on the amounts of pure solids present.

(b) **Doubling the volume:** Doubling the volume momentarily halves $P_{\text{CO}_2}$ so that $Q_P < K_P$. To keep $P_{\text{CO}_2}$ constant at $K_P$, the equilibrium shifts **forward**, producing more $\text{CO}_2(\text{g})$.

</details>

**Question 3:** A reversible reaction has $K_1 = 2.0$ at $300\text{ K}$ and $K_2 = 8.0$ at $400\text{ K}$. Is the forward reaction endothermic or exothermic, and which activation energy is larger ($E_{af}$ or $E_{ab}$)?

<details>
<summary>Show Answer & Explanation</summary>

Since $T_2 > T_1$ ($400\text{ K} > 300\text{ K}$) and $K_2 > K_1$ ($8.0 > 2.0$), $\ln\left(\frac{K_2}{K_1}\right) > 0$ while $\left(\frac{1}{T_1} - \frac{1}{T_2}\right) > 0$. By the Van't Hoff relation:

$$\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

this requires $\Delta H^\circ > 0$, so the forward reaction is **endothermic**. Furthermore, since $\Delta H = E_{af} - E_{ab} > 0$, the forward activation energy is larger ($E_{af} > E_{ab}$).

</details>

