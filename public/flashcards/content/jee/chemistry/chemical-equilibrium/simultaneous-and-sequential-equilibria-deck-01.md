---
deckId: "jee-chemistry-chemical-equilibrium-simultaneous-and-sequential-equilibria-deck-01"
lessonId: "jee-chemistry-chemical-equilibrium-simultaneous-and-sequential-equilibria"
title: "Simultaneous and Sequential Equilibria Fundamentals"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Core concepts, definitions, foundational equations, and algebraic relationships for simultaneous and sequential equilibria."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [simultaneous-equilibrium, definitions]
- **Source:** lesson notes

**Front:** What is simultaneous equilibrium in a chemical system?

**Hint:** Think about what happens when two or more reversible reactions occur in the exact same container.

**Solution:**
**Answer:** Simultaneous equilibrium occurs when two or more reversible reactions take place in the same closed vessel at the same time and share at least one common chemical species, preventing them from reaching equilibrium independently.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sequential-equilibrium, definitions]
- **Source:** lesson notes

**Front:** What distinguishes a sequential (consecutive) equilibrium from simultaneous equilibrium?

**Hint:** Look at how products and reactants are connected in a chain reaction sequence.

**Solution:**
**Answer:** In sequential equilibrium, the product formed in the first reversible reaction acts directly as a reactant in a subsequent reversible reaction, forming a reaction chain rather than feeding a shared common product.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [common-species, core-concept]
- **Source:** lesson notes

**Front:** How is the concentration of a shared common species treated across multiple simultaneous equilibria in the same container?

**Hint:** Consider whether each reaction maintains its own separate pool or draws from a pooled total.

**Solution:**
**Answer:** In every simultaneous equilibrium expression involving a shared species, its concentration (or partial pressure) is the **total** amount arising from all contributing reactions combined in that vessel.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [simultaneous-equilibrium, equilibrium-constant]
- **Source:** lesson notes

**Front:** For two solids $A(s)$ and $B(s)$ dissociating into a common gas $Y(g)$ as $A(s) \rightleftharpoons X(g) + Y(g)$ and $B(s) \rightleftharpoons Z(g) + Y(g)$ with equilibrium concentrations $t$ and $u$ dissociated, what are the expressions for $K_{C1}$ and $K_{C2}$?

**Hint:** Pure solids have unit active mass and do not appear in $K_C$; remember the common gas concentration is $t + u$.

**Solution:**
**Answer:** 
1. $K_{C1} = [X][Y] = t(t + u)$
2. $K_{C2} = [Z][Y] = u(t + u)$
where $[Y] = t + u$ is the combined total concentration of the common gas.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [simultaneous-equilibrium, algebraic-shortcuts]
- **Source:** lesson notes

**Front:** What algebraic relationship is obtained by dividing $K_{C1}$ by $K_{C2}$ for two $1:1$ solid dissociations sharing a common gaseous product?

**Hint:** Write out $K_{C1} = t(t+u)$ and $K_{C2} = u(t+u)$ and cancel the common term.

**Solution:**
**Answer:** Dividing $K_{C1}$ by $K_{C2}$ eliminates the common total concentration term $(t + u)$, yielding $\frac{K_{C1}}{K_{C2}} = \frac{t}{u}$, which equals the ratio of partial pressures or moles of the unique products.

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [simultaneous-equilibrium, total-pressure]
- **Source:** lesson notes

**Front:** For two solid dissociations sharing a common gas $H_2S(g)$ with individual pressure constants $K_{P1}$ and $K_{P2}$, what is the formula for the total gas pressure $P_T$ over the solid mixture?

**Hint:** Add the two $K_P$ expressions together and take the square root of the sum.

**Solution:**
**Answer:** 
1. $K_{P1} + K_{P2} = (P_1 + P_2)^2$ where $P_1 + P_2$ is the total partial pressure of the common gas.
2. Total pressure $P_T = P_{A'} + P_{B'} + P_{H_2S} = 2(P_1 + P_2) = 2\sqrt{K_{P1} + K_{P2}}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [simultaneous-equilibrium, proofs]
- **Source:** lesson notes

**Front:** Show step-by-step how the sum of individual dissociation constant expressions leads to the formula for the total concentration of a common gas in simultaneous equilibrium.

**Hint:** Start with $K_1 = t(t+u)$ and $K_2 = u(t+u)$, then evaluate $K_1 + K_2$.

**Solution:**
**Answer:** 
1. Write $K_1 = t(t+u)$ and $K_2 = u(t+u)$.
2. Add both equations: $K_1 + K_2 = t(t+u) + u(t+u) = (t + u)(t + u) = (t + u)^2$.
3. Take the square root: $[Y] = t + u = \sqrt{K_1 + K_2}$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [sequential-equilibrium, stoichiometry]
- **Source:** lesson notes

**Front:** In the sequential equilibrium $A(s) \rightleftharpoons B(g) + C(g)$ followed by $C(g) \rightleftharpoons D(g)$, derive the equilibrium concentration expression for the intermediate species $C(g)$.

**Hint:** Track what is produced in step 1 and what is subsequently consumed in step 2.

**Solution:**
**Answer:** 
1. Let $x\text{ mol L}^{-1}$ of solid $A(s)$ dissociate in step 1, producing $x\text{ M}$ of $B(g)$ and $x\text{ M}$ of intermediate $C(g)$.
2. Let $y\text{ mol L}^{-1}$ of $C(g)$ react further in step 2 to form product $D(g)$.
3. The net equilibrium concentration of $C$ is $[C]_{\text{eq}} = x - y$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solid-dissociation, pressure-suppression]
- **Source:** lesson notes

**Front:** Why is the total equilibrium pressure over a mixture of two solids sharing a common gas **less** than the sum of their individual dissociation pressures?

**Hint:** Consider Le Chatelier's principle and the effect of the common ion/gas effect on equilibria.

**Solution:**
**Answer:** The common gas produced by each solid acts as a common product for both reactions, shifting each dissociation equilibrium backward by Le Chatelier's principle and suppressing individual dissociation compared to when each solid is isolated.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solids, active-mass]
- **Source:** lesson notes

**Front:** Why are pure solid reactants (like $NH_4HS(s)$ or $A(s)$) excluded from equilibrium constant expressions ($K_C$ and $K_P$) in simultaneous and sequential systems?

**Hint:** Recall the definition of active mass for condensed pure phases.

**Solution:**
**Answer:** Pure solids have a constant active mass (density divided by molar mass, conventionally taken as $1$) and do not change in concentration as long as some solid remains present in the reaction vessel.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [volume-scaling, concentration]
- **Source:** lesson notes

**Front:** What is the critical pitfall when calculating $K_C$ for a simultaneous equilibrium inside a non-unit volume flask (e.g., $V = 2\text{ L}$)?

**Hint:** Think about the difference between total moles and molar concentration ($\text{mol L}^{-1}$).

**Solution:**
**Answer:** Plugging raw equilibrium moles directly into the $K_C$ expression instead of dividing each mole quantity by the flask volume $V$ (i.e., $[i] = n_i / V$) yields incorrect equilibrium constant values unless $\Delta n_g = 0$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [coupled-equilibria, mole-balance]
- **Source:** lesson notes

**Front:** In a coupled system where $1\text{ mol}$ of $A(g)$ dissociates into $B(g) + 2C(g)$ ($a\text{ mol}$ reacted) and $C(g)$ further converts into $2D(g) + 3B(g)$ ($b\text{ mol}$ reacted), what is the net equilibrium mole expression for the common product $B(g)$?

**Hint:** Sum the moles of $B$ contributed by both reaction steps.

**Solution:**
**Answer:** 
1. Step 1 produces $a\text{ moles}$ of $B(g)$.
2. Step 2 produces $3b\text{ additional moles}$ of $B(g)$ from the dissociation of $C(g)$.
3. Total equilibrium moles of $B(g)$ = $a + 3b$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [simultaneous-vs-sequential, structural-difference]
- **Source:** lesson notes

**Front:** Compare the topological and reaction flow differences between simultaneous equilibrium and sequential equilibrium.

**Hint:** Look at whether reactions compete for a shared species or feed into one another linearly.

**Solution:**
**Answer:** 
1. **Simultaneous:** Multiple independent reactions occur in parallel and share a common reactant or product.
2. **Sequential:** Reactions occur in a multi-step chain where the product of one step becomes the reactant for the next step.

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [partial-pressure, mole-ratio]
- **Source:** lesson notes

**Front:** Under what conditions is the ratio of partial pressures of two unique volatile products in simultaneous solid dissociation equal to the ratio of their moles?

**Hint:** Apply the Ideal Gas Law $P V = n R T$ at constant temperature and volume.

**Solution:**
**Answer:** At constant temperature and volume inside a rigid container, pressure is directly proportional to moles ($P \propto n$), so $\frac{P_1}{P_2} = \frac{n_1}{n_2}$ for any ideal gas species present in the shared vessel.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-species, misconception]
- **Source:** lesson notes

**Front:** **JEE Trap:** A student writes $K_{C1} = t^2$ and $K_{C2} = u^2$ for two solid dissociations releasing a common gas $Y$ in the same flask. Why is this incorrect?

**Hint:** Review how the common gas concentration is accounted for in shared vessels.

**Solution:**
**Answer:** This treats each reaction as if it is in a separate container. Because both reactions share the same vessel, $Y$ is a common species, so its concentration in **both** equilibrium expressions must be the total sum $(t + u)$, giving $K_{C1} = t(t+u)$ and $K_{C2} = u(t+u)$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [total-pressure, misconception]
- **Source:** lesson notes

**Front:** **JEE Trap:** When mixing two dissociating solids $A$ and $B$ that each produce $50\text{ mm}$ and $68\text{ mm}$ pressure individually, a student calculates $P_T = 50 + 68 = 118\text{ mm}$. Why does this fail?

**Hint:** Think about how the common gas suppresses dissociation via Le Chatelier's principle.

**Solution:**
**Answer:** It assumes independent additive pressures. In reality, the common gas produced by each solid suppresses the dissociation of the other, so the true total pressure is calculated via $P_T = 2\sqrt{K_{P1} + K_{P2}}$, which accounts for mutual suppression.

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [mermaid-flowchart, simultaneous-equilibrium]
- **Source:** lesson notes

**Front:** Describe the structural flow of a simultaneous equilibrium where two solids $A(s)$ and $B(s)$ both produce a common gaseous species $Y(g)$.

**Hint:** Visualize two independent branches converging on a shared pool.

**Solution:**
**Answer:** 
```mermaid
flowchart LR
    A["A(s)"] --> X["X(g)"]
    A --> Y["Common Species Y(g)<br/>Total = t + u"]
    B["B(s)"] --> Y
    B --> Z["Z(g)"]
```
Both $A(s)$ and $B(s)$ feed into the common gas pool $Y(g)$, making its concentration the sum of contributions from both branches.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [mermaid-flowchart, sequential-equilibrium]
- **Source:** lesson notes

**Front:** Describe the structural flow of a sequential equilibrium where solid $A(s)$ produces intermediate $C(g)$, which subsequently reacts further to form $D(g)$.

**Hint:** Visualize a stepped chain where an intermediate is both produced and consumed.

**Solution:**
**Answer:** 
```mermaid
flowchart LR
    A["A(s)"] --> B["B(g)"]
    A --> C["C(g) (Intermediate)<br/>Net = x - y"]
    C --> D["D(g)"]
```
Solid $A$ produces intermediate $C$, and a portion of $C$ is consumed in the next reaction step, leaving net concentration $x - y$.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, conceptual]
- **Source:** lesson notes

**Front:** Two solids $X(s)$ and $Y(s)$ dissociate simultaneously in a $1\text{ L}$ container as $X(s) \rightleftharpoons P(g) + Z(g)$ ($K_{C1} = 9$) and $Y(s) \rightleftharpoons Q(g) + Z(g)$ ($K_{C2} = 16$). What is the equilibrium concentration of the common gas $Z(g)$?

**Hint:** Set up $K_{C1} = t(t+u)$ and $K_{C2} = u(t+u)$, then add the two equations together.

**Solution:**
**Answer:** 
1. Let $t = [P]$ and $u = [Q]$, so $[Z] = t + u$.
2. $K_{C1} = t(t+u) = 9$ and $K_{C2} = u(t+u) = 16$.
3. Adding both equations gives $(t+u)^2 = 9 + 16 = 25$, so $[Z] = t + u = 5\text{ mol L}^{-1}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, coupled-equilibria]
- **Source:** lesson notes

**Front:** In a coupled sequential-simultaneous system where $1\text{ mol}$ of $A(g)$ in a $1\text{ L}$ vessel establishes $A(g) \rightleftharpoons B(g) + 2C(g)$ and $C(g) \rightleftharpoons 2D(g) + 3B(g)$, what is the total number of moles of all gases at equilibrium in terms of moles dissociated $a$ and $b$?

**Hint:** Write down the equilibrium mole expressions for $A$, $B$, $C$, and $D$ and sum them up.

**Solution:**
**Answer:** 
1. Equilibrium moles: $n_A = 1 - a$, $n_B = a + 3b$, $n_C = 2a - b$, $n_D = 2b$.
2. Summing all species: $n_{\text{total}} = (1 - a) + (a + 3b) + (2a - b) + 2b = 1 + 2a + 4b$.
