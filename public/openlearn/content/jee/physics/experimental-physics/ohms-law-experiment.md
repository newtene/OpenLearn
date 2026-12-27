## Introduction

Every electrical device you use from a smartphone charger to a laboratory heater relies on controlling how much electric current flows when a voltage is applied. In the Ohm's law experiment, you measure the potential difference across a conductor and the current passing through it to determine the conductor's resistance.

Think of electricity flowing through a wire like water flowing through a pipe. The voltage (potential difference) acts like the water pressure pushing the water forward, the electric current is the rate at which water flows through the pipe, and the resistance is like a narrow section of the pipe that opposes the flow. A narrower or longer pipe offers more opposition, so for the same pressure, less water flows.

Before starting this experiment, you should be comfortable with basic electrical quantities potential difference $V$ (in volts, $\text{V}$), electric current $I$ (in amperes, $\text{A}$) and with reading an analog meter scale and plotting a straight-line graph.

## Ohm's Law and Electrical Resistance

When physical conditions such as temperature and pressure remain constant, the ratio of the potential difference $V$ across any conductor to the electric current $I$ flowing through it stays constant.

![Schematic circuit showing a voltage source V driving current I through a resistor R](assets/ohms-law-circuit.webp)
*Figure: Basic Ohm's law circuit: a voltage source V drives an electric current I through a resistor R.*

$$
V = IR
$$

Here, $R$ is a constant for the given conductor called its **resistance** the obstruction offered to the flow of charge through the conductor. Its SI unit is the ohm ($\Omega$).

Closely related to resistance is **conductance**, which measures how easily charge flows through a conductor. Conductance is the inverse of resistance ($\frac{1}{R}$), and its SI unit is $\text{ohm}^{-1}$, also called mho or siemen.

At a given temperature, the resistance of a uniform wire depends on its material and geometry. It is directly proportional to the wire's length $l$ and inversely proportional to its cross-sectional area $A$:

$$
R = \frac{\rho l}{A}
$$

The constant $\rho$ depends only on the material of the conductor and is called its **specific resistance** or **resistivity** (SI unit: ohm-metre, $\Omega\text{-m}$). For a conductor of unit length and unit cross-sectional area, $\rho = R$. Its inverse is **electrical conductivity**, $\sigma = \frac{1}{\rho}$ (SI unit: $\text{ohm}^{-1}\text{m}^{-1}$).

Why must temperature stay constant during the Ohm's law experiment? Because the resistivity and resistance of metals increase as temperature rises:

$$
\rho_{\theta} = \rho_0 (1 + \alpha \theta)
$$

$$
R_{\theta} = R_0 (1 + \alpha \theta)
$$

Here, $\alpha$ is the temperature coefficient of resistance, given by:

$$
\alpha = \frac{R_{\theta} - R_0}{R_0 \theta}
$$

where $\theta$ is the temperature in $^{\circ}\text{C}$. If the wire heats up while you take readings, $R$ will drift upward and $V$ will no longer be strictly proportional to $I$.

## Experimental Objective and Apparatus

**Objective:** To determine the resistance of a given wire by plotting a graph of potential difference versus current.

To build and run the circuit safely and accurately, you need the following apparatus:

| Component | Role in the Experiment |
| :--- | :--- |
| Resistance wire coil | The unknown resistor $R$ whose resistance is to be measured |
| Battery eliminator, accumulator, or two dry cells ($E_1$, $E_2$) | Provides a steady dc potential difference to drive current through the circuit |
| dc voltmeter | Measures the potential difference $V$ across the resistance wire |
| dc ammeter | Measures the electric current $I$ flowing through the resistance wire |
| Rheostat ($Rh$) | Variable resistor used to adjust and limit the current in the circuit |
| Plug key ($K$) | Acts as a switch to close the circuit only while taking readings |
| Thick connecting wires | Low-resistance copper leads that connect the components |
| Sand paper | Cleans the ends of connecting wires and terminals to ensure clean electrical contact |

## Circuit Diagram and Setup

In the experimental circuit, the power source (battery eliminator or dry cells $E_1$ and $E_2$ in series), plug key $K$, rheostat $Rh$, dc ammeter, and resistance wire $R$ are connected in a single series loop so that the same current $I$ flows through the ammeter and the resistance wire.

The dc voltmeter is connected in **parallel** across the resistance wire $R$ so that it measures only the potential difference across the wire. Always match polarities carefully: the positive ($+$) terminal of the ammeter and the positive ($+$) terminal of the voltmeter must face the positive terminal of the battery.

Before tightening any terminal, rub the bare ends of the connecting wires with sand paper to remove oxide layers or dirt, ensuring neat, clean, and tight connections.

## Step-by-Step Procedure

```mermaid
flowchart TD
    A["Draw circuit diagram and clean wire ends with sand paper"] --> B["Connect circuit tightly; check polarities"]
    B --> C["Note range, least count, and zero error of voltmeter and ammeter"]
    C --> D["Insert key K; slide rheostat contact to extreme right for minimum current"]
    D --> E["Record V and I; shift rheostat to increase I (10 observations)"]
    E --> F["Remove key K between readings; measure wire length l with meter scale"]
    F --> G["Plot V vs I best-fit straight line and find slope R"]
```

### Setting Up and Checking Instruments

Draw the circuit diagram and connect the components neatly. Before closing the circuit, inspect both the dc voltmeter and the dc ammeter and note three things for each:

1. **Range:** The maximum value the meter can measure.
2. **Least count:** The smallest division on the meter scale (the minimum change the instrument can resolve).
3. **Zero error:** Whether the pointer rests exactly on zero when no current is flowing. Any zero error must be subtracted from the observed reading to obtain the corrected value.

### Taking Observations

Insert the plug into the key $K$ and slide the moving contact of the rheostat $Rh$ to the **extreme right** so that maximum rheostat resistance is included in the circuit. This ensures the current passing through the resistance wire is at its minimum, protecting both the meters and the wire from sudden large currents.

Adjust the rheostat slightly and record the readings of the ammeter ($I$) and the voltmeter ($V$). Then shift the rheostat contact step by step to decrease the circuit resistance and increase the current, noting the corresponding voltmeter and ammeter readings each time. Repeat this process to collect **ten observations**.

Remove the plug from key $K$ whenever you are not actively taking a reading. Finally, cut the resistance wire at the ends just coming out of the voltmeter terminals and measure its length $l$ using a meter scale.

## Plotting the Graph and Calculating Resistance

Once you have recorded your ten pairs of $(I, V)$ observations, plot the potential difference $V$ (in volts) along the vertical axis and the current $I$ (in amperes) along the horizontal axis.

![Linear graph showing the proportional relationship between voltage and current in Ohm's law](assets/ohms-law-vi-graph.webp)
*Figure: Linear relationship between potential difference V and current I for an ohmic conductor.*

Draw a **best-fit straight line** passing close to all the plotted points (rather than connecting points zig-zag). Because $V = IR$, a straight line through the origin confirms Ohm's law, and the slope of the $V$-$I$ curve directly equals the resistance $R$ of the wire:

$$
\text{Slope of } V\text{-}I \text{ curve} = \frac{\Delta V}{\Delta I} = \tan\theta = R
$$

where $\theta$ is the angle that the best-fit straight line makes with the current ($I$) axis.

## Error Analysis

Every instrument has a finite least count, which limits how precisely you can read $V$ and $i$. When computing the resistance from a single pair of readings using $R = \frac{V}{i}$, the maximum fractional error in $R$ is the sum of the fractional errors in voltage and current:

$$
\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i}
$$

Here, $\delta V$ and $\delta i$ are of the order of the least counts of the voltmeter and ammeter used. Multiplying $\frac{\delta R}{R}$ by $100\%$ gives the percentage error in the calculated resistance. Notice that smaller readings of $V$ and $i$ produce larger fractional errors $\frac{\delta V}{V}$ and $\frac{\delta i}{i}$ for the same least counts.

## Precautions and Sources of Error

Following proper laboratory habits minimizes both random and systematic errors during the experiment:

| Precautions (What to Do) | Sources of Error (What Can Go Wrong) |
| :--- | :--- |
| Keep all connections neat, clean, and tight. | Connections may be loose, adding extra contact resistance. |
| Use thick copper wires for all connecting leads. | Thick connecting wires may not be available, so thin wires add unwanted resistance. |
| Choose a voltmeter and ammeter of proper range. | The rheostat may have very high resistance, making current adjustments too coarse or readings too small. |
| Insert the plug key only while taking observations to prevent unnecessary heating of the wires. | The unknown resistance may be too low (compared to the battery's internal resistance). |
| Ensure the unknown resistance is not too low compared to the internal resistance of the battery. |   |

## Worked Examples

### Example 1: Finding Resistance from Graph Slope

**Idea / Strategy:** On a $V$-$I$ graph with $V$ on the vertical axis and $I$ on the horizontal axis, the resistance $R$ is the slope $\frac{\Delta V}{\Delta I}$ of the best-fit line. Choose two well-separated points on the line to compute $\Delta V$ and $\Delta I$.

Suppose two points on the best-fit straight line of a $V$-$I$ graph are $(I_1, V_1) = (0.20\text{ A}, 1.0\text{ V})$ and $(I_2, V_2) = (0.80\text{ A}, 4.0\text{ V})$. Find the resistance $R$ of the wire.

1. Compute the change in potential difference:

$$
\Delta V = V_2 - V_1 = 4.0\text{ V} - 1.0\text{ V} = 3.0\text{ V}
$$

2. Compute the change in current:

$$
\Delta I = I_2 - I_1 = 0.80\text{ A} - 0.20\text{ A} = 0.60\text{ A}
$$

3. Calculate the slope of the $V$-$I$ line:

$$
R = \frac{\Delta V}{\Delta I} = \frac{3.0\text{ V}}{0.60\text{ A}} = 5.0\ \Omega
$$

### Example 2: Correcting for Zero Error Before Computing Resistance

**Idea / Strategy:** Zero error is always subtracted from the observed reading to get the corrected value. Correct both $V$ and $I$ first, then take the ratio $\frac{V}{I}$.

In an Ohm's law setup, the voltmeter has a positive zero error of $+0.05\text{ V}$, and the ammeter has no zero error. In one observation, the voltmeter reads $2.45\text{ V}$ and the ammeter reads $0.40\text{ A}$. Find the resistance $R$ for this observation.

1. Subtract the zero error from the voltmeter reading:

$$
V_{\text{corrected}} = 2.45\text{ V} - 0.05\text{ V} = 2.40\text{ V}
$$

2. The ammeter has no zero error, so $I = 0.40\text{ A}$.
3. Compute the resistance:

$$
R = \frac{V_{\text{corrected}}}{I} = \frac{2.40\text{ V}}{0.40\text{ A}} = 6.0\ \Omega
$$

### Example 3: Maximum Fractional and Percentage Error in Resistance

**Idea / Strategy:** Use the error formula $\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i}$, where $\delta V$ and $\delta i$ are the least counts of the voltmeter and ammeter.

A voltmeter of least count $0.05\text{ V}$ reads $2.50\text{ V}$ across a resistance wire, while an ammeter of least count $0.02\text{ A}$ reads $0.50\text{ A}$. Find the resistance $R$ and the maximum percentage error in $R$.

1. Calculate the resistance:

$$
R = \frac{V}{i} = \frac{2.50\text{ V}}{0.50\text{ A}} = 5.0\ \Omega
$$

2. Compute the fractional error in $V$ and $i$:

$$
\frac{\delta V}{V} = \frac{0.05}{2.50} = 0.02
$$

$$
\frac{\delta i}{i} = \frac{0.02}{0.50} = 0.04
$$

3. Add the fractional errors to find $\frac{\delta R}{R}$:

$$
\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i} = 0.02 + 0.04 = 0.06
$$

4. Convert to percentage error:

$$
\text{Percentage error} = 0.06 \times 100\% = 6\%
$$

Thus, the resistance is $5.0\ \Omega$ with a maximum error of $6\%$ (or $\delta R = 0.06 \times 5.0\ \Omega = 0.3\ \Omega$).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Ohm's Law | $V = IR$ | Potential difference $V$ ($\text{V}$), current $I$ ($\text{A}$), resistance $R$ ($\Omega$) at constant temperature and pressure |
| Resistance of a Wire | $R = \frac{\rho l}{A}$ | Resistivity $\rho$ ($\Omega\text{-m}$), wire length $l$ ($\text{m}$), cross-sectional area $A$ ($\text{m}^2$) |
| Conductance | $G = \frac{1}{R}$ | Inverse of resistance; SI unit is $\text{ohm}^{-1}$, mho, or siemen |
| Electrical Conductivity | $\sigma = \frac{1}{\rho}$ | Inverse of resistivity; SI unit is $\text{ohm}^{-1}\text{m}^{-1}$ |
| Temperature Dependence | $R_{\theta} = R_0(1 + \alpha\theta)$ | Resistance $R_{\theta}$ at temperature $\theta$ ($^{\circ}\text{C}$); $\alpha$ is temperature coefficient of resistance |
| Graph Slope | $R = \frac{\Delta V}{\Delta I} = \tan\theta$ | Slope of best-fit $V$ vs $I$ straight line |
| Fractional Error in $R$ | $\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i}$ | $\delta V$ and $\delta i$ are of the order of instrument least counts |

## Common Mistakes and JEE Traps

- **Wrong:** Leaving the plug key $K$ inserted continuously while recording and calculating. **Right:** Insert the key only while taking observations; continuous current causes unnecessary heating of the wire, which increases its resistance ($R_{\theta} = R_0(1 + \alpha\theta)$) and bends the $V$-$I$ graph away from a straight line.
- **Wrong:** Sliding the rheostat to the extreme left (minimum resistance) before closing the key. **Right:** Always slide the rheostat contact to the extreme right before closing the key so that the initial current is minimum and safe for the meters.
- **Wrong:** Subtracting fractional errors ($\frac{\delta V}{V} - \frac{\delta i}{i}$) when finding the error in $R = \frac{V}{i}$. **Right:** Maximum fractional errors always add: $\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i}$.
- **Wrong:** Using thin connecting wires or loose connections. **Right:** Always clean wire ends with sand paper, tighten connections, and use thick copper wires so the leads contribute negligible resistance.

## Quick Check (Try It Yourself)

1. Before closing the plug key $K$ in the Ohm's law experiment, where should the sliding contact of the rheostat be placed, and why?

<details>
<summary>Show Answer & Explanation</summary>

The rheostat contact should be slid to the **extreme right** so that the current passing through the resistance wire is **minimum**. This prevents a sudden large current from damaging the meters or overheating the wire when the key is first inserted.

</details>

2. On a $V$-$I$ graph ($V$ on the vertical axis, $I$ on the horizontal axis), the best-fit straight line makes an angle of $60^{\circ}$ with the $I$-axis. Assuming equal scales on both axes, what is the resistance of the wire?

<details>
<summary>Show Answer & Explanation</summary>

The resistance equals the slope of the $V$-$I$ curve:

$$
R = \frac{\Delta V}{\Delta I} = \tan\theta = \tan 60^{\circ} = \sqrt{3}\ \Omega \approx 1.73\ \Omega
$$

</details>

3. A student measures $V = 4.00\text{ V}$ with a voltmeter of least count $0.10\text{ V}$ and $i = 0.80\text{ A}$ with an ammeter of least count $0.04\text{ A}$. Calculate the resistance $R$ and the maximum percentage error in $R$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the resistance:

$$
R = \frac{V}{i} = \frac{4.00\text{ V}}{0.80\text{ A}} = 5.0\ \Omega
$$

Next, compute the maximum fractional error:

$$
\frac{\delta R}{R} = \frac{\delta V}{V} + \frac{\delta i}{i} = \frac{0.10}{4.00} + \frac{0.04}{0.80} = 0.025 + 0.050 = 0.075
$$

Multiplying by $100\%$ gives a maximum percentage error of **$7.5\%$**.

</details>

