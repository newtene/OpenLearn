# Capacitive Circuit Analysis, KVL, and Nodal Analysis

## Introduction

When you press the shutter button on a camera flash or power up an audio amplifier, energy does not trickle slowly from a battery at the last millisecond it is delivered in a rapid burst from a network of capacitors. Understanding how charge redistributes, how much energy is lost as heat, and what steady-state voltages settle across every branch is the core of **capacitive circuit analysis**.

Think of a capacitive circuit like a system of interconnected water tanks at different heights, connected by pipes with valves. When you open a valve (close a switch), water rushes from higher-pressure tanks to lower-pressure ones until the water levels equalize and during that turbulent rush, some energy is lost to friction and splashing. Once everything settles, the flow stops completely, and each tank holds a steady volume determined by its cross-sectional area (capacitance) and water level (potential).

**Prerequisites:** Before diving into this lesson, you should be comfortable with:
- The basic definition of capacitance, $q = CV$
- Series and parallel combinations of capacitors
- Electrostatic potential energy stored in a capacitor, $U = \frac{1}{2}CV^2 = \frac{q^2}{2C} = \frac{1}{2}qV$
- Basic sign conventions for potential drops across circuit elements

---

## Charging a Capacitor by a Battery to Steady State

Suppose an uncharged parallel-plate capacitor of capacitance $C$ (with plates $A$ and $B$ of area $A$ separated by distance $d$) is connected across a battery of constant emf $V$ through a switch $S$.

![Schematic diagram of a parallel-plate capacitor with plates of area A separated by distance d and electric field E between them](assets/parallel-plate-capacitor.webp)
*Figure: Schematic of a parallel-plate capacitor showing two plates of area A separated by distance d carrying opposite charges ±Q with a uniform electric field E between them.*

When the switch is closed, the battery creates an electric potential difference across the conducting wires. Free electrons move from plate $A$ through the battery to plate $B$. As a result:
- Plate $A$ acquires a positive charge $+q$, and plate $B$ acquires an equal and opposite negative charge $-q$.
- **Inner-surface charge residence:** These charges reside *only* on the inner facing surfaces of plates $A$ and $B$. The outer surfaces carry no charge because the overall net charge of the parallel-plate capacitor system remains zero.

As charge accumulates on the plates, the uniform electric field $E$ between them grows, building up a potential difference across the plates:

$$
V_A - V_B = Ed
$$

Because the connecting wires have negligible resistance, charge flows very rapidly. The potential difference across the capacitor keeps increasing until it becomes equal to the potential difference $V$ across the battery terminals. At that instant, no further charge can flow, and **the current in the circuit becomes zero**. The capacitor has reached its **steady state**, with final charge magnitude:

$$
q = CV
$$

### What If the Capacitor Is Already Charged?

If a capacitor already carries an initial charge $q_0$ (with initial potential difference $V_0 = \frac{q_0}{C}$) and is connected to a battery of emf $V_{\text{battery}}$ (positive plate to positive terminal), two cases arise:

1. **Case 1 ($V_0 < V_{\text{battery}}$):** Charge flows *from* the battery *to* the capacitor until the final charge increases to $q_f = C V_{\text{battery}}$ ($q_f > q_0$). The extra charge supplied by the battery is $\Delta q = q_f - q_0$.
2. **Case 2 ($V_0 > V_{\text{battery}}$):** Charge flows *from* the capacitor *into* the battery until the potential difference across the capacitor drops to $V_{\text{battery}}$. The final charge decreases to $q_f = C V_{\text{battery}}$ ($q_f < q_0$), and the charge that flows back into the battery is $\Delta q = q_0 - q_f$.

---

## Heat Loss in Charging and Reconnection

Why is energy lost as heat even when the connecting wires have negligible resistance? During the rapid transfer of charge, free electrons in the conducting wires accelerate and gain kinetic energy. Once the steady state is reached, all charges come to rest so the kinetic energy attained by those free electrons is dissipated to the surroundings in the form of heat radiation.

![Circuit diagram of two capacitors connected in parallel through an open switch](assets/two-capacitor-reconnection.webp)
*Figure: Circuit diagram of two identical capacitors C connected through an open switch, illustrating charge redistribution and energy loss as heat when an initially charged capacitor is reconnected.*

Let us track the energy budget when an **initially uncharged** capacitor $C$ is charged by a battery of emf $V$:

### Work Done by the Battery

When the switch is closed, a total charge $q = CV$ flows through the battery from its negative terminal to its positive terminal. The work done by the battery is:

$$
W_{\text{batt}} = qV = (CV)V = CV^2
$$

### Energy Stored in the Capacitor

In the steady state, the potential difference across the capacitor is $V$ and its stored electrostatic field energy is:

$$
\Delta U = U_f - U_i = \frac{1}{2}CV^2 - 0 = \frac{1}{2}CV^2
$$

### Heat Produced

By energy conservation, the work done by the battery equals the sum of the increase in stored electrostatic energy and the heat dissipated:

$$
W_{\text{batt}} = \Delta U + \text{Heat}
$$

Solving for the heat produced $H$:

$$
H = W_{\text{batt}} - \Delta U = CV^2 - \frac{1}{2}CV^2 = \frac{1}{2}CV^2
$$

Notice a remarkable result: whenever an initially uncharged capacitor (or any network of initially uncharged capacitors) is charged by a constant-voltage battery, **exactly half** of the energy supplied by the battery is stored as electrostatic energy, and **exactly half** is dissipated as heat!

---

## Worked Example: Reconnecting a Charged Capacitor Across Another Battery

### Example 1: Reconnecting a $200\ \mu\text{F}$ Capacitor Charged to $20\text{ V}$ Across a $10\text{ V}$ Battery

A capacitor of capacitance $200\ \mu\text{F}$ is charged to a potential difference of $20\text{ V}$. The charging battery is disconnected, and the capacitor is connected to another battery of emf $10\text{ V}$ with the positive plate of the capacitor joined to the positive terminal of the battery. Find:
1. The charges on the capacitor before and after reconnection in steady state.
2. The net charge flown through the $10\text{ V}$ battery.
3. Whether work is done *by* the battery or *on* the battery, and its magnitude.
4. The decrease in electrostatic field energy.
5. The heat developed during the flow of charge after reconnection.

**Idea / Strategy:** Because the capacitor starts at a higher potential ($20\text{ V}$) than the new battery ($10\text{ V}$) with matching polarities, this is Case 2: charge will flow *into* the positive terminal of the $10\text{ V}$ battery until the capacitor voltage drops to $10\text{ V}$. Apply $W_{\text{batt}} = \Delta U + H$ carefully with signs.

**Step 1: Charges before and after reconnection**

Before reconnection ($V_1 = 20\text{ V}$):

$$
Q_1 = C V_1 = (200\ \mu\text{F})(20\text{ V}) = 4000\ \mu\text{C}
$$

After reconnection in steady state ($V_2 = 10\text{ V}$):

$$
Q_2 = C V_2 = (200\ \mu\text{F})(10\text{ V}) = 2000\ \mu\text{C}
$$

**Step 2: Net charge flown through the $10\text{ V}$ battery**

Since the charge on the positive plate drops from $4000\ \mu\text{C}$ to $2000\ \mu\text{C}$, the net charge that flows out of the positive plate and into the positive terminal of the $10\text{ V}$ battery is:

$$
\Delta q = Q_1 - Q_2 = 4000\ \mu\text{C} - 2000\ \mu\text{C} = 2000\ \mu\text{C}
$$

**Step 3: Work done on or by the battery**

Because positive charge $\Delta q = 2000\ \mu\text{C}$ enters the positive terminal of the $10\text{ V}$ battery and leaves its negative terminal (the battery is being *charged*), **work is done on the battery** (equivalently, the work done *by* the battery is negative):

$$
W_{\text{batt}} = -\Delta q \cdot V_2 = -(2000 \times 10^{-6}\text{ C})(10\text{ V}) = -20\text{ mJ}
$$

The magnitude of work done on the battery is $20\text{ mJ}$.

**Step 4: Decrease in electrostatic field energy**

$$
\text{Decrease in energy} = U_i - U_f = \frac{1}{2}C V_1^2 - \frac{1}{2}C V_2^2
$$

$$
U_i - U_f = \frac{1}{2}(200 \times 10^{-6})(20)^2 - \frac{1}{2}(200 \times 10^{-6})(10)^2 = 40\text{ mJ} - 10\text{ mJ} = 30\text{ mJ}
$$

Thus, the change in field energy is $\Delta U = U_f - U_i = -30\text{ mJ}$.

**Step 5: Heat developed**

Using $W_{\text{batt}} = \Delta U + \Delta H$:

$$
-20\text{ mJ} = -30\text{ mJ} + \Delta H \implies \Delta H = 10\text{ mJ}
$$

---

## Kirchhoff's Voltage Law (KVL) in Single-Loop Capacitive Circuits

When a single-loop circuit (with zero resistance, $R = 0$) contains initially charged capacitors, multiple batteries, and switches, simple series-parallel formulas cannot be used directly. Instead, we use the **KVL (or Charge Flow) Method**:

![Diagram illustrating Kirchhoff's voltage law around a closed circuit loop](content/jee/physics/current-electricity/assets/kirchhoff-voltage-law.webp)
*Figure: Closed-loop circuit diagram illustrating Kirchhoff's voltage law, where the algebraic sum of potential rises and drops around a single loop equals zero.*

1. **Identify initial charges:** For every capacitor with initial voltage $V_0$, write its initial plate charges $\pm C V_0$ with the correct signs.
2. **Assume a loop charge flow $q$:** After the switch closes, let a charge $q$ circulate around the loop (clockwise or anticlockwise). Update the charge on every capacitor plate by adding or subtracting $q$ according to the flow direction.
3. **Apply KVL around the closed loop:** Start at any point of potential $V$, walk around the loop (clockwise or anticlockwise), add the potential changes across every battery and capacitor, and return to $V$. Set the algebraic sum of potential changes to zero:
   - Moving from the negative to the positive terminal of a battery of emf $E$: $+E$ (and $-E$ from positive to negative).
   - Moving from the negative to the positive plate of a capacitor carrying charge $Q$: $+\frac{Q}{C}$ (and $-\frac{Q}{C}$ from positive to negative).

### Example 2: Two Initially Charged Capacitors and Two Batteries in a Single Loop

Two capacitors of capacitances $4\ \mu\text{F}$ and $8\ \mu\text{F}$ are initially charged to $20\text{ V}$ and $5\text{ V}$ respectively. They are connected in a single loop with two batteries of $10\text{ V}$ and $20\text{ V}$ and a switch $S$. Initially, the $4\ \mu\text{F}$ capacitor has $+80\ \mu\text{C}$ on its left plate and $-80\ \mu\text{C}$ on its right plate, while the $8\ \mu\text{F}$ capacitor has $+40\ \mu\text{C}$ on its left plate and $-40\ \mu\text{C}$ on its right plate. On closing the switch, a charge $q$ flows through the circuit in the anticlockwise direction until steady state is reached, leaving final charges $+(80 - q)\ \mu\text{C}$ and $-(80 - q)\ \mu\text{C}$ on the $4\ \mu\text{F}$ capacitor and $+(40 + q)\ \mu\text{C}$ and $-(40 + q)\ \mu\text{C}$ on the $8\ \mu\text{F}$ capacitor. Find the charge $q$ flown.

**Idea / Strategy:** Track the redistributed charge on each plate for an anticlockwise flow $q$, then write a single KVL loop equation starting and ending at a reference point $A$ of potential $V$.

**Step 1: Set up the KVL equation**

Starting from point $A$ at potential $V$ and traversing the loop in the direction of the potential drops/rises:

$$
V - 10 - \frac{40 + q}{8} + 20 + \frac{80 - q}{4} = V
$$

**Step 2: Solve for $q$**

Cancel $V$ from both sides and combine the battery emfs ($-10 + 20 = +10$):

$$
10 - \frac{40 + q}{8} + \frac{80 - q}{4} = 0
$$

Multiply through by $8$:

$$
80 - (40 + q) + 2(80 - q) = 0
$$

$$
80 - 40 - q + 160 - 2q = 0
$$

$$
200 - 3q = 0 \implies q = \frac{200}{3}\ \mu\text{C}
$$

**Step 3: Find the final steady-state charges**

- Charge on the $4\ \mu\text{F}$ capacitor: $80 - \frac{200}{3} = \frac{40}{3}\ \mu\text{C}$
- Charge on the $8\ \mu\text{F}$ capacitor: $40 + \frac{200}{3} = \frac{320}{3}\ \mu\text{C}$

### Example 3: Three-Capacitor Loop ($1.5\ \mu\text{F}$, $2\ \mu\text{F}$, $3\ \mu\text{F}$)

Two capacitors $A$ and $B$ with capacitances $3\ \mu\text{F}$ and $2\ \mu\text{F}$ are charged to potential differences of $100\text{ V}$ and $180\text{ V}$ respectively, with the upper plate of $A$ positive and the upper plate of $B$ negative. An uncharged $1.5\ \mu\text{F}$ capacitor $C$ with lead wires is connected across the free ends to complete the single loop. Find the charge $q$ that flows and the final charges on all three capacitors.

**Idea / Strategy:** Calculate the initial charges on $A$ and $B$, let a charge $q$ circulate around the loop once $C$ is connected, and apply KVL around the closed loop.

**Step 1: Compute initial charges**

- Initial charge on $B$ ($2\ \mu\text{F}$ at $150\text{ V}$? Wait let's check the initial voltages carefully: $2\ \mu\text{F}$ charged to $150\text{ V}$ gives $Q_B = 2 \times 150 = 300\ \mu\text{C}$, and $3\ \mu\text{F}$ charged to $120\text{ V}$ gives $Q_A = 3 \times 120 = 360\ \mu\text{C}$, while $C = 1.5\ \mu\text{F}$ is initially uncharged with $Q_C = 0$).

*(Note: Let $q$ be the charge flowing through the $1.5\ \mu\text{F}$ capacitor during redistribution so that $C$ acquires charge $q$, the $2\ \mu\text{F}$ capacitor retains $300 - q$, and the $3\ \mu\text{F}$ capacitor retains $360 - q$.)*

**Step 2: Apply KVL around the loop from point $A$**

$$
V_A + \frac{300 - q}{2} - \frac{q}{1.5} + \frac{360 - q}{3} = V_A
$$

**Step 3: Solve for $q$**

Multiply every term by $6$:

$$
3(300 - q) - 4q + 2(360 - q) = 0
$$

$$
900 - 3q - 4q + 720 - 2q = 0
$$

$$
1620 - 9q = 0 \implies q = 180\ \mu\text{C}
$$

**Step 4: Final charges on the three capacitors**

- Charge on $1.5\ \mu\text{F}$ capacitor: $q = 180\ \mu\text{C}$
- Charge on $2\ \mu\text{F}$ capacitor: $300 - 180 = 120\ \mu\text{C}$
- Charge on $3\ \mu\text{F}$ capacitor: $360 - 180 = 180\ \mu\text{C}$

---

## Nodal Analysis: The 3-Step Method

Many capacitive networks are **mixed combinations** neither purely series nor purely parallel or contain multiple batteries in different branches. **Nodal Analysis** handles all such circuits systematically.

![Schematic diagram of a mixed series-parallel network of capacitors](assets/capacitor-network-nodal.webp)
*Figure: Mixed series-parallel network of capacitors illustrating how isolated internal nodes connect multiple capacitor plates for nodal charge-conservation analysis.*

**What is a node?** In a capacitive circuit, a **node** is an isolated conducting region (island) where two or more capacitor plates are connected together without any direct conducting path to a battery terminal. Because the node is electrically isolated, charge can only be redistributed among the plates belonging to that node **total charge on an isolated node is always conserved**.

```mermaid
flowchart TD
    A["Step 1: Identify Isolated Nodes"] --> B["Step 2: Distribute Potentials (0 V reference, unknown x, y, ...)"]
    B --> C["Step 3: Apply Charge Conservation at Each Node"]
    C --> D["Solve for Unknown Node Potential(s) and Charges"]
```

*Figure: The three-step Nodal Analysis workflow for capacitive circuits.*

### Step I: Identify the Nodes of the Circuit

Locate every isolated junction where two or more capacitor plates meet. For example, in a circuit where $C_1$ and $C_2$ are connected in parallel and this pair is in series with $C_3$ across a battery $V$, the junction $M$ between the right plates of $C_1, C_2$ and the left plate of $C_3$ forms a single isolated node.

### Step II: Distribute Potentials in the Circuit

Start by assigning $0\text{ V}$ as the reference potential at the negative terminal of the battery. The positive terminal is then at potential $+V$. Every wire directly connected to the negative terminal is at $0\text{ V}$, and every wire directly connected to the positive terminal is at $V$. For each isolated node whose potential is unknown (such as junction $M$), assign a variable potential $x$ (or $x, y, z$ if there are multiple isolated nodes).

### Step III: Write Nodal Equations Using Charge Conservation

Because charges on an isolated node can only be induced by redistribution, the algebraic sum of charges on all plates connected to that node must remain conserved:
- If all capacitors at the node are **initially uncharged**, the net charge on the node remains $0$.
- If the capacitors are **initially charged**, the sum of charges on the node's plates equals the initial sum of charges before the switch was closed.

Using $q = C(V_{\text{high}} - V_{\text{low}})$ for each capacitor connected to the node, write the conservation equation and solve for $x$.

### Example 4: Nodal Analysis on $4\ \mu\text{F}$ and $3\ \mu\text{F}$ in Parallel, in Series with $5\ \mu\text{F}$ at $20\text{ V}$

Two uncharged capacitors of $4\ \mu\text{F}$ and $3\ \mu\text{F}$ are connected in parallel between terminal $A$ and node $M$. This parallel group is connected in series with an uncharged $5\ \mu\text{F}$ capacitor between node $M$ and terminal $B$. A $20\text{ V}$ battery is connected across $A$ (positive) and $B$ (negative) through a switch $S$. Using Nodal Analysis, find the node potential $x$, the charge on each capacitor, and the equivalent capacitance $C_{\text{eq}}$ across $AB$.

**Idea / Strategy:** Follow the 3-step Nodal Analysis method: identify node $M$, set $V_B = 0\text{ V}$, $V_A = 20\text{ V}$, and $V_M = x$, then enforce zero net charge at node $M$.

**Step 1: Identify the node**

Junction $M$ connects the right plates of the $4\ \mu\text{F}$ and $3\ \mu\text{F}$ capacitors to the left plate of the $5\ \mu\text{F}$ capacitor. It is an isolated node.

**Step 2: Distribute potentials**

- Negative terminal of the $20\text{ V}$ battery (terminal $B$): $0\text{ V}$
- Positive terminal of the $20\text{ V}$ battery (terminal $A$): $20\text{ V}$
- Isolated node $M$: unknown potential $x$

**Step 3: Write the charge expressions and apply charge conservation**

Let $q_1$, $q_2$, and $q_3$ be the charges on the $4\ \mu\text{F}$, $3\ \mu\text{F}$, and $5\ \mu\text{F}$ capacitors respectively:

$$
q_1 = 4(20 - x)\ \mu\text{C}
$$

$$
q_2 = 3(20 - x)\ \mu\text{C}
$$

$$
q_3 = 5(x - 0) = 5x\ \mu\text{C}
$$

At node $M$, the plate of $5\ \mu\text{F}$ has charge $+q_3$, while the facing plates of $4\ \mu\text{F}$ and $3\ \mu\text{F}$ have charges $-q_1$ and $-q_2$. Since all capacitors were initially uncharged, the net charge on node $M$ is zero:

$$
q_3 - q_1 - q_2 = 0
$$

Substitute $q_1, q_2, q_3$:

$$
5x - 4(20 - x) - 3(20 - x) = 0
$$

$$
5x - 80 + 4x - 60 + 3x = 0
$$

$$
12x = 140 \implies x = \frac{140}{12} = \frac{35}{3}\text{ V}
$$

**Step 4: Find the total charge flown and equivalent capacitance**

The total charge $\Delta q_0$ supplied by the $20\text{ V}$ battery is:

$$
\Delta q_0 = q_1 + q_2 = q_3 = 5 \times \frac{35}{3} = \frac{175}{3}\ \mu\text{C}
$$

The individual charges are $q_1 = 4\left(20 - \frac{35}{3}\right) = \frac{100}{3}\ \mu\text{C}$, $q_2 = 3\left(20 - \frac{35}{3}\right) = 25\ \mu\text{C}$, and $q_3 = \frac{175}{3}\ \mu\text{C}$.

Therefore, the equivalent capacitance across $AB$ is:

$$
C_{\text{eq}} = \frac{\Delta q_0}{V_{\text{battery}}} = \frac{175/3}{20} = \frac{35}{12}\ \mu\text{F}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Steady-state charge | $q = CV$ | Charge on inner plate surfaces ($\text{C}$ or $\mu\text{C}$); current $I = 0$ |
| Capacitor potential difference | $V_A - V_B = Ed$ | Uniform electric field $E$ across separation $d$ ($\text{V}$) |
| Work done by battery | $W_{\text{batt}} = \Delta q \cdot V$ | Positive if charge leaves $+$ terminal, negative if charge enters $+$ terminal ($\text{J}$ or $\text{mJ}$) |
| Stored electrostatic energy | $U = \frac{1}{2}CV^2 = \frac{q^2}{2C}$ | Energy in electric field between plates ($\text{J}$ or $\mu\text{J}$) |
| Energy–heat balance | $W_{\text{batt}} = \Delta U + H$ | $H = \frac{1}{2}CV^2$ when charging from uncharged state ($\text{J}$ or $\text{mJ}$) |
| Nodal charge conservation | $\sum q_{\text{node, final}} = \sum q_{\text{node, initial}}$ | Total charge on an isolated node is conserved; $0$ if initially uncharged |
| Equivalent capacitance | $C_{\text{eq}} = \frac{\Delta q_0}{V_{\text{battery}}}$ | Ratio of total charge drawn from battery to battery voltage ($\text{F}$ or $\mu\text{F}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting the sign of $W_{\text{batt}}$ when a capacitor discharges into a battery:**
   - **Wrong:** Writing $W_{\text{batt}} = +\Delta q \cdot V$ whenever charge $\Delta q$ flows through a battery, even when a higher-voltage capacitor pushes charge *into* the battery's positive terminal.
   - **Right:** If positive charge enters the positive terminal, the battery is being charged, so work is done *on* the battery and $W_{\text{batt}} = -\Delta q \cdot V$. Using the wrong sign makes the heat $H = W_{\text{batt}} - \Delta U$ completely wrong!

2. **Assuming $H = \frac{1}{2}C(V_1 - V_2)^2$ or $\frac{1}{2}\Delta U$ blindly during reconnection:**
   - **Wrong:** Assuming half the battery work is always lost as heat even when capacitors are *initially charged*.
   - **Right:** The "50% stored, 50% heat" rule holds *only* when all capacitors are initially uncharged. When capacitors have initial charge, always compute $W_{\text{batt}}$ and $\Delta U = U_f - U_i$ separately and find $H = W_{\text{batt}} - \Delta U$.

3. **Mixing up capacitor plate polarities in KVL:**
   - **Wrong:** Writing $+\frac{q}{C}$ without checking which plate has $+q$ and which has $-q$ after charge $q$ flows.
   - **Right:** Explicitly label every plate with its initial charge and the added/subtracted $\pm q$ before writing the KVL loop equation, and verify that the two plates of each capacitor always carry equal and opposite charges.

4. **Applying charge conservation at a node connected to a battery:**
   - **Wrong:** Setting the sum of charges equal to zero at a junction that is directly wired to a battery terminal.
   - **Right:** Charge conservation ($\sum q_{\text{node}} = \text{const}$) applies **only** to *isolated* nodes islands of capacitor plates with no conducting path to any battery.

---

## Quick Check (Try It Yourself)

**Question 1:** Three initially uncharged capacitors of capacitances $2\ \mu\text{F}$, $3\ \mu\text{F}$, and $6\ \mu\text{F}$ are connected in series across a $30\text{ V}$ battery. Find the charge flown through the battery and the total heat produced in the circuit.

<details>
<summary>Show Answer & Explanation</summary>

First, find the equivalent capacitance in series:

$$\frac{1}{C_{\text{eq}}} = \frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3 + 2 + 1}{6} = 1 \implies C_{\text{eq}} = 1\ \mu\text{F}$$

The charge flown through the battery is:

$$Q = C_{\text{eq}} V = (1\ \mu\text{F})(30\text{ V}) = 30\ \mu\text{C}$$

Since all capacitors are initially uncharged, half the battery work is stored and half is dissipated as heat:

$$W_{\text{batt}} = QV = (30\ \mu\text{C})(30\text{ V}) = 900\ \mu\text{J}$$

$$U_{\text{total}} = \frac{1}{2} C_{\text{eq}} V^2 = 450\ \mu\text{J}$$

$$H = W_{\text{batt}} - U_{\text{total}} = 900\ \mu\text{J} - 450\ \mu\text{J} = 450\ \mu\text{J}$$

</details>

**Question 2:** Three uncharged capacitors of capacitances $C_1 = 1\ \mu\text{F}$, $C_2 = 2\ \mu\text{F}$, and $C_3 = 3\ \mu\text{F}$ meet at a central isolated node $O$. Their outer terminals $A$, $B$, and $D$ are held at potentials $V_A = 10\text{ V}$, $V_B = 25\text{ V}$, and $V_D = 20\text{ V}$ respectively. Determine the potential $V_O$ at node $O$.

<details>
<summary>Show Answer & Explanation</summary>

Since the capacitors are initially uncharged, the net charge on the isolated node $O$ must remain zero:

$$C_1(V_O - V_A) + C_2(V_O - V_B) + C_3(V_O - V_D) = 0$$

Solving for $V_O$:

$$V_O = \frac{V_A C_1 + V_B C_2 + V_D C_3}{C_1 + C_2 + C_3} = \frac{10(1) + 25(2) + 20(3)}{1 + 2 + 3} = \frac{10 + 50 + 60}{6} = \frac{120}{6} = 20\text{ V}$$

</details>

**Question 3:** Two capacitors of capacitances $1\ \mu\text{F}$ and $2\ \mu\text{F}$ are charged to potential differences $20\text{ V}$ and $15\text{ V}$ respectively (with $+20\ \mu\text{C}$ on plate $A$, $-20\ \mu\text{C}$ on $B$, $+30\ \mu\text{C}$ on $C$, and $-30\ \mu\text{C}$ on $D$). Terminals $B$ and $C$ are connected together, terminal $A$ is connected to the positive terminal of a $30\text{ V}$ battery, and terminal $D$ is connected to its negative terminal. Find the charge $q$ that flows out of the positive terminal of the $30\text{ V}$ battery.

<details>
<summary>Show Answer & Explanation</summary>

When charge $q$ leaves the positive terminal of the $30\text{ V}$ battery, the charges on the $1\ \mu\text{F}$ and $2\ \mu\text{F}$ capacitors become $(20 + q)\ \mu\text{C}$ and $(30 + q)\ \mu\text{C}$ respectively. Applying KVL around the single loop:

$$-\frac{20 + q}{1} - \frac{30 + q}{2} + 30 = 0$$

Multiply by $2$:

$$-40 - 2q - 30 - q + 60 = 0$$

$$-10 - 3q = 0 \implies q = -\frac{10}{3}\ \mu\text{C}$$

The negative sign indicates that $\frac{10}{3}\ \mu\text{C}$ actually flows *into* the positive terminal of the $30\text{ V}$ battery.

</details>

