## Introduction

Imagine reading a city's transit map without knowing whether a line goes uphill, downhill, or loops back to the central station. In thermodynamics, **indicator diagrams** graphs of pressure ($P$), volume ($V$), and temperature ($T$) are the maps of how a gas exchanges heat and performs mechanical work. A single curve on a $P$-$T$ or $V$-$T$ graph can tell you whether a gas is expanding, compressing, absorbing heat, or delivering useful work, provided you know how to read its geometry and translate between coordinate planes.

Think of a car engine or a power plant: the working gas repeatedly passes through heating, expansion, cooling, and compression, returning to its starting state at the end of each cycle. Engineers do not just track one number; they convert between $P$-$V$, $P$-$T$, and $V$-$T$ views to compute the **net work output**, identify where **peak temperature** occurs (critical for material limits), and calculate **cycle efficiency** ($\eta$).

**Prerequisites:** Before starting this lesson, you should be comfortable with the ideal gas law ($PV = nRT$), the first law of thermodynamics ($\Delta Q = \Delta U + \Delta W$), internal energy change ($\Delta U = nC_V\Delta T$), and standard molar heat capacities for a monoatomic ideal gas ($C_V = \frac{3R}{2}$, $C_P = \frac{5R}{2}$).

## Reading Volume Changes from a $P$-$T$ Diagram

When you look at a $P$-$V$ diagram, spotting expansion or compression is immediate because volume $V$ is on the horizontal axis. On a $P$-$T$ diagram, however, volume is hidden. How can you tell whether the gas expands or compresses along a path $A \to B$?

![Constant-volume rays on a pressure-temperature diagram](assets/isochors-p-t.webp)
*Figure: Lines of constant volume (isochors) on a P-T diagram are straight rays passing through the origin; steeper rays correspond to smaller volumes.*

The trick is to connect each state $(P, T)$ to the origin $O$ with a straight ray. From the ideal gas law $PV = nRT$, we can isolate the ratio $\frac{P}{T}$:

$$
\tan\theta = \frac{P}{T} = \frac{nR}{V}
$$

Here, $\theta$ is the angle that the ray from the origin makes with the horizontal $T$-axis. Since $n$ and $R$ are constant for a fixed sample of gas, the slope of this ray is inversely proportional to the volume:

$$
\text{slope} \propto \frac{1}{V}
$$

This gives a simple visual rule:

- **Ray gets flatter ($\theta$ decreases, slope decreases):** $\frac{1}{V}$ decreases, so **volume $V$ increases** (expansion).
- **Ray gets steeper ($\theta$ increases, slope increases):** $\frac{1}{V}$ increases, so **volume $V$ decreases** (compression).
- **Path lies on a straight line passing through the origin:** $\theta$ is constant, so **volume $V$ is constant** (isochoric process).

For example, if a process moves along a straight segment $A \to B$ with a positive $P$-intercept (so the line does not pass through the origin), drawing rays from $O$ to successive points from $A$ to $B$ shows $\theta$ decreasing, meaning the gas **expands**. On a path $B \to C$ where the angle $\theta$ first decreases and then increases (for instance, along a curve or segment turning toward the $T$-axis and then away, or curving past a tangent ray from the origin), the volume **first increases and then decreases**.

## Converting Linear $P$-$V$ Processes to Parabolic $T$-$V$ Curves

A straight line with a negative slope on a $P$-$V$ diagram is one of the most common processes in thermodynamics problems. Even though $P$ decreases steadily as $V$ increases, the temperature $T$ does **not** change linearly in fact, it rises to a peak and then falls back down!

To see why, consider a straight line $A \to B$ on a $P$-$V$ diagram connecting $A(V_0, 2P_0)$ to $B(2V_0, P_0)$.

### Step 1: Write the Linear $P$-$V$ Equation

The slope of the line from $A$ to $B$ is:

$$
m = \frac{P_0 - 2P_0}{2V_0 - V_0} = -\frac{P_0}{V_0}
$$

Using point-slope form starting at $A(V_0, 2P_0)$:

$$
P - 2P_0 = -\frac{P_0}{V_0}(V - V_0)
$$

$$
P = -\frac{P_0}{V_0}V + 3P_0
$$

### Step 2: Substitute the Ideal Gas Law to Get $T(V)$

Replace $P$ with $\frac{nRT}{V}$:

$$
\frac{nRT}{V} = -\frac{P_0}{V_0}V + 3P_0
$$

Multiply both sides by $V$ and divide by $nR$:

$$
T = -\frac{P_0}{nRV_0}V^2 + \frac{3P_0}{nR}V
$$

Because the $V^2$ term has a negative coefficient, the $T$-$V$ graph is a **downward-opening parabola**.

### Step 3: Find the Maximum Temperature

To locate the peak of the parabola, differentiate $T$ with respect to $V$ and set $\frac{dT}{dV} = 0$:

$$
\frac{dT}{dV} = -\frac{2P_0}{nRV_0}V + \frac{3P_0}{nR} = 0 \implies V = \frac{3V_0}{2}
$$

Substituting $V = \frac{3V_0}{2}$ back into $T(V)$ gives the maximum temperature:

$$
T_{\max} = -\frac{P_0}{nRV_0}\left(\frac{3V_0}{2}\right)^2 + \frac{3P_0}{nR}\left(\frac{3V_0}{2}\right) = \frac{9P_0 V_0}{4nR}
$$

Notice that at the endpoints $A(V_0, 2P_0)$ and $B(2V_0, P_0)$, the temperatures are equal: $T_A = T_B = \frac{2P_0 V_0}{nR}$. The temperature rises smoothly from $\frac{2P_0 V_0}{nR}$ to $\frac{9P_0 V_0}{4nR}$ at the midpoint $V = \frac{3V_0}{2}$, and then returns to $\frac{2P_0 V_0}{nR}$ at $B$.

## Cycle Efficiency and Graph Conversions

In any cyclic process, the gas returns to its initial state, so the net change in internal energy is zero ($\Delta U_{\text{cycle}} = 0$). By the first law of thermodynamics, the net work done by the gas equals the net heat exchanged over the cycle:

![Closed thermodynamic cycle on a pressure-volume diagram](assets/pv-simple-cycle.webp)
*Figure: A closed thermodynamic cycle on a P-V diagram where the enclosed area represents the net work done per cycle.*

$$
\Delta W_{\text{cycle}} = \Delta Q_{\text{net}} = \sum \Delta Q_i
$$

On a $P$-$V$ diagram, $\Delta W_{\text{cycle}}$ equals the **enclosed area** of the loop: positive if the cycle runs **clockwise** and negative if **counterclockwise**.

The **thermal efficiency** $\eta$ of a cycle measures what fraction of the *absorbed* heat is converted into net work:

$$
\eta = \left(\frac{\Delta W_{\text{cycle}}}{\Delta Q_{\text{supplied}}}\right) \times 100\%
$$

Here, $\Delta Q_{\text{supplied}}$ is the sum of **only the positive heat terms** ($\Delta Q > 0$) the heat actually put into the gas during the cycle. Heat rejected ($\Delta Q < 0$) is excluded from the denominator.

```mermaid
flowchart TD
    A["Identify each segment: Isobaric, Isochoric, Isothermal, or Polytropic"] --> B["Convert cycle to P-V, V-T, or P-T coordinates"]
    B --> C["Compute work W and internal energy change dU per segment"]
    C --> D["Find heat dQ = dU + W for every segment"]
    D --> E["Sum positive dQ terms for Q_supplied and all dQ terms for W_cycle"]
    E --> F["Calculate efficiency eta = (W_cycle / Q_supplied) x 100%"]
```

## Worked Examples

### Example 1: Converting a $P$-$T$ Cycle with a $PT = \text{const.}$ Curve

**Problem:** Two moles ($n = 2\text{ mol}$) of an ideal monoatomic gas are taken through a cyclic process $ABCA$ shown on a $P$-$T$ diagram:
- State $A$: pressure $P_1$, temperature $600\text{ K}$
- State $B$: pressure $2P_1$, temperature $300\text{ K}$
- State $C$: pressure $2P_1$, temperature $600\text{ K}$
- Process $A \to B$ follows the curve $PT = \text{const.}$
- Process $B \to C$ is a horizontal segment at $P = 2P_1$
- Process $C \to A$ is a vertical segment at $T = 600\text{ K}$

Find: (1) how the cycle looks on $P$-$V$ and $V$-$T$ diagrams, (2) the work done by the gas during $AB$, and (3) the heat absorbed or released in each process, along with the cycle efficiency $\eta$. (Take $R = \frac{25}{3}\text{ J mol}^{-1}\text{K}^{-1}$ and $\ln 2 \approx 0.7$.)

**Idea / Strategy:** Convert the $PT = K$ relation into $P$-$V$ form using $PV = nRT$ to identify the polytropic exponent $x$. Once $x$ is known, use the polytropic work and molar heat capacity formulas, then apply standard isobaric and isothermal formulas to the remaining steps.

**Solution:**

**Part 1: Converting to $P$-$V$ and $V$-$T$ Diagrams**

For process $A \to B$, we are given $PT = K$. Substituting $T = \frac{PV}{nR}$:

$$
P\left(\frac{PV}{nR}\right) = K \implies P^2 V = nRK = \text{const.} \implies PV^{1/2} = \text{const.}
$$

Thus, $AB$ is a **polytropic process** with $x = \frac{1}{2}$. Checking its shape on the $P$-$V$ diagram: $P \propto V^{-1/2}$, so $\frac{dP}{dV} < 0$ and $\frac{d^2P}{dV^2} > 0$ (a downward-sloping, concave-up curve). Since pressure doubles from $P_1$ to $2P_1$ while temperature halves from $600\text{ K}$ to $300\text{ K}$, volume drops to one-fourth: $V_B = \frac{V_A}{4}$.

- **$B \to C$:** $P = 2P_1 = \text{const.}$ (isobaric heating from $300\text{ K}$ to $600\text{ K}$), so volume doubles: $V_C = 2V_B = \frac{V_A}{2}$. On $P$-$V$, this is a horizontal line to the right; on $V$-$T$, it is a straight line passing through the origin.
- **$C \to A$:** $T = 600\text{ K} = \text{const.}$ (isothermal expansion from $2P_1$ to $P_1$ and from $V_C$ to $V_A$). On $P$-$V$, this is a rectangular hyperbola $PV = \text{const.}$; on $V$-$T$, it is a vertical line upward at $T = 600\text{ K}$.

Note that on the $V$-$T$ diagram, $AB$ satisfies $T \propto V^{-1}$? Let's check: since $PT = K$ and $P = \frac{nRT}{V}$, we get $\frac{nRT^2}{V} = K$, so $V \propto T^2$ an upward-opening parabola from $B(300\text{ K}, V_B)$ to $A(600\text{ K}, V_A)$.

**Part 2: Work Done During Process $AB$**

For a polytropic process $PV^x = \text{const.}$ ($x \neq 1$), the work done by the gas is:

$$
\Delta W_{AB} = \frac{P_A V_A - P_B V_B}{x - 1} = \frac{nR(T_A - T_B)}{x - 1}
$$

Substituting $n = 2$, $x = \frac{1}{2}$, $T_A = 600\text{ K}$, and $T_B = 300\text{ K}$:

$$
\Delta W_{AB} = \frac{2R(600 - 300)}{\frac{1}{2} - 1} = \frac{600R}{-\frac{1}{2}} = -1200R
$$

Using $R = \frac{25}{3}\text{ J mol}^{-1}\text{K}^{-1}$:

$$
\Delta W_{AB} = -1200 \times \frac{25}{3} = -10^4\text{ J}
$$

The negative sign confirms that the gas is **compressed** along $A \to B$, with $10^4\text{ J}$ of work done on the gas (magnitude $10^4\text{ J}$).

**Part 3: Heat per Process and Cycle Efficiency**

For the polytropic process $A \to B$ ($x = \frac{1}{2}$) of a monoatomic gas ($C_V = \frac{3R}{2}$), the molar heat capacity is:

$$
C = C_V + \frac{R}{1 - x} = \frac{3R}{2} + \frac{R}{1 - \frac{1}{2}} = \frac{3R}{2} + 2R = \frac{7R}{2}
$$

Therefore, the heat exchanged in each process is:

$$
\Delta Q_{AB} = nC(T_B - T_A) = 2 \times \frac{7R}{2} \times (300 - 600) = -2100R\text{ J (heat released)}
$$

$$
\Delta Q_{BC} = nC_P(T_C - T_B) = 2 \times \frac{5R}{2} \times (600 - 300) = +1500R\text{ J (heat absorbed)}
$$

$$
\Delta Q_{CA} = nRT_C \ln\left(\frac{P_C}{P_A}\right) = 2R(600)\ln\left(\frac{2P_1}{P_1}\right) = 1200R\ln 2 \approx 1200R(0.7) = +840R\text{ J (heat absorbed)}
$$

Now compute the net work and total heat absorbed:

$$
\Delta W_{\text{cycle}} = \Delta Q_{AB} + \Delta Q_{BC} + \Delta Q_{CA} = -2100R + 1500R + 840R = 240R\text{ J}
$$

$$
\Delta Q_{\text{supplied}} = \Delta Q_{BC} + \Delta Q_{CA} = 1500R + 840R = 2340R\text{ J}
$$

Finally, the cycle efficiency is:

$$
\eta = \frac{240R}{2340R} \times 100\% \approx 10.26\%
$$

---

### Example 2: Converting a $V$-$T$ Cycle $ABCD$ and Finding Efficiency

**Problem:** Two moles ($n = 2\text{ mol}$) of an ideal monoatomic gas undergo a cyclic process $ABCD$ on a $V$-$T$ diagram:
- $A \to B$: straight line passing through the origin from $(T_A = 300\text{ K}, V_A)$ to $(T_B = 600\text{ K}, V_B)$, with $\frac{V_B}{V_A} = 2$.
- $B \to C$: vertical line upward at $T = 600\text{ K}$ from $V_B$ to $V_D$, with $\frac{V_D}{V_A} = 4$ (so $\frac{V_D}{V_B} = 2$).
- $C \to D$: horizontal line to the left at $V = V_D$ from $600\text{ K}$ to $300\text{ K}$.
- $D \to A$: vertical line downward at $T = 300\text{ K}$ from $V_D$ to $V_A$.

Find: (1) the cycle on $P$-$V$ and $P$-$T$ diagrams, (2) the heat absorbed or evolved in each process, and (3) the efficiency $\eta$ of the cycle.

**Idea / Strategy:** A straight line through the origin on a $V$-$T$ diagram means $V \propto T$, which is an isobaric process. Vertical lines on $V$-$T$ are isothermal, and horizontal lines are isochoric. Identify all four segments, compute $\Delta Q$ for each, and take the ratio of net work to heat absorbed.

**Solution:**

**Part 1: Process Identification and Diagram Conversion**

- **$A \to B$:** $V = KT$ (straight line through origin on $V$-$T$) $\implies$ **isobaric** heating ($P_A = P_B$). On $P$-$V$, this is a horizontal line to the right from $V_A$ to $V_B$; on $P$-$T$, it is a horizontal line to the right from $300\text{ K}$ to $600\text{ K}$.
- **$B \to C$:** $T = 600\text{ K} = \text{const.}$ with volume doubling ($V_B \to V_D = 2V_B$) $\implies$ **isothermal** expansion ($P$ halves from $P_B$ to $P_C = \frac{P_B}{2}$). On $P$-$V$, this is a downward hyperbola; on $P$-$T$, it is a vertical line downward at $600\text{ K}$.
- **$C \to D$:** $V = V_D = \text{const.}$ with temperature halving ($600\text{ K} \to 300\text{ K}$) $\implies$ **isochoric** cooling ($P$ halves from $P_C$ to $P_D = \frac{P_C}{2} = \frac{P_B}{4}$). On $P$-$V$, this is a vertical line downward at $V_D$; on $P$-$T$, it is a straight line toward the origin.
- **$D \to A$:** $T = 300\text{ K} = \text{const.}$ with volume dropping by a factor of $4$ ($V_D \to V_A = \frac{V_D}{4}$) $\implies$ **isothermal** compression ($P$ quadruples from $P_D$ back to $P_A$). On $P$-$V$, this is an upward hyperbola; on $P$-$T$, it is a vertical line upward at $300\text{ K}$.

**Part 2: Heat Absorbed or Evolved per Process**

For $n = 2\text{ mol}$ of a monoatomic gas ($C_V = \frac{3R}{2}$, $C_P = \frac{5R}{2}$):

$$
\Delta Q_{AB} = nC_P\Delta T = 2 \times \frac{5R}{2} \times (600 - 300) = +1500R\text{ J}
$$

$$
\Delta Q_{BC} = nRT_B \ln\left(\frac{V_D}{V_B}\right) = 2R(600)\ln 2 = +1200R\ln 2\text{ J}
$$

$$
\Delta Q_{CD} = nC_V\Delta T = 2 \times \frac{3R}{2} \times (300 - 600) = -900R\text{ J}
$$

$$
\Delta Q_{DA} = nRT_D \ln\left(\frac{V_A}{V_D}\right) = 2R(300)\ln\left(\frac{1}{4}\right) = -1200R\ln 2\text{ J}
$$

**Part 3: Cycle Efficiency**

Net work done in the cycle equals the sum of all four heat terms:

$$
\Delta W_{\text{cycle}} = 1500R + 1200R\ln 2 - 900R - 1200R\ln 2 = 600R\text{ J}
$$

Total heat absorbed includes only the positive terms ($\Delta Q_{AB}$ and $\Delta Q_{BC}$):

$$
\Delta Q_{\text{supplied}} = 1500R + 1200R\ln 2\text{ J}
$$

Therefore, the efficiency is:

$$
\eta = \frac{600R}{1500R + 1200R\ln 2} \times 100\% = \frac{2}{5 + 4\ln 2} \times 100\% \approx 25.7\%
$$

---

### Example 3: Triangular $P$-$V$ Cycle and Maximum Temperature

**Problem:** One mole ($n = 1\text{ mol}$) of an ideal monoatomic gas is taken through a clockwise triangular cycle $ABCA$ on a $P$-$V$ diagram with vertices $A(V_0, P_0)$, $B(V_0, 3P_0)$, and $C(2V_0, P_0)$. Find: (1) the work done by the gas per cycle, (2) the heat absorbed or evolved during each process, and (3) the maximum temperature attained during the cycle.

**Idea / Strategy:** Compute the cycle work from the triangle's area, find $\Delta Q_{AB}$ and $\Delta Q_{CA}$ directly as isochoric and isobaric processes, and use $\Delta Q_{\text{cycle}} = \Delta W_{\text{cycle}}$ to get $\Delta Q_{BC}$. For the maximum temperature, convert the linear equation of segment $BC$ into a quadratic $T(V)$ function and maximize it.

**Solution:**

**Part 1: Work Done per Cycle and per Process**

Since the triangular loop $ABCA$ runs clockwise on the $P$-$V$ diagram, the net work done by the gas is positive and equals the area of the triangle:

$$
\Delta W_{\text{cycle}} = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2}(2V_0 - V_0)(3P_0 - P_0) = P_0 V_0
$$

Breaking this down by process:
- $\Delta W_{AB} = 0$ (isochoric at $V_0$)
- $\Delta W_{CA} = P_0(V_0 - 2V_0) = -P_0 V_0$ (isobaric compression at $P_0$)
- $\Delta W_{BC} = \Delta W_{\text{cycle}} - \Delta W_{AB} - \Delta W_{CA} = P_0 V_0 - 0 - (-P_0 V_0) = 2P_0 V_0$

**Part 2: Heat Absorbed or Evolved per Process**

Using $C_V = \frac{3R}{2}$ and $C_P = \frac{5R}{2}$ for a monoatomic gas, along with $nR\Delta T = \Delta(PV)$:

- **$A \to B$ (isochoric):**

$$
\Delta Q_{AB} = nC_V\Delta T = \frac{3}{2}nR(T_B - T_A) = \frac{3}{2}V_0(3P_0 - P_0) = 3P_0 V_0
$$

- **$C \to A$ (isobaric):**

$$
\Delta Q_{CA} = nC_P\Delta T = \frac{5}{2}nR(T_A - T_C) = \frac{5}{2}P_0(V_0 - 2V_0) = -\frac{5}{2}P_0 V_0
$$

- **$B \to C$ (from $\Delta Q_{AB} + \Delta Q_{BC} + \Delta Q_{CA} = \Delta W_{\text{cycle}}$):**

$$
3P_0 V_0 + \Delta Q_{BC} - \frac{5}{2}P_0 V_0 = P_0 V_0 \implies \Delta Q_{BC} = P_0 V_0 - \frac{1}{2}P_0 V_0 = \frac{1}{2}P_0 V_0
$$

**Part 3: Maximum Temperature Attained During the Cycle**

At the vertices, $T_A = \frac{P_0 V_0}{nR}$, $T_B = \frac{3P_0 V_0}{nR}$, and $T_C = \frac{2P_0 V_0}{nR}$. Along the negative-slope segment $BC$ connecting $(V_0, 3P_0)$ to $(2V_0, P_0)$, the temperature first rises and then falls.

Write the equation of line $BC$:

$$
P - 3P_0 = \frac{P_0 - 3P_0}{2V_0 - V_0}(V - V_0) = -\frac{2P_0}{V_0}(V - V_0)
$$

$$
P = -\frac{2P_0}{V_0}V + 5P_0
$$

Substitute $P = \frac{nRT}{V}$:

$$
\frac{nRT}{V} = -\frac{2P_0}{V_0}V + 5P_0 \implies T = -\frac{2P_0}{nRV_0}V^2 + \frac{5P_0}{nR}V
$$

Differentiate with respect to $V$ and set $\frac{dT}{dV} = 0$:

$$
\frac{dT}{dV} = -\frac{4P_0}{nRV_0}V + \frac{5P_0}{nR} = 0 \implies V = \frac{5V_0}{4}
$$

Since $\frac{5V_0}{4}$ lies between $V_0$ and $2V_0$, the peak occurs on segment $BC$. Substituting $V = \frac{5V_0}{4}$ into $T(V)$:

$$
T_{\max} = -\frac{2P_0}{nRV_0}\left(\frac{25V_0^2}{16}\right) + \frac{5P_0}{nR}\left(\frac{5V_0}{4}\right) = \frac{P_0 V_0}{nR}\left(-\frac{25}{8} + \frac{25}{4}\right) = \frac{25P_0 V_0}{8nR}
$$

With $n = 1\text{ mol}$, $T_{\max} = \frac{25P_0 V_0}{8R}$ (which is greater than $T_B = \frac{3P_0 V_0}{R} = \frac{24P_0 V_0}{8R}$).

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| $P$-$T$ ray slope | $\tan\theta = \frac{P}{T} = \frac{nR}{V}$ | Slope from origin $\propto \frac{1}{V}$ ($\text{Pa K}^{-1}$) |
| Polytropic work ($x \neq 1$) | $\Delta W = \frac{P_i V_i - P_f V_f}{x - 1} = \frac{nR(T_i - T_f)}{x - 1}$ | Work done by gas in $PV^x = K$ ($\text{J}$) |
| Polytropic molar heat capacity | $C = C_V + \frac{R}{1 - x}$ | Heat capacity for $PV^x = K$ ($\text{J mol}^{-1}\text{K}^{-1}$) |
| Cycle efficiency | $\eta = \left(\frac{\Delta W_{\text{cycle}}}{\Delta Q_{\text{supplied}}}\right) \times 100\%$ | Ratio of net work to heat absorbed ($\%$) |
| Peak $T$ on linear $P$-$V$ | $\frac{dT}{dV} = 0$ on $T(V) = \frac{P(V)V}{nR}$ | Maximum temperature along segment ($\text{K}$) |

## Common Mistakes and JEE Traps

| Common Mistake | Correct Approach |
| :--- | :--- |
| **Wrong:** Using $\frac{dP}{dT}$ (tangent slope) to compare volumes on a $P$-$T$ diagram. | **Right:** Volume depends on $\frac{P}{T} = \tan\theta$, which is the slope of the **secant ray from the origin** $O$, not the local tangent slope of the curve. |
| **Wrong:** Including negative $\Delta Q$ terms (heat released) in $\Delta Q_{\text{supplied}}$ when computing efficiency $\eta$. | **Right:** $\Delta Q_{\text{supplied}}$ is the sum of **only positive $\Delta Q$ terms**. Including negative terms gives $\frac{\Delta W_{\text{cycle}}}{\Delta Q_{\text{net}}} = 100\%$ every time! |
| **Wrong:** Assuming the highest temperature in a linear $P$-$V$ process must occur at one of the endpoints. | **Right:** A negative-slope straight line on $P$-$V$ maps to a downward-opening parabola on $T$-$V$. Always check $\frac{dT}{dV} = 0$; if the vertex $V$ lies inside the segment, $T_{\max}$ is higher than both endpoints. |
| **Wrong:** Ignoring the sign of $\Delta W$ in $\Delta W = \frac{nR(T_i - T_f)}{x - 1}$ during compression. | **Right:** Check whether volume increases or decreases. When $V$ decreases (as in $A \to B$ of Example 1), work done *by* the gas must be negative. |

## Quick Check (Try It Yourself)

1. On a $P$-$T$ diagram, an ideal gas moves along a straight line from $A(T_0, P_0)$ to $B(2T_0, 3P_0)$. Does the gas expand, compress, or stay at constant volume?

<details>
<summary>Show Answer & Explanation</summary>

The gas **compresses** (volume decreases). At state $A$, the ray from the origin has slope $\frac{P_0}{T_0}$. At state $B$, the ray from the origin has slope $\frac{3P_0}{2T_0} = 1.5\frac{P_0}{T_0}$. Since $\text{slope} = \frac{nR}{V}$ increases from $A$ to $B$, the volume $V$ must decrease.

</details>

2. An ideal gas undergoes a process where $PT^2 = \text{const.}$ What is the polytropic exponent $x$ in $PV^x = \text{const.}$?

<details>
<summary>Show Answer & Explanation</summary>

$x = \frac{1}{3}$. Substitute $T = \frac{PV}{nR}$ into $PT^2 = K$:

$$
P\left(\frac{PV}{nR}\right)^2 = K \implies P^3 V^2 = \text{const.} \implies P V^{2/3} = \text{const.}
$$

Wait let's check the exponent carefully: $P^3 V^2 = \text{const.}$ Raising both sides to the power $\frac{1}{3}$ gives $P V^{2/3} = \text{const.}$, so $x = \frac{2}{3}$.

</details>

3. In a cyclic process, a monoatomic gas absorbs $800\text{ J}$ in step $1$, absorbs $400\text{ J}$ in step $2$, and releases $900\text{ J}$ in step $3$. What is the thermal efficiency of the cycle?

<details>
<summary>Show Answer & Explanation</summary>

$25\%$. First find the net work:

$$
\Delta W_{\text{cycle}} = \Delta Q_{\text{net}} = 800 + 400 - 900 = 300\text{ J}
$$

Next, sum only the positive heat terms for $\Delta Q_{\text{supplied}}$:

$$
\Delta Q_{\text{supplied}} = 800 + 400 = 1200\text{ J}
$$

Then:

$$
\eta = \frac{300}{1200} \times 100\% = 25\%
$$

</details>

