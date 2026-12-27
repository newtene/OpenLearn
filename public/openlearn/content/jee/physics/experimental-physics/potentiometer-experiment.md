## Introduction

When you connect an ordinary voltmeter across a cell to measure its electromotive force (EMF), the voltmeter draws a small current from the cell. Because of that current, the reading drops slightly below the cell's true EMF. **A potentiometer solves this problem completely**: it measures potential difference and EMF by balancing an unknown voltage against a known, smoothly varying voltage until **zero current** flows through the test branch.

Think of a potentiometer like a **beam balance** for electrical potential. Instead of stretching a spring (which takes energy from the object being weighed, like a voltmeter drawing current), a beam balance compares an unknown weight against a known standard until the pointer sits dead center at zero. At that exact balance point, nothing is moving and no energy is being drained.

Before diving in, make sure you are comfortable with:
- Basic concepts of electric potential difference ($V$), current ($I$), and resistance ($R$).
- Ohm's law ($V = I R$) and the idea of EMF of a cell.

---

## What Is a Potentiometer?

A **potentiometer** is a laboratory instrument used to measure the potential difference between two points in an electric circuit, or the EMF of a cell, with high accuracy.

![Circuit diagram of a null-balance potentiometer measuring an unknown voltage with a null detector](assets/null-balance-potentiometer.webp)
*Figure: Null-balance potentiometer circuit comparing an unknown voltage Vt against a known supply Vk via a sliding wiper until the null detector reads zero.*

Three defining properties make it special:
- **High accuracy:** It measures potential difference or EMF without disturbing the circuit being tested.
- **Ideal voltmeter behavior:** At the balance point, no current is drawn from the cell or circuit under test, so its effective resistance is **infinite**.
- **Zero-deflection (null) method:** Instead of reading a deflected needle on a scale, you adjust a sliding contact until a galvanometer shows **zero deflection**.

---

## Construction of a Potentiometer

To measure small differences in potential accurately, we need the voltage to drop very gradually along a long, uniform wire.

A standard laboratory potentiometer consists of:
- **A long, uniform wire $AB$:** A thin, straight, uniform wire made of **constantan** or **manganin**. These alloys are chosen because they have **high resistivity** (giving a measurable potential drop) and a **low temperature coefficient of resistance** (so their resistance barely changes if the wire warms up slightly).
- **10 parallel turns on a wooden board:** Because a single straight 10-meter wire would be awkward to fit on a lab bench, the long wire is arranged as **10 parallel turns** stretched on a wooden board alongside a **meter scale**.
- **Thick copper strips:** The ends of adjacent parallel wire segments are joined by **thick copper strips** so that the current flows through all 10 turns in series. Copper is thick and has negligible resistance compared to the alloy wire.

---

## Principle and Working Formulas

When a steady current flows through a uniform wire, the electrical potential drops smoothly and evenly from the positive end to the negative end just like water pressure dropping steadily along a uniform horizontal pipe.

### Potential Gradient

Suppose a driving battery $E$ sends a steady current through the potentiometer wire $AB$ of total length $L$. Because the wire has uniform cross-section and carries a constant current, the potential difference $V$ between end $A$ and any point at distance $l$ from $A$ is directly proportional to the length $l$:

![Schematic diagram of a resistive voltage divider illustrating proportional potential drop](assets/potential-gradient-divider.webp)
*Figure: Resistive voltage divider circuit illustrating how total voltage divides proportionally across resistance, analogous to the uniform potential gradient along a potentiometer wire.*

$$
V \propto l
$$

Writing this proportionality as an equation gives:

$$
V = x l
$$

Rearranging for the constant $x$:

$$
x = \frac{V}{l}
$$

Here, $x$ is called the **potential gradient** the fall in potential per unit length of the potentiometer wire (measured in $\text{V/m}$ or $\text{V/cm}$).

### Finding the Balancing Null Point

Suppose we want to measure the unknown EMF $E_1$ of a cell. We connect the positive terminal of the cell to end $A$ (the same end connected to the positive terminal of the driving battery $E$), and connect its negative terminal through a galvanometer $G$ to a sliding contact called a **jockey**.

![Circuit diagram of a potentiometer with a resistance wire, sliding wiper, and galvanometer for balancing an unknown voltage](content/jee/physics/current-electricity/assets/potentiometer-emf-measurement.webp)
*Figure: Potentiometer circuit showing a driving supply Vs across resistance wire R1, a moving wiper, and a galvanometer used to locate the zero-deflection balance point.*

1. **Jockey at $J_1$ (too close to $A$):** The potential difference $V_{AJ_1}$ between $A$ and $J_1$ is **lower** than $E_1$. A resultant current flows through the galvanometer, deflecting its needle in one direction.
2. **Jockey at $J_2$ (too far from $A$):** The potential difference $V_{AJ_2}$ between $A$ and $J_2$ is **higher** than $E_1$. Current now flows in the **opposite direction**, deflecting the galvanometer needle to the opposite side.
3. **Jockey at $J$ (the null point):** Between $J_1$ and $J_2$, there is a unique point $J$ where touching the jockey produces **no deflection** in the galvanometer.

This point $J$ is the **balancing null point**, and the distance $AJ = l$ is the **balancing length**. At the null point, the potential difference between $A$ and $J$ exactly equals the EMF of the cell:

$$
E_1 = x l
$$

where:
- $E_1$ is the unknown EMF of the cell,
- $x$ is the potential gradient along the wire,
- $l$ is the balancing length $AJ$.

---

## Sensitivity of a Potentiometer

**Sensitivity** tells us how sharply the galvanometer responds when we move the jockey slightly away from the null point. If a tiny displacement of the jockey from the null point produces a **large deflection** in the galvanometer, the potentiometer is said to be **highly sensitive**.

Because a smaller potential drop per centimeter spreads a given voltage over a longer stretch of wire, sensitivity is inversely proportional to the potential gradient:

$$
\text{Sensitivity of potentiometer} \propto \frac{1}{\text{Potential gradient}}
$$

To **increase sensitivity**, we **reduce the potential gradient** by using a **long wire** in the potentiometer. That is why laboratory potentiometers use 10 turns of wire rather than a single short wire.

---

## Experiment: Comparing EMFs of Daniel and Leclanche Cells

### Apparatus and Circuit Setup

To compare the EMFs $E_1$ and $E_2$ of two primary cells (a **Daniel cell** and a **Leclanche cell**), we set up two circuits sharing the potentiometer wire $AB$:

- **Primary (driver) circuit:** A battery eliminator or driving battery $E$, a one-way key $K_1$, and a rheostat $Rh$ (with a low resistance box of about $20\ \Omega$ / plug-type resistance box as specified in the lab setup) connected in series across the potentiometer wire $AB$.
- **Secondary (test) circuit:** The positive poles of both cells $E_1$ and $E_2$ (and the positive pole of the driving battery $E$) are all connected to the zero-end terminal $A$. The negative poles of $E_1$ and $E_2$ are connected to terminals $a$ and $b$ of a **two-way key**. The common terminal $c$ of the two-way key is connected through a galvanometer $G$ to the sliding jockey.

For a balance point to exist on the wire, the driving battery EMF $E$ **must be greater** than both cell EMFs:

$$
E > E_1 \quad \text{and} \quad E > E_2
$$

### Step-by-Step Procedure

```mermaid
flowchart TD
    A["Connect primary and secondary circuits; insert key K1"] --> B["Insert plug in gap ac to connect cell E1"]
    B --> C["Set minimum resistance in Rh; tap jockey at both ends of wire AB"]
    C --> D{"Opposite deflections in G?"}
    D -- "No" --> E["Check connections and ensure E > E1 and E > E2"]
    E --> C
    D -- "Yes" --> F["Find null point J1 with zero deflection; record l1 = AJ1"]
    F --> G["Move plug from ac to bc to connect cell E2"]
    G --> H["Find null point J2 with zero deflection; record l2 = AJ2"]
    H --> I["Shift rheostat Rh and repeat observations"]
```

1. Arrange the circuit and insert the plug in the one-way key $K_1$.
2. Insert the plug in gap $ac$ of the two-way key so that cell $E_1$ enters the secondary circuit.
3. Introduce minimum resistance using the rheostat $Rh$. Press the jockey gently near one end of the wire and note the direction of deflection in the galvanometer $G$, then repeat near the other end. **The connections are correct only if the two deflections are in opposite directions.**
4. If both deflections are in the same direction, check all connections and verify that $E > E_1$ and $E > E_2$.
5. Touch the jockey gently at different positions along the wire until the galvanometer shows **zero deflection**. Note this balancing length $AJ_1 = l_1$.
6. Transfer the plug from gap $ac$ to gap $bc$ so that cell $E_2$ enters the secondary circuit. Find the new null point $J_2$ and note the balancing length $AJ_2 = l_2$.
7. Repeat the experiment for different steady currents by shifting the contact point of the rheostat $Rh$.

### Deriving the Comparison Formula

Because the primary circuit current is kept steady during a pair of readings, the potential gradient $x$ remains the same for both cells. Applying the potentiometer principle to each cell:

$$
E_1 = x l_1
$$

$$
E_2 = x l_2
$$

Dividing the first equation by the second eliminates the potential gradient $x$:

$$
\frac{E_1}{E_2} = \frac{l_1}{l_2}
$$

### Essential Precautions

- Insert plugs in the keys **only while taking observations**.
- Connect the **positive poles** of the driving battery $E$ and both cells $E_1$ and $E_2$ to the **zero terminal ($A$)** of the wires.
- Ensure the EMF of the driving battery is greater than the EMFs of either test cell ($E > E_1$ and $E > E_2$).
- **Never rub** the jockey along the wire; always touch it gently.
- Do not pass current for a long time, as heating changes the wire's resistance.
- Aim to obtain the balancing point at a **large distance** (if possible, on the last wire) to improve accuracy.

---

## Sources of Error

Even with careful technique, four main sources of error can affect the potentiometer experiment:

| Source of Error | How It Affects the Measurement |
| :--- | :--- |
| **Battery $E$ not fully charged** | The driving EMF and current drift over time, so the potential gradient $x$ is no longer constant between readings. |
| **Rubbing the jockey on the wire** | Wears down the wire unevenly, making its cross-section non-uniform and breaking the $V \propto l$ proportionality. |
| **Non-zero resistance of copper strips** | Thick copper strips connecting the turns are assumed to have zero resistance; any small resistance adds end-effect errors. |
| **Heating of the wire** | Passing current for a long time heats the wire, changing its resistance and altering the potential gradient. |

---

## Worked Examples

### Example 1: Potential Gradient and Unknown EMF

A potentiometer wire of total length $10\ \text{m}$ has a steady potential difference of $4.0\ \text{V}$ maintained across it. When a cell of unknown EMF $E_1$ is connected in the secondary circuit, the galvanometer shows zero deflection at a balancing length of $3.5\ \text{m}$ from the zero end. Find the potential gradient along the wire and the EMF $E_1$ of the cell.

**Idea / Strategy:** First find the potential gradient $x = \frac{V}{L}$ using the total voltage across the entire wire length, then multiply $x$ by the balancing length $l$ to find $E_1$.

1. Calculate the potential gradient $x$:

$$
x = \frac{V}{L} = \frac{4.0\ \text{V}}{10\ \text{m}} = 0.40\ \text{V/m}
$$

2. At the null point ($l = 3.5\ \text{m}$), the potential difference across length $l$ equals the cell's EMF:

$$
E_1 = x l = 0.40\ \text{V/m} \times 3.5\ \text{m} = 1.4\ \text{V}
$$

---

### Example 2: Comparing Daniel and Leclanche Cells

In a potentiometer experiment comparing a Daniel cell ($E_1$) and a Leclanche cell ($E_2$), the plug is first placed in gap $ac$ and the null point is found at $l_1 = 440\ \text{cm}$. When the plug is shifted to gap $bc$ without changing the rheostat setting, the null point shifts to $l_2 = 600\ \text{cm}$. If the EMF of the Daniel cell is $1.1\ \text{V}$, calculate the ratio $\frac{E_1}{E_2}$ and the EMF of the Leclanche cell.

**Idea / Strategy:** Since the rheostat setting is unchanged, the potential gradient $x$ is identical for both measurements, so $\frac{E_1}{E_2} = \frac{l_1}{l_2}$.

1. Compute the ratio of the EMFs:

$$
\frac{E_1}{E_2} = \frac{l_1}{l_2} = \frac{440\ \text{cm}}{600\ \text{cm}} = \frac{11}{15} \approx 0.733
$$

2. Substitute $E_1 = 1.1\ \text{V}$ to find $E_2$:

$$
E_2 = E_1 \times \frac{l_2}{l_1} = 1.1\ \text{V} \times \frac{600}{440} = 1.1\ \text{V} \times \frac{15}{11} = 1.5\ \text{V}
$$

---

### Example 3: Increasing Sensitivity Without Changing the Battery

A student sets up a potentiometer with a $4\ \text{m}$ wire connected to a $2.0\ \text{V}$ steady source and measures a cell of EMF $1.2\ \text{V}$. To make the potentiometer more sensitive, the student replaces the wire with a $10\ \text{m}$ wire of the same material while keeping the total voltage across the wire at $2.0\ \text{V}$. Calculate the old and new potential gradients, and find the new balancing length for the same $1.2\ \text{V}$ cell.

**Idea / Strategy:** Sensitivity is inversely proportional to potential gradient ($x = \frac{V}{L}$). Increasing the wire length $L$ lowers $x$ and increases the balancing length $l = \frac{E_1}{x}$.

1. Find the old potential gradient ($L_{\text{old}} = 4\ \text{m}$):

$$
x_{\text{old}} = \frac{2.0\ \text{V}}{4\ \text{m}} = 0.50\ \text{V/m}
$$

2. Find the new potential gradient ($L_{\text{new}} = 10\ \text{m}$):

$$
x_{\text{new}} = \frac{2.0\ \text{V}}{10\ \text{m}} = 0.20\ \text{V/m}
$$

Because $x_{\text{new}} < x_{\text{old}}$, the potentiometer is now $\frac{0.50}{0.20} = 2.5$ times more sensitive.

3. Find the new balancing length for $E_1 = 1.2\ \text{V}$:

$$
l_{\text{new}} = \frac{E_1}{x_{\text{new}}} = \frac{1.2\ \text{V}}{0.20\ \text{V/m}} = 6.0\ \text{m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Potential difference across length $l$** | $V = x l$ | $V$ in $\text{V}$, $l$ in $\text{m}$ or $\text{cm}$ |
| **Potential gradient** | $x = \frac{V}{l}$ | Fall in potential per unit length ($\text{V/m}$ or $\text{V/cm}$) |
| **Unknown EMF at null point** | $E_1 = x l$ | $E_1$ in $\text{V}$ when galvanometer shows zero deflection |
| **Sensitivity** | $\text{Sensitivity} \propto \frac{1}{x}$ | Higher when potential gradient $x$ is smaller (longer wire) |
| **Comparing two EMFs** | $\frac{E_1}{E_2} = \frac{l_1}{l_2}$ | Ratio of EMFs equals ratio of balancing lengths |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Connecting the negative terminal of cell $E_1$ to terminal $A$ while the positive terminal of driving battery $E$ is at $A$, or choosing $E < E_1$.
   **Right:** All positive poles ($E$, $E_1$, and $E_2$) must connect to the same zero terminal $A$, and $E$ must be strictly greater than both $E_1$ and $E_2$. Otherwise, the galvanometer deflects in the **same direction** at both ends of the wire and no null point exists.

2. **Wrong:** Thinking a potentiometer draws a small current at the balance point, like a real voltmeter.
   **Right:** At the null point, the galvanometer deflection is zero, meaning **zero current** flows through the test cell branch. The potentiometer behaves like an **ideal voltmeter** with infinite effective resistance.

3. **Wrong:** Rubbing or sliding the jockey continuously along the wire while pressing it down to hunt for the null point.
   **Right:** Always lift and tap the jockey gently. Rubbing scrapes the wire, making its cross-section non-uniform and ruining the constant potential gradient.

4. **Wrong:** Using a short wire to get a quick reading, or leaving key $K_1$ plugged in continuously.
   **Right:** A longer wire lowers the potential gradient and **increases sensitivity**, and obtaining the null point near the far end reduces relative error. Leaving $K_1$ closed heats the wire and changes its resistance.

---

## Quick Check (Try It Yourself)

1. Why is constantan or manganin preferred over copper for making a potentiometer wire?

<details>
<summary>Show Answer & Explanation</summary>

Constantan and manganin have a **low temperature coefficient of resistance** and **high resistivity**. High resistivity provides a measurable potential drop along the wire, while a low temperature coefficient ensures that slight heating does not significantly change the wire's resistance or potential gradient.

</details>

2. During an experiment to compare two cells, a student taps the jockey at end $A$ and end $B$ of the potentiometer wire and notices the galvanometer deflects to the **right** at both ends. Give two possible reasons for this observation.

<details>
<summary>Show Answer & Explanation</summary>

1. The EMF of the driving battery $E$ is **not greater** than the EMF of the cell in the secondary circuit ($E < E_1$ or $E < E_2$).
2. The connections are incorrect for example, the positive poles of $E$ and the test cell are not connected to the same zero terminal $A$, or there is a loose/broken connection.

</details>

3. A $10\ \text{m}$ potentiometer wire has a potential gradient of $0.25\ \text{V/m}$. Two cells $E_1$ and $E_2$ balance at lengths $4.0\ \text{m}$ and $6.4\ \text{m}$ respectively. Find the values of $E_1$, $E_2$, and the ratio $\frac{E_1}{E_2}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $E = x l$:

$$
E_1 = 0.25\ \text{V/m} \times 4.0\ \text{m} = 1.0\ \text{V}
$$

$$
E_2 = 0.25\ \text{V/m} \times 6.4\ \text{m} = 1.6\ \text{V}
$$

Taking the ratio:

$$
\frac{E_1}{E_2} = \frac{l_1}{l_2} = \frac{4.0}{6.4} = \frac{5}{8} = 0.625
$$

</details>

