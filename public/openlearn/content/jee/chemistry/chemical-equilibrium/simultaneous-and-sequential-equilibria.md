## Introduction

In introductory chemistry, you usually study one reversible reaction in isolation inside a closed flask. In real chemical reactors, industrial processes, and biological systems, however, several reactions often take place in the **same container at the same time**. When two or more reversible reactions share at least one chemical species, they can no longer reach equilibrium independently the amount of the shared species produced or consumed by one reaction directly shifts the balance of the other.

Think of two street-food stalls sharing a single communal tank of drinking water. Even if each stall cooks a completely different dish, both stalls draw from the same tank, so the water level depends on the combined demand of both. Similarly, in **simultaneous** and **sequential equilibria**, every reaction that shares a common gas or dissolved species responds to the **total** concentration (or partial pressure) of that species present in the vessel.

Before diving in, make sure you are comfortable with:
- Writing equilibrium constant expressions ($K_C$ and $K_P$) for reversible reactions.
- Setting up Initial–Change–Equilibrium (ICE) tables.
- The rule that pure solids have constant active mass (taken as $1$) and do not appear in $K_C$ or $K_P$ expressions.

---

## Simultaneous Equilibrium

If two or more equilibria exist simultaneously in the same container and involve one or more common species, then in **all** of those equilibria, the concentration (or partial pressure) of each common species is the **total** concentration (or partial pressure) of that species arising from all the equilibria combined.

```mermaid
flowchart LR
    A["A(s)"] -->|"t mol/L"| X["X(g)"]
    A -->|"t mol/L"| Y["Common Species Y(g)<br/>Total = t + u"]
    B["B(s)"] -->|"u mol/L"| Y
    B -->|"u mol/L"| Z["Z(g)"]
```

### General Formulation

To see how this works mathematically, imagine placing two solids $A(s)$ and $B(s)$ in a $1\text{ L}$ closed container where both dissociate to produce a common gas $Y(g)$:

$$
A(s) \rightleftharpoons X(g) + Y(g)
$$

$$
B(s) \rightleftharpoons Z(g) + Y(g)
$$

Suppose $t\text{ mol L}^{-1}$ of $A(s)$ dissociates and $u\text{ mol L}^{-1}$ of $B(s)$ dissociates by the time the system reaches equilibrium. Because both reactions release $Y(g)$ into the **same** $1\text{ L}$ container, the equilibrium concentrations are:

| Species | Initial ($\text{mol L}^{-1}$) | Equilibrium ($\text{mol L}^{-1}$) |
| :--- | :---: | :---: |
| $A(s)$ | $a$ | $a - t$ |
| $X(g)$ | $0$ | $t$ |
| $B(s)$ | $b$ | $b - u$ |
| $Z(g)$ | $0$ | $u$ |
| $Y(g)$ (common) | $0$ | $t + u$ |

Because pure solids do not appear in the equilibrium constant expression, the two equilibrium constants are:

$$
K_{C1} = [X][Y] = t(u + t)
$$

$$
K_{C2} = [Z][Y] = u(u + t)
$$

Notice two useful algebraic shortcuts that follow immediately from these equations:
- **Ratio:** Dividing $K_{C1}$ by $K_{C2}$ eliminates $(u + t)$, giving $\frac{K_{C1}}{K_{C2}} = \frac{t}{u}$.
- **Sum:** Adding $K_{C1}$ and $K_{C2}$ gives $K_{C1} + K_{C2} = t(u + t) + u(u + t) = (u + t)^2$, so the total concentration of the common species is $[Y] = u + t = \sqrt{K_{C1} + K_{C2}}$.

The exact same logic applies when working with partial pressures ($K_P$) instead of molar concentrations ($K_C$).

### Example 1: Two Solids Dissociating into a Common Gas ($H_2S$)

Two solid compounds $A$ and $B$ dissociate into gaseous products at $20^\circ\text{C}$ as:

$$
A(s) \rightleftharpoons A'(g) + H_2S(g)
$$

$$
B(s) \rightleftharpoons B'(g) + H_2S(g)
$$

At $20^\circ\text{C}$, the equilibrium pressure over excess solid $A$ alone is $50\text{ mm}$, and that over excess solid $B$ alone is $68\text{ mm}$. Find:
1. The dissociation constants ($K_{P1}$ and $K_{P2}$) of $A$ and $B$.
2. The relative number of moles of $A'(g)$ and $B'(g)$ in the vapour phase over a mixture of solid $A$ and solid $B$.
3. Show that the total pressure of the gas over the solid mixture is $84.4\text{ mm}$.

**Idea / Strategy:** First, use the individual dissociation pressures to find $K_{P1}$ and $K_{P2}$ separately. Then, place both solids in the same vessel, assign partial pressures $P_1$ to $A'(g)$ and $P_2$ to $B'(g)$, and set the partial pressure of the common gas $H_2S(g)$ equal to $P_1 + P_2$ in both equilibrium expressions.

**Step 1: Find $K_{P1}$ and $K_{P2}$ from individual equilibria**

When solid $A$ dissociates alone, $A'(g)$ and $H_2S(g)$ are formed in a $1:1$ molar ratio, so each exerts half of the total pressure of $50\text{ mm}$:

$$
P_{A'} = P_{H_2S} = \frac{50}{2} = 25\text{ mm}
$$

$$
K_{P1} = P_{A'} \times P_{H_2S} = (25)^2 = 625\text{ mm}^2
$$

When solid $B$ dissociates alone, $B'(g)$ and $H_2S(g)$ also form in a $1:1$ molar ratio, sharing the total pressure of $68\text{ mm}$ equally:

$$
P_{B'} = P_{H_2S} = \frac{68}{2} = 34\text{ mm}
$$

$$
K_{P2} = P_{B'} \times P_{H_2S} = (34)^2 = 1156\text{ mm}^2
$$

**Step 2: Find the relative number of moles in the vapour phase over the mixture**

Now put excess solid $A$ and excess solid $B$ together in the same container at $20^\circ\text{C}$. Let $P_1$ be the partial pressure of $A'(g)$ and $P_2$ be the partial pressure of $B'(g)$. Since both reactions produce $H_2S(g)$, the total partial pressure of $H_2S(g)$ is $P_1 + P_2$.

Writing $K_P$ for both simultaneous equilibria:

$$
K_{P1} = P_{A'} \times P_{H_2S} = P_1(P_1 + P_2) = 625
$$

$$
K_{P2} = P_{B'} \times P_{H_2S} = P_2(P_1 + P_2) = 1156
$$

At constant temperature and volume, the ratio of moles of two gases equals the ratio of their partial pressures:

$$
\frac{n_{A'}}{n_{B'}} = \frac{P_1}{P_2} = \frac{K_{P1}}{K_{P2}} = \frac{625}{1156} \approx 0.541
$$

**Step 3: Show that the total pressure over the solid mixture is $84.4\text{ mm}$**

The total pressure $P_T$ is the sum of the partial pressures of all three gases present ($A'$, $B'$, and $H_2S$):

$$
P_T = P_{A'} + P_{B'} + P_{H_2S} = P_1 + P_2 + (P_1 + P_2) = 2(P_1 + P_2)
$$

Adding the two $K_P$ equations together:

$$
K_{P1} + K_{P2} = P_1(P_1 + P_2) + P_2(P_1 + P_2) = (P_1 + P_2)^2
$$

Taking the square root gives $P_1 + P_2 = \sqrt{K_{P1} + K_{P2}}$, so:

$$
P_T = 2\sqrt{K_{P1} + K_{P2}} = 2\sqrt{625 + 1156} = 2\sqrt{1781} \approx 84.4\text{ mm}
$$

Notice how $84.4\text{ mm}$ is **less** than $50 + 68 = 118\text{ mm}$: the common $H_2S(g)$ produced by each reaction suppresses the dissociation of the other!

---

## Sequential Equilibrium

In a **sequential (consecutive) equilibrium**, a product formed in the first reversible reaction acts as a reactant in a second reversible reaction occurring in the same vessel. Instead of two independent reactants feeding a common product, the reactions form a chain.

```mermaid
flowchart LR
    A["A(s)"] -->|"x mol/L"| B["B(g)"]
    A -->|"x mol/L"| C["C(g)<br/>Remaining = x - y"]
    C -->|"y mol/L reacts"| D["D(g)"]
```

### General Formulation

Consider a solid $A(s)$ dissociating into $B(g)$ and $C(g)$, followed by $C(g)$ converting into $D(g)$ in a $1\text{ L}$ container:

$$
A(s) \rightleftharpoons B(g) + C(g)
$$

$$
C(g) \rightleftharpoons D(g)
$$

If $x\text{ mol L}^{-1}$ of $A(s)$ dissociates in the first step, and $y\text{ mol L}^{-1}$ of $C(g)$ is consumed by the second step, then at equilibrium:

| Species | Equilibrium Concentration ($\text{mol L}^{-1}$) |
| :--- | :---: |
| $A(s)$ | $a - x$ (solid) |
| $B(g)$ | $x$ |
| $C(g)$ | $x - y$ |
| $D(g)$ | $y$ |

Substituting these into the two equilibrium constant expressions gives:

$$
K_{C1} = [B][C] = x(x - y)
$$

$$
K_{C2} = \frac{[D]}{[C]} = \frac{y}{x - y}
$$

Always track the **net** moles (or concentration) of the intermediate species $C(g)$ by subtracting what is consumed in the second reaction from what is produced in the first.

### Example 2: Decomposition of Solid $NH_4HS$ in a Closed Flask

$102\text{ g}$ of solid $NH_4HS$ is placed in a $2\text{ L}$ evacuated flask at $57^\circ\text{C}$. The following two equilibria exist simultaneously:

$$
NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)
$$

$$
NH_3(g) \rightleftharpoons \frac{1}{2} N_2(g) + \frac{3}{2} H_2(g)
$$

One mole of the solid decomposes to maintain both equilibria, and $0.75\text{ mol}$ of $H_2$ is found at equilibrium. Find the equilibrium concentration of all gaseous species and $K_C$ for both reactions.

**Idea / Strategy:** Convert the mass of $NH_4HS$ to moles, track the moles of each gas using $1\text{ mol}$ decomposed from the first reaction and $x\text{ mol}$ of $NH_3$ dissociated in the second reaction, use the given $0.75\text{ mol}$ of $H_2$ to solve for $x$, and finally divide all equilibrium moles by the flask volume $V = 2\text{ L}$ before computing $K_{C1}$ and $K_{C2}$.

**Step 1: Set up the mole table**

The molar mass of $NH_4HS$ is $14 + 4(1) + 1 + 32 = 51\text{ g mol}^{-1}$, so the initial moles of $NH_4HS(s)$ are:

$$
n_{\text{initial}} = \frac{102}{51} = 2\text{ mol}
$$

Since $1\text{ mol}$ of $NH_4HS(s)$ decomposes, $1\text{ mol}$ of solid remains, and $1\text{ mol}$ each of $NH_3(g)$ and $H_2S(g)$ are generated. Let $x\text{ mol}$ of $NH_3(g)$ dissociate in the second equilibrium:

| Equilibrium | Species | Moles at Equilibrium |
| :--- | :--- | :---: |
| Reaction 1 | $NH_4HS(s)$ | $2 - 1 = 1$ |
| Reaction 1 & 2 | $NH_3(g)$ | $1 - x$ |
| Reaction 1 | $H_2S(g)$ | $1$ |
| Reaction 2 | $N_2(g)$ | $\frac{x}{2}$ |
| Reaction 2 | $H_2(g)$ | $\frac{3x}{2}$ |

**Step 2: Solve for $x$**

We are given that $0.75\text{ mol}$ of $H_2$ is present at equilibrium:

$$
\frac{3x}{2} = 0.75 \implies x = 0.5\text{ mol}
$$

**Step 3: Calculate equilibrium concentrations ($V = 2\text{ L}$)**

Divide each equilibrium mole value by $2\text{ L}$:

$$
[NH_3] = \frac{1 - 0.5}{2} = \frac{0.5}{2} = 0.25\text{ mol L}^{-1}
$$

$$
[H_2S] = \frac{1}{2} = 0.5\text{ mol L}^{-1}
$$

$$
[N_2] = \frac{0.5 / 2}{2} = \frac{1}{8} = 0.125\text{ mol L}^{-1}
$$

$$
[H_2] = \frac{0.75}{2} = \frac{3}{8} = 0.375\text{ mol L}^{-1}
$$

**Step 4: Calculate $K_{C1}$ and $K_{C2}$**

For the first equilibrium:

$$
K_{C1} = [NH_3][H_2S] = \left(\frac{1}{4}\right)\left(\frac{1}{2}\right) = \frac{1}{8}\text{ mol}^2\text{ L}^{-2} = 0.125\text{ mol}^2\text{ L}^{-2}
$$

For the second equilibrium:

$$
K_{C2} = \frac{[N_2]^{1/2}[H_2]^{3/2}}{[NH_3]} = \frac{\left(\frac{1}{8}\right)^{1/2}\left(\frac{3}{8}\right)^{3/2}}{\frac{1}{4}} = \frac{3^{3/2}}{16}\text{ mol L}^{-1} \approx 0.325\text{ mol L}^{-1}
$$

### Example 3: Coupled Equilibria with Multiple Shared Species

$1\text{ mol}$ of $A(g)$ in a $1\text{ L}$ vessel maintained at constant temperature $T$ shows the following equilibria:

$$
A(g) \rightleftharpoons B(g) + 2C(g), \quad K_{C1}
$$

$$
C(g) \rightleftharpoons 2D(g) + 3B(g), \quad K_{C2}
$$

If the equilibrium pressure is $\frac{13}{6}$ times the initial pressure and $[C]_{\text{eq}} = \frac{4}{9}[A]_{\text{eq}}$, calculate $K_{C1}$ and $K_{C2}$.

**Idea / Strategy:** Here, the two equilibria are both sequential (because $C$ from the first reaction reacts in the second) and simultaneous (because $B$ is produced by both reactions). Define $a$ as the moles of $A$ dissociated and $b$ as the moles of $C$ dissociated, sum the moles of all gases to relate pressure to moles, and solve the two linear equations for $a$ and $b$.

**Step 1: Set up the equilibrium moles in the $1\text{ L}$ vessel**

- From $A(g) \rightleftharpoons B(g) + 2C(g)$: $a\text{ mol}$ of $A$ dissociates, leaving $1 - a\text{ mol}$ of $A$ and forming $a\text{ mol}$ of $B$ and $2a\text{ mol}$ of $C$.
- From $C(g) \rightleftharpoons 2D(g) + 3B(g)$: $b\text{ mol}$ of $C$ dissociates, forming $2b\text{ mol}$ of $D$ and an additional $3b\text{ mol}$ of $B$.

Collecting the net moles at equilibrium (which equal concentrations in $\text{mol L}^{-1}$ because $V = 1\text{ L}$):

| Species | Equilibrium Moles (= Concentration in $\text{mol L}^{-1}$) |
| :--- | :---: |
| $A(g)$ | $1 - a$ |
| $B(g)$ (common) | $a + 3b$ |
| $C(g)$ (intermediate) | $2a - b$ |
| $D(g)$ | $2b$ |

Total moles at equilibrium:

$$
n_{\text{eq}} = (1 - a) + (a + 3b) + (2a - b) + 2b = 2a + 4b + 1
$$

**Step 2: Use the two given conditions to find $a$ and $b$**

At constant temperature and volume, pressure is directly proportional to total moles ($P \propto n$). Since $n_{\text{initial}} = 1\text{ mol}$:

$$
2a + 4b + 1 = \frac{13}{6} \implies 2a + 4b = \frac{7}{6} \quad \text{--- (i)}
$$

From the second condition, $[C]_{\text{eq}} = \frac{4}{9}[A]_{\text{eq}}$:

$$
2a - b = \frac{4}{9}(1 - a) \quad \text{--- (ii)}
$$

Multiplying equation (ii) by $9$ gives $18a - 9b = 4 - 4a$, or $22a - 9b = 4$. Solving equations (i) and (ii) simultaneously:

$$
a = 0.25, \quad b = 0.167
$$

**Step 3: Compute $K_{C1}$ and $K_{C2}$**

Substitute $a = 0.25$ and $b = 0.167$ into the concentration expressions:
- $[A] = 1 - 0.25 = 0.75\text{ mol L}^{-1}$
- $[B] = 0.25 + 3(0.167) = 0.75\text{ mol L}^{-1}$
- $[C] = 2(0.25) - 0.167 = 0.333\text{ mol L}^{-1}$
- $[D] = 2(0.167) = 0.334\text{ mol L}^{-1}$

Now calculate both equilibrium constants:

$$
K_{C1} = \frac{[B][C]^2}{[A]} = \frac{(a + 3b)(2a - b)^2}{1 - a} = \frac{(0.75)(0.333)^2}{0.75} = 0.11\text{ mol}^2\text{ L}^{-2}
$$

$$
K_{C2} = \frac{[D]^2[B]^3}{[C]} = \frac{(2b)^2(a + 3b)^3}{2a - b} = \frac{(0.334)^2(0.75)^3}{0.333} \approx 0.142\text{ mol}^4\text{ L}^{-4}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Simultaneous $K_{C1}$ (shared $Y$) | $K_{C1} = t(u + t)$ | $t, u$: equilibrium concentrations ($\text{mol L}^{-1}$); $K_{C1}$ in $\text{mol}^2\text{ L}^{-2}$ |
| Simultaneous $K_{C2}$ (shared $Y$) | $K_{C2} = u(u + t)$ | $u + t$: total concentration of common gas $Y$ ($\text{mol L}^{-1}$) |
| Total pressure (two 1:1 solids) | $P_T = 2\sqrt{K_{P1} + K_{P2}}$ | $P_T$ in same pressure units as $\sqrt{K_P}$ (e.g., $\text{mm}$ or $\text{atm}$) |
| Mole ratio of unique gases | $\frac{n_{A'}}{n_{B'}} = \frac{P_1}{P_2} = \frac{K_{P1}}{K_{P2}}$ | Dimensionless ratio at constant $T, V$ |
| Sequential $K_{C1}$ ($A(s) \rightleftharpoons B + C$) | $K_{C1} = x(x - y)$ | $x$: conc. of $B$; $x - y$: remaining conc. of $C$ ($\text{mol L}^{-1}$) |
| Sequential $K_{C2}$ ($C \rightleftharpoons D$) | $K_{C2} = \frac{y}{x - y}$ | Dimensionless for $1:1$ stoichiometry |

---

## Common Mistakes and JEE Traps

1. **Treating the common species separately in each equilibrium:**
   - **Wrong:** Writing $K_{C1} = t^2$ and $K_{C2} = u^2$ when both reactions are in the same container.
   - **Right:** Every equilibrium expression in the container sees the **total** concentration of the shared species: $K_{C1} = t(t + u)$ and $K_{C2} = u(t + u)$.

2. **Forgetting to divide moles by volume $V$ when $V \neq 1\text{ L}$:**
   - **Wrong:** Plugging equilibrium moles directly into $K_C$ for a $2\text{ L}$ or $5\text{ L}$ flask.
   - **Right:** Always divide moles by $V$ to get molar concentrations ($\text{mol L}^{-1}$) before substituting into $K_C$ (unless $\Delta n_g = 0$, where $V$ cancels).

3. **Adding individual total pressures directly for simultaneous solid dissociations:**
   - **Wrong:** Saying $P_{\text{total}} = 50 + 68 = 118\text{ mm}$ when solid $A$ and solid $B$ are mixed.
   - **Right:** Because the common gas $H_2S$ suppresses both dissociations, you must use $P_T = 2\sqrt{K_{P1} + K_{P2}} = 84.4\text{ mm}$.

4. **Including solid reactants in $K_C$, $K_P$, or total gas pressure:**
   - **Wrong:** Including $[NH_4HS(s)]$ in the denominator of $K_{C1}$ or counting solid moles in $P_T$.
   - **Right:** Pure solids have unit active mass and exert negligible vapour pressure compared to gases, so they are excluded from $K_C$, $K_P$, and $P_T$.

---

## Quick Check (Try It Yourself)

**Question 1:** Two solids $X(s)$ and $Y(s)$ dissociate simultaneously in a $1\text{ L}$ container at constant temperature:
$X(s) \rightleftharpoons P(g) + Z(g)$ ($K_{C1} = 9$) and $Y(s) \rightleftharpoons Q(g) + Z(g)$ ($K_{C2} = 16$). What is the equilibrium concentration of the common gas $Z(g)$?

<details>
<summary>Show Answer & Explanation</summary>

Let $t = [P]$ and $u = [Q]$. Then $[Z] = t + u$.

$$K_{C1} = t(t + u) = 9, \quad K_{C2} = u(t + u) = 16$$

Adding both equations:

$$(t + u)^2 = K_{C1} + K_{C2} = 9 + 16 = 25 \implies [Z] = t + u = 5\text{ mol L}^{-1}$$

</details>

**Question 2:** In a sequential equilibrium inside a $1\text{ L}$ vessel, $A(s) \rightleftharpoons B(g) + C(g)$ and $C(g) \rightleftharpoons D(g)$. At equilibrium, $[B] = 0.8\text{ M}$ and $[D] = 0.2\text{ M}$. Find $K_{C1}$ and $K_{C2}$.

<details>
<summary>Show Answer & Explanation</summary>

From the general sequential formulation, $x = [B] = 0.8\text{ M}$ and $y = [D] = 0.2\text{ M}$.

Thus, $[C] = x - y = 0.8 - 0.2 = 0.6\text{ M}$.

$$K_{C1} = [B][C] = (0.8)(0.6) = 0.48\text{ mol}^2\text{ L}^{-2}$$

$$K_{C2} = \frac{[D]}{[C]} = \frac{0.2}{0.6} = \frac{1}{3} \approx 0.333$$

</details>

**Question 3:** In the $NH_4HS(s)$ system from Example 2 ($NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)$ and $NH_3(g) \rightleftharpoons \frac{1}{2}N_2(g) + \frac{3}{2}H_2(g)$), why is the equilibrium concentration of $H_2S(g)$ greater than that of $NH_3(g)$ even though both are produced in a $1:1$ ratio from $NH_4HS(s)$?

<details>
<summary>Show Answer & Explanation</summary>

Both $NH_3(g)$ and $H_2S(g)$ are produced in equal amounts ($1\text{ mol}$ each) when $1\text{ mol}$ of $NH_4HS(s)$ decomposes. However, $NH_3(g)$ is subsequently consumed by the second equilibrium ($NH_3(g) \rightleftharpoons \frac{1}{2}N_2(g) + \frac{3}{2}H_2(g)$), whereas $H_2S(g)$ does not participate in the second reaction. Therefore, $[H_2S] = 0.5\text{ M} > [NH_3] = 0.25\text{ M}$ at equilibrium.

</details>

