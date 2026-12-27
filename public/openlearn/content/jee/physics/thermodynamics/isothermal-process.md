## Introduction

Imagine pumping air slowly into a bicycle tire while the metal barrel sits in a large bucket of water, or a gas expanding inside a cylinder whose conducting walls are kept in contact with a constant-temperature bath. Whenever heat can flow freely between a gas and a large thermal reservoir, any tendency for the gas to warm up during compression or cool down during expansion is immediately balanced by heat exchange with the surroundings. As a result, the temperature of the gas stays constant throughout the entire transformation.

Understanding this **isothermal process** is essential in thermodynamics because it shows how heat energy can be converted directly into mechanical work (or vice versa) without changing the internal energy of an ideal gas. It also forms a core building block of thermodynamic cycles.

**Prerequisites:** Before starting, you should be familiar with the ideal gas equation ($PV = nRT$), the differential definition of mechanical work ($dW = P\,dV$), and the First Law of Thermodynamics ($\Delta Q = \Delta U + W$).

---

## What Is an Isothermal Process?

An **isothermal process** is a thermodynamic process in which the temperature of the gaseous system remains constant throughout the entire process:

$$
T = \text{constant}
$$

Because temperature does not change, $dT = 0$ at every step, and the initial and final temperatures are equal ($T_i = T_f$).

### The Process Equation

For $n$ moles of an ideal gas, the equation of state is $PV = nRT$. Since $n$, $R$, and $T$ are all constant during an isothermal process, their product is a single constant $K = nRT$. This gives the **isothermal process equation**:

$$
PV = K
$$

Equivalently, between any initial state $(P_i, V_i)$ and final state $(P_f, V_f)$ on the same isotherm, we have:

$$
P_i V_i = P_f V_f = K
$$

In terms of gas density $\rho$, since $P = \frac{\rho R T}{M}$ (where $M$ is molar mass), keeping $T$ constant means $P = K' \rho$ where $K' = \frac{RT}{M}$ is constant. Therefore, a straight line passing through the origin on a $P$-$\rho$ graph also represents an isothermal process.

Note that an isothermal process is a special case of a general **polytropic process** $PV^x = \text{constant}$ with polytropic index $x = 1$.

---

## Derivation of Work Done in an Isothermal Process

When a gas expands or is compressed slowly, the pressure $P$ is not constant it varies inversely with volume ($P = K/V$). Because pressure changes continuously, we cannot simply multiply $P$ by $\Delta V$; instead, we must integrate $P\,dV$ from the initial volume $V_i$ to the final volume $V_f$.

### Step-by-Step Derivation

The work done $W$ by a gas during a finite volume change from $V_i$ to $V_f$ is:

$$
W = \int_{V_i}^{V_f} P\,dV
$$

From the isothermal process equation $PV = K$, we substitute $P = \frac{K}{V}$ into the integral:

$$
W = \int_{V_i}^{V_f} \frac{K}{V}\,dV = K \left[ \ln V \right]_{V_i}^{V_f} = K \ln\left(\frac{V_f}{V_i}\right)
$$

Since $K = nRT$, this becomes:

$$
W = nRT \ln\left(\frac{V_f}{V_i}\right)
$$

Using the isothermal relation $P_i V_i = P_f V_f$, we know that $\frac{V_f}{V_i} = \frac{P_i}{P_f}$. Substituting this ratio gives two more equivalent and very useful forms:

$$
W = nRT \ln\left(\frac{P_i}{P_f}\right) = P_i V_i \ln\left(\frac{P_i}{P_f}\right)
$$

### Sign of Work Done

- **Isothermal Expansion ($V_f > V_i$, so $P_f < P_i$):** The logarithm $\ln(V_f/V_i) > 0$, so $W > 0$. Work is done **by** the gas on the surroundings.
- **Isothermal Compression ($V_f < V_i$, so $P_f > P_i$):** The logarithm $\ln(V_f/V_i) < 0$, so $W < 0$. Work is done **on** the gas by the surroundings.

---

## Internal Energy Change and Heat-Work Equality

For an ideal gas, the internal energy change $\Delta U$ depends only on temperature and is given by:

$$
\Delta U = n C_V \Delta T
$$

Since temperature remains constant in an isothermal process ($\Delta T = 0$), the change in internal energy is always zero:

$$
\Delta U = 0
$$

Now apply the First Law of Thermodynamics, $\Delta Q = \Delta U + W$. Setting $\Delta U = 0$ yields the **heat-work equality** for an isothermal process:

$$
\Delta Q = W
$$

Physically, this means that **all heat supplied to the gas during an isothermal expansion is converted completely into external work**, while during an isothermal compression, **all work done on the gas is rejected as heat** to the surroundings to keep the temperature constant.

---

## Graphical Representation: P-V, P-T, and V-T Plots

Visualizing an isothermal process across different thermodynamic coordinate pairs helps you recognize it instantly in multi-step cycle problems.

### The P-V Diagram (Rectangular Hyperbola)

On a $P$-$V$ diagram, the equation $PV = K$ (or $P = \frac{K}{V}$) plots as a **rectangular hyperbola** asymptotic to both the $P$ and $V$ axes. The area shaded under the curve between $V_i$ and $V_f$ equals the work done $W$.

![P-V diagram showing a rectangular hyperbola isotherm between states A and B with the shaded area underneath representing work done.](assets/isothermal-pv-work.webp)
*Figure: An isothermal process on a P-V diagram forms a rectangular hyperbola, with the shaded area under the curve representing the work done.*

### Slope and Concavity of the P-V Hyperbola

To understand the exact shape of the $P$-$V$ curve, we differentiate $P = K V^{-1}$ with respect to $V$.

First, the **slope** of the $P$-$V$ curve is:

$$
\frac{dP}{dV} = -K V^{-2} = -\frac{K}{V^2} < 0
$$

Because $K > 0$ and $V^2 > 0$, the slope is always **negative**: as volume increases, pressure decreases.

Second, differentiating once more gives the **concavity** (rate of change of slope):

$$
\frac{d^2 P}{dV^2} = 2 K V^{-3} = \frac{2K}{V^3} > 0
$$

Because $2K V^{-3} > 0$, the $P$-$V$ curve is always **concave upward** (bending away from the origin as $V$ increases, becoming flatter at larger volumes).

### P-T and V-T Diagrams

Because $T$ is constant throughout the process, any isothermal process appears as a **straight vertical line** (parallel to the vertical axis) when $T$ is plotted on the horizontal axis:

| Plot Type | Shape of Isothermal Curve | Expansion ($V_f > V_i$, $P_f < P_i$) | Compression ($V_f < V_i$, $P_f > P_i$) |
| :--- | :--- | :--- | :--- |
| $P$-$V$ plot | Rectangular hyperbola ($PV = K$) | Moves downward and right ($i \to f$) | Moves upward and left ($i \to f$) |
| $P$-$T$ plot | Vertical line at constant $T$ | Moves downward ($P$ decreases) | Moves upward ($P$ increases) |
| $V$-$T$ plot | Vertical line at constant $T$ | Moves upward ($V$ increases) | Moves downward ($V$ decreases) |

---

## Comparing Two P-V Isotherms

Suppose we are given two isothermal curves on the same $P$-$V$ diagram for the same number of moles ($n_1 = n_2$) at temperatures $T_1$ and $T_2$, where curve 2 lies above curve 1. Which temperature is higher?

![Family of P-V isothermal curves for an ideal gas at different temperatures, showing higher curves farther from the origin.](assets/ideal-gas-isotherms.webp)
*Figure: A family of P-V isotherms for an ideal gas; curves lying higher and farther from the origin correspond to higher temperatures.*

To compare them, draw a vertical dashed line at a fixed volume $V$. At this fixed volume:

- Curve 2 has a higher pressure than curve 1: $P_2 > P_1$.
- From the ideal gas law $PV = nRT$, at fixed $V$ and equal moles ($n_1 = n_2$), pressure is directly proportional to temperature ($P \propto T$).

Therefore, because $P_2 > P_1$ at the same $V$ and $n_1 = n_2$, it follows directly that:

$$
T_2 > T_1
$$

In general, **isotherms farther from the origin correspond to higher temperatures** (for the same number of moles).

---

## Worked Examples

### Example 1: Isothermal Expansion and Heat Supplied

Three moles of an ideal gas at pressure $P$ and temperature $T$ are expanded isothermally to twice their initial volume. Find (a) the work done by the gas, (b) the change in internal energy, and (c) the heat supplied to the gas during this process.

**Idea / Strategy:** Identify that $T$ is constant, so $\Delta U = 0$ and $\Delta Q = W$. Use $W = nRT \ln(V_f / V_i)$ with $V_f = 2V_i$.

Given $n = 3$, initial volume $V_i = V$, and final volume $V_f = 2V$:

1. **Work done by the gas:**

$$
W = nRT \ln\left(\frac{V_f}{V_i}\right) = 3RT \ln\left(\frac{2V}{V}\right) = 3RT \ln 2 \approx 2.08\,RT
$$

2. **Change in internal energy:** Since the process is isothermal ($\Delta T = 0$),

$$
\Delta U = n C_V \Delta T = 0
$$

3. **Heat supplied to the gas:** By the First Law of Thermodynamics,

$$
\Delta Q = \Delta U + W = 0 + 2.08\,RT = 2.08\,RT
$$

### Example 2: Isothermal Steps in a Cyclic Process

Two moles of ideal helium gas undergo a cyclic process $A \to B \to C \to D \to A$ shown on a $P$-$T$ diagram:
- $A \to B$: isobaric heating at $2\text{ atm}$ from $300\text{ K}$ to $400\text{ K}$
- $B \to C$: isothermal expansion at $400\text{ K}$ from $2\text{ atm}$ to $1\text{ atm}$
- $C \to D$: isobaric cooling at $1\text{ atm}$ from $400\text{ K}$ to $300\text{ K}$
- $D \to A$: isothermal compression at $300\text{ K}$ from $1\text{ atm}$ to $2\text{ atm}$

Calculate the work done in the two isothermal steps $B \to C$ and $D \to A$, and find the net work done and net heat absorbed in the complete cycle. (Take $R = 8.32\text{ J mol}^{-1}\text{ K}^{-1}$ and $\ln 2 = 0.693$.)

**Idea / Strategy:** For the isothermal steps, use $W = nRT \ln(P_i / P_f)$. For the isobaric steps, use $W = nR(T_f - T_i)$. Then sum all four works and use $\Delta U_{\text{cycle}} = 0$.

1. **Isothermal step $B \to C$ ($T = 400\text{ K}$, $P_i = 2\text{ atm}$, $P_f = 1\text{ atm}$):**

$$
W_{BC} = nRT_B \ln\left(\frac{P_B}{P_C}\right) = 2 \times R \times 400 \ln\left(\frac{2}{1}\right) = 800 R \ln 2
$$

2. **Isothermal step $D \to A$ ($T = 300\text{ K}$, $P_i = 1\text{ atm}$, $P_f = 2\text{ atm}$):**

$$
W_{DA} = nRT_D \ln\left(\frac{P_D}{P_A}\right) = 2 \times R \times 300 \ln\left(\frac{1}{2}\right) = -600 R \ln 2
$$

3. **Isobaric steps $A \to B$ and $C \to D$:**

$$
W_{AB} = nR(T_B - T_A) = 2R(400 - 300) = 200R
$$

$$
W_{CD} = nR(T_D - T_C) = 2R(300 - 400) = -200R
$$

4. **Net work done and net heat in the cycle:**

$$
W_{\text{net}} = W_{AB} + W_{BC} + W_{CD} + W_{DA} = 200R + 800R\ln 2 - 200R - 600R\ln 2 = 200R \ln 2
$$

$$
W_{\text{net}} = 200 \times 8.32 \times 0.693 \approx 1153\text{ J}
$$

Since it is a cyclic process, $\Delta U = 0$, so by the First Law:

$$
\Delta Q_{\text{net}} = \Delta U + W_{\text{net}} = 0 + 1153\text{ J} = 1153\text{ J}
$$

### Example 3: Slowly Moving a Piston Isothermally Between Two Chambers

A thin piston can freely move inside a horizontal container that is initially divided into two equal parts. Each part contains $n$ moles of an ideal gas at equal pressure $P_0$, volume $V_0$, and temperature $T$. Find the external work required to increase the volume of the larger section to $\eta$ times that of the smaller section by slowly moving the piston isothermally.

**Idea / Strategy:** Because the piston moves slowly (quasi-statically), the net force on the piston is zero at every instant. Relate the two volumes using constant total volume $2V_0$, and integrate the external force over the piston displacement.

1. **Final volumes of the two chambers:** Let the smaller volume be $V_1$ and the larger volume be $V_2 = \eta V_1$. Since total volume is conserved:

$$
V_1 + V_2 = 2V_0 \implies V_1(1 + \eta) = 2V_0
$$

$$
V_1 = \frac{2V_0}{1 + \eta}, \qquad V_2 = \frac{2\eta V_0}{1 + \eta}
$$

2. **Volume differentials:** Differentiating $V_1 + V_2 = 2V_0$ gives $dV_1 + dV_2 = 0$, or $dV_1 = -dV_2$. If the piston moves a distance $dx$ toward the smaller chamber, $dV_1 = -A\,dx$ and $dV_2 = +A\,dx$.

3. **External work required:** At any instant, $F_{\text{ext}} = (P_1 - P_2)A$ opposes the net gas pressure difference (since $P_1 > P_2$ during compression of chamber 1). Thus:

$$
W_{\text{ext}} = \int (P_1 - P_2)A\,dx = \int_{V_0}^{V_1} P_1(-dV_1) - \int_{V_0}^{V_2} P_2\,dV_2
$$

Because both chambers undergo isothermal processes at temperature $T$, $P_1 = \frac{nRT}{V_1}$ and $P_2 = \frac{nRT}{V_2}$:

$$
W_{\text{ext}} = -nRT \int_{V_0}^{V_1} \frac{dV_1}{V_1} - nRT \int_{V_0}^{V_2} \frac{dV_2}{V_2} = -nRT \left[ \ln\left(\frac{V_1}{V_0}\right) + \ln\left(\frac{V_2}{V_0}\right) \right] = nRT \ln\left(\frac{V_0^2}{V_1 V_2}\right)
$$

Substituting $nRT = P_0 V_0$ and $V_1 V_2 = \frac{4\eta V_0^2}{(1+\eta)^2}$:

$$
W_{\text{ext}} = P_0 V_0 \ln\left(\frac{(1+\eta)^2}{4\eta}\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Process condition | $T = \text{constant}$ | Temperature does not change ($\Delta T = 0$, $\text{K}$) |
| Process equation | $PV = K$ or $P_i V_i = P_f V_f$ | Constant $K = nRT$ ($\text{J}$ or $\text{N m}$) |
| Work done (volume form) | $W = nRT \ln\left(\frac{V_f}{V_i}\right)$ | Work done by gas ($\text{J}$); $+ve$ for expansion |
| Work done (pressure form) | $W = nRT \ln\left(\frac{P_i}{P_f}\right) = P_i V_i \ln\left(\frac{P_i}{P_f}\right)$ | Equivalent work expression ($\text{J}$) |
| Internal energy change | $\Delta U = 0$ | Ideal gas internal energy depends only on $T$ ($\text{J}$) |
| Heat-work relation | $\Delta Q = W$ | All heat goes into work (or vice versa) ($\text{J}$) |
| Slope on $P$-$V$ plot | $\frac{dP}{dV} = -KV^{-2} < 0$ | Always negative ($\text{Pa m}^{-3}$) |
| Concavity on $P$-$V$ plot | $\frac{d^2 P}{dV^2} = 2KV^{-3} > 0$ | Always concave upward ($\text{Pa m}^{-6}$) |

---

## Common Mistakes and JEE Traps

1. **Using $W = P\Delta V$ for an isothermal process:**
   - **Wrong:** Treating $P$ as constant and writing $W = P(V_f - V_i)$.
   - **Right:** Pressure varies inversely with volume ($P = K/V$), so you must integrate to get $W = nRT \ln(V_f/V_i)$.

2. **Reversing the pressure ratio inside the logarithm:**
   - **Wrong:** Writing $W = nRT \ln(P_f / P_i)$ by analogy with $V_f / V_i$.
   - **Right:** Since $P_i V_i = P_f V_f$, $\frac{V_f}{V_i} = \frac{P_i}{P_f}$, so $W = nRT \ln(P_i / P_f)$. Check the sign: in expansion, $P_f < P_i$, so $\ln(P_i / P_f) > 0$, giving $W > 0$.

3. **Thinking $\Delta Q = 0$ because $\Delta T = 0$:**
   - **Wrong:** Assuming no heat enters or leaves the gas since its temperature does not change.
   - **Right:** $\Delta T = 0$ means $\Delta U = 0$, NOT $\Delta Q = 0$. By the First Law, $\Delta Q = W$, so heat must flow in during expansion and out during compression.

4. **Confusing which isotherm has the higher temperature:**
   - **Wrong:** Assuming the lower curve on a $P$-$V$ diagram has the higher temperature.
   - **Right:** Draw a vertical line at fixed $V$; for $n_1 = n_2$, the curve with higher pressure $P_2 > P_1$ has higher temperature $T_2 > T_1$.

---

## Quick Check (Try It Yourself)

1. An ideal gas undergoes an isothermal compression from volume $4V_0$ to $V_0$ at constant temperature $T$. If there are $2$ moles of gas, find the heat $\Delta Q$ transferred and state whether heat is absorbed or rejected by the gas.

<details>
<summary>Show Answer & Explanation</summary>

For an isothermal process, $\Delta U = 0$, so $\Delta Q = W$. Using $n = 2$, $V_i = 4V_0$, and $V_f = V_0$:

$$
W = nRT \ln\left(\frac{V_f}{V_i}\right) = 2RT \ln\left(\frac{V_0}{4V_0}\right) = -2RT \ln 4 = -4RT \ln 2
$$

Therefore, $\Delta Q = -4RT \ln 2$. Because $\Delta Q < 0$, heat is **rejected** (removed) from the gas to the surroundings.

</details>

2. On a $P$-$V$ diagram, two isotherms for equal moles of an ideal gas ($n_1 = n_2$) are plotted. At a volume $V = 2\text{ L}$, isotherm A has pressure $3\text{ atm}$ and isotherm B has pressure $5\text{ atm}$. Which isotherm is at a higher temperature, and what is the ratio $T_B / T_A$?

<details>
<summary>Show Answer & Explanation</summary>

At a fixed volume $V$ and equal moles ($n_A = n_B$), $P = \left(\frac{nR}{V}\right) T$, so $P \propto T$. Since $P_B > P_A$ ($5\text{ atm} > 3\text{ atm}$), **isotherm B is at a higher temperature** ($T_B > T_A$). The temperature ratio is:

$$
\frac{T_B}{T_A} = \frac{P_B}{P_A} = \frac{5}{3}
$$

</details>

3. A gas obeys the relation $P = K\rho$, where $\rho$ is its density and $K$ is a positive constant. Identify the thermodynamic process and state what happens to its internal energy $\Delta U$.

<details>
<summary>Show Answer & Explanation</summary>

From the ideal gas law, $P = \frac{\rho R T}{M}$, where $M$ is the molar mass. Comparing with $P = K\rho$, we get $K = \frac{RT}{M} = \text{constant}$, which means $T = \text{constant}$. Thus, the process is **isothermal**, and the internal energy change is $\Delta U = 0$.

</details>

