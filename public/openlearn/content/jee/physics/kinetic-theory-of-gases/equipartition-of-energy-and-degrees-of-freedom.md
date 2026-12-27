# Law of Equipartition of Energy and Degrees of Freedom

## Introduction

Imagine you are watching a single helium atom bounce around inside a balloon, and next to it, a nitrogen molecule ($\text{N}_2$) shaped like a tiny dumbbell. The helium atom can only move from place to place up/down, left/right, and forward/backward. The nitrogen molecule, however, can move from place to place *and* tumble end-over-end as it flies, and at very high temperatures its two atoms can even vibrate back and forth along their bond like two balls connected by a spring.

If both gases are at the same temperature $T$, which molecule holds more thermal energy? Answering that question is the heart of **degrees of freedom** and the **Law of Equipartition of Energy**. These two ideas explain how thermal energy is shared among all the possible ways a molecule can move, and they let us predict a gas's internal energy, molar heat capacities ($C_V$ and $C_P$), and adiabatic index ($\gamma$) straight from its molecular shape.

**Prerequisites:** You should be comfortable with the ideal gas law ($PV = nRT$), the Boltzmann constant ($K = \frac{R}{N_A}$), and the basic kinetic theory result that the average translational kinetic energy of a gas molecule is $\frac{3}{2}KT$.

---

## From Kinetic Theory to Equipartition of Energy

Before stating the Law of Equipartition of Energy, let us see where it comes from. From the kinetic equation of an ideal gas, the root-mean-square speed of gas molecules of mass $m$ at absolute temperature $T$ is:

$$
v_{\text{rms}} = \sqrt{\frac{3KT}{m}}
$$

Here, $K = \frac{R}{N_A} = 1.38 \times 10^{-23}\text{ J/K}$ is the **Boltzmann constant**. Therefore, the average translational kinetic energy of a single gas molecule is:

$$
\text{Average translational KE} = \frac{1}{2}m v_{\text{rms}}^2 = \frac{1}{2}m\left(\frac{3KT}{m}\right) = \frac{3}{2}KT
$$

Now, a molecule moves in three-dimensional space, so its velocity vector $\vec{v}$ has three independent components along the $X$, $Y$, and $Z$ axes: $v_x$, $v_y$, and $v_z$, with $v^2 = v_x^2 + v_y^2 + v_z^2$. Writing the average translational kinetic energy in terms of these three components gives:

$$
\frac{3}{2}KT = \frac{1}{2}m\langle v_x^2 \rangle + \frac{1}{2}m\langle v_y^2 \rangle + \frac{1}{2}m\langle v_z^2 \rangle
$$

Because the thermal motion of gas molecules is completely random, there is no preferred direction in space. On average, the motion along all three axes is identical:

$$
\langle v_x^2 \rangle = \langle v_y^2 \rangle = \langle v_z^2 \rangle
$$

Substituting this symmetry into the energy sum splits the total $\frac{3}{2}KT$ into three equal shares:

$$
\frac{1}{2}m\langle v_x^2 \rangle = \frac{1}{2}m\langle v_y^2 \rangle = \frac{1}{2}m\langle v_z^2 \rangle = \frac{1}{2}KT
$$

Notice what just happened: each independent direction of motion received an equal share of $\frac{1}{2}KT$.

### Statement of the Law of Equipartition of Energy

Generalizing this result to *all* independent ways a molecule can store kinetic or potential energy (translational, rotational, and vibrational) gives the **Law of Equipartition of Energy**:

> On average, an energy of $\frac{1}{2}KT$ can be associated with each degree of freedom of a system in thermal equilibrium at absolute temperature $T$.

---

## What Is a Degree of Freedom ($f$)?

To apply the Law of Equipartition of Energy, we need a precise way to count the independent ways a molecule can move.

**Definition:** The **number of independent modes of motion** of a physical system is called its **degree of freedom**, denoted by $f$.

Equivalently, $f$ is the minimum number of independent coordinates (or velocity/position variables) needed to completely specify the position and configuration of the system. Every independent mode of motion contributes $\frac{1}{2}KT$ to the average energy of a single molecule, so the total average energy of a molecule with $f$ degrees of freedom is:

$$
U_{\text{molecule}} = f\left(\frac{1}{2}KT\right) = \frac{f}{2}KT
$$

For $n$ moles of an ideal gas (containing $nN_A$ molecules, where $N_A K = R$), the total internal energy is:

$$
U = nN_A \cdot f\left(\frac{1}{2}KT\right) = \frac{f}{2}nRT
$$

---

## Classification of Degrees of Freedom

Molecules differ in how many atoms they have and how those atoms are arranged in 3D space. Because of this geometry, different types of gases have different degrees of freedom and temperature also plays a role by unlocking vibrational motion at high temperatures.

```mermaid
flowchart TD
    A["Gas Molecule"] --> B["Monoatomic (e.g., He, Ne)"]
    A --> C["Diatomic or Linear Polyatomic (e.g., N2, O2, CO2)"]
    A --> D["Non-Linear Polyatomic (e.g., H2O, CH4, NH3)"]
    B --> B1["f = 3 (3 trans.)"]
    C --> C1["Ordinary Temp: f = 5 (3 trans. + 2 rot.)"]
    C --> C2["High Temp: f = 7 (3 trans. + 2 rot. + 2 vib.)"]
    D --> D1["Low/Ordinary Temp: f = 6 (3 trans. + 3 rot.)"]
    D --> D2["High Temp: f = 8 (3 trans. + 3 rot. + 2 vib.)"]
```

Let us examine each category using a 3D $X$-$Y$-$Z$ coordinate frame so the geometry is crystal clear.

### 1. Monoatomic Gas

A monoatomic gas molecule (such as $\text{He}$, $\text{Ne}$, or $\text{Ar}$) behaves like a single point mass. It can translate along the $X$, $Y$, and $Z$ axes, giving $3$ translational degrees of freedom. Because it is treated as a point particle, its moment of inertia about any axis passing through it is negligible, so it has no rotational or vibrational degrees of freedom.

$$
f = 3 \quad (3\text{ translational})
$$

### 2. Diatomic Gas and Linear Polyatomic Gas

Now picture a diatomic molecule (like $\text{N}_2$, $\text{O}_2$, or $\text{H}_2$) or a linear polyatomic molecule (like $\text{CO}_2$) placed in a 3D $X$-$Y$-$Z$ coordinate system, with its bond axis aligned along the $Z$-axis.

![Diagram showing translational, rotational, and vibrational degrees of freedom of a diatomic molecule](assets/diatomic-degrees-of-freedom.webp)
*Figure: A diatomic molecule illustrating its three translational motions along perpendicular axes, two rotational motions perpendicular to the bond axis, and vibrational motion along the bond axis.*

- **Translational motion:** The center of mass of the molecule can move freely along the $X$, $Y$, and $Z$ axes ($3$ translational degrees of freedom).
- **Rotational motion:** The molecule can rotate about the $X$-axis (tumbling in the $Y$-$Z$ plane) and about the $Y$-axis (tumbling in the $X$-$Z$ plane). However, **rotation along the bond axis ($Z$-axis) is neglected** because the atoms are treated as point masses lying directly on that axis, making the moment of inertia $I_z$ negligible. This gives $2$ rotational degrees of freedom.

Therefore, **at ordinary temperatures**, a diatomic or linear polyatomic gas has:

$$
f = 3\text{ translational} + 2\text{ rotational} = 5
$$

**What happens at high temperature?** At high temperatures, the chemical bond between the atoms can no longer be treated as completely rigid the atoms begin to oscillate back and forth along the bond axis. This **vibrational motion cannot be neglected** at high temperatures. A single vibrational mode contributes **$2$ degrees of freedom** (one for vibrational kinetic energy and one for vibrational potential energy, each taking $\frac{1}{2}KT$ on average).

Therefore, **at high temperatures**, a diatomic or linear polyatomic gas has:

$$
f = 3\text{ translational} + 2\text{ rotational} + 2\text{ vibrational} = 7
$$

### 3. Non-Linear Polyatomic Gas

Now picture a non-linear polyatomic molecule such as a triangular three-atom molecule (like $\text{H}_2\text{O}$ or $\text{O}_3$) or a tetrahedral molecule (like $\text{CH}_4$) placed in a 3D $X$-$Y$-$Z$ coordinate frame. Because the atoms do not all lie on a single straight line, the molecule has a non-zero moment of inertia about *all three* mutually perpendicular axes ($X$, $Y$, and $Z$).

![Diagram of a water molecule rotating independently about three perpendicular axes](assets/water-molecule-rotations.webp)
*Figure: A non-linear water molecule demonstrating three independent rotational degrees of freedom about three mutually perpendicular axes.*

- **Translational motion:** The center of mass can translate along the $X$, $Y$, and $Z$ axes ($3$ translational degrees of freedom).
- **Rotational motion:** Since the molecule has finite spatial extent off every axis in the $X$-$Y$-$Z$ frame, none of the three principal moments of inertia is negligible. It can rotate independently about the $X$, $Y$, and $Z$ axes ($3$ rotational degrees of freedom).

Therefore, **at low or ordinary temperatures** (when vibrations are frozen out), a non-linear polyatomic gas has:

$$
f = 3\text{ translational} + 3\text{ rotational} = 6
$$

**At high temperatures**, when vibrational motion becomes active and must also be counted ($+2$ vibrational degrees of freedom):

$$
f = 3\text{ translational} + 3\text{ rotational} + 2\text{ vibrational} = 8
$$

### Summary Table of Degrees of Freedom

| Gas Type | Examples | Temperature Regime | Translational | Rotational | Vibrational | Total $f$ |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| Monoatomic | $\text{He}, \text{Ne}, \text{Ar}$ | All temperatures | $3$ | $0$ | $0$ | $3$ |
| Diatomic / Linear Polyatomic | $\text{H}_2, \text{N}_2, \text{O}_2, \text{CO}_2$ | Ordinary temperature | $3$ | $2$ | $0$ | $5$ |
| Diatomic / Linear Polyatomic | $\text{H}_2, \text{N}_2, \text{O}_2, \text{CO}_2$ | High temperature | $3$ | $2$ | $2$ | $7$ |
| Non-Linear Polyatomic | $\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4$ | Low / Ordinary temperature | $3$ | $3$ | $0$ | $6$ |
| Non-Linear Polyatomic | $\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4$ | High temperature | $3$ | $3$ | $2$ | $8$ |

---

## Connecting Degrees of Freedom to $C_V$, $C_P$, and $\gamma$

Once you know $f$, you can immediately derive the molar heat capacities and adiabatic index of an ideal gas:

![Graph of dimensionless specific heat of a diatomic gas as a function of temperature](assets/diatomic-specific-heat-vs-temperature.webp)
*Figure: Idealized plot of the dimensionless specific heat of a diatomic gas versus temperature, showing the transitions as rotational degrees of freedom become active and later as vibrational degrees of freedom become active.*

1. **Internal energy of $n$ moles:**

$$
U = \frac{f}{2}nRT
$$

2. **Molar heat capacity at constant volume ($C_V$):**

$$
C_V = \frac{1}{n}\frac{dU}{dT} = \frac{fR}{2}
$$

3. **Molar heat capacity at constant pressure ($C_P$):** Using Mayer's relation $C_P = C_V + R$:

$$
C_P = \frac{fR}{2} + R = \left(\frac{f}{2} + 1\right)R
$$

4. **Adiabatic index ($\gamma$):**

$$
\gamma = \frac{C_P}{C_V} = \frac{\left(\frac{f}{2} + 1\right)R}{\frac{fR}{2}} = 1 + \frac{2}{f}
$$

For instance, for a monoatomic gas ($f = 3$), $C_V = \frac{3R}{2}$, $C_P = \frac{5R}{2}$, and $\gamma = \frac{5}{3}$. For a diatomic gas (or linear $\text{CO}_2$) at ordinary temperature ($f = 5$), $C_V = \frac{5R}{2}$, $C_P = \frac{7R}{2}$, and $\gamma = \frac{7}{5}$.

---

## Worked Examples

### Example 1: Average Energy of a Diatomic Molecule at Room Temperature (Easy)

**Problem:** Find the total degrees of freedom $f$ and the average thermal energy of a single nitrogen ($\text{N}_2$) molecule at an ordinary temperature of $300\text{ K}$. (Given $K = 1.38 \times 10^{-23}\text{ J/K}$.)

**Idea / Strategy:** Identify the molecular geometry of $\text{N}_2$ at ordinary temperature to find $f$, then multiply $f$ by $\frac{1}{2}KT$ using the Law of Equipartition of Energy.

**Solution:**

1. $\text{N}_2$ is a diatomic gas. At ordinary temperature ($300\text{ K}$), vibrational motion is neglected, and rotation about the bond axis is neglected.

$$
f = 3\text{ (translational)} + 2\text{ (rotational)} = 5
$$

2. By the Law of Equipartition of Energy, each degree of freedom carries an average energy of $\frac{1}{2}KT$.

$$
U_{\text{molecule}} = f\left(\frac{1}{2}KT\right) = \frac{5}{2}KT
$$

3. Substitute $K = 1.38 \times 10^{-23}\text{ J/K}$ and $T = 300\text{ K}$:

$$
U_{\text{molecule}} = 2.5 \times 1.38 \times 10^{-23} \times 300 = 1.035 \times 10^{-20}\text{ J}
$$

**Answer:** $f = 5$, and the average energy per molecule is $1.035 \times 10^{-20}\text{ J}$.

---

### Example 2: Comparing Linear and Non-Linear Polyatomic Gases (Medium)

**Problem:** One mole of carbon dioxide ($\text{CO}_2$, linear) and one mole of methane ($\text{CH}_4$, non-linear) are kept at the same temperature $T$. Find the ratio of their total internal energies $\frac{U_{\text{CO}_2}}{U_{\text{CH}_4}}$ at:
(a) ordinary temperature, and
(b) high temperature where vibrational motion is active.

**Idea / Strategy:** Since both gases have the same number of moles $n = 1$ and the same temperature $T$, their internal energy ratio $\frac{U_1}{U_2}$ equals the ratio of their degrees of freedom $\frac{f_1}{f_2}$.

**Solution:**

For $n$ moles of an ideal gas, $U = \frac{f}{2}nRT$. Because $n$ and $T$ are identical for both gases:

$$
\frac{U_{\text{CO}_2}}{U_{\text{CH}_4}} = \frac{f_{\text{CO}_2}}{f_{\text{CH}_4}}
$$

**(a) At ordinary temperature:**
- $\text{CO}_2$ is a linear polyatomic molecule: $f_{\text{CO}_2} = 3 + 2 = 5$.
- $\text{CH}_4$ is a non-linear polyatomic molecule: $f_{\text{CH}_4} = 3 + 3 = 6$.

$$
\frac{U_{\text{CO}_2}}{U_{\text{CH}_4}} = \frac{5}{6}
$$

**(b) At high temperature:**
- Vibrational motion contributes $2$ additional degrees of freedom to each gas.
- For $\text{CO}_2$: $f_{\text{CO}_2} = 3 + 2 + 2 = 7$.
- For $\text{CH}_4$: $f_{\text{CH}_4} = 3 + 3 + 2 = 8$.

$$
\frac{U_{\text{CO}_2}}{U_{\text{CH}_4}} = \frac{7}{8}
$$

**Answer:** (a) $\frac{5}{6}$ at ordinary temperature; (b) $\frac{7}{8}$ at high temperature.

---

### Example 3: Mixture of Dissociating Gases (JEE Level)

**Problem:** A mixture at ordinary temperature contains $28\text{ g}$ of $\text{N}_2$ and $32\text{ g}$ of $\text{O}_2$ gas. It is observed that $50\%$ of the $\text{O}_2$ gas dissociates into gaseous oxygen atoms ($\text{O}$). Find $C_{V,\text{mix}}$ and $\gamma$ of the resulting mixture.

**Idea / Strategy:** Dissociation converts diatomic $\text{O}_2$ ($f = 5$) into monoatomic $\text{O}$ ($f = 3$) and increases the total number of moles. First find the final moles of each species, then compute the weighted average $C_{V,\text{mix}}$ and $\gamma = \frac{C_{P,\text{mix}}}{C_{V,\text{mix}}}$.

**Solution:**

1. Find the initial number of moles:
   - Moles of $\text{N}_2$: $n_{\text{N}_2} = \frac{28\text{ g}}{28\text{ g/mol}} = 1\text{ mol}$.
   - Initial moles of $\text{O}_2$: $n_{\text{O}_2,\text{initial}} = \frac{32\text{ g}}{32\text{ g/mol}} = 1\text{ mol}$.

2. Account for $50\%$ dissociation of $\text{O}_2$:

$$
\text{O}_2(g) \longrightarrow 2\text{O}(g)
$$

   - $0.5\text{ mol}$ of $\text{O}_2$ remains undissociated.
   - $0.5\text{ mol}$ of $\text{O}_2$ dissociates to produce $2 \times 0.5 = 1\text{ mol}$ of monoatomic $\text{O}(g)$.
   - Total moles in the mixture: $n_{\text{total}} = 1 + 0.5 + 1 = 2.5\text{ mol}$.

3. Assign $C_V = \frac{fR}{2}$ to each component at ordinary temperature:
   - Diatomic $\text{N}_2$ ($1\text{ mol}$) and $\text{O}_2$ ($0.5\text{ mol}$): $f = 5$, so $C_V = \frac{5R}{2}$.
   - Monoatomic $\text{O}$ ($1\text{ mol}$): $f = 3$, so $C_V = \frac{3R}{2}$.

4. Compute $C_{V,\text{mix}}$:

$$
C_{V,\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3} = \frac{1\left(\frac{5R}{2}\right) + 0.5\left(\frac{5R}{2}\right) + 1\left(\frac{3R}{2}\right)}{2.5}
$$

$$
C_{V,\text{mix}} = \frac{2.5R + 1.25R + 1.5R}{2.5} = \frac{5.25R}{2.5} = 2.1R
$$

5. Compute $C_{P,\text{mix}}$ and $\gamma$:

$$
C_{P,\text{mix}} = C_{V,\text{mix}} + R = 2.1R + R = 3.1R
$$

$$
\gamma = \frac{C_{P,\text{mix}}}{C_{V,\text{mix}}} = \frac{3.1R}{2.1R} = \frac{31}{21} \approx 1.48
$$

**Answer:** $C_{V,\text{mix}} = 2.1R$ and $\gamma = \frac{31}{21} \approx 1.48$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Energy per degree of freedom | $E_{\text{dof}} = \frac{1}{2}KT$ | Average energy per mode per molecule ($\text{J}$); $K = 1.38 \times 10^{-23}\text{ J/K}$ |
| Average energy per molecule | $U_{\text{molecule}} = \frac{f}{2}KT$ | Total average energy for a molecule with $f$ degrees of freedom ($\text{J}$) |
| Internal energy ($n$ moles) | $U = \frac{f}{2}nRT$ | Total internal energy of $n$ moles of an ideal gas ($\text{J}$) |
| Molar heat capacity ($V$ const.) | $C_V = \frac{fR}{2}$ | Units: $\text{J mol}^{-1}\text{ K}^{-1}$ |
| Molar heat capacity ($P$ const.) | $C_P = \left(\frac{f}{2} + 1\right)R$ | Derived from $C_P = C_V + R$ ($\text{J mol}^{-1}\text{ K}^{-1}$) |
| Adiabatic index | $\gamma = 1 + \frac{2}{f}$ | Dimensionless ratio $\frac{C_P}{C_V}$ |

---

## Common Mistakes and JEE Traps

1. **Treating linear polyatomic molecules like $\text{CO}_2$ as non-linear ($f = 6$):**
   - **Wrong:** "$\text{CO}_2$ has 3 atoms, so it is polyatomic and has $f = 6$ at room temperature."
   - **Right:** $\text{CO}_2$ is a **linear** polyatomic molecule ($\text{O=C=O}$). Rotation along its bond axis is neglected, so it behaves like a diatomic molecule with $f = 5$ at ordinary temperature ($f = 7$ at high temperature).

2. **Counting only $1$ degree of freedom for a vibrational mode:**
   - **Wrong:** "Adding vibration increases $f$ by $1$, so a diatomic gas at high temperature has $f = 6$."
   - **Right:** A vibrational mode has both kinetic energy and potential energy, so it contributes **$2$ degrees of freedom**. Thus, at high temperature, a diatomic/linear gas has $f = 5 + 2 = 7$, and a non-linear polyatomic gas has $f = 6 + 2 = 8$.

3. **Forgetting to check the temperature regime:**
   - **Wrong:** Always plugging $f = 5$ for $\text{O}_2$ or $f = 6$ for $\text{H}_2\text{O}$ regardless of the problem statement.
   - **Right:** Always check whether the problem specifies *ordinary/low temperature* (vibrations neglected) or *high temperature* (vibrations included).

---

## Quick Check (Try It Yourself)

1. **Degrees of freedom of a linear molecule:** What is the number of degrees of freedom ($f$) of a $\text{CO}_2$ molecule at ordinary temperature, and why is rotation along its bond axis excluded?

<details>
<summary>Show Answer & Explanation</summary>

At ordinary temperature, $\text{CO}_2$ has $f = 5$ ($3$ translational $+ 2$ rotational). Because $\text{CO}_2$ is a linear molecule, all three atoms lie along the bond axis, so the moment of inertia about the bond axis is negligible and rotation along that axis is neglected.

</details>

2. **Energy per molecule at high temperature:** Express the average thermal energy of a single non-linear polyatomic gas molecule at high temperature in terms of $K$ and $T$.

<details>
<summary>Show Answer & Explanation</summary>

At high temperature, a non-linear polyatomic gas has $f = 3\text{ (translational)} + 3\text{ (rotational)} + 2\text{ (vibrational)} = 8$. By the Law of Equipartition of Energy:

$$U_{\text{molecule}} = f\left(\frac{1}{2}KT\right) = 8\left(\frac{1}{2}KT\right) = 4KT$$

</details>

3. **Translational share vs. total energy:** For a diatomic gas at ordinary temperature, what fraction of its total internal energy is translational kinetic energy?

<details>
<summary>Show Answer & Explanation</summary>

At ordinary temperature, a diatomic gas has $f = 5$, of which $3$ degrees of freedom are translational. Since each degree of freedom holds $\frac{1}{2}KT$, the translational fraction is:

$$
\frac{U_{\text{trans}}}{U_{\text{total}}} = \frac{3\left(\frac{1}{2}KT\right)}{5\left(\frac{1}{2}KT\right)} = \frac{3}{5} = 0.6
$$

</details>

