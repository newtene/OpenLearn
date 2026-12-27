## Introduction

Every modern electronic device from smartphone chargers to solar inverters relies on components that control the direction of electric current. A **p-n junction diode** is the simplest semiconductor device that performs this role, acting like a one-way valve for electric charge. When connected in **forward bias**, it allows current to flow easily once a small threshold voltage is crossed; when connected in **reverse bias**, it blocks almost all current.

Think of a forward-biased diode like a spring-loaded one-way gate. A gentle push below a minimum threshold force cannot open the gate, so no one passes through. Once your push exceeds the spring's barrier, the gate swings open and people stream through rapidly. In a p-n junction diode, the internal **potential barrier** plays the role of that spring.

Before starting this experiment, you should be comfortable with:
- Basic electric circuits, Ohm's law ($V = IR$), and series versus parallel connections.
- Reading a voltmeter and a milliammeter.
- What $p$-type (hole-rich) and $n$-type (electron-rich) semiconductors are.

---

## Aim and Apparatus

### Aim

To study the static and dynamic characteristic curves of a p-n junction diode in forward bias and to determine its **static resistance** and **dynamic resistance**.

### Apparatus Required

Each component in the setup plays a specific role in safely varying the voltage across the diode and measuring the resulting current:

| Component | Specification / Range | Role in the Experiment |
| :--- | :--- | :--- |
| P-N junction diode | Semiconductor diode | Device under test |
| Battery | $3\text{ V}$ DC | Provides the forward-biasing EMF |
| Rheostat ($R_h$) | High resistance | Acts as a potential divider to vary voltage smoothly |
| Voltmeter ($V$) | $0\text{--}3\text{ V}$ | Measures forward bias voltage $V_F$ across the diode |
| Milliammeter ($\text{mA}$) | Milliampere range | Measures forward current $I_F$ through the diode |
| One-way key ($K$) | Single plug key | Completes or breaks the circuit |
| Connecting wires | Copper wires | Connects the circuit components |

---

## Theory and Resistance Formulas

### What Happens Inside a Forward-Biased P-N Junction?

When a $p$-type semiconductor and an $n$-type semiconductor are joined, holes diffuse from the $p$-side to the $n$-side and electrons diffuse from the $n$-side to the $p$-side. This leaves behind a narrow **depletion layer** (width $\approx 10^{-6}\text{ m}$) of immobile charged ions that creates an internal **potential barrier** opposing further diffusion.

![Diagram of a forward-biased p-n junction showing the narrowed depletion zone, space charges, and resultant electric field](content/jee/physics/semiconductors/assets/pn-junction-forward-bias.webp)
*Figure: Under forward bias, the external electric field opposes the internal barrier field, narrowing the depletion zone and allowing majority carriers to cross the junction.*

When we connect the **$p$-side to the positive terminal** and the **$n$-side to the negative terminal** of an external battery, the diode is **forward biased**. The applied voltage opposes the internal potential barrier, so:
1. The effective potential barrier decreases.
2. The width of the depletion layer decreases.
3. Majority charge carriers (holes from $p$ to $n$ and electrons from $n$ to $p$) cross the junction easily, producing a forward current $I_F$ in the milliampere ($\text{mA}$) range.

Because the barrier must first be overcome and the carrier flow grows rapidly once it is, the forward current $I_F$ does **not** increase proportionally with the forward bias voltage $V_F$. A p-n junction diode is therefore a **non-ohmic** device with a nonlinear $I\text{--}V$ curve.

### Static Resistance ($R$)

Even though the diode is non-ohmic, at any specific operating point on the $I_F\text{--}V_F$ curve we can ask: *what is the overall ratio of voltage to current at this exact point?* This is the **static resistance** (also called DC resistance), denoted $R$.

$$
R = \frac{V_F}{I_F}
$$

On the graph of forward current $I_F$ ($y$-axis) versus forward bias voltage $V_F$ ($x$-axis), for an operating point $A$ on the curve with projection $A'$ on the voltage axis from the origin $O$, the lab manual expresses static resistance from the graph as:

$$
R = \frac{OA'}{OA}
$$

where $R$ is measured in ohms ($\Omega$) when $V_F$ is in volts ($\text{V}$) and $I_F$ is in amperes ($\text{A}$).

### Dynamic Resistance ($r$)

In real circuits, signals and voltages often fluctuate around an operating point. To understand how strongly the diode opposes small *changes* in voltage, we use the **dynamic resistance** (also called AC resistance), denoted $r$. It is defined as the ratio of a small change in forward bias voltage ($\Delta V_F$) to the corresponding small change in forward current ($\Delta I_F$):

$$
r = \frac{\Delta V_F}{\Delta I_F}
$$

On the $I_F$ vs $V_F$ graph, choose two nearby points $A$ and $B$ on the rising portion of the curve and construct a right-angled triangle $ABC$ with $C$ at the same current as $A$ and the same voltage as $B$. Then the horizontal segment $AC$ equals $\Delta V_F$ and the vertical segment $BC$ equals $\Delta I_F$, giving:

$$
r = \frac{AC}{BC}
$$

Notice that because the curve gets steeper at higher voltages, $\Delta I_F$ becomes larger for the same $\Delta V_F$, meaning the dynamic resistance $r$ **decreases** as forward bias increases past the knee.

---

## Circuit Setup and Experimental Procedure

### Circuit Connections

In the experimental circuit, the $3\text{ V}$ battery is connected in series with the one-way key $K$ across the two fixed ends of the high-resistance rheostat $R_h$. The moving contact (wiper) of the rheostat feeds the positive side of the diode $D$, while the negative side of the diode connects through the milliammeter ($\text{mA}$) back to the negative end of the rheostat. The $0\text{--}3\text{ V}$ voltmeter ($V$) is connected in parallel across the diode to measure the exact forward bias voltage $V_F$.

### Step-by-Step Procedure

```mermaid
flowchart TD
    A["Connect circuit in forward bias with rheostat at minimum"] --> B["Insert key K and verify zero reading on V and mA"]
    B --> C["Increase V_F from 0.1 V to 0.3 V; observe I_F = 0 mA"]
    C --> D["Increase V_F to 0.4 V and record I_F"]
    D --> E["Step V_F by 0.2 V increments and record I_F"]
    E --> F["Observe sudden current rise at V_F = 2.4 V (forward breakdown)"]
    F --> G["Plot I_F (y-axis) vs V_F (x-axis) and compute R and r"]
```

1. Make all connections neatly and tightly as required, ensuring the $p$-side of the diode is connected to the positive side of the potential divider and the positive terminals of the voltmeter and milliammeter face the positive side of the battery.
2. Keep the moving contact of the rheostat at the minimum position and insert the plug in the one-way key $K$. Both the voltmeter and milliammeter will show a zero reading.
3. Move the rheostat contact toward the positive end to apply a forward bias voltage $V_F = 0.1\text{ V}$. Observe that the current remains zero.
4. Increase the forward bias voltage up to $0.3\text{ V}$ in steps. The current still remains zero because of the junction potential barrier of $0.3\text{ V}$.
5. Increase $V_F$ to $0.4\text{ V}$ and record the forward current $I_F$ shown by the milliammeter.
6. Continue increasing $V_F$ in steps of $0.2\text{ V}$ ($0.6\text{ V}, 0.8\text{ V}, 1.0\text{ V}, \dots$) and note the corresponding forward current $I_F$ at each step.
7. At $V_F = 2.4\text{ V}$, observe that the current increases suddenly. This represents the **forward breakdown stage**.
8. Plot a graph with forward current $I_F$ (in $\text{mA}$) along the $y$-axis and forward bias voltage $V_F$ (in $\text{V}$) along the $x$-axis.

---

## Plotting the I-V Characteristic Curve

When you plot $I_F$ (in $\text{mA}$) on the $y$-axis against $V_F$ (in $\text{V}$) on the $x$-axis, the curve starts flat along the voltage axis from $0\text{ V}$ to $0.3\text{ V}$, then bends upward past the knee voltage ($0.3\text{ V}$ for Ge, $0.7\text{ V}$ for Si), and rises sharply near the forward breakdown stage at $2.4\text{ V}$.

![I-V characteristic curve of a p-n junction diode showing forward-biased, reverse-biased, and breakdown regions](assets/diode-iv-curve.webp)
*Figure: Typical I-V characteristic curve of a p-n junction diode showing the nonlinear forward-bias region where current rises sharply past the threshold voltage.*

From this curve:
- **Static resistance** at any point $A$ is $R = \frac{V_F}{I_F}$ (written from the graph as $R = \frac{OA'}{OA}$).
- **Dynamic resistance** between two points $A$ and $B$ is $r = \frac{\Delta V_F}{\Delta I_F} = \frac{AC}{BC}$, which is the reciprocal of the slope of the $I_F\text{--}V_F$ curve.

---

## Worked Examples

### Example 1: Static Resistance from a Single Operating Point

A student records a forward current of $I_F = 20\text{ mA}$ when the forward bias voltage across a p-n junction diode is $V_F = 0.8\text{ V}$. Calculate the static resistance $R$ of the diode at this operating point.

**Idea / Strategy:** Static resistance is the direct ratio of voltage to current at a single point. Always convert milliamperes ($\text{mA}$) to amperes ($\text{A}$) before dividing so the answer is in ohms ($\Omega$).

1. Convert the forward current to amperes:

$$
I_F = 20\text{ mA} = 20 \times 10^{-3}\text{ A} = 0.02\text{ A}
$$

2. Apply the static resistance formula:

$$
R = \frac{V_F}{I_F} = \frac{0.8\text{ V}}{0.02\text{ A}} = 40\text{ }\Omega
$$

The static resistance at $V_F = 0.8\text{ V}$ is $40\text{ }\Omega$.

### Example 2: Dynamic Resistance from Two Lab Readings

During the experiment, the forward bias voltage is increased in a $0.2\text{ V}$ step from $V_{F1} = 0.6\text{ V}$ to $V_{F2} = 0.8\text{ V}$. The milliammeter reading rises from $I_{F1} = 10\text{ mA}$ to $I_{F2} = 20\text{ mA}$. Find the dynamic resistance $r$ of the diode in this region.

**Idea / Strategy:** Dynamic resistance uses the *change* in voltage ($\Delta V_F$) divided by the *change* in current ($\Delta I_F$). Again, convert $\Delta I_F$ from $\text{mA}$ to $\text{A}$.

1. Compute the change in forward voltage ($\Delta V_F = AC$ on the graph):

$$
\Delta V_F = V_{F2} - V_{F1} = 0.8\text{ V} - 0.6\text{ V} = 0.2\text{ V}
$$

2. Compute the change in forward current ($\Delta I_F = BC$ on the graph) and convert to amperes:

$$
\Delta I_F = I_{F2} - I_{F1} = 20\text{ mA} - 10\text{ mA} = 10\text{ mA} = 10 \times 10^{-3}\text{ A} = 0.01\text{ A}
$$

3. Calculate the dynamic resistance:

$$
r = \frac{\Delta V_F}{\Delta I_F} = \frac{0.2\text{ V}}{0.01\text{ A}} = 20\text{ }\Omega
$$

Notice that $r = 20\text{ }\Omega$ is smaller than the static resistance $R = 40\text{ }\Omega$ at $0.8\text{ V}$, which is typical for a forward-biased diode above its knee voltage.

### Example 3: Comparing Dynamic Resistance Across Different Voltage Regions

Using the $I_F\text{--}V_F$ characteristic curve, a student measures two intervals:
- Region 1 (near the knee): $V_F$ changes from $0.4\text{ V}$ to $0.6\text{ V}$ while $I_F$ changes from $2\text{ mA}$ to $7\text{ mA}$.
- Region 2 (steep linear-like region): $V_F$ changes from $1.0\text{ V}$ to $1.2\text{ V}$ while $I_F$ changes from $35\text{ mA}$ to $55\text{ mA}$.

Calculate the dynamic resistance in both regions and explain why they differ.

**Idea / Strategy:** Calculate $r = \frac{\Delta V_F}{\Delta I_F}$ separately for each interval and compare how the slope of the $I_F\text{--}V_F$ curve affects $r$.

1. For Region 1:

$$
\Delta V_{F1} = 0.6\text{ V} - 0.4\text{ V} = 0.2\text{ V}
$$

$$
\Delta I_{F1} = 7\text{ mA} - 2\text{ mA} = 5\text{ mA} = 5 \times 10^{-3}\text{ A}
$$

$$
r_1 = \frac{0.2\text{ V}}{5 \times 10^{-3}\text{ A}} = 40\text{ }\Omega
$$

2. For Region 2:

$$
\Delta V_{F2} = 1.2\text{ V} - 1.0\text{ V} = 0.2\text{ V}
$$

$$
\Delta I_{F2} = 55\text{ mA} - 35\text{ mA} = 20\text{ mA} = 20 \times 10^{-3}\text{ A}
$$

$$
r_2 = \frac{0.2\text{ V}}{20 \times 10^{-3}\text{ A}} = 10\text{ }\Omega
$$

In Region 2, the curve is much steeper, meaning a $0.2\text{ V}$ voltage step produces four times as much extra current, so the dynamic resistance drops from $40\text{ }\Omega$ to $10\text{ }\Omega$.

---

## Precautions and Possible Sources of Error

### Precautions

- Make all connections neat, clean, and tight.
- Use a one-way key in the circuit and keep it open when the circuit is not in use (to prevent unnecessary heating).
- Avoid applying forward bias voltage beyond the breakdown stage ($2.4\text{ V}$), as excessive current can damage the diode.

### Possible Sources of Error

- The circuit connections may not be tight, introducing unwanted contact resistance.
- The p-n junction diode itself may be faulty.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Static resistance ($R$) | $R = \frac{V_F}{I_F} = \frac{OA'}{OA}$ | Ratio of forward voltage to forward current at a point; unit is ohm ($\Omega$) |
| Dynamic resistance ($r$) | $r = \frac{\Delta V_F}{\Delta I_F} = \frac{AC}{BC}$ | Ratio of small change in voltage to change in current; unit is ohm ($\Omega$) |
| Forward voltage step | $\Delta V_F = 0.2\text{ V}$ | Step size used from $0.4\text{ V}$ up to $2.4\text{ V}$ in the procedure |

---

## Common Mistakes and JEE Traps

1. **Forgetting to convert $\text{mA}$ to $\text{A}$:**
   - *Wrong:* Using $R = \frac{0.8\text{ V}}{20\text{ mA}} = 0.04\text{ }\Omega$.
   - *Right:* Convert $20\text{ mA} = 20 \times 10^{-3}\text{ A}$ first, giving $R = \frac{0.8}{0.02} = 40\text{ }\Omega$.

2. **Confusing slope of $I_F$ vs $V_F$ with resistance:**
   - *Wrong:* Taking $r = \frac{\Delta I_F}{\Delta V_F} = \frac{BC}{AC}$ because $I_F$ is on the $y$-axis.
   - *Right:* Resistance is voltage over current, which is the **reciprocal** of the slope of the $I_F\text{--}V_F$ graph: $r = \frac{\Delta V_F}{\Delta I_F} = \frac{AC}{BC}$.

3. **Assuming static and dynamic resistance are equal:**
   - *Wrong:* Using $R = \frac{V_F}{I_F}$ to find the AC/dynamic resistance of a diode.
   - *Right:* Because the $I_F\text{--}V_F$ curve is nonlinear, $R$ and $r$ are different at the same operating point.

---

## Quick Check (Try It Yourself)

1. Why does the milliammeter show zero current when the forward bias voltage is increased from $0.1\text{ V}$ to $0.3\text{ V}$?

<details>
<summary>Show Answer & Explanation</summary>

The current remains zero from $0.1\text{ V}$ to $0.3\text{ V}$ because of the internal **junction potential barrier** of $0.3\text{ V}$. Until the applied forward bias exceeds this barrier, majority carriers cannot cross the depletion layer in significant numbers.

</details>

2. In the $I_F\text{--}V_F$ graph, $V_F$ increases from $1.0\text{ V}$ to $1.2\text{ V}$ and $I_F$ increases from $15\text{ mA}$ to $25\text{ mA}$. Calculate the dynamic resistance $r$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the changes in voltage and current:

$$
\Delta V_F = 1.2\text{ V} - 1.0\text{ V} = 0.2\text{ V}
$$

$$
\Delta I_F = 25\text{ mA} - 15\text{ mA} = 10\text{ mA} = 0.01\text{ A}
$$

Now divide to find the dynamic resistance:

$$
r = \frac{\Delta V_F}{\Delta I_F} = \frac{0.2\text{ V}}{0.01\text{ A}} = 20\text{ }\Omega
$$

</details>

3. What happens at $V_F = 2.4\text{ V}$ in the forward bias experiment, and what precaution must you take around this stage?

<details>
<summary>Show Answer & Explanation</summary>

At $V_F = 2.4\text{ V}$, the forward current increases suddenly, which represents the **forward breakdown stage**. You must avoid applying forward bias voltage beyond this breakdown stage, and keep the one-way key open whenever the circuit is not in use.

</details>

