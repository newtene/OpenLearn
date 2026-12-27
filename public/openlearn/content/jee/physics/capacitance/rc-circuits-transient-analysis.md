## Introduction

When you switch on a camera flash, it takes a moment to charge before it is ready to fire, and when it flashes, it releases its stored energy in a brief burst. Similarly, when you unplug a phone charger, its indicator LED often stays lit for a second or two before fading out. Both behaviors happen because a capacitor connected to a resistor does not charge or discharge instantaneously it changes **gradually over time**.

Think of charging a capacitor through a resistor like filling a water tank through a narrow pipe. At the very beginning, the tank is empty and water rushes in rapidly. As the water level (voltage) rises, the back-pressure opposes the incoming flow, so the water current slows down until the tank is completely full and the flow stops. Discharging is the reverse: opening a valve lets water rush out fast at first, then trickle down as the tank empties.

To follow this lesson, you only need a basic understanding of:
- Capacitance ($q = CV$) and series/parallel combinations of capacitors and resistors.
- Kirchhoff's Voltage Law (KVL) and Kirchhoff's Current Law (KCL).
- Basic integration of $\frac{dx}{x}$.

---

## Charging of an Initially Uncharged Capacitor

Consider a series circuit containing an ideal battery of emf $\varepsilon$, a resistor $R$, a capacitor $C$ (initially uncharged, so $q = 0$ at $t = 0$), and a switch. When the switch is closed at $t = 0$, the battery begins pushing charge onto the capacitor plates.

![Circuit diagram of a series RC circuit with a switch, battery, resistor, and capacitor](assets/rc-charging-switch-circuit.webp)
*Figure: Schematic of a series RC circuit showing the DC voltage source, switch, resistor, and capacitor connected in a single loop.*

Before writing any equations, notice the physical behavior at the two extremes:
- **Just after closing the switch ($t = 0$):** Because the capacitor has zero charge, the potential difference across it is $\frac{q}{C} = 0$. An uncharged capacitor behaves like a **simple conducting wire** (short circuit), so the initial current is at its maximum: $I_0 = \frac{\varepsilon}{R}$.
- **After a very long time ($t \to \infty$):** As charge builds up, the capacitor's voltage opposes the battery. Once $V_C = \varepsilon$, no more charge can flow. The current drops to zero, and the capacitor acts like an **open circuit** in steady state, holding its maximum charge $q_0 = \varepsilon C$.

### KVL Derivation of Charge, Voltage, and Current

Let $q$ be the charge on the capacitor and $i = \frac{dq}{dt}$ be the current in the circuit at any instant $t$. Applying Kirchhoff's Voltage Law (KVL) around the loop gives:

$$
\varepsilon - iR - \frac{q}{C} = 0
$$

Rearranging for the current $i$:

$$
iR = \frac{\varepsilon C - q}{C} \implies \frac{dq}{dt} = \frac{\varepsilon C - q}{RC}
$$

Separating the variables $q$ and $t$, and integrating from $q = 0$ at $t = 0$ to $q$ at time $t$:

$$
\int_0^q \frac{dq}{\varepsilon C - q} = \int_0^t \frac{dt}{RC}
$$

Evaluating the integrals:

$$
-\ln(\varepsilon C - q) + \ln(\varepsilon C) = \frac{t}{RC}
$$

$$
\ln\left(\frac{\varepsilon C}{\varepsilon C - q}\right) = \frac{t}{RC} \implies \varepsilon C - q = \varepsilon C e^{-t/RC}
$$

Solving for $q(t)$ gives the charging equation, where $q_0 = \varepsilon C$ is the maximum steady-state charge:

$$
q(t) = q_0\left(1 - e^{-t/RC}\right) = \varepsilon C\left(1 - e^{-t/RC}\right)
$$

From $q(t)$, we immediately find the **voltage across the capacitor** $V_C(t) = \frac{q(t)}{C}$:

$$
V_C(t) = \varepsilon\left(1 - e^{-t/RC}\right)
$$

Differentiating $q(t)$ with respect to time gives the **transient current** $I(t)$:

$$
I(t) = \frac{dq}{dt} = \varepsilon C \left(-e^{-t/RC}\right)\left(-\frac{1}{RC}\right) = \frac{\varepsilon}{R}e^{-t/RC} = I_0 e^{-t/RC}
$$

Finally, the **voltage across the resistor** $V_R(t) = I(t)R$ is:

$$
V_R(t) = \varepsilon e^{-t/RC}
$$

Notice that at every instant $t$, $V_C(t) + V_R(t) = \varepsilon\left(1 - e^{-t/RC}\right) + \varepsilon e^{-t/RC} = \varepsilon$, which satisfies KVL at all times.

---

## Time Constant ($\tau = RC$) and Exponential Curves

The product $RC$ appears in the denominator of every exponent, which means $RC$ has units of **seconds** (time). We call $\tau = RC$ the **time constant** of the RC circuit. It sets the timescale for how quickly the circuit responds.

![Rc charging voltage curve](assets/rc-charging-voltage-curve.webp)
*Figure: Rc charging voltage curve*

Let us see what happens at $t = \tau = RC$ (after one time constant):

- **Charge and capacitor voltage:** Since $\frac{1}{e} \approx 0.37$, we get:

$$
q(\tau) = q_0\left(1 - \frac{1}{e}\right) = q_0(1 - 0.37) = 0.63\,q_0
$$

$$
V_C(\tau) = 0.63\,\varepsilon
$$

Thus, **the time constant is the time during which the charge (and voltage) on the capacitor rises to $63\%$ of its maximum value**.

- **Current and resistor voltage:**

$$
I(\tau) = I_0 e^{-1} = \frac{I_0}{e} = 0.37\,I_0
$$

$$
V_R(\tau) = 0.37\,\varepsilon
$$

Thus, **the time constant is also the time during which the transient current (and resistor voltage) falls to $37\%$ of its initial maximum value**.

### Comparing Charging Curves with Different Time Constants

If we compare two RC charging curves (1) and (2) connected to the same battery $\varepsilon$, the curve that reaches $0.63\,\varepsilon$ at a **later** time has a **larger time constant** $\tau$. Specifically, if curve (1) rises more steeply and hits $0.63\,\varepsilon$ earlier than curve (2), then $\tau_2 > \tau_1$.

The table below summarizes how charge, capacitor voltage, resistor voltage, and current evolve during charging:

| Quantity | Formula | Value at $t = 0$ | Value at $t = \tau = RC$ | Value at $t \to \infty$ |
| --- | --- | --- | --- | --- |
| Charge $q(t)$ | $\varepsilon C(1 - e^{-t/RC})$ | $0$ | $0.63\,\varepsilon C$ | $\varepsilon C$ |
| Capacitor Voltage $V_C(t)$ | $\varepsilon(1 - e^{-t/RC})$ | $0$ | $0.63\,\varepsilon$ | $\varepsilon$ |
| Current $I(t)$ | $\frac{\varepsilon}{R}e^{-t/RC}$ | $\frac{\varepsilon}{R}$ | $0.37\,\frac{\varepsilon}{R}$ | $0$ |
| Resistor Voltage $V_R(t)$ | $\varepsilon e^{-t/RC}$ | $\varepsilon$ | $0.37\,\varepsilon$ | $0$ |

---

## Heat Dissipated During Charging

When a battery charges an initially uncharged capacitor to steady state, it transfers a total charge $Q = C\varepsilon$ across a potential difference $\varepsilon$. Does all of the work done by the battery get stored in the capacitor? No! Exactly **half** of the energy is lost as heat in the resistance of the circuit, regardless of the value of $R$.

### Method 1: Energy Conservation

The work done by the battery is:

$$
W_{\text{battery}} = Q\varepsilon = (C\varepsilon)\varepsilon = C\varepsilon^2
$$

The electrostatic energy stored in the capacitor changes from $0$ to $\frac{1}{2}C\varepsilon^2$:

$$
\Delta U_{\text{capacitor}} = \frac{1}{2}C\varepsilon^2 - 0 = \frac{1}{2}C\varepsilon^2
$$

By conservation of energy, the heat dissipated $H$ is:

$$
H = W_{\text{battery}} - \Delta U_{\text{capacitor}} = C\varepsilon^2 - \frac{1}{2}C\varepsilon^2 = \frac{1}{2}C\varepsilon^2
$$

### Method 2: Direct Integration of Joule Heating

We can verify this directly by integrating the instantaneous power $i^2 R$ dissipated in the resistor from $t = 0$ to $t = \infty$:

$$
H = \int_0^\infty i^2 R \, dt = \int_0^\infty \left(\frac{\varepsilon}{R}e^{-t/RC}\right)^2 R \, dt = \frac{\varepsilon^2}{R} \int_0^\infty e^{-2t/RC} \, dt
$$

Evaluating the integral:

$$
H = \frac{\varepsilon^2}{R} \left[\frac{e^{-2t/RC}}{-2/RC}\right]_0^\infty = -\frac{\varepsilon^2 RC}{2R}\left(0 - 1\right) = \frac{1}{2}C\varepsilon^2
$$

Both methods confirm that $H = \frac{1}{2}C\varepsilon^2$, completely independent of $R$.

---

## Discharging of a Charged Capacitor

Now suppose a capacitor $C$ is already charged to an initial charge $Q$ (and initial potential difference $V_0 = \frac{Q}{C}$), and at $t = 0$ we disconnect the battery and connect the capacitor directly across a resistor $R$.

Intuitively, the positively charged plate pushes current out through the resistor toward the negatively charged plate. Notice that this discharging current flows in the **opposite direction** to the charging current! As charge leaves the capacitor, its voltage drops, which reduces the current until both charge and current decay exponentially to zero.

### KVL Derivation of Discharging Equations

Let $q$ be the remaining charge on the capacitor at time $t$. Because $q$ is **decreasing**, the current magnitude is $i = -\frac{dq}{dt}$. Applying KVL around the single loop (moving across the capacitor from negative to positive plate, then through the resistor in the direction of current):

$$
+\frac{q}{C} - iR = 0 \implies i = \frac{q}{RC}
$$

Substituting $i = -\frac{dq}{dt}$:

$$
-\frac{dq}{dt} = \frac{q}{RC} \implies -\frac{dq}{q} = \frac{dt}{RC}
$$

Integrating from $q = Q$ at $t = 0$ to $q$ at time $t$:

$$
\int_Q^q -\frac{dq}{q} = \int_0^t \frac{dt}{RC}
$$

$$
-\ln\left(\frac{q}{Q}\right) = \frac{t}{RC} \implies q(t) = Q e^{-t/RC}
$$

Dividing by $C$ gives the potential difference across the capacitor at any time $t$:

$$
V(t) = \frac{q(t)}{C} = \frac{Q}{C}e^{-t/RC} = V_0 e^{-t/RC}
$$

Differentiating to find the discharging current $i(t) = -\frac{dq}{dt}$:

$$
i(t) = \frac{Q}{RC}e^{-t/RC} = i_0 e^{-t/RC}
$$

where $i_0 = \frac{Q}{RC} = \frac{V_0}{R}$ is the initial discharging current. If we plot charging and discharging currents on the same $I$-$t$ axis, the charging curve starts at $+I_0$ and decays toward $0$, while the discharging curve starts at $-I_0$ and decays toward $0$ (the minus sign simply indicates opposite direction).

After one time constant $t = RC$, the charge, voltage, and current all fall to $37\%$ of their initial values ($0.37\,Q$, $0.37\,V_0$, and $0.37\,i_0$).

---

## Charging with an Initial Charge $q_0$

What if the capacitor is **not** initially uncharged when we connect it to a battery? Suppose a capacitor $C$ already carries an initial charge $q_0$, and at $t = 0$ it is connected to a battery of emf $V$ and internal resistance $r$ (with the positive plate of the capacitor connected to the positive terminal of the battery).

Let an additional charge $q$ flow from the battery in time $t$, so the total charge on the capacitor at time $t$ is $q_0 + q$, and the current is $i = \frac{dq}{dt}$. Applying KVL around the loop:

$$
V - ir - \frac{q_0 + q}{C} = 0
$$

Substituting $i = \frac{dq}{dt}$:

$$
V - \frac{dq}{dt}r - \frac{q_0 + q}{C} = 0 \implies \frac{dq}{CV - (q_0 + q)} = \frac{dt}{rC}
$$

Integrating from $q = 0$ at $t = 0$ to $q$ at time $t$:

$$
\int_0^q \frac{dq}{CV - (q_0 + q)} = \int_0^t \frac{dt}{rC}
$$

Solving the integral gives the additional charge flown:

$$
q = CV\left(1 - e^{-t/rC}\right) + q_0 e^{-t/rC} - q_0
$$

Therefore, the **total charge on the capacitor** at time $t$ is:

$$
q_0 + q = CV\left(1 - e^{-t/rC}\right) + q_0 e^{-t/rC}
$$

Notice how clean this result is: it is simply the sum of the charging term $CV(1 - e^{-t/rC})$ and the decaying initial charge $q_0 e^{-t/rC}$. When $q_0 = 0$, it reduces immediately to the standard charging formula.

---

## Multi-Branch RC Circuit Behavior at $t = 0$ and $t = \infty$

In circuits with multiple branches, we often do not need the full time-dependent expression we only need to know the currents and charges **just after the switch is closed ($t = 0$)** and **in the steady state ($t = \infty$)**.

Consider a circuit with a battery $\varepsilon$, a series resistor $R$, and two parallel branches after it: one branch with a resistor $R$ (carrying current $I_3$) and another branch with a resistor $R$ in series with an initially uncharged capacitor $C$ (carrying current $I_2$). Let $I_1$ be the current leaving the battery.

### Behavior at $t = 0$ (Just After Switch Is Closed)

Because the capacitor is initially uncharged ($Q = 0$), its potential difference is zero, so it acts like a **plain wire (short circuit)**.
- The two parallel branches each have resistance $R$, so their combined parallel resistance is $\frac{R}{2}$.
- Adding the series resistor $R$ gives $R_{\text{eq}} = R + \frac{R}{2} = \frac{3R}{2}$.
- Thus, the battery current is:

$$
I_1 = \frac{\varepsilon}{3R/2} = \frac{2\varepsilon}{3R}
$$

- Since both parallel branches have equal resistance $R$, $I_1$ splits equally:

$$
I_2 = I_3 = \frac{I_1}{2} = \frac{\varepsilon}{3R}, \qquad \frac{dQ}{dt} = I_2 = \frac{\varepsilon}{3R}, \qquad Q = 0
$$

### Behavior at $t = \infty$ (Steady State)

After a long time, the capacitor is completely charged and **no current flows through its branch** ($I_2 = 0$). It acts like an **open circuit**.
- All of the battery current $I_1$ now flows through the two series resistors $R$ and $R$:

$$
I_1 = I_3 = \frac{\varepsilon}{2R}, \qquad I_2 = 0, \qquad \frac{dQ}{dt} = 0
$$

- The potential difference across the capacitor equals the potential difference across the middle resistor $R$:

$$
V_C = I_3 R = \left(\frac{\varepsilon}{2R}\right)R = \frac{\varepsilon}{2}
$$

- Therefore, the steady-state charge on the capacitor is:

$$
Q = C V_C = \frac{\varepsilon C}{2}
$$

### Summary Table for Multi-Branch RC Circuit

| Time | $I_1$ | $I_2$ | $I_3$ | $Q$ | $\frac{dQ}{dt}$ |
| --- | --- | --- | --- | --- | --- |
| $t = 0$ | $\frac{2\varepsilon}{3R}$ | $\frac{\varepsilon}{3R}$ | $\frac{\varepsilon}{3R}$ | $0$ | $\frac{\varepsilon}{3R}$ |
| $t = \infty$ | $\frac{\varepsilon}{2R}$ | $0$ | $\frac{\varepsilon}{2R}$ | $\frac{\varepsilon C}{2}$ | $0$ |

---

## Thevenin's Theorem for Single-Capacitor RC Circuits

When a circuit has **only one capacitor** connected to a complex linear network of batteries and resistors, writing KVL for multiple loops can be tedious. **Thevenin's Theorem** gives us a shortcut to find the time constant $\tau$ and the charge $q(t)$ directly.

Thevenin's Theorem states that any linear network containing emf sources and resistances can be replaced by a single voltage source $V_{\text{Th}}$ in series with a single resistance $R_{\text{Th}}$ (also called $R_{\text{eff}}$).

```mermaid
flowchart TD
    A["Remove the capacitor C (open its terminals A and B)"] --> B["Replace all ideal batteries with short circuits (or their internal resistances)"]
    B --> C["Find equivalent resistance R_eff between terminals A and B"]
    C --> D["Compute time constant: tau = R_eff * C"]
    D --> E["Find steady-state charge Q_st on C (with batteries restored and C open)"]
    E --> F["Write q(t) = Q_st * (1 - e^(-t/tau)) for initially uncharged C"]
```

### Applying Thevenin's Method to the Multi-Branch Circuit

Let us apply this to the exact same multi-branch circuit from the previous section (battery $\varepsilon$, series $R$, parallel $R$, and branch with $R$ and $C$):

1. **Find $R_{\text{eff}}$:** Open the terminals where $C$ is connected and replace the ideal battery $\varepsilon$ with a wire (zero internal resistance). Looking back from the capacitor terminals, the capacitor's own resistor $R$ is in series with the parallel combination of the other two resistors $R$ and $R$:

$$
R_{\text{eff}} = R + (R \parallel R) = R + \frac{R}{2} = \frac{3R}{2}
$$

2. **Find the time constant $\tau$:**

$$
\tau = R_{\text{eff}} C = \frac{3RC}{2}
$$

3. **Find the steady-state charge $Q_{\text{st}}$:** As found earlier, in steady state $I_2 = 0$, so $V_C = \frac{\varepsilon}{2}$ and:

$$
Q_{\text{st}} = \frac{\varepsilon C}{2}
$$

4. **Write $q(t)$ directly:** Since the capacitor is initially uncharged:

$$
q(t) = Q_{\text{st}}\left(1 - e^{-t/\tau}\right) = \frac{\varepsilon C}{2}\left(1 - e^{-2t/3RC}\right)
$$

This matches the full two-loop KVL derivation $\int_0^q \frac{dq}{\varepsilon C - 2q} = \int_0^t \frac{dt}{3RC}$, but takes a fraction of the time!

---

## Progressive Worked Examples

### Example 1: Finding Capacitance from Charging Voltage Data

A capacitor is connected to a $36\ \text{V}$ battery through a resistance of $20\ \Omega$. It is found that the potential difference across the capacitor rises to $12.0\ \text{V}$ in $2\ \mu\text{s}$. Find the capacitance of the capacitor.

**Idea / Strategy:** Use the capacitor charging voltage formula $V_C(t) = V_0(1 - e^{-t/RC})$ to solve for the time constant $RC$, then divide by $R$ to get $C$.

**Step 1: Substitute the known voltages into the charging equation.**
Here, the steady-state potential difference is $V_0 = \frac{Q_0}{C} = 36\ \text{V}$, and at $t = 2\ \mu\text{s}$ the voltage is $V_C = 12\ \text{V}$:

$$
12 = 36\left(1 - e^{-t/RC}\right)
$$

**Step 2: Solve for the exponential term.**

$$
1 - e^{-t/RC} = \frac{12}{36} = \frac{1}{3} \implies e^{-t/RC} = \frac{2}{3}
$$

Taking the natural logarithm of both sides:

$$
\frac{t}{RC} = \ln\left(\frac{3}{2}\right) = 0.405
$$

**Step 3: Calculate $RC$ and then $C$.**

$$
RC = \frac{t}{0.405} = \frac{2\ \mu\text{s}}{0.405} = 4.936\ \mu\text{s}
$$

$$
C = \frac{4.936\ \mu\text{s}}{20\ \Omega} \approx 0.25\ \mu\text{F}
$$

---

### Example 2: Charging and Shorting (Discharging) an RC Circuit

A capacitor of capacity $1\ \mu\text{F}$ is connected in a closed series circuit with a resistance of $10^7\ \Omega$, an open key, and a cell of $2\ \text{V}$ with negligible internal resistance.
1. When the key is switched on at $t = 0$, find: (a) the time constant, (b) the steady-state charge, and (c) the time taken to deposit half the steady-state charge.
2. After completely charging the capacitor, the cell is shorted by zero resistance at $t = 0$. Find the charge on the capacitor at $t = 50\ \text{s}$. (Given: $e^{-5} = 6.73 \times 10^{-3}$, $\ln 2 = 0.693$)

**Idea / Strategy:** Part 1 is standard charging with $\tau = RC$ and $Q = Q_0(1 - e^{-t/RC})$. Part 2 is pure discharging through the same resistor $R$ starting from $q_0 = Q_0$.

**Part 1 (a): Time constant.**

$$
\tau = RC = 10^7\ \Omega \times 1 \times 10^{-6}\ \text{F} = 10\ \text{s}
$$

**Part 1 (b): Steady-state charge.**

$$
Q_0 = CV = (1 \times 10^{-6}\ \text{F})(2\ \text{V}) = 2\ \mu\text{C}
$$

**Part 1 (c): Time to reach half charge ($Q = Q_0/2$).**

$$
\frac{Q_0}{2} = Q_0\left(1 - e^{-t/RC}\right) \implies e^{-t/RC} = \frac{1}{2}
$$

$$
\frac{t}{RC} = \ln 2 \implies t = 10 \times 0.693 = 6.93\ \text{s}
$$

**Part 2: Charge at $t = 50\ \text{s}$ after shorting the cell.**
When the cell is shorted, the capacitor discharges through $R = 10^7\ \Omega$ with initial charge $q_0 = 2 \times 10^{-6}\ \text{C}$ and $\tau = 10\ \text{s}$:

$$
q(t) = q_0 e^{-t/RC} = 2 \times 10^{-6} e^{-50/10} = 2 \times 10^{-6} e^{-5}
$$

$$
q(50\ \text{s}) = 2 \times 10^{-6} \times 6.73 \times 10^{-3} = 1.346 \times 10^{-8}\ \text{C}
$$

---

### Example 3: Heat Dissipated During a Finite Time Interval of Discharging

A $5.0\ \mu\text{F}$ capacitor having a charge of $20\ \mu\text{C}$ is discharged through a wire of resistance $5.0\ \Omega$. Find the heat dissipated in the wire between $25\ \mu\text{s}$ and $50\ \mu\text{s}$ after the connections are made. (Given: $e^{-2} = 0.135$)

**Idea / Strategy:** Find the time-dependent discharging current $i(t) = i_0 e^{-t/RC}$ and integrate the Joule heating power $i^2 R$ over the interval from $t_1 = 25\ \mu\text{s}$ to $t_2 = 50\ \mu\text{s}$.

**Step 1: Find $i_0$ and $\tau = RC$.**

$$
i_0 = \frac{Q}{RC} = \frac{20 \times 10^{-6}\ \text{C}}{(5.0\ \Omega)(5.0 \times 10^{-6}\ \text{F})} = \frac{4}{5}\ \text{A} = 0.8\ \text{A}
$$

$$
\tau = RC = (5.0\ \Omega)(5.0 \times 10^{-6}\ \text{F}) = 25\ \mu\text{s}
$$

**Step 2: Integrate $i^2 R$ from $25\ \mu\text{s}$ to $50\ \mu\text{s}$.**

$$
H = \int_{25\ \mu\text{s}}^{50\ \mu\text{s}} i^2 R \, dt = \int_{25\ \mu\text{s}}^{50\ \mu\text{s}} \left(\frac{4}{5}\right)^2 (5) e^{-2t / (25 \times 10^{-6})} \, dt = \int_{25\ \mu\text{s}}^{50\ \mu\text{s}} \frac{16}{5} e^{-2t / (25 \times 10^{-6})} \, dt
$$

$$
H = \frac{16}{5} \left(-\frac{25}{2} \times 10^{-6}\right) \left[e^{-2t/(25 \times 10^{-6})}\right]_{25\ \mu\text{s}}^{50\ \mu\text{s}}
$$

$$
H = -40 \times 10^{-6} \left(e^{-4} - e^{-2}\right) = 40 \times 10^{-6} \left(\frac{e^2 - 1}{e^4}\right)
$$

Using $e^{-2} = 0.135$ (so $e^{-4} = 0.135^2 = 0.018225$):

$$
H = 40 \times 10^{-6} (0.135 - 0.018225) \approx 4.7\ \mu\text{J}
$$

---

### Example 4: Two-Capacitor RC Loop with One Pre-Charged Capacitor

In a single-loop RC circuit containing a battery of emf $\varepsilon$, a resistor $R$, and two capacitors $C_1 = C_2 = C$ in series with a switch $S_w$, at $t = 0$ the switch is closed. Initially, $C_1$ is uncharged and $C_2$ is charged to a potential difference $2\varepsilon$ (with its top plate $A$ negative and bottom plate $B$ positive, opposing the battery's polarity on that plate or aiding the loop). Find the charge on $C_1$ and $C_2$ as a function of time, and the current $i(t)$ in the circuit.

**Idea / Strategy:** Let charge $q$ flow from the positive terminal of the battery in time $t$. Track the exact charge on each plate of $C_1$ and $C_2$, then apply KVL to form a first-order differential equation in $q$.

**Step 1: Assign charges on the plates.**
If $q$ flows out of the positive terminal of the battery:
- On $C_1$: the left plate gets $+q$ and the right plate gets $-q$.
- On $C_2$: the top plate $A$ initially had $-2\varepsilon C$ and receives $+q$, so its charge is $q - 2\varepsilon C$; the bottom plate $B$ has $2\varepsilon C - q$.

**Step 2: Apply KVL around the loop.**

$$
\varepsilon - \frac{q}{C} - iR - \frac{q - 2\varepsilon C}{C} = 0
$$

Simplifying:

$$
\varepsilon - \frac{q}{C} - \frac{q}{C} + 2\varepsilon - iR = 0 \implies 3\varepsilon - iR = \frac{2q}{C}
$$

Multiply by $C$ and substitute $i = \frac{dq}{dt}$:

$$
3\varepsilon C - 2q = RC \frac{dq}{dt}
$$

**Step 3: Separate variables and integrate.**

$$
\int_0^q \frac{dq}{3\varepsilon C - 2q} = \int_0^t \frac{dt}{RC}
$$

$$
-\frac{1}{2}\ln\left(\frac{3\varepsilon C - 2q}{3\varepsilon C}\right) = \frac{t}{RC} \implies \ln\left(\frac{3\varepsilon C - 2q}{3\varepsilon C}\right) = -\frac{2t}{RC}
$$

$$
3\varepsilon C - 2q = 3\varepsilon C e^{-2t/RC} \implies q(t) = \frac{3}{2}\varepsilon C\left(1 - e^{-2t/RC}\right)
$$

**Step 4: State the charges on $C_1$, $C_2$, and the current $i(t)$.**
- Charge on $C_1$:

$$
q_1(t) = q(t) = \frac{3}{2}\varepsilon C\left(1 - e^{-2t/RC}\right)
$$

- Charge on plate $B$ of $C_2$:

$$
q_2(t) = 2\varepsilon C - q(t) = 2\varepsilon C - \frac{3}{2}\varepsilon C\left(1 - e^{-2t/RC}\right) = \frac{\varepsilon C}{2} + \frac{3}{2}\varepsilon C e^{-2t/RC}
$$

- Current in the circuit:

$$
i(t) = \frac{dq}{dt} = \frac{3\varepsilon}{R}e^{-2t/RC}
$$

---

### Example 5: Parallel Capacitor Branches in an RC Circuit

Two identical uncharged capacitors $C$ are connected in parallel with each other, and this parallel combination is connected in series with a resistor $R$ and a battery of emf $\varepsilon$. Find the charge $q_1(t)$, $q_2(t)$ and current $i_1(t)$, $i_2(t)$ in each capacitor branch as a function of time.

**Idea / Strategy:** Because the two capacitors are in parallel, they share the same potential difference at every instant. We can either use KVL directly or replace the parallel capacitors with $C_{\text{eq}} = 2C$.

**Step 1: Replace the parallel capacitors with $C_{\text{eq}}$.**
Since the two capacitors $C$ are in parallel:

$$
C_{\text{eq}} = C + C = 2C
$$

**Step 2: Find the time constant and maximum total charge.**

$$
\tau = R C_{\text{eq}} = 2RC, \qquad Q_{\max} = C_{\text{eq}}\varepsilon = 2\varepsilon C
$$

**Step 3: Write the total charge $q(t)$ and split it between the two equal branches.**

$$
q(t) = 2\varepsilon C\left(1 - e^{-t/2RC}\right)
$$

Because both capacitors have equal capacitance $C$, each receives half of the total charge and half of the total current:

$$
q_1(t) = q_2(t) = \frac{q(t)}{2} = \varepsilon C\left(1 - e^{-t/2RC}\right)
$$

$$
i_1(t) = i_2(t) = \frac{dq_1}{dt} = \frac{\varepsilon}{2R}e^{-t/2RC}
$$

*(Note: For a general single-battery circuit with two capacitors $C_1, C_2$ in series and two resistors $R_1, R_2$ in parallel for example $R_1 = 4\ \Omega$, $R_2 = 12\ \Omega$, $C_1 = 3\ \mu\text{F}$, $C_2 = 6\ \mu\text{F}$ we reduce $C_{\text{eq}} = \frac{C_1 C_2}{C_1 + C_2} = \frac{3 \times 6}{3 + 6} = 2\ \mu\text{F}$ and $R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2} = \frac{4 \times 12}{4 + 12} = 3\ \Omega$, giving $\tau = R_{\text{eq}}C_{\text{eq}} = (3)(2) = 6\ \mu\text{s}$.)*

---

![Capacitor charge discharge curves](assets/capacitor-charge-discharge-curves.webp)
*Figure: Capacitor charge discharge curves.*

![Thevenin equivalent circuit](assets/thevenin-equivalent-circuit.webp)
*Figure: Thevenin equivalent circuit.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Time Constant | $\tau = RC$ (or $R_{\text{eff}}C$) | Time for $63\%$ charging or $37\%$ remaining ($\text{s}$) |
| Charging Charge | $q(t) = \varepsilon C(1 - e^{-t/RC})$ | Charge on initially uncharged capacitor ($\text{C}$) |
| Charging Capacitor Voltage | $V_C(t) = \varepsilon(1 - e^{-t/RC})$ | Potential difference across capacitor ($\text{V}$) |
| Charging Current | $I(t) = \frac{\varepsilon}{R}e^{-t/RC}$ | Transient current during charging ($\text{A}$) |
| Charging Resistor Voltage | $V_R(t) = \varepsilon e^{-t/RC}$ | Potential difference across resistor ($\text{V}$) |
| Heat Dissipated (Charging) | $H = \frac{1}{2}C\varepsilon^2$ | Total heat lost in resistor from $0$ to $\infty$ ($\text{J}$) |
| Discharging Charge | $q(t) = Q e^{-t/RC}$ | Remaining charge from initial $Q$ ($\text{C}$) |
| Discharging Voltage | $V(t) = V_0 e^{-t/RC}$ | Potential difference across discharging $C$ ($\text{V}$) |
| Discharging Current | $i(t) = \frac{Q}{RC}e^{-t/RC}$ | Current in opposite direction to charging ($\text{A}$) |
| Charging with Initial $q_0$ | $q_{\text{total}}(t) = CV(1 - e^{-t/rC}) + q_0 e^{-t/rC}$ | Total charge when $C$ starts with $q_0$ ($\text{C}$) |
| Thevenin RC Charge | $q(t) = Q_{\text{st}}(1 - e^{-t/R_{\text{eff}}C})$ | Direct formula for single-capacitor network ($\text{C}$) |

---

## Common Mistakes and JEE Traps

1. **Treating an uncharged capacitor as an open circuit at $t = 0$**
   - **Wrong:** Saying $I = 0$ through a capacitor branch just after the switch is closed.
   - **Right:** At $t = 0$, an uncharged capacitor has $V_C = 0$ and acts like a **conducting wire (short circuit)**; it only acts like an open circuit at $t = \infty$ (steady state).

2. **Using the wrong resistance for the time constant in multi-branch circuits**
   - **Wrong:** Always using $\tau = RC$ with just the resistor directly in series with the capacitor.
   - **Right:** Use Thevenin's method: open the capacitor terminals, replace ideal voltage sources with wires, and find $R_{\text{eff}}$ across the capacitor terminals so that $\tau = R_{\text{eff}}C$.

3. **Assuming heat dissipated during charging depends on $R$**
   - **Wrong:** Thinking a larger resistor $R$ dissipates more total heat while charging an uncharged capacitor from $0$ to $\varepsilon$.
   - **Right:** A larger $R$ slows down the charging (smaller current for a longer time), but the total heat dissipated is always $H = \frac{1}{2}C\varepsilon^2$, independent of $R$.

4. **Forgetting that discharging current flows in the opposite direction**
   - **Wrong:** Writing the discharging current with the same sign/direction as the charging current when asked for $I(t)$ on a signed graph.
   - **Right:** Discharging current flows out of the positively charged plate, opposite to the charging current, so it appears on the negative side of the $I$-$t$ axis.

---

## Quick Check (Try It Yourself)

1. A $4\ \mu\text{F}$ uncharged capacitor is charged through a $2.5\ \text{M}\Omega$ resistor using a $10\ \text{V}$ battery. What is the charge on the capacitor after $10\ \text{s}$?

<details>
<summary>Show Answer & Explanation</summary>

First, calculate the time constant:

$$
\tau = RC = (2.5 \times 10^6\ \Omega)(4 \times 10^{-6}\ \text{F}) = 10\ \text{s}
$$

The maximum steady-state charge is:

$$
q_0 = C\varepsilon = (4\ \mu\text{F})(10\ \text{V}) = 40\ \mu\text{C}
$$

Since $t = 10\ \text{s} = \tau$, the charge after one time constant is $63\%$ of $q_0$:

$$
q(10\ \text{s}) = 0.63 \times 40\ \mu\text{C} = 25.2\ \mu\text{C}
$$

</details>

2. In a multi-branch circuit, a battery $\varepsilon$ is connected in series with a resistor $R$, followed by two parallel branches: one containing a resistor $R$ and the other containing a resistor $R$ in series with an initially uncharged capacitor $C$. What is the current through the capacitor branch (a) just after the switch is closed ($t = 0$), and (b) in steady state ($t = \infty$)?

<details>
<summary>Show Answer & Explanation</summary>

(a) At $t = 0$, the uncharged capacitor acts like a short circuit, so $R_{\text{eq}} = R + (R \parallel R) = \frac{3R}{2}$. The battery current is $I_1 = \frac{2\varepsilon}{3R}$, which splits equally between the two parallel $R$ branches:

$$
I_2(0) = \frac{\varepsilon}{3R}
$$

(b) At $t = \infty$ (steady state), the capacitor is fully charged and acts like an open circuit, so no current flows through its branch:

$$
I_2(\infty) = 0
$$

</details>

3. Using Thevenin's theorem, what is the time constant of the circuit in Question 2, and how much total heat is dissipated when charging a $2\ \mu\text{F}$ capacitor from $0$ to $10\ \text{V}$ in a simple series RC circuit?

<details>
<summary>Show Answer & Explanation</summary>

For the circuit in Question 2, opening the capacitor terminals and shorting the ideal battery gives $R_{\text{eff}} = R + (R \parallel R) = \frac{3R}{2}$, so the time constant is:

$$
\tau = R_{\text{eff}}C = \frac{3RC}{2}
$$

For the $2\ \mu\text{F}$ capacitor charged to $10\ \text{V}$, the total heat dissipated in the resistor is:

$$
H = \frac{1}{2}C\varepsilon^2 = \frac{1}{2}(2 \times 10^{-6}\ \text{F})(10\ \text{V})^2 = 100\ \mu\text{J}
$$

</details>

