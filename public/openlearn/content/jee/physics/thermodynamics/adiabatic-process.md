## Introduction

Have you ever pumped air into a bicycle tire and noticed the bottom of the pump getting noticeably warm, even though you never placed it near a stove? Or opened a pressurized aerosol can and felt the nozzle turn icy cold in seconds? Both phenomena happen because the gas inside is compressed or expanded so rapidly that heat has no time to flow in or out. In physics, this thermally isolated transformation is called an **adiabatic process**.

Understanding adiabatic processes is essential in thermodynamics because real-world engines, refrigerators, atmospheric air currents, and sound waves all rely on rapid pressure-volume changes where heat exchange is negligible.

Before diving in, make sure you are comfortable with:
- The **Ideal Gas Law**: $PV = nRT$
- The **First Law of Thermodynamics** in differential form: $dQ = dU + dW$
- Basic **molar heat capacities** ($C_V$ and $C_P$), Mayer's relation ($C_P - C_V = R$), and the adiabatic index $\gamma = \frac{C_P}{C_V}$ (where $\gamma > 1$ for all ideal gases)
- Basic calculus (integrating $\frac{1}{x}$ and differentiating $x^n$)

---

## What Is an Adiabatic Process?

An **adiabatic process** is a thermodynamic process in which there is **no heat exchange** between the system and its surroundings at any stage of the process.

![Microscopic piston model showing adiabatic compression and adiabatic expansion of gas particles](assets/adiabatic-piston-model.webp)
*Figure: Microscopic model of adiabatic compression (gas particles gain kinetic energy from an inward-moving piston) and adiabatic expansion (gas particles lose kinetic energy to an outward-moving piston) with no heat exchange.*

Mathematically, this condition is written in differential form as:

$$
dQ = 0
$$

### Why $dQ = 0$ Is Different from $\Delta Q = 0$

A common trap for first-time learners is confusing $dQ = 0$ with $\Delta Q = 0$.

- **$dQ = 0$ (Adiabatic Process):** No heat enters or leaves the system at **any infinitesimal step** along the entire path from start to finish.
- **$\Delta Q = 0$ (Zero Net Heat):** The **total** heat exchanged over the whole process sums to zero, even though heat may have entered the system during one part of the path and left during another part.

Because heat is a path-dependent quantity, a process with $\Delta Q = 0$ is not necessarily adiabatic unless $dQ = 0$ holds at every single step.

### Energy Flow in an Adiabatic Process

Applying the First Law of Thermodynamics, $dQ = dU + dW$, with $dQ = 0$ gives:

$$
dU + dW = 0 \implies dW = -dU
$$

This tells us something deeply intuitive:
- **Adiabatic Expansion ($dW > 0$):** When a gas expands without receiving heat from outside, it must pay for the work it does by spending its own internal energy ($dU < 0$). As a result, its **temperature drops**.
- **Adiabatic Compression ($dW < 0$):** When external work is done on the gas to compress it without letting heat escape, all that work goes into increasing the gas's internal energy ($dU > 0$). As a result, its **temperature rises**.

```mermaid
flowchart TD
    A["Adiabatic Process (dQ = 0 at every step)"] --> B["First Law: dU + dW = 0"]
    B --> C["Adiabatic Expansion (dV > 0, dW > 0)"]
    B --> D["Adiabatic Compression (dV < 0, dW < 0)"]
    C --> E["dU < 0: Internal energy decreases, Temperature drops"]
    D --> F["dU > 0: Internal energy increases, Temperature rises"]
```

---

## Derivation of the Adiabatic Process Equations

For an ideal gas undergoing a quasi-static (reversible) adiabatic process, all three state variables ($P$, $V$, and $T$) change simultaneously. Let us derive the exact mathematical relationships connecting them, assuming $C_V$ and $\gamma$ are constants.

### Step-by-Step Derivation of $TV^{\gamma - 1} = K$

We begin with the First Law of Thermodynamics for an adiabatic process:

$$
dQ = dU + dW = 0
$$

For $n$ moles of an ideal gas, the infinitesimal change in internal energy is $dU = nC_V dT$ (valid for any process), and the infinitesimal work done by the gas is $dW = P\,dV$. Substituting these into the equation gives:

$$
nC_V dT + P\,dV = 0
$$

Using the ideal gas law $P = \frac{nRT}{V}$ and the relation $C_V = \frac{R}{\gamma - 1}$, we can rewrite everything in terms of $T$ and $V$:

$$
n\left(\frac{R}{\gamma - 1}\right) dT + \frac{nRT}{V}\,dV = 0
$$

Assuming $n \neq 0$ and $R \neq 0$, divide both sides by $nRT$:

$$
\frac{dT}{T} + (\gamma - 1)\frac{dV}{V} = 0
$$

Now separate the variables and integrate:

$$
\int \frac{dT}{T} = -(\gamma - 1)\int \frac{dV}{V}
$$

$$
\ln T = -(\gamma - 1)\ln V + \ln K
$$

Using the properties of logarithms, bring the volume term to the left side:

$$
\ln T + \ln\left(V^{\gamma - 1}\right) = \ln K
$$

$$
\ln\left(TV^{\gamma - 1}\right) = \ln K
$$

Exponentiating both sides gives the **temperature-volume adiabatic equation**:

$$
TV^{\gamma - 1} = K
$$

where $K$ is a constant for the given process.

### Deriving $PV^{\gamma} = K$ and $P^{1 - \gamma}T^{\gamma} = K$

Once we have $TV^{\gamma - 1} = \text{constant}$, we can use the ideal gas equation $PV = nRT$ (so $T \propto PV$) to switch between any pair of variables.

#### Pressure-Volume Form ($PV^{\gamma} = K$)

Substitute $T = \frac{PV}{nR}$ into $TV^{\gamma - 1} = \text{constant}$:

$$
\left(\frac{PV}{nR}\right)V^{\gamma - 1} = \text{constant}
$$

Since $nR$ is constant for a fixed amount of gas, we absorb it into the constant $K$:

$$
PV^{\gamma} = K
$$

#### Pressure-Temperature Form ($P^{1 - \gamma}T^{\gamma} = K$)

Substitute $V = \frac{nRT}{P}$ into $TV^{\gamma - 1} = \text{constant}$:

$$
T\left(\frac{nRT}{P}\right)^{\gamma - 1} = \text{constant}
$$

Grouping the $T$ and $P$ terms and absorbing $(nR)^{\gamma - 1}$ into the constant $K$:

$$
P^{1 - \gamma}T^{\gamma} = K
$$

Equivalently, this is often written as $\frac{T^{\gamma}}{P^{\gamma - 1}} = \text{constant}$ or $P \propto T^{\frac{\gamma}{\gamma - 1}}$.

---

## Graphical Analysis of Adiabatic Curves

To understand how $P$, $V$, and $T$ change visually during an adiabatic process, we analyze both the **first derivative** (slope: whether the curve rises or falls) and the **second derivative** (concavity: whether the curve bends upward or downward). Remember that for any ideal gas, $\gamma > 1$.

### The P-V Curve

From the process equation $PV^{\gamma} = K$, we can express pressure as a function of volume:

![Pressure-volume diagram showing an adiabatic curve decreasing and concave upward](assets/adiabatic-pv-diagram.webp)
*Figure: An adiabatic process plotted on a P-V diagram, illustrating its negative slope (dP/dV < 0) and upward concavity (d^2P/dV^2 > 0).*

$$
P = KV^{-\gamma}
$$

Differentiating with respect to $V$ gives the slope:

$$
\frac{dP}{dV} = -\gamma K V^{-\gamma - 1} < 0
$$

Because $\gamma > 0$, $K > 0$, and $V > 0$, the first derivative is strictly **negative**. As volume increases, pressure decreases.

Differentiating a second time gives the curvature:

$$
\frac{d^2P}{dV^2} = \gamma(\gamma + 1) K V^{-\gamma - 2} > 0
$$

Because the second derivative is strictly **positive**, the $P$-$V$ curve is **concave upward** (convex toward the origin), falling steeply at first and then flattening out as $V$ grows.

### The T-V Curve

From the process equation $TV^{\gamma - 1} = K$, we express temperature as a function of volume:

$$
T = KV^{-(\gamma - 1)}
$$

Differentiating with respect to $V$ gives the slope:

$$
\frac{dT}{dV} = -(\gamma - 1) K V^{-\gamma} < 0
$$

Since $\gamma > 1$, the first derivative is **negative**: temperature falls as the gas expands adiabatically.

Differentiating a second time gives:

$$
\frac{d^2T}{dV^2} = \gamma(\gamma - 1) K V^{-\gamma - 1} > 0
$$

Since $\gamma > 1$, the second derivative is **positive**, meaning the $T$-$V$ curve is also **concave upward** and decreases smoothly as $V$ increases.

### The P-T Curve

From the process equation $P^{1 - \gamma}T^{\gamma} = K$, we isolate $P$ as a function of $T$ (letting $K'$ denote the new positive constant $K^{\frac{1}{1-\gamma}}$):

$$
P = K' T^{\frac{\gamma}{\gamma - 1}}
$$

Differentiating with respect to $T$ gives the slope:

$$
\frac{dP}{dT} = \left(\frac{\gamma}{\gamma - 1}\right) K' T^{\frac{1}{\gamma - 1}} > 0
$$

Since $\gamma > 1$, both $\frac{\gamma}{\gamma - 1}$ and $K'$ are positive, so the first derivative is **positive**: pressure and temperature increase together during adiabatic compression and decrease together during adiabatic expansion.

Differentiating a second time gives:

$$
\frac{d^2P}{dT^2} = \left(\frac{\gamma}{\gamma - 1}\right)\left(\frac{1}{\gamma - 1}\right) K' T^{\frac{1}{\gamma - 1} - 1} > 0
$$

Because $\gamma > 1$, the second derivative is also **positive**, so the $P$-$T$ curve bends **concave upward** (getting steeper as $T$ increases).

### Summary of Curve Shapes

| Plot | Equation | First Derivative (Slope) | Second Derivative (Concavity) | Graph Behavior |
| :--- | :--- | :--- | :--- | :--- |
| $P$-$V$ | $PV^{\gamma} = K$ | $\frac{dP}{dV} < 0$ | $\frac{d^2P}{dV^2} > 0$ | Decreasing, concave upward |
| $T$-$V$ | $TV^{\gamma - 1} = K$ | $\frac{dT}{dV} < 0$ | $\frac{d^2T}{dV^2} > 0$ | Decreasing, concave upward |
| $P$-$T$ | $P^{1 - \gamma}T^{\gamma} = K$ | $\frac{dP}{dT} > 0$ | $\frac{d^2P}{dT^2} > 0$ | Increasing, concave upward |

---

## Worked Examples

### Example 1: Adiabatic Process Equation When Heat Capacities Depend on Temperature

An ideal gas has temperature-dependent molar heat capacities given by $C_P = a + KT$ (where $a = 27.68\text{ J/(mol K)}$) and $C_V = b + KT$ (where $b = 19.37\text{ J/(mol K)}$), and $K$ is a positive constant. Derive the process equation for an adiabatic process of this gas.

**Idea / Strategy:** Because $C_V$ is not constant, the standard formula $PV^{\gamma} = K$ cannot be used directly. Instead, return to the fundamental First Law condition $dQ = dU + dW = 0$, substitute $C_V(T)$ and $P = \frac{nRT}{V}$, separate variables, and integrate from $(T_1, V_1)$ to $(T_2, V_2)$.

**Step 1: Apply the First Law of Thermodynamics for an adiabatic process.**

$$
dQ = dU + dW = 0
$$

$$
nC_V dT + P\,dV = 0
$$

**Step 2: Substitute $C_V = b + KT$ and $P = \frac{nRT}{V}$.**

$$
n(b + KT)\,dT + \frac{nRT}{V}\,dV = 0
$$

**Step 3: Separate the variables $T$ and $V$.**

Divide both sides by $nT$ and move the volume term to the right-hand side:

$$
\frac{b + KT}{T}\,dT = -R\,\frac{dV}{V}
$$

**Step 4: Integrate between initial state $(T_1, V_1)$ and final state $(T_2, V_2)$.**

$$
\int_{T_1}^{T_2} \frac{b + KT}{T}\,dT = -R \int_{V_1}^{V_2} \frac{dV}{V}
$$

$$
\int_{T_1}^{T_2} \left(\frac{b}{T} + K\right) dT = -R \ln\left(\frac{V_2}{V_1}\right)
$$

$$
b \ln\left(\frac{T_2}{T_1}\right) + K(T_2 - T_1) = -R \ln\left(\frac{V_2}{V_1}\right)
$$

Rearranging terms gives the adiabatic process equation:

$$
b \ln T + KT + R \ln V = \text{constant}
$$

---

### Example 2: Thermodynamic Cycle with Adiabatic and Isochoric Processes

One mole ($n = 1$) of a monatomic ideal gas is taken through a closed cycle $A \to B \to C \to D \to A$:
- $A \to B$: Adiabatic expansion
- $B \to C$: Cooling at constant volume (isochoric)
- $C \to D$: Adiabatic compression
- $D \to A$: Heating at constant volume (isochoric)

Given: $T_A = 1000\text{ K}$, $P_B = \frac{2}{3}P_A$, $P_C = \frac{1}{3}P_A$, $\left(\frac{2}{3}\right)^{2/5} = 0.85$, and $R = 8.31\text{ J/(mol K)}$.

Calculate:
1. The work done by the gas in the process $A \to B$ ($W_{AB}$)
2. The heat lost by the gas in the process $B \to C$
3. The temperature $T_D$

**Idea / Strategy:** For a monatomic ideal gas, $\gamma = \frac{5}{3}$ and $C_V = \frac{3}{2}R$. Use the $P$-$T$ adiabatic relation along $A \to B$ to find $T_B$ and then compute adiabatic work from $W = -\Delta U$. Along the isochoric path $B \to C$, $P \propto T$ and $W = 0$. Finally, combine the isochoric relation along $D \to A$ with the adiabatic relation along $C \to D$ to solve for $T_D$.

#### Part 1: Work Done by the Gas in $A \to B$

For an adiabatic process, $P^{1 - \gamma}T^{\gamma} = \text{constant}$, which gives:

$$
\frac{T_B}{T_A} = \left(\frac{P_B}{P_A}\right)^{1 - \frac{1}{\gamma}}
$$

With $\gamma = \frac{5}{3}$, the exponent is $1 - \frac{3}{5} = \frac{2}{5}$. Substituting $T_A = 1000\text{ K}$ and $\frac{P_B}{P_A} = \frac{2}{3}$:

$$
T_B = T_A \left(\frac{2}{3}\right)^{2/5} = 1000 \times 0.85 = 850\text{ K}
$$

Since $dQ = 0$ along $A \to B$, the work done is $W_{AB} = -\Delta U_{AB} = -nC_V(T_B - T_A) = \frac{nR(T_A - T_B)}{\gamma - 1}$:

$$
W_{AB} = \frac{1 \times 8.31 \times (1000 - 850)}{\frac{5}{3} - 1} = \frac{3}{2} \times 8.31 \times 150 = 1869.75\text{ J}
$$

#### Part 2: Heat Lost by the Gas in $B \to C$

Along $B \to C$, volume is constant, so $\Delta W_{BC} = 0$. By the First Law:

$$
\Delta Q_{BC} = \Delta U_{BC} + 0 = nC_V(T_C - T_B)
$$

At constant volume, $P \propto T$, so:

$$
\frac{T_C}{T_B} = \frac{P_C}{P_B} = \frac{\frac{1}{3}P_A}{\frac{2}{3}P_A} = \frac{1}{2} \implies T_C = \frac{850}{2} = 425\text{ K}
$$

Substituting $n = 1$, $C_V = \frac{3}{2}R$, and the temperatures:

$$
\Delta Q_{BC} = 1 \times \frac{3}{2} \times 8.31 \times (425 - 850) = -5297.625\text{ J}
$$

The negative sign confirms that $5297.625\text{ J}$ of heat is **lost** by the gas.

#### Part 3: Temperature $T_D$

Since $D$ and $A$ lie on the same isochor (constant volume):

$$
\frac{P_D}{P_A} = \frac{T_D}{T_A} \implies P_D = P_A \frac{T_D}{T_A}
$$

Since $C$ and $D$ lie on the same adiabatic curve:

$$
\left(\frac{T_D}{T_C}\right)^{\gamma} = \left(\frac{P_D}{P_C}\right)^{\gamma - 1}
$$

Substitute $P_D = P_A \frac{T_D}{T_A}$ into the right-hand side:

$$
\left(\frac{T_D}{T_C}\right)^{\gamma} = \left(\frac{P_A T_D}{P_C T_A}\right)^{\gamma - 1}
$$

Divide both sides by $T_D^{\gamma - 1}$:

$$
T_D = T_C^{\gamma} \left(\frac{P_A}{P_C T_A}\right)^{\gamma - 1}
$$

Alternatively, taking the $\frac{1}{\gamma}$ power on the earlier step or substituting $\gamma = \frac{5}{3}$, $\gamma - 1 = \frac{2}{3}$, $\frac{P_A}{P_C} = 3$, $T_A = 1000\text{ K}$, and $T_C = \frac{T_B}{2} = 500\left(\frac{2}{3}\right)^{2/5}\text{ K}$:

$$
T_D^{3/5} = \left[\frac{1}{2}\left(\frac{2}{3}\right)^{2/5} \times 1000\right] \left[\frac{3}{1000}\right]^{2/5}
$$

$$
T_D = 500\text{ K}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Adiabatic condition | $dQ = 0$ | Zero heat exchange at every infinitesimal step ($\text{J}$) |
| First Law relation | $dU + dW = 0$ | Work done comes at the expense of internal energy ($\text{J}$) |
| $P$-$V$ process equation | $PV^{\gamma} = K$ | Constant for quasi-static adiabatic process ($\gamma = \frac{C_P}{C_V}$) |
| $T$-$V$ process equation | $TV^{\gamma - 1} = K$ | Relates temperature ($\text{K}$) and volume ($\text{m}^3$) |
| $P$-$T$ process equation | $P^{1 - \gamma}T^{\gamma} = K$ | Relates pressure ($\text{Pa}$) and temperature ($\text{K}$) |
| Adiabatic work done | $W = \frac{nR(T_i - T_f)}{\gamma - 1}$ | Work done by an ideal gas ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Writing $\Delta Q = 0$ instead of $dQ = 0$:**
   - **Wrong:** Assuming any process with zero net heat ($\Delta Q = 0$) is adiabatic.
   - **Right:** A process is adiabatic only when $dQ = 0$ at **every step** along the path. A cyclic or multi-step process can have $\Delta Q = 0$ overall while exchanging heat in individual segments.

2. **Blindly applying $PV^{\gamma} = K$ when $C_V$ varies with temperature:**
   - **Wrong:** Using $PV^{\gamma} = K$ even when $C_V$ or $C_P$ is a function of $T$.
   - **Right:** $PV^{\gamma} = K$ assumes constant $C_V$ and $\gamma$. When $C_V$ depends on $T$, always start from $nC_V dT + P\,dV = 0$ and integrate directly.

3. **Sign errors in adiabatic work and temperature change:**
   - **Wrong:** Thinking temperature stays constant or rises during adiabatic expansion.
   - **Right:** In adiabatic expansion ($dW > 0$), $dU = -dW < 0$, so temperature **always drops** ($T_f < T_i$).

---

## Quick Check (Try It Yourself)

**Question 1:** Why is a process with $\Delta Q = 0$ not necessarily an adiabatic process?

<details>
<summary>Show Answer & Explanation</summary>

In an **adiabatic process**, there is no heat exchange at **any step** of the process ($dQ = 0$ everywhere along the path). By contrast, $\Delta Q = 0$ only means that the **net** heat exchanged over the entire process is zero heat could have entered during one stage and left in an equal amount during another stage.

</details>

**Question 2:** During an adiabatic expansion of an ideal gas, what happens to the slope $\frac{dP}{dV}$ and the temperature $T$ as the volume $V$ increases?

<details>
<summary>Show Answer & Explanation</summary>

Both $P$ and $T$ decrease as $V$ increases:
- Since $\frac{dP}{dV} = -\gamma K V^{-\gamma - 1} < 0$ and $\frac{d^2P}{dV^2} > 0$, the pressure drops and the $P$-$V$ curve becomes flatter (concave upward) as $V$ increases.
- Since $\frac{dT}{dV} = -(\gamma - 1) K V^{-\gamma} < 0$, the temperature **decreases** during adiabatic expansion because the gas uses its internal energy to do positive work.

</details>

**Question 3:** One mole of a monatomic ideal gas ($\gamma = \frac{5}{3}$) expands adiabatically from an initial temperature of $600\text{ K}$ to a final temperature of $450\text{ K}$. Calculate the work done by the gas in terms of $R$.

<details>
<summary>Show Answer & Explanation</summary>

Using the adiabatic work formula $W = -\Delta U = \frac{nR(T_i - T_f)}{\gamma - 1}$:

$$W = \frac{1 \times R \times (600 - 450)}{\frac{5}{3} - 1} = \frac{150R}{\frac{2}{3}} = 225R$$

Since $T_i > T_f$, the work done by the gas is positive ($225R\text{ J}$).

</details>

