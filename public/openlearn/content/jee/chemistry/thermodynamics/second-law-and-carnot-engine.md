## Introduction

Every power plant, automobile engine, and steam turbine relies on the same fundamental idea: converting thermal energy into useful mechanical work. While the First Law of Thermodynamics tells us that energy is always conserved, it cannot tell us *how much* of that heat energy can actually be turned into work, or why a hot cup of coffee cools down on its own rather than heating up by drawing warmth from the room.

Think of a waterwheel placed in a river. The waterwheel can only spin and do useful work if water flows from a higher elevation to a lower elevation. Once the water reaches the bottom, it still exists (mass is conserved), but it can no longer turn the wheel. Heat engines work the same way: thermal energy must flow from a high-temperature region to a low-temperature region, and only a fraction of that flowing heat can be converted into ordered mechanical work.

Before diving into this lesson, you should be familiar with:
- The First Law of Thermodynamics ($\Delta U = q + w$) and the IUPAC sign convention (heat absorbed by the system $q > 0$; work done *by* the system $w < 0$).
- Ideal gas processes, especially reversible isothermal processes ($T = \text{constant}$) and reversible adiabatic processes ($q = 0$, $TV^{\gamma - 1} = \text{constant}$).
- The concept of cyclic processes, where all state functions return to their initial values ($\Delta U = 0$).

---

## Second Law of Thermodynamics: Engine Statements

The First Law of Thermodynamics tracks energy conservation, but it is silent about the natural direction of processes. The Second Law of Thermodynamics addresses this gap by distinguishing between **disordered energy** (heat) and **ordered energy** (work).

Because heat is disordered molecular motion and work is ordered motion, turning work completely into heat (for example, through friction) happens naturally. Turning heat *completely* into work in a cycle, however, would mean turning disorder into order on its own without any external intervention, which is impossible.

In terms of heat engines, the Second Law can be stated in three equivalent ways:

1. **No complete conversion of heat into work:** No cyclic engine is possible whose only effect is the complete conversion of heat into work without making any change in the surroundings on its own.
2. **Direction of spontaneous heat flow:** Heat cannot flow from a cold body to a hot body on its own without external intervention.
3. **Non-equivalence of heat and work:** Complete conversion of heat (taken from a single source) into work is not possible in a cyclic process, whereas complete conversion of work into heat is possible in a cyclic process.

---

## Heat Engine Fundamentals

To produce mechanical work continuously rather than in a one-time expansion, a device must return to its starting state over and over again. A **heat engine** is a device that operates continuously and cyclically without external help, absorbing heat from a high-temperature **source** (hot reservoir), converting part of it into work, and rejecting the remaining heat to a low-temperature **sink** (cold reservoir).

![Schematic diagram of a heat engine operating between a hot reservoir and a cold reservoir](assets/heat-engine-schematic.webp)
*Figure: Energy flow in a heat engine: heat Q_H enters from the hot reservoir at T_H, net work W is produced, and waste heat Q_C is rejected to the cold reservoir at T_C.*

```mermaid
flowchart TD
    H["Hot Reservoir (Source) at T_H"] -->|"Supplies heat Q_H"| E["Heat Engine (Cyclic Process)"]
    E -->|"Net work done by engine: W_by = Q_H - Q_C"| W["Useful Mechanical Work"]
    E -->|"Rejects waste heat Q_C"| C["Cold Reservoir (Sink) at T_C"]
```

### Why Cyclic Operation Is Required

If a gas simply expands once to push a piston, it stops as soon as it reaches the end of the cylinder. To keep producing work continuously, the engine must compress the gas back to its initial state and repeat the process. Because the engine returns to its initial state at the end of every cycle, the net change in every state function over one complete cycle is zero:

$$
\Delta U_{\text{cycle}} = 0
$$

### Energy Balance and Efficiency

Let $Q_H$ be the magnitude of heat absorbed by the engine from the hot reservoir at temperature $T_H$, and let $Q_C$ be the magnitude of heat rejected by the engine to the cold reservoir at temperature $T_C$ during one cycle. By energy conservation over a complete cycle ($\Delta U = 0$), the net work done *by* the engine per cycle, $W_{\text{by}}$ (also written $w_{\text{by}}$), equals the net heat absorbed:

$$
W_{\text{by}} = Q_H - Q_C
$$

The **thermal efficiency** ($\eta$) of a heat engine measures what fraction of the absorbed heat $Q_H$ is converted into useful work:

$$
\eta = \frac{W_{\text{by}}}{Q_H} = \frac{Q_H - Q_C}{Q_H} = 1 - \frac{Q_C}{Q_H}
$$

Because the Second Law forbids complete conversion of heat into work in a cycle ($Q_C > 0$), we always have $\eta < 1$ (or less than $100\%$).

### Degradation of Energy Quality

During the operation of a heat engine, heat is transferred from a high-temperature source to a low-temperature sink. Even though the total energy of the universe remains conserved, the **quality of energy is degraded** it becomes more disordered as the engine runs spontaneously.

---

## The Carnot Engine and Its Four-Step Cycle

Since real engines suffer from friction and rapid, irreversible changes, Sadi Carnot imagined an ideal, **hypothetical reversible engine** now called a **Carnot engine** to find the theoretical upper limit on efficiency.

![Pressure-volume diagram of the four-step reversible Carnot cycle](assets/carnot-cycle-pv.webp)
*Figure: The Carnot cycle on a P-V diagram showing two reversible isotherms (at T_H and T_C) connected by two reversible adiabats.*

Why does reversibility maximize efficiency? During expansion (the work-producing stroke), a reversible process extracts the **maximum possible work**. During compression (the work-requiring stroke), a reversible process requires the **minimum possible work**. Combining maximum work output with minimum work input means **no engine operating between the same two temperatures can be more efficient than a Carnot engine**.

Using an ideal gas as the working substance, the Carnot cycle consists of four reversible steps plotted on a $P$-$V$ diagram:

| Step | Process Name | Initial State | Final State | Heat / Work Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **Step 1** | Reversible isothermal expansion | $(P_1, V_1, T_H)$ | $(P_2, V_2, T_H)$ | Absorbs $Q_H$ at $T_H$; gas expands and does work |
| **Step 2** | Reversible adiabatic expansion | $(P_2, V_2, T_H)$ | $(P_3, V_3, T_C)$ | No heat exchange ($q = 0$); temperature drops from $T_H$ to $T_C$ |
| **Step 3** | Reversible isothermal compression | $(P_3, V_3, T_C)$ | $(P_4, V_4, T_C)$ | Rejects $Q_C$ at $T_C$; work is done on the gas |
| **Step 4** | Reversible adiabatic compression | $(P_4, V_4, T_C)$ | $(P_1, V_1, T_H)$ | No heat exchange ($q = 0$); temperature rises from $T_C$ to $T_H$ |

---

## Mathematical Derivation of Carnot Efficiency

Let us derive the efficiency of a Carnot engine using $n$ moles of an ideal gas as the working substance, following the IUPAC sign convention where work done *by* the system is negative ($w < 0$) and work done *on* the system is positive ($w > 0$).

### Step 1: Cyclic Energy Condition

Because the Carnot engine operates in a closed cycle, $\Delta U_{\text{cycle}} = 0$. By the First Law of Thermodynamics:

$$
Q_{\text{NET}} + w_{\text{NET}} = 0 \implies Q_{\text{NET}} = -w_{\text{NET}}
$$

Here, the total work $w_{\text{NET}}$ is the sum of the work in each of the four reversible steps:

$$
w_{\text{NET}} = w_{12} + w_{23} + w_{34} + w_{41}
$$

### Step 2: Work in Each Individual Step

For a reversible isothermal process on an ideal gas, $w = -nRT \ln(V_f / V_i)$. For a reversible adiabatic process ($q = 0$), $w = \Delta U = nC_V \Delta T$. Applying these to the four steps gives:

### Work in Reversible Isothermal Expansion ($1 \to 2$)

$$
w_{12} = -nRT_H \ln\left(\frac{V_2}{V_1}\right)
$$

Since $\Delta U_{12} = 0$, the heat absorbed from the hot reservoir is $q_H = -w_{12} = nRT_H \ln(V_2 / V_1)$.

### Work in Reversible Adiabatic Expansion ($2 \to 3$)

$$
w_{23} = nC_V(T_C - T_H)
$$

### Work in Reversible Isothermal Compression ($3 \to 4$)

$$
w_{34} = -nRT_C \ln\left(\frac{V_4}{V_3}\right)
$$

### Work in Reversible Adiabatic Compression ($4 \to 1$)

$$
w_{41} = nC_V(T_H - T_C) = -nC_V(T_C - T_H)
$$

Notice that $w_{23}$ and $w_{41}$ have equal magnitudes and opposite signs, so they cancel each other out when added:

$$
w_{23} + w_{41} = nC_V(T_C - T_H) + nC_V(T_H - T_C) = 0
$$

### Step 3: Relating the Volume Ratios via Adiabatic Equations

Processes $2 \to 3$ and $4 \to 1$ are both reversible adiabatic processes, so both obey $TV^{\gamma - 1} = \text{constant}$:

For process $2 \to 3$ (from $T_H, V_2$ to $T_C, V_3$):

$$
T_H V_2^{\gamma - 1} = T_C V_3^{\gamma - 1}
$$

For process $4 \to 1$ (from $T_C, V_4$ to $T_H, V_1$):

$$
T_H V_1^{\gamma - 1} = T_C V_4^{\gamma - 1}
$$

Dividing the first adiabatic equation by the second eliminates $T_H$ and $T_C$:

$$
\frac{T_H V_2^{\gamma - 1}}{T_H V_1^{\gamma - 1}} = \frac{T_C V_3^{\gamma - 1}}{T_C V_4^{\gamma - 1}} \implies \left(\frac{V_2}{V_1}\right)^{\gamma - 1} = \left(\frac{V_3}{V_4}\right)^{\gamma - 1}
$$

Taking the $(\gamma - 1)$-th root on both sides yields the key geometric link between the expansion and compression ratios:

$$
\frac{V_2}{V_1} = \frac{V_3}{V_4} \quad \text{or equivalently} \quad \frac{V_4}{V_3} = \frac{V_1}{V_2}
$$

### Step 4: Net Work and Final Efficiency

Substituting $\frac{V_4}{V_3} = \frac{V_1}{V_2}$ into $w_{34}$ and adding all four work terms:

$$
w_{\text{NET}} = -nRT_H \ln\left(\frac{V_2}{V_1}\right) + nC_V(T_C - T_H) - nRT_C \ln\left(\frac{V_1}{V_2}\right) + nC_V(T_H - T_C)
$$

Using $\ln(V_1 / V_2) = -\ln(V_2 / V_1)$ and cancelling the adiabatic work terms:

$$
w_{\text{NET}} = -nRT_H \ln\left(\frac{V_2}{V_1}\right) + nRT_C \ln\left(\frac{V_2}{V_1}\right)
$$

Factoring out $-nR \ln(V_2 / V_1)$ gives:

$$
w_{\text{NET}} = -nR(T_H - T_C)\ln\left(\frac{V_2}{V_1}\right) = nR(T_C - T_H)\ln\left(\frac{V_2}{V_1}\right)
$$

Since $V_2 > V_1$ and $T_H > T_C$, $w_{\text{NET}}$ is negative, meaning net work is done *by* the engine ($W_{\text{by}} = -w_{\text{NET}}$).

Now, the efficiency $\eta$ is the ratio of net work done by the engine ($-w_{\text{NET}}$) to the heat absorbed at the hot reservoir ($Q_H = nRT_H \ln(V_2 / V_1)$):

$$
\eta = \frac{-w_{\text{NET}}}{Q_H} = \frac{nR(T_H - T_C)\ln(V_2 / V_1)}{nRT_H \ln(V_2 / V_1)}
$$

Cancelling $nR \ln(V_2 / V_1)$ from numerator and denominator gives the Carnot efficiency formula:

$$
\eta = \frac{T_H - T_C}{T_H} = 1 - \frac{T_C}{T_H}
$$

### Independence of the Working Substance

Notice that $n$, $R$, $C_V$, $\gamma$, and the volumes all cancelled out. The efficiency of a Carnot engine depends **only** on the absolute temperatures of the source ($T_H$) and the sink ($T_C$). Even if the working substance is changed for instance, replacing an ideal gas with a real gas the efficiency of the Carnot engine remains completely unaffected.

---

## Progressive Worked Examples

### Example 1: Basic Heat Engine Efficiency and Heat Rejection

A heat engine absorbs $2000\text{ J}$ of heat from a hot reservoir per cycle and performs $600\text{ J}$ of useful work per cycle. Calculate the heat rejected to the cold reservoir and the thermal efficiency of the engine.

**Idea / Strategy:** Use the cyclic energy balance $W_{\text{by}} = Q_H - Q_C$ to find the rejected heat $Q_C$, then compute the efficiency $\eta = W_{\text{by}} / Q_H$.

1. Identify the given quantities:
   - Heat absorbed from source: $Q_H = 2000\text{ J}$
   - Work done by engine per cycle: $W_{\text{by}} = 600\text{ J}$

2. Find the heat rejected to the sink ($Q_C$):

$$
Q_C = Q_H - W_{\text{by}} = 2000\text{ J} - 600\text{ J} = 1400\text{ J}
$$

3. Calculate the thermal efficiency ($\eta$):

$$
\eta = \frac{W_{\text{by}}}{Q_H} = \frac{600\text{ J}}{2000\text{ J}} = 0.30 \quad (30\%)
$$

The engine rejects $1400\text{ J}$ of heat to the sink per cycle and operates at $30\%$ efficiency.

---

### Example 2: Carnot Engine Operating Between Celsius Temperatures

A Carnot engine operates between a hot reservoir at $327^\circ\text{C}$ and a cold reservoir at $27^\circ\text{C}$. If it absorbs $800\text{ J}$ of heat from the hot reservoir in each cycle, find its maximum possible efficiency, the work done per cycle, and the heat rejected to the cold reservoir.

**Idea / Strategy:** Always convert temperatures to Kelvin ($T(\text{K}) = t(^\circ\text{C}) + 273$) before applying $\eta = 1 - T_C / T_H$. Then use $\eta = W_{\text{by}} / Q_H$ and $Q_C = Q_H - W_{\text{by}}$.

1. Convert temperatures to Kelvin:
   - $T_H = 327 + 273 = 600\text{ K}$
   - $T_C = 27 + 273 = 300\text{ K}$

2. Compute the Carnot efficiency:

$$
\eta = \frac{T_H - T_C}{T_H} = \frac{600 - 300}{600} = \frac{300}{600} = 0.50 \quad (50\%)
$$

3. Calculate the work done per cycle ($W_{\text{by}}$):

$$
W_{\text{by}} = \eta Q_H = 0.50 \times 800\text{ J} = 400\text{ J}
$$

4. Calculate the heat rejected to the sink ($Q_C$):

$$
Q_C = Q_H - W_{\text{by}} = 800\text{ J} - 400\text{ J} = 400\text{ J}
$$

---

### Example 3: Connecting Step Volumes and Net Work in a Carnot Cycle

An ideal gas Carnot engine operates between $T_H = 500\text{ K}$ and $T_C = 300\text{ K}$ using $n = 2\text{ mol}$ of gas. During the isothermal expansion at $T_H$, the volume doubles ($V_2 / V_1 = 2$). Using $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$ and $\ln 2 \approx 0.693$, calculate:
(a) the volume ratio $V_3 / V_4$ during the isothermal compression at $T_C$, and
(b) the net work $w_{\text{NET}}$ and the efficiency $\eta$.

**Idea / Strategy:** Use the adiabatic volume-ratio identity $V_3 / V_4 = V_2 / V_1$ for part (a), and apply the derived Carnot net-work formula $w_{\text{NET}} = -nR(T_H - T_C)\ln(V_2 / V_1)$ for part (b).

1. For part (a), from the two reversible adiabatic steps:

$$
\frac{V_3}{V_4} = \frac{V_2}{V_1} = 2
$$

2. For part (b), calculate the net work $w_{\text{NET}}$:

$$
w_{\text{NET}} = -nR(T_H - T_C)\ln\left(\frac{V_2}{V_1}\right)
$$

$$
w_{\text{NET}} = -(2)(8.314)(500 - 300)\ln 2 \approx -2 \times 8.314 \times 200 \times 0.693 \approx -2304.6\text{ J}
$$

The negative sign confirms that $2304.6\text{ J}$ of work is done *by* the engine per cycle ($W_{\text{by}} = 2304.6\text{ J}$).

3. Verify the efficiency $\eta$:

$$
\eta = \frac{T_H - T_C}{T_H} = \frac{500 - 300}{500} = 0.40 \quad (40\%)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Net work per cycle** | $W_{\text{by}} = Q_H - Q_C$ | Work output per cycle ($\text{J}$); $Q_H > Q_C > 0$ |
| **General engine efficiency** | $\eta = \frac{Q_H - Q_C}{Q_H} = \frac{W_{\text{by}}}{Q_H}$ | Dimensionless fraction (or $\%$); always $< 1$ |
| **Cyclic First Law** | $Q_{\text{NET}} = -w_{\text{NET}}$ | Since $\Delta U_{\text{cycle}} = 0$ ($\text{J}$) |
| **Isothermal work (Step 1)** | $w_{12} = -nRT_H \ln(V_2 / V_1)$ | IUPAC work in reversible expansion ($\text{J}$) |
| **Adiabatic work (Steps 2 & 4)** | $w_{23} = nC_V(T_C - T_H) = -w_{41}$ | Sum $w_{23} + w_{41} = 0$ ($\text{J}$) |
| **Adiabatic volume ratio** | $\frac{V_2}{V_1} = \frac{V_3}{V_4}$ | From $T_H V_2^{\gamma - 1} = T_C V_3^{\gamma - 1}$ and $T_H V_1^{\gamma - 1} = T_C V_4^{\gamma - 1}$ |
| **Carnot net work** | $w_{\text{NET}} = -nR(T_H - T_C)\ln\left(\frac{V_2}{V_1}\right)$ | Net IUPAC work per cycle ($\text{J}$) |
| **Carnot efficiency** | $\eta = \frac{T_H - T_C}{T_H} = 1 - \frac{T_C}{T_H}$ | Maximum efficiency; $T_H, T_C$ in Kelvin ($\text{K}$) |

---

## Common Mistakes and JEE Traps

1. **Using Celsius instead of Kelvin in $\eta = 1 - T_C / T_H$:**
   - **Wrong:** Plugging $T_H = 100^\circ\text{C}$ and $T_C = 25^\circ\text{C}$ directly to get $\eta = 1 - 25/100 = 0.75$.
   - **Right:** Always convert to absolute temperature in Kelvin ($T_H = 373\text{ K}$, $T_C = 298\text{ K}$) to get $\eta = 1 - 298/373 \approx 0.201$.

2. **Assuming efficiency changes when switching from an ideal gas to a real gas:**
   - **Wrong:** Thinking a Carnot engine using a real gas or a different $\gamma$ will have a different efficiency between the same $T_H$ and $T_C$.
   - **Right:** Carnot efficiency depends *only* on $T_H$ and $T_C$. Replacing an ideal gas with a real gas leaves $\eta$ unchanged.

3. **Claiming a real or irreversible engine can beat or equal Carnot efficiency:**
   - **Wrong:** Believing an engine that skips waste heat rejection ($Q_C = 0$) or runs irreversibly can achieve $\eta = 100\%$ or exceed $(T_H - T_C)/T_H$.
   - **Right:** By the Second Law, no cyclic engine can convert all absorbed heat into work ($Q_C > 0$), and no engine can be more efficient than a reversible Carnot engine operating between the same two reservoirs.

---

## Quick Check (Try It Yourself)

1. Can a cyclic heat engine absorb $500\text{ J}$ of heat from a single hot reservoir and convert all $500\text{ J}$ into work without rejecting any heat to a cold sink? Explain using the Second Law.

<details>
<summary>Show Answer & Explanation</summary>

No. By the Second Law of Thermodynamics, complete conversion of heat (taken from a single source) into work is impossible in a cyclic process. Heat is a disordered form of energy whereas work is an ordered form of energy, so turning heat completely into work on its own would mean converting disorder into order without external intervention. Some heat $Q_C > 0$ must always be rejected to a cold sink.

</details>

2. A Carnot engine has an efficiency of $40\%$ when its cold reservoir is at $300\text{ K}$. What is the temperature of the hot reservoir $T_H$?

<details>
<summary>Show Answer & Explanation</summary>

Using the Carnot efficiency formula with $\eta = 0.40$ and $T_C = 300\text{ K}$:

$$
\eta = 1 - \frac{T_C}{T_H} \implies 0.40 = 1 - \frac{300}{T_H}
$$

$$
\frac{300}{T_H} = 0.60 \implies T_H = \frac{300}{0.60} = 500\text{ K}
$$

</details>

3. In a Carnot cycle using an ideal gas, why do the two adiabatic work terms $w_{23}$ and $w_{41}$ not appear in the final expression for $w_{\text{NET}}$?

<details>
<summary>Show Answer & Explanation</summary>

For a reversible adiabatic process on an ideal gas, $w = nC_V \Delta T$. In step 2 (adiabatic expansion), the temperature changes from $T_H$ to $T_C$, so $w_{23} = nC_V(T_C - T_H)$. In step 4 (adiabatic compression), the temperature changes back from $T_C$ to $T_H$, so $w_{41} = nC_V(T_H - T_C) = -nC_V(T_C - T_H)$. Since they are equal in magnitude and opposite in sign, $w_{23} + w_{41} = 0$.

</details>

