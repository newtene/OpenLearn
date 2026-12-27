## Introduction

Imagine filling a water tank with a steady overflow pipe near the top. As long as the water level is below the overflow pipe, adding more water raises the level. Once the water reaches the overflow pipe, any extra water simply spills out through the pipe, and the water level in the tank stays fixed. A **Zener diode** works in a remarkably similar way for electrical voltage.

In real-world electronics, power supplies and batteries often fluctuate in voltage, yet sensitive circuits need a steady, predictable voltage to operate safely. Studying the **characteristic curves of a Zener diode** shows us how a specially doped semiconductor junction behaves under reverse bias and how it locks an output voltage at a nearly constant value the **Zener voltage ($V_Z$)** once breakdown begins.

Before diving into this experiment, you should be comfortable with:
- Basic **Ohm's law** ($V = I R$) and series-parallel resistor combinations
- The concept of a **$p\text{-}n$ junction diode** in forward and reverse bias
- How to read a **voltmeter** (connected in parallel) and a **milliammeter** (connected in series)

---

## Aim and Apparatus

The **aim** of this experiment is to draw the characteristic curves of a Zener diode and determine its **reverse breakdown voltage** (also called the **Zener voltage**, $V_Z$).

To set up the circuit and record observations, we use the following apparatus:

| Component | Specification / Role in Circuit |
|---|---|
| Zener diode | Type `N758 A` with a reverse breakdown voltage of approximately $6\text{ V}$ |
| DC battery | $10\text{ V}$ supply providing the variable input voltage |
| Rheostat | Connected as a potential divider to vary the input voltage $V_i$ smoothly |
| Input resistor ($R_i$) | $20\,\Omega$ series resistor to limit current and drop excess voltage after breakdown |
| Load resistor ($R_L$) | Connected in parallel with the Zener diode to draw the load current $I_L$ |
| Two voltmeters ($V_1, V_2$) | Range $0\text{–}10\text{ V}$; $V_1$ measures input voltage $V_i$, $V_2$ measures output voltage $V_0$ |
| Milliammeter (`mA`) | Connected in series after $R_i$ to measure the input current $I_i$ |
| One-way key ($K$) | Switches the circuit on only while taking observations |
| Connecting wires | Connects all components neatly and tightly |

---

## Theory: How a Zener Diode Works

A **Zener diode** is a specially designed semiconductor $p\text{-}n$ junction in which the $n$-type (and $p$-type) sections are **heavily doped**. Because of this heavy doping, the depletion layer at the junction is **very thin**.

![Standard circuit symbol of a Zener diode showing anode and cathode](assets/zener-diode-symbol.webp)
*Figure: Circuit symbol of a Zener diode, showing the bent cathode bar that distinguishes it from a standard p-n junction diode.*

When a normal $p\text{-}n$ junction diode is reverse biased, only a tiny reverse saturation current (on the order of microamperes) flows until a high reverse voltage causes breakdown. In a heavily doped Zener diode, the thin depletion layer creates a very strong electric field even at a relatively low reverse voltage. At a specific, sharp reverse voltage known as the **Zener voltage ($V_Z$)** the electric field becomes strong enough to break covalent bonds directly (Zener breakdown), generating a large number of electron-hole pairs.

This leads to two key behaviors:
- **Sharp reverse breakdown:** Once the reverse voltage reaches $V_Z$ (about $6\text{ V}$ for the `N758 A` diode), the reverse current called the **Zener current ($I_Z$)** increases rapidly.
- **Non-destructive operation:** Unlike avalanche breakdown in lightly doped diodes that can permanently damage a junction due to excessive heating, a Zener diode is specifically designed to operate safely in its reverse breakdown region as a **DC voltage regulator**.

---

## Circuit Equations and Voltage Regulation

To understand how the circuit regulates voltage, let us trace the currents and voltages in the experimental setup. The $10\text{ V}$ battery and rheostat provide an adjustable input voltage $V_i$ (measured by voltmeter $V_1$). Current $I_i$ leaves the rheostat slider, passes through the $20\,\Omega$ input resistor $R_i$ and the milliammeter, and then splits at a junction into two parallel branches:
- One branch goes through the **reverse-biased Zener diode** (carrying Zener current $I_Z$).
- The other branch goes through the **load resistor $R_L$** (carrying load current $I_L$).

![Zener diode voltage regulator circuit with series resistor and parallel load resistor](assets/zener-voltage-regulator.webp)
*Figure: Basic Zener diode voltage regulator circuit with a series input resistor, a reverse-biased Zener diode, and a parallel load resistor.*

Voltmeter $V_2$ is connected in parallel across both the Zener diode and $R_L$, so it measures the **output voltage $V_0$**.

### Junction Current Relation

By conservation of charge at the node where the input current splits between the Zener diode and the load resistor, the load current equals the input current minus the Zener current.

$$
I_L = I_i - I_Z
$$

### Input-Output Voltage Relation

As the input current $I_i$ flows through the series input resistor $R_i$, there is a voltage drop $R_i I_i$ across $R_i$. Subtracting this drop from the input voltage $V_i$ gives the output voltage $V_0$.

$$
V_0 = V_i - R_i I_i
$$

### Output Load Voltage Relation

Because the load resistor $R_L$ is connected directly across the output terminals, Ohm's law across $R_L$ also gives the output voltage.

$$
V_0 = R_L I_L
$$

### Why $V_0$ Becomes Constant After Breakdown

Let us see how these three equations explain the two regions of operation:

1. **Before breakdown ($V_0 < V_Z$):** When $V_i$ is small, the Zener diode has not reached breakdown, so $I_Z \approx 0$ and all input current flows through the load ($I_i \approx I_L$). As $V_i$ increases, $I_i$ increases proportionally, and therefore $V_0$ increases **linearly** with $V_i$.
2. **At and after breakdown ($V_0 = V_Z$):** Once $V_0$ reaches the Zener voltage $V_Z$, any further increase in $V_i$ causes $I_i$ (and $I_Z$) to increase by a **large amount**. This extra current produces a larger voltage drop $R_i I_i$ across the series resistor $R_i$, so that $V_0 = V_i - R_i I_i$ stays **constant** at $V_Z$. In other words, all excess input voltage above $V_Z$ appears across $R_i$, keeping the output voltage regulated.

---

## Experimental Procedure

Follow these steps carefully to perform the experiment and collect accurate readings:

```mermaid
flowchart TD
    A["Connect circuit with Zener diode in reverse bias"] --> B["Set rheostat slider to minimum and insert key K"]
    B --> C["Verify V1, V2, and mA read zero"]
    C --> D["Increase Vi in 0.5 V steps using rheostat"]
    D --> E["Record Vi, V0, and Ii in observation table"]
    E --> F{"Does V0 stay constant while Ii rises sharply?"}
    F -- "No (before breakdown)" --> D
    F -- "Yes (breakdown reached: V0 = VZ)" --> G["Take several more readings as Vi increases further"]
    G --> H["Open key K and plot V0 vs Vi and Ii vs Vi"]
```

1. Make all circuit connections neatly and tightly, ensuring that the **Zener diode is connected in reverse bias**.
2. Bring the moving contact of the rheostat to the **minimum** position and insert the one-way key $K$. Both voltmeters ($V_1$, $V_2$) and the milliammeter should read zero.
3. Move the rheostat contact slightly toward the positive end to apply a small reverse bias voltage $V_i$. Initially, the milliammeter reading remains zero.
4. As $V_i$ is increased further, the input current $I_i$ begins to rise and the output voltage $V_0$ becomes less than $V_i$ (due to the drop $R_i I_i$). Note the values of $V_i$, $V_0$, and $I_i$.
5. Continue increasing $V_i$ in small, regular steps of **$0.5\text{ V}$**, recording the corresponding values of $I_i$ and $V_0$ at each step in an observation table.
6. At a certain input voltage, you will observe that $I_i$ increases by a **large amount** while $V_0$ stops increasing. This marks the **reverse breakdown** stage.
7. Increase $V_i$ further in steps; $I_i$ will continue to rise rapidly while $V_0$ remains constant at $V_Z$. Record these observations in your table.
8. Plot two characteristic graphs from your recorded data:
   - **Voltage regulation curve:** Output voltage $V_0$ along the $y$-axis versus input voltage $V_i$ along the $x$-axis.
   - **Reverse breakdown curve:** Input current $I_i$ along the $y$-axis versus input voltage $V_i$ along the $x$-axis.

---

## Characteristic Graphs and Determining Zener Voltage

From the observation table, the two graphs reveal the exact behavior of the Zener diode:

![Current-voltage characteristic curve of a Zener diode showing reverse breakdown](assets/zener-iv-curve.webp)
*Figure: Current-voltage characteristic curve of a Zener diode illustrating the sharp increase in reverse current at the Zener breakdown voltage.*

| Graph | Axes | Shape Before Breakdown | Shape After Breakdown | What It Tells Us |
|---|---|---|---|---|
| Voltage Regulation Curve | $V_0$ ($y$-axis) vs $V_i$ ($x$-axis) | Straight line rising linearly from $0$ | Flat horizontal line at $V_0 = V_Z$ | Confirms voltage regulation; the plateau height gives $V_Z$ ($\approx 6\text{ V}$ for `N758 A`) |
| Reverse Breakdown Curve | $I_i$ ($y$-axis) vs $V_i$ ($x$-axis) | Very small / nearly flat along the $V_i$-axis | Steep, nearly vertical rise in $I_i$ | Shows the sharp onset of reverse breakdown at $V_i = V_Z$ |

To determine the **reverse breakdown voltage ($V_Z$)** from the graphs:
- On the **$V_0$ vs $V_i$** curve, read the constant value of $V_0$ on the $y$-axis corresponding to the flat horizontal plateau.
- On the **$I_i$ vs $V_i$** curve, read the value of $V_i$ on the $x$-axis where the current $I_i$ shoots up sharply.

---

## Precautions

1. Use voltmeters ($0\text{–}10\text{ V}$) and a milliammeter of **suitable range** so that readings are clear and instruments are not damaged.
2. Always connect the Zener diode $p\text{-}n$ junction in **reverse bias** for voltage regulation and breakdown studies.
3. Keep the one-way key $K$ **open** when the circuit is not in use to prevent unnecessary heating of the components and battery drain.

---

## Worked Examples

### Example 1: Circuit Behavior Before Breakdown

**Idea / Strategy:** Check whether the Zener diode has reached its breakdown voltage. Before breakdown, $I_Z \approx 0$, so the circuit acts as a simple series combination of $R_i$ and $R_L$.

In the Zener diode experiment, $R_i = 20\,\Omega$, $R_L = 100\,\Omega$, and the Zener diode has a breakdown voltage $V_Z = 6.0\text{ V}$. If the rheostat is set to $V_i = 4.0\text{ V}$, find the input current $I_i$ and the output voltage $V_0$.

**Step 1: Assume the diode is below breakdown ($I_Z = 0$).**
Since $V_i = 4.0\text{ V} < V_Z = 6.0\text{ V}$, the output voltage cannot exceed $4.0\text{ V}$, so the Zener diode is not in breakdown and $I_Z = 0$. Thus, $I_L = I_i - I_Z = I_i$.

**Step 2: Find the input current $I_i$.**
The resistors $R_i$ and $R_L$ are in series across $V_i$:

$$
I_i = \frac{V_i}{R_i + R_L} = \frac{4.0}{20 + 100} = \frac{4.0}{120} \approx 0.0333\text{ A} = 33.3\text{ mA}
$$

**Step 3: Calculate the output voltage $V_0$.**

$$
V_0 = V_i - R_i I_i = 4.0 - 20 \times \frac{4.0}{120} = 4.0 - 0.67 = 3.33\text{ V}
$$

Check with $V_0 = R_L I_L$: $100 \times \frac{4.0}{120} = 3.33\text{ V}$. Since $3.33\text{ V} < 6.0\text{ V}$, our assumption holds.

---

### Example 2: Finding Currents During Reverse Breakdown

**Idea / Strategy:** Once the Zener diode is in breakdown, $V_0$ is locked at $V_Z$. Use $V_0 = V_i - R_i I_i$ to find $I_i$, $V_0 = R_L I_L$ to find $I_L$, and $I_L = I_i - I_Z$ to find $I_Z$.

Suppose the Zener diode (`N758 A`, $V_Z = 6.0\text{ V}$) is connected with $R_i = 20\,\Omega$ and $R_L = 120\,\Omega$. When the input voltage is adjusted to $V_i = 8.0\text{ V}$, calculate $I_i$, $I_L$, and $I_Z$.

**Step 1: Identify the output voltage $V_0$.**
Because $V_i = 8.0\text{ V}$ drives the diode into reverse breakdown, the output voltage is regulated at:

$$
V_0 = V_Z = 6.0\text{ V}
$$

**Step 2: Calculate the input current $I_i$.**
Using $V_0 = V_i - R_i I_i$:

$$
I_i = \frac{V_i - V_0}{R_i} = \frac{8.0 - 6.0}{20} = \frac{2.0}{20} = 0.10\text{ A} = 100\text{ mA}
$$

**Step 3: Calculate the load current $I_L$.**
Using $V_0 = R_L I_L$:

$$
I_L = \frac{V_0}{R_L} = \frac{6.0}{120} = 0.05\text{ A} = 50\text{ mA}
$$

**Step 4: Calculate the Zener current $I_Z$.**
Using $I_L = I_i - I_Z$:

$$
I_Z = I_i - I_L = 100\text{ mA} - 50\text{ mA} = 50\text{ mA}
$$

---

### Example 3: How Voltage Regulation Absorbs Input Fluctuations

**Idea / Strategy:** When $V_i$ increases further in the breakdown region, $V_0$ and $I_L$ stay fixed, so all additional current flows through the Zener diode and all extra voltage drops across $R_i$.

In Example 2 ($R_i = 20\,\Omega$, $R_L = 120\,\Omega$, $V_Z = 6.0\text{ V}$), the input voltage is increased from $8.0\text{ V}$ to $10.0\text{ V}$. Find the new values of $V_0$, $I_i$, $I_L$, and $I_Z$.

**Step 1: State the regulated output voltage.**
Since the diode remains in reverse breakdown:

$$
V_0 = V_Z = 6.0\text{ V}
$$

**Step 2: Find the new input current $I_i$.**

$$
I_i = \frac{V_i - V_0}{R_i} = \frac{10.0 - 6.0}{20} = \frac{4.0}{20} = 0.20\text{ A} = 200\text{ mA}
$$

**Step 3: Find the load current $I_L$ and new Zener current $I_Z$.**
Because $V_0$ and $R_L$ are unchanged, $I_L$ stays constant:

$$
I_L = \frac{V_0}{R_L} = \frac{6.0}{120} = 0.05\text{ A} = 50\text{ mA}
$$

Therefore, the Zener current becomes:

$$
I_Z = I_i - I_L = 200\text{ mA} - 50\text{ mA} = 150\text{ mA}
$$

Notice that the entire $2.0\text{ V}$ increase in $V_i$ dropped across $R_i$, while the load current stayed untouched at $50\text{ mA}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Load current | $I_L = I_i - I_Z$ | Current through load resistor $R_L$ ($\text{A}$ or $\text{mA}$) |
| Output voltage (from input loop) | $V_0 = V_i - R_i I_i$ | Output voltage after series drop across $R_i$ ($\text{V}$) |
| Output voltage (from load) | $V_0 = R_L I_L$ | Voltage across parallel load resistor $R_L$ ($\text{V}$) |
| Regulated output in breakdown | $V_0 = V_Z$ | Constant output voltage equal to Zener breakdown voltage ($\text{V}$) |

---

## Common Mistakes and JEE Traps

1. **Connecting the Zener diode in forward bias**
   - **Wrong:** Connecting the $p$-side to the positive terminal and the $n$-side to the negative terminal when studying voltage regulation.
   - **Right:** Always connect the Zener diode in **reverse bias** ($n$-side to positive, $p$-side to negative); in forward bias, it behaves like an ordinary diode with a knee voltage around $0.7\text{ V}$ instead of regulating at $V_Z$.

2. **Assuming $V_0 = V_Z$ even when $V_i$ is too small**
   - **Wrong:** Setting $V_0 = 6.0\text{ V}$ automatically whenever a $6\text{ V}$ Zener diode is present, even if $V_i = 4.0\text{ V}$.
   - **Right:** Check first whether the open-circuit (or $I_Z = 0$) voltage across the diode exceeds $V_Z$. Before breakdown, $V_0$ rises linearly with $V_i$ and is less than $V_Z$.

3. **Confusing $I_i$, $I_L$, and $I_Z$**
   - **Wrong:** Using the milliammeter reading $I_i$ directly as the Zener current $I_Z$ when a load resistor $R_L$ is connected.
   - **Right:** The milliammeter in series with $R_i$ measures the **total input current $I_i$**, which splits into $I_Z$ and $I_L$ according to $I_L = I_i - I_Z$.

---

## Quick Check (Try It Yourself)

**Question 1:** Why is a Zener diode heavily doped compared to an ordinary $p\text{-}n$ junction diode, and how does this affect its depletion layer and breakdown voltage?

<details>
<summary>Show Answer & Explanation</summary>

Heavy doping (especially of the $n$-type region) makes the depletion layer **very thin**. A very thin depletion layer produces an intense electric field at a relatively low reverse voltage, resulting in a **low and sharp reverse breakdown voltage ($V_Z$)** (less than $6\text{ V}$).

</details>

**Question 2:** In the Zener diode experiment with $R_i = 20\,\Omega$, $R_L = 100\,\Omega$, and $V_Z = 6.0\text{ V}$, the input voltage is set to $V_i = 9.0\text{ V}$. Calculate the input current $I_i$ and Zener current $I_Z$.

<details>
<summary>Show Answer & Explanation</summary>

Since the diode is in reverse breakdown, $V_0 = V_Z = 6.0\text{ V}$.

$$
I_i = \frac{V_i - V_0}{R_i} = \frac{9.0 - 6.0}{20} = \frac{3.0}{20} = 0.15\text{ A} = 150\text{ mA}
$$

$$
I_L = \frac{V_0}{R_L} = \frac{6.0}{100} = 0.06\text{ A} = 60\text{ mA}
$$

$$
I_Z = I_i - I_L = 150\text{ mA} - 60\text{ mA} = 90\text{ mA}
$$

</details>

**Question 3:** On the $V_0$ versus $V_i$ graph for the `N758 A` Zener diode, how does the curve look before and after $V_i$ reaches breakdown, and why?

<details>
<summary>Show Answer & Explanation</summary>

Before breakdown, $V_0$ increases **linearly** with $V_i$ because $I_Z \approx 0$ and $I_i$ increases steadily with $V_i$. Once breakdown is reached, $I_i$ increases by a large amount for small increases in $V_i$, so the extra input voltage drops across $R_i$, and $V_0 = V_i - R_i I_i$ becomes a **flat horizontal line** at $V_0 = V_Z$.

</details>

