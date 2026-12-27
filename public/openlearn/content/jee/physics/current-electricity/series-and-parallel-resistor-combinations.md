## Introduction

Whether you are looking at the string of decorative lights on a festival porch or the power outlets wired into the walls of your home, electrical components are almost never connected one at a time. Instead, multiple resistors are wired together into networks. To understand how much current a battery will push through a complex network or how much voltage each component will receive we need a way to simplify groups of resistors into a single, equivalent value.

Think of resistors like tollbooths on a highway:
- If you place tollbooths **one after another** on a single-lane road (a **series** connection), every car must pass through every booth in sequence, so the total delay adds up.
- If you place tollbooths **side by side** across multiple lanes (a **parallel** connection), cars split up across the lanes, making it easier for traffic to flow overall.

**Prerequisites:** Before starting this lesson, you should be comfortable with electric current ($I$), potential difference or voltage ($V$), and Ohm's law ($V = I R$).

## What Is Equivalent Resistance?

Imagine a sealed black box containing a complicated network of resistors connected between two terminals, $A$ and $B$. If we apply a potential difference $V$ across the terminals and measure the total current $i$ entering the box, the entire network behaves from the battery's perspective just like a single resistor.

We define the **equivalent resistance** $R_{\text{eq}}$ of any combination of resistors as the ratio of the applied potential difference $V$ to the total current $i$ drawn from the source:

$$
R_{\text{eq}} = \frac{V}{i}
$$

All complicated resistor networks can be analyzed by breaking them down into two fundamental building blocks: **series** combinations and **parallel** combinations.

## Series Combination of Resistors

### Intuition and Defining Property

When resistors are connected **end to end** along a single continuous path with no branches between them, they are said to be in **series**. Because there is only one path for charge to flow, the **same current $I$ passes through every resistor** in series.

**Important subtlety:** While resistors in series always carry equal current, the reverse is not necessarily true. Two identical resistors connected in parallel, for instance, also carry equal currents, even though they are not in series. Always check that the elements lie along a single unbranched path.

### Deriving Equivalent Resistance in Series

Consider $n$ resistors $R_1, R_2, R_3, \dots, R_n$ connected end to end between terminals $A$ and $B$, with a battery of potential difference $V$ connected across them.

![Circuit diagram of resistors connected in series](assets/resistors-in-series.webp)
*Figure: Circuit diagram showing multiple resistors connected end to end in series along a single conducting path.*

Let the common current flowing through every resistor be $I$. By Ohm's law, the potential difference across each individual resistor is proportional to its resistance:

$$
V_1 = I R_1, \quad V_2 = I R_2, \quad \dots, \quad V_n = I R_n
$$

Since the total potential drop from $A$ to $B$ is the sum of the individual potential drops across each resistor:

$$
V = V_1 + V_2 + V_3 + \dots + V_n
$$

Substituting $V = I R_{\text{eq}}$ and $V_k = I R_k$:

$$
I R_{\text{eq}} = I R_1 + I R_2 + I R_3 + \dots + I R_n
$$

Dividing both sides by the common current $I$ gives the **equivalent resistance of a series combination**:

$$
R_{\text{eq}} = R_1 + R_2 + R_3 + \dots + R_n
$$

Notice that adding resistors in series always increases the total resistance in fact, **$R_{\text{eq}}$ is always greater than the largest individual resistor** in the combination.

### Voltage Division in Series

Because the same current $I = \frac{V}{R_{\text{eq}}}$ flows through every resistor in series, we can find the voltage across any specific resistor $R_k$ directly without computing the current first. Substituting $I = \frac{V}{R_1 + R_2 + \dots + R_n}$ into $V_k = I R_k$ gives the **voltage division formula**:

$$
V_k = \left(\frac{R_k}{R_1 + R_2 + \dots + R_n}\right) V
$$

In words, the total voltage $V$ splits among series resistors in direct proportion to their resistances: a larger resistor takes a larger share of the total voltage.

## Parallel Combination of Resistors

### Intuition and Defining Property

When resistors are connected across the **same two nodes** (say, $A$ and $B$), the **same potential difference $V$ is applied across every resistor** in the group. Because each resistor provides an independent path between $A$ and $B$, the incoming current splits among the branches.

A powerful way to spot parallel resistors in tricky diagrams is **equipotential node identification**: any points connected by an ideal (zero-resistance) wire are at the exact same electric potential (for example, $V_1$ at node $A$ and $V_2$ at node $B$). If every resistor in a group has one terminal at potential $V_1$ and the other terminal at potential $V_2$, all of those resistors are in parallel.

### Deriving Equivalent Resistance in Parallel

Consider $n$ resistors $R_1, R_2, R_3, \dots, R_n$ connected in parallel between two junctions, with a potential difference $V$ across them.

![Circuit diagram of n resistors connected in parallel](assets/resistors-in-parallel.webp)
*Figure: Circuit diagram showing n resistors connected in parallel across the same pair of terminals.*

Let the total current entering the first junction be $I$, and let the currents through the individual branches be $I_1, I_2, I_3, \dots, I_n$. By conservation of charge at the junction:

$$
I = I_1 + I_2 + I_3 + \dots + I_n
$$

Since every resistor experiences the same potential difference $V$, Ohm's law gives $I_k = \frac{V}{R_k}$ for each branch, while $I = \frac{V}{R_{\text{eq}}}$ for the whole combination:

$$
\frac{V}{R_{\text{eq}}} = \frac{V}{R_1} + \frac{V}{R_2} + \frac{V}{R_3} + \dots + \frac{V}{R_n}
$$

Dividing both sides by $V$ yields the **equivalent resistance of a parallel combination**:

$$
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \dots + \frac{1}{R_n}
$$

For the special case of two resistors $R_1$ and $R_2$ in parallel, this simplifies to:

$$
R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}
$$

Because $\frac{1}{R_{\text{eq}}}$ is greater than each individual $\frac{1}{R_k}$, **$R_{\text{eq}}$ is always less than the smallest individual resistor** in the parallel group. Opening additional parallel paths always makes it easier for current to flow.

### Current Division in Parallel

Since $I_k = \frac{V}{R_k}$ and $V$ is identical for every parallel branch, the current in different resistors is **inversely proportional** to their resistances:

![Schematic of a parallel current divider circuit](assets/current-divider.webp)
*Figure: Schematic of a resistive current divider illustrating how total incoming current splits between parallel resistor branches.*

$$
I_1 : I_2 : \dots : I_n = \frac{1}{R_1} : \frac{1}{R_2} : \dots : \frac{1}{R_n}
$$

For two resistors $R_1$ and $R_2$ in parallel carrying a total current $I = I_1 + I_2$, the branch currents are:

$$
I_1 = I \left(\frac{R_2}{R_1 + R_2}\right), \quad I_2 = I \left(\frac{R_1}{R_1 + R_2}\right)
$$

Notice how the numerator uses the *other* resistor: the smaller resistor receives the larger fraction of the incoming current.

## Decision Guide: Series vs. Parallel

```mermaid
flowchart TD
    A["Inspect two or more circuit elements"] --> B{"Are they on a single path with no junction between them?"}
    B -- "Yes" --> C["Connected in SERIES (same current I)"]
    B -- "No" --> D{"Do they share the exact same pair of equipotential nodes?"}
    D -- "Yes" --> E["Connected in PARALLEL (same voltage V)"]
    D -- "No" --> F["Neither pure series nor pure parallel; simplify a smaller sub-group first"]
```

## Worked Examples

### Example 1: Identifying Series Elements in a Multi-Loop Circuit

In a circuit containing resistors $R_1, R_2, R_3, R_4$ and cells $S_1, S_2, S_3$:
- The left outer branch runs continuously through $R_1$, $S_1$, $S_2$, and $R_3$ before reaching the junctions at the ends of $R_2$.
- The middle branch contains only $R_2$ between those two junctions.
- The right outer loop contains $R_4$ and $S_3$ connected end to end between the same two junctions.

Identify which electrical elements are connected in series.

**Idea / Strategy:** Trace each unbranched path between junctions. Elements along the same continuous, unbranched path carry the exact same current and are in series with one another.

**Step 1:** Trace the left outer path from one junction of $R_2$ to the other. Along this single unbranched path lie $R_1$, $S_1$, $S_2$, and $R_3$. Therefore, $S_1, S_2, R_1, R_3$ are connected in **one series**.

**Step 2:** Trace the right outer path between the two junctions. Along this separate unbranched path lie $R_4$ and $S_3$. Therefore, $R_4, S_3$ are connected in a **different series**.

**Step 3:** Check $R_2$. It sits alone on its own branch between the two junctions, so it is not in series with either group.

**Answer:** $S_1, S_2, R_1, R_3$ are connected in one series, and $R_4, S_3$ are connected in a different series.

---

### Example 2: Simple Series Circuit ($1\ \Omega$, $2\ \Omega$, $3\ \Omega$ with $30\text{ V}$ Source)

Three resistors of $1\ \Omega$, $2\ \Omega$, and $3\ \Omega$ are connected in series across a $30\text{ V}$ battery. Find the current in the circuit and the potential difference across each resistor.

**Idea / Strategy:** Combine the series resistors into a single equivalent resistance $R_{\text{eq}}$, find the total current using $i = \frac{V}{R_{\text{eq}}}$, and check the individual voltage drops.

**Step 1:** Compute the equivalent resistance of the three series resistors:

$$
R_{\text{eq}} = 1\ \Omega + 2\ \Omega + 3\ \Omega = 6\ \Omega
$$

**Step 2:** Calculate the current drawn from the $30\text{ V}$ source:

$$
i = \frac{V}{R_{\text{eq}}} = \frac{30\text{ V}}{6\ \Omega} = 5\text{ A}
$$

**Step 3:** Find the voltage across each resistor using $V_k = i R_k$ (or voltage division):

$$
V_1 = (5\text{ A})(1\ \Omega) = 5\text{ V}, \quad V_2 = (5\text{ A})(2\ \Omega) = 10\text{ V}, \quad V_3 = (5\text{ A})(3\ \Omega) = 15\text{ V}
$$

As a quick check, $5\text{ V} + 10\text{ V} + 15\text{ V} = 30\text{ V}$, matching the source voltage.

**Answer:** The current in the circuit is $5\text{ A}$.

---

### Example 3: Equipotential Node Identification ($V_1, V_2$) for Parallel Networks

Consider two resistor networks between terminals $A$ (at potential $V_1$) and $B$ (at potential $V_2$):
1. Four resistors are arranged between a top conducting rail and a bottom conducting rail, with $A$ on the top rail and $B$ on the bottom rail.
2. Three identical resistors, each of resistance $R$, are placed in a row between $A$ and $B$, with a zero-resistance wire connecting $A$ to the junction between the second and third resistors, and another zero-resistance wire connecting $B$ to the junction between the first and second resistors.

Determine the configuration in (1) and find $R_{\text{eq}}$ between $A$ and $B$ in (2).

**Idea / Strategy:** Label every point connected by an ideal zero-resistance wire with the same potential ($V_1$ or $A$, and $V_2$ or $B$). Any resistor whose two ends are at $V_1$ and $V_2$ is in parallel with the others.

**Step 1 (Network 1):** Every point along the top rail is connected by a zero-resistance wire to terminal $A$, so every top terminal of the four resistors is at potential $V_1$. Every point along the bottom rail is connected to terminal $B$, so every bottom terminal is at potential $V_2$. Because all four resistors lie between $V_1$ and $V_2$ (points $A$ and $B$), **all four resistors are in parallel**.

**Step 2 (Network 2):** Label the nodes from left to right along the three resistors:
- The left end of the first resistor is $A$.
- The junction between the first and second resistors is wired directly to $B$, so it is at potential $B$.
- The junction between the second and third resistors is wired directly to $A$, so it is at potential $A$.
- The right end of the third resistor is $B$.

Looking at each resistor's endpoints:
- Resistor 1 is connected between $A$ and $B$.
- Resistor 2 is connected between $B$ and $A$.
- Resistor 3 is connected between $A$ and $B$.

All three resistors are connected between the exact same pair of nodes $A$ and $B$, so all three are in **parallel**.

**Step 3:** Compute the equivalent resistance of the three parallel resistors of value $R$:

$$
\frac{1}{R_{\text{eq}}} = \frac{1}{R} + \frac{1}{R} + \frac{1}{R} = \frac{3}{R}
$$

$$
R_{\text{eq}} = \frac{R}{3}
$$

**Answer:** In (1), all resistors are in parallel between $V_1$ and $V_2$. In (2), $R_{\text{eq}} = \frac{R}{3}$.

---

### Example 4: Combined Series-Parallel Circuit with Current Division

A $3\ \Omega$ resistor $R$ is connected in series with a parallel pair of resistors $R_1 = 3\ \Omega$ and $R_2 = 6\ \Omega$, and the entire combination is connected across a $30\text{ V}$ battery. Find the total current $I$ and the branch currents $I_1$ (through $R_1$) and $I_2$ (through $R_2$).

![Circuit diagram of three resistors in a combined series-parallel network](assets/series-parallel-resistors.webp)
*Figure: Circuit diagram of a combined series-parallel network with one resistor connected in series with a parallel pair of resistors.*

**Idea / Strategy:** First reduce the parallel pair ($R_1$ and $R_2$) to a single resistance $R'$, combine $R'$ in series with $R$ to find total current $I$, and then use current division to find $I_1$ and $I_2$.

**Step 1:** Find the equivalent resistance $R'$ of the parallel combination of $R_1 = 3\ \Omega$ and $R_2 = 6\ \Omega$:

$$
R' = \frac{R_1 R_2}{R_1 + R_2} = \frac{3 \times 6}{3 + 6} = \frac{18}{9} = 2\ \Omega
$$

**Step 2:** Combine $R = 3\ \Omega$ and $R' = 2\ \Omega$ in series to find the total resistance and total current $I$:

$$
R_{\text{eq}} = R + R' = 3\ \Omega + 2\ \Omega = 5\ \Omega
$$

$$
I = \frac{30\text{ V}}{5\ \Omega} = 6\text{ A}
$$

**Step 3:** Divide the total current $I = 6\text{ A}$ between $R_1 = 3\ \Omega$ and $R_2 = 6\ \Omega$:

$$
I_1 = I \left(\frac{R_2}{R_1 + R_2}\right) = 6 \left(\frac{6}{3 + 6}\right) = 4\text{ A}
$$

$$
I_2 = I \left(\frac{R_1}{R_1 + R_2}\right) = 6 \left(\frac{3}{3 + 6}\right) = 2\text{ A}
$$

Check: $I_1 + I_2 = 4\text{ A} + 2\text{ A} = 6\text{ A} = I$, and the ratio $I_1 : I_2 = 4 : 2 = 2 : 1$ matches $\frac{1}{3} : \frac{1}{6}$.

**Answer:** $I = 6\text{ A}$, $I_1 = 4\text{ A}$, and $I_2 = 2\text{ A}$.

![Voltage divider](assets/voltage-divider.webp)
*Figure: Voltage divider.*

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equivalent resistance | $R_{\text{eq}} = \frac{V}{i}$ | Ratio of applied voltage $V$ to total current $i$ (ohms, $\Omega$) |
| Series equivalent resistance | $R_{\text{eq}} = R_1 + R_2 + \dots + R_n$ | Always greater than the largest resistor ($\Omega$) |
| Series voltage division | $V_k = \frac{R_k}{R_1 + R_2 + \dots + R_n} V$ | Potential drop across the $k$-th series resistor (volts, $\text{V}$) |
| Parallel equivalent resistance | $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}$ | Always less than the smallest resistor ($\Omega$) |
| Parallel current division | $I_1 : I_2 : \dots : I_n = \frac{1}{R_1} : \frac{1}{R_2} : \dots : \frac{1}{R_n}$ | Branch currents split inversely with resistance (amperes, $\text{A}$) |

## Common Mistakes and JEE Traps

1. **Assuming equal current means elements are in series:**
   - **Wrong:** "Resistors $A$ and $B$ carry the same current, so they must be in series."
   - **Right:** Resistors in series always carry equal current, but equal current alone does not guarantee a series connection (for example, two identical resistors in parallel carry equal current). Always verify there is no junction between them.

2. **Forgetting to take the reciprocal in parallel combinations:**
   - **Wrong:** Computing $\frac{1}{R_1} + \frac{1}{R_2} = \frac{1}{2} + \frac{1}{6} = \frac{2}{3}$ and reporting $R_{\text{eq}} = \frac{2}{3}\ \Omega$.
   - **Right:** That sum is $\frac{1}{R_{\text{eq}}}$, not $R_{\text{eq}}$. Always invert at the end: $R_{\text{eq}} = \frac{3}{2} = 1.5\ \Omega$, and verify that $R_{\text{eq}}$ is smaller than the smallest resistor.

3. **Swapping the numerator in the two-resistor current divider:**
   - **Wrong:** Writing $I_1 = I \frac{R_1}{R_1 + R_2}$ for parallel resistors.
   - **Right:** Current prefers the path of *lower* resistance, so $I_1$ is proportional to $R_2$: $I_1 = I \frac{R_2}{R_1 + R_2}$.

4. **Missing hidden parallel connections due to bent wires:**
   - **Wrong:** Treating resistors as being in series simply because they are drawn in a straight line on paper.
   - **Right:** Ideal connecting wires have zero resistance and keep connected nodes at the same potential. Always label equipotential nodes ($V_1, V_2$ or $A, B$) before deciding whether resistors are in series or parallel.

## Quick Check (Try It Yourself)

1. Three resistors of $2\ \Omega$, $4\ \Omega$, and $6\ \Omega$ are connected in series across a $24\text{ V}$ battery. What is the potential difference across the $4\ \Omega$ resistor?

<details>
<summary>Show Answer & Explanation</summary>

Using the series voltage division formula with $R_1 = 2\ \Omega$, $R_2 = 4\ \Omega$, $R_3 = 6\ \Omega$, and $V = 24\text{ V}$:

$$
V_2 = \left(\frac{4}{2 + 4 + 6}\right) \times 24\text{ V} = \frac{4}{12} \times 24\text{ V} = 8\text{ V}
$$

</details>

2. Two resistors of $6\ \Omega$ and $12\ \Omega$ are connected in parallel. Without doing a full calculation, must their equivalent resistance be greater than $12\ \Omega$, between $6\ \Omega$ and $12\ \Omega$, or less than $6\ \Omega$? Find the exact value.

<details>
<summary>Show Answer & Explanation</summary>

In a parallel combination, $R_{\text{eq}}$ is always **less than the smallest resistor**, so it must be less than $6\ \Omega$.

Calculating the exact value:

$$
R_{\text{eq}} = \frac{6 \times 12}{6 + 12} = \frac{72}{18} = 4\ \Omega
$$

</details>

3. A total current of $10\text{ A}$ enters a parallel combination of $R_1 = 2\ \Omega$ and $R_2 = 3\ \Omega$. Find the current $I_1$ through the $2\ \Omega$ resistor.

<details>
<summary>Show Answer & Explanation</summary>

Using the parallel current division formula for two resistors:

$$
I_1 = I \left(\frac{R_2}{R_1 + R_2}\right) = 10\text{ A} \left(\frac{3}{2 + 3}\right) = 10\text{ A} \times \frac{3}{5} = 6\text{ A}
$$

</details>

