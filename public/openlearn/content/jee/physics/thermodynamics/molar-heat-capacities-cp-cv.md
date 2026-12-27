## Introduction

Imagine heating one mole of gas trapped inside a cylinder. If you lock the piston in place so the volume cannot change, all the heat you supply goes into making the gas molecules move faster raising the temperature directly. Now unlock the piston so it is free to move against a constant external pressure. As the gas warms up, it expands and pushes the piston outward, doing mechanical work on the surroundings. Because part of the supplied heat is spent on doing expansion work, you must supply **more heat** to achieve the same $1\text{ K}$ (or $1^\circ\text{C}$) temperature rise at constant pressure than at constant volume.

Understanding this difference is essential in thermodynamics because heat is a **path-dependent** quantity: the amount of heat required to change the temperature of a gas depends on *how* the process is carried out. Two benchmark conditions constant volume and constant pressure give rise to the two fundamental molar heat capacities, $C_V$ and $C_P$.

**Prerequisites:** Before diving in, you should be comfortable with the ideal gas equation ($PV = nRT$), the First Law of Thermodynamics ($dQ = dU + dW$), and basic work done by a gas ($dW = P\,dV$).

## Defining Molar Heat Capacity, $C_V$, and $C_P$

In general, for $n$ moles of an ideal gas undergoing a temperature change $\Delta T = T_f - T_i$, the heat exchanged is $Q = nC\Delta T$, or in differential form:

$$
dQ = nC\,dT
$$

Here, $C$ is the **molar heat capacity** of the gas the amount of heat required to raise the temperature of $1\text{ mol}$ of the substance by $1^\circ\text{C}$ or $1\text{ K}$ (SI unit: $\text{J/mol/K}$). Because $dQ$ depends on the thermodynamic path, $C$ takes different values for different processes.

### Molar Heat Capacity at Constant Volume ($C_V$)

When a gas is heated inside a rigid container (an **isochoric** process, $V = \text{constant}$), no expansion occurs. The molar heat capacity under this condition is defined as:

$$
C_V = \left(\frac{dQ}{n\,dT}\right)_V \implies (dQ)_V = nC_V\,dT
$$

### Molar Heat Capacity at Constant Pressure ($C_P$)

When a gas is heated in a cylinder fitted with a freely moving piston under constant external pressure (an **isobaric** process, $P = \text{constant}$), the gas expands as its temperature rises. The molar heat capacity under this condition is defined as:

$$
C_P = \left(\frac{dQ}{n\,dT}\right)_P \implies (dQ)_P = nC_P\,dT
$$

## Universal Applicability of $dU = nC_V\,dT$

Why is $C_V$ so special, even when a process is *not* at constant volume? Let us apply the First Law of Thermodynamics, $dQ = dU + dW$, to a constant-volume process:

$$
(dQ)_V = dU + dW
$$

Since the volume does not change ($dV = 0$), the mechanical work done is $dW = P\,dV = 0$. Substituting $(dQ)_V = nC_V\,dT$ gives:

$$
nC_V\,dT = dU + 0 \implies dU = nC_V\,dT
$$

For an ideal gas, internal energy $U$ depends **only on temperature** (and not on the path taken between states). Because $dU$ is path-independent, the relation:

$$
dU = nC_V\,dT
$$

is **applicable for all processes** whether isobaric, isothermal, adiabatic, or any arbitrary path.

## Deriving Mayer's Relation ($C_P - C_V = R$)

Since a gas heated at constant pressure must both raise its internal energy and perform expansion work, $C_P$ must be greater than $C_V$. Let us find the exact difference using the First Law of Thermodynamics for a constant-pressure process.

![Two gas containers heated from the same initial state to the same final temperature, one at constant pressure with a movable piston and one at constant volume](assets/heating-cp-cv.webp)
*Figure: Heating a gas to the same final temperature requires more heat at constant pressure ($Q_P$) than at constant volume ($Q_V$) because the expanding gas also does work on the piston.*

### Step 1: Apply the First Law at Constant Pressure

For an infinitesimal temperature increase $dT$ at constant pressure:

$$
(dQ)_P = dU + dW
$$

Substitute $(dQ)_P = nC_P\,dT$, $dU = nC_V\,dT$ (valid for all processes), and $dW = P\,dV$:

$$
nC_P\,dT = nC_V\,dT + P\,dV
$$

### Step 2: Use the Ideal Gas Law

For $n$ moles of an ideal gas, $PV = nRT$. Differentiating both sides at constant pressure ($P = \text{constant}$) gives:

$$
P\,dV = nR\,dT
$$

### Step 3: Simplify to Obtain Mayer's Relation

Substitute $P\,dV = nR\,dT$ into the First Law equation:

$$
nC_P\,dT = nC_V\,dT + nR\,dT
$$

Dividing every term by $n\,dT$ yields **Mayer's relation**:

$$
C_P = C_V + R
$$

Or equivalently:

$$
C_P - C_V = R
$$

### Note on Mechanical Equivalent of Heat ($J$)

In problems where $C_P$ and $C_V$ are expressed in **calories** ($\text{cal/mol/K}$) while $R$ is in Joules ($\text{J/mol/K}$), you must convert using the mechanical equivalent of heat $J = 4.18\text{ J/cal}$:

$$
C_P - C_V = \frac{R}{J}
$$

## Adiabatic Exponent ($\gamma$) and Expressing $C_V$, $C_P$ in Terms of $\gamma$

The ratio of the two principal molar heat capacities is a dimensionless constant called the **adiabatic exponent** $\gamma$:

$$
\gamma = \frac{C_P}{C_V}
$$

Because $C_P > C_V$, $\gamma$ is always greater than $1$ for any ideal gas. Combining $\gamma = \frac{C_P}{C_V}$ with Mayer's relation $C_P - C_V = R$ lets us write both $C_V$ and $C_P$ purely in terms of $R$ and $\gamma$.

### Deriving $C_V$ and $C_P$ from $\gamma$

Substitute $C_P = \gamma C_V$ into $C_P - C_V = R$:

$$
\gamma C_V - C_V = R \implies C_V(\gamma - 1) = R
$$

$$
C_V = \frac{R}{\gamma - 1}
$$

Now multiply by $\gamma$ (since $C_P = \gamma C_V$) to get $C_P$:

$$
C_P = \frac{\gamma R}{\gamma - 1}
$$

## Values for Monoatomic, Diatomic, and Polyatomic Gases

Where do the numerical values of $C_V$, $C_P$, and $\gamma$ come from? By the **Law of Equipartition of Energy**, each degree of freedom of a molecule carries an average energy of $\frac{1}{2}k_B T$ (where $k_B$ is Boltzmann's constant), so for $n$ moles of an ideal gas with $f$ degrees of freedom:

$$
U = n\left(\frac{fR}{2}\right)T
$$

Differentiating gives:

$$
C_V = \frac{dU}{n\,dT} = \frac{fR}{2}, \qquad C_P = C_V + R = \left(\frac{f}{2} + 1\right)R, \qquad \gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}
$$

For a **monoatomic gas**, there are $3$ translational degrees of freedom ($f = 3$). For a **diatomic gas** (and linear polyatomic molecules like $\text{CO}_2$) at ordinary temperatures, there are $3$ translational and $2$ rotational degrees of freedom ($f = 5$, as rotation along the bond axis is neglected). At high temperatures, $2$ vibrational degrees of freedom also contribute ($f = 7$). For a **non-linear polyatomic gas**, $f = 6$ at low/ordinary temperatures ($3$ translational + $3$ rotational) and $f = 8$ at high temperatures.

| Gas Type | Degrees of Freedom ($f$) | $C_V$ | $C_P$ | $\gamma = C_P / C_V$ |
| :--- | :--- | :--- | :--- | :--- |
| Monoatomic (e.g., $\text{He}$, $\text{Ne}$, $\text{Ar}$) | $3$ | $\frac{3R}{2}$ | $\frac{5R}{2}$ | $\frac{5}{3}$ |
| Diatomic / Linear polyatomic (ordinary $T$, e.g., $\text{N}_2$, $\text{O}_2$, $\text{CO}_2$) | $5$ | $\frac{5R}{2}$ | $\frac{7R}{2}$ | $\frac{7}{5}$ |
| Diatomic (high $T$, with vibration) | $7$ | $\frac{7R}{2}$ | $\frac{9R}{2}$ | $\frac{9}{7}$ |
| Non-linear polyatomic (low $T$) | $6$ | $3R$ | $4R$ | $\frac{4}{3}$ |

## Molar Heat Capacities and $\gamma$ for a Gas Mixture

Suppose we mix $n_1$ moles of gas 1, $n_2$ moles of gas 2, and $n_3$ moles of gas 3 (with molar heat capacities $C_{V1}, C_{V2}, C_{V3}$ and $C_{P1}, C_{P2}, C_{P3}$). Because internal energy and heat are additive across non-reacting gases, raising the mixture's temperature by $dT$ at constant volume requires total heat equal to the sum of the individual heats:

$$
n_1 C_{V1}\,dT + n_2 C_{V2}\,dT + n_3 C_{V3}\,dT = (n_1 + n_2 + n_3)(C_V)_{\text{mix}}\,dT
$$

Dividing through by $(n_1 + n_2 + n_3)\,dT$ gives the mole-weighted average:

$$
(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3}
$$

Similarly, heating the mixture by $dT$ at constant pressure gives:

$$
(C_P)_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2} + n_3 C_{P3}}{n_1 + n_2 + n_3}
$$

Notice that $(C_P)_{\text{mix}} - (C_V)_{\text{mix}} = R$ still holds for the mixture! The adiabatic exponent of the mixture is:

$$
\gamma_{\text{mix}} = \frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}}
$$

To find $\gamma_{\text{mix}}$ directly from $\gamma_1, \gamma_2, \gamma_3$, substitute $C_{Vi} = \frac{R}{\gamma_i - 1}$ and $(C_V)_{\text{mix}} = \frac{R}{\gamma_{\text{mix}} - 1}$ into the constant-volume heat equation:

$$
\frac{n_1 R}{\gamma_1 - 1}\,dT + \frac{n_2 R}{\gamma_2 - 1}\,dT + \frac{n_3 R}{\gamma_3 - 1}\,dT = (n_1 + n_2 + n_3)\frac{R}{\gamma_{\text{mix}} - 1}\,dT
$$

Canceling $R\,dT$ from both sides gives the mixture rule:

$$
\frac{n_1 + n_2 + n_3}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1} + \frac{n_3}{\gamma_3 - 1}
$$

## Worked Examples

### Example 1: Comparing Molar Heat Capacities Along Three Paths on a $P$-$V$ Diagram

An ideal gas is taken from an initial state $i$ to a final state $f$ along three different paths $1$, $2$, and $3$ on a $P$-$V$ diagram, where path $1$ is the uppermost curve (bowing upward), path $2$ lies below path $1$ (curving upward from $i$ to $f$), and path $3$ goes horizontally rightward at constant pressure and then vertically upward at constant volume to reach $f$. Compare the molar heat capacities $C_1$, $C_2$, and $C_3$ for the three processes.

**Idea / Strategy:** All three paths share the same initial state $i$ and final state $f$, so $\Delta U$ and $\Delta T$ are identical for all three. Use the area under the $P$-$V$ curve to compare the work $W$, then apply the First Law ($\Delta Q = \Delta U + W$) and $\Delta Q = nC\Delta T$ to rank $C_1, C_2, C_3$.

**Step 1: Compare the work done ($W$) along each path.**
Work done by the gas is $W = \int P\,dV$, which equals the area under the curve on the $P$-$V$ diagram. From the geometry of the three paths from $i$ to $f$:

$$
W_1 > W_2 > W_3
$$

**Step 2: Compare the change in internal energy ($\Delta U$).**
Since internal energy is a state function depending only on the initial and final states $i$ and $f$:

$$
\Delta U_1 = \Delta U_2 = \Delta U_3
$$

**Step 3: Compare the heat absorbed ($\Delta Q$) using the First Law.**
By the First Law of Thermodynamics, $\Delta Q = \Delta U + W$. Because $\Delta U$ is the same for all three paths and $W_1 > W_2 > W_3$:

$$
\Delta Q_1 > \Delta Q_2 > \Delta Q_3
$$

**Step 4: Compare the molar heat capacities ($C_1, C_2, C_3$).**
For a fixed number of moles $n$ and the same temperature change $\Delta T = T_f - T_i$ (positive here since $P_f V_f > P_i V_i$), we have $\Delta Q = nC\Delta T$, so $C \propto \Delta Q$. Therefore:

$$
C_1 > C_2 > C_3
$$

### Example 2: Finding $\gamma$ of a Dissociating Gas Mixture

A mixture contains $28\text{ g}$ of $\text{N}_2$ and $32\text{ g}$ of $\text{O}_2$ gas. It is observed that $50\%$ of the $\text{O}_2$ gas dissociates into gaseous atoms ($\text{O}$). Find $\gamma$ of the resulting mixture.

**Idea / Strategy:** First calculate the number of moles of each species after dissociation identifying which molecules are monoatomic ($C_V = \frac{3R}{2}$) and which are diatomic ($C_V = \frac{5R}{2}$). Then compute $(C_V)_{\text{mix}}$, $(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R$, and $\gamma_{\text{mix}} = (C_P)_{\text{mix}} / (C_V)_{\text{mix}}$.

**Step 1: Find the initial moles and moles after dissociation.**
Initial moles of $\text{N}_2$ (molar mass $28\text{ g/mol}$): $1\text{ mol}$ (diatomic).
Initial moles of $\text{O}_2$ (molar mass $32\text{ g/mol}$): $1\text{ mol}$.

Since $50\%$ ($0.5\text{ mol}$) of $\text{O}_2$ dissociates according to $\text{O}_2(g) \to 2\text{O}(g)$:
- Remaining $\text{O}_2$ (diatomic) = $0.5\text{ mol}$
- Newly formed $\text{O}$ atoms (monoatomic) = $2 \times 0.5 = 1\text{ mol}$
- Total diatomic moles ($n_2$) = $n_{\text{N}_2} + n_{\text{O}_2} = 1 + 0.5 = 1.5\text{ mol}$ (with $C_{V2} = \frac{5R}{2}$)
- Total monoatomic moles ($n_1$) = $n_{\text{O}} = 1\text{ mol}$ (with $C_{V1} = \frac{3R}{2}$)

**Step 2: Calculate $(C_V)_{\text{mix}}$.**

$$
(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \frac{\left(1 \times \frac{3R}{2}\right) + \left(1.5 \times \frac{5R}{2}\right)}{1 + 1.5} = \frac{1.5R + 3.75R}{2.5} = \frac{5.25R}{2.5} = 2.1R
$$

**Step 3: Calculate $(C_P)_{\text{mix}}$ and $\gamma_{\text{mix}}$.**
Using Mayer's relation for the mixture:

$$
(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R = 2.1R + R = 3.1R
$$

Therefore:

$$
\gamma_{\text{mix}} = \frac{(C_P)_{\text{mix}}}{(C_V)_{\text{mix}}} = \frac{3.1R}{2.1R} \approx 1.48
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Molar heat capacity at constant volume | $C_V = \left(\frac{dQ}{n\,dT}\right)_V = \frac{R}{\gamma - 1} = \frac{fR}{2}$ | Heat per mole per Kelvin at constant $V$; $\text{J/mol/K}$ |
| Molar heat capacity at constant pressure | $C_P = \left(\frac{dQ}{n\,dT}\right)_P = \frac{\gamma R}{\gamma - 1} = \left(\frac{f}{2} + 1\right)R$ | Heat per mole per Kelvin at constant $P$; $\text{J/mol/K}$ |
| Internal energy change (all processes) | $dU = nC_V\,dT$ | Valid for every ideal-gas process; $\text{J}$ |
| Mayer's relation (SI units) | $C_P - C_V = R$ | $C_P, C_V, R$ in $\text{J/mol/K}$ |
| Mayer's relation (calorie units) | $C_P - C_V = \frac{R}{J}$ | $C_P, C_V$ in $\text{cal/mol/K}$, $J = 4.18\text{ J/cal}$ |
| Adiabatic exponent | $\gamma = \frac{C_P}{C_V} = 1 + \frac{2}{f}$ | Dimensionless ($\frac{5}{3}$ monoatomic, $\frac{7}{5}$ diatomic) |
| Mixture $C_V$ and $C_P$ | $(C_V)_{\text{mix}} = \frac{\sum n_i C_{Vi}}{\sum n_i}, \quad (C_P)_{\text{mix}} = \frac{\sum n_i C_{Pi}}{\sum n_i}$ | Mole-weighted averages; $\text{J/mol/K}$ |
| Mixture adiabatic exponent | $\frac{\sum n_i}{\gamma_{\text{mix}} - 1} = \sum \frac{n_i}{\gamma_i - 1}$ | Relates $\gamma_{\text{mix}}$ directly to component $\gamma_i$ |

## Common Mistakes and JEE Traps

1. **Restricting $dU = nC_V\,dT$ to isochoric processes:**
   - **Wrong:** Thinking $dU = nC_P\,dT$ at constant pressure or that $dU = nC_V\,dT$ only works when $V$ is constant.
   - **Right:** For an ideal gas, $dU = nC_V\,dT$ holds for **every** process (isobaric, isothermal, adiabatic, polytropic, or arbitrary). At constant pressure, $(dQ)_P = nC_P\,dT$, while $dU$ is still $nC_V\,dT$.

2. **Averaging $\gamma$ directly for a gas mixture:**
   - **Wrong:** Writing $\gamma_{\text{mix}} = \frac{n_1 \gamma_1 + n_2 \gamma_2}{n_1 + n_2}$.
   - **Right:** You must average $C_V$ and $C_P$ by moles first, or use $\frac{n_1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$.

3. **Mixing calorie and Joule units in Mayer's relation:**
   - **Wrong:** Writing $C_P - C_V = 8.31$ when $C_P$ and $C_V$ are given in $\text{cal/mol/K}$.
   - **Right:** When $C_P$ and $C_V$ are in $\text{cal/mol/K}$, use $C_P - C_V = \frac{R}{J}$ with $J = 4.18\text{ J/cal}$ (so $R/J \approx 2\text{ cal/mol/K}$).

## Quick Check (Try It Yourself)

1. For an ideal gas with $\gamma = \frac{5}{3}$, what are the values of $C_V$ and $C_P$ in terms of $R$?

<details>
<summary>Show Answer & Explanation</summary>

Using $C_V = \frac{R}{\gamma - 1}$ and $C_P = \frac{\gamma R}{\gamma - 1}$:

$$C_V = \frac{R}{\frac{5}{3} - 1} = \frac{R}{\frac{2}{3}} = \frac{3R}{2}$$

$$C_P = C_V + R = \frac{3R}{2} + R = \frac{5R}{2}$$

</details>

2. Equal moles ($n$ moles each) of a monoatomic gas ($\gamma_1 = \frac{5}{3}$) and a diatomic gas ($\gamma_2 = \frac{7}{5}$) are mixed. Find $(C_V)_{\text{mix}}$ and $\gamma_{\text{mix}}$.

<details>
<summary>Show Answer & Explanation</summary>

For $n_1 = n_2 = n$, $C_{V1} = \frac{3R}{2}$, and $C_{V2} = \frac{5R}{2}$:

$$(C_V)_{\text{mix}} = \frac{n\left(\frac{3R}{2}\right) + n\left(\frac{5R}{2}\right)}{n + n} = \frac{4R}{2} = 2R$$

Then $(C_P)_{\text{mix}} = (C_V)_{\text{mix}} + R = 3R$, so:

$$\gamma_{\text{mix}} = \frac{3R}{2R} = \frac{3}{2} = 1.5$$

</details>

3. An ideal gas expands at constant pressure so that its temperature increases by $\Delta T$. What fraction of the heat supplied $(dQ)_P$ goes into increasing its internal energy $dU$?

<details>
<summary>Show Answer & Explanation</summary>

For any process, $dU = nC_V\,dT$, and at constant pressure, $(dQ)_P = nC_P\,dT$. Therefore, the fraction is:

$$\frac{dU}{(dQ)_P} = \frac{nC_V\,dT}{nC_P\,dT} = \frac{C_V}{C_P} = \frac{1}{\gamma}$$

</details>

