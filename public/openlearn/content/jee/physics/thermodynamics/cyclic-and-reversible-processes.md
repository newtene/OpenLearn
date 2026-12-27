# Cyclic and Reversible Processes

## Introduction

Imagine riding a Ferris wheel: you start at the bottom, climb to the top, and eventually return to the exact same seat height where you began. Your net change in height for the full round trip is zero, yet the motor still had to do work and burn energy along the way. In thermodynamics, a **cyclic process** works the exact same way a gas goes through a series of expansions, compressions, heating, and cooling, and returns to its exact starting state. Understanding cyclic processes is the foundation of how heat engines, refrigerators, and power plants operate.

Alongside cyclic processes, physicists also study an idealized benchmark called a **reversible process**, where a system changes so gently and cleanly that it can trace its path backward without leaving any trace on the surroundings.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Thermodynamic state variables: pressure ($P$), volume ($V$), and temperature ($T$).
- The First Law of Thermodynamics: $\Delta Q = \Delta U + \Delta W$.
- Work done by a gas during volume change: $\Delta W = \int P\,dV$ (area under a $P$-$V$ curve).

---

## Cyclic Processes and Closed Loops on a P-V Diagram

![Closed-loop cyclic thermodynamic process on a pressure-volume diagram](assets/pv-simple-cycle.webp)
*Figure: A cyclic thermodynamic process shown as a closed loop on a pressure-volume diagram, where the enclosed area represents the net work.*

### Returning to the Starting State

A **cyclic process** is a thermodynamic process in which a system undergoes a series of changes and finally returns to its initial state. Because every state variable returns to its original value at the end of a complete cycle, the initial and final temperatures are identical:

$$
T_i = T_f
$$

Internal energy ($U$) is a state function it depends only on the initial and final states of the system, not on the path taken between them. For an ideal gas, $U$ depends solely on temperature. Since the system returns to its initial state ($T_f = T_i$), the initial and final internal energies are equal:

$$
U_i = U_f
$$

Therefore, the net change in internal energy over one complete cycle is always zero:

$$
\Delta U = U_f - U_i = 0
$$

Now apply the First Law of Thermodynamics to one complete cycle:

$$
\Delta Q_{\text{cyclic}} = \Delta U + \Delta W_{\text{cyclic}}
$$

Substituting $\Delta U = 0$ gives the fundamental energy balance for any cyclic process:

$$
\Delta Q_{\text{cyclic}} = \Delta W_{\text{cyclic}}
$$

In words: the net heat absorbed by the system over a full cycle is completely converted into net work done by the system (or vice versa).

### Closed-Loop Representation and Work Done

On a $P$-$V$ diagram (with pressure $P$ on the vertical axis and volume $V$ on the horizontal axis), a cyclic process forms a **closed loop** because the starting point and ending point coincide.

To see what the enclosed area represents, split the loop into two parts:
1. An **upper path** where the gas expands from $V_{\min}$ to $V_{\max}$ (doing positive work equal to the area under the upper curve).
2. A **lower path** where the gas is compressed back from $V_{\max}$ to $V_{\min}$ (doing negative work whose magnitude is the area under the lower curve).

When you add these two contributions together, the area beneath the lower curve cancels out, leaving only the **area enclosed inside the loop**:

$$
|\Delta W_{\text{cyclic}}| = \text{Area enclosed by the loop on the } P\text{-}V \text{ diagram}
$$

### Sign Convention: Clockwise vs. Counter-Clockwise

The direction in which the cycle is traversed determines whether the net work done by the gas is positive or negative:

- **Clockwise (CW) loop on a $P$-$V$ diagram:** Expansion happens at a higher pressure than compression, so the positive expansion work outweighs the negative compression work.

$$
\Delta W_{\text{cyclic}} > 0 \quad (\text{clockwise on } P\text{-}V \text{ diagram})
$$

- **Counter-clockwise (CCW) loop on a $P$-$V$ diagram:** Compression happens at a higher pressure than expansion, so net work is done *on* the gas.

$$
\Delta W_{\text{cyclic}} < 0 \quad (\text{counter-clockwise on } P\text{-}V \text{ diagram})
$$

### Sign Reversal on V-P Diagrams

Always check which variable is plotted on which axis before assigning a sign to the work. If the axes are swapped so that volume ($V$) is on the vertical axis and pressure ($P$) is on the horizontal axis (a **$V$-$P$ diagram**) the orientation of the loop flips. As a result, **the signs of work are reversed**:

| Diagram Type | Clockwise (CW) Loop | Counter-Clockwise (CCW) Loop |
| :--- | :--- | :--- |
| $P$-$V$ diagram ($P$ vertical, $V$ horizontal) | $\Delta W > 0$ (positive) | $\Delta W < 0$ (negative) |
| $V$-$P$ diagram ($V$ vertical, $P$ horizontal) | $\Delta W < 0$ (negative) | $\Delta W > 0$ (positive) |

---

## Progressive Worked Examples

### Example 1: Rectangular Cycle on a P-V Diagram

An ideal gas undergoes a clockwise rectangular cycle $ABCD$ on a $P$-$V$ diagram. The pressure varies between $1 \times 10^5\text{ Pa}$ and $3 \times 10^5\text{ Pa}$, and the volume varies between $2\text{ l}$ and $6\text{ l}$. Find the net work done by the gas and the net heat absorbed in one complete cycle.

**Idea / Strategy:** On a $P$-$V$ diagram, the net work in a cyclic process equals the area of the closed loop, with a positive sign because the cycle is clockwise. Then use $\Delta Q_{\text{cyclic}} = \Delta W_{\text{cyclic}}$.

**Step 1: Convert volume difference to SI units ($\text{m}^3$).**
Since $1\text{ l} = 10^{-3}\text{ m}^3$:

$$
\Delta V = 6\text{ l} - 2\text{ l} = 4\text{ l} = 4 \times 10^{-3}\text{ m}^3
$$

**Step 2: Calculate the pressure difference.**

$$
\Delta P = 3 \times 10^5\text{ Pa} - 1 \times 10^5\text{ Pa} = 2 \times 10^5\text{ Pa}
$$

**Step 3: Compute the area of the rectangle and assign the sign.**
Since the loop is clockwise on a $P$-$V$ diagram, $\Delta W_{\text{cyclic}} > 0$:

$$
\Delta W_{\text{cyclic}} = +\Delta P \times \Delta V = (2 \times 10^5\text{ Pa}) \times (4 \times 10^{-3}\text{ m}^3) = +800\text{ J}
$$

**Step 4: Find the net heat absorbed.**
Since $\Delta U = 0$ for a full cycle:

$$
\Delta Q_{\text{cyclic}} = \Delta W_{\text{cyclic}} = +800\text{ J}
$$

---

### Example 2: Sign Reversal on a V-P Diagram

A gas is taken through a clockwise triangular cycle on a $V$-$P$ diagram (with $V$ on the vertical axis and $P$ on the horizontal axis). The base along the $P$-axis spans from $2 \times 10^5\text{ Pa}$ to $5 \times 10^5\text{ Pa}$, and the height along the $V$-axis spans from $1\text{ l}$ to $5\text{ l}$. Find the net work done by the gas in one cycle.

**Idea / Strategy:** The magnitude of work still equals the area of the triangle, $\frac{1}{2} \times \Delta P \times \Delta V$. However, because the plot is a $V$-$P$ diagram, a clockwise loop gives *negative* net work.

**Step 1: Compute the area of the triangle.**

$$
\Delta P = 5 \times 10^5 - 2 \times 10^5 = 3 \times 10^5\text{ Pa}
$$

$$
\Delta V = (5 - 1)\text{ l} = 4 \times 10^{-3}\text{ m}^3
$$

$$
\text{Area} = \frac{1}{2} \times (3 \times 10^5\text{ Pa}) \times (4 \times 10^{-3}\text{ m}^3) = 600\text{ J}
$$

**Step 2: Apply the $V$-$P$ sign rule.**
On a $V$-$P$ diagram, a clockwise loop corresponds to negative work:

$$
\Delta W_{\text{cyclic}} = -600\text{ J}
$$

---

### Example 3: Bowtie Cyclic Process (1432) on a P-V Diagram

Find the work done by an ideal gas during the bowtie cyclic process $1 \to 4 \to 3 \to 2 \to 1$ (intersecting at point $O$) on a $P$-$V$ diagram, given:
- $P_3 = 4 \times 10^5\text{ Pa}$
- $P_0 = 3 \times 10^5\text{ Pa}$ (pressure at the intersection point $O$)
- $P_1 = 10^5\text{ Pa}$
- $V_2 - V_1 = 10\text{ l}$ (horizontal base of the lower triangle $\triangle 1O2$ at pressure $P_1$)
- $V_4 - V_3 = 5\text{ l}$ (horizontal base of the upper triangle $\triangle 3O4$ at pressure $P_3$)

**Idea / Strategy:** A self-intersecting "bowtie" cycle splits into two separate triangular loops meeting at $O$: a lower triangle $\triangle 1O2$ and an upper triangle $\triangle 3O4$. We can check the consistency of the upper base using similar triangles ($\triangle 3O4 \sim \triangle 2O1$), compute each triangle's area separately, assign signs based on whether each sub-loop is clockwise (CW) or counter-clockwise (CCW), and add them to get the net work.

**Step 1: Verify the geometry using similar triangles.**
Because segments $34$ and $12$ are horizontal isobars, $\triangle 3O4$ and $\triangle 2O1$ are similar triangles. Their heights from $O$ are:

$$
h_{\text{lower}} = P_0 - P_1 = 3 \times 10^5\text{ Pa} - 1 \times 10^5\text{ Pa} = 2 \times 10^5\text{ Pa}
$$

$$
h_{\text{upper}} = P_3 - P_0 = 4 \times 10^5\text{ Pa} - 3 \times 10^5\text{ Pa} = 1 \times 10^5\text{ Pa}
$$

By similar triangles, the ratio of bases equals the ratio of heights:

$$
\frac{V_4 - V_3}{V_2 - V_1} = \frac{h_{\text{upper}}}{h_{\text{lower}}} = \frac{1 \times 10^5}{2 \times 10^5} = \frac{1}{2}
$$

This confirms $V_4 - V_3 = \frac{1}{2}(10\text{ l}) = 5\text{ l} = 5 \times 10^{-3}\text{ m}^3$.

**Step 2: Calculate the work for the lower triangle ($\triangle 1O2$).**
Following the path $1 \to O \to 2 \to 1$, the lower loop is **clockwise (CW)**, so its work is positive:

$$
W_{1O2} = +\frac{1}{2} \times b_{\text{lower}} \times h_{\text{lower}} = +\frac{1}{2} \times (10 \times 10^{-3}\text{ m}^3) \times (2 \times 10^5\text{ Pa}) = +10^3\text{ J} = +1000\text{ J}
$$

**Step 3: Calculate the work for the upper triangle ($\triangle 3O4$).**
Following the path $O \to 4 \to 3 \to O$, the upper loop is **counter-clockwise (CCW)**, so its work is negative:

$$
W_{3O4} = -\frac{1}{2} \times b_{\text{upper}} \times h_{\text{upper}} = -\frac{1}{2} \times (5 \times 10^{-3}\text{ m}^3) \times (1 \times 10^5\text{ Pa}) = -2.5 \times 10^2\text{ J} = -250\text{ J}
$$

**Step 4: Sum the two works to find the net work for cycle $1432$.**

$$
W_{\text{net}} = W_{1O2} + W_{3O4} = +1000\text{ J} + (-250\text{ J}) = 750\text{ J}
$$

---

## Reversible Processes

![Pressure-volume diagram comparing a slow reversible path with an irreversible path](assets/reversible-pv-curve.webp)
*Figure: Comparison of a slow, quasi-static reversible curve (solid) and a non-equilibrium irreversible path (dashed) on a pressure-volume diagram.*

### What Makes a Process Reversible?

A **reversible process** is one that can be reversed in such a way that all changes taking place in the direct process are exactly retraced in the inverse order and opposite sense, leaving no changes behind in the system or its surroundings.

Reversibility in physics is an **ideal concept** that cannot be realized in practice. However, it serves as a crucial theoretical limit.

For a process to be reversible, it must satisfy two strict conditions:
1. It must be **quasi-static**.
2. It must be **non-dissipative**.

### Condition 1: Quasi-Static Execution

A gaseous system is said to be in **thermodynamic equilibrium** when unique values of $P$, $V$, and $T$ can be specified for the entire system at a given moment.

In practice, no real system achieves exact thermodynamic equilibrium during a change because different parts of the system do not attain the same values of $P$, $V$, and $T$ all at once. However, if the process is carried out **very slowly**, the system remains in *almost* thermodynamic equilibrium at every instant. Such an infinitely slow process is called a **quasi-static process**.

### Condition 2: Non-Dissipative Behavior

A process is **non-dissipative** if no heat dissipation (such as energy loss due to friction, viscosity, or inelastic effects) takes place during the process.

### Bidirectional P-V Curve

Because a reversible process passes through a continuous sequence of well-defined equilibrium states ($P, V, T$) without any dissipative losses, it can be represented as a smooth, solid curve on a $P$-$V$ diagram between initial state $i$ and final state $f$ with **bidirectional arrows** meaning the system can move forward ($i \to f$) or backward ($f \to i$) along the exact same curve.

```mermaid
flowchart TD
    A["Thermodynamic Process (i to f)"] --> B{"Is it quasi-static?\n(Very slow; unique P, V, T at each instant)"}
    B -- No --> E["Irreversible Process"]
    B -- Yes --> C{"Is it non-dissipative?\n(No heat dissipation)"}
    C -- No --> E
    C -- Yes --> D["Reversible Process\n(Bidirectional P-V curve)"]
```

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Cyclic temperature change | $T_i = T_f$ | Initial and final temperatures are equal ($\text{K}$) |
| Cyclic internal energy change | $\Delta U = U_f - U_i = 0$ | Net change in internal energy over a full cycle ($\text{J}$) |
| Cyclic First Law relation | $\Delta Q_{\text{cyclic}} = \Delta W_{\text{cyclic}}$ | Net heat absorbed equals net work done ($\text{J}$) |
| Net work in a cyclic process | $\|\Delta W_{\text{cyclic}}\| = \text{Loop Area}$ | Area enclosed on the $P$-$V$ diagram ($\text{J}$) |
| Sign on $P$-$V$ diagram | $\text{CW} \implies \Delta W > 0$, $\text{CCW} \implies \Delta W < 0$ | Work done by the gas ($\text{J}$) |
| Sign on $V$-$P$ diagram | $\text{CW} \implies \Delta W < 0$, $\text{CCW} \implies \Delta W > 0$ | Reversed sign convention when axes swap ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check the axes ($P$-$V$ vs. $V$-$P$):**
   - **Wrong:** Assuming every clockwise loop always gives positive work ($\Delta W > 0$).
   - **Right:** A clockwise loop gives $\Delta W > 0$ *only* when $P$ is on the vertical axis and $V$ is on the horizontal axis. On a $V$-$P$ diagram, a clockwise loop gives $\Delta W < 0$.

2. **Adding areas blindly in a self-intersecting (bowtie) loop:**
   - **Wrong:** Adding the areas of both triangles in a figure-eight/bowtie cycle with the same sign.
   - **Right:** Trace the arrows carefully around each sub-loop. One loop is clockwise ($+$) and the other is counter-clockwise ($-$), so their signed works partially cancel.

3. **Thinking $\Delta Q = 0$ in a cyclic process:**
   - **Wrong:** Writing $\Delta Q = 0$ because the system returns to its initial state.
   - **Right:** Only state functions like $\Delta U$ and $\Delta T$ are zero for a complete cycle. Heat ($\Delta Q$) and work ($\Delta W$) are path-dependent and non-zero, satisfying $\Delta Q_{\text{cyclic}} = \Delta W_{\text{cyclic}}$.

4. **Confusing "quasi-static" with "reversible":**
   - **Wrong:** Assuming any very slow process is automatically reversible.
   - **Right:** Being quasi-static is necessary, but not sufficient. A reversible process must be *both* quasi-static *and* non-dissipative (no heat dissipation).

---

## Quick Check (Try It Yourself)

**Question 1:** An ideal gas completes a full cyclic process and absorbs $450\text{ J}$ of net heat. What are the values of $\Delta U$ and $\Delta W_{\text{cyclic}}$ for this cycle?

<details>
<summary>Show Answer & Explanation</summary>

In any cyclic process, the initial and final states are identical ($T_i = T_f$ and $U_i = U_f$), so:

$$\Delta U = 0$$

By the First Law of Thermodynamics ($\Delta Q_{\text{cyclic}} = \Delta U + \Delta W_{\text{cyclic}}$):

$$
\Delta W_{\text{cyclic}} = \Delta Q_{\text{cyclic}} = 450\text{ J}
$$

</details>

**Question 2:** A gas undergoes a cyclic process represented by a circle of radius $r$ on a $V$-$P$ diagram (with $V$ on the vertical axis and $P$ on the horizontal axis). If the cycle is traversed counter-clockwise, what is the net work done by the gas?

<details>
<summary>Show Answer & Explanation</summary>

The magnitude of the work equals the area of the circular loop, $\pi r^2$ (with appropriate axis units). Because the axes are $V$-$P$ (reversed from the standard $P$-$V$ diagram), the sign convention is reversed: a counter-clockwise loop gives **positive** work:

$$
\Delta W_{\text{cyclic}} = +\pi r^2
$$

</details>

**Question 3:** Why is a real-world thermodynamic process never truly reversible?

<details>
<summary>Show Answer & Explanation</summary>

A reversible process requires two ideal conditions: it must be **quasi-static** (carried out infinitely slowly so the system has unique $P, V, T$ values at every instant) and **non-dissipative** (zero heat dissipation). In practice, parts of a system cannot achieve identical $P, V, T$ simultaneously, and some dissipative effects always occur, making true reversibility an ideal concept that cannot be realized in practice.

</details>

