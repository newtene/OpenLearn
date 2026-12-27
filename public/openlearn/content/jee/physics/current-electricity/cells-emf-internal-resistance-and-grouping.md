## Introduction

Every portable electronic device from a smartphone to a flashlight relies on a cell or battery to keep electric charges moving around a circuit. Without a source of electrical energy, electrons in a wire would simply sit in random thermal motion, and no steady current would flow. Understanding how a cell creates and maintains a potential difference, why its terminal voltage drops when you draw current from it, and how multiple cells can be combined to match a specific load are foundational skills for analyzing any DC circuit.

Think of an electric cell like a **water pump** in a closed loop of pipes. Water naturally flows downhill from high pressure to low pressure through the pipes (the external circuit). The pump's job is to lift the water back up from the low-pressure side to the high-pressure side so the flow never stops. Just as a real pump has some internal friction that reduces the pressure boost when water rushes through it quickly, a real electric cell has **internal resistance** that reduces the voltage available at its terminals when current flows.

Before diving into this lesson, you should be comfortable with:
- Electric potential difference ($V$) and electric current ($I$)
- Ohm's law ($V = IR$)
- Series and parallel combinations of resistors

---

## Simple Electric Cell and Potential Maintenance

A **battery** (or **cell**) is a device that maintains a potential difference across its two terminals, say $A$ and $B$. Common examples include dry cells, secondary cells, generators, and thermocouples.

### Construction of a Simple Electric Cell

A simple electric cell is prepared by placing two rods or plates of different metals a **Copper electrode (+)** and a **Zinc electrode (-)** into a chemical solution of **Sulfuric acid**. The sulfuric acid acts as an **electrolyte**, providing continuity for current inside the cell.

![Diagram of a zinc-copper voltaic cell with a sulfuric acid electrolyte](assets/simple-voltaic-cell.webp)
*Figure: Atomic model of a zinc-copper voltaic cell in a sulfuric acid electrolyte, showing the copper and zinc electrodes and conventional current flowing through the external wire.*

### How a Cell Maintains Potential Difference

Inside the electrolyte, some internal chemical mechanism exerts a non-electrostatic force $\vec{F}_n$ on the positive and negative ions of the solution:
- $\vec{F}_n$ drives positive ions toward the positive terminal (anode).
- $\vec{F}_n$ drives negative ions toward the negative terminal (cathode).

As positive charge accumulates on the anode and negative charge accumulates on the cathode, a potential difference and hence an electric field $\vec{E}$ develops from the anode to the cathode. This electric field exerts an electrostatic force $\vec{F}_e = q\vec{E}$ on the ions in the direction opposite to $\vec{F}_n$.

When the cell is not connected to any external circuit, charge builds up until equilibrium (steady state) is reached:

$$
F_n = F_e
$$

At this point, no further accumulation of charge takes place.

Now suppose the two terminals are connected by an external conducting wire. An electric field is established in the wire, causing free electrons in the wire to move opposite to the field and enter the battery at the positive terminal, while some electrons are withdrawn from the negative terminal. This reduces the accumulated charge on the terminals, which lowers the potential difference and decreases $F_e$ in magnitude while $F_n$ remains unchanged. Because $F_n > F_e$, there is now a net force pushing positive charges back toward the positive terminal and negative charges toward the negative terminal. In this way, the potential difference between the positive and negative terminals is continuously maintained.

---

## Electromotive Force (EMF) and Battery Capacity

Despite its name, **electromotive force (EMF)** is not a mechanical force measured in newtons it is a potential difference (energy per unit charge) measured in volts ($\text{V}$). Depending on the context, EMF can be understood through three equivalent definitions.

### Three Definitions of EMF

1. **Definition I (Capability):** Electromotive force is the capability of the system to make the charge flow.
2. **Definition II (Work Done):** It is the work done by the battery for the flow of $1\text{ coulomb}$ of charge from the lower potential terminal to the higher potential terminal inside the battery.
3. **Definition III (Open-Circuit Voltage):** Electromotive force of a cell is equal to the potential difference between its terminals when no current is passing through the circuit.

### Battery Amp-hr Rating

Batteries are often rated in **ampere-hours ($\text{Amp-hr}$)**, which tells you how much total charge and therefore how much operating time at a given current the battery can deliver before running down.

A rating of **$10\text{ Amp-hr}$** means that if a steady current of $10\text{ A}$ is withdrawn, the battery will work for $1\text{ hour}$. Since the product of current and time remains constant:
- At $10\text{ A}$, the battery works for $1\text{ hr}$.
- At $1\text{ A}$, the battery works for $10\text{ hr}$.
- At $\frac{1}{2}\text{ A}$, the battery works for $20\text{ hr}$.

---

## Internal Resistance ($r$)

In an ideal world, a $12\text{ V}$ battery would always deliver $12\text{ V}$ across its terminals no matter how much current you draw. In reality, charges moving through the electrolyte inside the cell encounter opposition. We call this opposition the **internal resistance ($r$)** of the source.

![Cell internal resistance](assets/cell-internal-resistance.webp)
*Figure: Cell internal resistance*

- **Circuit representation:** Internal resistance $r$ is **always connected in series** with the cell.
- **Ideal cell:** A cell in which there is no heating effect inside, meaning $r = 0$. It is represented by an EMF symbol $\varepsilon$ alone (with the longer line as the higher-potential `+` terminal and the shorter line as the lower-potential `-` terminal).
- **Non-ideal cell:** A cell in which there is internal heating due to opposition to current flow inside. It is represented by an ideal cell $\varepsilon$ in series with its internal resistance $r$.

### Factors Affecting Internal Resistance

The internal resistance $r$ of a cell depends on its physical construction and the state of its electrolyte:
- **Distance between electrodes ($d$):** $r \propto d$ (greater separation means ions travel farther through the electrolyte, increasing resistance).
- **Area of electrodes ($S$):** $r \propto \frac{1}{S}$ (larger electrode area provides a wider path for ions, decreasing resistance).
- **Nature and concentration of electrolyte ($c$):** $r \propto c$ (higher concentration increases resistance).
- **Temperature of electrolyte:** $r \propto \frac{1}{\text{Temp.}}$ (higher temperature lowers resistance as ions move more easily).

---

## Terminal Potential Difference (TPD or $V$)

The **terminal potential difference ($V$)** is the potential difference between the two electrodes of a cell in a closed circuit that is, when current is actively flowing through the cell. Because of the voltage drop across the internal resistance $r$, $V$ is not always equal to $E$.

### Case 1: When the Cell Is Discharging

When a cell supplies current to an external resistance $R$, current inside the cell flows from the cathode (negative) to the anode (positive). Applying Ohm's law to the complete loop of total resistance $(R + r)$:

$$
I = \frac{E}{R + r}
$$

Rearranging gives $E = IR + Ir$. Since the terminal voltage across the external resistor is $V = IR$:

$$
V = E - Ir
$$

When current is drawn from the cell, the terminal potential difference is **less than** the EMF ($V < E$). The greater the current drawn, the smaller the terminal voltage becomes.

### Case 2: When the Cell Is Charging

When an external source forces current into the positive terminal of a cell, the current inside the cell flows from the anode (positive) to the cathode (negative). Now the external voltage $V$ must overcome both the cell's EMF $E$ and the internal drop $Ir$:

$$
I = \frac{V - E}{r}
$$

Solving for $V$:

$$
V = E + Ir
$$

During charging, the terminal potential difference is **greater than** the EMF ($V > E$).

### Case 3: Open Circuit

When the external circuit is broken, the external resistance is infinite ($R = \infty$). Therefore:

$$
I = \frac{E}{R + r} = 0
$$

$$
V = E - 0 = E
$$

In an open circuit, the terminal potential difference equals the EMF, which is the **maximum potential difference** a cell can provide.

### Case 4: Short Circuit

When the two terminals of a cell are connected directly by a wire of zero resistance, the external resistance is $R = 0$:

$$
I = \frac{E}{R + r} = \frac{E}{r}
$$

$$
V = E - Ir = E - \left(\frac{E}{r}\right)r = 0
$$

In a short circuit, the current from the cell is **maximum** and the terminal potential difference is **zero**.

### Terminal Potential Difference Summary Table

| Value of External Resistance | Current from Cell | Terminal Potential Difference (TPD) |
| --- | --- | --- |
| $R$ (Discharging) | $I = \frac{E}{R + r}$ | $V = E - Ir$ |
| $R = 0$ (Short circuit) | $I = \frac{E}{r}$ (Maximum) | $V = E - \frac{E}{r}r = 0$ |
| $R = \infty$ (Open circuit) | $I = 0$ | $V = E - 0 = E$ ($\text{TPD} = \text{EMF}$) |

### Zero-Resistance Wire and Earthing

Two practical rules simplify multi-loop circuit analysis:
- **Zero-resistance wire:** The electric potential at all points along a wire of zero resistance is the same.
- **Earthing:** If any point in a circuit is earthed (grounded), its potential is assumed to be zero ($V = 0$).

---

## Grouping of Cells

A single cell may not provide enough voltage or enough current for a given device. By connecting cells in **series**, **parallel**, or **mixed** arrangements, we can tailor the equivalent EMF and equivalent internal resistance to the load.

### Cells in Series

When cells are connected end-to-end in a single path, the same current passes through each cell. For $n$ general cells with EMFs $E_1, E_2, \dots, E_n$ and internal resistances $r_1, r_2, \dots, r_n$:

![Schematic diagram of n cells connected in series](assets/cells-in-series.webp)
*Figure: Schematic of n cells connected in series end-to-end along a single path so their voltages add.*

$$
E_{\text{eq}} = E_1 + E_2 + \dots + E_n \quad \text{(use EMFs with polarity)}
$$

$$
r_{\text{eq}} = r_1 + r_2 + r_3 + \dots + r_n
$$

If $n$ identical cells, each of EMF $E$ and internal resistance $r$, are connected in series (with aiding polarities) across an external resistance $R$, then $E_{\text{eq}} = nE$ and $r_{\text{eq}} = nr$, so the current is:

$$
I = \frac{nE}{R + nr}
$$

- **When is series grouping advantageous?** If $nr \ll R$, then $I \approx \frac{nE}{R}$ (nearly $n$ times the current of a single cell), so series combination is **advantageous**.
- **When is it not advantageous?** If $nr \gg R$, then $I \approx \frac{nE}{nr} = \frac{E}{r}$ (no gain over a single cell), so series combination is **not advantageous**.

**Reversed Polarity in Series:** If the polarity of $m$ out of $n$ identical cells is reversed, each reversed cell cancels the EMF of one forward-oriented cell. The equivalent EMF drops to $(n - 2m)E$, while the total internal resistance remains $nr$:

$$
I = \frac{(n - 2m)E}{nr + R}
$$

### Cells in Parallel

When cells are connected across the same two junction points $A$ and $B$, the potential difference across each branch is the same. For $n$ general cells in parallel (with EMFs $\varepsilon_1, \varepsilon_2, \dots, \varepsilon_n$ and internal resistances $r_1, r_2, \dots, r_n$):

![Schematic diagram of n cells connected in parallel](assets/cells-in-parallel.webp)
*Figure: Schematic of n cells of the same voltage connected in parallel across two common terminals.*

$$
\varepsilon_{\text{eq}} = \frac{\frac{\varepsilon_1}{r_1} + \frac{\varepsilon_2}{r_2} + \dots + \frac{\varepsilon_n}{r_n}}{\frac{1}{r_1} + \frac{1}{r_2} + \dots + \frac{1}{r_n}} \quad \text{(use EMFs with polarity)}
$$

$$
\frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2} + \dots + \frac{1}{r_n}
$$

If $m$ identical cells, each of EMF $\varepsilon$ and internal resistance $r$, are connected in parallel across an external resistance $R$:
- Equivalent EMF $= \varepsilon$
- Equivalent internal resistance $= \frac{r}{m}$

The current through $R$ is:

$$
I = \frac{\varepsilon}{R + \frac{r}{m}} = \frac{m\varepsilon}{mR + r}
$$

- **When is parallel grouping advantageous?** If $mR \ll r$, then $I \approx \frac{m\varepsilon}{r}$ (nearly $m$ times the current of a single cell), so parallel combination is **advantageous**.
- **When is it not advantageous?** If $mR \gg r$, then $I \approx \frac{m\varepsilon}{mR} = \frac{\varepsilon}{R}$ (no gain over a single cell), so parallel combination is **not advantageous**.

### Mixed Grouping of Cells

Suppose we have $mn$ identical cells (each of EMF $E$ and internal resistance $r$) arranged in $n$ parallel rows, with $m$ cells connected in series in each row, and this bank is connected to an external resistance $R$.

1. Each row of $m$ cells in series has EMF $= mE$ and internal resistance $= mr$.
2. Because $n$ such identical rows are in parallel:
   - Equivalent EMF $= mE$
   - Equivalent internal resistance $= \frac{mr}{n}$
3. The current delivered to $R$ is:

$$
I = \frac{mE}{R + \frac{mr}{n}}
$$

To find when the current $I$ is **maximum** for a fixed total number of cells $N = mn$, rewrite the denominator:

$$
I = \frac{mnE}{nR + mr} = \frac{mnE}{(\sqrt{nR} - \sqrt{mr})^2 + 2\sqrt{mnRr}}
$$

The denominator is minimized and current $I$ is maximized when $(\sqrt{nR} - \sqrt{mr})^2 = 0$, which gives:

$$
nR = mr \implies R = \frac{mr}{n}
$$

That is, **maximum current** (and maximum power in $R$) is obtained when the external load resistance equals the equivalent internal resistance of the battery. Substituting $nR = mr$ into the current formula gives:

$$
I_{\max} = \frac{nE}{2r} = \frac{mE}{2R}
$$

---

## Progressive Worked Examples

### Example 1: Interpreting a Battery's Amp-hr Rating

**Problem:** What is the meaning of a $10\text{ Amp-hr}$ battery rating?

**Idea / Strategy:** An $\text{Amp-hr}$ rating specifies the product of steady current drawn and the time for which the battery can sustain that current.

**Solution:**

A rating of $10\text{ Amp-hr}$ means that if a current of $10\text{ A}$ is withdrawn from the battery, it will work for $1\text{ hour}$:
- $10\text{ A} \rightarrow 1\text{ hr}$
- $1\text{ A} \rightarrow 10\text{ hr}$
- $\frac{1}{2}\text{ A} \rightarrow 20\text{ hr}$

---

### Example 2: Finding Internal Resistance from Two Load Currents

**Problem:** A cell sends a current of $0.9\text{ A}$ through a $2\ \Omega$ resistor and $0.3\text{ A}$ through a $7\ \Omega$ resistor. Find the internal resistance of the cell.

**Idea / Strategy:** Write the discharging current equation $I = \frac{\varepsilon}{R + r}$ for both resistors, then eliminate the unknown EMF $\varepsilon$ by dividing the two equations.

**Solution:**

For the $2\ \Omega$ resistor:

$$
0.9 = \frac{\varepsilon}{2 + r} \quad \text{--- (1)}
$$

For the $7\ \Omega$ resistor:

$$
0.3 = \frac{\varepsilon}{7 + r} \quad \text{--- (2)}
$$

Divide equation (1) by equation (2):

$$
\frac{0.9}{0.3} = \frac{7 + r}{2 + r}
$$

$$
3 = \frac{7 + r}{2 + r}
$$

$$
3(2 + r) = 7 + r
$$

$$
6 + 3r = 7 + r \implies 2r = 1 \implies r = 0.5\ \Omega
$$

---

### Example 3: Internal Resistance in Terms of $E$, $V$, and $R$

**Problem:** A cell of EMF $E$ is connected to an external resistance $R$, and the terminal potential difference across the cell is $V$. Express the internal resistance $r$ of the cell in terms of $E$, $V$, and $R$.

**Idea / Strategy:** Relate the current $I$ to both the total circuit resistance $(R + r)$ and the external resistor $R$ alone.

**Solution:**

The current in the circuit is:

$$
I = \frac{E}{R + r}
$$

The potential difference across $R$ is the same as the terminal potential difference $V$ across the battery:

$$
V = IR = \frac{ER}{R + r}
$$

Rearrange to solve for $r$:

$$
R + r = \frac{ER}{V}
$$

$$
r = \frac{ER}{V} - R = \frac{(E - V)R}{V}
$$

---

### Example 4: Current in a Multi-Cell Single Loop

**Problem:** A single closed loop contains four cells and four external resistors in series:
- Cells (around the loop): $(40\text{ V}, 1\ \Omega)$ aiding, $(15\text{ V}, 2\ \Omega)$ opposing, $(20\text{ V}, 1\ \Omega)$ aiding, and $(10\text{ V}, 1\ \Omega)$ opposing.
- External resistors: $1\ \Omega$, $4\ \Omega$, $3\ \Omega$, and $2\ \Omega$.

Find the current in the loop.

**Idea / Strategy:** Combine all series EMFs algebraically with their polarities to get $\varepsilon_{\text{eq}}$, sum all internal resistances for $r_{\text{eq}}$, sum all external resistances for $R_{\text{eq}}$, and apply $I = \frac{\varepsilon_{\text{eq}}}{R_{\text{eq}} + r_{\text{eq}}}$.

**Solution:**

1. Equivalent EMF (taking the $40\text{ V}$ cell direction as positive):

$$
\varepsilon_{\text{eq}} = 40 - 15 + 20 - 10 = 35\text{ V}
$$

2. Equivalent internal resistance:

$$
r_{\text{eq}} = 1 + 2 + 1 + 1 = 5\ \Omega
$$

3. Equivalent external resistance:

$$
R_{\text{eq}} = 1 + 4 + 3 + 2 = 10\ \Omega
$$

4. Current in the loop:

$$
I = \frac{\varepsilon_{\text{eq}}}{R_{\text{eq}} + r_{\text{eq}}} = \frac{35}{10 + 5} = \frac{35}{15} = \frac{7}{3}\text{ A}
$$

---

### Example 5: Optimizing Mixed Grouping for Maximum Current

**Problem:** $n$ rows, each containing $m$ cells in series, are joined in parallel. Maximum current is taken from this combination in a $3\ \Omega$ resistance. If the total number of cells used is $24$ and the internal resistance of each cell is $0.5\ \Omega$, find the values of $m$ and $n$.

**Idea / Strategy:** Use the total cell constraint $mn = 24$ together with the maximum current condition $\frac{mr}{n} = R$.

**Solution:**

1. Total number of cells:

$$
mn = 24
$$

2. Condition for maximum current in $R = 3\ \Omega$:

$$
\frac{mr}{n} = R
$$

Substitute $r = 0.5\ \Omega$ and $R = 3\ \Omega$:

$$
\frac{0.5m}{n} = 3 \implies 0.5m = 3n \implies m = \frac{3n}{0.5} = 6n
$$

3. Substitute $m = 6n$ into $mn = 24$:

$$
(6n)n = 24 \implies 6n^2 = 24 \implies n^2 = 4 \implies n = 2
$$

4. Find $m$:

$$
m \times 2 = 24 \implies m = 12
$$

Thus, the cells should be arranged in $n = 2$ rows, with $m = 12$ cells in series in each row.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Discharging current | $I = \frac{E}{R + r}$ | Current ($\text{A}$) from cell of EMF $E$ ($\text{V}$), internal resistance $r$ ($\Omega$), load $R$ ($\Omega$) |
| TPD (Discharging) | $V = E - Ir$ | Terminal potential difference ($\text{V}$); $V < E$ |
| TPD (Charging) | $V = E + Ir$ | Terminal potential difference ($\text{V}$); $V > E$ |
| Open circuit | $I = 0,\ V = E$ | $R = \infty$; maximum terminal voltage ($\text{V}$) |
| Short circuit | $I = \frac{E}{r},\ V = 0$ | $R = 0$; maximum possible current ($\text{A}$) |
| Internal resistance (from $E, V, R$) | $r = \frac{(E - V)R}{V}$ | Internal resistance ($\Omega$) during discharging |
| Series cells ($n$ identical) | $E_{\text{eq}} = nE,\ r_{\text{eq}} = nr,\ I = \frac{nE}{R + nr}$ | Advantageous when $nr \ll R$ |
| Series cells ($m$ reversed) | $E_{\text{eq}} = (n - 2m)E,\ I = \frac{(n - 2m)E}{nr + R}$ | Reversing $m$ cells reduces net EMF by $2mE$ |
| Parallel cells (general) | $\varepsilon_{\text{eq}} = \frac{\sum (\varepsilon_i / r_i)}{\sum (1 / r_i)},\ \frac{1}{r_{\text{eq}}} = \sum \frac{1}{r_i}$ | Use EMFs with polarity |
| Parallel cells ($m$ identical) | $I = \frac{m\varepsilon}{mR + r}$ | Advantageous when $mR \ll r$ |
| Mixed grouping ($n$ rows of $m$) | $I = \frac{mE}{R + \frac{mr}{n}}$ | Total cells $N = mn$ |
| Mixed grouping max current | $I_{\max} = \frac{nE}{2r} = \frac{mE}{2R}$ when $R = \frac{mr}{n}$ | Load resistance equals equivalent internal resistance |

---

## Common Mistakes and JEE Traps

- **Using $V = E - Ir$ during charging:**
  - **Wrong:** Assuming the terminal potential difference is always less than the EMF ($V = E - Ir$).
  - **Right:** Check the current direction inside the cell. If current enters the positive terminal (charging), use $V = E + Ir$, so $V > E$.

- **Subtracting only $mE$ instead of $2mE$ when $m$ cells are reversed in series:**
  - **Wrong:** Writing $E_{\text{eq}} = (n - m)E$ when $m$ out of $n$ cells are reversed, or reducing $r_{\text{eq}}$ as well.
  - **Right:** Each reversed cell removes its own $+E$ contribution and adds $-E$, changing the sum by $-2E$. So $E_{\text{eq}} = (n - 2m)E$, while $r_{\text{eq}} = nr$ remains unchanged.

- **Averaging EMFs directly in parallel without weighting by $1/r_i$:**
  - **Wrong:** Writing $\varepsilon_{\text{eq}} = \frac{\varepsilon_1 + \varepsilon_2}{2}$ for two different cells in parallel.
  - **Right:** Always weight each EMF by $\frac{1}{r_i}$: $\varepsilon_{\text{eq}} = \frac{\varepsilon_1/r_1 + \varepsilon_2/r_2}{1/r_1 + 1/r_2}$.

- **Choosing series when $r \gg R$ or parallel when $r \ll R$:**
  - **Wrong:** Thinking series grouping always gives more current.
  - **Right:** Series grouping helps only when $nr \ll R$; parallel grouping helps only when $mR \ll r$.

---

## Quick Check (Try It Yourself)

1. A cell of EMF $12\text{ V}$ and internal resistance $2\ \Omega$ is connected to an external resistor of $4\ \Omega$. Find the current in the circuit and the terminal potential difference across the cell.

<details>
<summary>Show Answer & Explanation</summary>

The cell is discharging through $R = 4\ \Omega$:

$$I = \frac{E}{R + r} = \frac{12}{4 + 2} = \frac{12}{6} = 2\text{ A}$$

The terminal potential difference is:

$$V = E - Ir = 12 - (2)(2) = 8\text{ V}$$

</details>

2. Ten identical cells, each of EMF $2\text{ V}$ and internal resistance $0.5\ \Omega$, are connected in series with a $5\ \Omega$ external resistor. If $2$ of the cells are connected with reversed polarity, find the current in the circuit.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 10$, $m = 2$, $E = 2\text{ V}$, $r = 0.5\ \Omega$, and $R = 5\ \Omega$.

$$E_{\text{eq}} = (n - 2m)E = (10 - 4)(2) = 12\text{ V}$$

$$r_{\text{eq}} = nr = 10 \times 0.5 = 5\ \Omega$$

$$I = \frac{E_{\text{eq}}}{nr + R} = \frac{12}{5 + 5} = 1.2\text{ A}$$

</details>

3. Sixteen identical cells, each of EMF $1.5\text{ V}$ and internal resistance $1\ \Omega$, are arranged in a mixed grouping to deliver maximum current to a $4\ \Omega$ external resistor. Find the number of rows $n$, the number of cells per row $m$, and the maximum current.

<details>
<summary>Show Answer & Explanation</summary>

Given $mn = 16$, $r = 1\ \Omega$, and $R = 4\ \Omega$. For maximum current:

$$\frac{mr}{n} = R \implies \frac{m(1)}{n} = 4 \implies m = 4n$$

Substitute into $mn = 16$:

$$(4n)n = 16 \implies n^2 = 4 \implies n = 2$$

$$m = 4(2) = 8$$

The maximum current is:

$$I_{\max} = \frac{nE}{2r} = \frac{2 \times 1.5}{2 \times 1} = 1.5\text{ A}$$

</details>

