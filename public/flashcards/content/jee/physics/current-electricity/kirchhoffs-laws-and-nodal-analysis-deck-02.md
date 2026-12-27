---
deckId: "jee-physics-current-electricity-kirchhoffs-laws-and-nodal-analysis-deck-02"
lessonId: "jee-physics-current-electricity-kirchhoffs-laws-and-nodal-analysis"
title: "Kirchhoff's Laws and Nodal Analysis Deck 2"
subject: "Physics"
chapter: "Current Electricity"
description: "Advanced nodal analysis, reference potential selection, multi-branch junction potential calculations, and circuit problem-solving."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["Nodal Analysis", "Reference Point", "Grounding"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
What is a reference point (or ground) in relative potential (nodal) analysis, and what potential is typically assigned to it?

**Hint:**
Analogous to sea level in measuring heights.

**Solution:**
**Answer:** A reference point is a chosen common node in a circuit assigned a potential of $0\text{ V}$, relative to which all other node potentials in the circuit are measured.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["Ohm's Law", "Nodal Analysis", "Branch Current Formula"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Write the formula for the current leaving an unknown node at potential $x$ through a resistor $R$ connected to a known potential $V_0$.

**Hint:**
Current equals potential difference divided by resistance ($I = \Delta V / R$).

**Solution:**
**Answer:** The current leaving node $x$ towards potential $V_0$ through resistor $R$ is given by:
$$
I = \frac{x - V_0}{R}
$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["Nodal Step-by-Step", "Methodology", "Nodal Analysis"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Outline the systematic 5-step method for solving circuits using relative potential (nodal) analysis.

**Hint:**
Start with grounding, move to cell potentials, write KCL, solve, and compute branch currents.

**Solution:**
**Answer:** 
1. Choose a reference node and set $V = 0\text{ V}$.
2. Label known potentials across cells and unknown variables ($x, y, \dots$) at junctions.
3. Write KCL equations at each unknown junction ($\sum I_{\text{outgoing}} = 0$).
4. Solve the algebraic equations for node potentials.
5. Compute branch currents using Ohm's Law.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["Nodal Example", "3-Branch Circuit", "Junction Potential"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
In the 3-branch circuit example where junction $E$ connects to $+10\text{ V}$ via $1\,\Omega$, $+30\text{ V}$ via $2\,\Omega$, and $-14\text{ V}$ via $2\,\Omega$, set up the KCL equation for junction potential $x$.

**Hint:**
Sum of outgoing currents from $x$ equals zero across all three branches.

**Solution:**
**Answer:** The KCL equation at junction $E$ is:
$$
\frac{x - 10}{1} + \frac{x - 30}{2} + \frac{x - (-14)}{2} = 0
$$

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["Nodal Solution", "Algebraic Simplification", "Current Calculation"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Solve the equation $\frac{x - 10}{1} + \frac{x - 30}{2} + \frac{x + 14}{2} = 0$ to find the potential $x$ at junction $E$.

**Hint:**
Multiply the entire equation by $2$ to clear denominators.

**Solution:**
**Answer:** 
1. Multiply by $2$: $2(x - 10) + (x - 30) + (x + 14) = 0$.
2. Expand: $2x - 20 + x - 30 + x + 14 = 0 \implies 4x - 36 = 0$.
3. Solve: $4x = 36 \implies x = 9\text{ V}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["Branch Currents", "Ohm's Law", "Nodal Analysis"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Using $x = 9\text{ V}$ for junction $E$ connected to $10\text{ V}$ ($1\,\Omega$), $30\text{ V}$ ($2\,\Omega$), and $-14\text{ V}$ ($2\,\Omega$), calculate the current in the $30\text{ V}$ branch ($I_{BE}$).

**Hint:**
Use $I_{BE} = \frac{V_{\text{high}} - V_{\text{low}}}{R}$.

**Solution:**
**Answer:** 
$$
I_{BE} = \frac{30 - 9}{2} = \frac{21}{2} = 10.5\text{ A} \quad (\text{from } B \text{ to } E)
$$

---

## Card 7
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["Multi-Branch Nodal", "4-Branch Junction", "Complex Nodal"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Four branches meet at central junction $A$ (potential $x$): branch 1 has effective potential $+30\text{ V}$ ($1\,\Omega$), branch 2 has $+35\text{ V}$ ($2\,\Omega$), branch 3 has $-45\text{ V}$ ($2\,\Omega$), and branch 4 has $-30\text{ V}$ ($1\,\Omega$). Write the KCL equation for $x$.

**Hint:**
Sum $\frac{x - V_k}{R_k} = 0$ for all four branches.

**Solution:**
**Answer:** The KCL equation at junction $A$ is:
$$
\frac{x - 30}{1} + \frac{x - 35}{2} + \frac{x - (-45)}{2} + \frac{x - (-30)}{1} = 0 \implies \frac{x - 30}{1} + \frac{x - 35}{2} + \frac{x + 45}{2} + \frac{x + 30}{1} = 0
$$

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["Algebraic Solution", "Nodal Analysis", "Calculation"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Solve $\frac{2x - 60 + x - 35 + x + 45 + 2x + 60}{2} = 0$ to find the node potential $x$.

**Hint:**
Combine terms in $x$ and constant terms in the numerator.

**Solution:**
**Answer:** 
1. Numerator combination: $(2x + x + x + 2x) + (-60 - 35 + 45 + 60) = 6x + 10$.
2. Equate to zero: $6x + 10 = 0 \implies 6x = -10$.
3. Solve: $x = -\frac{10}{6} = -\frac{5}{3}\text{ V}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["Nodal vs Loop", "Efficiency", "Circuit Analysis"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
When is Nodal Analysis generally preferred over Mesh (Loop) Analysis for a circuit with many parallel branches?

**Hint:**
Compare the number of nodes versus the number of independent loops.

**Solution:**
**Answer:** Nodal analysis is preferred when a circuit has many parallel branches connected to common nodes, because it minimizes the number of simultaneous equations ($N - 1$ node potentials vs. more mesh loops).

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** ["Supernode", "Voltage Sources in Nodal", "Traps"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
What is a "supernode" in nodal analysis, and when does it occur?

**Hint:**
Occurs when an independent voltage source is connected directly between two non-reference nodes.

**Solution:**
**Answer:** 
1. A supernode occurs when an ideal voltage source is connected between two unknown non-reference nodes.
2. The two nodes are combined into a single generalized node for KCL, supplemented by a constraint equation relating their potentials via the voltage source value.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["Conductance", "Nodal Formulations", "Advanced Formulas"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Express the KCL equation at a node $x$ connected to neighboring nodes $V_1, V_2, V_3$ via resistors $R_1, R_2, R_3$ using conductances $G_i = \frac{1}{R_i}$.

**Hint:**
Current = Potential Difference $\times$ Conductance.

**Solution:**
**Answer:** In terms of conductance $G_i = \frac{1}{R_i}$:
$$
G_1(x - V_1) + G_2(x - V_2) + G_3(x - V_3) = 0 \implies x(G_1 + G_2 + G_3) = G_1 V_1 + G_2 V_2 + G_3 V_3
$$

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["Millman's Theorem", "Parallel Sources", "Derivation"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Derive Millman's Theorem formula for the equivalent potential $V$ of $n$ parallel branches, each having a cell ($E_k$) and internal resistance ($r_k$) or branch resistance ($R_k$).

**Hint:**
Apply nodal analysis KCL $\sum \frac{V - E_k}{R_k} = 0$.

**Solution:**
**Answer:** 
1. Write KCL: $\sum_{k=1}^n \frac{V - E_k}{R_k} = 0$.
2. Expand: $V \sum \frac{1}{R_k} = \sum \frac{E_k}{R_k}$.
3. Solve for $V$: $V = \frac{\sum (E_k / R_k)}{\sum (1 / R_k)}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["Ground Selection", "Node Potential", "Problem Solving"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Does changing the choice of reference node ($0\text{ V}$ ground) alter the calculated branch currents or potential differences across components in a circuit? Explain.

**Hint:**
Currents depend strictly on potential *differences* ($\Delta V$), not absolute potentials.

**Solution:**
**Answer:** 
1. **No.** Shifting the reference ground adds a constant $V_0$ to all node potentials.
2. Potential differences ($\Delta V = V_A - V_B$) and branch currents remain completely unchanged.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["Ideal Voltage Source", "Nodal Traps", "Current Extraction"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Why can you not directly write $\frac{x - V_{\text{source}}}{R}$ for a branch containing an ideal voltage source without a series resistance?

**Hint:**
An ideal voltage source has zero internal resistance, making $\Delta V / R$ undefined ($\infty$ current).

**Solution:**
**Answer:** 
1. An ideal voltage source fixes the node potential difference directly without limiting resistance.
2. Attempting to divide by zero resistance leads to an undefined branch current; instead, the source potential is either known directly or handled via supernode analysis.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["Node Definition", "Circuit Topology", "Definitions"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
What defines a "node" (or junction) in electric circuit analysis?

**Hint:**
A point where two or more circuit elements meet.

**Solution:**
**Answer:** A node is a junction point in a circuit where two or more circuit components (resistors, sources, etc.) connect together.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["Bridge Nodal", "Symmetrical Circuits", "Advanced Nodal"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
In a balanced bridge circuit, how does nodal analysis simplify when two opposite nodes are at equal electric potentials?

**Hint:**
If $V_A = V_B$, no current flows through the connecting branch.

**Solution:**
**Answer:** 
1. When two nodes are at the same potential, the potential difference across any resistor connecting them is zero.
2. Therefore, no current flows through that bridge resistor, and it can be removed from the nodal equations.

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** ["Thevenin vs Nodal", "Network Theorems", "Comparison"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
Compare how Nodal Analysis and Thevenin's Theorem determine the current through a specific load resistor $R_L$ in a complex circuit.

**Hint:**
Nodal solves the whole system; Thevenin replaces the rest of the circuit with $V_{\text{th}}$ and $R_{\text{th}}$.

**Solution:**
**Answer:** 
1. **Nodal Analysis:** Solves simultaneous equations for all node potentials in the entire network to find branch currents directly.
2. **Thevenin's Theorem:** Reduces the multi-source network across terminals to an equivalent single voltage source $V_{\text{th}}$ in series with $R_{\text{th}}$, making load current calculation trivial for varying $R_L$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** ["Sign Errors", "Potential Drops", "Common Mistakes"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
When computing current from node $x$ to node $y$ through resistor $R$, what is the trap regarding the direction of current flow?

**Hint:**
Current always flows from higher potential to lower potential.

**Solution:**
**Answer:** 
1. Writing the current as $\frac{y - x}{R}$ when assuming current leaves $x$.
2. **Correction:** Current leaving node $x$ towards $y$ is strictly $\frac{x - y}{R}$, reflecting flow from higher to lower potential.

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["Two-Node Circuit", "Formula", "Parallel Combination"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.md

**Front:**
For a simple two-node network between nodes $A$ and $B$ with two parallel branches ($E_1, r_1$ and $E_2, r_2$), write the nodal potential formula for node $A$ taking node $B$ as $0\text{ V}$.

**Hint:**
Special case of Millman's theorem for two parallel branches.

**Solution:**
**Answer:** The nodal potential $V_A$ (with $V_B = 0$) is:
$$
V_A = \frac{\frac{E_1}{r_1} + \frac{E_2}{r_2}}{\frac{1}{r_1} + \frac{1}{r_2}} = \frac{E_1 r_2 + E_2 r_1}{r_1 + r_2}
$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["Quiz", "Nodal Potential", "Kirchhoff Quiz"]
- **Source:** public/openlearn/content/jee/physics/current-electricity/kirchhoffs-laws-and-nodal-analysis.quiz.json

**Front:**
[Quiz Anchor] In a 3-branch nodal circuit where junction $E$ (potential $x$) connects to $+10\text{ V}$ via $1\,\Omega$, $+30\text{ V}$ via $2\,\Omega$, and $-14\text{ V}$ via $2\,\Omega$, what is the exact potential $x$ at junction $E$?

**Hint:**
Use $\frac{x - 10}{1} + \frac{x - 30}{2} + \frac{x + 14}{2} = 0$.

**Solution:**
**Answer:** 
1. **Answer:** $9\text{ V}$.
2. Multiplying KCL by $2$ gives $2x - 20 + x - 30 + x + 14 = 0 \implies 4x = 36 \implies x = 9\text{ V}$.
