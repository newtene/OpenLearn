## Introduction

When you flip on a wall switch connected to a simple light bulb, the current jumps to its steady value almost instantaneously. Put a coil of wire an **inductor** in that same DC circuit, and everything changes. The current no longer leaps; instead, it rises smoothly along an exponential curve. Similarly, when you disconnect the battery and give the inductor a closed path, the current does not drop to zero immediately it decays gradually. Understanding this transient rise and fall of current in **resistor-inductor (R-L) DC circuits** is essential for designing electromagnets, relays, power supplies, and switching networks, and it is a high-yield topic in physics problem-solving.

Think of an inductor as a heavy flywheel attached to a water pipe. When you suddenly open a valve (closing the switch), the water wants to rush forward, but the heavy flywheel resists any sudden change in speed so the flow starts at zero and gradually builds up. Once the flywheel is spinning at full speed, it offers almost no resistance to steady flow. If you then divert the water into a closed loop without the pump (opening the battery switch), the flywheel's inertia keeps the water circulating for a while until friction (the resistor) brings it to a stop.

### Prerequisites

Before diving in, make sure you are comfortable with:
- **Kirchhoff's Voltage Law (KVL)** and **Kirchhoff's Current Law (KCL)** for DC loops.
- **Self-inductance ($L$)**: the property of a coil that opposes any change in current through it, producing an induced EMF $\varepsilon = -L \frac{dI}{dt}$ and a potential drop $L \frac{dI}{dt}$ in the direction of chosen current $I$.
- **Basic integration** of $\int \frac{dx}{a + bx}$ and $\int e^{kx}\,dx$.

---

## Current Growth in an R-L DC Circuit

Consider a resistor $R$ and a pure inductor $L$ connected in series with a DC battery of constant EMF $E$ and a switch. Before the switch is closed, there is no current in the circuit.

![Series RL circuit diagram with a switch, resistor R, and inductor L](assets/rl-series-open-closed.webp)
*Figure: Series R-L circuit diagram showing a switch closing to connect a resistor R and inductor L in series.*

### Setting Up the EMF Equation

At the instant the switch is closed ($t = 0$), current $I$ begins to grow. Because the current is increasing ($\frac{dI}{dt} > 0$), the inductor opposes this increase by developing a back EMF of magnitude $L \frac{dI}{dt}$. Applying Kirchhoff's Voltage Law around the loop in the direction of current $I$:

$$
E - IR - L \frac{dI}{dt} = 0
$$

Rearranging gives the fundamental **EMF equation for current growth**:

$$
E = IR + L \frac{dI}{dt}
$$

### Deriving the Exponential Growth Formula

To find the current $I$ at any instant $t$, we separate the variables $I$ and $t$ in the EMF equation:

$$
L \frac{dI}{dt} = E - IR \implies \frac{dI}{E - IR} = \frac{dt}{L}
$$

Integrating from $I = 0$ at $t = 0$ to $I$ at time $t$:

$$
\int_0^I \frac{dI}{E - IR} = \int_0^t \frac{dt}{L}
$$

$$
-\frac{1}{R} \ln\left(\frac{E - IR}{E}\right) = \frac{t}{L}
$$

$$
\ln\left(1 - \frac{IR}{E}\right) = -\frac{Rt}{L}
$$

Exponentiating both sides and solving for $I$:

$$
1 - \frac{IR}{E} = e^{-Rt/L} \implies I = \frac{E}{R}\left(1 - e^{-Rt/L}\right)
$$

Defining the **peak (steady-state) current** $I_0 = \frac{E}{R}$ and the **time constant** $\lambda = \frac{L}{R}$, we get the standard growth equation:

$$
I = I_0 \left(1 - e^{-t/\lambda}\right)
$$

### Open-Circuit and Short-Circuit Behavior

An inductor's behavior at the two time extremes gives us a powerful shortcut for analyzing complex circuits without solving differential equations:

- **Just after closing the switch ($t = 0$)**: Substituting $t = 0$ gives $I = I_0(1 - e^0) = 0$. Because current through an inductor cannot change instantaneously, the inductor behaves like an **open circuit** (offering infinite resistance) at $t = 0$.
- **Long after closing the switch ($t \to \infty$)**: As $t \to \infty$, $e^{-t/\lambda} \to 0$, so $I \to I_0 = \frac{E}{R}$. Once the current becomes constant, $\frac{dI}{dt} = 0$, so the potential drop $L \frac{dI}{dt}$ across the inductor vanishes. The inductor behaves like a **simple connecting wire (short circuit)** offering zero resistance.

Notice a key property of the final, steady, or ultimate current:

$$
I_0 = \frac{E}{R}
$$

The **peak value of current in the circuit does not depend on the self-inductance $L$** of the coil.

### The Time Constant ($\lambda$)

The ratio $\lambda = \frac{L}{R}$ has units of seconds and is called the **time constant** of the R-L circuit:

$$
\lambda = \frac{L}{R}\text{ s}
$$

Setting $t = \lambda$ in the growth equation:

$$
I(\lambda) = I_0\left(1 - e^{-1}\right) \approx I_0(1 - 0.37) = 0.63 I_0
$$

Thus, the **time constant $\lambda$ is the time in which the current increases to $63\%$ (or $0.63$ times) of its peak value $I_0$**.

### Rate of Growth of Current

Differentiating $I = I_0(1 - e^{-t/\lambda})$ with respect to time gives the **rate of growth of current** at any instant:

$$
\frac{dI}{dt} = \frac{I_0}{\lambda} e^{-t/\lambda} = \frac{E}{R} \cdot \frac{R}{L} e^{-t/\lambda} = \frac{E}{L} e^{-t/\lambda}
$$

- **At $t = 0$**: The rate of growth is at its **maximum**:

$$
\left(\frac{dI}{dt}\right)_{\max} = \frac{E}{L}
$$

Notice that this **maximum (initial) rate of growth does not depend on the resistance $R$**.
- **As $t \to \infty$**: $e^{-t/\lambda} \to 0$, so $\frac{dI}{dt} \to 0$ as the current reaches its steady value.

---

## Current Decay in an R-L DC Circuit

Suppose the current has reached its steady-state value $I_0 = \frac{E}{R}$. Now, we suddenly cut off the battery from the circuit while keeping a closed loop through the resistor $R$ and inductor $L$ (for example, by throwing a two-way switch from position 1 to position 2). Let this instant be our new $t = 0$.

### Setting Up the EMF Equation

Because the battery is removed ($E = 0$ in the loop), KVL gives the **EMF equation for current decay**:

$$
IR + L \frac{dI}{dt} = 0
$$

### Deriving the Exponential Decay Formula

Separating variables and integrating from $I = I_0$ at $t = 0$ to $I$ at time $t$:

$$
\frac{dI}{I} = -\frac{R}{L}\,dt \implies \int_{I_0}^I \frac{dI}{I} = -\frac{R}{L} \int_0^t dt
$$

$$
\ln\left(\frac{I}{I_0}\right) = -\frac{Rt}{L} = -\frac{t}{\lambda}
$$

Exponentiating both sides:

$$
I = I_0 e^{-t/\lambda}
$$

- **Just after switching off ($t = 0$)**: $I = I_0 = \frac{E}{R}$. The inductor prevents the current from dropping suddenly.
- **Long after switching off ($t \to \infty$)**: $I \to 0$. All magnetic energy stored in the inductor has been dissipated as heat in the resistor.

### Time Constant ($\lambda$) for Decay

Setting $t = \lambda = \frac{L}{R}$ in the decay equation:

$$
I(\lambda) = I_0 e^{-1} \approx 0.37 I_0
$$

Thus, during decay, the **time constant $\lambda$ is the time in which the current decreases to $37\%$ (or $0.37$ times) of its peak value $I_0$**.

### Rate of Decay of Current

Differentiating $I = I_0 e^{-t/\lambda}$ gives $\frac{dI}{dt} = -\frac{I_0}{\lambda} e^{-t/\lambda} = -\frac{E}{L} e^{-t/\lambda}$. Expressing the magnitude of the **rate of decay**:

$$
-\frac{dI}{dt} = \frac{E}{L} e^{-t/\lambda}
$$

- **At $t = 0$**: The rate of decay is maximum, $\left(-\frac{dI}{dt}\right)_{\max} = \frac{E}{L}$.
- **As $t \to \infty$**: $-\frac{dI}{dt} \to 0$.

---

## Graphs for Current and Rate of Change

Understanding how both $I(t)$ and $\frac{dI}{dt}$ evolve over time helps you read circuit behavior at a glance:

| Process | Quantity | At $t = 0$ | At $t = \lambda$ | As $t \to \infty$ | Curve Shape |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Growth** | Current $I$ | $0$ | $0.63 I_0$ | $I_0 = \frac{E}{R}$ | Exponentially rising, concave down, approaching horizontal asymptote $I_0$ |
| **Growth** | Rate $\frac{dI}{dt}$ | $\frac{E}{L}$ (max) | $0.37 \frac{E}{L}$ | $0$ | Exponentially decreasing, concave up, approaching $0$ |
| **Decay** | Current $I$ | $I_0 = \frac{E}{R}$ (max) | $0.37 I_0$ | $0$ | Exponentially decreasing, concave up, approaching $0$ |
| **Decay** | Rate $-\frac{dI}{dt}$ | $\frac{E}{L}$ (max) | $0.37 \frac{E}{L}$ | $0$ | Exponentially decreasing, concave up, approaching $0$ |

Notice that for **both growth and decay**, the magnitude of the rate of change $\left|\frac{dI}{dt}\right|$ starts at $\frac{E}{L}$ and decays exponentially to zero with the exact same time constant $\lambda = \frac{L}{R}$.

---

## Strategy Flowchart for Any R-L DC Circuit

```mermaid
flowchart TD
    A["Identify what the problem asks"] --> B{"Which instant?"}
    B -->|"At t = 0 (just switched)"| C["Replace inductor with an OPEN circuit if initially zero current, or keep its pre-switch current I_0 constant"]
    B -->|"At t -> infinity (steady state)"| D["Replace inductor with a SHORT circuit (zero-resistance wire) and use DC Ohm's law"]
    B -->|"At intermediate time t"| E["Find R_eq across inductor (with independent voltage sources shorted) for tau = L / R_eq, or write KVL loop equations"]
```

---

## Progressive Worked Examples

### Example 1: Multi-Resistor R-L Circuit (Time Constant and Steady-State Currents)

In a multi-resistor DC network powered by a $12\text{ V}$ battery, a $12\text{ H}$ inductor is connected in series with a $4\ \Omega$ resistor, and the network contains additional $4\ \Omega$, $6\ \Omega$, and $8\ \Omega$ resistors such that:
1. With the $12\text{ V}$ source shorted out, the equivalent resistance seen across the $12\text{ H}$ inductor is $12\ \Omega$.
2. In the steady-state equivalent circuit, a $12\ \Omega$ branch (made of three $4\ \Omega$ resistors in series) is in parallel with a $6\ \Omega$ resistor, and this parallel combination is in series with the $8\ \Omega$ resistor and the $12\text{ V}$ battery.

Find the time constant $\tau$ of the circuit, the steady-state current through the inductance, and the steady-state current through the $4\ \Omega$ resistor branch.

**Idea / Strategy:** To find the time constant of a multi-resistor R-L circuit, short all ideal voltage sources and find the equivalent resistance $R_{\text{eq}}$ across the inductor, then compute $\tau = \frac{L}{R_{\text{eq}}}$. For steady state ($t \to \infty$), treat the inductor as a short circuit and use standard series-parallel current division.

1. **Time constant ($\tau$):**
   With the $12\text{ V}$ battery shorted, the equivalent resistance across the $12\text{ H}$ inductor is $R_{\text{eq}} = 12\ \Omega$.

$$
\tau = \frac{L}{R_{\text{eq}}} = \frac{12\text{ H}}{12\ \Omega} = 1\text{ s}
$$

2. **Steady-state total current:**
   In steady state, the $12\ \Omega$ branch and the $6\ \Omega$ resistor are in parallel:

$$
R_{\parallel} = \frac{12 \times 6}{12 + 6} = \frac{72}{18} = 4\ \Omega
$$

Adding the $8\ \Omega$ resistor in series gives the total circuit resistance:

$$
R_{\text{total}} = 4\ \Omega + 8\ \Omega = 12\ \Omega
$$

So the total steady-state current drawn from the $12\text{ V}$ battery (and flowing through the inductance) is:

$$
I = \frac{12\text{ V}}{12\ \Omega} = 1\text{ A}
$$

3. **Steady-state current through the $4\ \Omega$ resistor branch:**
   Using current division between the $6\ \Omega$ branch and the $12\ \Omega$ branch (which contains the $4\ \Omega$ resistor):

$$
I_{4\ \Omega} = \frac{6}{6 + 12} \times 1\text{ A} = \frac{6}{18}\text{ A} = \frac{1}{3}\text{ A}
$$

---

### Example 2: Switched R-L Network at $t = 0$ and $t \to \infty$

In the circuit below, a battery of EMF $\varepsilon$ and a switch (closed at $t = 0$) are in series with a resistor $R$ (branch $AB$). At node $B$, the circuit splits into two parallel branches: a middle branch with resistor $R$ (carrying current $i_2$) and a right-hand branch $CD$ containing an inductor $L$ in series with a resistor $R$ (carrying current $i_3$). Let $i_1$ be the main current from the battery. Initially all currents are zero. Find $i_1$, $i_2$, $i_3$, and $\frac{di_3}{dt}$ at $t = 0$ and at $t = \infty$.

**Idea / Strategy:** At $t = 0$, the inductor carries zero current and acts like an open circuit. At $t = \infty$, the inductor carries constant current ($\frac{di_3}{dt} = 0$) and acts like a simple connecting wire.

1. **At $t = 0$ (just after closing the switch):**
   - Current cannot change instantaneously through the inductor, so:

$$
i_3 = 0
$$

   - By KCL at node $B$, $i_1 = i_2 + i_3$, which gives $i_1 = i_2$.
   - Applying KVL around the left loop $ABEF$ (battery $\varepsilon$, top resistor $R$, and middle resistor $R$):

$$
\varepsilon - i_1 R - i_2 R = 0 \implies \varepsilon - 2 i_1 R = 0 \implies i_1 = i_2 = \frac{\varepsilon}{2R}
$$

   - For the inductor branch, the rate of change of current at $t = 0$ is:

$$
\frac{di_3}{dt} = \frac{\varepsilon}{L}
$$

2. **At $t = \infty$ (steady state):**
   - The current $i_3$ becomes constant, so:

$$
\frac{di_3}{dt} = 0
$$

   - The potential difference across the inductor is zero, so it acts like a simple wire. The middle resistor $R$ and the right-hand resistor $R$ are now in parallel, giving an equivalent resistance of $\frac{R}{2}$.
   - Total resistance seen by the battery is $R_{\text{total}} = R + \frac{R}{2} = \frac{3R}{2}$.
   - Therefore, the main current $i_1$ is:

$$
i_1 = \frac{\varepsilon}{3R/2} = \frac{2\varepsilon}{3R}
$$

   - Since the two parallel branches have equal resistance $R$, the current splits equally:

$$
i_2 = i_3 = \frac{i_1}{2} = \frac{\varepsilon}{3R}
$$

---

### Example 3: KVL Loop Problem After Instantaneous Switching

In a two-loop circuit, a central vertical branch contains an inductor $L$. The left loop has a battery of EMF $\varepsilon$, a resistor $R$, and switch $S_1$ in series with $L$. The right loop has switch $S_2$, a resistor $2R$, and a battery of EMF $4\varepsilon$ (oriented to drive current into the top of $L$ or oppose the loop current $i$ directed clockwise around the right loop specifically, with positive terminal at the top so a clockwise current $i$ enters its positive terminal) in series with $L$. Switch $S_1$ remains closed for a long time while $S_2$ remains open. Now $S_2$ is closed and $S_1$ is simultaneously opened. Find $\frac{di}{dt}$ just after that moment.

**Idea / Strategy:** Find the steady-state current in the inductor just before switching. Because inductor current cannot jump instantaneously, that exact current must continue flowing through $L$ right after switching, allowing us to apply KVL to the newly closed right loop.

1. **Before switching ($S_1$ closed for a long time, $S_2$ open):**
   In steady state, the inductor $L$ acts as a short circuit. The left loop carries a steady current downward through $L$ equal to:

$$
i_L = \frac{\varepsilon}{R}
$$

2. **Just after $S_2$ is closed and $S_1$ is opened:**
   The left loop is now broken. Current through the inductor cannot change suddenly, so $i_L = \frac{\varepsilon}{R}$ continues to flow downward through $L$, which forces the current in the right loop (flowing through the $2R$ resistor and $4\varepsilon$ battery) to be $i = \frac{\varepsilon}{R}$ at that instant.

3. **Apply KVL in the right loop (clockwise):**
   Summing the potential changes around the loop containing $L$, $2R$, and $4\varepsilon$:

$$
L \frac{di}{dt} + \left(\frac{\varepsilon}{R}\right)(2R) + 4\varepsilon = 0
$$

$$
L \frac{di}{dt} + 2\varepsilon + 4\varepsilon = 0 \implies L \frac{di}{dt} = -6\varepsilon
$$

$$
\frac{di}{dt} = -\frac{6\varepsilon}{L}
$$

---

### Example 4: Comparing Time Constants of Two $I$-$t$ Growth Curves

Two R-L circuits produce current-versus-time ($I$-$t$) growth curves (Curve 1 and Curve 2) that start from $I = 0$ at $t = 0$ and approach the same steady-state current $i_0$. Curve 1 rises more steeply at the origin than Curve 2. Which of the two curves has the smaller time constant?

**Idea / Strategy:** Relate the initial slope of the $I$-$t$ growth curve to the time constant $\lambda$ by differentiating $i(t)$ and evaluating at $t = 0$.

1. The current growth equation is:

$$
i = i_0\left(1 - e^{-t/\lambda}\right)
$$

2. Differentiating with respect to $t$ gives the slope of the $I$-$t$ curve:

$$
\frac{di}{dt} = \frac{i_0}{\lambda} e^{-t/\lambda}
$$

3. Evaluating the slope at $t = 0$:

$$
\left.\frac{di}{dt}\right|_{t=0} = \frac{i_0}{\lambda} = \text{initial slope}
$$

4. Since both curves have the same $i_0$, a **larger initial slope** corresponds to a **smaller time constant $\lambda$**. Because Curve 1 has the steeper slope at $t = 0$, **Curve 1 has the smaller time constant**.

---

### Example 5: Multi-Loop R-L Circuit Current as a Function of Time

In the network from Example 2 (battery $\varepsilon$ and switch closed at $t = 0$ in series with $R$; parallel middle branch with resistor $R$; parallel right branch with resistor $R$ and inductor $L$), there is initially no current in the inductor. Find the current $i(t)$ in the inductor coil as a function of time $t$.

**Idea / Strategy:** Write KVL for the left loop and the outer loop at any arbitrary time $t$. Eliminate the battery current $i_1$ to get a single first-order differential equation in $i$, then integrate.

1. Let $i_1$ be the current leaving the battery and $i$ be the current through the inductor branch. By KCL, the current downward through the middle resistor $R$ is $(i_1 - i)$.

2. **KVL in the left loop:**

$$
-\varepsilon + i_1 R - (i - i_1)R = 0
$$

$$
-\varepsilon + 2 i_1 R - i R = 0 \implies i_1 = \frac{i R + \varepsilon}{2R}
$$

3. **KVL in the outer loop (containing $\varepsilon$, top-left $R$, top-right $R$, and $L$):**

$$
-\varepsilon + i_1 R + i R + L \frac{di}{dt} = 0
$$

4. **Substitute $i_1 R = \frac{i R + \varepsilon}{2}$ into the outer-loop equation:**

$$
-\varepsilon + \frac{i R + \varepsilon}{2} + i R + L \frac{di}{dt} = 0
$$

$$
-\frac{\varepsilon}{2} + \frac{3 i R}{2} = -L \frac{di}{dt}
$$

$$
\left(\frac{-\varepsilon + 3 i R}{2}\right) dt = -L\,di \implies -\frac{dt}{2L} = \frac{di}{-\varepsilon + 3 i R}
$$

5. **Integrate from $t = 0$ ($i = 0$) to time $t$ ($i$):**

$$
-\int_0^t \frac{dt}{2L} = \int_0^i \frac{di}{-\varepsilon + 3 i R}
$$

$$
-\frac{t}{2L} = \frac{1}{3R} \ln\left(\frac{-\varepsilon + 3 i R}{-\varepsilon}\right)
$$

$$
-\ln\left(\frac{-\varepsilon + 3 i R}{-\varepsilon}\right) = \frac{3Rt}{2L} \implies 1 - \frac{3 i R}{\varepsilon} = e^{-3Rt/2L}
$$

$$
i(t) = \frac{\varepsilon}{3R}\left(1 - e^{-3Rt/2L}\right)
$$

---

### Example 6: Charge Flown in an R-L Circuit

In a simple series R-L circuit with battery voltage $V$, resistance $R$, and inductance $L$, the switch is closed at $t = 0$ with zero initial current. Find the total charge $Q$ that has flown through the circuit at time $t$ when the instantaneous current is $i$.

**Idea / Strategy:** Instead of integrating the exponential expression $i(t)$ over time, integrate the KVL equation directly with respect to $t$, recognizing that $\int_0^t i\,dt = Q$.

1. Write KVL at any instant $t$:

$$
V - L \frac{di}{dt} - iR = 0
$$

2. Multiply through by $dt$ and integrate from $t = 0$ (where $i = 0$) to time $t$ (where current is $i$):

$$
\int_0^t V\,dt - \int_0^i L\,di = R \int_0^t i\,dt
$$

3. Evaluate each term:

$$
Vt - Li = QR
$$

4. Solve for the charge flown $Q$:

$$
Q = \frac{Vt - Li}{R}
$$

---

### Example 7: Total Decay Heat Loss in a Resistor

An inductor $L$ carrying an initial steady current $i_0$ is connected in a closed loop with a resistor $R$ by closing a switch at $t = 0$ (with no battery in the loop). Prove that the total heat energy dissipated in the resistor from $t = 0$ to $t \to \infty$ equals $\frac{1}{2} L i_0^2$.

**Idea / Strategy:** Write the instantaneous power $i^2 R$ using the decay formula $i(t) = i_0 e^{-tR/L}$, then integrate $dH = i^2 R\,dt$ from $0$ to $\infty$.

1. During decay, the current at time $t$ is:

$$
i(t) = i_0 e^{-tR/L}
$$

2. The infinitesimal heat $dH$ produced in time $dt$ is:

$$
dH = i^2 R\,dt = \left(i_0 e^{-tR/L}\right)^2 R\,dt = i_0^2 R\,e^{-2tR/L}\,dt
$$

3. Integrating from $t = 0$ to $t = \infty$:

$$
H = \int_0^\infty i_0^2 R\,e^{-2tR/L}\,dt = i_0^2 R \left[\frac{e^{-2tR/L}}{-2R/L}\right]_0^\infty
$$

$$
H = i_0^2 R \left(0 - \left(-\frac{L}{2R}\right)\right) = i_0^2 R \left(\frac{L}{2R}\right) = \frac{1}{2} L i_0^2
$$

This confirms energy conservation: the entire magnetic energy $\frac{1}{2} L i_0^2$ initially stored in the inductor is converted into Joule heat in the resistor.

---

### Example 8: Parallel $R_1$ and $R_2$-$L$ Circuit (Growth and Decay)

A resistor $R_1$ is connected in parallel with a series combination of resistor $R_2$ and inductor $L$. This parallel network is connected across a battery of voltage $V_0$ through a switch.
1. The switch was open for a long time and is closed at $t = 0$. Find the current $i_1(t)$ through the $R_2$-$L$ branch as a function of time.
2. After steady state is reached, the switch is opened again (disconnecting the battery and leaving $R_1$, $R_2$, and $L$ in a single closed loop). Find the current $i(t)$ through the inductor as a function of time during decay.

**Idea / Strategy:** While the switch is closed, the ideal battery maintains a constant voltage $V_0$ across both parallel branches independently, so $R_1$ does not affect the growth in the $R_2$-$L$ branch. Once the switch is opened, $R_1$ and $R_2$ are in series with $L$ in the decay loop.

1. **Growth (switch closed at $t = 0$):**
   Applying KVL to the loop containing the battery $V_0$, resistor $R_2$, and inductor $L$:

$$V_0 - i_1 R_2 - L \frac{di_1}{dt} = 0 \implies V_0 - i_1 R_2 = L \frac{di_1}{dt}$$

   Separating variables and integrating from $i_1 = 0$ at $t = 0$ to $i_1$ at time $t$:

$$\int_0^t -\frac{dt}{L} = \int_0^{i_1} \frac{di_1}{i_1 R_2 - V_0}$$

$$-\frac{t}{L} = \frac{1}{R_2} \ln\left(\frac{i_1 R_2 - V_0}{-V_0}\right) \implies -\frac{t R_2}{L} = \ln\left(\frac{V_0 - i_1 R_2}{V_0}\right)$$

$$V_0 - i_1 R_2 = V_0 e^{-t R_2 / L} \implies i_1(t) = \frac{V_0}{R_2}\left(1 - e^{-t R_2 / L}\right)$$

   In steady state ($t \to \infty$), the current in the inductor branch reaches:

$$i_0 = \frac{V_0}{R_2}$$

2. **Decay (switch opened after steady state):**
   Now the battery is disconnected, and $R_1$, $R_2$, and $L$ form a single closed loop with initial current $i_0 = \frac{V_0}{R_2}$. Applying KVL around this loop:

$$-i R_2 - L \frac{di}{dt} - i R_1 = 0 \implies L \frac{di}{dt} = -i(R_1 + R_2)$$

   Separating variables and integrating from $i = i_0$ at $t = 0$ to $i$ at time $t$:

$$\int_{i_0}^i \frac{di}{i} = -\left(\frac{R_1 + R_2}{L}\right) \int_0^t dt$$

$$\ln\left(\frac{i}{i_0}\right) = -\left(\frac{R_1 + R_2}{L}\right) t \implies i(t) = i_0 e^{-t(R_1 + R_2)/L}$$

   where $i_0 = \frac{V_0}{R_2}$. Notice that the decay time constant is $\lambda_{\text{decay}} = \frac{L}{R_1 + R_2}$, which is smaller than the growth time constant $\lambda_{\text{growth}} = \frac{L}{R_2}$ because the total resistance in the decay loop is larger.

---

![Rl decay switch circuit](assets/rl-decay-switch-circuit.webp)
*Figure: Rl decay switch circuit.*

![Exponential decay time constant](assets/exponential-decay-time-constant.webp)
*Figure: Exponential decay time constant.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Growth EMF Equation** | $E = IR + L \frac{dI}{dt}$ | KVL for series R-L circuit with DC source $E$ (V) |
| **Growth Current** | $I = I_0\left(1 - e^{-t/\lambda}\right)$ | Instantaneous current during growth (A) |
| **Peak / Steady Current** | $I_0 = \frac{E}{R}$ | Ultimate current as $t \to \infty$, independent of $L$ (A) |
| **Time Constant** | $\lambda = \frac{L}{R}$ | Time to reach $63\%$ of $I_0$ in growth, or $37\%$ of $I_0$ in decay (s) |
| **Rate of Growth** | $\frac{dI}{dt} = \frac{E}{L} e^{-t/\lambda}$ | Rate of current rise; max at $t = 0$ is $\frac{E}{L}$, independent of $R$ ($\text{A/s}$) |
| **Decay EMF Equation** | $IR + L \frac{dI}{dt} = 0$ | KVL for closed R-L loop with source removed (V) |
| **Decay Current** | $I = I_0 e^{-t/\lambda}$ | Instantaneous current during decay (A) |
| **Rate of Decay** | $-\frac{dI}{dt} = \frac{E}{L} e^{-t/\lambda}$ | Magnitude of decay rate; max at $t = 0$ is $\frac{E}{L}$ ($\text{A/s}$) |
| **Charge Flown (Growth)** | $Q = \frac{Vt - Li}{R}$ | Total charge passed up to time $t$ when current is $i$ (C) |
| **Energy Stored / Decay Heat** | $H = \frac{1}{2} L i_0^2$ | Magnetic energy stored in $L$ and total heat dissipated during decay (J) |

---

## Common Mistakes and JEE Traps

- **Wrong:** Assuming the peak steady-state current $I_0$ depends on the inductance $L$.
  **Right:** $I_0 = \frac{E}{R}$ depends only on the EMF $E$ and resistance $R$; $L$ only controls how fast the current reaches $I_0$.

- **Wrong:** Assuming the initial rate of growth $\left(\frac{dI}{dt}\right)_{\max}$ depends on the resistance $R$.
  **Right:** At $t = 0$, $I = 0$, so $IR = 0$ and the entire EMF drops across the inductor: $\left(\frac{dI}{dt}\right)_{\max} = \frac{E}{L}$, independent of $R$.

- **Wrong:** Using the same resistance $R$ for both growth and decay time constants in parallel or switched networks.
  **Right:** Always compute the equivalent resistance $R_{\text{eq}}$ seen across the inductor for that specific switch configuration (e.g., $\lambda_{\text{growth}} = \frac{L}{R_2}$ vs $\lambda_{\text{decay}} = \frac{L}{R_1 + R_2}$ in a parallel $R_1$ and $R_2$-$L$ circuit).

- **Wrong:** Letting the current through an inductor jump instantaneously when a switch is opened or closed.
  **Right:** Because $\varepsilon = -L \frac{dI}{dt}$ cannot be infinite in a finite-EMF circuit, the current through an inductor right after switching ($t = 0^+$) must equal its current right before switching ($t = 0^-$).

---

## Quick Check (Try It Yourself)

1. In a series R-L DC circuit with $E = 20\text{ V}$, $R = 10\ \Omega$, and $L = 5\text{ H}$, what is the initial rate of growth of current $\left(\frac{dI}{dt}\right)_{\max}$ at $t = 0$ and the steady-state current $I_0$ as $t \to \infty$?

<details>
<summary>Show Answer & Explanation</summary>

At $t = 0$, the current is $I = 0$, so the initial rate of growth is independent of $R$:

$$\left(\frac{dI}{dt}\right)_{\max} = \frac{E}{L} = \frac{20}{5} = 4\text{ A/s}$$

As $t \to \infty$, the inductor acts as a short circuit, so the steady-state current is independent of $L$:

$$I_0 = \frac{E}{R} = \frac{20}{10} = 2\text{ A}$$

</details>

2. During current decay in an R-L circuit with initial current $I_0 = 4\text{ A}$ and time constant $\lambda = 2\text{ s}$, what is the approximate current at $t = 2\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

At $t = \lambda = 2\text{ s}$, the current decays to $37\%$ ($0.37$) of its initial peak value $I_0$:

$$I(2\text{ s}) = I_0 e^{-1} \approx 0.37 \times 4\text{ A} = 1.48\text{ A}$$

</details>

3. A $2\text{ H}$ inductor carrying a steady current of $3\text{ A}$ is suddenly shorted across a $6\ \Omega$ resistor (with the battery disconnected). How much total heat is dissipated in the $6\ \Omega$ resistor from $t = 0$ to $t \to \infty$?

<details>
<summary>Show Answer & Explanation</summary>

All magnetic energy initially stored in the inductor is dissipated as Joule heat in the resistor during decay:

$$H = \frac{1}{2} L i_0^2 = \frac{1}{2} (2\text{ H}) (3\text{ A})^2 = 9\text{ J}$$

</details>

