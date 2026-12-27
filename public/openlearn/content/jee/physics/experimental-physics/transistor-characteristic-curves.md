## Introduction

Every modern electronic device from audio amplifiers to digital processors relies on transistors to amplify weak signals and control electric currents. When you study the **characteristic curves of a transistor** in the laboratory, you map out how its input and output currents respond to applied voltages. Those curves let you extract the exact numbers that make a transistor useful: its **input resistance**, **output resistance**, **current gain**, and **voltage gain**.

Think of a transistor in a common-emitter setup like a water valve with a very sensitive control knob. A tiny turn of the knob (a small **base current** $I_b$ measured in microamperes) controls a much larger flow through the main pipe (a **collector current** $I_c$ measured in milliamperes). By plotting how the knob responds to pressure and how the main flow responds to both the knob and the outlet pressure, you get the complete operating blueprint of the valve.

Before diving into this experiment, you should be comfortable with basic p-n junction biasing (forward and reverse bias), Ohm's law, and reading slopes from graphs.

---

## Aim and Apparatus

### Aim

To study the characteristic curves of a common-emitter n-p-n (or p-n-p) transistor and determine its **current gain** and **voltage gain**.

### Required Apparatus

To measure both the tiny input current and the much larger output current safely across different voltage ranges, the laboratory setup requires the following components:

| Component | Specification / Range | Role in the Circuit |
| :--- | :--- | :--- |
| Transistor | n-p-n (or p-n-p) | Three-terminal semiconductor device under test |
| Input battery | $3\text{ V}$ | Supplies low voltage to forward-bias the emitter-base junction |
| Output battery | $30\text{ V}$ | Supplies higher voltage to reverse-bias the collector-base junction |
| Rheostats | Two ($R_h$) | Vary the input base voltage and output collector voltage smoothly |
| Input voltmeter ($V_1$) | $0\text{–}3\text{ V}$ | Measures the base-emitter voltage $V_b$ |
| Output voltmeter ($V_2$) | $0\text{–}30\text{ V}$ | Measures the collector-emitter voltage $V_c$ |
| Microammeter | $0\text{–}500\ \mu\text{A}$ | Measures the small base current $I_b$ |
| Milliammeter | $0\text{–}50\text{ mA}$ | Measures the larger collector current $I_c$ |
| One-way keys | Two ($K_1, K_2$) | Switch the input and output circuits on or off |
| Connecting wires | Standard lab leads | Complete the circuit connections |

---

## Structure and Theory of a Common-Emitter Transistor

A bipolar junction transistor consists of a thin wafer of one type of semiconductor sandwiched between two layers of the opposite type. An **n-p-n transistor** has a thin p-type base layer between two n-type regions (emitter and collector), whereas a **p-n-p transistor** has a thin n-type base layer between two p-type regions.

In the **common-emitter configuration**, the emitter terminal is shared between the input loop and the output loop:

- **Input section (emitter-base junction):** This junction is **forward biased**. Because a forward-biased p-n junction lets charge carriers cross easily once the barrier is overcome, it offers a **low input resistance** ($R_i$).
- **Output section (collector-base / collector-emitter side):** The collector-base junction is **reverse biased**. A reverse-biased junction strongly opposes current flow, so it offers a **high output resistance** ($R_0$). Because $R_0$ is large, a high load resistance ($R_L$) can be connected in the output circuit.

### Input Resistance

The **input resistance** $R_i$ measures how strongly the input section opposes changes in base current when the base voltage changes (while keeping the collector voltage $V_c$ constant).

$$
R_i = \frac{\Delta V_b}{\Delta I_b}
$$

Here, $\Delta V_b$ is a small change in base voltage (in $\text{V}$) and $\Delta I_b$ is the corresponding change in base current (in $\text{A}$, often recorded in $\mu\text{A}$ and converted to $\text{A}$).

### Output Resistance

The **output resistance** $R_0$ measures how much the collector voltage must change to produce a small change in collector current (while keeping the base current $I_b$ constant).

$$
R_0 = \frac{\Delta V_c}{\Delta I_c}
$$

Here, $\Delta V_c$ is a change in collector voltage (in $\text{V}$) and $\Delta I_c$ is the corresponding change in collector current (in $\text{A}$, often recorded in $\text{mA}$ and converted to $\text{A}$).

### Resistance Gain

Because the output circuit has a much higher resistance than the input circuit, the ratio of the two resistances defines the **resistance gain** of the common-emitter transistor:

$$
\text{Resistance gain} = \frac{R_0}{R_i} \quad \left(\text{or } \frac{R_L}{R_i}\right)
$$

### Current Gain

The **current gain** $\beta$ in a common-emitter transistor measures how effectively a small change in base current controls a much larger change in collector current:

$$
\beta = \frac{\Delta I_c}{\Delta I_b}
$$

Since both $\Delta I_c$ and $\Delta I_b$ are currents, $\beta$ is a dimensionless ratio. Make sure both currents are expressed in the same unit (for example, both in $\text{A}$ or both in $\mu\text{A}$) before dividing.

### Voltage Gain

The **voltage gain** $A_v$ is the ratio of output voltage change to input voltage change. Writing $\Delta V_0 = R_0 \Delta I_c$ and $\Delta V_i = R_i \Delta I_b$, we can derive $A_v$ step by step:

$$
A_v = \frac{\Delta V_0}{\Delta V_i} = \frac{\Delta I_c \times R_0}{\Delta I_b \times R_i} = \left(\frac{\Delta I_c}{\Delta I_b}\right) \times \left(\frac{R_0}{R_i}\right)
$$

Substituting $\beta = \frac{\Delta I_c}{\Delta I_b}$ gives the standard voltage gain formula:

$$
A_v = \beta \times \frac{R_0}{R_i} = \text{Current gain} \times \text{Resistance gain}
$$

---

## Circuit Setup and Experimental Procedure

### Circuit Diagram (Figure A)

To study both the input and output sides simultaneously, the transistor is connected in the common-emitter arrangement (Figure A):

![NPN bipolar junction transistor in common-emitter configuration](assets/npn-common-emitter-config.webp)
*Figure: Basic common-emitter configuration of an n-p-n transistor showing the shared emitter terminal, base input loop, and collector output loop.*

- **Left (input) loop:** The $3\text{ V}$ battery is connected across a rheostat $R_h$ through key $K_1$ as a potential divider. The variable tap feeds the base through the microammeter ($\mu\text{A}$), with voltmeter $V_1$ ($0\text{–}3\text{ V}$) connected in parallel across the base and emitter to read $V_b$.
- **Right (output) loop:** The $30\text{ V}$ battery is connected across a second rheostat $R_h$ through key $K_2$. Its variable tap connects to the collector through the milliammeter ($\text{mA}$), with voltmeter $V_2$ ($0\text{–}30\text{ V}$) connected across the collector and emitter to read $V_c$.
- **Common emitter:** The emitter lead is grounded/shared by both loops, carrying the combined emitter current $I_e = I_b + I_c$.

Before taking any readings, slide the movable contacts of both rheostats to their minimum positions so that voltmeters $V_1$ and $V_2$ both read $0\text{ V}$.

### Measuring Input Characteristics

1. Close the keys and apply a small forward bias voltage $V_b$ at the emitter-base junction while keeping the collector voltage $V_c = 0\text{ V}$ (or at a fixed starting value). Record $V_b$ and the base current $I_b$.
2. Increase $V_b$ in small steps and note $I_b$ until the base current begins to rise suddenly.
3. Set the collector voltage to $V_c = 10\text{ V}$ using the output rheostat, and repeat the measurements of $V_b$ and $I_b$.
4. Repeat the entire set of readings at $V_c = 20\text{ V}$ and $V_c = 30\text{ V}$.

### Measuring Output Characteristics

1. Reset all readings to zero and set the collector voltage $V_c = 0\text{ V}$.
2. Adjust the input rheostat so that the base current is fixed at $I_b = 100\ \mu\text{A}$. Note that a small collector current $I_c$ can appear even at $V_c = 0\text{ V}$.
3. Increase the collector voltage $V_c$ in steps (such as $10\text{ V}, 20\text{ V}, 30\text{ V}$, as well as smaller steps near the knee around $0\text{–}5\text{ V}$) and record the corresponding collector current $I_c$.
4. Repeat the sweep of $V_c$ for higher constant base currents: $I_b = 200\ \mu\text{A}$, $300\ \mu\text{A}$, and $400\ \mu\text{A}$.

```mermaid
flowchart LR
    A["Reset rheostats to 0 V"] --> B["Input curves: Vary Vb, record Ib at Vc = 10 V, 20 V, 30 V"]
    B --> C["Output curves: Fix Ib (100 to 400 uA), vary Vc, record Ic"]
    C --> D["Plot graphs to find Ri, R0, beta, and Av"]
```

---

## Plotting and Interpreting the Characteristic Curves

### Input Characteristics

Plot the base voltage $V_b$ along the $x$-axis and the base current $I_b$ along the $y$-axis for each fixed collector voltage ($10\text{ V}, 20\text{ V}, 30\text{ V}$). Initially, $I_b$ remains very small until $V_b$ crosses the junction barrier potential, after which $I_b$ rises sharply just like a forward-biased p-n junction diode.

![Input characteristic curves of a common-emitter silicon transistor plotting base current against base-emitter voltage](assets/ce-input-characteristics.webp)
*Figure: Input characteristic curves plotting base current versus base-emitter voltage at different collector voltages.*

The slope of the steep linear portion of this graph gives $\frac{\Delta I_b}{\Delta V_b}$. Taking its reciprocal yields the input resistance:

$$
R_i = \frac{\Delta V_b}{\Delta I_b}
$$

### Output Characteristics

Plot the collector voltage $V_c$ along the $x$-axis and the collector current $I_c$ along the $y$-axis for each constant base current ($100\ \mu\text{A}, 200\ \mu\text{A}, 300\ \mu\text{A}, 400\ \mu\text{A}$). Each curve rises steeply at low $V_c$ (up to roughly $5\text{ V}$) and then flattens out into a nearly horizontal line at higher voltages ($10\text{ V}, 20\text{ V}, 30\text{ V}$).

![Output characteristic curves of a common-emitter silicon transistor plotting collector current against collector-emitter voltage](assets/ce-output-characteristics.webp)
*Figure: Output characteristic curves plotting collector current versus collector voltage for several constant base current values.*

The slope of the curve at a chosen operating region gives $\frac{\Delta I_c}{\Delta V_c}$. Its reciprocal gives the output resistance:

$$
R_0 = \frac{\Delta V_c}{\Delta I_c}
$$

Because the active region of the curve is almost flat, $\Delta I_c$ is very small for a large $\Delta V_c$, which explains why $R_0$ is very large.

### Current Gain Graph

Using the values from the active region, plot base current $I_b$ (in $\mu\text{A}$) along the $x$-axis and collector current $I_c$ (in $\text{mA}$) along the $y$-axis. This graph is a straight line passing through the origin.

The slope of this straight line directly gives the current gain $\beta$:

$$
\beta = \frac{\Delta I_c}{\Delta I_b}
$$

Once you have $\beta$, $R_0$, and $R_i$, multiply $\beta$ by the resistance gain $\frac{R_0}{R_i}$ to obtain the voltage gain $A_v$.

---

## Progressive Worked Examples

### Example 1: Finding Input Resistance from Input Characteristics

**Idea / Strategy:** Input resistance is $R_i = \frac{\Delta V_b}{\Delta I_b}$. Always convert $\Delta I_b$ from microamperes ($\mu\text{A}$) to amperes ($\text{A}$) before dividing so that the answer comes out in ohms ($\Omega$).

Suppose on the $V_c = 20\text{ V}$ input characteristic curve, increasing $V_b$ from $1.75\text{ V}$ to $1.90\text{ V}$ increases the base current $I_b$ from $200\ \mu\text{A}$ to $350\ \mu\text{A}$. Calculate the input resistance $R_i$.

**Step 1:** Find the change in base voltage $\Delta V_b$:

$$
\Delta V_b = 1.90\text{ V} - 1.75\text{ V} = 0.15\text{ V}
$$

**Step 2:** Find the change in base current $\Delta I_b$ and convert it to amperes:

$$
\Delta I_b = 350\ \mu\text{A} - 200\ \mu\text{A} = 150\ \mu\text{A} = 150 \times 10^{-6}\text{ A}
$$

**Step 3:** Compute $R_i$:

$$
R_i = \frac{\Delta V_b}{\Delta I_b} = \frac{0.15}{150 \times 10^{-6}} = \frac{0.15}{1.5 \times 10^{-4}} = 1000\ \Omega = 1\text{ k}\Omega
$$

### Example 2: Calculating Current Gain from the Transfer Graph

**Idea / Strategy:** On the $I_c$ vs $I_b$ graph, $\beta = \frac{\Delta I_c}{\Delta I_b}$. Convert both currents to the same unit ($\text{A}$ or $\mu\text{A}$) so the units cancel cleanly.

From a common-emitter experiment, a student records $I_c = 5\text{ mA}$ at $I_b = 100\ \mu\text{A}$ and $I_c = 20\text{ mA}$ at $I_b = 400\ \mu\text{A}$ (matching the linear $I_c$ vs $I_b$ curve). Find the current gain $\beta$.

**Step 1:** Calculate $\Delta I_c$ in amperes:

$$
\Delta I_c = 20\text{ mA} - 5\text{ mA} = 15\text{ mA} = 15 \times 10^{-3}\text{ A}
$$

**Step 2:** Calculate $\Delta I_b$ in amperes:

$$
\Delta I_b = 400\ \mu\text{A} - 100\ \mu\text{A} = 300\ \mu\text{A} = 300 \times 10^{-6}\text{ A}
$$

**Step 3:** Divide to find $\beta$:

$$
\beta = \frac{\Delta I_c}{\Delta I_b} = \frac{15 \times 10^{-3}}{300 \times 10^{-6}} = \frac{15000}{300} = 50
$$

### Example 3: Determining Output Resistance and Voltage Gain

**Idea / Strategy:** First find $R_0 = \frac{\Delta V_c}{\Delta I_c}$ from the output characteristics (converting $\text{mA}$ to $\text{A}$), then compute resistance gain $\frac{R_0}{R_i}$, and finally multiply by $\beta$ to get $A_v$.

On an output characteristic curve at constant $I_b = 300\ \mu\text{A}$, the collector voltage changes from $10\text{ V}$ to $30\text{ V}$ and the collector current increases from $14.8\text{ mA}$ to $15.2\text{ mA}$. Using $R_i = 1000\ \Omega$ and $\beta = 50$ from the previous examples, find $R_0$, the resistance gain, and the voltage gain $A_v$.

**Step 1:** Find $\Delta V_c$ and $\Delta I_c$:

$$
\Delta V_c = 30\text{ V} - 10\text{ V} = 20\text{ V}
$$

$$
\Delta I_c = 15.2\text{ mA} - 14.8\text{ mA} = 0.4\text{ mA} = 0.4 \times 10^{-3}\text{ A}
$$

**Step 2:** Calculate the output resistance $R_0$:

$$
R_0 = \frac{\Delta V_c}{\Delta I_c} = \frac{20}{0.4 \times 10^{-3}} = 50000\ \Omega = 50\text{ k}\Omega
$$

**Step 3:** Calculate the resistance gain:

$$
\text{Resistance gain} = \frac{R_0}{R_i} = \frac{50000\ \Omega}{1000\ \Omega} = 50
$$

**Step 4:** Calculate the voltage gain $A_v$:

$$
A_v = \beta \times \frac{R_0}{R_i} = 50 \times 50 = 2500
$$

---

## Precautions and Sources of Error

To keep the transistor safe and ensure reliable characteristic curves, follow these precautions and watch for common sources of error:

- **Precautions:**
  1. Always use voltmeters, microammeters, and milliammeters of suitable range ($0\text{–}3\text{ V}$ and $0\text{–}500\ \mu\text{A}$ for the input; $0\text{–}30\text{ V}$ and $0\text{–}50\text{ mA}$ for the output).
  2. Keep the one-way keys ($K_1$ and $K_2$) open whenever the circuit is not in use to prevent unnecessary heating and battery drain.
- **Possible Sources of Error:**
  1. The voltmeters and ammeters may have a **zero error** (a non-zero reading when no voltage or current is applied).
  2. The circuit connections may be **loose**, introducing unwanted contact resistance or fluctuating readings.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Input resistance | $R_i = \frac{\Delta V_b}{\Delta I_b}$ | Reciprocal of the slope of $I_b$ vs $V_b$ ($\Omega$) |
| Output resistance | $R_0 = \frac{\Delta V_c}{\Delta I_c}$ | Reciprocal of the slope of $I_c$ vs $V_c$ ($\Omega$) |
| Resistance gain | $\frac{R_0}{R_i}$ (or $\frac{R_L}{R_i}$) | Ratio of output resistance to input resistance (dimensionless) |
| Current gain | $\beta = \frac{\Delta I_c}{\Delta I_b}$ | Slope of $I_c$ vs $I_b$ graph (dimensionless) |
| Voltage gain | $A_v = \beta \times \frac{R_0}{R_i}$ | Product of current gain and resistance gain (dimensionless) |

---

## Common Mistakes and JEE Traps

1. **Forgetting unit conversion between $\text{mA}$ and $\mu\text{A}$:**
   - **Wrong:** Computing $\beta = \frac{15\text{ mA}}{300\ \mu\text{A}} = 0.05$.
   - **Right:** Convert both to amperes first: $\beta = \frac{15 \times 10^{-3}\text{ A}}{300 \times 10^{-6}\text{ A}} = 50$.
2. **Confusing the graph slope with the resistance itself:**
   - **Wrong:** Taking the slope of the $I_b$ vs $V_b$ graph directly as $R_i$, or the slope of $I_c$ vs $V_c$ directly as $R_0$.
   - **Right:** Because current is on the $y$-axis and voltage is on the $x$-axis, the slope is $\frac{\Delta I}{\Delta V} = \frac{1}{R}$. You must take the **reciprocal** of the slope to get $R_i$ or $R_0$.
3. **Swapping the input and output meter ranges:**
   - **Wrong:** Using a $0\text{–}30\text{ V}$ voltmeter on the base or a $0\text{–}50\text{ mA}$ milliammeter to measure $I_b$.
   - **Right:** The base current is in microamperes ($0\text{–}500\ \mu\text{A}$) and base voltage is small ($0\text{–}3\text{ V}$), whereas the collector uses $0\text{–}50\text{ mA}$ and $0\text{–}30\text{ V}$.

---

## Quick Check (Try It Yourself)

1. In a common-emitter n-p-n transistor experiment, which junction is forward biased and which junction is reverse biased?

<details>
<summary>Show Answer & Explanation</summary>

The **emitter-base junction** (input section) is **forward biased**, giving a low input resistance $R_i$, while the **collector-base junction** (output section) is **reverse biased**, giving a high output resistance $R_0$.

</details>

2. If the slope of the $I_c$ vs $V_c$ output characteristic curve in the active region is $2 \times 10^{-5}\ \Omega^{-1}$, what is the output resistance $R_0$?

<details>
<summary>Show Answer & Explanation</summary>

The slope of the $I_c$ vs $V_c$ graph is $\frac{\Delta I_c}{\Delta V_c} = \frac{1}{R_0}$. Taking the reciprocal:

$$
R_0 = \frac{1}{2 \times 10^{-5}\ \Omega^{-1}} = 50000\ \Omega = 50\text{ k}\Omega
$$

</details>

3. A common-emitter transistor has an input resistance $R_i = 800\ \Omega$, an output resistance $R_0 = 40\text{ k}\Omega$, and a current gain $\beta = 60$. Calculate its voltage gain $A_v$.

<details>
<summary>Show Answer & Explanation</summary>

First find the resistance gain:

$$
\frac{R_0}{R_i} = \frac{40000\ \Omega}{800\ \Omega} = 50
$$

Then multiply by the current gain $\beta$:

$$
A_v = \beta \times \frac{R_0}{R_i} = 60 \times 50 = 3000
$$

</details>

