# Molar Heat Capacities and Gas Mixtures

## Introduction

When you heat a sealed metal cylinder of helium and an identical cylinder of nitrogen by the same temperature, they do not absorb the same amount of heat. Even if both cylinders contain the exact same number of gas molecules, nitrogen needs more thermal energy to warm up by $1\text{ K}$ than helium does. Why? Because a helium atom is like a single billiard ball that can only move from place to place, whereas a nitrogen molecule is like a tiny dumbbell that can both move through space and tumble end-over-end. Every extra way a molecule can store energy acts like an additional "energy pocket" that must be filled before the temperature rises.

Understanding how molecular structure dictates heat capacity and how to combine different gases into a single effective mixture is essential across thermodynamics, from analyzing internal combustion engines and atmospheric air to solving multi-gas JEE problems involving partial dissociation. Before starting this lesson, you should be familiar with the ideal gas law ($PV = nRT$), the First Law of Thermodynamics ($dQ = dU + dW$), and the concept of degrees of freedom ($f$) from the Law of Equipartition of Energy.

## Internal Energy of an Ideal Gas

Before we calculate how much heat is needed to raise a gas's temperature, we need to know how much energy is already stored inside it. For an ideal gas, there are no intermolecular forces, so its internal energy ($U$) is purely the sum of the kinetic energies of its molecules.

According to the **Law of Equipartition of Energy**, each active degree of freedom ($f$) of a molecule carries an average energy of $\frac{1}{2}KT$ at absolute temperature $T$, where $K = \frac{R}{N_A}$ is the Boltzmann constant ($1.38 \times 10^{-23}\text{ J/K}$). Therefore, for a single molecule with $f$ degrees of freedom, the total average internal energy is:

$$
U_{\text{1 molecule}} = f \left(\frac{1}{2}KT\right)
$$

To scale this up from one molecule to $n$ moles of gas, we multiply by the total number of molecules, $N = n N_A$. Using $N_A K = R$ (the universal gas constant), we obtain the total internal energy for $n$ moles:

$$
U = n N_A f \left(\frac{1}{2}KT\right) = n \left(\frac{fR}{2}\right) T
$$

Notice that for an ideal gas with a fixed number of moles and constant degrees of freedom, $U$ depends **only on temperature $T$**.

## Molar Heat Capacities and the Adiabatic Index

The **molar heat capacity** ($C$) of a gas is the heat required to raise the temperature of $1\text{ mol}$ of the gas by $1\text{ K}$ (or $1^\circ\text{C}$). Unlike solids and liquids, gases expand significantly when heated unless held in a rigid container, so the heat required depends on the path taken. Two special paths are fundamental: constant volume ($C_V$) and constant pressure ($C_P$).

### Molar Heat Capacity at Constant Volume ($C_V$)

When a gas is heated in a rigid container (constant volume, $dV = 0$), it cannot push against its surroundings, so no mechanical work is done ($dW = P\,dV = 0$). By the First Law of Thermodynamics, all supplied heat goes directly into increasing the gas's internal energy:

$$
(dQ)_V = dU + 0 = dU
$$

Since $(dQ)_V = n C_V\,dT$, this gives the universal relation $dU = n C_V\,dT$, which holds for **any** thermodynamic process (isobaric, isothermal, adiabatic, or otherwise). Solving for $C_V$ and substituting $U = n\left(\frac{fR}{2}\right)T$:

$$
C_V = \frac{dU}{n\,dT} = \frac{d}{n\,dT}\left(n\frac{fR}{2}T\right) = \frac{fR}{2}
$$

### Molar Heat Capacity at Constant Pressure ($C_P$)

When the same gas is heated at constant pressure (for instance, under a freely moving frictionless piston), the gas expands as it warms up. Now the supplied heat must do two jobs: raise the internal energy ($dU$) **and** supply the mechanical work ($dW = P\,dV$) required to push back the piston.

![Diagram comparing two gas containers heated to the same final temperature at constant pressure and constant volume](content/jee/physics/thermodynamics/assets/heating-cp-cv.webp)
*Figure: Comparison of heating a gas at constant pressure with heat Qp (where the piston expands and does mechanical work) versus at constant volume with heat Qv (where no expansion work is done).*

Using the First Law at constant pressure:

$$
(dQ)_P = dU + dW
$$

$$
n C_P\,dT = n C_V\,dT + P\,dV
$$

From the ideal gas law at constant pressure, $P\,dV = n R\,dT$. Substituting this in and dividing both sides by $n\,dT$ gives **Mayer's relation**:

$$
C_P = C_V + R
$$

Substituting $C_V = \frac{fR}{2}$, we express $C_P$ directly in terms of degrees of freedom:

$$
C_P = \frac{fR}{2} + R = \left(\frac{f}{2} + 1\right)R
$$

*(Note: When $C_P$ and $C_V$ are expressed in $\text{cal/mol/K}$, Mayer's relation becomes $C_P - C_V = \frac{R}{J}$, where $J = 4.18\text{ J/cal}$.)*

### Adiabatic Index ($\gamma$)

The **adiabatic index** $\gamma$ is defined as the ratio of $C_P$ to $C_V$. It measures how much extra heat a gas needs at constant pressure compared to constant volume, and it governs adiabatic processes ($PV^\gamma = \text{constant}$):

![Pressure-volume diagram showing an adiabatic process curve](content/jee/physics/thermodynamics/assets/adiabatic-pv-diagram.webp)
*Figure: Pressure-volume (p-V) diagram illustrating an adiabatic state change curve where pressure is plotted on the vertical axis and volume on the horizontal axis.*

$$
\gamma = \frac{C_P}{C_V} = \frac{\left(\frac{f}{2} + 1\right)R}{\frac{fR}{2}} = \frac{f + 2}{f} = 1 + \frac{2}{f}
$$

Rearranging $\gamma = \frac{C_P}{C_V}$ together with $C_P - C_V = R$ also gives two extremely useful formulas in terms of $\gamma$:

$$
C_V = \frac{R}{\gamma - 1}, \qquad C_P = \frac{\gamma R}{\gamma - 1}
$$

## Standard Values for Common Gases

At ordinary (room) temperatures, vibrational modes are not excited. Thus, the degrees of freedom $f$ depend only on molecular geometry:

![Graph of dimensionless molar heat capacity versus temperature for a diatomic ideal gas](assets/diatomic-specific-heat-vs-temperature.webp)
*Figure: Idealized plot of dimensionless molar heat capacity against temperature for a diatomic gas, showing plateaus as rotational degrees of freedom activate above Trot and vibrational degrees of freedom activate above Tvib.*

![Diagram of a diatomic molecule showing translational, rotational, and vibrational motions](assets/diatomic-degrees-of-freedom.webp)
*Figure: Schematic of a diatomic molecule illustrating its three translational motions, two rotational motions perpendicular to the bond axis, and vibrational motion along the bond.*

- **Monoatomic gases** (e.g., $\text{He}$, $\text{Ne}$, $\text{Ar}$, or gaseous atoms like $\text{O}$): $f = 3$ (3 translational).
- **Diatomic and linear polyatomic gases** (e.g., $\text{N}_2$, $\text{O}_2$, $\text{H}_2$, and $\text{CO}_2$): $f = 5$ at ordinary temperature (3 translational + 2 rotational; rotation along the bond axis is neglected). At high temperatures, 2 vibrational degrees of freedom activate, giving $f = 7$.
- **Non-linear polyatomic gases** (e.g., $\text{CH}_4$, $\text{H}_2\text{O}$ vapor): $f = 6$ at ordinary/low temperature (3 translational + 3 rotational), and $f = 8$ at high temperature.

| Gas Type (Ordinary Temp.) | Degrees of Freedom ($f$) | $C_V = \frac{fR}{2}$ | $C_P = \left(\frac{f}{2} + 1\right)R$ | $\gamma = 1 + \frac{2}{f}$ |
| :--- | :---: | :---: | :---: | :---: |
| Monoatomic (e.g., $\text{He}$, $\text{Ar}$) | $3$ | $\frac{3R}{2}$ | $\frac{5R}{2}$ | $\frac{5}{3} \approx 1.67$ |
| Diatomic / Linear (e.g., $\text{N}_2$, $\text{O}_2$, $\text{CO}_2$) | $5$ | $\frac{5R}{2}$ | $\frac{7R}{2}$ | $\frac{7}{5} = 1.40$ |
| Non-linear Polyatomic (e.g., $\text{CH}_4$) | $6$ | $3R$ | $4R$ | $\frac{4}{3} \approx 1.33$ |

## Molar Heat Capacities and $\gamma$ for a Mixture of Gases

Imagine mixing $n_1$ moles of gas 1, $n_2$ moles of gas 2, and $n_3$ moles of gas 3 inside a single container. If you heat the mixture by $dT$ at constant volume, the total internal energy change of the mixture must equal the sum of the internal energy changes of the individual gases (by conservation of energy):

$$
(n_1 + n_2 + n_3)(C_V)_{\text{mix}}\,dT = n_1 C_{V1}\,dT + n_2 C_{V2}\,dT + n_3 C_{V3}\,dT
$$

Dividing both sides by $(n_1 + n_2 + n_3)\,dT$ gives the **mole-weighted average** for $(C_V)_{\text{mix}}$:

$$
(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3}
$$

Similarly, if the mixture is heated by $dT$ at constant pressure, the total heat absorbed equals the sum of the heats absorbed by each component:

$$
(C_P)_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2} + n_3 C_{P3}}{n_1 + n_2 + n_3}
$$

Note that Mayer's relation still holds for the mixture as a whole:

$$
(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R
$$

Therefore, the adiabatic index of the mixture is:

$$
\gamma_{\text{mix}} = \frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}}
$$

### Direct Formula for $\gamma_{\text{mix}}$

Sometimes a problem gives only $\gamma_1, \gamma_2, \gamma_3$ and the mole counts $n_1, n_2, n_3$, without mentioning $C_V$ directly. Since $C_V = \frac{R}{\gamma - 1}$ for any ideal gas, we can substitute this into the constant-volume energy balance:

$$
\frac{n_1 R}{\gamma_1 - 1}\,dT + \frac{n_2 R}{\gamma_2 - 1}\,dT + \frac{n_3 R}{\gamma_3 - 1}\,dT = (n_1 + n_2 + n_3)\frac{R\,dT}{\gamma_{\text{mix}} - 1}
$$

Canceling $R\,dT$ from both sides yields a clean, symmetric equation for $\gamma_{\text{mix}}$:

$$
\frac{n_1 + n_2 + n_3}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1} + \frac{n_3}{\gamma_3 - 1}
$$

## Worked Examples

### Example 1: Internal Energy and Molar Heat Capacities of a Single Gas (Easy)

**Question:** Find the values of $C_V$, $C_P$, $\gamma$, and the total internal energy $U$ (in terms of $R$) for $2\text{ mol}$ of a diatomic ideal gas at $T = 300\text{ K}$ (ordinary temperature).

**Idea / Strategy:** Identify the degrees of freedom $f$ for a diatomic gas at ordinary temperature, then apply the formulas for $C_V$, $C_P$, $\gamma$, and $U = n\left(\frac{fR}{2}\right)T$.

**Solution:**

1. For a diatomic gas at ordinary temperature, $f = 5$ (3 translational + 2 rotational).
2. Calculate $C_V$, $C_P$, and $\gamma$:

$$
C_V = \frac{fR}{2} = \frac{5R}{2}
$$

$$
C_P = C_V + R = \frac{5R}{2} + R = \frac{7R}{2}
$$

$$
\gamma = \frac{C_P}{C_V} = \frac{7R/2}{5R/2} = \frac{7}{5} = 1.4
$$

3. Calculate the internal energy for $n = 2\text{ mol}$ at $T = 300\text{ K}$:

$$
U = n\left(\frac{fR}{2}\right)T = 2 \times \frac{5R}{2} \times 300 = 1500R
$$

### Example 2: Mixing Two Non-Reacting Ideal Gases (Medium)

**Question:** $1\text{ mol}$ of a monoatomic ideal gas ($\gamma_1 = \frac{5}{3}$) is mixed with $2\text{ mol}$ of a diatomic ideal gas ($\gamma_2 = \frac{7}{5}$) at ordinary temperature. Find $(C_V)_{\text{mix}}$, $(C_P)_{\text{mix}}$, and $\gamma_{\text{mix}}$.

**Idea / Strategy:** Compute the mole-weighted average $(C_V)_{\text{mix}}$, add $R$ to get $(C_P)_{\text{mix}}$, and take their ratio. We can also verify $\gamma_{\text{mix}}$ using the direct $\frac{1}{\gamma - 1}$ formula.

**Solution:**

1. Identify the individual molar heat capacities:
   - Monoatomic gas ($n_1 = 1\text{ mol}$): $C_{V1} = \frac{3R}{2}$
   - Diatomic gas ($n_2 = 2\text{ mol}$): $C_{V2} = \frac{5R}{2}$

2. Find $(C_V)_{\text{mix}}$:

$$
(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \frac{1 \times \frac{3R}{2} + 2 \times \frac{5R}{2}}{1 + 2} = \frac{\frac{3R}{2} + 5R}{3} = \frac{\frac{13R}{2}}{3} = \frac{13R}{6}
$$

3. Find $(C_P)_{\text{mix}}$ using Mayer's relation:

$$
(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R = \frac{13R}{6} + R = \frac{19R}{6}
$$

4. Find $\gamma_{\text{mix}}$:

$$
\gamma_{\text{mix}} = \frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}} = \frac{19R/6}{13R/6} = \frac{19}{13} \approx 1.46
$$

*(Verification using the $\gamma$ formula:)*

$$
\frac{1 + 2}{\gamma_{\text{mix}} - 1} = \frac{1}{\frac{5}{3} - 1} + \frac{2}{\frac{7}{5} - 1} = \frac{3}{2} + \frac{2}{2/5} = \frac{3}{2} + 5 = \frac{13}{2}
$$

$$
\gamma_{\text{mix}} - 1 = \frac{6}{13} \implies \gamma_{\text{mix}} = 1 + \frac{6}{13} = \frac{19}{13}
$$

### Example 3: Gas Mixture with Partial Dissociation (JEE Level)

**Question:** A mixture contains $28\text{ g}$ of $\text{N}_2$ and $32\text{ g}$ of $\text{O}_2$ gas. It is observed that $50\%$ of $\text{O}_2$ gas dissociates into gaseous atoms. Find $\gamma$ of the mixture.

**Idea / Strategy:** First convert masses into initial moles. Next, account for the $50\%$ dissociation $\text{O}_2(\text{g}) \rightarrow 2\text{O}(\text{g})$ to find the final moles of monoatomic ($\text{O}$) and diatomic ($\text{N}_2$ and remaining $\text{O}_2$) species. Finally, apply the mixture formulas for $(C_V)_{\text{mix}}$, $(C_P)_{\text{mix}}$, and $\gamma_{\text{mix}}$.

**Solution:**

1. Calculate initial moles:
   - Molar mass of $\text{N}_2 = 28\text{ g/mol} \implies n_{\text{N}_2} = \frac{28}{28} = 1\text{ mol}$.
   - Molar mass of $\text{O}_2 = 32\text{ g/mol} \implies n_{\text{O}_2,\text{initial}} = \frac{32}{32} = 1\text{ mol}$.

2. Track the dissociation reaction:

$$
\text{O}_2(\text{g}) \longrightarrow 2\text{O}(\text{g})
$$

   Since $50\%$ of the $1\text{ mol}$ of $\text{O}_2$ dissociates:
   - Remaining undissociated $\text{O}_2 = 1 - 0.5 = 0.5\text{ mol}$.
   - Gaseous $\text{O}$ atoms formed $= 2 \times 0.5 = 1\text{ mol}$.

3. Group the final mixture by molecular type:
   - **Monoatomic gas ($\text{O}$ atoms):** $n_1 = 1\text{ mol}$, with $C_{V1} = \frac{3R}{2}$.
   - **Diatomic gases ($\text{N}_2$ + remaining $\text{O}_2$):** $n_2 = 1 + 0.5 = 1.5\text{ mol}$, with $C_{V2} = \frac{5R}{2}$.
   - Total moles in the mixture: $n_1 + n_2 = 1 + 1.5 = 2.5\text{ mol}$.

4. Calculate $(C_V)_{\text{mix}}$:

$$
(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \frac{\left(1 \times \frac{3R}{2}\right) + \left(1.5 \times \frac{5R}{2}\right)}{2.5}
$$

$$
(C_V)_{\text{mix}} = \frac{1.5R + 3.75R}{2.5} = \frac{5.25R}{2.5} = 2.1R
$$

5. Calculate $(C_P)_{\text{mix}}$ and $\gamma_{\text{mix}}$:

$$
(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R = 2.1R + R = 3.1R
$$

$$
\gamma_{\text{mix}} = \frac{3.1R}{2.1R} = \frac{3.1}{2.1} \approx 1.4
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Internal energy (1 molecule) | $U = f\left(\frac{1}{2}KT\right)$ | $f$ = degrees of freedom; $K = 1.38 \times 10^{-23}\text{ J/K}$ |
| Internal energy ($n$ moles) | $U = n\left(\frac{fR}{2}\right)T$ | $R = N_A K$; depends only on $T$ for an ideal gas |
| Molar heat capacity ($C_V$) | $C_V = \frac{dU}{n\,dT} = \frac{fR}{2} = \frac{R}{\gamma - 1}$ | Constant volume; $\text{J/mol/K}$ |
| Molar heat capacity ($C_P$) | $C_P = C_V + R = \left(\frac{f}{2} + 1\right)R = \frac{\gamma R}{\gamma - 1}$ | Constant pressure; $\text{J/mol/K}$ |
| Adiabatic index ($\gamma$) | $\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$ | Dimensionless; $\frac{5}{3}$ (monoatomic), $\frac{7}{5}$ (diatomic/$\text{CO}_2$) |
| Mixture $C_V$ | $(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3}$ | Mole-weighted average (not mass-weighted) |
| Mixture $C_P$ | $(C_P)_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2} + n_3 C_{P3}}{n_1 + n_2 + n_3}$ | Also equals $(C_V)_{\text{mix}} + R$ |
| Mixture $\gamma$ | $\gamma_{\text{mix}} = \frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}}$ | Or use $\frac{n_1 + n_2 + n_3}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1} + \frac{n_3}{\gamma_3 - 1}$ |

## Common Mistakes and JEE Traps

1. **Averaging $\gamma$ directly instead of $C_V$ or $\frac{1}{\gamma - 1}$**
   - **Wrong:** $\gamma_{\text{mix}} = \frac{n_1 \gamma_1 + n_2 \gamma_2}{n_1 + n_2}$.
   - **Right:** You can only average $C_V$ and $C_P$ linearly by moles. To find $\gamma_{\text{mix}}$, either compute $\frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}}$ or use $\frac{n_1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$.

2. **Weighting by mass ($m$) instead of moles ($n$)**
   - **Wrong:** Using $(C_V)_{\text{mix}} = \frac{m_1 C_{V1} + m_2 C_{V2}}{m_1 + m_2}$ when masses like $28\text{ g}$ and $32\text{ g}$ are given.
   - **Right:** Always convert masses to moles ($n = \frac{m}{M}$) first, because $C_V$ and $C_P$ are *molar* heat capacities.

3. **Forgetting that dissociation changes both $n$ and $f$**
   - **Wrong:** Assuming $1\text{ mol}$ of $\text{O}_2$ at $50\%$ dissociation still leaves $1\text{ mol}$ of gas.
   - **Right:** Each $1\text{ mol}$ of $\text{O}_2$ that dissociates produces **2 moles** of monoatomic $\text{O}$ ($f = 3$, $C_V = \frac{3R}{2}$), increasing the total number of moles in the mixture.

## Quick Check (Try It Yourself)

1. **Internal Energy:** What is the internal energy $U$ of $3\text{ mol}$ of a monoatomic ideal gas at temperature $T$?

<details>
<summary>Show Answer & Explanation</summary>

For a monoatomic gas, $f = 3$. Using $U = n\left(\frac{fR}{2}\right)T$ with $n = 3$:

$$U = 3 \times \frac{3R}{2} \times T = \frac{9}{2}RT$$

</details>

2. **Degrees of Freedom from $\gamma$:** An ideal gas has an adiabatic index $\gamma = \frac{4}{3}$. How many degrees of freedom $f$ does each molecule have?

<details>
<summary>Show Answer & Explanation</summary>

Using $\gamma = 1 + \frac{2}{f}$:

$$\frac{4}{3} = 1 + \frac{2}{f} \implies \frac{2}{f} = \frac{1}{3} \implies f = 6$$

</details>

3. **Equimolar Mixture:** Equal moles ($n_1 = n_2 = n$) of a monoatomic gas and a diatomic gas (at ordinary temperature) are mixed. Find $(C_V)_{\text{mix}}$ and $\gamma_{\text{mix}}$.

<details>
<summary>Show Answer & Explanation</summary>

For equal moles, $(C_V)_{\text{mix}} = \frac{n\left(\frac{3R}{2}\right) + n\left(\frac{5R}{2}\right)}{n + n} = \frac{4R}{2} = 2R$. Then $(C_P)_{\text{mix}} = 2R + R = 3R$, so:

$$\gamma_{\text{mix}} = \frac{3R}{2R} = \frac{3}{2} = 1.5$$

</details>

