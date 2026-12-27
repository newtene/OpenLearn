## Introduction

Imagine trying to weigh a single feather on a heavy-duty bathroom scale the scale barely moves, and the act of pressing down changes what you are trying to measure. In electrical circuits, a standard voltmeter faces a similar problem: because it has finite resistance, it must draw a small amount of current from the circuit to make its needle deflect. That stolen current slightly alters the very potential difference you are trying to measure.

A **potentiometer** solves this by measuring voltage at the exact moment **zero current** flows from the test circuit, acting like an ideal voltmeter. Alongside it, the **half-deflection method** gives us a clean, reliable way to measure the internal resistance and sensitivity (figure of merit) of the galvanometer used to detect that zero-current balance.

**Prerequisites:** Before diving in, you should be comfortable with Ohm's Law ($V = IR$), series and parallel resistor combinations, and the concept of EMF and internal resistance of a cell.

---

## Why We Need a Potentiometer

A practical voltmeter always has a finite resistance (an ideal voltmeter would have infinite resistance, $R_V \to \infty$). When connected across two points in a circuit, a real voltmeter draws some current, which reduces the potential difference across those points and introduces measurement error.

A **potentiometer** overcomes this limitation because **at the instant of measurement (the null point), it draws zero current from the circuit**. It therefore behaves as an **ideal voltmeter**.

### Construction and Wire Material

A potentiometer consists of a long, linear conductor of **uniform cross-section** carrying a steady current. Because the cross-section and material are uniform, the resistance per unit length is constant, which maintains a **uniform potential gradient** along the entire length of the wire.

The potentiometer wire must have:
- **High resistivity**, so that a measurable resistance is achieved without needing an inconveniently long wire.
- **Low thermal expansion coefficient**, so that temperature changes from heating do not significantly alter its dimensions or resistance.

**Common wire materials:** **Manganin** or **Constantan**.

---

## Primary and Secondary Circuits, Potential Gradient, and Sensitivity

A potentiometer setup consists of two distinct loops sharing a common starting junction (usually labelled $A$):

![Circuit diagram of a potentiometer measuring an unknown voltage using a null detector](content/jee/physics/experimental-physics/assets/null-balance-potentiometer.webp)
*Figure: Potentiometer null-balance setup where a sliding wiper along the resistive wire adjusts the potential until the null detector reads zero current.*

1. **Primary Circuit (Driver Circuit):** Contains a constant voltage source (driver cell of EMF $E$ and internal resistance $r$), a key, and a **rheostat** ($Rh$) or **resistance box** connected in series across the potentiometer wire $AB$ of length $L$ and resistance $R_p$.
2. **Secondary Circuit (Test Circuit):** Contains the unknown cell (of EMF $E'$) or component to be measured, connected in series with a **galvanometer** ($G$) and a sliding jockey that touches the wire $AB$.

### Potential Gradient ($x$)

Intuitively, if you walk down a uniformly sloped ramp, your height drops by the same amount for every meter you walk. Similarly, along a uniform potentiometer wire carrying a steady current $I$, the electric potential drops uniformly per unit length.

The **potential gradient** ($x$, in $\text{V/m}$) is defined as the fall of potential per unit length of the potentiometer wire:

$$
x = \frac{V}{L} = \frac{\text{current} \times \text{resistance of potentiometer wire}}{\text{length of potentiometer wire}} = I\left(\frac{R_p}{L}\right)
$$

where:
- $V$ is the total potential difference across the potentiometer wire $AB$,
- $L$ is the total length of the potentiometer wire,
- $I$ is the steady current in the primary circuit,
- $R_p$ is the total resistance of the potentiometer wire.

### Sensitivity of a Potentiometer

**Sensitivity** is the ability of a potentiometer to detect and read very small potential differences easily. If a small voltage corresponds to a large balancing length $\ell$, it is much easier to measure accurately.

Since $V_{\text{measured}} = x\ell$, a smaller potential gradient $x$ produces a larger balancing length $\ell$ for the same voltage. Therefore, sensitivity is **inversely proportional to the potential gradient** ($P.G.$):

$$
\text{Sensitivity} \propto \frac{1}{\text{P.G.}} \propto \frac{\ell}{V} \propto \text{Length of wire } L
$$

Increasing the length $L$ of the potentiometer wire (for a fixed potential drop across it) decreases the potential gradient and increases sensitivity.

---

## Conditions for Obtaining a Null Point

Before taking any reading, two essential conditions must be satisfied otherwise, the galvanometer will never show zero deflection (a null point):

1. **Same Polarity:** The positive terminals of the primary (driver) cell and the secondary (test) cell must be connected to the same end of the potentiometer wire (junction $A$). If their polarities are opposite, the balancing condition cannot be obtained.
2. **Primary Drop > Secondary Drop:** The total potential drop across the potentiometer wire $AB$ must be greater than the potential difference (or EMF) in the secondary circuit. If the potential drop across the wire is less than that of the secondary circuit, no point on the wire can match the secondary voltage.

---

## Applications of a Potentiometer

### (A) Measuring the Unknown EMF of a Cell

Connect the unknown voltage $V$ across the potentiometer wire with its positive terminal on the same side as the primary battery. Slide the jockey along the wire until the galvanometer shows **zero deflection** (null point) at a balancing length $\ell$ from $A$.

![Circuit diagram of a potentiometer calibrated with a standard cell to measure an unknown EMF](assets/potentiometer-emf-measurement.webp)
*Figure: Potentiometer circuit with supply voltage Vs, resistance wire R1, and sliding wiper used to balance and measure an unknown voltage against a standard cell.*

At the null point, no current flows through the secondary circuit, so the potential drop across length $\ell$ of the wire equals the unknown EMF $V$:

$$
V = x\ell
$$

### (B) Comparing the EMFs of Two Cells

Connect two cells of EMFs $\varepsilon_1$ and $\varepsilon_2$ to a two-way key (terminals 1, 2, and 3) in the secondary circuit:

- **Case I:** Connect terminal 2 to 1 so that cell $\varepsilon_1$ is in the circuit. Find the balancing length $\ell_1$:

$$
\varepsilon_1 = x\ell_1
$$

- **Case II:** Connect terminal 3 to 2 so that cell $\varepsilon_2$ is in the circuit. Find the balancing length $\ell_2$:

$$
\varepsilon_2 = x\ell_2
$$

Dividing the two equations cancels out the potential gradient $x$:

$$
\frac{\varepsilon_1}{\varepsilon_2} = \frac{\ell_1}{\ell_2}
$$

If either $\varepsilon_1$ or $\varepsilon_2$ is known (a standard cell), the other can be found without even needing to know $x$. If $x$ is known, both $\varepsilon_1$ and $\varepsilon_2$ can be determined directly.

### (C) Finding Current When Resistance is Known

Suppose a current $I$ flows through a known resistor $R_1$ in an external circuit. Connect the ends of $R_1$ to the potentiometer's secondary circuit and find the balancing length $\ell_1$ at null deflection.

The potential difference across $R_1$ is $V_A - V_C = x\ell_1$. By Ohm's law, $IR_1 = x\ell_1$, which gives:

$$
I = \frac{x\ell_1}{R_1}
$$

Similarly, the resistance of another resistor $R_2$ in the same branch can be found once $I$ is known.

### (D) Finding the Internal Resistance of a Cell

To find the internal resistance $r$ of a cell of EMF $\varepsilon_0$, connect a known resistance $R$ and a key $k_1$ in parallel across the cell in the secondary circuit:

![Circuit diagram showing a cell with EMF, internal resistance, and external load resistor](assets/cell-internal-resistance.webp)
*Figure: Circuit model of a cell showing its internal resistance in series with the ideal EMF source and connected across an external resistor.*

1. **First Arrangement (Key $k_1$ open):** No current is drawn from the cell. At the null point, the balancing length $\ell_0$ measures the open-circuit EMF:

$$
\varepsilon_0 = x\ell_0
$$

2. **Second Arrangement (Key $k_1$ closed):** Current $I = \frac{\varepsilon_0}{R + r}$ now flows through the cell and the external resistor $R$. At the new null point, the balancing length $\ell$ measures the terminal potential difference $V = IR$:

$$
V = IR = x\ell
$$

Substituting $I = \frac{\varepsilon_0}{R+r}$ into the second equation:

$$
\frac{\varepsilon_0 R}{R + r} = x\ell
$$

Dividing the first equation by the second:

$$
\frac{R + r}{R} = \frac{\ell_0}{\ell}
$$

$$
1 + \frac{r}{R} = \frac{\ell_0}{\ell}
$$

$$
r = R\left(\frac{\ell_0}{\ell} - 1\right)
$$

---

## Potentiometer vs. Voltmeter

| Feature | Potentiometer | Voltmeter |
| :--- | :--- | :--- |
| **Accuracy** | Measures unknown EMF very accurately | Measures unknown EMF approximately |
| **Effective Resistance** | Infinite while measuring potential difference (draws zero current) | High, but finite (draws some current from the source) |
| **Principle of Operation** | Based on zero deflection (null) method | Based on deflection method |
| **Sensitivity** | High sensitivity | Low sensitivity |
| **Applications** | Measurement of internal resistance of cell, calibration of ammeter and voltmeter, measurement of thermo EMF, comparison of EMFs, etc. | Only used to measure unknown potential difference |

---

## Half-Deflection Method (Galvanometer Resistance & Figure of Merit)

A galvanometer is a sensitive instrument that deflects when a tiny current passes through it. The **half-deflection method** determines two key properties of a galvanometer: its internal resistance $G$ and its figure of merit $k$.

![Diagram of a D'Arsonval or Weston moving-coil galvanometer](assets/moving-coil-galvanometer-scheme.webp)
*Figure: Diagram of a moving-coil galvanometer showing the coil suspended between magnetic poles with a pointer and scale.*

### Circuit Setup

The circuit consists of:
- A cell of EMF $E$, a key $K_1$, a high-resistance box $R$ (R.B.), and the galvanometer $G$ all connected in series.
- A shunt resistance box $S$ and a second key $K_2$ connected in parallel across the galvanometer $G$.

### Step-by-Step Derivation of $G$

**Step 1:** Close key $K_1$ while keeping key $K_2$ **open**. Adjust $R$ to get a suitable deflection $\theta$ on the galvanometer. The current $I_g$ flowing through the galvanometer is:

$$
I_g = \frac{E}{R + G} = k\theta \quad \text{--- (1)}
$$

where $k$ is the figure of merit of the galvanometer.

**Step 2:** Now close key $K_2$ as well, and adjust the shunt resistance $S$ until the galvanometer deflection drops to **half** of its original value ($\frac{\theta}{2}$).

With $K_2$ closed, $G$ and $S$ are in parallel, giving an equivalent resistance of $\frac{GS}{G + S}$. The total current from the battery is $\frac{E}{R + \frac{GS}{G + S}}$, and by current division, the fraction $\frac{S}{G + S}$ enters the galvanometer:

$$
I'_g = \left(\frac{E}{R + \frac{GS}{G + S}}\right)\left(\frac{S}{G + S}\right) = \frac{k\theta}{2}
$$

Simplifying the denominator:

$$
I'_g = \frac{ES}{R(G + S) + GS} = \frac{k\theta}{2} \quad \text{--- (2)}
$$

**Step 3:** Substitute $k\theta = \frac{E}{R + G}$ from equation (1) into equation (2):

$$
\frac{ES}{R(G + S) + GS} = \frac{E}{2(R + G)}
$$

Cross-multiplying (and canceling $E$):

$$
2S(R + G) = R(G + S) + GS
$$

$$
2RS + 2GS = RG + RS + GS
$$

$$
RS = RG - GS = (R - S)G
$$

$$
G = \frac{RS}{R - S}
$$

If $R$ is very large compared to $S$ ($R \gg S$), then $\frac{R}{R - S} \approx 1$, which simplifies the result to:

$$
G \approx S
$$

### Figure of Merit ($k$)

The **figure of merit** ($k$) of a galvanometer is the current required to produce a deflection of **one division** on its scale. If $\theta$ is the number of divisions deflected, the current through the galvanometer is:

$$
I_g = k\theta
$$

### Precautions

1. The value of $R$ should be **large** (so that the current remains safe for the galvanometer and $R \gg S$ holds).
2. To decrease the deflection, the shunt resistance $S$ should be **decreased**, and vice-versa.
3. This method assumes that deflection is directly proportional to current ($I_g \propto \theta$), which holds only in a **Weston type moving-coil galvanometer**.
4. All connections must be **tight**, and the ends of connecting wires should be cleaned.

---

## Progressive Worked Examples

### Example 1: Potentiometer Rheostat Calculation

A potentiometer wire of $10\text{ m}$ length has a resistance of $10\ \Omega$. It is connected in series with a cell of EMF $2\text{ V}$ and a rheostat. If the potential gradient along the wire is $1\ \mu\text{V/mm}$, find the resistance of the rheostat.

**Idea / Strategy:** Convert the potential gradient into $\text{V/m}$ to find the total voltage drop across the $10\text{ m}$ wire, determine the primary circuit current, and then apply Ohm's law to the primary loop.

1. Convert potential gradient to $\text{V/m}$:

$$
x = \frac{dV}{d\ell} = \frac{1 \times 10^{-6}\text{ V}}{1 \times 10^{-3}\text{ m}} = 1 \times 10^{-3}\text{ V/m}
$$

2. Find the potential drop across the $10\text{ m}$ potentiometer wire:

$$
V_{\text{wire}} = x \times L = (1 \times 10^{-3}\text{ V/m}) \times 10\text{ m} = 0.01\text{ V}
$$

3. Find the steady current $I$ in the primary circuit:

$$
I = \frac{V_{\text{wire}}}{R_p} = \frac{0.01\text{ V}}{10\ \Omega} = 0.001\text{ A}
$$

4. Use Ohm's law for the primary circuit ($I = \frac{E}{R_p + R'}$, where $R'$ is the rheostat resistance):

$$
0.001 = \frac{2}{10 + R'}
$$

$$
R' = \frac{2}{0.001} - 10 = 2000 - 10 = 1990\ \Omega
$$

---

### Example 2: Comparing an Unknown Cell with a Standard Cell

In an experiment to determine the EMF of an unknown cell, its EMF is compared with a standard cell of known EMF $\varepsilon_1 = 1.12\text{ V}$. The balance point is obtained at $56\text{ cm}$ with the standard cell and at $80\text{ cm}$ with the unknown cell. Determine the EMF of the unknown cell.

**Idea / Strategy:** Since the primary circuit is unchanged, the potential gradient $x$ is the same for both cells, so the ratio of EMFs equals the ratio of their balancing lengths.

1. Write the balance equations for both cells:

$$
\varepsilon_1 = x\ell_1 \quad \text{and} \quad \varepsilon_2 = x\ell_2
$$

2. Take the ratio:

$$
\frac{\varepsilon_1}{\varepsilon_2} = \frac{\ell_1}{\ell_2} \implies \varepsilon_2 = \varepsilon_1 \left(\frac{\ell_2}{\ell_1}\right)
$$

3. Substitute $\varepsilon_1 = 1.12\text{ V}$, $\ell_1 = 56\text{ cm}$, and $\ell_2 = 80\text{ cm}$:

$$
\varepsilon_2 = 1.12 \times \frac{80}{56} = 1.6\text{ V}
$$

---

### Example 3: Internal Resistance of a Cell

The internal resistance of a cell is determined using a potentiometer. An external resistance of $60\ \Omega$ is connected across the given cell. When the key across the external resistor is closed, the balance length on the potentiometer decreases from $72\text{ cm}$ to $60\text{ cm}$. Calculate the internal resistance of the cell.

**Idea / Strategy:** Use the open-key length $\ell_0$ (proportional to EMF $\varepsilon_0$) and closed-key length $\ell$ (proportional to terminal voltage $V$) in the internal resistance formula.

1. Identify the given values: $\ell_0 = 72\text{ cm}$, $\ell = 60\text{ cm}$, and $R = 60\ \Omega$.

2. Apply the internal resistance formula:

$$
r = R\left(\frac{\ell_0}{\ell} - 1\right)
$$

3. Substitute the values:

$$
r = 60\left(\frac{72}{60} - 1\right) = 60(1.2 - 1) = 12\ \Omega
$$

---

### Example 4: Moving-Coil Galvanometer with a Mobile Phone Charger

A series combination of a variable resistance $R$, a $100\ \Omega$ resistor, and a moving-coil galvanometer is connected to a mobile phone charger having negligible internal resistance. The zero of the galvanometer lies at the centre and the pointer can move $30$ divisions full scale on either side. The reading of the galvanometer is $10$ divisions, and the voltages across the galvanometer and the $100\ \Omega$ resistor are $12\text{ mV}$ and $16\text{ mV}$, respectively. Find the figure of merit (in $\mu\text{A/div}$) and the resistance $G$ of the galvanometer.

**Idea / Strategy:** Since the $100\ \Omega$ resistor and the galvanometer are in series, the exact same current $I_g = 10k$ flows through both. Use the voltage across the $100\ \Omega$ resistor to find $k$, and the ratio of voltages to find $G$.

1. Express the current through the circuit in terms of the figure of merit $k$ (current per division) for a deflection of $\theta = 10$ divisions:

$$
I_g = 10k
$$

2. Apply Ohm's law to the $100\ \Omega$ resistor:

$$
10k \times 100 = 16 \times 10^{-3}\text{ V}
$$

$$
10^3 k = 16 \times 10^{-3} \implies k = 16 \times 10^{-6}\text{ A/div} = 16\ \mu\text{A/div}
$$

3. Apply Ohm's law to the galvanometer:

$$
10k \times G = 12 \times 10^{-3}\text{ V}
$$

4. Divide the galvanometer voltage equation by the $100\ \Omega$ resistor voltage equation:

$$
\frac{G}{100} = \frac{12 \times 10^{-3}}{16 \times 10^{-3}} = \frac{3}{4}
$$

$$
G = \frac{3}{4} \times 100 = 75\ \Omega
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Potential gradient** | $x = \frac{V}{L} = I\left(\frac{R_p}{L}\right)$ | Potential drop per unit length ($\text{V/m}$) |
| **Unknown EMF** | $V = x\ell$ | Balanced potential difference at null length $\ell$ ($\text{V}$) |
| **Comparison of EMFs** | $\frac{\varepsilon_1}{\varepsilon_2} = \frac{\ell_1}{\ell_2}$ | Ratio of EMFs equals ratio of null lengths (dimensionless) |
| **Current using known $R_1$** | $I = \frac{x\ell_1}{R_1}$ | Current through known resistance $R_1$ ($\text{A}$) |
| **Internal resistance of cell** | $r = R\left(\frac{\ell_0}{\ell} - 1\right)$ | Internal resistance using open ($\ell_0$) and closed ($\ell$) lengths ($\Omega$) |
| **Potentiometer sensitivity** | $\text{Sensitivity} \propto \frac{1}{x} \propto L$ | Ability to detect small potential differences |
| **Galvanometer resistance (half-deflection)** | $G = \frac{RS}{R - S} \approx S \text{ (for } R \gg S\text{)}$ | Resistance of galvanometer ($\Omega$) |
| **Figure of merit** | $I_g = k\theta$ | Current per unit division; $k$ in $\text{A/div}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming a potentiometer still works if the secondary cell's EMF is greater than the potential drop across the entire wire $AB$.
   **Right:** If $E_{\text{secondary}} > V_{AB}$, no null point can be found on the wire the galvanometer will deflect in one direction along the entire length.

2. **Wrong:** Using $G \approx S$ blindly in the half-deflection method even when $R$ is not much larger than $S$.
   **Right:** Always use the exact formula $G = \frac{RS}{R - S}$ unless $R \gg S$ is explicitly stated or satisfied.

3. **Wrong:** Connecting the negative terminal of the secondary cell to the positive end of the potentiometer wire $A$.
   **Right:** Both primary and secondary cells must have their **same polarities** connected to junction $A$; otherwise, their potential drops add up instead of opposing, and no null point exists.

4. **Wrong:** Confusing $\ell_0$ and $\ell$ in the internal resistance formula and getting a negative value for $r$.
   **Right:** With the external resistor $R$ connected, the terminal voltage $V$ is less than the EMF $\varepsilon_0$, so $\ell < \ell_0$. Thus $\ell_0$ is always the larger (open-circuit) balancing length.

---

## Quick Check (Try It Yourself)

1. A $4\text{ m}$ potentiometer wire of resistance $8\ \Omega$ is connected directly across a $2\text{ V}$ ideal driver cell. What is the balancing length for a secondary cell of EMF $1.2\text{ V}$?

<details>
<summary>Show Answer & Explanation</summary>

First, find the potential gradient across the wire:

$$x = \frac{V}{L} = \frac{2\text{ V}}{4\text{ m}} = 0.5\text{ V/m}$$

At the null point, $\varepsilon = x\ell$:

$$
\ell = \frac{\varepsilon}{x} = \frac{1.2\text{ V}}{0.5\text{ V/m}} = 2.4\text{ m}
$$

</details>

2. In a potentiometer experiment to find the internal resistance of a cell, the null point is obtained at $150\text{ cm}$ when the cell is in open circuit. When a $10\ \Omega$ resistor is connected across the cell, the null point shifts to $120\text{ cm}$. Calculate the internal resistance of the cell.

<details>
<summary>Show Answer & Explanation</summary>

Using $r = R\left(\frac{\ell_0}{\ell} - 1\right)$ with $\ell_0 = 150\text{ cm}$, $\ell = 120\text{ cm}$, and $R = 10\ \Omega$:

$$
r = 10\left(\frac{150}{120} - 1\right) = 10(1.25 - 1) = 2.5\ \Omega
$$

</details>

3. In a half-deflection experiment, a deflection $\theta$ is obtained with $R = 2100\ \Omega$ ($K_2$ open). When $K_2$ is closed and $S = 100\ \Omega$, the deflection drops to $\frac{\theta}{2}$. What is the exact resistance $G$ of the galvanometer?

<details>
<summary>Show Answer & Explanation</summary>

Using the exact half-deflection formula $G = \frac{RS}{R - S}$:

$$
G = \frac{2100 \times 100}{2100 - 100} = \frac{210000}{2000} = 105\ \Omega
$$

</details>

