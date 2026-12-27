# Characteristics of Equilibrium and Law of Mass Action

## Introduction

Imagine walking up a downward-moving escalator at the exact speed the escalator moves down. To someone watching from the floor, you appear completely still your height above the ground does not change. Yet, you are actively walking, and the escalator is actively moving. **Chemical equilibrium** works the exact same way: opposing chemical processes happen continuously at equal speeds, so from the outside, the reaction mixture appears unchanging.

Understanding equilibrium is essential because most chemical and industrial processes from synthesizing ammonia to maintaining the oxygen balance in our blood do not simply run until every reactant is used up. Instead, they settle into a balanced state where reactants and products coexist in fixed proportions.

**Prerequisites:** Before diving in, you should be comfortable with balancing chemical equations, calculating molarity ($\text{mol/L}$), and understanding basic reaction stoichiometry.

---

## Reversible Reactions and the Definition of Chemical Equilibrium

Not all chemical reactions behave the same way when it comes to direction. To understand equilibrium, we first distinguish between two fundamental types of reactions:

- **Irreversible reactions** proceed only in one direction (forward), from reactants to products. Reactants are completely converted into products, and these reactions never attain equilibrium. Examples include precipitation reactions like $\text{AgNO}_3(aq) + \text{NaCl}(aq) \rightarrow \text{AgCl}(s) + \text{NaNO}_3(aq)$ or thermal decomposition in an open vessel where a gas escapes, such as $\text{CaCO}_3(s) \rightarrow \text{CaO}(s) + \text{CO}_2(g)\uparrow$.
- **Reversible reactions** proceed in both the forward direction (reactants $\rightarrow$ products) and the backward direction (products $\rightarrow$ reactants). Reactants are never completely converted into products, and when carried out in a closed vessel, these reactions attain a state of equilibrium.

When a reversible chemical reaction begins in a closed container with only reactants, the forward reaction starts quickly while the backward reaction has not yet begun. As products accumulate, the backward reaction speeds up and the forward reaction slows down. Eventually, both opposing rates become equal:

$$
r_f = r_b
$$

At this stage, **the concentrations of the reactants and the products become constant** with time. This state is called **chemical equilibrium**.

---

## Characteristics of Chemical Equilibrium

Every chemical system at equilibrium obeys seven core rules. Thinking about these characteristics helps you predict what can and cannot happen in a reaction vessel.

![Graph illustrating dynamic equilibrium where opposing species concentrations stabilize over time](assets/dynamic-equilibrium.webp)
*Figure: Dynamic equilibrium: concentrations become constant once the forward and backward reaction rates balance.*

```mermaid
flowchart TD
    A[Reversible Reaction in Closed System] --> B[Forward rate rf decreases, Backward rate rb increases]
    B --> C[rf = rb attained]
    C --> D[Constant measurable properties: T, concentration, colour, density]
    C --> E[Dynamic nature: opposing reactions continue at equal rates]
    C --> F[Same equilibrium state approached from either side]
    G[Catalyst added] --> H[Lowers time to reach equilibrium, Keq unchanged]
```

### 1. Attained Only in Reversible Reactions

Equilibrium requires two opposing processes a forward reaction and a backward reaction to balance each other. An irreversible reaction moves only in the forward direction until a limiting reactant runs out, so it can never reach chemical equilibrium.

### 2. Requires a Closed System

If any reactant or product is in the gaseous state, the reaction must be carried out in a **closed vessel**. In an open container, gases escape into the surroundings, preventing the backward reaction from occurring and making equilibrium impossible. For example, heating $\text{CaCO}_3(s)$ in an open container drives $\text{CO}_2(g)$ away irreversibly, whereas heating it in a closed container establishes equilibrium.

### 3. Constant Measurable Properties

Once equilibrium is established, all macroscopic measurable properties of the system such as **temperature, concentration, colour, density, and pressure** stop changing significantly with time and remain constant unless disturbed by an external factor.

### 4. Dynamic Nature (Not Static)

Even though macroscopic properties stay constant, **the reaction has not stopped at the microscopic level**. Both the forward and backward reactions continue to occur simultaneously at the exact same rate. Because every molecule of reactant consumed is replaced by one formed in the reverse step, there is no net change. Thus, chemical equilibrium is **dynamic**, not static.

### 5. Approached from Both Sides

A reversible reaction reaches the same fixed equilibrium composition regardless of whether you start with the reactants or with the products (at a given temperature). For example, consider the hydrogen–iodine system:

$$
2\text{HI}(g) \rightleftharpoons \text{H}_2(g) + \text{I}_2(g)
$$

or written in the reverse direction:

$$
\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)
$$

Whether you place pure $\text{HI}(g)$ into a closed flask or an equivalent mixture of $\text{H}_2(g)$ and $\text{I}_2(g)$, the final equilibrium proportions of $\text{H}_2$, $\text{I}_2$, and $\text{HI}$ will be identical.

### 6. Unaffected by a Catalyst

Adding a **catalyst** does not shift the equilibrium position or change the equilibrium constant. A catalyst increases the rate of the forward reaction and the rate of the backward reaction by the **same relative factor**, so it only helps the system attain equilibrium **more rapidly** (in less time).

### 7. Equal Forward and Backward Rates

At equilibrium, the defining kinetic condition is always satisfied:

$$
\text{Rate of forward reaction } (r_f) = \text{Rate of backward reaction } (r_b)
$$

---

## Graphical Representation of Chemical Equilibrium

Graphs are one of the clearest ways to visualize how a reaction transitions from its initial state to equilibrium. Notice the crucial distinction between **rate** and **concentration** on these plots.

### Rate vs. Time Graph

When a reaction begins with only reactants, the forward rate $r_f$ starts at a high value and gradually **decreases** as reactants are consumed. Meanwhile, the backward rate $r_b$ starts at zero and gradually **increases** as products form.

At the equilibrium time $t_{\text{eq}}$, the two curves meet and merge into a single horizontal line where $r_f = r_b$. Beyond $t_{\text{eq}}$, both rates remain equal and constant.

If a catalyst is added, both $r_f$ and $r_b$ are accelerated equally. The curves meet at a higher common rate ($r'_f = r'_b$) and at an earlier time ($t'_{\text{eq}} < t^0_{\text{eq}}$), showing that equilibrium is reached faster without changing the equilibrium ratio.

### Concentration vs. Time Graphs

Consider a general reversible reaction starting with reactants $A$ and $B$ (say $1\text{ M}$ each) and zero initial products $C$ and $D$:

![Plot of concentration versus time showing reactant and product concentrations leveling off at chemical equilibrium](assets/chemical-equilibrium-conc.webp)
*Figure: Concentration versus time for a reversible reaction approaching equilibrium, where both concentrations become constant.*

$$
A + B \rightleftharpoons C + D
$$

As the reaction proceeds, $[A]$ and $[B]$ decrease while $[C]$ and $[D]$ increase until equilibrium is reached at $t_{\text{eq}}$, after which all concentrations become constant (horizontal lines). However, **constant concentration does not mean equal concentration**. Depending on the reaction, three general concentration-time curves are possible at equilibrium:

| Case | Condition at Equilibrium | Visual Appearance of Curves |
| :--- | :--- | :--- |
| Case (i) | $[\text{Product}] > [\text{Reactant}]$ | The rising product curve crosses above the falling reactant curve before both flatten out. |
| Case (ii) | $[\text{Product}] < [\text{Reactant}]$ | The falling reactant curve remains above the rising product curve when both flatten out. |
| Case (iii) | $[\text{Product}] = [\text{Reactant}]$ | Both curves meet at the exact same concentration value at $t_{\text{eq}}$ and continue as one horizontal line. |

In all three cases, the concentrations become constant at equilibrium, while the forward and backward rates ($r_f$ and $r_b$) are **always equal**.

---

## Types of Chemical Equilibrium

Based on the physical states (phases) of the reactants and products, chemical equilibria are classified into two categories.

### Homogeneous Equilibrium

In a **homogeneous equilibrium**, all reactants and products exist in the **same single phase** (all gases, or all liquids/miscible solutions).

- **Gas-phase example:** $\text{H}_2(g) + \text{Cl}_2(g) \rightleftharpoons 2\text{HCl}(g)$
- **Gas-phase example:** $\text{SO}_2(g) + \text{NO}_2(g) \rightleftharpoons \text{SO}_3(g) + \text{NO}(g)$
- **Liquid-phase example:** $\text{C}_2\text{H}_5\text{OH}(l) + \text{CH}_3\text{COOH}(l) \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l)$

### Heterogeneous Equilibrium

In a **heterogeneous equilibrium**, the reactants and products are present in **two or more different phases** (for instance, solids alongside gases or aqueous solutions). Note that all physical equilibria (like $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$) are also heterogeneous.

- **Solid–gas example:** $3\text{Fe}(s) + 4\text{H}_2\text{O}(g) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)$
- **Solid–liquid–aqueous–gas example:** $2\text{Na}_2\text{O}_2(s) + 2\text{H}_2\text{O}(l) \rightleftharpoons 4\text{NaOH}(aq) + \text{O}_2(g)$
- **Solid–gas decomposition:** $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$

---

## Law of Mass Action (Guldberg and Waage)

### What is Active Mass?

Before stating the Law of Mass Action, we need the idea of **active mass**: the effective mass (or concentration) of a substance that actively takes part in a reaction and affects its rate. Active mass depends on the physical state of the substance:

1. **Solution state:** Active mass is represented by **molarity** (moles per litre), written in square brackets $[X]$:

$$
\text{Active mass} = \frac{\text{moles}}{\text{Volume in litres}} = \frac{w}{M_w \times V\text{ (L)}} = \frac{w \times 1000}{M_w \times V\text{ (mL)}}
$$

2. **Gaseous state:** Active mass may be represented either by **molarity** or by **partial pressure**.
3. **Pure solids and pure liquids (and solvents in large excess):** Active mass is a **constant quantity** (commonly taken as $1$ in equilibrium expressions) because changing the amount of a pure solid or liquid does not change its concentration:

$$
\text{Molar concentration} = \frac{w}{M_w \times V} = \frac{d}{M_w} = \text{constant}
$$

Here, $d$ is the density of the pure substance and $M_w$ is its molar mass both of which are constant at a given temperature.

### Statement and Derivation of the Equilibrium Constant

Proposed by **Guldberg and Waage**, the **Law of Mass Action** states that *the rate of a chemical reaction at a particular temperature is proportional to the product of the active masses of the reactants raised to the powers equal to their stoichiometric coefficients.*

Let us derive the equilibrium constant expression step by step for a general reversible reaction:

$$
m_1 A + m_2 B \rightleftharpoons n_1 C + n_2 D
$$

**Step 1: Write the forward reaction rate ($r_f$).**
Applying the Law of Mass Action to the forward reaction (where $A$ and $B$ are reactants with stoichiometric coefficients $m_1$ and $m_2$):

$$
r_f \propto (a_A)^{m_1} (a_B)^{m_2}
$$

Introducing the forward rate (velocity) constant $k_f$:

$$
r_f = k_f (a_A)^{m_1} (a_B)^{m_2}
$$

**Step 2: Write the backward reaction rate ($r_b$).**
Applying the Law of Mass Action to the backward reaction (where $C$ and $D$ act as reactants with coefficients $n_1$ and $n_2$):

$$
r_b \propto (a_C)^{n_1} (a_D)^{n_2}
$$

Introducing the backward rate (velocity) constant $k_b$:

$$
r_b = k_b (a_C)^{n_1} (a_D)^{n_2}
$$

**Step 3: Apply the equilibrium condition ($r_f = r_b$).**
At chemical equilibrium, the forward and backward rates are equal:

$$
k_f (a_A)^{m_1} (a_B)^{m_2} = k_b (a_C)^{n_1} (a_D)^{n_2}
$$

**Step 4: Rearrange to isolate the constants.**
Dividing both sides by $k_b (a_A)^{m_1} (a_B)^{m_2}$ gives the **equilibrium constant** $K_{eq}$:

$$
K_{eq} = \frac{k_f}{k_b} = \frac{(a_C)^{n_1} (a_D)^{n_2}}{(a_A)^{m_1} (a_B)^{m_2}}
$$

When active masses are expressed as molar concentrations in gas or solution phase, $K_{eq}$ is written as $K_C$:

$$
K_C = \frac{[C]^{n_1}[D]^{n_2}}{[A]^{m_1}[B]^{m_2}}
$$

When active masses are expressed as partial pressures for gas-phase reactions, $K_{eq}$ is written as $K_P$:

$$
K_P = \frac{(P_C)^{n_1}(P_D)^{n_2}}{(P_A)^{m_1}(P_B)^{m_2}}
$$

---

## Progressive Worked Examples

### Example 1: Classifying Equilibria by Phase and Nature

**Idea / Strategy:** Check whether the process involves a chemical change (chemical vs. physical equilibrium) and whether all reactants and products share the same physical state (homogeneous vs. heterogeneous).

Classify each of the following equilibria as physical or chemical, and as homogeneous or heterogeneous:
1. $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$
2. $\text{SO}_2(g) + \text{NO}_2(g) \rightleftharpoons \text{SO}_3(g) + \text{NO}(g)$
3. $3\text{Fe}(s) + 4\text{H}_2\text{O}(g) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)$

**Solution:**

1. $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$ involves only a phase change (melting/freezing) with no chemical change, so it is a **physical equilibrium**. Because solid and liquid phases are both present, it is **heterogeneous** (all physical equilibria are heterogeneous).
2. $\text{SO}_2(g) + \text{NO}_2(g) \rightleftharpoons \text{SO}_3(g) + \text{NO}(g)$ forms new chemical substances, so it is a **chemical equilibrium**. All four species are gases (single phase), making it **homogeneous**.
3. $3\text{Fe}(s) + 4\text{H}_2\text{O}(g) \rightleftharpoons \text{Fe}_3\text{O}_4(s) + 4\text{H}_2(g)$ is a **chemical equilibrium**. Since both solid $(s)$ and gaseous $(g)$ phases are present, it is **heterogeneous**.

---

### Example 2: Writing $K_C$ and $K_P$ from the Law of Mass Action

**Idea / Strategy:** Write the forward and backward rate laws using active masses, set $r_f = r_b$, and remember that pure solids have constant active mass and do not appear as variables in $K_C$ or $K_P$.

For the thermal decomposition of calcium carbonate in a closed vessel:

$$
\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)
$$

Derive the expressions for $K_C$ and $K_P$ using the Law of Mass Action.

**Solution:**

**Step 1:** Write the forward and backward rates:

$$
r_f = k_f (a_{\text{CaCO}_3})
$$

$$
r_b = k_b (a_{\text{CaO}})(a_{\text{CO}_2})
$$

**Step 2:** At equilibrium, $r_f = r_b$:

$$
k_f (a_{\text{CaCO}_3}) = k_b (a_{\text{CaO}})(a_{\text{CO}_2})
$$

$$
K_{eq} = \frac{k_f}{k_b} = \frac{(a_{\text{CaO}})(a_{\text{CO}_2})}{a_{\text{CaCO}_3}}
$$

**Step 3:** Since $\text{CaCO}_3(s)$ and $\text{CaO}(s)$ are pure solids, their active masses are constant (taken as $1$). Therefore:

$$
K_C = [\text{CO}_2] \quad \text{and} \quad K_P = P_{\text{CO}_2}
$$

---

### Example 3: Rate Constants, Equilibrium Constant, and Catalyst Effect

**Idea / Strategy:** Use $K_{eq} = k_f / k_b$ directly. When a catalyst is added, multiply both $k_f$ and $k_b$ by the same factor $x$ to verify that $K_{eq}$ stays unchanged.

For a reversible reaction $A(g) + B(g) \rightleftharpoons 2C(g)$, the uncatalysed forward rate constant is $k_f = 4.5 \times 10^{-2}\text{ L mol}^{-1}\text{ s}^{-1}$ and the backward rate constant is $k_b = 1.5 \times 10^{-3}\text{ L mol}^{-1}\text{ s}^{-1}$ at a given temperature.
1. Calculate $K_{eq}$ for the reaction.
2. If a catalyst increases both the forward and backward reaction rates by a factor of $10$, what is the new value of $K_{eq}$?

**Solution:**

**Step 1:** From the Law of Mass Action derivation, $K_{eq}$ is the ratio of the forward rate constant to the backward rate constant:

$$
K_{eq} = \frac{k_f}{k_b} = \frac{4.5 \times 10^{-2}}{1.5 \times 10^{-3}} = 30
$$

**Step 2:** With the catalyst, the new rate constants are $k'_f = 10 k_f$ and $k'_b = 10 k_b$:

$$
K_{eq\text{ (catalysed)}} = \frac{k'_f}{k'_b} = \frac{10 \times k_f}{10 \times k_b} = \frac{k_f}{k_b} = 30
$$

The equilibrium constant remains $30$; the catalyst only reduces the time needed to reach equilibrium.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Active mass (solution) | $[X] = \frac{n}{V\text{ (L)}} = \frac{w \times 1000}{M_w \times V\text{ (mL)}}$ | Molar concentration ($\text{mol L}^{-1}$ or $\text{M}$) |
| Active mass (pure solid/liquid) | $\frac{d}{M_w} = \text{constant}$ | Density divided by molar mass; constant at fixed $T$ |
| Forward rate ($m_1 A + m_2 B \rightarrow \dots$) | $r_f = k_f (a_A)^{m_1}(a_B)^{m_2}$ | $k_f$ = forward rate constant |
| Backward rate ($\dots \rightarrow n_1 C + n_2 D$) | $r_b = k_b (a_C)^{n_1}(a_D)^{n_2}$ | $k_b$ = backward rate constant |
| Equilibrium condition | $r_f = r_b$ | Forward and backward rates are equal |
| Equilibrium constant ($K_{eq}$) | $K_{eq} = \frac{k_f}{k_b} = \frac{(a_C)^{n_1}(a_D)^{n_2}}{(a_A)^{m_1}(a_B)^{m_2}}$ | Constant at a given temperature; independent of catalyst |

---

## Common Mistakes and JEE Traps

1. **Thinking concentrations must be equal at equilibrium**
   - *Wrong:* At equilibrium, $[\text{Reactants}] = [\text{Products}]$.
   - *Right:* At equilibrium, concentrations become **constant** (they may be equal, greater, or smaller), whereas **rates** are always equal ($r_f = r_b$).

2. **Thinking the reaction stops at equilibrium**
   - *Wrong:* Nothing is reacting once the concentrations stop changing, so equilibrium is static.
   - *Right:* Equilibrium is **dynamic**; both forward and backward reactions continue at equal rates.

3. **Assuming a catalyst increases the equilibrium yield or $K_{eq}$**
   - *Wrong:* Adding a catalyst shifts equilibrium toward products and increases $K_{eq}$.
   - *Right:* A catalyst speeds up both forward and backward reactions by the same relative factor, so $K_{eq} = k_f / k_b$ is **unaffected** it only helps reach equilibrium faster.

4. **Including pure solids or pure liquids in $K_C$ or $K_P$**
   - *Wrong:* Writing $K_C = \frac{[\text{CaO}][\text{CO}_2]}{[\text{CaCO}_3]}$ for $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$.
   - *Right:* Pure solids and pure liquids have constant active mass ($\frac{d}{M_w} = \text{constant}$), so they are omitted from the variable terms: $K_C = [\text{CO}_2]$.

---

## Quick Check (Try It Yourself)

**Question 1:** Explain why heating $\text{CaCO}_3(s)$ in an open container cannot establish chemical equilibrium, whereas heating it in a closed container can.

<details>
<summary>Show Answer & Explanation</summary>

In the reaction $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, one of the products ($\text{CO}_2$) is a gas. In an open container, $\text{CO}_2(g)$ escapes into the surroundings, so the backward reaction cannot take place and the reaction proceeds irreversibly. Equilibrium is possible only in a closed system where $\text{CO}_2(g)$ remains trapped to react back with $\text{CaO}(s)$.

</details>

**Question 2:** In a concentration vs. time graph for $A + B \rightleftharpoons C + D$ starting with $A$ and $B$ only, the reactant curve levels off above the product curve at $t_{\text{eq}}$. Is this system at equilibrium, and how do $r_f$ and $r_b$ compare at $t_{\text{eq}}$?

<details>
<summary>Show Answer & Explanation</summary>

Yes, the system is at equilibrium once both curves become horizontal (concentrations are constant). Even though $[\text{Reactant}] > [\text{Product}]$ at equilibrium (Case ii), the forward and backward rates are always equal at $t_{\text{eq}}$, so $r_f = r_b$.

</details>

**Question 3:** Write the Law of Mass Action expression for $K_{eq}$ in terms of active masses for the heterogeneous equilibrium $2\text{Na}_2\text{O}_2(s) + 2\text{H}_2\text{O}(l) \rightleftharpoons 4\text{NaOH}(aq) + \text{O}_2(g)$, and identify which species have constant active mass.

<details>
<summary>Show Answer & Explanation</summary>

From the Law of Mass Action:

$$
K_{eq} = \frac{k_f}{k_b} = \frac{(a_{\text{NaOH}})^4 (a_{\text{O}_2})}{(a_{\text{Na}_2\text{O}_2})^2 (a_{\text{H}_2\text{O}})^2}
$$

Here, $\text{Na}_2\text{O}_2(s)$ is a pure solid and $\text{H}_2\text{O}(l)$ is a pure liquid, so both have constant active mass ($\frac{d}{M_w} = \text{constant}$).

</details>

