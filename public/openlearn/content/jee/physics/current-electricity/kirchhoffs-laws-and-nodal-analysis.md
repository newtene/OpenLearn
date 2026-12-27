## Introduction

Simple circuits with one battery and a few resistors in series or parallel can be solved just by combining resistances. Real electrical networks such as power grids, multi-battery chargers, or bridge circuits have multiple loops and junctions where resistors are neither purely in series nor purely in parallel. **Kirchhoff's Laws** give us a universal toolkit to find the potential difference and current in every branch of any complicated network.

Think of electric current flowing through wires like water flowing through a network of pipes, or cars moving through city intersections:
- At any intersection, the number of cars entering per minute must equal the number of cars leaving per minute cars do not pile up or vanish at the crossroads.
- If you drive around any closed city block and return to your exact starting altitude, your net change in elevation must be zero every uphill climb is balanced by downhill drops.

**Prerequisites:** Before starting, you should be comfortable with Ohm's Law ($V = I R$), the idea of electric potential ($V$) and electromotive force (e.m.f., $E$), and basic linear algebra (solving one or two linear equations).

---

## Kirchhoff's First Law (Junction Rule / KCL)

### Physical Intuition and Statement

Charge cannot accumulate at a single point (a junction) in a steady-state circuit, nor can it be created or destroyed there. Whatever charge flows into a junction every second must flow right back out.

**Kirchhoff's First Law** (also called the **Junction Rule** or **Kirchhoff's Current Law, KCL**) states:

> In an electric circuit, the algebraic sum of the currents meeting at any junction in the circuit is zero.

Equivalently, the sum of the currents entering the junction equals the sum of the currents leaving the junction.

$$
\sum i = 0
$$

For a junction where currents $i_1$ and $i_5$ enter, while $i_2$, $i_3$, and $i_4$ leave:

$$
i_1 - i_2 - i_3 - i_4 + i_5 = 0 \implies i_1 + i_5 = i_2 + i_3 + i_4
$$

**Fundamental Principle:** Kirchhoff's First Law is based on the **law of conservation of charge**.

---

## Relative Potential (Nodal) Analysis

### Why Choose a Reference Point?

In any circuit, only *differences* in electric potential determine current flow. Just as we measure mountain heights relative to sea level ($0\text{ m}$), it is convenient to choose one point in the circuit as a **reference point** (also called the **common point**) and assign its potential as $0\text{ V}$. All other potentials in the circuit are then measured relative to this point.

```mermaid
flowchart TD
    A["1. Choose a reference point (common point) and set V = 0 V"] --> B["2. Assign known potentials across cells and unknown variables (x, y, ...) at junctions"]
    B --> C["3. Write KCL equation at each unknown junction (sum of outgoing currents = 0)"]
    C --> D["4. Solve the algebraic equation(s) for x, y, ..."]
    D --> E["5. Calculate branch currents using Ohm's Law: I = (V_high - V_low) / R"]
```

### Step-by-Step Method

1. Pick a convenient wire or node (often the bottom rail or negative terminal of a battery) and assign it $0\text{ V}$.
2. Move across ideal cells to label known potentials at intermediate points, and assign unknown variable potentials ($x, y, z, \dots$) to junctions whose potentials are not yet known.
3. Apply KCL at each unknown junction: write the algebraic sum of currents leaving (or entering) the junction as zero. For a resistor $R$ connecting a junction at potential $x$ to a point at potential $V_0$, the current leaving the junction is $\frac{x - V_0}{R}$.
4. Solve for $x$, then find every branch current from the potential differences.

---

## Kirchhoff's Second Law (Loop Rule / KVL)

![Diagram of Kirchhoff's Voltage Law illustrating potential rises and drops around a closed circuit loop](assets/kirchhoff-voltage-law.webp)
*Figure: Kirchhoff's Voltage Law around a closed circuit loop, illustrating how potential rises and drops sum to zero.*

### Physical Intuition and Statement

When a unit positive charge travels around any closed path in a circuit and returns to its starting point, its net change in electric potential energy per unit charge must be zero. Any energy supplied by batteries must be completely accounted for by potential drops across resistors and other elements.

**Kirchhoff's Second Law** (also called the **Loop Rule** or **Kirchhoff's Voltage Law, KVL**) states:

> In any closed circuit (loop), the algebraic sum of e.m.f.s and the algebraic sum of potential drops is zero.

$$
\sum I R + \sum E = 0
$$

**Fundamental Principle:** Kirchhoff's Second Law is based on the **law of conservation of energy**.

### Sign Conventions for Traversing a Loop

Choose a direction to walk around the closed loop (clockwise or anticlockwise) and apply these rules consistently as you cross each element:

| Element | Direction of Traversal | Potential Change | Sign in Loop Equation |
| :--- | :--- | :--- | :--- |
| Cell (e.m.f. $E$) | Negative terminal to positive terminal (inside the cell) | Potential rises by $E$ | $+E$ |
| Cell (e.m.f. $E$) | Positive terminal to negative terminal (inside the cell) | Potential drops by $E$ | $-E$ |
| Resistor ($R$) | Along the assumed direction of current $I$ | Potential drops by $I R$ | $-I R$ |
| Resistor ($R$) | Opposite to the assumed direction of current $I$ | Potential rises by $I R$ | $+I R$ |

---

## Progressive Worked Examples

### Example 1: 3-Branch Circuit Using Nodal Analysis

Consider a circuit with a common bottom rail $A - B - C$ and an upper junction $E$ connected by three parallel branches:
- **Left branch ($A \to F \to E$):** From $A$, a $10\text{ V}$ cell rises from negative to positive terminal to point $F$, followed by a $1\,\Omega$ resistor from $F$ to $E$.
- **Middle branch ($B \to E$):** From $B$, a $30\text{ V}$ cell rises from negative to positive terminal, followed by a $2\,\Omega$ resistor up to $E$.
- **Right branch ($E \to D \to C$):** From $E$, a $2\,\Omega$ resistor connects to $D$, and a $14\text{ V}$ cell connects $D$ to $C$ with its negative terminal at $D$ and positive terminal at $C$.

Find the potential at junction $E$ and the current in each branch.

**Idea / Strategy:** Assign $0\text{ V}$ to the common bottom rail $A - B - C$, express the potentials at $F$, above the $30\text{ V}$ cell, and at $D$, then apply KCL at junction $E$.

### Step 1: Assign Reference and Node Potentials

Set the bottom rail $A, B, C$ at $0\text{ V}$.
- Moving up from $A$ ($0\text{ V}$) through the $10\text{ V}$ cell (negative to positive), the potential at $F$ is $+10\text{ V}$.
- Moving up from $B$ ($0\text{ V}$) through the $30\text{ V}$ cell (negative to positive), the potential just below the $2\,\Omega$ resistor is $+30\text{ V}$.
- Moving up from $C$ ($0\text{ V}$) through the $14\text{ V}$ cell (positive to negative), the potential at $D$ is $-14\text{ V}$.
- Let the potential at junction $E$ be $x$.

### Step 2: Apply KCL at Junction $E$

Writing the sum of currents leaving junction $E$ as zero:

$$
\frac{x - 10}{1} + \frac{x - 30}{2} + \frac{x - (-14)}{2} = 0
$$

$$
\frac{x - 10}{1} + \frac{x - 30}{2} + \frac{x + 14}{2} = 0
$$

Multiply the entire equation by $2$ to clear denominators:

$$
2(x - 10) + (x - 30) + (x + 14) = 0
$$

$$
2x - 20 + x - 30 + x + 14 = 0
$$

$$
4x - 36 = 0 \implies 4x = 36 \implies x = 9\text{ V}
$$

### Step 3: Calculate Branch Currents

Using the potential difference across each resistor:

- **Current in $EF$:**

$$
I_{EF} = \frac{10 - 9}{1} = 1\text{ A} \quad (\text{from } F \text{ to } E)
$$

- **Current in $BE$:**

$$
I_{BE} = \frac{30 - 9}{2} = 10.5\text{ A} \quad (\text{from } B \text{ to } E)
$$

- **Current in $DE$:**

$$
I_{DE} = \frac{9 - (-14)}{2} = \frac{23}{2} = 11.5\text{ A} \quad (\text{from } E \text{ to } D)
$$

Notice that $1\text{ A} + 10.5\text{ A} = 11.5\text{ A}$, confirming that the total current entering $E$ equals the current leaving $E$.

---

### Example 2: 4-Branch Junction Potential

Four branches meet at a central junction $A$ of unknown potential $x$:
- **Branch 1:** Connects $A$ through a $1\,\Omega$ resistor and a $20\text{ V}$ cell (adding to a $+10\text{ V}$ terminal, giving an effective end potential of $+30\text{ V}$).
- **Branch 2:** Connects $A$ through a $2\,\Omega$ resistor and a $15\text{ V}$ cell (adding to a $+20\text{ V}$ terminal, giving an effective end potential of $+35\text{ V}$).
- **Branch 3:** Connects $A$ through a $2\,\Omega$ resistor and a $5\text{ V}$ cell to a $-50\text{ V}$ terminal (giving an effective end potential of $-45\text{ V}$).
- **Branch 4:** Connects $A$ through a $1\,\Omega$ resistor to a $-30\text{ V}$ terminal.

Find the potential at point $A$.

**Idea / Strategy:** Sum all four currents leaving junction $A$ and set the total equal to zero using KCL.

### Step 1: Write the KCL Equation at Junction $A$

Let the potential at $A$ be $x$. Applying Kirchhoff's Current Law at junction $A$:

$$
\frac{x - 20 - 10}{1} + \frac{x - 15 - 20}{2} + \frac{x + 45}{2} + \frac{x + 30}{1} = 0
$$

### Step 2: Solve for $x$

Combine all terms over a common denominator of $2$:

$$
\frac{2x - 60 + x - 35 + x + 45 + 2x + 60}{2} = 0
$$

Simplify the numerator:

$$
6x + 10 = 0 \implies x = -\frac{10}{6} = -\frac{5}{3}\text{ V}
$$

Thus, the potential at point $A$ is $-\frac{5}{3}\text{ V}$.

---

### Example 3: Single-Loop Potential Difference Between $P$ and $Q$

In a single closed loop, the upper path from $P$ to $Q$ contains a $1\,\Omega$ resistor, an $8\text{ V}$ cell (oriented with its negative terminal toward $P$ and positive terminal toward the right), a $12\text{ V}$ cell (oriented with its positive terminal toward the left and negative terminal toward $Q$), and a $2\,\Omega$ resistor. The lower return path from $Q$ back to $P$ contains a single $9\,\Omega$ resistor. A current $I$ flows anticlockwise (from $P$ down through the $9\,\Omega$ resistor to $Q$, then leftwards through the upper branch back to $P$). Calculate the potential difference between points $P$ and $Q$.

**Idea / Strategy:** Apply KVL around the closed loop to find the current $I$, then track the potential from $P$ to $Q$ to obtain $V_P - V_Q$.

### Step 1: Find the Loop Current $I$ Using KVL

Traverse the loop **clockwise** starting from $P$ (moving opposite to the anticlockwise current $I$):

$$
+I(1) + 8 - 12 + I(2) + I(9) = 0
$$

$$
12 I - 4 = 0 \implies I = \frac{4}{12} = \frac{1}{3}\text{ A}
$$

### Step 2: Find the Potential Difference $V_P - V_Q$

Moving along the upper branch from $P$ to $Q$:

$$
V_P + I + 8 - 12 + 2I = V_Q
$$

$$
V_P - V_Q = 4 - 3I = 4 - 3\left(\frac{1}{3}\right) = 3\text{ V}
$$

Alternatively, looking directly at the lower $9\,\Omega$ branch where current $I$ flows from $P$ to $Q$:

$$
V_P - V_Q = 9 \times \frac{1}{3} = 3\text{ V}
$$

---

### Example 4: Two-Mesh KVL Calculation

Two separate rectangular loops are connected by a single top wire containing a $4\text{ V}$ cell (positive terminal on the left, negative terminal on the right):
- **Left mesh:** Contains a $2\text{ V}$ cell at the top (negative on the left, positive on the right), a $2\,\Omega$ resistor on the left, and a $3\,\Omega$ resistor on the right. Current $I_1$ circulates clockwise (flowing downward through the $3\,\Omega$ resistor). Point $A$ is at the bottom-right corner of this mesh (below the $3\,\Omega$ resistor).
- **Right mesh:** Contains a $4\text{ V}$ cell at the top (positive on the left, negative on the right), a $3\,\Omega$ resistor on the left, and a $5\,\Omega$ resistor on the right. Current $I_2$ circulates anticlockwise (flowing downward through the $3\,\Omega$ resistor). Point $B$ is at the bottom-left corner of this mesh (below the $3\,\Omega$ resistor).

Calculate the potential difference $V_A - V_B$.

**Idea / Strategy:** Because the two meshes are joined by only a single connecting wire, no current flows through that bridge wire; we can apply KVL independently to each mesh to find $I_1$ and $I_2$, and then walk from $A$ to $B$ to find $V_A - V_B$.

### Step 1: Apply KVL to the Left Mesh

Moving clockwise in the direction of $I_1$:

$$
2 - 3 I_1 - 2 I_1 = 0
$$

$$
5 I_1 = 2 \implies I_1 = 0.4\text{ A}
$$

### Step 2: Apply KVL to the Right Mesh

Moving anticlockwise in the direction of $I_2$:

$$
4 - 5 I_2 - 3 I_2 = 0
$$

$$
8 I_2 = 4 \implies I_2 = 0.5\text{ A}
$$

### Step 3: Find $V_A - V_B$

Start at point $A$, move up through the $3\,\Omega$ resistor (against $I_1$), cross the $4\text{ V}$ bridge cell (from positive to negative terminal? Wait tracking from $A$ up to the top rail, across the $4\text{ V}$ cell from negative to positive, and down the $3\,\Omega$ resistor along $I_2$):

$$
V_A + 3 I_1 + 4 - 3 I_2 = V_B
$$

Substitute $I_1 = 0.4\text{ A}$ and $I_2 = 0.5\text{ A}$:

$$
V_A - V_B = -3(0.4) - 4 + 3(0.5) = -1.2 - 4 + 1.5 = -3.7\text{ V}
$$

---

![Kirchhoff current law](assets/kirchhoff-current-law.webp)
*Figure: Kirchhoff current law.*

![Nodal analysis circuit](assets/nodal-analysis-circuit.webp)
*Figure: Nodal analysis circuit.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Kirchhoff's Current Law (KCL) | $\sum i = 0$ | Algebraic sum of currents at a junction is zero ($\text{A}$); conservation of charge |
| Junction Balance | $\sum i_{\text{entering}} = \sum i_{\text{leaving}}$ | Total current entering a node equals total current leaving ($\text{A}$) |
| Branch Current (Nodal Method) | $I = \frac{V_{\text{high}} - V_{\text{low}}}{R}$ | Current through resistor $R$ from higher to lower potential ($\text{A}$) |
| Kirchhoff's Voltage Law (KVL) | $\sum I R + \sum E = 0$ | Algebraic sum of potential drops and e.m.f.s in any closed loop is zero ($\text{V}$); conservation of energy |

---

## Common Mistakes and JEE Traps

- **Wrong sign when crossing a cell in KVL:**
  - *Trap:* Using $+E$ whenever a cell appears, regardless of which terminal you enter first.
  - *Fix:* Only take $+E$ when moving from the **negative to the positive** terminal inside the cell; take $-E$ when moving from positive to negative.

- **Inconsistent current direction in KVL:**
  - *Trap:* Assuming current flows clockwise in a resistor, then writing $+I R$ while also traversing clockwise.
  - *Fix:* Moving **along** the assumed direction of current through a resistor is a potential drop ($-I R$); moving **against** the current is a rise ($+I R$).

- **Confusing the conservation laws behind KCL and KVL:**
  - *Trap:* Mixing up which law represents energy conservation and which represents charge conservation.
  - *Fix:* **KCL** (currents at a junction) = **Conservation of Charge**; **KVL** (potentials around a loop) = **Conservation of Energy**.

- **Forgetting a hidden current path between two meshes:**
  - *Trap:* Treating two meshes that share a resistor as independent, or assuming current flows in a single wire connecting two otherwise separate loops.
  - *Fix:* Two loops joined by only **one** wire cannot exchange steady-state current through that wire (by KCL, there is no return path), so each mesh can be solved independently before finding the potential difference across the connecting wire.

---

## Quick Check (Try It Yourself)

1. At a junction, three wires carry currents $i_1 = 4\text{ A}$ (entering), $i_2 = 1.5\text{ A}$ (leaving), and $i_3$ (leaving). What is the value of $i_3$, and which fundamental law does this illustrate?

<details>
<summary>Show Answer & Explanation</summary>

By Kirchhoff's First Law (Junction Rule), the sum of currents entering equals the sum of currents leaving:

$$
i_1 = i_2 + i_3 \implies 4 = 1.5 + i_3 \implies i_3 = 2.5\text{ A}
$$

This illustrates the **law of conservation of charge**.

</details>

2. While traversing a closed loop clockwise, you pass through a $12\text{ V}$ cell from its positive terminal to its negative terminal, and then through a $4\,\Omega$ resistor in the direction of a $2\text{ A}$ current. What is the net potential change across these two elements?

<details>
<summary>Show Answer & Explanation</summary>

- Crossing the $12\text{ V}$ cell from positive to negative terminal gives $-12\text{ V}$.
- Moving along the direction of current through the $4\,\Omega$ resistor gives $-I R = -(2)(4) = -8\text{ V}$.

Total potential change:

$$
-12 - 8 = -20\text{ V}
$$

</details>

3. A junction $X$ is connected to three points at potentials $12\text{ V}$, $6\text{ V}$, and $0\text{ V}$ through resistors of $2\,\Omega$, $3\,\Omega$, and $6\,\Omega$, respectively. Using nodal analysis, find the potential at junction $X$.

<details>
<summary>Show Answer & Explanation</summary>

Applying KCL at junction $X$ (sum of outgoing currents $= 0$):

$$
\frac{x - 12}{2} + \frac{x - 6}{3} + \frac{x - 0}{6} = 0
$$

Multiply through by $6$:

$$
3(x - 12) + 2(x - 6) + x = 0
$$

$$
3x - 36 + 2x - 12 + x = 0 \implies 6x = 48 \implies x = 8\text{ V}
$$

</details>

