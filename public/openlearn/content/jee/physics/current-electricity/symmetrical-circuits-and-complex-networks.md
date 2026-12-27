# Symmetrical Circuits and Complex Network Reduction

## Introduction

When you look at a circuit with a handful of resistors, it is tempting to reach straight for series and parallel formulas. But as soon as a network contains cross-links, bridges, or a dozen interconnected branches, pure series-parallel reduction hits a wall. Writing out Kirchhoff's loop and junction equations for every mesh always works in principle, yet for a multi-loop network it can turn into pages of simultaneous algebra.

**Why it matters:** Recognizing when a circuit is *unbalanced* (requiring Kirchhoff's laws) versus when it is *symmetrical* (allowing instant network reduction) is one of the highest-leverage skills in circuit analysis. Symmetrical reduction collapses 8-resistor or 12-resistor networks into two or three lines of arithmetic.

**Everyday analogy:** Think of traffic flowing through a perfectly symmetric city grid between a west gate ($A$) and an east gate ($B$). If the north half of the city is an exact mirror image of the south half, cars split equally at every symmetric fork. Any two matching intersections on the north and south sides sit at the exact same "pressure" (electric potential), so a cross-street connecting two equal-potential intersections carries zero traffic and can be ignored, or the north and south streets can be folded together like lanes of a single wider road.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Ohm's law ($V = IR$) and series/parallel resistor combinations
- Kirchhoff's Current Law (KCL) and Kirchhoff's Voltage Law (KVL)
- The balanced Wheatstone bridge condition ($R_1 R_4 = R_2 R_3$)

---

## When Symmetry Fails: Unbalanced Wheatstone Bridge

Before using symmetry shortcuts, it is essential to see what happens when a bridge is **not** balanced and **not** symmetric. In a standard Wheatstone bridge with four arms $AB$, $BC$, $CD$, and $DA$, and a galvanometer $G$ across $BD$:

![Circuit schematic of a Wheatstone bridge with four resistors, a central galvanometer, a voltage source, and labeled branch currents](assets/wheatstone-bridge-circuit.webp)
*Figure: Schematic of a Wheatstone bridge showing four resistor arms, a central galvanometer branch, an applied voltage source, and the resulting branch currents.*

- If $R_{AB} \cdot R_{CD}$ is replaced by proper product notation $R_{AB} \times R_{CD} = R_{BC} \times R_{DA}$, the potentials at $B$ and $D$ are equal ($V_B = V_D$), and no current flows through the galvanometer ($I_g = 0$).
- If $R_{AB} \times R_{CD} \neq R_{BC} \times R_{DA}$, the bridge is **unbalanced**. Potential $V_B \neq V_D$, so a non-zero current $I_g$ flows through the galvanometer, and the galvanometer branch **cannot** be removed.

In this case, we must apply Kirchhoff's Current Law (KCL) at the junctions to label branch currents and Kirchhoff's Voltage Law (KVL) around independent closed loops (meshes) to solve for the unknown currents.

### Example 1: Unbalanced Wheatstone Bridge Using Kirchhoff's Laws

**Problem:** The four arms of a Wheatstone bridge have the following resistances: $AB = 100\ \Omega$, $BC = 10\ \Omega$, $CD = 5\ \Omega$, and $DA = 60\ \Omega$. A galvanometer of $15\ \Omega$ resistance is connected across $BD$. Calculate the current through the galvanometer when a potential difference of $10\text{ V}$ is maintained across $AC$.

**Idea / Strategy:** First check whether the bridge is balanced by comparing the products of opposite arms. Since $100 \times 5 = 500$ and $10 \times 60 = 600$ are unequal, the bridge is unbalanced. Label the branch currents using KCL, then write three independent KVL loop equations and solve them simultaneously for the galvanometer current $I_g$.

### Step 1: Label Currents Using KCL

Suppose a total current $I$ enters junction $A$ from the $10\text{ V}$ source (with $A$ at higher potential than $C$):
- At junction $A$, current $I$ splits into $I_1$ along arm $AB$ ($100\ \Omega$) and $I_2$ along arm $AD$ ($60\ \Omega$).
- At junction $B$, assume current $I_g$ flows downward from $B$ to $D$ through the $15\ \Omega$ galvanometer. By KCL, the remaining current along arm $BC$ ($10\ \Omega$) is $I_1 - I_g$.
- At junction $D$, current $I_2$ from $AD$ and $I_g$ from $BD$ combine, so the current along arm $DC$ ($5\ \Omega$) is $I_2 + I_g$.

### Step 2: Apply KVL to Three Independent Meshes

Traversing **mesh $BADB$** (going $A \to B \to D \to A$):

![Multi-loop circuit diagram showing resistors, voltage sources, assumed current directions, and closed KVL loops](assets/kirchhoff-mesh-loops.webp)
*Figure: Example multi-loop circuit illustrating assumed branch current directions and closed mesh loops used to write Kirchhoff's Voltage Law equations.*

$$
100I_1 + 15I_g - 60I_2 = 0
$$

Dividing through by $5$:

$$
20I_1 + 3I_g - 12I_2 = 0 \qquad (1)
$$

Traversing **mesh $BCDB$** (going $B \to C \to D \to B$):

$$
10(I_1 - I_g) - 15I_g - 5(I_2 + I_g) = 0
$$

Simplifying:

$$
10I_1 - 30I_g - 5I_2 = 0
$$

Dividing through by $5$:

$$
2I_1 - 6I_g - I_2 = 0 \qquad (2)
$$

Traversing **mesh $ADCEA$** (through the $10\text{ V}$ battery connected across $AC$):

$$
60I_2 + 5(I_2 + I_g) = 10
$$

Simplifying:

$$
65I_2 + 5I_g = 10
$$

Dividing through by $5$:

$$
13I_2 + I_g = 2 \qquad (3)
$$

### Step 3: Solve the Simultaneous Equations

Multiply equation $(2)$ by $10$ so the coefficient of $I_1$ matches equation $(1)$:

$$
20I_1 - 60I_g - 10I_2 = 0 \qquad (4)
$$

Subtract equation $(4)$ from equation $(1)$ to eliminate $I_1$:

$$
(20I_1 + 3I_g - 12I_2) - (20I_1 - 60I_g - 10I_2) = 0
$$

$$
63I_g - 2I_2 = 0 \implies I_2 = 31.5I_g \qquad (5)
$$

Substitute $I_2 = 31.5I_g$ from equation $(5)$ into equation $(3)$:

$$
13(31.5I_g) + I_g = 2
$$

$$
409.5I_g + I_g = 2 \implies 410.5I_g = 2
$$

$$
I_g = \frac{2}{410.5}\text{ A} \approx 4.87\text{ mA}
$$

Notice how much algebra was needed for just a 5-resistor unbalanced network. For larger networks with 8 or 12 resistors, symmetry rules save enormous time.

---

## Symmetry Rules for Complex Networks

When a resistor network is symmetric with respect to its input and output terminals $A$ and $B$, we can simplify it dramatically using **Mirror Symmetry** and **Folding Symmetry**.

```mermaid
flowchart TD
    A[Complex Resistor Network between A and B] --> B{Check Symmetry}
    B -->|Symmetric about perpendicular bisector of AB| C[Mirror Symmetry]
    B -->|Symmetric about line AB itself| D[Folding Symmetry]
    B -->|No symmetry and unbalanced| E[Use KCL and KVL]
    C --> C1[Points on symmetry axis are equipotential]
    C --> C2[Remove resistors and junctions on symmetry line]
    D --> D1[Fold circuit onto itself along line AB]
    D --> D2[Combine overlapping resistors in parallel]
```

### Mirror Symmetry

**Intuition:** Imagine placing a mirror along the **perpendicular bisector** of the line connecting terminals $A$ and $B$. If the left half of the circuit (connected to $A$) is a mirror reflection of the right half (connected to $B$), then by symmetry, every point on the mirror line sits halfway in potential between $V_A$ and $V_B$. Because all points on this axis are at the same potential, no current can flow *along* any resistor lying on the symmetry line, and junctions on the symmetry line can be detached without altering the current distribution.

The three rules of **Mirror Symmetry** are:
1. It is applied along the **perpendicular bisector of line $AB$** (where $A$ and $B$ are the points about which $R_{\text{eq}}$ is to be calculated).
2. We can **remove resistances and junctions** which lie on the line of symmetry.
3. All **points on the line of symmetry are equipotential points**.

### Folding Symmetry

**Intuition:** Now imagine folding the circuit like a piece of paper **along the line $AB$** itself. If the upper half of the circuit is identical to the lower half, then every pair of mirror-image nodes (one above $AB$, one below $AB$) must be at the exact same electric potential. Two nodes at the same potential can be connected together (merged) without changing any current in the circuit. Once merged, any pair of mirror-image resistors shares the exact same start node and end node meaning they are simply in **parallel**!

![Circuit diagram showing multiple resistors connected in parallel between two common nodes](assets/resistors-in-parallel.webp)
*Figure: Resistors connected in parallel between two common equipotential nodes, showing the configuration formed when mirror-image branches are folded together.*

The three rules of **Folding Symmetry** are:
1. It is applied **along the line $AB$** (passing directly through terminals $A$ and $B$).
2. We can **fold the circuit about the line of symmetry** onto itself.
3. When we fold the circuit, **overlapping resistors combine in parallel** (for two identical resistors of value $R$, the parallel combination is $R \parallel R = \frac{R}{2}$), making the network easy to solve.

> **Important check:** Resistors that lie *directly on* the fold line $AB$ do not overlap with a twin on the other side, so their resistance remains unchanged ($R$).

---

## Progressive Worked Examples

### Example 2: Diamond 8-Resistor Network via Folding Symmetry

**Problem:** Find the equivalent resistance between terminals $A$ and $B$ for the diamond network of $8$ identical resistors, each of resistance $R$: four outer edges $AC$, $CB$, $AD$, $DB$, a horizontal middle branch $AE$ and $EB$ through the center $E$, and a vertical middle branch $CE$ and $ED$ through $E$.

**Idea / Strategy:** The network is symmetric about the horizontal line $AB$ passing through $A$, $E$, and $B$. Apply **folding symmetry** along line $AB$ to merge nodes $C$ and $D$, combine overlapping resistors in parallel, and then check whether the resulting simplified circuit forms a balanced Wheatstone bridge.

### Step 1: Apply Folding Symmetry Along Line $AB$

Fold the lower half of the circuit upward onto the upper half along line $AB$:
- Nodes $C$ and $D$ are mirror images across $AB$, so $V_C = V_D$. They merge into a single node $(C, D)$.
- Overlapping pairs of resistors combine in parallel:
  - $AC$ and $AD$ overlap $\implies R_{\text{folded}} = R \parallel R = \frac{R}{2}$
  - $CB$ and $DB$ overlap $\implies R_{\text{folded}} = R \parallel R = \frac{R}{2}$
  - $CE$ and $DE$ overlap $\implies R_{\text{folded}} = R \parallel R = \frac{R}{2}$
- Resistors $AE$ and $EB$ lie directly on the symmetry line $AB$, so they do not overlap with any other resistor and remain $R$ each.

### Step 2: Identify the Balanced Wheatstone Bridge

After folding, the circuit has four nodes: $A$, $B$, $E$, and $(C, D)$, connected as follows:
- Upper path ($A \to E \to B$): resistance $R$ from $A$ to $E$, and resistance $R$ from $E$ to $B$.
- Lower path ($A \to (C,D) \to B$): resistance $\frac{R}{2}$ from $A$ to $(C,D)$, and resistance $\frac{R}{2}$ from $(C,D)$ to $B$.
- Central bridge branch between $E$ and $(C,D)$: resistance $\frac{R}{2}$.

Check the Wheatstone bridge balance condition:

$$
\frac{R_{AE}}{R_{EB}} = \frac{R}{R} = 1 \qquad \text{and} \qquad \frac{R_{A(C,D)}}{R_{(C,D)B}} = \frac{R/2}{R/2} = 1
$$

Since the products of opposite arms are equal, this is a **balanced Wheatstone bridge**. Therefore, $V_E = V_{C,D}$, no current flows through the $\frac{R}{2}$ resistor between $E$ and $(C,D)$, and it can be removed.

### Step 3: Compute the Equivalent Resistance

Now we have two parallel paths between $A$ and $B$:
- Upper branch resistance:

$$
R_{\text{upper}} = R + R = 2R
$$

- Lower branch resistance:

$$
R_{\text{lower}} = \frac{R}{2} + \frac{R}{2} = R
$$

Combining $R_{\text{upper}}$ and $R_{\text{lower}}$ in parallel:

$$
R_{\text{eq}} = \frac{2R \times R}{2R + R} = \frac{2R^2}{3R} = \frac{2R}{3}
$$

---

### Example 3: Hexagonal 12-Resistor Network via Folding and Mirror Symmetry

**Problem:** Find the equivalent resistance between terminals $P$ and $Q$ for the hexagonal network of $12$ identical resistors, each of resistance $R$: six outer edges ($PA$, $AB$, $BQ$, $PC$, $CD$, $DQ$) and six inner spokes meeting at the central node $O$ ($PO$, $OQ$, $AO$, $BO$, $CO$, $DO$).

**Idea / Strategy:** This network possesses **both folding symmetry** (along line $PQ$) and **mirror symmetry** (along the perpendicular bisector of $PQ$). First use folding symmetry along $PQ$ to cut the number of branches in half, then use mirror symmetry to detach the central junction $O$ on the symmetry axis.

### Step 1: Apply Folding Symmetry Along Line $PQ$

Fold the bottom half of the hexagon upward onto the top half along line $PQ$. By symmetry, $V_A = V_C$ and $V_B = V_D$, so node $C$ merges with $A$ and node $D$ merges with $B$.

Every overlapping pair combines in parallel to give $\frac{R}{2}$:
- $PA \parallel PC \implies \frac{R}{2}$
- $AB \parallel CD \implies \frac{R}{2}$
- $BQ \parallel DQ \implies \frac{R}{2}$
- $AO \parallel CO \implies \frac{R}{2}$
- $BO \parallel DO \implies \frac{R}{2}$

The two horizontal resistors $PO$ and $OQ$ lie along the fold axis $PQ$, so they remain $R$ each.

### Step 2: Apply Mirror Symmetry Along the Perpendicular Bisector of $PQ$

Now look at the perpendicular bisector of line $PQ$. It passes directly through the central junction $O$ and bisects the $\frac{R}{2}$ resistor between $(A,C)$ and $(B,D)$.

Using **mirror symmetry**, we can remove/detach the junction $O$ on the symmetry line:
- The horizontal branch $P \to O \to Q$ becomes a simple series path of two $R$ resistors:

$$
R_{\text{top}} = R + R = 2R
$$

- Meanwhile, the two $\frac{R}{2}$ spoke branches ($AO$ and $BO$, now detached from the $POQ$ line at $O$) are simply in series with each other between $(A,C)$ and $(B,D)$:

$$
R_{\text{spokes}} = \frac{R}{2} + \frac{R}{2} = R
$$

### Step 3: Reduce the Lower Path and Combine in Parallel

Between nodes $(A,C)$ and $(B,D)$, the series spoke branch ($R$) is in parallel with the outer edge ($\frac{R}{2}$):

$$
R_{\text{mid}} = \frac{R \times \frac{R}{2}}{R + \frac{R}{2}} = \frac{\frac{R^2}{2}}{\frac{3R}{2}} = \frac{R}{3}
$$

Now the entire lower path from $P$ to $Q$ consists of three resistances in series: $\frac{R}{2}$ (from $P$ to $A,C$), $\frac{R}{3}$ (the parallel block), and $\frac{R}{2}$ (from $B,D$ to $Q$):

$$
R_{\text{lower}} = \frac{R}{2} + \frac{R}{3} + \frac{R}{2} = R + \frac{R}{3} = \frac{4R}{3}
$$

Finally, $R_{\text{top}} = 2R$ and $R_{\text{lower}} = \frac{4R}{3}$ are in parallel between $P$ and $Q$:

$$
R_{\text{eq}} = \frac{2R \times \frac{4R}{3}}{2R + \frac{4R}{3}} = \frac{\frac{8R^2}{3}}{\frac{10R}{3}} = \frac{4R}{5}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Balanced Wheatstone Bridge | $R_1 R_4 = R_2 R_3$ | Condition for $V_C = V_D$ and $I_g = 0$ (dimensionless ratio) |
| Parallel Overlapping Pair (Folding) | $R_{\text{fold}} = \frac{R}{2}$ | Equivalent resistance of two identical $R$ branches folded together ($\Omega$) |
| Two Resistors in Parallel | $R_{\text{eq}} = \frac{R_1 R_2}{R_1 + R_2}$ | Combined resistance of two parallel paths ($\Omega$) |
| Diamond 8-Resistor Network | $R_{\text{eq}} = \frac{2R}{3}$ | Equivalent resistance across opposite vertices $A$ and $B$ ($\Omega$) |
| Hexagonal 12-Resistor Network | $R_{\text{eq}} = \frac{4R}{5}$ | Equivalent resistance across opposite vertices $P$ and $Q$ ($\Omega$) |

---

## Common Mistakes and JEE Traps

1. **Removing the galvanometer in an unbalanced bridge:**
   - *Wrong:* Assuming $I_g = 0$ and deleting the central resistor without checking $R_1 R_4 = R_2 R_3$.
   - *Right:* Always verify the cross-product first. In Example 1, $100 \times 5 \neq 10 \times 60$, so $I_g = 4.87\text{ mA}$ and KVL must be used.

2. **Halving resistors that lie ON the folding axis:**
   - *Wrong:* Turning every resistor in the circuit into $\frac{R}{2}$ during folding symmetry, including resistors lying along line $AB$.
   - *Right:* Only resistors that *overlap* with a mirror-image twin across $AB$ become $\frac{R}{2}$. Resistors lying directly on $AB$ (such as $AE$ and $EB$ in Example 2, or $PO$ and $OQ$ in Example 3) remain $R$.

3. **Confusing Mirror Symmetry with Folding Symmetry:**
   - *Wrong:* Applying mirror symmetry along line $AB$ or folding symmetry along the perpendicular bisector of $AB$.
   - *Right:* **Mirror symmetry** is applied along the *perpendicular bisector* of $AB$ (equipotential axis). **Folding symmetry** is applied *along line $AB$* itself.

4. **Detaching a junction on the symmetry axis without checking mirror symmetry:**
   - *Wrong:* Detaching a central junction when the left and right halves of the network have different resistor values.
   - *Right:* Junction removal on the perpendicular bisector is valid only when the circuit is truly mirror-symmetric about that bisector.

---

## Quick Check (Try It Yourself)

### Question 1
In a Wheatstone bridge with arms $AB = 100\ \Omega$, $BC = 10\ \Omega$, $CD = 5\ \Omega$, and $DA = 60\ \Omega$, a student claims that no current flows through the $15\ \Omega$ galvanometer connected across $BD$. Is the student correct?

<details>
<summary>Show Answer & Explanation</summary>

No, the student is incorrect. For zero current through the galvanometer, the bridge must be balanced, meaning the products of opposite arms must be equal:

$$
R_{AB} \times R_{CD} = 100 \times 5 = 500\ \Omega^2
$$

$$
R_{BC} \times R_{DA} = 10 \times 60 = 600\ \Omega^2
$$

Since $500 \neq 600$, the bridge is unbalanced and $V_B \neq V_D$. Applying Kirchhoff's laws with a $10\text{ V}$ source across $AC$ gives $I_g = 4.87\text{ mA}$.

</details>

### Question 2
In the 8-resistor diamond network (Example 2), suppose each resistor has resistance $R = 12\ \Omega$. Find the equivalent resistance between $A$ and $B$.

<details>
<summary>Show Answer & Explanation</summary>

Using folding symmetry along $AB$, the network reduces to a balanced Wheatstone bridge with upper branch $2R$ and lower branch $R$ in parallel, giving:

$$
R_{\text{eq}} = \frac{2R}{3}
$$

Substituting $R = 12\ \Omega$:

$$
R_{\text{eq}} = \frac{2 \times 12}{3} = 8\ \Omega
$$

</details>

### Question 3
In the 12-resistor hexagonal network (Example 3), if each resistor has resistance $R = 10\ \Omega$, what is the equivalent resistance between $P$ and $Q$?

<details>
<summary>Show Answer & Explanation</summary>

Applying folding symmetry along $PQ$ followed by mirror symmetry along the perpendicular bisector of $PQ$ gives:

$$R_{\text{eq}} = \frac{4R}{5}$$

Substituting $R = 10\ \Omega$:

$$R_{\text{eq}} = \frac{4 \times 10}{5} = 8\ \Omega$$

</details>

