## Introduction

When you heat a gas, two things can happen at once: its temperature can rise, and it can push outward to expand its container. Trying to track both pressure and volume changing simultaneously can get messy, so physicists and engineers simplify real-world devices by studying **standard thermodynamic processes** where one key variable is held constant.

Think of two everyday kitchen scenarios:
- **A sealed pressure cooker (before the whistle blows):** The metal pot is rigid, so the volume of trapped steam cannot change. Every bit of heat you add goes straight into raising the internal energy and pressure of the gas inside. That is an **isochoric process** (constant volume).
- **A weighted piston or a loose lid resting on a boiling pot:** The lid is free to rise as the gas inside heats up, keeping the pressure inside balanced with the constant atmospheric pressure (plus the weight of the lid). Here, part of the heat raises the temperature, and the rest does mechanical work by lifting the lid. That is an **isobaric process** (constant pressure).

Before diving in, make sure you are comfortable with:
- The **ideal gas equation**, $PV = nRT$
- The **First Law of Thermodynamics**, $\Delta Q = \Delta U + \Delta W$ (or in differential form, $dQ = dU + dW$)
- **Internal energy** of an ideal gas, $\Delta U = n C_V \Delta T$, which depends only on temperature change for any process

---

## Isochoric Process

An **isochoric process** is a thermodynamic process in which the **volume** of the gaseous system remains constant throughout:

$$
V = \text{constant} \implies dV = 0
$$

### Work Done, Heat, and Internal Energy

Because the boundaries of the container do not move, the gas neither pushes a piston outward nor gets compressed. Let us trace what happens to work, internal energy, and heat step by step.

First, recall the definition of mechanical work done by a gas:

$$
dW = P\,dV
$$

Since the volume does not change ($dV = 0$), the infinitesimal work is zero, and the total work done over the entire process is:

$$
\Delta W = \int P\,dV = 0
$$

Next, apply the First Law of Thermodynamics:

$$
\Delta Q = \Delta U + \Delta W
$$

Substituting $\Delta W = 0$ gives:

$$
\Delta Q = \Delta U
$$

For any ideal gas, the change in internal energy is always $\Delta U = n C_V \Delta T$. Therefore, in an isochoric process, **all** the heat added to or removed from the gas goes directly into changing its internal energy:

$$
\Delta Q = \Delta U = n C_V \Delta T
$$

where $n$ is the number of moles, $\Delta T = T_f - T_i$, and $C_V$ is the molar heat capacity at constant volume.

### Molar Heat Capacity in an Isochoric Process

For any gas process, heat transfer is written as $dQ = n C\,dT$, where $C$ is the molar heat capacity for that specific process. Because $\Delta Q = n C_V \Delta T$ at constant volume, the molar heat capacity of an ideal gas in an isochoric process is simply $C_V$:

$$
C = C_V = \frac{R}{\gamma - 1}
$$

where $R$ is the universal gas constant and $\gamma = \frac{C_P}{C_V}$ is the adiabatic index of the gas.

### Graphical Plots for an Isochoric Process

How does an isochoric process look on standard thermodynamic graphs? Using the ideal gas law $PV = nRT$ with $V = \text{constant}$:

![Vertical line on a pressure-volume diagram representing an isochoric process](assets/isochoric-pv-diagram.webp)
*Figure: An isochoric process appears as a vertical line on a P-V diagram because volume remains constant while pressure changes.*

$$
P = \left(\frac{nR}{V}\right) T \implies P \propto T
$$

- **On a $P$-$V$ diagram:** Because $V$ is fixed while $P$ changes from an initial state $i$ to a final state $f$, the process is a **vertical straight line** parallel to the pressure axis. An upward arrow ($i \to f$) represents isochoric heating (pressure rises), while a downward arrow represents isochoric cooling (pressure drops). Because the line has zero width along the $V$-axis, the area under the curve is zero, confirming $\Delta W = 0$.
- **On a $P$-$T$ diagram:** Since $P \propto T$, the process follows a **straight line passing through the origin** (when extrapolated) with slope $\frac{nR}{V}$.

---

## Isobaric Process

An **isobaric process** is a thermodynamic process in which the **pressure** of the gaseous system remains constant throughout:

$$
P = \text{constant} \implies dP = 0
$$

### Work Done in an Isobaric Process

Unlike an isochoric process, a gas heated at constant pressure must expand to keep its pressure from rising so it **does work** on its surroundings. Let us derive the work formula step by step.

![Horizontal line on a pressure-volume diagram with shaded rectangular area under the curve representing work done](content/jee/chemistry/thermodynamics/assets/isobaric-pv.webp)
*Figure: An isobaric process appears as a horizontal line on a P-V diagram; the shaded rectangular area under the line equals the work done by the gas.*

Starting from the integral definition of work:

$$
\Delta W = \int_{V_i}^{V_f} P\,dV
$$

Because $P$ is constant, it pulls straight out of the integral:

$$
\Delta W = P \int_{V_i}^{V_f} dV = P(V_f - V_i) = P \Delta V
$$

We can also express this in terms of temperature using the ideal gas equation $PV = nRT$. Taking the differential of both sides gives:

$$
P\,dV + V\,dP = nR\,dT
$$

Since pressure is constant ($dP = 0$), the $V\,dP$ term vanishes:

$$
P\,dV = nR\,dT
$$

Since $dW = P\,dV$, this gives $dW = nR\,dT$. Integrating from the initial temperature $T_i$ to the final temperature $T_f$:

$$
\Delta W = P \Delta V = nR \Delta T
$$

### Molar Heat Capacity at Constant Pressure ($C_P$)

When you supply heat $(dQ)_P = n C_P dT$ to a gas at constant pressure, that heat has two jobs to do: raise the internal energy ($dU$) and push the piston outward ($dW$). By the First Law of Thermodynamics:

$$
(dQ)_P = dU + dW
$$

Substitute $(dQ)_P = n C_P dT$, $dU = n C_V dT$, and $dW = P\,dV = nR\,dT$:

$$
n C_P dT = n C_V dT + nR\,dT
$$

Dividing both sides by $n\,dT$ gives Mayer's relation:

$$
C = C_P = C_V + R
$$

Notice why $C_P$ is always greater than $C_V$: at constant pressure, you must supply extra energy ($R$ per mole per kelvin) to perform expansion work, in addition to raising the gas's internal energy. Using $C_V = \frac{R}{\gamma - 1}$, we also have:

$$
C_P = \frac{\gamma R}{\gamma - 1}
$$

### Graphical Plots for an Isobaric Process

Using $P = \text{constant}$ and $PV = nRT$:

- **On a $P$-$V$ diagram:** The process is a **horizontal straight line** parallel to the volume axis. Moving from left to right ($V_f > V_i$) is isobaric expansion ($\Delta W > 0$); moving from right to left ($V_f < V_i$) is isobaric compression ($\Delta W < 0$). The rectangular area under this horizontal line equals $P \Delta V = \Delta W$.
- **On a $P$-$T$ diagram:** The process is also a **horizontal straight line** parallel to the temperature axis, since $P$ stays fixed while $T$ changes.
- **On a $V$-$T$ diagram:** Rearranging the ideal gas equation gives:

$$
V = \left(\frac{nR}{P}\right) T
$$

This is the equation of a **straight line passing through the origin** (when extrapolated to $T = 0\text{ K}$), with:

$$
\text{slope} = \frac{nR}{P}
$$

Because $R$ is a universal constant, the slope is directly proportional to $\frac{n}{P}$:

$$
\text{slope} \propto \frac{n}{P}
$$

### Comparing Two Isobaric $V$-$T$ Lines

Suppose two isobaric processes, Line 1 and Line 2, are plotted on the same $V$-$T$ diagram, and Line 1 is **steeper** than Line 2 ($\text{slope}_1 > \text{slope}_2$). Using $\text{slope} \propto \frac{n}{P}$, we can compare their pressures or mole numbers:

- **Case 1: Same number of moles ($n_1 = n_2$):** Since $\text{slope} \propto \frac{1}{P}$, a steeper line corresponds to a **lower** pressure. Therefore, $\text{slope}_1 > \text{slope}_2 \implies P_1 < P_2$.
- **Case 2: Same pressure ($P_1 = P_2$):** Since $\text{slope} \propto n$, a steeper line corresponds to a **larger** number of moles. Therefore, $\text{slope}_1 > \text{slope}_2 \implies n_1 > n_2$.

| Comparison Condition | Slope Relation ($\text{slope}_1 > \text{slope}_2$) | Physical Conclusion |
| --- | --- | --- |
| $n_1 = n_2$ (equal moles) | $\frac{n_1 R}{P_1} > \frac{n_2 R}{P_2}$ | $P_1 < P_2$ (steeper line has lower pressure) |
| $P_1 = P_2$ (equal pressure) | $\frac{n_1 R}{P_1} > \frac{n_2 R}{P_2}$ | $n_1 > n_2$ (steeper line has more moles) |

---

## Progressive Worked Examples

### Example 1: Isochoric Heating and Pressure Change

A rigid sealed cylinder contains $2\text{ mol}$ of a monatomic ideal gas ($\gamma = \frac{5}{3}$) initially at pressure $P_i = 1\text{ atm}$ and temperature $T_i = 300\text{ K}$. The gas is heated until its temperature reaches $T_f = 450\text{ K}$. Find: (a) the final pressure $P_f$, (b) the work done $\Delta W$, and (c) the heat supplied $\Delta Q$ (take $R = 8.31\text{ J mol}^{-1}\text{ K}^{-1}$).

**Idea / Strategy:** A rigid container means constant volume ($V = \text{constant}$), so the process is isochoric. Use $P \propto T$ for the final pressure, $\Delta W = 0$ for work, and $\Delta Q = \Delta U = n C_V \Delta T$ with $C_V = \frac{R}{\gamma - 1}$ for heat.

1. **Find the final pressure:** At constant volume, $\frac{P_f}{P_i} = \frac{T_f}{T_i}$.

$$
P_f = P_i \left(\frac{T_f}{T_i}\right) = 1\text{ atm} \times \frac{450\text{ K}}{300\text{ K}} = 1.5\text{ atm}
$$

2. **Find the work done:** Since volume is constant, $dV = 0$, so:

$$
\Delta W = 0\text{ J}
$$

3. **Find the heat supplied:** First calculate $C_V$:

$$
C_V = \frac{R}{\gamma - 1} = \frac{R}{\frac{5}{3} - 1} = \frac{3}{2} R
$$

Now compute $\Delta Q = \Delta U = n C_V \Delta T$:

$$
\Delta Q = 2\text{ mol} \times \left(\frac{3}{2} R\right) \times (450\text{ K} - 300\text{ K}) = 3 R \times 150\text{ K} = 450 R
$$

Substituting $R = 8.31\text{ J mol}^{-1}\text{ K}^{-1}$:

$$
\Delta Q = 450 \times 8.31\text{ J} = 3739.5\text{ J}
$$

---

### Example 2: Isobaric Expansion and Energy Partition

Two moles of a diatomic ideal gas ($C_V = \frac{5}{2} R$) are kept in a cylinder with a freely moving piston at constant pressure. The gas is heated from $T_i = 300\text{ K}$ to $T_f = 400\text{ K}$. Calculate $\Delta W$, $\Delta U$, and $\Delta Q$ in terms of $R$.

**Idea / Strategy:** Constant pressure means an isobaric process. Compute work directly from $\Delta W = nR \Delta T$, internal energy change from $\Delta U = n C_V \Delta T$, and heat from $\Delta Q = n C_P \Delta T$ using $C_P = C_V + R$.

1. **Calculate the temperature change:**

$$
\Delta T = T_f - T_i = 400\text{ K} - 300\text{ K} = 100\text{ K}
$$

2. **Calculate the work done by the gas:**

$$
\Delta W = nR \Delta T = 2 \times R \times 100 = 200 R
$$

3. **Calculate the change in internal energy:**

$$
\Delta U = n C_V \Delta T = 2 \times \left(\frac{5}{2} R\right) \times 100 = 500 R
$$

4. **Calculate the heat absorbed:** First find $C_P = C_V + R = \frac{5}{2} R + R = \frac{7}{2} R$. Then:

$$
\Delta Q = n C_P \Delta T = 2 \times \left(\frac{7}{2} R\right) \times 100 = 700 R
$$

As a quick check against the First Law: $\Delta U + \Delta W = 500 R + 200 R = 700 R = \Delta Q$.

---

### Example 3: Comparing Isobaric $V$-$T$ Lines

Two isobaric processes, Line 1 and Line 2, are plotted on a $V$-$T$ diagram (with $V$ on the vertical axis and $T$ in kelvin on the horizontal axis). Both lines pass through the origin when extrapolated. Line 1 has a slope of $6.0 \times 10^{-4}\text{ m}^3\text{ K}^{-1}$ and Line 2 has a slope of $3.0 \times 10^{-4}\text{ m}^3\text{ K}^{-1}$.
(a) If both gases have the same number of moles ($n_1 = n_2$), find the ratio $\frac{P_2}{P_1}$.
(b) If both gases are at the same pressure ($P_1 = P_2$), find the ratio $\frac{n_1}{n_2}$.

**Idea / Strategy:** Use the isobaric $V$-$T$ slope formula $\text{slope} = \frac{nR}{P}$ and take ratios of the two lines under each given condition.

1. **Relate slope to $n$ and $P$:**

$$
\text{slope}_1 = \frac{n_1 R}{P_1}, \qquad \text{slope}_2 = \frac{n_2 R}{P_2}
$$

2. **Solve part (a) when $n_1 = n_2$:** Dividing the two slopes gives:

$$
\frac{\text{slope}_1}{\text{slope}_2} = \frac{P_2}{P_1}
$$

Substituting the given slopes:

$$
\frac{P_2}{P_1} = \frac{6.0 \times 10^{-4}}{3.0 \times 10^{-4}} = 2 \implies P_1 < P_2
$$

3. **Solve part (b) when $P_1 = P_2$:** Dividing the two slopes gives:

$$
\frac{\text{slope}_1}{\text{slope}_2} = \frac{n_1}{n_2}
$$

Substituting the given slopes:

$$
\frac{n_1}{n_2} = \frac{6.0 \times 10^{-4}}{3.0 \times 10^{-4}} = 2 \implies n_1 > n_2
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Isochoric condition | $V = \text{constant}$, $dV = 0$ | Volume does not change ($\text{m}^3$) |
| Isochoric work done | $\Delta W = 0$ | Zero mechanical work ($\text{J}$) |
| Isochoric heat & internal energy | $\Delta Q = \Delta U = n C_V \Delta T$ | All heat changes internal energy ($\text{J}$) |
| Isochoric molar heat capacity | $C = C_V = \frac{R}{\gamma - 1}$ | Molar heat capacity at constant $V$ ($\text{J mol}^{-1}\text{ K}^{-1}$) |
| Isobaric condition | $P = \text{constant}$, $dP = 0$ | Pressure does not change ($\text{Pa}$) |
| Isobaric work done | $\Delta W = \int P\,dV = P \Delta V = nR \Delta T$ | Work done by/on gas ($\text{J}$) |
| Isobaric molar heat capacity | $C = C_P = C_V + R = \frac{\gamma R}{\gamma - 1}$ | Molar heat capacity at constant $P$ ($\text{J mol}^{-1}\text{ K}^{-1}$) |
| Isobaric $V$-$T$ slope | $\text{slope} = \frac{nR}{P} \propto \frac{n}{P}$ | Slope of $V$ vs. $T$ line ($\text{m}^3\text{ K}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Using $\Delta Q = n C_V \Delta T$ for every process:**
   - **Wrong:** Thinking $\Delta Q = n C_V \Delta T$ works for isobaric heating too.
   - **Right:** $\Delta U = n C_V \Delta T$ holds for *all* ideal gas processes, but $\Delta Q = n C_V \Delta T$ holds **only** when $\Delta W = 0$ (isochoric). At constant pressure, use $\Delta Q = n C_P \Delta T$.

2. **Thinking a steeper $V$-$T$ line means higher pressure:**
   - **Wrong:** Assuming $\text{slope}_1 > \text{slope}_2$ on a $V$-$T$ graph implies $P_1 > P_2$.
   - **Right:** Since $\text{slope} = \frac{nR}{P}$, pressure is in the **denominator**. For equal moles ($n_1 = n_2$), a steeper $V$-$T$ line means **lower** pressure ($P_1 < P_2$). (It is only on a $P$-$T$ isochoric graph that steeper slope means smaller volume, since $\text{slope} = \frac{nR}{V}$.)

3. **Plugging Celsius temperatures into $P \propto T$ or $V \propto T$:**
   - **Wrong:** Writing $\frac{V_2}{V_1} = \frac{100\,^\circ\text{C}}{50\,^\circ\text{C}} = 2$.
   - **Right:** Always convert temperatures to **kelvin** ($T\text{ (K)} = T\text{ (}^\circ\text{C)} + 273.15$) when using ratios like $\frac{P_f}{P_i} = \frac{T_f}{T_i}$ or $\frac{V_f}{V_i} = \frac{T_f}{T_i}$. Only temperature *differences* $\Delta T$ have the same numerical value in Celsius and kelvin.

---

## Quick Check (Try It Yourself)

1. An ideal gas is cooled at constant volume from $600\text{ K}$ to $300\text{ K}$. If its initial pressure was $4\text{ atm}$, what is its final pressure and how much work is done by the gas?

<details>
<summary>Show Answer & Explanation</summary>

At constant volume ($V = \text{constant}$), the ideal gas law gives $P \propto T$, so:

$$P_f = P_i \left(\frac{T_f}{T_i}\right) = 4\text{ atm} \times \frac{300\text{ K}}{600\text{ K}} = 2\text{ atm}$$

Because the volume does not change ($dV = 0$), the work done is $\Delta W = 0$.

</details>

2. One mole of a monatomic ideal gas ($C_V = \frac{3}{2} R$) expands isobarically, doing $150\text{ J}$ of work. How much heat was supplied to the gas?

<details>
<summary>Show Answer & Explanation</summary>

In an isobaric process, $\Delta W = nR \Delta T = 150\text{ J}$. Since $n = 1$, we have $R \Delta T = 150\text{ J}$.

For a monatomic gas, $C_P = C_V + R = \frac{3}{2} R + R = \frac{5}{2} R$. Therefore, the heat supplied is:

$$
\Delta Q = n C_P \Delta T = 1 \times \left(\frac{5}{2} R\right) \Delta T = \frac{5}{2} (R \Delta T) = \frac{5}{2} (150\text{ J}) = 375\text{ J}
$$

</details>

3. On a $V$-$T$ diagram, two isobaric lines 1 and 2 have the same pressure ($P_1 = P_2$). Line 2 has a smaller slope than Line 1. Which sample has more moles of gas?

<details>
<summary>Show Answer & Explanation</summary>

On a $V$-$T$ diagram, $\text{slope} = \frac{nR}{P}$. When $P_1 = P_2$, $\text{slope} \propto n$. Since Line 1 has the larger slope, sample 1 has more moles of gas ($n_1 > n_2$).

</details>

