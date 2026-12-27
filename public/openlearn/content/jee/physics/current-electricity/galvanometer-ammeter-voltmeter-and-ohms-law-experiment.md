## Introduction

Imagine trying to measure the speed of water flowing through a garden hose by placing a giant paddle wheel inside it if the wheel is too heavy, it slows down the water and gives you the wrong reading. Electrical measurements face the exact same challenge. Whether you are checking the battery voltage in a car, testing a household circuit, or verifying basic laws in a physics laboratory, your measuring instrument must disturb the circuit as little as possible.

At the heart of classical analog electrical instruments lies a single sensitive device: the **moving-coil galvanometer**. By itself, it can only detect tiny currents. However, by pairing it with carefully chosen resistors, we can transform it into an **ammeter** (to measure large currents) or a **voltmeter** (to measure potential differences). Together, these two instruments allow us to experimentally verify **Ohm's law** and determine unknown resistances.

**Prerequisites:** Before diving in, you should be familiar with electric current ($I$), potential difference ($V$), Ohm's law ($V = IR$), and how resistors combine in series and parallel.

---

## The Moving-Coil Galvanometer

A **galvanometer** is an instrument used to measure the strength of an electric current by measuring the angular deflection of a coil caused by the torque produced in a magnetic field.

### How It Works (Principle)

Inside a moving-coil galvanometer, a pivoted coil is placed in the magnetic field of a permanent magnet, with a restoring spring attached to the coil.

![Diagram of a moving-coil galvanometer showing the magnet, coil, restoring spring, and pointer](assets/moving-coil-galvanometer-diagram.webp)
*Figure: Schematic of a moving-coil galvanometer illustrating the permanent magnet poles, pivoted current-carrying coil, restoring spring, and pointer moving across a calibrated scale.*

- When there is **no current** in the coil, the spring is relaxed and the pointer rests at zero.
- When a **current** $I$ flows through the coil, the magnetic field exerts a deflecting torque on the coil that is proportional to the current.
- As the coil turns through an angle $\phi$, the spring twists and exerts a restoring torque proportional to the angular displacement $\phi$.

At equilibrium, the magnetic torque balances the spring's restoring torque. Because both torques are directly proportional to current and deflection respectively, the angular deflection $\phi$ of the coil and pointer is directly proportional to the current $I$ in the coil:

$$
I \propto \phi
$$

Because of this linear relationship, the scale can be calibrated directly to read current. Note that the rate of variation of deflection depends upon the magnitude of deflection itself, which affects the accuracy of the instrument.

### Current Sensitivity and Voltage Sensitivity

How responsive is a galvanometer to a tiny electrical signal? We quantify its responsiveness using two sensitivities.

**Intuition:** Think of sensitivity as how much the pointer moves for a unit push. A larger deflection for the same small current or voltage means a more sensitive instrument.

#### Current Sensitivity ($CS$)

The **current sensitivity** of a galvanometer is defined as the deflection produced per unit current:

$$
CS = \frac{\phi}{I}
$$

#### Voltage Sensitivity ($VS$)

The **voltage sensitivity** of a galvanometer is defined as the deflection produced per unit potential difference across its coil:

$$
VS = \frac{\phi}{V}
$$

---

## Shunt Resistance

A bare galvanometer coil can only handle very small currents; a large current would overheat and burn the delicate coil. To safely handle larger currents, we connect a **shunt**.

**Intuition:** If a narrow bridge cannot handle heavy traffic, engineers build a wide bypass road parallel to it so most vehicles take the bypass. A shunt is that electrical bypass a small resistance connected in **parallel** to the galvanometer coil to control the current flowing through the galvanometer.

### Merits and Demerits of a Shunt

| Aspect | Details |
| :--- | :--- |
| **Merits** | 1. Protects the galvanometer coil from burning due to excess current. |
| | 2. Allows any galvanometer to be converted into an ammeter of desired range. |
| | 3. Allows the range of an ammeter to be changed by using shunt resistances of different values. |
| **Demerit** | Shunt resistance decreases the sensitivity of the galvanometer. |

---

## Conversion of Galvanometer into Ammeter

An **ammeter** is a device used to measure current in a circuit. Because it must measure the exact current flowing through a branch, an ammeter is always connected in **series** in the circuit.

![Circuit diagram showing an ammeter connected in series with a circuit component](assets/ammeter-series-circuit.webp)
*Figure: Simple circuit diagram showing an ammeter (A) connected in series so the full branch current passes through the low-resistance meter.*

**Intuition:** Since the ammeter sits directly in the path of the current, its own resistance must be as small as possible so that it does not reduce the current it is trying to measure. Connecting a very low resistance (shunt $S$) in parallel with the galvanometer achieves two goals at once: it lowers the overall resistance of the instrument, and it diverts most of the large circuit current away from the delicate coil.

### Step-by-Step Derivation of Shunt Resistance ($S$)

Let $R_G$ be the resistance of the galvanometer and $I_G$ be the maximum current (full-scale deflection current) it can safely carry. Suppose we want to convert it into an ammeter capable of measuring a maximum current $I$.

### Step 1: Apply Current Division at the Junction

When total current $I$ enters the ammeter, a maximum current $I_G$ goes through the galvanometer branch, and the remaining current $(I - I_G)$ bypasses through the parallel shunt $S$.

### Step 2: Equate Potential Differences Across Parallel Branches

Since the galvanometer and the shunt $S$ are connected in parallel, the potential difference across both is the same:

$$
I_G R_G = (I - I_G) S
$$

### Step 3: Solve for $S$

Rearranging for the shunt resistance $S$ gives:

$$
S = \frac{I_G R_G}{I - I_G}
$$

### Effective Resistance of the Ammeter

In circuit calculations, the ammeter is simply a resistor whose total resistance $R_A$ is the parallel combination of $R_G$ and $S$:

$$
R_A = \frac{R_G S}{R_G + S}
$$

- A **good ammeter** has a very low resistance compared to other resistors in the circuit so that its presence does not noticeably alter the current.
- An **ideal ammeter** has **zero resistance** ($R_A = 0$).

---

## Conversion of Galvanometer into Voltmeter

A **voltmeter** is a device used to measure the potential difference across a resistor or circuit element. To measure the voltage between two points, a voltmeter is always connected in **parallel** across that component.

**Intuition:** Because the voltmeter is connected in parallel, we do not want it to draw current away from the main circuit. If it draws significant current, the potential difference across the resistor will drop, ruining the measurement. Therefore, we connect a **high resistance** $R_S$ in **series** with the galvanometer coil. This limits the current entering the voltmeter branch to at most $I_G$, even when measuring large voltages.

### Step-by-Step Derivation of Series Resistance ($R_S$)

Let $R_G$ be the galvanometer resistance, $I_G$ be its full-scale deflection current, and $V$ be the maximum potential difference (range) to be measured.

### Step 1: Apply Ohm's Law to the Series Combination

When the voltmeter is connected across a potential difference $V$, the total resistance of the voltmeter branch is $(R_G + R_S)$, and the maximum current through it is $I_G$. Thus:

$$
V = I_G R_S + I_G R_G
$$

### Step 2: Solve for $R_S$

Isolating $R_S$ gives:

$$
R_S = \frac{V}{I_G} - R_G
$$

### Effective Resistance of the Voltmeter

In circuit calculations, the voltmeter behaves as a single resistance $R_V$ equal to:

$$
R_V = R_G + R_S
$$

The current through the voltmeter at a measured voltage $V$ is:

$$
I_G = \frac{V}{R_G + R_S}
$$

- A **good voltmeter** has a very high resistance ($R_V = R_G + R_S \approx R_S$).
- An **ideal voltmeter** has **infinite resistance** ($R_V \to \infty$).

---

## Verification of Ohm's Law Experiment

Ohm's law states that the electric current $I$ flowing through a conductor is directly proportional to the potential difference $V$ across its ends, provided that physical conditions such as temperature and dimensions remain constant:

$$
V \propto I \quad \text{or} \quad V = IR
$$

Here, $R$ is a constant called the **resistance** of the conductor, which depends on its material and dimensions.

### Experimental Setup and Circuit Components

To verify Ohm's law in the laboratory, we assemble a series-parallel circuit using the following components:

- **Driver cell (battery):** Provides the electromotive force to drive current through the circuit.
- **Key ($K$):** Opens or closes the circuit.
- **Rheostat ($Rh$):** A variable resistor connected in series to adjust the current and voltage across the test resistor.
- **Ammeter ($A$):** Connected in **series** with the test resistor $R$ to measure the current $I$ flowing through it.
- **Voltmeter ($V$):** Connected in **parallel** across the test resistor $R$ to measure the potential difference $V$ across its ends.
- **Test resistor ($R$):** The conductor whose resistance is being verified.

### Procedure and Graph Analysis

1. Close the key $K$ and adjust the sliding contact of the rheostat $Rh$ to obtain a suitable current.
2. Note down the readings of the ammeter ($I$) and the voltmeter ($V$).
3. Shift the rheostat contact to change the current in the circuit and record **at least six sets** of $(V, I)$ observations.
4. Plot a graph between the potential difference $V$ (along the horizontal axis) across $R$ and the current $I$ (along the vertical axis) through $R$.

**Result:** The $I$–$V$ graph comes out to be a **straight line** passing through the origin, showing that the ratio $\frac{V}{I}$ is constant. This establishes $V \propto I$, verifying Ohm's law.

From the linear equation $I = \left(\frac{1}{R}\right) V$, the slope of the $I$–$V$ graph equals $\frac{1}{R}$. Therefore, the resistance $R$ is obtained from the reciprocal of the slope:

$$
R = \frac{1}{\text{Slope of } I\text{-}V \text{ graph}}
$$

```mermaid
flowchart LR
    A[Close Key K] --> B[Adjust Rheostat Rh]
    B --> C[Record Ammeter I & Voltmeter V]
    C --> D{At least 6 observations?}
    D -- No --> B
    D -- Yes --> E[Plot I vs V Graph]
    E --> F[Straight Line Confirms V proportional to I]
    F --> G[Calculate R = 1 / Slope]
```

---

## Progressive Worked Examples

### Example 1: Extending Voltmeter Range in a High-Voltage Line

A $100\text{ V}$ voltmeter of $20\text{ k}\Omega$ resistance is connected in series to a very high resistance $R$. When this combination is joined across a $110\text{ V}$ line, the voltmeter reads $5\text{ V}$. What is the magnitude of resistance $R$?

**Idea / Strategy:** Because the voltmeter and the external resistance $R$ are in series across the $110\text{ V}$ line, the same current $I$ flows through both. We can express $I$ using the total line voltage and total resistance, then use the voltmeter's reading ($V = I R_V$) to solve for $R$.

**Step 1: Write the expression for current through the series circuit.**

Given $R_V = 20\text{ k}\Omega = 20 \times 10^3\ \Omega$ and line voltage $= 110\text{ V}$:

$$
I = \frac{110}{20 \times 10^3 + R}
$$

**Step 2: Relate the current to the voltmeter reading.**

The potential difference across the voltmeter is $V = I R_V = 5\text{ V}$:

$$
5 = \frac{110 \times 20 \times 10^3}{20 \times 10^3 + R}
$$

**Step 3: Solve for $R$.**

$$
20 \times 10^3 + R = \frac{110 \times 20 \times 10^3}{5} = 440 \times 10^3\ \Omega
$$

$$
R = 440 \times 10^3 - 20 \times 10^3 = 420 \times 10^3\ \Omega = 420\text{ k}\Omega
$$

---

### Example 2: Converting a 30-Division Galvanometer into an Ammeter and a Voltmeter

A galvanometer having $30$ divisions has a current sensitivity of $20\ \mu\text{A/division}$ and a coil resistance of $25\ \Omega$.

1. How will you convert this galvanometer into an ammeter of range $1\text{ A}$?
2. How will you convert this galvanometer into a voltmeter of range $1\text{ V}$?

**Idea / Strategy:** First find the full-scale deflection current $I_g$ by multiplying the number of divisions by the current per division. Then apply the parallel shunt formula for the ammeter and the series resistance formula for the voltmeter.

**Step 1: Find the full-scale deflection current $I_g$.**

$$
I_g = 20\ \mu\text{A/division} \times 30\text{ divisions} = 600\ \mu\text{A} = 6 \times 10^{-4}\text{ A}
$$

**Step 2: Convert into an ammeter of range $I = 1\text{ A}$.**

A low shunt resistance $R_s'$ is connected in parallel with the galvanometer:

$$
R_s' = \frac{I_g R_g}{I - I_g} = \frac{(6 \times 10^{-4}) \times 25}{1 - 6 \times 10^{-4}} \approx 0.015\ \Omega
$$

**Step 3: Convert into a voltmeter of range $V = 1\text{ V}$.**

A high resistance $R$ is connected in series with the galvanometer:

$$
R = \frac{V}{I_g} - R_g = \frac{1}{6 \times 10^{-4}} - 25 = 1666.67 - 25 = 1641.67\ \Omega
$$

---

### Example 3: Converting a Milliammeter-Range Galvanometer into a $10\text{ V}$ Voltmeter

How can we convert a galvanometer with $R_g = 20\ \Omega$ and $I_g = 1.0\text{ mA}$ into a voltmeter with a maximum range of $10\text{ V}$?

**Idea / Strategy:** Connect a high resistance $R_S$ in series with the galvanometer so that the total potential drop across $(R_g + R_S)$ equals $10\text{ V}$ when $I_g = 1.0\text{ mA}$ flows through it.

**Step 1: Convert $I_g$ into amperes and apply the voltmeter equation.**

Here, $I_g = 1.0\text{ mA} = 1 \times 10^{-3}\text{ A}$ and $V = 10\text{ V}$. Using $V = I_g R_S + I_g R_g$:

$$
10 = (1 \times 10^{-3}) R_S + (1 \times 10^{-3}) \times 20
$$

**Step 2: Solve for $R_S$.**

$$
R_S = \frac{10 - 0.02}{1 \times 10^{-3}} = \frac{9.98}{10^{-3}} = 9980\ \Omega
$$

Thus, a resistance of $9980\ \Omega$ must be connected in series with the galvanometer.

---

![Voltmeter parallel circuit](assets/voltmeter-parallel-circuit.webp)
*Figure: Voltmeter parallel circuit.*

![Ohms law ammeter voltmeter circuit](assets/ohms-law-ammeter-voltmeter-circuit.webp)
*Figure: Ohms law ammeter voltmeter circuit.*

![Ohmic resistance iv graph](assets/ohmic-resistance-iv-graph.webp)
*Figure: Ohmic resistance iv graph.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Galvanometer Principle** | $I \propto \phi$ | Current $I$ (A) is proportional to angular deflection $\phi$ (rad or divisions) |
| **Current Sensitivity** | $CS = \frac{\phi}{I}$ | Deflection per unit current ($\text{rad/A}$ or $\text{div/A}$) |
| **Voltage Sensitivity** | $VS = \frac{\phi}{V}$ | Deflection per unit potential difference ($\text{rad/V}$ or $\text{div/V}$) |
| **Ammeter Shunt Resistance** | $S = \frac{I_G R_G}{I - I_G}$ | Low resistance ($\Omega$) connected in parallel for range $I$ |
| **Ammeter Total Resistance** | $R_A = \frac{R_G S}{R_G + S}$ | Equivalent resistance ($\Omega$) of ammeter (ideal $R_A = 0$) |
| **Voltmeter Series Resistance** | $R_S = \frac{V}{I_G} - R_G$ | High resistance ($\Omega$) connected in series for range $V$ |
| **Voltmeter Total Resistance** | $R_V = R_G + R_S$ | Equivalent resistance ($\Omega$) of voltmeter (ideal $R_V \to \infty$) |
| **Ohm's Law & Graph Slope** | $V = IR$, $R = \frac{1}{\text{Slope of } I\text{-}V}$ | Resistance $R$ ($\Omega$) from linear $I$–$V$ plot |

---

## Common Mistakes and JEE Traps

1. **Swapping Ammeter and Voltmeter Connections**
   - **Wrong:** Connecting an ammeter in parallel with a resistor, or a voltmeter in series with it.
   - **Right:** An ammeter is always connected in **series** (low resistance), and a voltmeter is always connected in **parallel** (high resistance). If an ammeter is mistakenly connected in parallel across a resistor $R$, its very low resistance short-circuits $R$, causing a very large ammeter reading $I$ and a very low voltmeter reading $V$.

2. **Confusing $V$–$I$ Slope with $I$–$V$ Slope**
   - **Wrong:** Assuming the slope of the $I$–$V$ graph (with $I$ on the vertical axis and $V$ on the horizontal axis) equals $R$.
   - **Right:** Since $I = \left(\frac{1}{R}\right)V$, the slope of an $I$–$V$ graph is $\frac{1}{R}$, so $R = \frac{1}{\text{Slope}}$. Always check which quantity is plotted on which axis!

3. **Forgetting to Subtract $R_G$ When Finding $R_S$**
   - **Wrong:** Computing the voltmeter series resistance as $R_S = \frac{V}{I_G}$.
   - **Right:** $\frac{V}{I_G}$ is the *total* voltmeter resistance $R_V = R_G + R_S$. You must subtract the galvanometer coil resistance: $R_S = \frac{V}{I_G} - R_G$.

4. **Using Sensitivity Per Division Without Multiplying by Total Divisions**
   - **Wrong:** Using $20\ \mu\text{A}$ directly as $I_G$ when a $30$-division galvanometer has sensitivity $20\ \mu\text{A/division}$.
   - **Right:** Full-scale deflection current $I_G$ is $(\text{current per division}) \times (\text{total divisions})$.

---

## Quick Check (Try It Yourself)

1. Why does a good ammeter need a very low resistance, whereas a good voltmeter needs a very high resistance?

<details>
<summary>Show Answer & Explanation</summary>

An ammeter is connected in **series** to measure current; if its resistance is not very low compared to other circuit resistors, it will increase the total circuit resistance and reduce the current it is trying to measure. A voltmeter is connected in **parallel** to measure potential difference; if its resistance is not very high, it will draw current away from the resistor and alter the potential difference across it. (An ideal ammeter has zero resistance, and an ideal voltmeter has infinite resistance.)

</details>

2. A galvanometer of resistance $16\ \Omega$ is shunted with a $4\ \Omega$ resistor. What fraction of the total incoming current $I$ passes through the galvanometer?

<details>
<summary>Show Answer & Explanation</summary>

Let $I_G$ be the current through the galvanometer and $(I - I_G)$ be the current through the $4\ \Omega$ shunt. Since both are in parallel:

$$
I_G \times 16 = (I - I_G) \times 4
$$

Dividing both sides by $4$:

$$
4 I_G = I - I_G \implies 5 I_G = I \implies I_G = \frac{I}{5}
$$

So $\frac{1}{5}$ of the total current passes through the galvanometer.

</details>

3. In an Ohm's law verification experiment, the linear $I$–$V$ graph (with $I$ in amperes on the vertical axis and $V$ in volts on the horizontal axis) has a slope of $0.05\text{ A/V}$. What is the resistance $R$ of the conductor?

<details>
<summary>Show Answer & Explanation</summary>

From $I = \left(\frac{1}{R}\right)V$, the slope of the $I$–$V$ graph is $\frac{1}{R}$. Therefore:

$$
R = \frac{1}{\text{Slope}} = \frac{1}{0.05} = 20\ \Omega
$$

</details>

