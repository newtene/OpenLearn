## Introduction

When you pump air into a bicycle tire, the air compresses rapidly nearly **adiabatically** (no heat escapes). When you slowly warm a sealed syringe in a water bath, the gas inside expands **isothermally** (at constant temperature). Most real-world engine strokes, compressor cycles, and atmospheric processes sit somewhere *between* these textbook extremes. Instead of memorizing separate formulas for every possible gas transformation, physicists and engineers unite them under one umbrella: the **polytropic process**, described by $PV^x = \text{constant}$.

Think of the polytropic exponent $x$ as a dial on a thermostat-and-piston machine. Turning the dial to $x = 0$ locks the pressure constant; turning it to $x = 1$ locks the temperature constant; turning it to $x = \gamma$ seals the walls against heat flow; and turning it all the way to $x = \infty$ locks the piston in place so the volume cannot budge. Even better, when a process does not follow $PV^x = \text{constant}$ at all, a single master differential relation built directly from the First Law of Thermodynamics lets you jump back and forth between any process equation and its molar heat capacity.

**Prerequisites:** Before starting this lesson, you should be comfortable with the ideal gas law ($PV = nRT$), the First Law of Thermodynamics ($dQ = dU + dW$), the expression for internal energy change ($dU = nC_V dT$), and basic differential and integral calculus ($\int V^{-x} \, dV$ and $\int \frac{dV}{V} = \ln V$).

---

## The Polytropic Process Equation

A **polytropic process** is any quasi-static thermodynamic process of an ideal gas that obeys the power-law relation:

$$
PV^x = K
$$

Here, $P$ is the pressure, $V$ is the volume, $K$ is a constant for the given process, and $x$ is a real number called the **polytropic constant** (or polytropic index). Because the gas also obeys $PV = nRT$ at every equilibrium state, we can rewrite $PV^x = K$ in terms of $(T, V)$ or $(P, T)$ whenever needed by substituting $P = \frac{nRT}{V}$ or $V = \frac{nRT}{P}$.

## Special Cases of the Polytropic Equation

By choosing specific values of the polytropic constant $x$, the single equation $PV^x = \text{constant}$ reproduces all four classic thermodynamic processes:

![Diagrams comparing isobaric, isochoric, and isothermal processes for an ideal gas](assets/ideal-gas-special-processes.webp)
*Figure: Special cases of the polytropic process: isobaric (x = 0), isochoric (x = infinity), and isothermal (x = 1) transformations of an ideal gas.*

| Polytropic Constant ($x$) | Resulting Relation | Process Name | Physical Condition |
| :--- | :--- | :--- | :--- |
| $x = 0$ | $P = \text{constant}$ | Isobaric | Constant pressure |
| $x = 1$ | $PV = \text{constant}$ | Isothermal | Constant temperature ($T = \text{constant}$) |
| $x = \gamma$ | $PV^\gamma = \text{constant}$ | Adiabatic | No heat exchange at any step ($dQ = 0$) |
| $x = \infty$ | $V = \text{constant}$ | Isochoric | Constant volume ($PV^x = K \implies P^{1/x}V = K^{1/x} \implies V = \text{constant}$) |

Notice how $x = \infty$ gives an isochoric process: raising both sides of $PV^x = K$ to the power $\frac{1}{x}$ yields $P^{1/x}V = K^{1/x}$. As $x \to \infty$, $\frac{1}{x} \to 0$, so $P^0 V = V = \text{constant}$.

---

## Work Done in a Polytropic Process

To find the mechanical work done *by* the gas when it expands or compresses quasi-statically from volume $V_1$ to $V_2$, we integrate $dW = P \, dV$. Since $PV^x = K$, we can express pressure directly as $P = K V^{-x}$ and integrate term by term.

### Step-by-Step Derivation for $x \neq 1$

Start from the definition of boundary work:

$$
\Delta W = \int_{V_1}^{V_2} P \, dV = \int_{V_1}^{V_2} K V^{-x} \, dV
$$

For $x \neq 1$, the power rule for integration gives:

$$
\Delta W = K \left[ \frac{V^{1 - x}}{1 - x} \right]_{V_1}^{V_2} = \frac{K V_2^{1 - x} - K V_1^{1 - x}}{1 - x}
$$

Now use the fact that $K = P_1 V_1^x = P_2 V_2^x$ at the initial and final states. Substitute $K = P_2 V_2^x$ into the first term and $K = P_1 V_1^x$ into the second term:

$$
\Delta W = \frac{(P_2 V_2^x) V_2^{1 - x} - (P_1 V_1^x) V_1^{1 - x}}{1 - x} = \frac{P_2 V_2 - P_1 V_1}{1 - x}
$$

Multiplying numerator and denominator by $-1$ gives the equivalent form often used when $x > 1$ (such as adiabatic processes):

$$
\Delta W = \frac{P_1 V_1 - P_2 V_2}{x - 1} = \frac{P_2 V_2 - P_1 V_1}{1 - x} \quad (x \neq 1)
$$

Using the ideal gas law $P_1 V_1 = nRT_1$ and $P_2 V_2 = nRT_2$, this can also be written in terms of temperatures:

$$
\Delta W = \frac{nR(T_1 - T_2)}{x - 1} = \frac{nR(T_2 - T_1)}{1 - x} \quad (x \neq 1)
$$

When $x = 1$ (isothermal process), the integral $\int \frac{K}{V} \, dV$ produces a logarithm instead of a power: $\Delta W = nRT \ln\left(\frac{V_2}{V_1}\right) = P_1 V_1 \ln\left(\frac{P_1}{P_2}\right)$.

---

## General Molar Heat Capacity Relation

In many problems, you are not told the process equation $f(P, V, T) = 0$ directly; instead, you are given how the molar heat capacity $C$ varies with $T$ or $V$ or vice versa. How do we convert between the two?

### Deriving the Master Relation

For any quasi-static process of $n$ moles of an ideal gas, the First Law of Thermodynamics in differential form states:

$$
dQ = dU + dW
$$

Substitute $dQ = nC \, dT$, $dU = nC_V \, dT$ (which holds for *every* process of an ideal gas), and $dW = P \, dV$:

$$
nC \, dT = nC_V \, dT + P \, dV
$$

Dividing both sides by $n \, dT$ isolates the molar heat capacity $C$:

$$
C = C_V + \frac{P \, dV}{n \, dT}
$$

Since $PV = nRT$, we can replace $\frac{P}{n}$ with $\frac{RT}{V}$ whenever it is more convenient to work with $T$ and $V$:

$$
C = C_V + \frac{RT}{V} \frac{dV}{dT}
$$

This master equation works in both directions:
1. **Process equation $\to$ Molar heat capacity:** Differentiate the process equation to find $\frac{dV}{dT}$ (or $\frac{P \, dV}{n \, dT}$), then substitute into $C = C_V + \frac{P \, dV}{n \, dT}$.
2. **Molar heat capacity $\to$ Process equation:** Substitute the given $C$ into $C = C_V + \frac{RT}{V} \frac{dV}{dT}$, separate the variables ($T$ and $V$), and integrate.

```mermaid
flowchart LR
    A["Process Equation: f(P, V, T) = K"] -->|"Differentiate to find dV/dT"| B["Master Relation: C = CV + (P dV)/(n dT)"]
    B -->|"Substitute C and separate variables"| C["Integrate to get Process Equation"]
    C --> A
```

### Polytropic Specialization: $C = C_V + \frac{R}{1 - x}$

Let us apply the master relation to a polytropic process $PV^x = K$. Differentiating $PV^x = K$ gives:

$$
V^x \, dP + P (x V^{x - 1} \, dV) = 0
$$

Dividing by $V^{x - 1}$ simplifies this to:

$$
V \, dP + x P \, dV = 0 \implies V \, dP = -x P \, dV
$$

Now differentiate the ideal gas law $PV = nRT$:

$$
P \, dV + V \, dP = nR \, dT
$$

Substitute $V \, dP = -x P \, dV$ into the differentiated ideal gas law:

$$
P \, dV - x P \, dV = nR \, dT \implies P \, dV (1 - x) = nR \, dT
$$

Rearranging gives:

$$
\frac{P \, dV}{n \, dT} = \frac{R}{1 - x}
$$

Substituting this into $C = C_V + \frac{P \, dV}{n \, dT}$ yields the celebrated formula for the **molar heat capacity of any polytropic process**:

$$
C = C_V + \frac{R}{1 - x} = \frac{R}{\gamma - 1} + \frac{R}{1 - x}
$$

Check the special cases!
- Isochoric ($x = \infty$): $\frac{R}{1 - \infty} = 0 \implies C = C_V$.
- Isobaric ($x = 0$): $C = C_V + R = C_P$.
- Adiabatic ($x = \gamma$): $C = \frac{R}{\gamma - 1} + \frac{R}{1 - \gamma} = 0$.
- Isothermal ($x = 1$): $C \to \infty$ (heat can enter or leave while $dT = 0$).

---

## Worked Examples

### Example 1: Process Equation from Temperature-Dependent Molar Heat Capacity

Find the process equation for an ideal gas whose molar heat capacity varies as $C = C_V + aT$, where $a$ is a positive constant.

**Idea / Strategy:** Substitute the given expression for $C$ into the master relation $C = C_V + \frac{RT}{V} \frac{dV}{dT}$, cancel $C_V$, separate the variables $T$ and $V$, and integrate.

**Step 1:** Set the given molar heat capacity equal to the general relation:

$$
C_V + aT = C_V + \frac{P \, dV}{n \, dT} = C_V + \frac{RT}{V} \frac{dV}{dT}
$$

**Step 2:** Cancel $C_V$ from both sides:

$$
aT = \frac{RT}{V} \frac{dV}{dT}
$$

**Step 3:** Divide by $T$ (assuming $T \neq 0$) and separate variables:

$$
\frac{a}{R} \, dT = \frac{dV}{V}
$$

**Step 4:** Integrate both sides:

$$
\int \frac{a}{R} \, dT = \int \frac{dV}{V}
$$

$$
\frac{aT}{R} = \ln V - \ln K = \ln\left(\frac{V}{K}\right)
$$

where $K$ is an integration constant. Exponentiating both sides gives:

$$
V e^{-aT/R} = K
$$

*(Note: If the heat capacity were $C = C_V + 3aT^2$, the same method would give $\frac{3a}{R} \int T \, dT = \int \frac{dV}{V}$, leading to $V e^{-(3a/2R)T^2} = K$.)*

---

### Example 2: Process Equation from Volume-Dependent Molar Heat Capacity

Find the process equation for an ideal gas whose molar heat capacity varies as $C = C_V + \beta V$, where $\beta$ is a constant.

**Idea / Strategy:** Again use $C = C_V + \frac{RT}{V} \frac{dV}{dT}$, cancel $C_V$, separate $T$ and $V$, and integrate carefully.

**Step 1:** Equate the given $C$ with the general relation:

$$
C_V + \beta V = C_V + \frac{RT}{V} \frac{dV}{dT}
$$

**Step 2:** Cancel $C_V$:

$$
\beta V = \frac{RT}{V} \frac{dV}{dT}
$$

**Step 3:** Separate variables so all $T$ terms are on one side and all $V$ terms are on the other:

$$
\frac{\beta}{R} \frac{dT}{T} = \frac{dV}{V^2}
$$

**Step 4:** Integrate both sides:

$$
\frac{\beta}{R} \int \frac{dT}{T} = \int V^{-2} \, dV
$$

$$
\frac{\beta}{R} \ln T = -\frac{1}{V} + \ln K
$$

Rearranging into exponential form gives:

$$
T^{\beta/R} e^{1/V} = K
$$

---

### Example 3: Rectangular Cycle on a $P$-$T$ Diagram (2 mol Helium)

Two moles of helium gas (assumed ideal) undergo a cyclic process $ABCDA$ on a $P$-$T$ diagram, forming a rectangle with corners:
- $A$: $(P = 2\text{ atm}, T = 300\text{ K})$
- $B$: $(P = 2\text{ atm}, T = 400\text{ K})$
- $C$: $(P = 1\text{ atm}, T = 400\text{ K})$
- $D$: $(P = 1\text{ atm}, T = 300\text{ K})$

Calculate: (a) the net work done, (b) the net change in internal energy, and (c) the net change in heat energy. (Take $R = 8.32\text{ J mol}^{-1}\text{K}^{-1}$.)

**Idea / Strategy:** Identify each leg of the rectangle on the $P$-$T$ diagram: horizontal segments ($P = \text{constant}$) are **isobaric**, and vertical segments ($T = \text{constant}$) are **isothermal**. Compute work for each leg separately, sum them for $\Delta W_{\text{net}}$, and use $\Delta U = 0$ for a closed cycle to find $\Delta Q_{\text{net}}$.

**Step 1 (Part a   Net Work Done):**

- **Leg $A \to B$ (isobaric at $2\text{ atm}$, $300\text{ K} \to 400\text{ K}$):**

$$
\Delta W_{AB} = P(V_B - V_A) = nR(T_B - T_A) = 2 R (400 - 300) = 200R
$$

- **Leg $B \to C$ (isothermal at $400\text{ K}$, $2\text{ atm} \to 1\text{ atm}$):**

$$
\Delta W_{BC} = nRT_B \ln\left(\frac{P_B}{P_C}\right) = 2 R (400) \ln\left(\frac{2}{1}\right) = 800R \ln 2
$$

- **Leg $C \to D$ (isobaric at $1\text{ atm}$, $400\text{ K} \to 300\text{ K}$):**

$$
\Delta W_{CD} = nR(T_D - T_C) = 2 R (300 - 400) = -200R
$$

- **Leg $D \to A$ (isothermal at $300\text{ K}$, $1\text{ atm} \to 2\text{ atm}$):**

$$
\Delta W_{DA} = nRT_D \ln\left(\frac{P_D}{P_A}\right) = 2 R (300) \ln\left(\frac{1}{2}\right) = -600R \ln 2
$$

Sum the work across all four legs:

$$
\Delta W_{\text{net}} = \Delta W_{AB} + \Delta W_{BC} + \Delta W_{CD} + \Delta W_{DA} = 200R - 200R + 800R \ln 2 - 600R \ln 2 = 200R \ln 2
$$

Substituting $R = 8.32\text{ J mol}^{-1}\text{K}^{-1}$ and $\ln 2 \approx 0.693$:

$$
\Delta W_{\text{net}} = 200 \times 8.32 \times 0.693 \approx 1153\text{ J}
$$

**Step 2 (Part b   Net Change in Internal Energy):**
Because the process is cyclic, the initial and final states are identical ($U_f = U_i$), so:

$$
\Delta U_{\text{net}} = 0
$$

**Step 3 (Part c   Net Heat Energy):**
From the First Law of Thermodynamics, $\Delta Q_{\text{net}} = \Delta U_{\text{net}} + \Delta W_{\text{net}}$:

$$
\Delta Q_{\text{net}} = 0 + 1153\text{ J} = 1153\text{ J}
$$

---

### Example 4: Three-Process Cycle (Isothermal, Isobaric, Isochoric)

Three moles of an ideal gas ($C_P = \frac{7}{2}R$) initially at state $A(P, V, T)$ undergo the following cycle:
1. $A \to B$: Isothermal expansion to twice its initial volume ($2V$).
2. $B \to C$: Isobaric compression back to its original volume ($V$).
3. $C \to A$: Constant-volume (isochoric) heating back to its original pressure ($P$).

(a) Describe/sketch the $P$-$V$ and $P$-$T$ diagrams for the cycle. (b) Calculate the work done by the gas and the heat supplied to the gas during the complete cycle.

**Idea / Strategy:** Track $(P, V, T)$ at all three vertices $A$, $B$, and $C$ using $PV = nRT$ (with $PV = 3RT$). Then compute $W$ on each leg and use $\Delta U = 0$ for the complete cycle.

**Step 1 (Part a   State Coordinates and Diagrams):**

| State | Pressure | Volume | Temperature |
| :--- | :--- | :--- | :--- |
| $A$ | $P$ | $V$ | $T$ |
| $B$ (isothermal from $A$, $V_B = 2V$) | $P/2$ | $2V$ | $T$ |
| $C$ (isobaric from $B$, $V_C = V$) | $P/2$ | $V$ | $T/2$ |

- **On the $P$-$V$ diagram:** $A \to B$ is a rectangular hyperbola curving downward from $(P, V)$ to $(P/2, 2V)$; $B \to C$ is a horizontal line going left from $(P/2, 2V)$ to $(P/2, V)$; $C \to A$ is a vertical line going up from $(P/2, V)$ to $(P, V)$. The loop is **clockwise**, so net work is positive.
- **On the $P$-$T$ diagram:** $A \to B$ is a vertical line going down from $(P, T)$ to $(P/2, T)$; $B \to C$ is a horizontal line going left from $(P/2, T)$ to $(P/2, T/2)$; $C \to A$ is a straight line passing through the origin from $(P/2, T/2)$ to $(P, T)$ (since $V = \text{constant} \implies P \propto T$).

**Step 2 (Part b   Work Done and Heat Supplied):**

- **Leg $A \to B$ (isothermal at $T$):**

$$
W_{AB} = nRT \ln\left(\frac{V_B}{V_A}\right) = 3RT \ln 2 \approx 3(0.693)RT \approx 2.08 RT
$$

- **Leg $B \to C$ (isobaric at $P/2$):**

$$
W_{BC} = P_B (V_C - V_B) = \frac{P}{2}(V - 2V) = -\frac{PV}{2}
$$

Since $PV = nRT = 3RT$, we have:

$$
W_{BC} = -\frac{3}{2}RT = -1.5 RT
$$

- **Leg $C \to A$ (isochoric):**

$$
W_{CA} = 0
$$

Adding the work for all three legs gives the total work $W_T$:

$$
W_T = W_{AB} + W_{BC} + W_{CA} = (2.08 - 1.5)RT = 0.58 RT
$$

Because the cycle returns to state $A$, $\Delta U = 0$. By the First Law of Thermodynamics:

$$
\Delta Q = \Delta U + W_T = 0 + 0.58 RT = 0.58 RT
$$

---

### Example 5: Process Defined by $U = aV^\alpha$

An ideal gas undergoes a process in which its internal energy varies as $U = aV^\alpha$, where $a$ and $\alpha$ are constants. Given that the adiabatic constant of the gas is $\gamma$, find:
(i) the molar heat capacity of the process,
(ii) the heat required to increase the internal energy of the gas by $\Delta U$, and
(iii) the work done during part (ii).

**Idea / Strategy:** Connect $U = aV^\alpha$ to $T$ and $V$ via $U = nC_V T$, differentiate to find $\frac{dV}{dT}$, and plug into $C = C_V + \frac{RT}{V} \frac{dV}{dT}$.

**Step 1 (Part i   Molar Heat Capacity):**
For an ideal gas, $U = nC_V T$, so:

$$
nC_V T = a V^\alpha
$$

Differentiating both sides:

$$
nC_V \, dT = a \alpha V^{\alpha - 1} \, dV
$$

Divide this equation by $nC_V T = a V^\alpha$:

$$
\frac{dT}{T} = \alpha \frac{dV}{V} \implies \frac{T \, dV}{V \, dT} = \frac{1}{\alpha}
$$

Substitute this into the master relation $C = C_V + \frac{RT}{V} \frac{dV}{dT}$:

$$
C = C_V + \frac{R}{\alpha} = \frac{R}{\gamma - 1} + \frac{R}{\alpha}
$$

*(Notice that $C$ is constant, so this is actually a polytropic process with $1 - x = \alpha$, i.e., $x = 1 - \alpha$.)*

**Step 2 (Part ii   Heat Required for $\Delta U$):**
Because $C$ is constant, $\Delta Q = nC \Delta T$. Also, $\Delta U = nC_V \Delta T \implies n \Delta T = \frac{\Delta U}{C_V}$. Therefore:

$$
\Delta Q = \frac{C}{C_V} \Delta U = \left(\frac{C_V + R/\alpha}{C_V}\right) \Delta U = \left(1 + \frac{R}{\alpha C_V}\right) \Delta U
$$

Since $C_V = \frac{R}{\gamma - 1}$, we have $\frac{R}{C_V} = \gamma - 1$, giving:

$$
\Delta Q = \left(1 + \frac{\gamma - 1}{\alpha}\right) \Delta U
$$

**Step 3 (Part iii   Work Done):**
From the First Law of Thermodynamics, $\Delta W = \Delta Q - \Delta U$:

$$
\Delta W = \left(1 + \frac{\gamma - 1}{\alpha}\right) \Delta U - \Delta U = \left(\frac{\gamma - 1}{\alpha}\right) \Delta U
$$

---

### Example 6: Linear Temperature–Volume Process ($T = T_0 + \alpha V$)

An ideal gas undergoes a process governed by $T = T_0 + \alpha V$, where $T_0$ and $\alpha$ are positive constants. Find:
(i) the molar heat capacity $C$ as a function of $V$, and
(ii) the heat required to take $n$ moles of the gas from volume $V_1$ to $V_2$.

**Idea / Strategy:** Differentiate $T = T_0 + \alpha V$ to find $\frac{dV}{dT}$, substitute into $C = C_V + \frac{RT}{V} \frac{dV}{dT}$, and integrate $dQ = nC \, dT$ (or use $\Delta Q = \Delta U + \int P \, dV$) from $V_1$ to $V_2$.

**Step 1 (Part i   Molar Heat Capacity):**
Differentiating $T = T_0 + \alpha V$ with respect to $V$ gives:

$$
\frac{dT}{dV} = \alpha \implies \frac{dV}{dT} = \frac{1}{\alpha}
$$

Substitute into the master relation $C = C_V + \frac{RT}{V} \frac{dV}{dT}$:

$$
C = C_V + \frac{RT}{\alpha V} = C_V + \frac{R(T_0 + \alpha V)}{\alpha V} = C_V + R + \frac{RT_0}{\alpha V}
$$

Since $C_V + R = C_P$:

$$
C = C_P + \frac{RT_0}{\alpha V}
$$

**Step 2 (Part ii   Heat Required from $V_1$ to $V_2$):**
Since $dT = \alpha \, dV$, the infinitesimal heat absorbed is:

$$
dQ = nC \, dT = n \left(C_P + \frac{RT_0}{\alpha V}\right) \alpha \, dV = n C_P \alpha \, dV + n R T_0 \frac{dV}{V}
$$

Integrating from $V_1$ to $V_2$:

$$
\Delta Q = \int_{V_1}^{V_2} n C_P \alpha \, dV + \int_{V_1}^{V_2} n R T_0 \frac{dV}{V}
$$

$$
\Delta Q = n C_P \alpha (V_2 - V_1) + n R T_0 \ln\left(\frac{V_2}{V_1}\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Polytropic equation | $PV^x = K$ | $x$: polytropic constant; $K$: constant |
| Polytropic work ($x \neq 1$) | $\Delta W = \frac{P_1 V_1 - P_2 V_2}{x - 1} = \frac{P_2 V_2 - P_1 V_1}{1 - x}$ | Work done by gas ($\text{J}$) |
| General molar heat capacity | $C = C_V + \frac{P \, dV}{n \, dT} = C_V + \frac{RT}{V}\frac{dV}{dT}$ | Links any process equation to $C$ ($\text{J mol}^{-1}\text{K}^{-1}$) |
| Polytropic molar heat capacity | $C = C_V + \frac{R}{1 - x} = \frac{R}{\gamma - 1} + \frac{R}{1 - x}$ | Constant $C$ for $PV^x = K$ ($\text{J mol}^{-1}\text{K}^{-1}$) |
| Internal energy change | $\Delta U = nC_V \Delta T$ | Path-independent for all ideal gas processes ($\text{J}$) |
| First Law of Thermodynamics | $\Delta Q = \Delta U + \Delta W$ | Energy conservation; $\Delta U = 0$ for a full cycle ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Using $\Delta W = \frac{P_1 V_1 - P_2 V_2}{x - 1}$ when $x = 1$:**
   - *Wrong:* Plugging $x = 1$ into $\frac{P_1 V_1 - P_2 V_2}{x - 1}$ and getting $\frac{0}{0}$.
   - *Right:* The power-rule integral only holds for $x \neq 1$. When $x = 1$ (isothermal), always use $\Delta W = nRT \ln\left(\frac{V_2}{V_1}\right)$.

2. **Sign error in $\Delta W = \frac{P_1 V_1 - P_2 V_2}{x - 1}$ vs. $\frac{P_2 V_2 - P_1 V_1}{1 - x}$:**
   - *Wrong:* Mixing the order of states and writing $\frac{P_2 V_2 - P_1 V_1}{x - 1}$, which flips the sign of work.
   - *Right:* Remember that $(1 - x)$ pairs with $(P_2 V_2 - P_1 V_1)$ (final minus initial), while $(x - 1)$ pairs with $(P_1 V_1 - P_2 V_2)$ (initial minus final).

3. **Assuming $C = C_V + \frac{R}{1 - x}$ applies to non-polytropic processes:**
   - *Wrong:* Trying to assign a single constant $x$ to a process like $T = T_0 + \alpha V$ or $C = C_V + aT$.
   - *Right:* When $C$ varies with $T$ or $V$, use the general differential relation $C = C_V + \frac{RT}{V} \frac{dV}{dT}$ and integrate.

4. **Confusing $P$-$T$ rectangles with $P$-$V$ rectangles for net work:**
   - *Wrong:* Computing the area of the rectangle on a $P$-$T$ diagram as the net work done.
   - *Right:* Net work equals the enclosed area *only* on a $P$-$V$ diagram. On a $P$-$T$ diagram, calculate work leg by leg (or convert the cycle to a $P$-$V$ diagram first).

---

## Quick Check (Try It Yourself)

1. An ideal monoatomic gas ($C_V = \frac{3}{2}R$) undergoes a polytropic process $PV^2 = \text{constant}$. What is its molar heat capacity $C$ during this process?

<details>
<summary>Show Answer & Explanation</summary>

Here the polytropic constant is $x = 2$ and $C_V = \frac{3}{2}R$. Using $C = C_V + \frac{R}{1 - x}$:

$$C = \frac{3}{2}R + \frac{R}{1 - 2} = \frac{3}{2}R - R = \frac{R}{2}$$

</details>

2. Two moles of an ideal gas undergo a polytropic process $PV^3 = \text{constant}$ in which its temperature increases from $300\text{ K}$ to $400\text{ K}$. Find the work done by the gas in terms of $R$.

<details>
<summary>Show Answer & Explanation</summary>

With $n = 2$, $x = 3$, $T_1 = 300\text{ K}$, and $T_2 = 400\text{ K}$:

$$\Delta W = \frac{nR(T_1 - T_2)}{x - 1} = \frac{2R(300 - 400)}{3 - 1} = \frac{-200R}{2} = -100R$$

The negative sign indicates that $100R$ of work is done *on* the gas during compression.

</details>

3. Find the process equation (in terms of $T$ and $V$) for an ideal gas whose molar heat capacity is $C = C_V + 2R$.

<details>
<summary>Show Answer & Explanation</summary>

Comparing $C = C_V + 2R$ with $C = C_V + \frac{R}{1 - x}$ gives $\frac{R}{1 - x} = 2R \implies 1 - x = \frac{1}{2} \implies x = \frac{1}{2}$.

Alternatively, using $C_V + 2R = C_V + \frac{RT}{V} \frac{dV}{dT}$:

$$2 \frac{dT}{T} = \frac{dV}{V} \implies \ln(T^2) = \ln V + \ln K \implies \frac{T^2}{V} = \text{constant}$$

(which is equivalent to $PV^{1/2} = \text{constant}$).

</details>

