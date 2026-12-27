## Introduction

Every modern digital device from a pocket calculator to a smartphone processor makes decisions using electrical voltages that represent only two states: **HIGH** (logic `1`) and **LOW** (logic `0`). A **logic gate** is a digital circuit built from semiconductor diodes and transistors that follows a fixed logical rule connecting its input voltages to its output voltage.

Think of a logic gate like a smart security lock on a door. Some locks open if **either** your key **or** your roommate's key is used; others open **only** if **both** keys are turned together; and an inverter simply flips an "open" signal into a "locked" signal. By combining these simple decision-makers, engineers can build any digital system.

**Prerequisites:** Before starting this lesson, you should be comfortable with the idea that a semiconductor diode acts like a one-way switch (conducting when forward biased and blocking when reverse biased) and that digital circuits represent signals using binary states $0$ and $1$.

### How We Describe Logic Gates

To study and design digital circuits, we represent every logic gate in three ways:

1. **Characteristic Logic Symbol:** A standard graphical shape showing the inputs on the left and the output on the right.
2. **Truth Table:** A table listing all possible combinations of input states ($0$ and $1$) along with the resulting output state for each combination.
3. **Boolean Algebraic Expression:** A logical equation invented by **George Boole** that shows mathematically how the output $Y$ depends on the inputs (such as $A$ and $B$).

---

## Basic Logic Gates

There are **three basic logic gates** that form the foundation of digital electronics: the **OR gate**, the **AND gate**, and the **NOT gate**.

### The OR Gate

**Intuition:** Imagine two light switches wired in parallel to a single bulb. If you turn on Switch A, the bulb lights up. If you turn on Switch B, the bulb lights up. If you turn on both, it still lights up. The bulb is OFF only when both switches are OFF.

![ANSI logic symbol for a two-input OR gate with inputs A and B and output Q](assets/or-gate-ansi-svg.webp)
*Figure: Standard logic symbol for a two-input OR gate.*

In digital logic, the output of an **OR gate** attains state $1$ if one or more inputs attain state $1$.

The Boolean expression for a two-input OR gate is:

$$
Y = A + B
$$

This is read as "$Y$ equals $A$ OR $B$." Note that the $+$ sign here represents logical OR, not ordinary arithmetic addition.

**Truth Table of a Two-Input OR Gate:**

| Input $A$ | Input $B$ | Output $Y = A + B$ |
| --- | --- | --- |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ |
| $1$ | $0$ | $1$ |
| $1$ | $1$ | $1$ |

### The AND Gate

**Intuition:** Now imagine two switches wired in series with a bulb. Current can reach the bulb only if Switch A **and** Switch B are both closed at the same time. If either switch is open, the circuit is broken and the bulb stays OFF.

![ANSI logic symbol for a two-input AND gate with inputs A and B and output Q](assets/and-gate-ansi-svg.webp)
*Figure: Standard logic symbol for a two-input AND gate.*

In digital logic, the output of an **AND gate** attains state $1$ if and only if **all** the inputs are in state $1$.

The Boolean expression for a two-input AND gate is:

$$
Y = A.B
$$

This is read as "$Y$ equals $A$ AND $B$." The dot represents the logical AND operation.

**Truth Table of a Two-Input AND Gate:**

| Input $A$ | Input $B$ | Output $Y = A.B$ |
| --- | --- | --- |
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $0$ |
| $1$ | $0$ | $0$ |
| $1$ | $1$ | $1$ |

### The NOT Gate

**Intuition:** Think of a safety light that turns ON only when a door is NOT closed. Whenever the input condition is true ($1$), the output is false ($0$), and whenever the input is false ($0$), the output is true ($1$).

The **NOT gate** has a single input and a single output. Its output attains state $1$ if and only if the input does **not** attain state $1$. Because it reverses the input state, it is also called an inverter.

The Boolean expression for a NOT gate is:

$$
Y = \overline{A}
$$

This is read as "$Y$ equals NOT $A$." The overbar denotes logical inversion (complement).

**Truth Table of a NOT Gate:**

| Input $A$ | Output $Y = \overline{A}$ |
| --- | --- |
| $0$ | $1$ |
| $1$ | $0$ |

---

## Combination of Gates

When the three basic gates (OR, AND, and NOT) are connected in combination, they produce **combination gates** such as the **NAND** and **NOR** gates.

### The NAND Gate

**Intuition:** A NAND gate is simply an **AND gate followed by a NOT gate** (literally "NOT-AND"). First, the inputs go through an AND operation; then, the NOT bubble at the output flips the result. So, the output is $0$ only when **all** inputs are $1$, and $1$ in every other case.

![ANSI logic symbol for a two-input NAND gate showing an AND shape with an output inversion bubble](assets/nand-gate-ansi-svg.webp)
*Figure: Standard logic symbol for a two-input NAND gate.*

In the logic symbol, a NAND gate looks like an AND gate with a small circle (inversion bubble) at the output.

The Boolean expression for a two-input NAND gate is:

$$
Y = \overline{A.B}
$$

**Step-by-step truth table construction:**

1. Compute the intermediate AND output $Y' = A.B$.
2. Invert $Y'$ using the NOT operation to get $Y = \overline{A.B}$.

| Input $A$ | Input $B$ | Intermediate $A.B$ | Output $Y = \overline{A.B}$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $0$ | $1$ |
| $1$ | $0$ | $0$ | $1$ |
| $1$ | $1$ | $1$ | $0$ |

### The NOR Gate

**Intuition:** A NOR gate is an **OR gate followed by a NOT gate** ("NOT-OR"). First, the inputs go through an OR operation; then, the inversion bubble flips the output. As a result, the output is $1$ only when **all** inputs are $0$, and $0$ whenever at least one input is $1$.

![ANSI logic symbol for a two-input NOR gate showing an OR shape with an output inversion bubble](assets/nor-gate-ansi-svg.webp)
*Figure: Standard logic symbol for a two-input NOR gate.*

In the logic symbol, a NOR gate looks like an OR gate with a small circle (inversion bubble) at the output.

The Boolean expression for a two-input NOR gate is:

$$
Y = \overline{A + B}
$$

**Step-by-step truth table construction:**

1. Compute the intermediate OR output $Y' = A + B$.
2. Invert $Y'$ using the NOT operation to get $Y = \overline{A + B}$.

| Input $A$ | Input $B$ | Intermediate $A + B$ | Output $Y = \overline{A + B}$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $0$ | $1$ |
| $0$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $0$ |
| $1$ | $1$ | $1$ | $0$ |

### Universal Gates

The **NAND** gate and the **NOR** gate are called **universal gates** because either one is a universal building block for all digital circuits. Repeated use of NAND gates alone (or NOR gates alone) can reproduce the behavior of OR, AND, and NOT gates meaning any digital system can be built entirely from NAND gates or entirely from NOR gates.

---

## Worked Examples

### Example 1: Evaluating Basic Gates for Given Inputs

Find the output $Y$ when inputs $A = 1$ and $B = 0$ are applied to:
(a) an OR gate, (b) an AND gate, and (c) a NOT gate (using input $A$ only).

**Idea / Strategy:** Substitute $A = 1$ and $B = 0$ directly into the Boolean expression for each basic gate and apply its logical rule.

**(a) OR gate:**

$$
Y = A + B = 1 + 0 = 1
$$

Since at least one input is $1$, the OR gate output is $1$.

**(b) AND gate:**

$$
Y = A.B = 1.0 = 0
$$

Since both inputs are not $1$, the AND gate output is $0$.

**(c) NOT gate (input $A = 1$):**

$$
Y = \overline{A} = \overline{1} = 0
$$

The NOT gate inverts $1$ to $0$.

---

### Example 2: Tracing a Combination Gate (NAND and NOR)

Suppose inputs $A = 1$ and $B = 1$ are fed into (a) a NAND gate and (b) a NOR gate. Determine the output in each case by breaking the gate into its basic-gate stages.

**Idea / Strategy:** Evaluate the inner basic gate (AND or OR) first, then apply the NOT inversion at the output.

**(a) NAND gate:**

Step 1: Compute the AND stage:

$$
A.B = 1.1 = 1
$$

Step 2: Invert the result:

$$
Y = \overline{A.B} = \overline{1} = 0
$$

So the NAND output is $0$.

**(b) NOR gate:**

Step 1: Compute the OR stage:

$$
A + B = 1 + 1 = 1
$$

Step 2: Invert the result:

$$
Y = \overline{A + B} = \overline{1} = 0
$$

So the NOR output is $0$.

---

### Example 3: Building a Truth Table for a Multi-Gate Circuit

Consider a circuit where input $A$ passes through a NOT gate to produce $A' = \overline{A}$, and then $A'$ and input $B$ are fed into an AND gate to produce the final output $Y = \overline{A}.B$. Construct the complete truth table for $Y$.

**Idea / Strategy:** List all four possible combinations of $(A, B)$, compute the intermediate column $\overline{A}$ for each row, and then take the logical AND of $\overline{A}$ and $B$.

| $A$ | $B$ | Intermediate $\overline{A}$ | Output $Y = \overline{A}.B$ |
| --- | --- | --- | --- |
| $0$ | $0$ | $1$ | $1.0 = 0$ |
| $0$ | $1$ | $1$ | $1.1 = 1$ |
| $1$ | $0$ | $0$ | $0.0 = 0$ |
| $1$ | $1$ | $0$ | $0.1 = 0$ |

Notice that $Y = 1$ only when $A = 0$ and $B = 1$.

---

## Quick Formula Summary

| Gate Name | Boolean Expression | Condition for Output $Y = 1$ (2-input / 1-input) |
| --- | --- | --- |
| OR Gate | $Y = A + B$ | At least one input is $1$ |
| AND Gate | $Y = A.B$ | All inputs are $1$ |
| NOT Gate | $Y = \overline{A}$ | Input $A$ is $0$ |
| NAND Gate | $Y = \overline{A.B}$ | Not all inputs are $1$ (output is $0$ only when $A = 1$ and $B = 1$) |
| NOR Gate | $Y = \overline{A + B}$ | All inputs are $0$ (output is $0$ if any input is $1$) |

---

## Common Mistakes and JEE Traps

1. **Treating $1 + 1 = 2$ in Boolean algebra:**
   - **Wrong:** Thinking $Y = A + B$ gives $1 + 1 = 2$ or $10$ in binary arithmetic.
   - **Right:** In Boolean algebra, $+$ means logical OR, so $1 + 1 = 1$ (output is HIGH whenever at least one input is HIGH).

2. **Confusing NAND with "all inputs 0 gives 0":**
   - **Wrong:** Assuming a NAND gate outputs $0$ when both inputs are $0$.
   - **Right:** For $A = 0, B = 0$, $A.B = 0$, so $Y = \overline{0} = 1$. A NAND gate outputs $0$ **only** when both inputs are $1$.

3. **Confusing NOR with OR:**
   - **Wrong:** Forgetting the inversion bubble on the NOR symbol and reading it as an OR gate.
   - **Right:** Always check the output tip of the symbol: a circle (bubble) at the output turns OR into NOR ($Y = \overline{A + B}$), which outputs $1$ **only** when both inputs are $0$.

---

## Quick Check (Try It Yourself)

**Question 1:** A two-input logic gate gives an output $Y = 1$ when $A = 0, B = 1$, and gives $Y = 0$ when $A = 1, B = 1$. Which gate from this lesson matches this behavior?

<details>
<summary>Show Answer & Explanation</summary>

The gate is a **NAND gate**.

For $A = 0, B = 1$:

$$
Y = \overline{0.1} = \overline{0} = 1
$$

For $A = 1, B = 1$:

$$
Y = \overline{1.1} = \overline{1} = 0
$$

(An OR gate would give $1$ for both; a NOR gate would give $0$ for both; an AND gate would give $0$ for $(0, 1)$ and $1$ for $(1, 1)$.)

</details>

**Question 2:** For a two-input NOR gate, which input combination(s) produce an output $Y = 1$?

<details>
<summary>Show Answer & Explanation</summary>

Only the input combination **$A = 0$ and $B = 0$** produces $Y = 1$.

$$
Y = \overline{0 + 0} = \overline{0} = 1
$$

If either $A = 1$ or $B = 1$ (or both), then $A + B = 1$, so $Y = \overline{1} = 0$.

</details>

**Question 3:** If the output of an OR gate with inputs $A = 1$ and $B = 0$ is connected to the input of a NOT gate, what is the final output $Y$?

<details>
<summary>Show Answer & Explanation</summary>

The final output is **$Y = 0$**.

First, the OR gate computes:

$$
A + B = 1 + 0 = 1
$$

Next, the NOT gate inverts this result:

$$
Y = \overline{1} = 0
$$

(Note that an OR gate followed by a NOT gate is equivalent to a NOR gate: $Y = \overline{A + B}$.)

</details>

