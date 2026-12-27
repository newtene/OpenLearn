## Introduction

Every smartphone, computer, and digital calculator processes information using just two voltage levels: **LOW** (logic $0$) and **HIGH** (logic $1$). **Logic gates** are the fundamental digital circuits built from semiconductor diodes and transistors that enforce specific logical relationships between these input and output voltages.

In practice, digital engineers rely heavily on two special families of gates: **universal gates** (**NAND** and **NOR**) and **exclusive gates** (**XOR** and **XNOR**). Why do universal gates matter? Imagine trying to build a city using seven different custom-shaped bricks versus building everything from a single, versatile LEGO brick. With **NAND** (or **NOR**) gates alone, you can construct **NOT**, **AND**, **OR**, and every other digital circuit simplifying chip manufacturing and circuit design. Meanwhile, **XOR** behaves like a pair of two-way staircase light switches that turn the light ON only when the two switches are in *opposite* positions, while **XNOR** acts as an agreement detector that outputs $1$ only when both inputs *match*.

**Prerequisites:** Before starting this lesson, you should be comfortable with binary states ($0$ and $1$), basic Boolean algebra (invented by George Boole), and the three basic logic gates: **OR** ($Y = A + B$), **AND** ($Y = A \cdot B$), and **NOT** ($Y = \bar{A}$).

---

## Universal Gates: NAND and NOR

A **universal gate** is a logic gate that can be used repeatedly to build all three basic logic gates (**NOT**, **AND**, and **OR**) and, consequently, any complex digital circuit. The two universal building blocks of all digital circuits are the **NAND** gate and the **NOR** gate.

### The NAND Gate

The **NAND** gate is a combination of an **AND** gate followed by a **NOT** gate ("NOT-AND"). Its logic symbol is an AND gate with a small inversion circle (bubble) at the output. Its output is $0$ if and only if *all* inputs are $1$; otherwise, its output is $1$.

$$
Y = \overline{A \cdot B}
$$

| Input $A$ | Input $B$ | AND ($A \cdot B$) | NAND Output ($Y = \overline{A \cdot B}$) |
| :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $0$ | $1$ |
| $1$ | $0$ | $0$ | $1$ |
| $1$ | $1$ | $1$ | $0$ |

### The NOR Gate

The **NOR** gate is a combination of an **OR** gate followed by a **NOT** gate ("NOT-OR"). Its logic symbol is an OR gate with a small inversion bubble at the output. Its output is $1$ if and only if *all* inputs are $0$; if any input is $1$, the output drops to $0$.

$$
Y = \overline{A + B}
$$

| Input $A$ | Input $B$ | OR ($A + B$) | NOR Output ($Y = \overline{A + B}$) |
| :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $0$ |

### Realizing NOT, AND, and OR from NAND Gates

To prove that **NAND** is a universal gate, we show step by step how repeated use of NAND gates produces **NOT**, **AND**, and **OR** (as well as **NOR**).

![Circuit diagram showing how a NOR gate is built using four NAND gates](assets/nor-from-nand.webp)
*Figure: Realizing a NOR gate (and the intermediate NOT and OR stages) using only NAND gates.*

**1. NOT Gate from NAND (1 NAND gate):**
Tie both inputs of a 2-input NAND gate together so that $B = A$. Since $A \cdot A = A$, the output becomes:

$$
Y = \overline{A \cdot A} = \bar{A}
$$

**2. AND Gate from NAND (2 NAND gates):**
Pass the output of a 2-input NAND gate ($\overline{A \cdot B}$) through a NAND-based NOT gate (a second NAND gate with tied inputs). Double inversion cancels out:

$$
Y = \overline{\overline{A \cdot B}} = A \cdot B
$$

**3. OR Gate from NAND (3 NAND gates):**
First invert $A$ and $B$ separately using two NAND-based NOT gates to obtain $\bar{A}$ and $\bar{B}$. Then feed $\bar{A}$ and $\bar{B}$ into a third NAND gate. Applying De Morgan's theorem gives:

$$
Y = \overline{\bar{A} \cdot \bar{B}} = \overline{\bar{A}} + \overline{\bar{B}} = A + B
$$

**4. NOR Gate from NAND (4 NAND gates):**
Add one more NAND-based NOT gate to the output of the 3-gate OR circuit above to invert $A + B$ into $\overline{A + B}$.

### Realizing NOT, AND, and OR from NOR Gates

Similarly, repeated use of **NOR** gates alone produces every basic gate.

**1. NOT Gate from NOR (1 NOR gate):**
Tie both inputs of a 2-input NOR gate together ($B = A$). Since $A + A = A$, the output becomes:

$$
Y = \overline{A + A} = \bar{A}
$$

**2. OR Gate from NOR (2 NOR gates):**
Pass the output of a 2-input NOR gate ($\overline{A + B}$) through a NOR-based NOT gate. Double inversion restores the OR operation:

$$
Y = \overline{\overline{A + B}} = A + B
$$

**3. AND Gate from NOR (3 NOR gates):**
First invert $A$ and $B$ separately using two NOR-based NOT gates to get $\bar{A}$ and $\bar{B}$. Feed these into a third NOR gate and apply De Morgan's theorem:

$$
Y = \overline{\bar{A} + \bar{B}} = \overline{\bar{A}} \cdot \overline{\bar{B}} = A \cdot B
$$

**4. NAND Gate from NOR (4 NOR gates):**
Add one more NOR-based NOT gate at the output of the 3-gate AND circuit to invert $A \cdot B$ into $\overline{A \cdot B}$.

---

## Exclusive-OR (XOR) Gate

Unlike a standard OR gate which outputs $1$ even when *both* inputs are $1$ the **Exclusive-OR (XOR)** gate outputs $1$ **only when the two inputs are different** (one is $1$ and the other is $0$). If both inputs are $0$ or both are $1$, the output is $0$.

![Circuit diagram of an XOR gate constructed using four NAND gates](assets/xor-using-nand.webp)
*Figure: Constructing an Exclusive-OR (XOR) gate using four universal NAND gates.*

![ANSI logic symbol for a two-input XOR gate with inputs A and B and output Q](assets/xor-ansi-symbol.webp)
*Figure: Standard ANSI logic symbol for a two-input Exclusive-OR (XOR) gate.*

Its logic symbol resembles an OR gate with an extra curved bar on the input side. The Boolean expression uses the $\oplus$ symbol:

$$
Y = A \oplus B = \bar{A} \cdot B + A \cdot \bar{B}
$$

Let us check every combination:
- When $A = 0, B = 0$: $Y = \bar{0} \cdot 0 + 0 \cdot \bar{0} = 1 \cdot 0 + 0 \cdot 1 = 0$
- When $A = 0, B = 1$: $Y = \bar{0} \cdot 1 + 0 \cdot \bar{1} = 1 \cdot 1 + 0 \cdot 0 = 1$
- When $A = 1, B = 0$: $Y = \bar{1} \cdot 0 + 1 \cdot \bar{0} = 0 \cdot 0 + 1 \cdot 1 = 1$
- When $A = 1, B = 1$: $Y = \bar{1} \cdot 1 + 1 \cdot \bar{1} = 0 \cdot 1 + 1 \cdot 0 = 0$

| Input $A$ | Input $B$ | XOR Output ($Y = A \oplus B$) |
| :--- | :--- | :--- |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $0$ |

An XOR gate can also be built purely from **4 NAND gates** (since NAND is universal): one NAND gate computes $\overline{A \cdot B}$, two NAND gates combine $A$ and $B$ with that intermediate output, and a fourth NAND gate combines their outputs to produce $\bar{A} \cdot B + A \cdot \bar{B}$.

---

## Exclusive-NOR (XNOR) Gate

The **Exclusive-NOR (XNOR)** gate is the complement (inversion) of the XOR gate. Intuitively, it acts as an **equality or coincidence detector**: its output is $1$ **when both inputs are identical** (both $0$ or both $1$), and $0$ when the inputs are different.

![ANSI logic symbol for a two-input XNOR gate with inputs A and B and output Q](assets/xnor-ansi-symbol.webp)
*Figure: Standard ANSI logic symbol for a two-input Exclusive-NOR (XNOR) gate.*

Its logic symbol is an XOR gate with an inversion bubble at the output. The Boolean expression uses the $\odot$ symbol:

$$
Y = A \odot B = A \cdot B + \bar{A} \cdot \bar{B} = \overline{A \oplus B}
$$

We can derive $A \cdot B + \bar{A} \cdot \bar{B}$ directly from $\overline{A \oplus B}$ using De Morgan's laws:

$$
Y = \overline{\bar{A} \cdot B + A \cdot \bar{B}} = \overline{(\bar{A} \cdot B)} \cdot \overline{(A \cdot \bar{B})} = (A + \bar{B}) \cdot (\bar{A} + B)
$$

Expanding the product (and noting that $A \cdot \bar{A} = 0$ and $\bar{B} \cdot B = 0$):

$$
Y = A \cdot \bar{A} + A \cdot B + \bar{B} \cdot \bar{A} + \bar{B} \cdot B = A \cdot B + \bar{A} \cdot \bar{B}
$$

| Input $A$ | Input $B$ | XOR ($A \oplus B$) | XNOR Output ($Y = A \odot B$) |
| :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $0$ |
| $1$ | $1$ | $0$ | $1$ |

---

## Comprehensive Summary of Logic Gates

The two tables below summarize all seven standard logic gates **OR**, **AND**, **NOT (Inverter)**, **NOR**, **NAND**, **XOR**, and **XNOR** comparing their symbols, Boolean expressions, truth-table outputs, electrical switch analogues, and practical semiconductor diode/transistor circuit implementations.

### Symbols, Expressions, and Truth-Table Outputs

| Gate | Logic Symbol Description | Boolean Expression | Output for $(0,0), (0,1), (1,0), (1,1)$ |
| :--- | :--- | :--- | :--- |
| **OR** | Curved input, pointed output | $Y = A + B$ | $0, 1, 1, 1$ |
| **AND** | Flat input, D-shaped output | $Y = A \cdot B$ | $0, 0, 0, 1$ |
| **NOT (Inverter)** | Triangle with output bubble | $Y = \bar{A}$ | $1$ (for $0$), $0$ (for $1$) |
| **NOR** | OR symbol with output bubble | $Y = \overline{A + B}$ | $1, 0, 0, 0$ |
| **NAND** | AND symbol with output bubble | $Y = \overline{A \cdot B}$ | $1, 1, 1, 0$ |
| **XOR** | OR symbol with extra curved input bar | $Y = A \oplus B = \bar{A}B + A\bar{B}$ | $0, 1, 1, 0$ |
| **XNOR** | XOR symbol with output bubble | $Y = A \odot B = AB + \bar{A}\bar{B}$ | $1, 0, 0, 1$ |

### Electrical Analogues and Diode/Transistor Circuits

| Gate | Electrical Switch Analogue (Lamp = Output $Y$) | Practical Diode / Transistor Circuit Implementation |
| :--- | :--- | :--- |
| **OR** | Two switches $A$ and $B$ in **parallel** in series with a battery and lamp (lamp glows if either switch closes) | Two diodes with anodes connected to inputs $A, B$ and cathodes joined to a pull-down resistor to ground |
| **AND** | Two switches $A$ and $B$ in **series** with a battery and lamp (lamp glows only if both switches close) | Two diodes with cathodes connected to inputs $A, B$ and anodes joined to a pull-up resistor to $+V_{CC}$ |
| **NOT (Inverter)** | A single switch $A$ in **parallel** across the lamp (closing $A$ shorts the lamp OFF; opening $A$ turns it ON) | Common-emitter NPN transistor with input $A$ at the base (via resistor) and output $Y$ at the collector |
| **NOR** | Two switches $A$ and $B$ in **parallel** across the lamp (closing either shorts the lamp OFF) | Diode OR stage followed by a common-emitter NPN transistor inverter (or parallel NPN transistors) |
| **NAND** | Two switches $A$ and $B$ in **series** across the lamp (closing both shorts the lamp OFF) | Diode AND stage followed by a common-emitter NPN transistor inverter (DTL NAND gate) |
| **XOR** | Two-way staircase switches (lamp glows only when switches are in opposite positions) | Combination of diode/transistor NOT, AND, and OR stages implementing $\bar{A}B + A\bar{B}$ |
| **XNOR** | Two-way switches wired for coincidence (lamp glows only when both switches match) | XOR diode/transistor network followed by an NPN transistor inverter stage |

---

## Worked Examples

### Example 1: Identifying a Gate from Its Truth Table

A 2-input logic gate produces output $Y = 1$ for $(A, B) = (0, 0)$ and $(1, 1)$, and produces $Y = 0$ for $(0, 1)$ and $(1, 0)$. Identify the gate and write its Boolean expression in terms of $\oplus$.

**Idea / Strategy:** Compare the given input-output pairs against the standard truth tables, paying attention to whether the output is HIGH when inputs match or when they differ.

1. List the given behavior:
   - $(0, 0) \to 1$ (inputs match)
   - $(0, 1) \to 0$ (inputs differ)
   - $(1, 0) \to 0$ (inputs differ)
   - $(1, 1) \to 1$ (inputs match)
2. Recall that an **XOR** gate outputs $0$ when inputs match and $1$ when they differ.
3. The given output is the exact logical complement of XOR, which is the **XNOR** gate.
4. Write the Boolean expression:

$$
Y = A \odot B = \overline{A \oplus B} = A \cdot B + \bar{A} \cdot \bar{B}
$$

---

### Example 2: Tracing a Universal NAND-Gate Network

Suppose two inputs $A = 1$ and $B = 0$ are fed into the following 3-NAND-gate circuit:
- Gate 1 (tied inputs) receives $A$ and outputs $P$.
- Gate 2 (tied inputs) receives $B$ and outputs $Q$.
- Gate 3 receives $P$ and $Q$ and outputs $Y$.

Find $Y$ algebraically and verify with the numerical values $A = 1, B = 0$.

**Idea / Strategy:** Express each gate's output using the NAND law $\overline{X \cdot Z}$, then simplify using De Morgan's theorem before substituting numbers.

1. Gate 1 has tied inputs receiving $A$, so it acts as a NOT gate:
   

$$
P = \overline{A \cdot A} = \bar{A}
$$

2. Gate 2 has tied inputs receiving $B$, so it also acts as a NOT gate:
   

$$
Q = \overline{B \cdot B} = \bar{B}
$$

3. Gate 3 takes $P$ and $Q$ as inputs:
   

$$
Y = \overline{P \cdot Q} = \overline{\bar{A} \cdot \bar{B}}
$$

4. Apply De Morgan's theorem ($\overline{X \cdot Z} = \bar{X} + \bar{Z}$):
   

$$
Y = \overline{\bar{A}} + \overline{\bar{B}} = A + B
$$

   So the 3-NAND circuit acts as an **OR gate**.
5. Numerical check for $A = 1, B = 0$:
   - $P = \bar{1} = 0$, $Q = \bar{0} = 1$
   - $Y = \overline{0 \cdot 1} = \bar{0} = 1$, which matches $A + B = 1 + 0 = 1$.

---

### Example 3: Simplifying a Boolean Expression into an Exclusive Gate

Simplify the Boolean expression $Y = \overline{(A + B) \cdot \overline{(A \cdot B)}}$ and identify which logic gate it represents.

**Idea / Strategy:** Apply De Morgan's theorem step by step from the outer bar inward, then compare the simplified expression with XOR and XNOR.

1. Apply De Morgan's theorem to the outer complement:
   

$$
Y = \overline{(A + B)} + \overline{\overline{(A \cdot B)}} = \overline{A + B} + A \cdot B
$$

2. Apply De Morgan's theorem to $\overline{A + B}$:
   

$$
\overline{A + B} = \bar{A} \cdot \bar{B}
$$

3. Substitute back into $Y$:
   

$$
Y = \bar{A} \cdot \bar{B} + A \cdot B
$$

4. Recognize this standard form:
   

$$
Y = A \odot B
$$

   Therefore, the expression represents an **XNOR** gate.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| OR Gate | $Y = A + B$ | Dimensionless logic state ($0$ or $1$); $1$ if any input is $1$ |
| AND Gate | $Y = A \cdot B$ | Dimensionless logic state ($0$ or $1$); $1$ only if all inputs are $1$ |
| NOT Gate (Inverter) | $Y = \bar{A}$ | Dimensionless logic state ($0$ or $1$); inverts the input |
| NAND Gate | $Y = \overline{A \cdot B}$ | Universal gate; $0$ only when all inputs are $1$ |
| NOR Gate | $Y = \overline{A + B}$ | Universal gate; $1$ only when all inputs are $0$ |
| XOR Gate | $Y = A \oplus B = \bar{A}B + A\bar{B}$ | $1$ when inputs are different ($A \neq B$) |
| XNOR Gate | $Y = A \odot B = AB + \bar{A}\bar{B} = \overline{A \oplus B}$ | $1$ when inputs are equal ($A = B$) |
| De Morgan's Laws | $\overline{A \cdot B} = \bar{A} + \bar{B}$, $\overline{A + B} = \bar{A} \cdot \bar{B}$ | Core identities for converting between NAND, NOR, AND, and OR |

---

## Common Mistakes and JEE Traps

1. **Confusing NAND/NOR outputs for $(0, 0)$ and $(1, 1)$:**
   - *Wrong:* Assuming $\text{NAND}(0, 0) = 0$ because "zero times zero is zero."
   - *Right:* NAND inverts AND, so $\text{NAND}(0, 0) = \overline{0 \cdot 0} = \bar{0} = 1$. Only $(1, 1)$ gives $0$ for a NAND gate, and only $(0, 0)$ gives $1$ for a NOR gate.

2. **Swapping the minimum gate counts for AND vs. OR using NAND gates:**
   - *Wrong:* Thinking an OR gate takes $2$ NAND gates and an AND gate takes $3$ NAND gates.
   - *Right:* **AND from NAND takes $2$ gates** (NAND + NOT), while **OR from NAND takes $3$ gates** (two input NOTs + one NAND). Conversely, **OR from NOR takes $2$ gates**, while **AND from NOR takes $3$ gates**.

3. **Thinking XOR or XNOR are universal gates:**
   - *Wrong:* Assuming that because XOR and XNOR are "derived" gates, they can build any digital circuit by themselves.
   - *Right:* Only **NAND** and **NOR** are universal gates. You cannot build a general AND or OR gate using only XOR gates.

---

## Quick Check (Try It Yourself)

**Question 1:** How many 2-input **NOR** gates are required at minimum to realize a 2-input **AND** gate?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $3$ NOR gates.

To realize $Y = A \cdot B$ using only NOR gates, use two NOR gates with tied inputs to invert $A$ and $B$ into $\bar{A}$ and $\bar{B}$, then feed $\bar{A}$ and $\bar{B}$ into a third NOR gate:

$$
Y = \overline{\bar{A} + \bar{B}} = \overline{\bar{A}} \cdot \overline{\bar{B}} = A \cdot B
$$

</details>

**Question 2:** Evaluate the output of a 2-input **XOR** gate and a 2-input **XNOR** gate when $A = 1$ and $B = 1$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\text{XOR} = 0$ and $\text{XNOR} = 1$.

Using the Boolean expressions for $A = 1, B = 1$:

$$
Y_{\text{XOR}} = \bar{1} \cdot 1 + 1 \cdot \bar{1} = 0 \cdot 1 + 1 \cdot 0 = 0
$$

$$
Y_{\text{XNOR}} = 1 \cdot 1 + \bar{1} \cdot \bar{1} = 1 \cdot 1 + 0 \cdot 0 = 1
$$

</details>

**Question 3:** In a simple electrical switch analogue of a **NAND** gate, how are switches $A$ and $B$ connected relative to the lamp?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Switches $A$ and $B$ are connected in **series** with each other, and this series combination is placed in **parallel** across the lamp.

The lamp glows ($Y = 1$) whenever the parallel branch does not short-circuit it that is, whenever at least one switch is open ($0$). Only when *both* switches $A$ and $B$ are closed ($1$) is the lamp short-circuited and turned OFF ($Y = 0$).

</details>

