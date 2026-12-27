## Introduction

In real electronic circuits, we rarely use a single isolated capacitor. Instead, engineers combine multiple capacitors or even stack multiple metal plates to achieve a target capacitance, share voltage safely across components, or store a specific amount of energy. Understanding how to simplify a network of capacitors into a single equivalent value is one of the most essential problem-solving skills in electrostatics.

Think of capacitors like water storage tanks connected by pipes. If you connect tanks in a line (series), the same volume of water must pass through each tank, but the total pressure drop splits across them. If you connect tanks side-by-side (parallel), they all experience the same water pressure, and the total stored water is the sum of what each tank holds.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The definition of capacitance ($C = \frac{Q}{V}$) and the parallel-plate capacitor formula ($C = \frac{A \varepsilon_0}{d}$).
- The electrostatic energy stored in a capacitor ($U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$).
- Basic Kirchhoff's Voltage Law (loop rule) and Gauss's law for conducting plates.

---

## Meaning of Equivalent Capacitance

Suppose you have a complicated network of capacitors connected between two terminals $A$ and $B$. If you place that network inside a black box and connect a battery of voltage $V$ across $A$ and $B$, a certain charge $Q$ will flow from the battery, and a certain total electrostatic energy $U$ will be stored.

**Equivalent capacitance** ($C_{eq}$) is the capacitance of a single capacitor that, when connected between the same two terminals $A$ and $B$ in place of the original network, produces the **exact same electrical effect**:
- The **same charge $Q$** flows through the battery and transfers between the terminal plates.
- The **same total electrostatic energy** is stored in the single capacitor as in the original network.

$$
C_{eq} = \frac{Q}{V}
$$

---

## Series Combination

When initially uncharged capacitors are connected end-to-side in a single path so that charges have **no alternative path** to flow, the combination is called a **series combination**.

### Derivation of Equivalent Capacitance

Consider three initially uncharged capacitors $C_1, C_2,$ and $C_3$ connected in series across terminals $A$ and $B$, with a battery of voltage $V$ applied across them. When the battery is connected, a charge $+Q$ leaves the positive terminal and reaches the left plate of $C_1$. By electrostatic induction, $-Q$ appears on the right plate of $C_1$, which pushes $+Q$ onto the left plate of $C_2$, and so on. Thus, **every capacitor in series carries the exact same charge $Q$**.

Applying Kirchhoff's Voltage Law around the closed loop gives:

$$
-\frac{Q}{C_1} - \frac{Q}{C_2} - \frac{Q}{C_3} + V = 0
$$

Rearranging for $\frac{V}{Q}$:

$$
\frac{V}{Q} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}
$$

Since $C_{eq} = \frac{Q}{V}$, we have $\frac{1}{C_{eq}} = \frac{V}{Q}$, which yields:

$$
\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3}
$$

In general, for $n$ capacitors in series:

$$
\frac{1}{C_{eq}} = \sum_{k=1}^{n} \frac{1}{C_k}
$$

### Salient Features of Series Combination

1. **Same Charge, Different Voltages:** All initially uncharged capacitors in series have the same charge $Q$, while the potential difference across each is $V_1 = \frac{Q}{C_1}$, $V_2 = \frac{Q}{C_2}$, $V_3 = \frac{Q}{C_3}$, with $V = V_1 + V_2 + V_3$.
2. **Inverse Proportionality of Voltage:** Because $V_k = \frac{Q}{C_k}$ and $Q$ is constant, the potential difference across a capacitor is inversely proportional to its capacitance ($V \propto \frac{1}{C}$):

$$
V_1 : V_2 : V_3 = \frac{1}{C_1} : \frac{1}{C_2} : \frac{1}{C_3}
$$

   Consequently, **the smallest capacitor gets the maximum potential difference**.
3. **Voltage Division Formula:** Each capacitor's share of the total voltage $V$ is:

$$
V_1 = \frac{\frac{1}{C_1}}{\frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} + \dots} V, \qquad V_2 = \frac{\frac{1}{C_2}}{\frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} + \dots} V
$$

4. **Upper Bound on $C_{eq}$:** In a series combination, the equivalent capacitance is **always less than the smallest capacitor** in the combination.
5. **Energy and Heat Loss:** The total energy stored in the combination is:

$$
U_{\text{combination}} = \frac{Q^2}{2C_1} + \frac{Q^2}{2C_2} + \frac{Q^2}{2C_3} = \frac{Q^2}{2C_{eq}}
$$

   Meanwhile, the energy supplied by the battery is $U_{\text{battery}} = QV = Q\left(\frac{Q}{C_{eq}}\right) = \frac{Q^2}{C_{eq}}$. Therefore:

$$
\frac{U_{\text{combination}}}{U_{\text{battery}}} = \frac{1}{2}
$$

   Half of the energy supplied by the battery is stored as electrostatic energy, and the other half is converted into heat through circuit resistance (when capacitors are initially uncharged).

---

## Parallel Combination

When one plate of each capacitor is connected together to a common terminal and the other plate of each capacitor is connected together to the second terminal, the combination is called a **parallel combination**.

![Circuit diagram showing multiple capacitors connected in parallel between two common nodes](assets/capacitors-in-parallel.webp)
*Figure: Circuit schematic illustrating multiple capacitors connected in parallel across two shared terminals.*

### Derivation of Equivalent Capacitance

Connect a battery of voltage $V$ across the parallel combination of $C_1, C_2,$ and $C_3$. Because all capacitors share the same two terminals, **all capacitors have the same potential difference $V$** across them. However, the total charge $Q$ supplied by the battery splits among the branches:

$$
Q = Q_1 + Q_2 + Q_3
$$

Using $Q_k = C_k V$ for each branch:

$$
Q = C_1 V + C_2 V + C_3 V = V(C_1 + C_2 + C_3)
$$

Dividing both sides by $V$ gives $C_{eq} = \frac{Q}{V}$:

$$
C_{eq} = C_1 + C_2 + C_3
$$

In general, for $n$ capacitors in parallel:

$$
C_{eq} = \sum_{k=1}^{n} C_k
$$

### Salient Features of Parallel Combination

1. **Same Potential Difference, Different Charges:** Every capacitor in parallel has the same voltage $V$ across it, while the charge on each is $Q_1 = C_1 V$, $Q_2 = C_2 V$, $Q_3 = C_3 V$.
2. **Direct Proportionality of Charge:** Since $V$ is common, the charge on a capacitor is directly proportional to its capacitance ($Q \propto C$):

$$
Q_1 : Q_2 : Q_3 = C_1 : C_2 : C_3
$$

   The charge division formulas are:

$$
Q_1 = \frac{C_1}{C_1 + C_2 + C_3} Q, \qquad Q_2 = \frac{C_2}{C_1 + C_2 + C_3} Q, \qquad Q_3 = \frac{C_3}{C_1 + C_2 + C_3} Q
$$

   Thus, **the maximum charge flows through the capacitor of largest capacitance**.
3. **Lower Bound on $C_{eq}$:** In a parallel combination, the equivalent capacitance is **always greater than the largest capacitor** in the combination.
4. **Energy and Heat Loss:** The total energy stored is:

$$
U_{\text{combination}} = \frac{1}{2}C_1 V^2 + \frac{1}{2}C_2 V^2 + \frac{1}{2}C_3 V^2 = \frac{1}{2}(C_1 + C_2 + C_3)V^2 = \frac{1}{2}C_{eq}V^2
$$

   The energy supplied by the battery is $U_{\text{battery}} = QV = C_{eq}V^2$, so once again:

$$
\frac{U_{\text{combination}}}{U_{\text{battery}}} = \frac{1}{2}
$$

   Half the battery's energy is stored as electrostatic potential energy and half is dissipated as heat (if all capacitors are initially uncharged).

---

## Infinite Ladder Networks and Infinite Geometric Series

Some capacitor networks contain an infinite number of capacitors arranged in a repeating pattern. When capacitors are connected in series with capacitances forming a geometric progression (or when an infinite ladder reduces to a geometric series), we evaluate the sum using the **infinite geometric series formula**:

$$
S_{\infty} = \frac{a}{1 - r} \qquad (|r| < 1)
$$

where $a$ is the first term and $r$ is the common ratio.

Let us see this in action with a classic infinite series network.

### Example 1: Infinite Geometric Series of Capacitors

**Idea / Strategy:** Write $\frac{1}{C_{eq}}$ as an infinite sum, factor out $\frac{1}{C}$, and apply $S_\infty = \frac{a}{1 - r}$.

An infinite number of capacitors of capacitances $C, 4C, 16C, \dots, \infty$ are connected in series. Find their resultant capacitance.

Let the equivalent capacitance of the combination be $C_{eq}$. Using the series formula:

$$
\frac{1}{C_{eq}} = \frac{1}{C} + \frac{1}{4C} + \frac{1}{16C} + \dots \infty
$$

Factor out $\frac{1}{C}$:

$$
\frac{1}{C_{eq}} = \frac{1}{C}\left[1 + \frac{1}{4} + \frac{1}{16} + \dots \infty\right]
$$

The expression in brackets is an infinite geometric progression (G.P.) with first term $a = 1$ and common ratio $r = \frac{1}{4}$. Applying $S_\infty = \frac{a}{1 - r}$:

$$
\frac{1}{C_{eq}} = \frac{1}{C} \times \frac{1}{1 - \frac{1}{4}} = \frac{1}{C} \times \frac{4}{3}
$$

Taking the reciprocal gives the resultant capacitance:

$$
C_{eq} = \frac{3C}{4}
$$

---

## Combination of Parallel Plates

When multiple parallel conducting plates of area $A$ and separation $d$ are stacked together and wired to terminals, we can find $C_{eq}$ using two reliable techniques:
1. **Redrawing the circuit** by grouping plates connected to the same terminal (common potential).
2. **Tracking inner and outer face charge densities** using Gauss's law (opposing faces carry equal and opposite charges, and the electric field inside a conductor is zero).

![Schematic diagram of a parallel-plate capacitor with plate area A, separation d, charge plus or minus Q, and electric field E](assets/parallel-plate-capacitor.webp)
*Figure: Schematic of a parallel-plate capacitor showing two plates of area A separated by distance d, carrying charge +Q and -Q with a uniform electric field E between them.*

### Case A: 4-Plate System ($A, C$ to $X$ and $B, D$ to $Y$)

Consider four parallel plates $A, B, C,$ and $D$, each of area $A$ and adjacent plate separation $d$. These four plates form three parallel-plate regions: between $A$ and $B$, between $B$ and $C$, and between $C$ and $D$. Each adjacent pair has capacitance:

$$
C = \frac{\varepsilon_0 A}{d}
$$

Suppose plates $A$ and $C$ are connected to terminal $X$, and plates $B$ and $D$ are connected to terminal $Y$.

**Method 1: Tracking Charge Densities**
Connect a battery across $X$ and $Y$ so that $X$ is positive and $Y$ is negative. Label the eight plate faces from top to bottom as $a, b$ (on plate $A$), $c, d$ (on plate $B$), $e, f$ (on plate $C$), and $g, h$ (on plate $D$). Let $\sigma_4$ be the charge density on the outermost top face $a$, and $\sigma_1, \sigma_2, \sigma_3$ be the charge densities on faces $b, e,$ and $f$ respectively.
- By Gauss's law, facing surfaces carry equal and opposite charge densities: face $c$ has $-\sigma_1$, face $d$ has $-\sigma_2$, and face $g$ has $-\sigma_3$.
- The outermost bottom face $h$ carries $-\sigma_4$ so that total charge on $X$ and $Y$ is equal and opposite.
- Because the electric field at any point inside a conductor must be zero, the net charge on the outermost faces must vanish: $\sigma_4 = 0$.

**Method 2: Redrawing the Circuit**
Since $A$ and $C$ are at potential $X$, and $B$ and $D$ are at potential $Y$:
- Capacitor 1 (faces $b$ and $c$, between $A$ and $B$) is across $X$ and $Y$.
- Capacitor 2 (faces $d$ and $e$, between $B$ and $C$) is across $Y$ and $X$.
- Capacitor 3 (faces $f$ and $g$, between $C$ and $D$) is across $X$ and $Y$.

Thus $V_{AB} = V_{BC} = V_{CD}$, meaning all three capacitors are in **parallel**:

$$
C_{eq} = C_1 + C_2 + C_3 = \frac{3 A \varepsilon_0}{d}
$$

### Case B: 4-Plate System with Outer Plates Joined

Now suppose four plates (faces $a, b$ on plate 1; $c, d$ on plate 2; $e, f$ on plate 3; $g, h$ on plate 4) are connected such that plates 1 and 4 go to terminal $B$, while plates 2 and 3 go to terminal $A$.

- Between plate 2 and plate 3 (faces $d$ and $e$), both plates are connected to the same terminal $A$, so their potential is identical. Because there is no potential difference, there is no electric field between them, and the charge on faces $d$ and $e$ is **zero**.
- Only the top gap (between 1 and 2, faces $b$ and $c$) and the bottom gap (between 3 and 4, faces $f$ and $g$) form active capacitors, both connected between $A$ and $B$ in parallel:

$$
C_{eq} = C_1 + C_2 = \frac{2 A \varepsilon_0}{d}
$$

---

## Progressive Worked Examples

### Example 2: Mixed Series-Parallel Network

**Idea / Strategy:** Simplify the obvious series or parallel branch first to find $C_{eq}$, compute the total charge from the battery, and work backward to find individual voltages and charges.

In a circuit powered by a $30\text{ V}$ battery, a $1\text{ }\mu\text{F}$ capacitor and a $2\text{ }\mu\text{F}$ capacitor are connected in parallel, and this combination is connected in series with a $6\text{ }\mu\text{F}$ capacitor. Find the charge on the $6\text{ }\mu\text{F}$ capacitor and on the $1\text{ }\mu\text{F}$ capacitor.

1. **Simplify the parallel branch:** The $1\text{ }\mu\text{F}$ and $2\text{ }\mu\text{F}$ capacitors are in parallel, so their combined capacitance is:

$$
C_p = 1\text{ }\mu\text{F} + 2\text{ }\mu\text{F} = 3\text{ }\mu\text{F}
$$

2. **Combine with the series capacitor:** Now $3\text{ }\mu\text{F}$ and $6\text{ }\mu\text{F}$ are in series:

$$
C_{eq} = \frac{3 \times 6}{3 + 6} = \frac{18}{9} = 2\text{ }\mu\text{F}
$$

3. **Find total charge:** The charge flowing through the $30\text{ V}$ cell is:

$$
Q = C_{eq} V = 2\text{ }\mu\text{F} \times 30\text{ V} = 60\text{ }\mu\text{C}
$$

   Since the $3\text{ }\mu\text{F}$ equivalent branch and the $6\text{ }\mu\text{F}$ capacitor are in series, the charge on the $6\text{ }\mu\text{F}$ capacitor is $60\text{ }\mu\text{C}$.

4. **Find the charge on the $1\text{ }\mu\text{F}$ capacitor:** The potential difference across the $3\text{ }\mu\text{F}$ parallel combination is:

$$
V_p = \frac{Q}{C_p} = \frac{60\text{ }\mu\text{C}}{3\text{ }\mu\text{F}} = 20\text{ V}
$$

   Therefore, the charge on the $1\text{ }\mu\text{F}$ capacitor is:

$$
Q_{1\mu\text{F}} = 1\text{ }\mu\text{F} \times 20\text{ V} = 20\text{ }\mu\text{C}
$$

### Example 3: Parallel Combination Energy and Heat

**Idea / Strategy:** Use $C_{eq} = \sum C_n$ for parallel capacitors, then compare $U_{\text{total}} = \frac{1}{2}C_{eq}V^2$ against the battery work $QV$ to find heat dissipated.

Three initially uncharged capacitors of capacitances $1\text{ }\mu\text{F}$, $2\text{ }\mu\text{F}$, and $3\text{ }\mu\text{F}$ are connected in parallel to a $10\text{ V}$ battery. Find: (i) charge flown from the battery, (ii) total energy stored, (iii) heat produced in the circuit, and (iv) potential energy in the $3\text{ }\mu\text{F}$ capacitor.

1. **Charge flown from the battery:**

$$
C_{eq} = 1 + 2 + 3 = 6\text{ }\mu\text{F}
$$

$$
Q = C_{eq}V = 6\text{ }\mu\text{F} \times 10\text{ V} = 60\text{ }\mu\text{C}
$$

2. **Total energy stored in the capacitors:**

$$
U_{\text{total}} = \frac{1}{2} C_{eq} V^2 = \frac{1}{2} \times 6\text{ }\mu\text{F} \times (10\text{ V})^2 = 300\text{ }\mu\text{J}
$$

3. **Heat produced in the circuit:** The battery supplies $U_{\text{battery}} = QV = 60\text{ }\mu\text{C} \times 10\text{ V} = 600\text{ }\mu\text{J}$, so:

$$
\text{Heat produced} = 600\text{ }\mu\text{J} - 300\text{ }\mu\text{J} = 300\text{ }\mu\text{J}
$$

4. **Potential energy in the $3\text{ }\mu\text{F}$ capacitor:**

$$
U_{3\mu\text{F}} = \frac{1}{2} \times 3\text{ }\mu\text{F} \times (10\text{ V})^2 = 150\text{ }\mu\text{J}
$$

### Example 4: 4-Plate System with Plates 1 and 3 Joined

**Idea / Strategy:** Number the plates $1, 2, 3, 4$ from top to bottom, assign potentials $V$ to $A$ and $0$ to $B$, and redraw the three gaps as a mixed series-parallel circuit.

Four parallel plates $1, 2, 3, 4$ of area $A$ are placed with adjacent separation $d$. Plates $1$ and $3$ are connected together by a wire, plate $2$ is connected to terminal $A$, and plate $4$ is connected to terminal $B$. Find the equivalent capacitance between $A$ and $B$.

1. **Identify the three capacitors:** Each adjacent gap has capacitance $C = \frac{A\varepsilon_0}{d}$.
   - Gap $(1, 2)$ is between common node $(1, 3)$ and terminal $A$.
   - Gap $(2, 3)$ is between terminal $A$ and common node $(1, 3)$.
   - Gap $(3, 4)$ is between common node $(1, 3)$ and terminal $B$.

2. **Redraw the circuit:** Gaps $(1, 2)$ and $(2, 3)$ both lie between $A$ and node $(1, 3)$, so they are in **parallel**, giving $C + C = 2C$. This $2C$ combination is in **series** with gap $(3, 4)$ of capacitance $C$ to reach terminal $B$.

3. **Compute $C_{eq}$:**

$$
C_{eq} = \frac{(2C)(C)}{2C + C} = \frac{2C}{3} = \frac{2 A \varepsilon_0}{3d}
$$

### Example 5: 5-Plate Arrangement Using Charge Distribution

**Idea / Strategy:** Assign unknown charges $x$ and $y$ on the facing surfaces, equate potential differences for plates connected to the same node, and compute $C = \frac{Q}{V}$.

Consider a 5-plate arrangement (plates $1, 2, 3, 4, 5$ from top to bottom, each of area $A$ and adjacent separation $d$) where plate $1$ and plate $4$ are connected together (so they are at the same potential), plate $3$ is connected to terminal $A$, plate $5$ is connected to terminal $B$, and plate $2$ is isolated. Find the equivalent capacitance between $A$ and $B$.

1. **Assign charges to the gaps:**
   - Let a charge $+x$ appear on the upper face of plate $3$ (facing plate $2$) and $+y$ on the lower face of plate $3$ (facing plate $4$). Thus, the total charge on terminal $A$ (plate $3$) is $Q = x + y$.
   - Since plate $2$ is isolated (zero net charge), its lower face carries $-x$ and its upper face carries $+x$, inducing $-x$ on the lower face of plate $1$.
   - Because plates $1$ and $4$ form an isolated connected pair with zero net charge, and plate $4$'s upper face carries $-y$, its lower face (facing plate $5$) must carry $+(x + y)$. Consequently, plate $5$ (terminal $B$) carries $-(x + y)$ on its upper face.

2. **Use the equal-potential condition ($V_1 = V_4$):**
   - Moving from plate $3$ to plate $1$ crosses two gaps of separation $d$, each carrying charge $x$:

$$
V_3 - V_1 = \frac{2x d}{A \varepsilon_0}
$$

   - Moving from plate $3$ to plate $4$ crosses one gap of separation $d$ carrying charge $y$:

$$
V_3 - V_4 = \frac{y d}{A \varepsilon_0}
$$

   - Since $V_1 = V_4$, we have $V_3 - V_4 = V_3 - V_1$:

$$
\frac{y}{A \varepsilon_0} = \frac{2x}{A \varepsilon_0} \implies y = 2x
$$

3. **Find the potential difference $V_{AB} = V_3 - V_5$:**

$$
V = (V_3 - V_4) + (V_4 - V_5) = \frac{y d}{A \varepsilon_0} + \frac{(x + y) d}{A \varepsilon_0} = \frac{(2y + x) d}{A \varepsilon_0}
$$

4. **Calculate $C_{eq}$:** Substituting $y = 2x$ into $Q = x + y$ and $V = \frac{(2y + x)d}{A \varepsilon_0}$:

$$
C = \frac{Q}{V} = \frac{(x + 2x) A \varepsilon_0}{(4x + x) d} = \frac{3 A \varepsilon_0}{5d}
$$

---

![Capacitors in series](assets/capacitors-in-series.webp)
*Figure: Capacitors in series.*

![Interleaved parallel plates](assets/interleaved-parallel-plates.webp)
*Figure: Interleaved parallel plates.*

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Equivalent Capacitance | $C_{eq} = \frac{Q}{V}$ | Single capacitor producing identical $Q$ and $U$; Farad ($\text{F}$) |
| Series Combination | $\frac{1}{C_{eq}} = \sum_{k=1}^{n} \frac{1}{C_k}$ | Same charge $Q$ on initially uncharged capacitors; $\text{F}^{-1}$ |
| Series Voltage Share | $V_1 : V_2 : V_3 = \frac{1}{C_1} : \frac{1}{C_2} : \frac{1}{C_3}$ | Smallest $C$ gets maximum voltage; Volt ($\text{V}$) |
| Parallel Combination | $C_{eq} = \sum_{k=1}^{n} C_k$ | Same voltage $V$ across all branches; Farad ($\text{F}$) |
| Parallel Charge Share | $Q_1 : Q_2 : Q_3 = C_1 : C_2 : C_3$ | Largest $C$ gets maximum charge; Coulomb ($\text{C}$) |
| Charging Energy Ratio | $\frac{U_{\text{combination}}}{U_{\text{battery}}} = \frac{1}{2}$ | Half stored as $U$, half lost as heat (initially uncharged); dimensionless |
| Infinite Geometric Series | $S_\infty = \frac{a}{1 - r}$ | Sum for infinite series/ladder networks ($|r| < 1$); dimensionless |
| Parallel-Plate Capacitance | $C = \frac{A \varepsilon_0}{d}$ | Capacitance per adjacent air gap of area $A$, separation $d$; Farad ($\text{F}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to take the reciprocal in series combinations:**
   - **Wrong:** Computing $\frac{1}{C_1} + \frac{1}{C_2}$ and reporting that number directly as $C_{eq}$.
   - **Right:** Always take the reciprocal at the final step! Remember that for series, $C_{eq}$ must be **smaller than the smallest** individual capacitor.

2. **Assuming all energy from the battery is stored in the capacitors:**
   - **Wrong:** Writing $U_{\text{stored}} = QV$ for a charging circuit.
   - **Right:** When charging initially uncharged capacitors from a constant-voltage battery, $U_{\text{stored}} = \frac{1}{2}QV = \frac{1}{2}C_{eq}V^2$, and the remaining $\frac{1}{2}QV$ is dissipated as heat.

3. **Ignoring shorted gaps in multi-plate systems:**
   - **Wrong:** Counting $N - 1$ active capacitors for $N$ plates regardless of how they are wired.
   - **Right:** Check the potential of every plate first. If two adjacent plates are wired to the same terminal (like faces $d$ and $e$ in Case B above), the potential difference across that gap is zero, so it stores no charge and contributes $0$ to $C_{eq}$.

4. **Placing net charge on the outermost faces of a neutral capacitor system:**
   - **Wrong:** Assuming the outer faces of a multi-plate capacitor connected across a battery carry nonzero charge $\sigma_4 \neq 0$.
   - **Right:** Because the electric field inside the conducting plates must be zero and the overall system is neutral, the outermost face charge densities vanish ($\sigma_4 = 0$).

---

## Quick Check (Try It Yourself)

**Question 1:** Two capacitors of capacitances $2\text{ }\mu\text{F}$ and $6\text{ }\mu\text{F}$ are connected in series across a $24\text{ V}$ battery (initially uncharged). What is the potential difference across the $2\text{ }\mu\text{F}$ capacitor?

<details>
<summary>Show Answer & Explanation</summary>

In series, voltage divides inversely with capacitance: $V_1 : V_2 = \frac{1}{2} : \frac{1}{6} = 3 : 1$.

$$
V_{2\mu\text{F}} = \frac{3}{3 + 1} \times 24\text{ V} = 18\text{ V}
$$

Alternatively, $C_{eq} = \frac{2 \times 6}{2 + 6} = 1.5\text{ }\mu\text{F}$, so $Q = 1.5 \times 24 = 36\text{ }\mu\text{C}$, and $V_{2\mu\text{F}} = \frac{36\text{ }\mu\text{C}}{2\text{ }\mu\text{F}} = 18\text{ V}$. Notice that the smaller capacitor gets the larger share of the voltage.

</details>

**Question 2:** An infinite number of capacitors of capacitances $C, 2C, 4C, 8C, \dots, \infty$ are connected in series. Find the equivalent capacitance.

<details>
<summary>Show Answer & Explanation</summary>

Using the series formula:

$$
\frac{1}{C_{eq}} = \frac{1}{C} + \frac{1}{2C} + \frac{1}{4C} + \frac{1}{8C} + \dots = \frac{1}{C}\left(1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots\right)
$$

This is an infinite geometric series with first term $a = 1$ and common ratio $r = \frac{1}{2}$:

$$
S_\infty = \frac{1}{1 - \frac{1}{2}} = 2
$$

Therefore, $\frac{1}{C_{eq}} = \frac{2}{C}$, which gives:

$$
C_{eq} = \frac{C}{2}
$$

</details>

**Question 3:** Four identical parallel plates $A, B, C, D$ (each of area $A$ and adjacent separation $d$) are arranged such that $A$ and $C$ are connected to terminal $X$, while $B$ and $D$ are connected to terminal $Y$. If a battery is connected across $X$ and $Y$, what is the charge density on the outermost faces ($a$ on $A$ and $h$ on $D$), and what is $C_{eq}$?

<details>
<summary>Show Answer & Explanation</summary>

Because the electric field inside the conducting plates must be zero and the net charge of the system is zero, the charge density on the outermost faces is **zero** ($\sigma_4 = 0$).

Redrawing the connections shows that all three adjacent gaps ($A$–$B$, $B$–$C$, and $C$–$D$) are connected across terminals $X$ and $Y$ in parallel, giving:

$$
C_{eq} = \frac{3 A \varepsilon_0}{d}
$$

</details>

