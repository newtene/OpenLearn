# Joule Heating, Electric Power, Appliances, and Maximum Power Transfer

## Introduction

Whenever you plug in an electric kettle, switch on an incandescent light bulb, or notice your phone charger warming up, you are witnessing electrical energy converting into thermal energy. Understanding how much heat is produced, how fast electrical energy is delivered, and how to transfer the maximum possible power from a source to a load is essential for designing safe household circuits, selecting protective fuses, and solving circuit problems.

Think of electric current flowing through a wire like a crowd of runners sprinting through a narrow hallway packed with stationary pillars. Every time a runner bumps into a pillar, some of their forward kinetic energy transfers to the pillar, making it vibrate. In a metal conductor, the "runners" are free electrons accelerated by the electric field, and the "pillars" are the lattice atoms and ions. Those microscopic collisions transfer energy to the conductor, raising its temperature.

Before starting this lesson, make sure you are comfortable with:
- Ohm's law ($V = iR$) and electrical resistance ($R$)
- Series and parallel combinations of resistors
- The concept of electromotive force ($\varepsilon$) and internal resistance ($r$) of a cell

---

## Cause of Heating and Joule's Law of Heating

### Why Does a Conductor Heat Up?

When a potential difference $V$ is applied across the two ends of a conductor, an electric field is set up inside it. Under the influence of this electric field, free electrons accelerate. As they move through the conductor, they collide with the atoms and ions in the lattice. During these collisions, the kinetic energy gained by the electrons is transferred to the atoms and ions, and this transferred energy appears as heat.

### Deriving Joule's Law of Heating

Consider a conductor of resistance $R$ with a voltage $V$ applied across its ends. If an infinitesimal charge $dq$ flows through it in time $dt$, the work done by the battery is:

$$
dW = dq\,V
$$

Since current is $i = \frac{dq}{dt}$, we can substitute $dq = i\,dt$:

$$
dW = i\,V\,dt
$$

By Ohm's law, $V = iR$, so the infinitesimal work done becomes:

$$
dW = i(iR)\,dt = i^2 R\,dt
$$

Because the heat energy released from the conductor equals the work done by the battery, integrating over time gives the total heat $H$ released:

$$
H = W = \int i^2 R\,dt
$$

### Special Case: Constant Current

When a steady (constant) current $i$ flows through a constant resistance $R$ for a time $t$, $i^2 R$ comes out of the integral. Using $V = iR$, we obtain three equivalent forms of Joule's Law of Heating:

$$
H = i^2 R t = \frac{V^2}{R} t = V i t
$$

Notice an important property: because $i$ is squared ($i^2$), **the heat produced in a conductor does not depend upon the direction of current**. Reversing the current reverses the sign of $i$, leaving $i^2 R t$ unchanged.

### Units of Electrical Energy and Heat

While the SI unit of heat and electrical energy is the joule ($\text{J}$), household electricity meters and thermal engineering often use larger or specialized units:

| Unit | Symbol | Conversion to Joules | Common Context |
| :--- | :--- | :--- | :--- |
| Joule | $\text{J}$ | $1\text{ J}$ | SI unit of energy and heat |
| Kilowatt-hour | $\text{kWh}$ | $1\text{ kWh} = 3.6 \times 10^6\text{ J} = 1\text{ unit}$ | Household electricity billing |
| British Thermal Unit | $\text{BTU}$ | $1\text{ BTU} = 1055\text{ J}$ | Heating and cooling systems |

---

## Electric Power Delivered to a Load

Energy liberated per second in a device is called its **power** ($P$). Taking the time derivative of the work done $dW = V\,dq$ gives:

$$
P = \frac{dW}{dt} = V \frac{dq}{dt} = Vi
$$

For a resistive load of resistance $R$, substituting $V = iR$ or $i = \frac{V}{R}$ yields the three standard power formulas:

$$
P = \frac{dW}{dt} = i^2 R = \frac{V^2}{R} = Vi
$$

When current enters the higher-potential terminal of a device, electrical power is consumed by it (the device acts as a **load**). When current enters the lower-potential terminal, the device supplies power (it acts as a **source**).

---

## Ratings, Fusing of Devices, and Heating Materials

### Device Ratings and Consumed Power

Every electrical appliance such as a bulb, heater, or geyser comes with a **rated (design) voltage** $V_0$ and a **rated power (wattage)** $P_0$. This rating tells you the power the device consumes when connected across its design voltage $V_0$.

If the applied voltage $V$ across a device exceeds $V_0$ ($V > V_0$), the device will not work safely and will **fuse** (burn out).

Because the filament resistance $R$ depends on the physical construction of the device, we can calculate $R$ directly from its rated values:

$$
P_0 = \frac{V_0^2}{R} \implies R = \frac{V_0^2}{P_0}
$$

If a different voltage $V$ (with $V \le V_0$) is applied across the same device, its resistance $R$ remains $\frac{V_0^2}{P_0}$, so the actual power $P$ consumed is:

$$
P = \frac{V^2}{R} = \frac{V^2}{V_0^2 / P_0} = \left(\frac{V}{V_0}\right)^2 P_0
$$

### Fuse Wire vs. Heater Filament

Although both a fuse wire and a heater filament rely on Joule heating, they are engineered for opposite goals. A fuse must melt quickly to break the circuit during an overload, whereas a heater filament must glow hot without melting.

| Property | Fuse Wire | Heater Filament |
| :--- | :--- | :--- |
| Material | Alloy of lead ($\text{Pb}$) and tin ($\text{Sn}$) | High-resistivity heating alloy |
| Resistance / Resistivity | High resistance per unit length | High resistivity |
| Melting Point | Low melting point (yet above normal operating temperature) | High melting point |
| Role of Length | Length of the fuse wire is immaterial | Resistance scales with length ($R = \rho \frac{L}{A}$) |

---

## Combination of Bulbs and Appliances

When multiple bulbs rated at the same voltage $V_0$ but different wattages $P_{01} > P_{02}$ are wired together, their resistances satisfy:

$$
R = \frac{V_0^2}{P_0} \implies R_1 < R_2
$$

A higher-wattage bulb has a **lower** resistance! How brightly each bulb shines depends on the power it actually consumes, which changes dramatically between series and parallel connections.

### Bulbs in Series

In a series connection, the **same current** $I$ flows through every bulb. The power consumed by each bulb is $P_1 = I^2 R_1$ and $P_2 = I^2 R_2$. Since $R_1 < R_2$:

$$
P_1 < P_2
$$

Because $\text{Brightness} \propto \text{Power consumed} \propto R \propto \frac{1}{P_{\text{rated}}}$, **the bulb of lesser rated wattage shines brighter in series**.

For two bulbs connected in series across a supply voltage $V$, the total resistance is $R_1 + R_2$, so the total power consumed is:

$$
P = \frac{V^2}{R_1 + R_2} = \frac{V^2}{\frac{V_0^2}{P_{01}} + \frac{V_0^2}{P_{02}}} = \left(\frac{V}{V_0}\right)^2 \frac{P_{01} P_{02}}{P_{01} + P_{02}}
$$

When the supply voltage equals the rated voltage ($V = V_0$), this simplifies to the reciprocal rule:

$$
\frac{1}{P} = \frac{1}{P_{01}} + \frac{1}{P_{02}}
$$

### Bulbs in Parallel

In a parallel connection, the **same voltage** $V$ is applied across every bulb. The power consumed by each bulb is $P_1 = \frac{V^2}{R_1}$ and $P_2 = \frac{V^2}{R_2}$. Since $R_1 < R_2$:

$$
P_1 > P_2
$$

Because $\text{Brightness} \propto \text{Power consumed} \propto I \propto \frac{1}{R} \propto P_{\text{rated}}$, **the bulb of greater rated wattage shines brighter in parallel**.

The total power consumed by the parallel combination across voltage $V$ is:

$$
P_{\text{total}} = \frac{V^2}{R_1} + \frac{V^2}{R_2} = \left(\frac{V}{V_0}\right)^2 (P_{01} + P_{02})
$$

When the supply voltage equals the rated voltage ($V = V_0$), the powers simply add:

$$
P_{\text{total}} = P_{01} + P_{02}
$$

---

## Maximum Power Transfer Theorem

### Power Output from a Real Cell

Consider a cell of emf $\varepsilon$ and internal resistance $r$ connected to an external load resistor $R$. The current flowing in this single-loop circuit is:

$$
I = \frac{\varepsilon}{r + R}
$$

The power delivered to the external load resistance $R$ is:

$$
P = I^2 R = \frac{\varepsilon^2 R}{(r + R)^2}
$$

### Finding the Resistance for Maximum Power

To find the load resistance $R$ that maximizes $P$ for a fixed $\varepsilon$ and $r$, we differentiate $P$ with respect to $R$:

$$
\frac{dP}{dR} = \frac{\varepsilon^2}{(r + R)^2} - \frac{2\varepsilon^2 R}{(r + R)^3} = \frac{\varepsilon^2}{(r + R)^3}(r + R - 2R) = \frac{\varepsilon^2 (r - R)}{(r + R)^3}
$$

Setting $\frac{dP}{dR} = 0$ gives the condition for maximum power transfer:

$$
r - R = 0 \implies R = r
$$

**Maximum power is delivered to the external load when the external resistance equals the internal resistance of the source ($R = r$).**

At $R = r$, the circuit current is $I = \frac{\varepsilon}{r + R} = \frac{\varepsilon}{2R}$, and the maximum power output is:

$$
P_{\max} = \frac{\varepsilon^2}{4R} = \frac{\varepsilon^2}{4r}
$$

### The $P$ vs. $R$ Curve and Dual Resistances

If we plot power output $P$ against external resistance $R$, the curve starts at $P = 0$ when $R = 0$, rises to a peak $P_{\max} = \frac{\varepsilon^2}{4r}$ at $R = r$, and then decreases asymptotically toward $0$ as $R \to \infty$.

Because the curve rises and then falls, for any power output $P < P_{\max}$, there exist **two different external resistances** $R_1$ and $R_2$ (one less than $r$ and one greater than $r$) that produce the exact same power $P$. Rearranging $P = \frac{\varepsilon^2 R}{(r + R)^2}$ into a quadratic equation in $R$:

$$
P(r^2 + 2rR + R^2) = \varepsilon^2 R
$$

$$
R^2 + \left(2r - \frac{\varepsilon^2}{P}\right)R + r^2 = 0
$$

The two roots of this quadratic are $R_1$ and $R_2$. By Vieta's formula for the product of roots:

$$
R_1 R_2 = r^2 \implies r = \sqrt{R_1 R_2}
$$

---

## Progressive Worked Examples

### Example 1: Single Bulb Operated Below Rated Voltage

A bulb is rated $100\text{ W}$, $220\text{ V}$. Find:
1. The resistance of its filament
2. The current through the filament at rated voltage
3. The power consumed if the bulb operates on a $110\text{ V}$ power supply

**Idea / Strategy:** Use the rated values $(V_0, P_0)$ to find the fixed filament resistance $R = \frac{V_0^2}{P_0}$, then compute current and power at $110\text{ V}$ using $R$.

**Step 1: Find the filament resistance.**
Given $V_0 = 220\text{ V}$ and $P_0 = 100\text{ W}$:

$$
R = \frac{V_0^2}{P_0} = \frac{220^2}{100} = 484\ \Omega
$$

**Step 2: Find the current at rated voltage.**

$$
I = \frac{V_0}{R} = \frac{220}{484} = \frac{220}{22 \times 22} = \frac{5}{11}\text{ A}
$$

**Step 3: Find the power consumed at $110\text{ V}$.**
Since the resistance depends on the material and remains constant:

$$
P = \frac{V^2}{R} = \frac{110 \times 110}{484} = 25\text{ W}
$$

*(Alternatively, using $P = \left(\frac{V}{V_0}\right)^2 P_0 = \left(\frac{110}{220}\right)^2 \times 100 = 25\text{ W}$.)*

---

### Example 2: Three Bulbs in Series ($50\text{ W}$, $100\text{ W}$, $25\text{ W}$)

Three bulbs $B_1$, $B_2$, and $B_3$ rated $(200\text{ V}, 50\text{ W})$, $(200\text{ V}, 100\text{ W})$, and $(200\text{ V}, 25\text{ W})$ respectively are connected in series across a $200\text{ V}$ supply. Find the current through each bulb and determine which bulb gives the most light.

**Idea / Strategy:** Calculate each bulb's resistance from $R = \frac{V_0^2}{P_0}$, find the total series resistance to get the common current $I = \frac{V}{R_1 + R_2 + R_3}$, and compare $I^2 R$ to identify the brightest bulb.

**Step 1: Express the resistance of each bulb.**

$$
R_1 = \frac{200^2}{50}, \qquad R_2 = \frac{200^2}{100}, \qquad R_3 = \frac{200^2}{25}
$$

**Step 2: Calculate the series current.**

$$
I = \frac{200}{R_1 + R_2 + R_3} = \frac{200}{200^2 \left(\frac{1}{50} + \frac{1}{100} + \frac{1}{25}\right)} = \frac{200}{200^2 \left(\frac{2 + 1 + 4}{100}\right)}
$$

$$
I = \frac{100}{200 \times 7} = \frac{1}{14}\text{ A}
$$

**Step 3: Identify the brightest bulb.**
Comparing resistances, $R_3 > R_1 > R_2$. Since the same current $I$ flows through all three bulbs, the power consumed by each bulb is $P = I^2 R$. The bulb with the highest resistance consumes the most power and shines brightest. Therefore, **bulb $B_3$ ($25\text{ W}$)** gives the most light.

---

### Example 3: Boiling Water with Heater Coils in Series and Parallel

Two heater coils boil the same amount of water in times $t_1$ and $t_2$ separately when connected to the same voltage supply. Find the time taken to boil the same amount of water when the coils are connected:
1. In series
2. In parallel

**Idea / Strategy:** The same heat $H$ is required to boil the water in every case, so the power delivered in each case is $P = \frac{H}{t}$. Substitute $P = \frac{H}{t}$ into the series and parallel power combination laws.

**Step 1: Series combination.**
For two appliances connected in series across the same supply voltage:

$$
\frac{1}{P} = \frac{1}{P_1} + \frac{1}{P_2}
$$

Substituting $P = \frac{H}{t_s}$, $P_1 = \frac{H}{t_1}$, and $P_2 = \frac{H}{t_2}$:

$$
\frac{t_s}{H} = \frac{t_1}{H} + \frac{t_2}{H} \implies t_s = t_1 + t_2
$$

**Step 2: Parallel combination.**
For two appliances connected in parallel across the same supply voltage:

$$
P = P_1 + P_2
$$

Substituting $P = \frac{H}{t_p}$, $P_1 = \frac{H}{t_1}$, and $P_2 = \frac{H}{t_2}$:

$$
\frac{H}{t_p} = \frac{H}{t_1} + \frac{H}{t_2} \implies \frac{1}{t_p} = \frac{t_1 + t_2}{t_1 t_2} \implies t_p = \frac{t_1 t_2}{t_1 + t_2}
$$

---

### Example 4: Cut Heater Coil Reconnected in Parallel

A heater coil is rated $100\text{ W}$, $200\text{ V}$. It is cut into two identical parts, and both parts are connected together in parallel to the same $200\text{ V}$ source. Calculate the energy liberated per second in the new combination.

**Idea / Strategy:** Find the original resistance $R$, halve it when the coil is cut into two equal pieces, find the equivalent resistance of those two halves in parallel, and compute $P = \frac{V^2}{R_{\text{eq}}}$.

**Step 1: Find the original resistance of the coil.**

$$
R = \frac{V^2}{P} = \frac{200^2}{100} = 400\ \Omega
$$

**Step 2: Find the resistance of each half and the parallel combination.**
Cutting the uniform coil into two identical parts halves its resistance:

$$
R_{\text{half}} = \frac{400}{2} = 200\ \Omega
$$

Connecting both $200\ \Omega$ halves in parallel gives:

$$
R_{\text{eq}} = \frac{200}{2} = 100\ \Omega
$$

**Step 3: Calculate the energy liberated per second (power).**

$$
P_{\text{new}} = \frac{V^2}{R_{\text{eq}}} = \frac{200 \times 200}{100} = 400\text{ W}
$$

---

### Example 5: Arranging 24 Cells for Maximum Power Output

How should $24$ identical cells, each of emf $e$ and internal resistance $r = 1\ \Omega$, be connected (in series and parallel rows) to deliver maximum power output across an external load of $R = 10\ \Omega$?

**Idea / Strategy:** Arrange the cells into $m$ parallel rows with $n$ cells in series per row ($mn = 24$). Apply the maximum power condition $R_{\text{int, eq}} = \frac{nr}{m} = R$, and check the closest integer factors of $24$.

**Step 1: Set up the cell-array equations.**
Let there be $m$ parallel rows, each containing $n$ cells in series:

$$
mn = 24
$$

The equivalent emf is $ne$ and the equivalent internal resistance is $\frac{nr}{m}$, so the current through load $R$ is:

$$
I = \frac{ne}{R + \frac{nr}{m}}
$$

**Step 2: Apply the maximum power condition.**
For maximum power output, the equivalent internal resistance should equal the load resistance $R$:

$$
\frac{nr}{m} = R \implies \frac{n(1)}{m} = 10 \implies n = 10m
$$

Substituting $n = 10m$ into $mn = 24$:

$$
10m^2 = 24 \implies m = \sqrt{2.4} \approx 1.55
$$

**Step 3: Compare the nearest integer configurations.**
Since $m$ and $n$ must be integers dividing $24$, we test $m = 1$ ($n = 24$) and $m = 2$ ($n = 12$):

- For $m = 1, n = 24$:

$$
I_1 = \frac{24e}{10 + 24} = \frac{24e}{34} \implies P_1 = \left(\frac{24e}{34}\right)^2 \times 10 \approx 4.98\,e^2
$$

- For $m = 2, n = 12$:

$$
I_2 = \frac{12e}{10 + \frac{12}{2}} = \frac{12e}{16} \implies P_2 = \left(\frac{12e}{16}\right)^2 \times 10 = 5.625\,e^2
$$

Since $P_2 > P_1$, maximum power output is achieved with **$m = 2$ parallel rows, each containing $n = 12$ cells in series**.

---

![Electron flow resistive medium](assets/electron-flow-resistive-medium.webp)
*Figure: Electron flow resistive medium.*

![Series bulbs circuit](assets/series-bulbs-circuit.webp)
*Figure: Series bulbs circuit.*

![Parallel bulbs circuit](assets/parallel-bulbs-circuit.webp)
*Figure: Parallel bulbs circuit.*

![Maximum power transfer circuit](assets/maximum-power-transfer-circuit.webp)
*Figure: Maximum power transfer circuit.*

![Maximum power transfer graph](assets/maximum-power-transfer-graph.webp)
*Figure: Maximum power transfer graph.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Joule Heat (general) | $H = \int i^2 R\,dt$ | Heat released in $\text{J}$ |
| Joule Heat (constant $i$) | $H = i^2 R t = \frac{V^2}{R}t = Vit$ | Heat in $\text{J}$; $1\text{ kWh} = 3.6 \times 10^6\text{ J}$, $1\text{ BTU} = 1055\text{ J}$ |
| Power Delivered to Load | $P = i^2 R = \frac{V^2}{R} = Vi$ | Rate of energy transfer in $\text{W}$ ($\text{J/s}$) |
| Device Resistance | $R = \frac{V_0^2}{P_0}$ | Fixed resistance from rated $(V_0, P_0)$ in $\Omega$ |
| Power at Applied Voltage $V$ | $P = \left(\frac{V}{V_0}\right)^2 P_0$ | Actual power consumed for $V \le V_0$ in $\text{W}$ |
| Series Power (at $V = V_0$) | $\frac{1}{P} = \frac{1}{P_{01}} + \frac{1}{P_{02}}$ | Total power for series appliances in $\text{W}$ |
| Parallel Power (at $V = V_0$) | $P_{\text{total}} = P_{01} + P_{02}$ | Total power for parallel appliances in $\text{W}$ |
| Maximum Power Transfer | $R = r$, $P_{\max} = \frac{\varepsilon^2}{4r}$ | Condition and peak load power in $\text{W}$ |
| Equal-Power Load Roots | $r^2 = R_1 R_2$ | Internal resistance from two equal-power loads |

---

## Common Mistakes and JEE Traps

1. **Assuming a $100\text{ W}$ bulb always shines brighter than a $25\text{ W}$ bulb:**
   - **Wrong:** Thinking $100\text{ W}$ is always brighter because its wattage rating is higher.
   - **Right:** Higher rated wattage means *lower* resistance ($R = \frac{V_0^2}{P_0}$). In **parallel** (same $V$), $P = \frac{V^2}{R}$ so the $100\text{ W}$ bulb shines brighter. In **series** (same $I$), $P = I^2 R$ so the $25\text{ W}$ bulb has higher resistance and shines brighter.

2. **Treating rated power $P_0$ as constant when voltage changes:**
   - **Wrong:** Assuming a $100\text{ W}, 220\text{ V}$ bulb still consumes $100\text{ W}$ when connected to $110\text{ V}$.
   - **Right:** The *resistance* $R = \frac{V_0^2}{P_0}$ is constant, not the power. Halving the voltage quarters the power: $P = \left(\frac{110}{220}\right)^2 \times 100 = 25\text{ W}$.

3. **Confusing fuse wire length with safe current:**
   - **Wrong:** Thinking a longer fuse wire can carry a higher or lower safe current.
   - **Right:** The length of a fuse wire is immaterial; it depends on high resistance per unit length, low melting point, and safe current rating.

4. **Using non-integer values for cell arrays in Maximum Power Transfer:**
   - **Wrong:** Stopping at $m = \sqrt{2.4}$ when $mn = 24$.
   - **Right:** Always test the nearest integer factor pairs $(m, n)$ that satisfy $mn = 24$ and compare their actual power outputs $P = I^2 R$.

---

## Quick Check (Try It Yourself)

1. A resistive wire carries a constant current $I$ for time $t$, producing heat $H$. If the direction of the current is reversed while keeping its magnitude $I$ and duration $t$ the same, how much heat is produced?

<details>
<summary>Show Answer & Explanation</summary>

The heat produced is still **$H$**.

By Joule's Law for constant current, $H = I^2 R t$. Because $I$ is squared, the heat produced in a conductor does not depend on the direction of the current.

</details>

2. Two bulbs rated $(220\text{ V}, 40\text{ W})$ and $(220\text{ V}, 60\text{ W})$ are connected in series across a $220\text{ V}$ supply. Which bulb glows brighter, and what is the total power consumed?

<details>
<summary>Show Answer & Explanation</summary>

The **$40\text{ W}$ bulb** glows brighter, and the total power consumed is **$24\text{ W}$**.

In series, brightness is proportional to $R \propto \frac{1}{P_{\text{rated}}}$, so the lesser-wattage bulb ($40\text{ W}$) has higher resistance and shines brighter. Since $V = V_0 = 220\text{ V}$:

$$\frac{1}{P} = \frac{1}{40} + \frac{1}{60} = \frac{3 + 2}{120} = \frac{5}{120} \implies P = 24\text{ W}$$

</details>

3. A cell of internal resistance $r$ delivers the same power $P$ to an external circuit whether the load resistance is $R_1 = 4\ \Omega$ or $R_2 = 9\ \Omega$. Find the internal resistance $r$ of the cell.

<details>
<summary>Show Answer & Explanation</summary>

The internal resistance is **$r = 6\ \Omega$**.

For two external resistances $R_1$ and $R_2$ that yield the same power output from a cell of internal resistance $r$:

$$
r^2 = R_1 R_2 = 4 \times 9 = 36 \implies r = \sqrt{36} = 6\ \Omega
$$

</details>

