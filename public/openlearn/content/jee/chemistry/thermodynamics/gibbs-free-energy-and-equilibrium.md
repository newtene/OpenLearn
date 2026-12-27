## Introduction

Why does an ice cube melt on a warm kitchen counter, yet water never spontaneously freezes back into ice at room temperature? Why do some chemical reactions rush to completion while others stop halfway and settle into a steady mixture of reactants and products? Answering these questions requires more than knowing whether a process releases or absorbs heat it requires understanding **Gibbs free energy ($G$)**, the master thermodynamic quantity that predicts spontaneity and chemical equilibrium under the everyday conditions of constant temperature and pressure.

Think of Gibbs free energy like a ball rolling down a hillside toward a valley. At constant temperature and pressure, every spontaneous physical or chemical change moves "downhill" in Gibbs free energy, losing the capacity to drive further change, until it reaches the lowest point in the valley **equilibrium**.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Enthalpy ($H$) and enthalpy change ($\Delta H$) for chemical reactions and phase changes.
- Entropy ($S$) and the Second Law of Thermodynamics ($\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}} > 0$ for spontaneous processes).
- Ideal gas law ($PV = nRT$) and natural logarithms ($\ln x$).

---

## The State of Equilibrium and Entropy of the Universe

A system at **equilibrium** is a stable system whose state variables (such as temperature, pressure, and composition) remain constant over time. If a system is not yet at equilibrium, it moves **spontaneously** toward the equilibrium state because that state is thermodynamically stable.

During this spontaneous journey toward equilibrium, the **entropy of the universe ($S_{\text{universe}}$) increases**. However, as the system gets closer to equilibrium, the driving force to move further becomes smaller, and so does the rate of increase in $S_{\text{universe}}$. Once the system reaches equilibrium, its capacity to increase the disorder of the universe is completely exhausted $S_{\text{universe}}$ cannot increase any further.

If you plot $S_{\text{universe}}$ against the path toward equilibrium, the curve rises monotonically and flattens out at a **maximum** right at the equilibrium state:
- **Before equilibrium:** $S_{\text{universe}}$ increases spontaneously ($\Delta S_{\text{universe}} > 0$).
- **At equilibrium:** $S_{\text{universe}}$ reaches its maximum value ($\Delta S_{\text{universe}} = 0$ for an infinitesimal reversible shift).

---

## The Gibbs Function ($G$)

While $\Delta S_{\text{universe}}$ is a universal criterion for spontaneity, using it directly is inconvenient because it requires tracking both the **system** and the **surroundings**. Chemists and engineers want a criterion that depends *only* on the properties of the system itself. This is why Josiah Willard Gibbs introduced the **Gibbs function** (or **Gibbs free energy**), denoted $G$.

### Definition and Fundamental Properties

The Gibbs function is defined as:

$$
G = H - TS
$$

Because $G$ is built entirely from state variables ($H$, $T$, and $S$), it has three key properties:
1. **Compound state function:** $\Delta G$ depends only on the initial and final states, not on the path taken.
2. **Extensive property:** $G$ scales with the amount of substance (doubling the moles doubles $G$).
3. **Dimensions of energy:** Measured in $\text{J}$ or $\text{kJ}$ (or $\text{J mol}^{-1}$ / $\text{kJ mol}^{-1}$ for molar Gibbs energy $G_m$).

For any general change between two states, the change in Gibbs function is:

$$
\Delta G = \Delta H - \Delta(TS)
$$

When the process occurs at **constant temperature (isothermal)**, $T$ factors out cleanly:

$$
\Delta G = \Delta H - T\Delta S
$$

---

## Thermodynamic Stability of Phases

Why are solids the most stable phase at very low temperatures, while gases dominate at very high temperatures? Any stable state tries to **minimize its enthalpy ($H$)** while **maximizing its entropy ($S$)**.

At any given temperature $T$ and pressure $P$, the Gibbs functions of the three phases are:

$$
G_{\text{solid}} = H_{\text{solid}} - TS_{\text{solid}}
$$

$$
G_{\text{liquid}} = H_{\text{liquid}} - TS_{\text{liquid}}
$$

$$
G_{\text{gas}} = H_{\text{gas}} - TS_{\text{gas}}
$$

Across the three phases, enthalpy and entropy follow the strict order:

$$
H_{\text{solid}} < H_{\text{liquid}} < H_{\text{gas}} \qquad \text{and} \qquad S_{\text{solid}} < S_{\text{liquid}} < S_{\text{gas}}
$$

### Low-Temperature Limit

At very low temperatures, the $TS$ term is tiny compared to $H$, so enthalpy dominates:

$$
G_{\text{solid}} < G_{\text{liquid}} < G_{\text{gas}}
$$

Because the solid has the lowest Gibbs energy, **solids are the most stable phase at low temperatures** driven by their low enthalpy.

### High-Temperature Limit

At very high temperatures, the $TS$ term becomes large and dominates. Because $S_{\text{gas}}$ is much larger than $S_{\text{liquid}}$ and $S_{\text{solid}}$, subtracting $TS_{\text{gas}}$ lowers $G_{\text{gas}}$ the most:

$$
G_{\text{solid}} > G_{\text{liquid}} > G_{\text{gas}}
$$

Thus, **gases are the most stable phase at high temperatures** driven by their high entropy.

### Variation of $G$ with Pressure and Temperature for Pure Substances

For a pure substance undergoing only reversible $PV$-work ($dU = dq - PdV$ and $dq = TdS$), differentiating $G = U + PV - TS$ gives:

$$
dG = dU + PdV + VdP - TdS - SdT = VdP - SdT
$$

From this fundamental differential relation, we obtain two important slopes:

1. **Effect of pressure at constant temperature:**

$$
\left(\frac{dG}{dP}\right)_T = V
$$

Increasing the pressure increases $G$ in proportion to the molar volume $V$. Since $V_{\text{gas}} > V_{\text{liquid}} > V_{\text{solid}}$, the Gibbs energy of a gas rises much more steeply with pressure than that of a liquid or solid, which is why the **gas phase becomes unstable at high pressure**.

2. **Effect of temperature at constant pressure:**

$$
\left(\frac{dG}{dT}\right)_P = -S
$$

Since the entropy of any pure substance is positive ($S > 0$), the slope of $G$ versus $T$ is always negative. Because $S_{\text{gas}} > S_{\text{liquid}} > S_{\text{solid}}$, the gas curve has the steepest downward slope, confirming that **$G_{\text{gas}}$ drops fastest as $T$ increases**, making the gas phase stable at high temperatures.

---

## Spontaneity Criteria at Constant Temperature and Pressure

At constant temperature and pressure, the decrease in the system's Gibbs energy is directly proportional to the total entropy change of the universe ($\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}}$):

![Comparison of Gibbs free energy changes for exergonic (spontaneous, delta G less than 0) and endergonic (non-spontaneous, delta G greater than 0) reactions](assets/gibbs-free-energy-changes.webp)
*Figure: Gibbs free energy profiles comparing an exergonic process (ΔG < 0) and an endergonic process (ΔG > 0).*

$$
-\Delta G = T(\Delta S_{\text{total}})
$$

Since absolute temperature $T > 0$ (in Kelvin), the sign of $\Delta G$ mirrors the sign of $\Delta S_{\text{total}}$ in reverse:

| Condition on $\Delta G$ (at constant $T, P$) | Equivalent $\Delta S_{\text{total}}$ | Nature of Process |
|---|---|---|
| $\Delta G < 0$ | $\Delta S_{\text{total}} > 0$ | **Spontaneous** (exergonic; proceeds forward) |
| $\Delta G > 0$ | $\Delta S_{\text{total}} < 0$ | **Non-spontaneous** (endergonic; reverse is spontaneous) |
| $\Delta G = 0$ | $\Delta S_{\text{total}} = 0$ | **Reversible / Equilibrium** (no net change) |

```mermaid
flowchart TD
    A["Process at constant T and P"] --> B{"Check sign of ΔG = ΔH - TΔS"}
    B -->|"ΔG < 0"| C["Spontaneous in forward direction"]
    B -->|"ΔG = 0"| D["System is at equilibrium (reversible)"]
    B -->|"ΔG > 0"| E["Non-spontaneous (reverse is spontaneous)"]
```

### Temperature Dependence of Spontaneity for Chemical Reactions

For a chemical reaction $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$ at constant $T$ and $P$, the reaction Gibbs energy is:

$$
\Delta_r G = \Delta_r H - T\Delta_r S
$$

Because $\Delta_r H$ and $\Delta_r S$ can each be positive or negative, four distinct behaviors arise:

| Sign of $\Delta_r H$ | Sign of $\Delta_r S$ | Sign of $\Delta_r G = \Delta_r H - T\Delta_r S$ | Spontaneity Behavior | PDF Example |
|---|---|---|---|---|
| $-$ | $+$ | Always $-$ | Spontaneous at **all** temperatures | $\text{H}_2(g) + \text{Cl}_2(g) \to 2\text{HCl}(g)$ |
| $+$ | $-$ | Always $+$ | Non-spontaneous at **all** temperatures | $3\text{O}_2(g) \to 2\text{O}_3(g)$ |
| $-$ | $-$ | $-$ at low $T$; $+$ at high $T$ | Spontaneous at **low** temperatures | $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{H}_2\text{O}(l)$ |
| $+$ | $+$ | $+$ at low $T$; $-$ at high $T$ | Spontaneous at **high** temperatures | $\text{NH}_4\text{Cl}(s) \to \text{NH}_3(g) + \text{HCl}(g)$ |

---

## Calculating $\Delta G$ for Physical Processes

### Ideal Gas Isothermal Expansion or Compression

For an ideal gas undergoing an isothermal process ($\Delta T = 0$):
- The enthalpy change depends only on temperature, so $\Delta H = nC_{P,m}\Delta T = 0$.
- The entropy change is $\Delta S = nR \ln\left(\frac{V_2}{V_1}\right)$.

Substituting into $\Delta G = \Delta H - T\Delta S$ gives:

$$
\Delta G = -nRT \ln\left(\frac{V_2}{V_1}\right) = nRT \ln\left(\frac{P_2}{P_1}\right)
$$

Notice what this tells us physically:
- During **isothermal expansion** ($V_2 > V_1$, $P_2 < P_1$), $\Delta G < 0$, so the Gibbs energy decreases (spontaneous).
- During **isothermal compression** ($V_2 < V_1$, $P_2 > P_1$), $\Delta G > 0$, so the Gibbs energy increases (non-spontaneous without external work).

### Isothermal and Isobaric Phase Transitions at the Transition Temperature

At the normal transition temperature (such as the melting point $T_f$ or boiling point $T_b$ at $1\text{ atm}$), the two phases have **equal molar Gibbs energies**. Because there is no driving force favoring one phase over the other, the phase transition is **reversible**, and:

$$
\Delta G = 0
$$

Applying $\Delta G = \Delta H - T\Delta S = 0$ yields two useful relations:
- At the boiling point $T_b$: $\Delta H_{\text{vap}} = T_b \Delta S_{\text{vap}} \implies T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}}$
- At the melting point $T_f$: $\Delta H_{\text{fusion}} = T_f \Delta S_{\text{fusion}} \implies T_f = \frac{\Delta H_{\text{fusion}}}{\Delta S_{\text{fusion}}}$

### Example 1: Boiling Point from Enthalpy and Entropy of Vaporization

The enthalpy of vaporization of a liquid is $30\text{ kJ mol}^{-1}$ and its entropy of vaporization is $75\text{ J mol}^{-1}\text{ K}^{-1}$. Calculate the boiling point of the liquid at $1\text{ atm}$.

**Idea / Strategy:** At the boiling point under $1\text{ atm}$, liquid and vapor are in equilibrium, so $\Delta G_{\text{vap}} = 0$ and $T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}}$. Convert $\Delta H_{\text{vap}}$ to Joules so units match $\Delta S_{\text{vap}}$.

1. Convert $\Delta H_{\text{vap}}$ to $\text{J mol}^{-1}$:

$$
\Delta H_{\text{vap}} = 30 \times 10^3\text{ J mol}^{-1} = 30{,}000\text{ J mol}^{-1}
$$

2. Apply the equilibrium condition $\Delta G_{\text{vap}} = 0$:

$$
T_b = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}} = \frac{30{,}000\text{ J mol}^{-1}}{75\text{ J mol}^{-1}\text{ K}^{-1}} = 400\text{ K}
$$

### Example 2: Minimum Temperature for Spontaneity

At what minimum temperature would a reaction become spontaneous if $\Delta H = +119\text{ kJ}$ and $\Delta S = +263\text{ J K}^{-1}$?

**Idea / Strategy:** Since both $\Delta H$ and $\Delta S$ are positive, the reaction is non-spontaneous at low $T$ and becomes spontaneous above the crossover temperature where $\Delta G = 0$.

1. Set $\Delta G = \Delta H - T\Delta S = 0$ to find the threshold temperature:

$$
T = \frac{\Delta H}{\Delta S} = \frac{119 \times 10^3\text{ J}}{263\text{ J K}^{-1}} \approx 452.47\text{ K}
$$

2. Above $452.47\text{ K}$, $T\Delta S > \Delta H$, making $\Delta G < 0$ (spontaneous). Thus, the minimum temperature is approximately $452\text{ K}$.

### Example 3: Two-Step Phase Change and Isothermal Expansion of Water

Calculate $\Delta G_m$ (for $1\text{ mol}$ of $\text{H}_2\text{O}$) for the following two processes:
1. $\text{H}_2\text{O}(l, 100\,^\circ\text{C}, 1\text{ atm}) \to \text{H}_2\text{O}(g, 100\,^\circ\text{C}, 1\text{ atm})$
2. $\text{H}_2\text{O}(l, 100\,^\circ\text{C}, 1\text{ atm}) \to \text{H}_2\text{O}(g, 100\,^\circ\text{C}, 0.5\text{ atm})$

**Idea / Strategy:** Because $G$ is a state function, we can break Process 2 into two steps: first vaporizing liquid water at its normal boiling point ($100\,^\circ\text{C}, 1\text{ atm}$), and then isothermally expanding the ideal water vapor from $1\text{ atm}$ to $0.5\text{ atm}$.

**Part 1:**
At $100\,^\circ\text{C}$ ($373\text{ K}$) and $1\text{ atm}$, liquid water and steam are at the normal boiling equilibrium:

$$
\Delta G_1 = 0
$$

**Part 2:**
Write the overall change as a two-step path:

$$
\text{H}_2\text{O}(l, 100\,^\circ\text{C}, 1\text{ atm}) \xrightarrow{\text{Step 1}} \text{H}_2\text{O}(g, 100\,^\circ\text{C}, 1\text{ atm}) \xrightarrow{\text{Step 2}} \text{H}_2\text{O}(g, 100\,^\circ\text{C}, 0.5\text{ atm})
$$

- For Step 1 (reversible vaporization at $100\,^\circ\text{C}, 1\text{ atm}$):

$$
\Delta G_1 = 0
$$

- For Step 2 (isothermal expansion of $1\text{ mol}$ ideal gas at $T = 373\text{ K}$ from $P_1 = 1\text{ atm}$ to $P_2 = 0.5\text{ atm}$):

$$
\Delta G_2 = nRT \ln\left(\frac{P_2}{P_1}\right) = 1 \times 8.314 \times 373 \times \ln\left(\frac{0.5}{1}\right) = -2149.5\text{ J}
$$

- Add the two steps together:

$$
\Delta G = \Delta G_1 + \Delta G_2 = 0 + (-2149.5\text{ J}) = -2149.5\text{ J}
$$

---

## Gibbs Energy as a Measure of Non-$PV$ Work

Why is $G$ called Gibbs **free energy**? Because "free" means energy available to do useful work beyond simple pressure-volume expansion (such as electrical work in a battery or mechanical work in a muscle).

Let us derive this relationship step by step for a pure substance.

### Step 1: Differentiate the Definition of $G$

Starting from $G = H - TS$:

$$
dG = dH - TdS - SdT
$$

### Step 2: Substitute $dH$ and the First Law with Non-$PV$ Work

Since $H = U + PV$, we have:

$$
dH = dU + PdV + VdP
$$

When the system does both $PV$-work ($PdV$) and **non-$PV$ work** ($w_{\text{non-}PV}$ done *by* the system), the First Law of Thermodynamics gives:

$$
dU = dq - PdV - w_{\text{non-}PV}
$$

Substituting $dU$ into $dH$, and then $dH$ into $dG$:

$$
dG = dq - PdV - w_{\text{non-}PV} + PdV + VdP - TdS - SdT
$$

The $-PdV$ and $+PdV$ terms cancel:

$$
dG = dq - w_{\text{non-}PV} + VdP - TdS - SdT
$$

### Step 3: Apply Reversible, Constant-$T$, Constant-$P$ Conditions

For a **reversible** process at **constant temperature ($dT = 0$)** and **constant pressure ($dP = 0$)**:
- $dq = dq_{\text{rev}} = TdS$
- $VdP = 0$ and $SdT = 0$

Substituting these in cancels $TdS$:

$$
(dG)_{T,P} = TdS - w_{\text{non-}PV} - TdS = -w_{\text{non-}PV}
$$

Rearranging the sign gives:

$$
-(dG)_{T,P} = w_{\text{non-}PV}
$$

**Physical Meaning:** The decrease in Gibbs free energy at constant temperature and pressure equals the **maximum non-$PV$ work** obtainable from the system.

---

## Reaction Gibbs Energy and Chemical Equilibrium

A closed chemical system at constant temperature and pressure is at **chemical equilibrium** when:
1. It has reached the **minimum possible value of $G$** under the given conditions.
2. It is attained spontaneously in a closed system.
3. The rate of change of Gibbs function with reaction progress becomes zero: $\Delta_r G = 0$.
4. The total Gibbs energy of the products equals the total Gibbs energy of the reactants.

### Deriving $\Delta_r G = \Delta_r G^\circ + RT \ln Q$

Consider a gas-phase reaction:

$$
a\text{A}(g) + b\text{B}(g) \longrightarrow c\text{C}(g) + d\text{D}(g)
$$

For each ideal gas $i$ at partial pressure $P_i$, its molar Gibbs energy relative to the standard pressure $P_0$ is:

$$
G_i = G_i^\circ + RT \ln\left(\frac{P_i}{P_0}\right)
$$

The reaction Gibbs energy is:

$$
\Delta_r G = cG_C + dG_D - aG_A - bG_B
$$

Substituting the expression for each $G_i$ and grouping the standard terms together gives:

$$
\Delta_r G = (cG_C^\circ + dG_D^\circ - aG_A^\circ - bG_B^\circ) + RT \ln\left[\frac{\left(\frac{P_C}{P_0}\right)^c \left(\frac{P_D}{P_0}\right)^d}{\left(\frac{P_A}{P_0}\right)^a \left(\frac{P_B}{P_0}\right)^b}\right]
$$

We recognize the first group as the **standard reaction Gibbs energy** $\Delta_r G^\circ$, and the argument of the logarithm as the **reaction quotient** $Q$:

$$
\Delta_r G = \Delta_r G^\circ + RT \ln Q
$$

where:

$$
Q = \left(\frac{P_C^c P_D^d}{P_A^a P_B^b}\right)\left(\frac{1}{P_0}\right)^{(c+d-a-b)}
$$

### The Equilibrium Condition: $\Delta_r G^\circ = -RT \ln K_P$

At equilibrium, $\Delta_r G = 0$ and the instantaneous partial pressures become the equilibrium partial pressures, so $Q$ becomes the equilibrium constant $K_P$:

$$
K_P = \left(\frac{P_C^c P_D^d}{P_A^a P_B^b}\right)_{\text{eq}} \left(\frac{1}{P_0}\right)^{\Delta n_g}
$$

where $\Delta n_g = (c + d) - (a + b)$. Setting $\Delta_r G = 0$ gives:

$$
0 = \Delta_r G^\circ + RT \ln K_P \implies \Delta_r G^\circ = -RT \ln K_P
$$

More generally, for any equilibrium constant $K_{\text{eq}}$:

$$
\Delta G^\circ = -RT \ln K_{\text{eq}}
$$

**Key distinction:** $Q$ uses partial pressures at **any moment** in the reaction, whereas $K_P$ uses partial pressures specifically **at equilibrium**.

---

## Temperature Dependence of the Equilibrium Constant (van 't Hoff Equation)

How does the equilibrium constant $K_{\text{eq}}$ change when we change the temperature? We can find out directly by combining $\Delta G^\circ = -RT \ln K_{\text{eq}}$ with $\Delta_r G^\circ = \Delta_r H^\circ - T\Delta_r S^\circ$:

![van 't Hoff plot of ln K_eq versus 1/T showing linear relationship with slope -Delta H / R and intercept Delta S / R](content/jee/chemistry/chemical-equilibrium/assets/vant-hoff-plot.webp)
*Figure: van 't Hoff plot of ln K_eq versus 1/T illustrating how the slope (-ΔH°/R) and intercept (ΔS°/R) determine temperature dependence.*

$$
\Delta_r H^\circ - T\Delta_r S^\circ = -RT \ln K_{\text{eq}}
$$

Dividing both sides by $-RT$ yields the linear form of the **van 't Hoff equation**:

$$
\ln K_{\text{eq}} = -\frac{\Delta_r H^\circ}{RT} + \frac{\Delta_r S^\circ}{R}
$$

Plotting $\ln K_{\text{eq}}$ on the vertical axis against $\frac{1}{T}$ on the horizontal axis gives a straight line with slope $-\frac{\Delta_r H^\circ}{R}$ and intercept $\frac{\Delta_r S^\circ}{R}$:
- **Exothermic reaction ($\Delta_r H^\circ < 0$):** Slope is positive; $\ln K_{\text{eq}}$ decreases as $T$ increases (so $K_{\text{eq}}$ decreases at higher $T$).
- **Endothermic reaction ($\Delta_r H^\circ > 0$):** Slope is negative; $\ln K_{\text{eq}}$ increases as $T$ increases (so $K_{\text{eq}}$ increases at higher $T$).
- **Athermic reaction ($\Delta_r H^\circ = 0$):** Slope is zero; $K_{\text{eq}}$ is independent of temperature.

### Two-Temperature van 't Hoff Equation

If $K_1$ and $K_2$ are the equilibrium constants at temperatures $T_1$ and $T_2$ (in Kelvin), respectively, and assuming $\Delta_r H^\circ$ and $\Delta_r S^\circ$ are constant over the temperature range:

$$
\ln K_1 = \frac{\Delta_r S^\circ}{R} - \frac{\Delta_r H^\circ}{RT_1}
$$

$$
\ln K_2 = \frac{\Delta_r S^\circ}{R} - \frac{\Delta_r H^\circ}{RT_2}
$$

Subtracting the first equation from the second eliminates $\frac{\Delta_r S^\circ}{R}$:

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

### Example 4: Using the van 't Hoff Equation

For an endothermic reaction with $\Delta_r H^\circ = +50.0\text{ kJ mol}^{-1}$, the equilibrium constant at $T_1 = 300\text{ K}$ is $K_1 = 1.0 \times 10^{-2}$. Estimate $K_2$ at $T_2 = 400\text{ K}$ (use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

**Idea / Strategy:** Use the two-temperature van 't Hoff equation with $\Delta_r H^\circ$ converted to Joules per mole. Because the reaction is endothermic ($\Delta_r H^\circ > 0$) and temperature increases, we expect $K_2 > K_1$.

1. Convert $\Delta_r H^\circ$ to $\text{J mol}^{-1}$:

$$
\Delta_r H^\circ = 50{,}000\text{ J mol}^{-1}
$$

2. Substitute into the two-temperature van 't Hoff equation:

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{50{,}000}{8.314}\left(\frac{1}{300} - \frac{1}{400}\right)
$$

3. Evaluate the temperature factor and product:

$$
\frac{1}{300} - \frac{1}{400} = \frac{400 - 300}{120{,}000} = \frac{1}{1200}\text{ K}^{-1}
$$

$$
\ln\left(\frac{K_2}{K_1}\right) = \frac{50{,}000}{8.314 \times 1200} \approx 5.012
$$

4. Exponentiate to find $K_2$:

$$
\frac{K_2}{K_1} = e^{5.012} \approx 150.2 \implies K_2 \approx 150.2 \times (1.0 \times 10^{-2}) \approx 1.50
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Gibbs free energy | $G = H - TS$ | State function, extensive; units: $\text{J}$ or $\text{kJ}$ |
| Isothermal Gibbs change | $\Delta G = \Delta H - T\Delta S$ | Constant-$T$ change; $\Delta G < 0$ is spontaneous at constant $T, P$ |
| Relation to total entropy | $-\Delta G = T(\Delta S_{\text{total}})$ | Links system $\Delta G$ (constant $T, P$) to $\Delta S_{\text{universe}}$ |
| Pure substance differential | $dG = VdP - SdT$ | Reversible, $PV$-work only; gives $(\partial G/\partial P)_T = V$, $(\partial G/\partial T)_P = -S$ |
| Ideal gas isothermal $\Delta G$ | $\Delta G = -nRT \ln(V_2/V_1)$ | Also $\Delta G = nRT \ln(P_2/P_1)$ since $\Delta H = 0$ |
| Maximum non-$PV$ work | $-(dG)_{T,P} = w_{\text{non-}PV}$ | Decrease in $G$ equals max useful non-$PV$ work at constant $T, P$ |
| Reaction Gibbs energy | $\Delta_r G = \Delta_r G^\circ + RT \ln Q$ | Links current composition ($Q$) to driving force |
| Standard $\Delta G^\circ$ and $K_{\text{eq}}$ | $\Delta_r G^\circ = -RT \ln K_P$ | At equilibrium ($\Delta_r G = 0$, $Q = K_P$); units of $RT$: $\text{J mol}^{-1}$ |
| van 't Hoff (linear) | $\ln K_{\text{eq}} = -\frac{\Delta_r H^\circ}{RT} + \frac{\Delta_r S^\circ}{R}$ | $\ln K_{\text{eq}}$ vs $1/T$ has slope $-\Delta_r H^\circ / R$ |
| van 't Hoff (two-$T$) | $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | Relates equilibrium constants $K_1, K_2$ at $T_1, T_2$ (in $\text{K}$) |

---

## Common Mistakes and JEE Traps

| Trap / Wrong Approach | Correct Approach |
|---|---|
| **Confusing $\Delta_r G$ with $\Delta_r G^\circ$:** Assuming $\Delta_r G^\circ = 0$ at equilibrium. | At equilibrium, **$\Delta_r G = 0$** (the instantaneous reaction Gibbs energy is zero), whereas **$\Delta_r G^\circ = -RT \ln K_{\text{eq}}$** is generally non-zero unless $K_{\text{eq}} = 1$. |
| **Unit mismatch in $\Delta G = \Delta H - T\Delta S$ and van 't Hoff:** Plugging $\Delta H$ in $\text{kJ}$ and $\Delta S$ (or $R$) in $\text{J K}^{-1}$ without converting. | Always convert $\Delta H$ and $\Delta G$ to **$\text{J}$** (multiply $\text{kJ}$ by $10^3$) when using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ or $\Delta S$ in $\text{J K}^{-1}$. |
| **Using Celsius instead of Kelvin:** Substituting $T$ in $^\circ\text{C}$ into $\Delta G = \Delta H - T\Delta S$ or $\Delta G^\circ = -RT \ln K$. | Every thermodynamic temperature $T$ in these equations must be in **Kelvin** ($T(\text{K}) = t(^\circ\text{C}) + 273$ or $273.15$). |
| **Sign flip in van 't Hoff:** Writing $\frac{1}{T_2} - \frac{1}{T_1}$ instead of $\frac{1}{T_1} - \frac{1}{T_2}$ on the right-hand side of $\ln(K_2/K_1)$. | Keep the indices matched: $\ln\left(\frac{K_2}{K_1}\right) = \frac{\Delta_r H^\circ}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$, or remember that increasing $T$ increases $K$ for endothermic ($\Delta H^\circ > 0$) reactions. |

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following statements about the Gibbs function $G = H - TS$ is correct?
A) $G$ is an intensive path function with units of $\text{J K}^{-1}$.
B) $G$ is an extensive state function with dimensions of energy.
C) At equilibrium, $S_{\text{universe}}$ is minimum and $\Delta G > 0$.
D) Solids are stable at high temperatures because $H_{\text{solid}}$ is large.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **B**

Because $G = H - TS$ combines state functions ($H$, $T$, $S$), $G$ is a compound **state function**. Because $H$ and $S$ are extensive, $G$ is also **extensive**, and it has dimensions of **energy** ($\text{J}$ or $\text{kJ}$). At equilibrium, $S_{\text{universe}}$ is at a maximum and $\Delta G = 0$. Solids are stable at *low* temperatures because of their low enthalpy.

</details>

**Question 2:** Calculate $\Delta G$ when $2\text{ mol}$ of an ideal gas expands isothermally at $300\text{ K}$ from a volume of $5\text{ L}$ to $10\text{ L}$. (Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ and $\ln 2 \approx 0.693$.)

<details>
<summary>Show Answer & Explanation</summary>

For an isothermal process of an ideal gas, $\Delta H = 0$, so:

$$\Delta G = -nRT \ln\left(\frac{V_2}{V_1}\right)$$

Substituting $n = 2\text{ mol}$, $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $T = 300\text{ K}$, and $V_2/V_1 = 10/5 = 2$:

$$\Delta G = -2 \times 8.314 \times 300 \times \ln 2 \approx -4988.4 \times 0.693 \approx -3457\text{ J} \approx -3.46\text{ kJ}$$

Because $\Delta G < 0$, isothermal expansion is spontaneous.

</details>

**Question 3:** A reaction has $\Delta_r G^\circ = -5.74\text{ kJ mol}^{-1}$ at $300\text{ K}$. Is the equilibrium constant $K_{\text{eq}}$ greater than $1$, equal to $1$, or less than $1$? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta_r G^\circ = -RT \ln K_{\text{eq}}$:

$$\ln K_{\text{eq}} = -\frac{\Delta_r G^\circ}{RT}$$

Since $\Delta_r G^\circ = -5740\text{ J mol}^{-1} < 0$ and $RT > 0$, we get $\ln K_{\text{eq}} > 0$, which means **$K_{\text{eq}} > 1$** (products are favored at equilibrium under standard conditions).

</details>

