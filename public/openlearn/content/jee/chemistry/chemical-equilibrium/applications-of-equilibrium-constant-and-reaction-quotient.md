## Introduction

Knowing that a chemical reaction is reversible is only half the story. In a laboratory or industrial reactor, a chemist needs to answer three practical questions before even turning on a burner: Will this reaction produce a useful amount of product, or will it barely get started? If I mix reactants and products together right now, which way will the reaction shift? And once the dust settles at equilibrium, exactly how much of each substance will remain in the flask?

![Plot of concentration versus time showing reactants decreasing and products increasing until reaching constant equilibrium levels](assets/chemical-equilibrium-conc.webp)
*Figure: Concentration versus time for a reversible reaction reaching chemical equilibrium.*

Think of a reversible reaction like a busy two-way bridge connecting two cities, Reactantville and Productburg. The equilibrium constant $K$ tells you the final population balance between the two cities once traffic stabilizes. If $K$ is huge, almost everyone ends up living in Productburg. If $K$ is tiny, almost everyone stays in Reactantville. Meanwhile, the reaction quotient $Q$ is a live traffic snapshot taken at any moment before equilibrium is reached comparing $Q$ to $K$ tells you whether more cars are currently heading into Productburg or turning back toward Reactantville.

Before diving into this lesson, make sure you are comfortable with writing balanced chemical equations, expressing equilibrium constants $K_C$ and $K_P$, and using the relation $K_P = K_C (RT)^{\Delta n_g}$.

---

## Three Applications of the Equilibrium Constant

The equilibrium constant $K$ (written as $K_C$ for molar concentrations or $K_P$ for partial pressures) is a single number at a given temperature, yet it unlocks three major quantitative predictions.

### 1. Predicting the Extent of a Reaction

The numerical value of $K_C$ or $K_P$ tells us how far a reaction proceeds before reaching equilibrium. Notice what $K_C$ does **not** tell us: it gives no information about the **rate** (speed) at which equilibrium is reached. A reaction with a massive $K_C$ might still take years to reach equilibrium at room temperature without a catalyst.

Because product concentrations sit in the numerator of $K_C$ and reactant concentrations sit in the denominator, a large $K_C$ means products dominate at equilibrium, whereas a small $K_C$ means reactants dominate. We can divide the entire $K_C$ scale into three practical regimes:

| Magnitude of $K_C$ | Dominant Species at Equilibrium | Extent of Reaction | Example |
| :--- | :--- | :--- | :--- |
| $K_C > 10^3$ | Products predominate over reactants | Proceeds almost all the way to completion | $\text{H}_2(g) + \text{Cl}_2(g) \rightleftharpoons 2\text{HCl}(g)$, $K_C = 4.0 \times 10^{31}$ at $300\text{ K}$ |
| $10^{-3} \le K_C \le 10^3$ | Appreciable concentrations of both reactants and products | Intermediate extent; neither side dominates completely | $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\text{NO}_2(g)$, $K_C = 4.64 \times 10^{-3}$ at $298\text{ K}$ |
| $K_C < 10^{-3}$ | Reactants predominate over products | Proceeds hardly at all | $\text{N}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}(g)$, $K_C = 4.8 \times 10^{-31}$ at $298\text{ K}$ |

```mermaid
flowchart LR
    A["Kc < 10^-3<br/>Reactants Predominate<br/>(Hardly proceeds)"] --> B["10^-3 <= Kc <= 10^3<br/>Both Reactants & Products<br/>Present at Equilibrium"]
    B --> C["Kc > 10^3<br/>Products Predominate<br/>(Near completion)"]
```

### 2. Predicting the Direction of a Reaction Using the Reaction Quotient ($Q$)

Often, we mix arbitrary amounts of reactants and products together and want to know whether the reaction will move forward, move backward, or stay put. To find out, we calculate the **reaction quotient** $Q$.

Intuitively, $Q$ has the exact same mathematical form as $K$, except you plug in the **current** (not necessarily equilibrium) concentrations or partial pressures at any stage of the reaction. For a general reversible reaction:

$$
a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}
$$

the reaction quotient in terms of molar concentrations ($Q_C$) is:

$$
Q_C = \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b}
$$

Similarly, for gas-phase reactions, $Q_P$ is defined using the current partial pressures of the gases. Comparing $Q$ to $K$ immediately reveals which way the system must shift to reach equilibrium:

| Comparison | Meaning | Direction of Net Reaction |
| :--- | :--- | :--- |
| $Q < K$ | Too few products (or too many reactants) compared to equilibrium | **Forward direction** ($\text{Reactants} \rightarrow \text{Products}$) until $Q = K$ |
| $Q = K$ | Ratio of products to reactants matches equilibrium | **At equilibrium** (no net change) |
| $Q > K$ | Too many products (or too few reactants) compared to equilibrium | **Reverse direction** ($\text{Reactants} \leftarrow \text{Products}$) until $Q = K$ |

```mermaid
flowchart TD
    S["Calculate Q from current concentrations or pressures"] --> C1{"Compare Q with K"}
    C1 -->|"Q < K"| F["Forward reaction favored<br/>(Reactants -> Products)"]
    C1 -->|"Q = K"| E["System is at equilibrium<br/>(No net shift)"]
    C1 -->|"Q > K"| R["Reverse reaction favored<br/>(Reactants <- Products)"]
```

### Example 1: Predicting Direction Using $Q_C$

In the reaction $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$ at $783\text{ K}$, the equilibrium constant is $K_C = 46$. At a certain moment, the molar concentrations are $[\text{H}_2] = 0.1\text{ M}$, $[\text{I}_2] = 0.2\text{ M}$, and $[\text{HI}] = 0.4\text{ M}$. Which direction will the reaction proceed?

**Idea / Strategy:** Compute $Q_C$ using the given instantaneous concentrations and compare it with $K_C = 46$.

Step 1: Write the reaction quotient expression for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$:

$$
Q_C = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]}
$$

Step 2: Substitute the given concentrations:

$$
Q_C = \frac{(0.4)^2}{(0.1)(0.2)} = \frac{0.16}{0.02} = 8
$$

Step 3: Compare $Q_C$ with $K_C$:

Since $Q_C = 8 < K_C = 46$, the reaction will proceed in the **forward direction** (to the right). More $\text{H}_2(g)$ and $\text{I}_2(g)$ will react to form $\text{HI}(g)$ until $Q_C$ rises to $46$.

### 3. Calculating Equilibrium Concentrations (5-Step ICE Table Method)

When we know the initial concentrations (or moles) of reactants and products, and we know the value of $K$, we can find the exact composition at equilibrium using a systematic **ICE table** (**I**nitial, **C**hange, **E**quilibrium) in five steps:

### Step 1: Write the balanced chemical equation
Ensure all stoichiometric coefficients are correct, because they determine both the powers in $K$ and the mole ratios of the reacting species.

### Step 2: Set up the ICE table
Under the balanced equation, list three rows for each substance: (a) **I**nitial concentration (or moles), (b) **C**hange on going to equilibrium, and (c) **E**quilibrium concentration. Define $x$ as the concentration (in $\text{mol/L}$) or moles of one substance that reacts, and use stoichiometry to express all other changes in terms of $x$.

### Step 3: Substitute into the equilibrium expression and solve for $x$
Plug the equilibrium row into $K_C$ or $K_P$ and solve for $x$. If you obtain a quadratic equation, choose the root that makes chemical sense (concentrations and moles cannot be negative, and a reactant cannot lose more moles than it started with).

### Step 4: Calculate the equilibrium concentrations
Substitute the valid value of $x$ back into the equilibrium row of your table to find the numerical concentration or moles of every species.

### Step 5: Check your results
Plug your calculated equilibrium concentrations back into the equilibrium constant expression to verify that they reproduce the given value of $K$.

---

## Five General Equilibrium Expressions for $K_C$ and $K_P$

Many textbook and exam problems belong to one of five classic reaction types. Deriving their general expressions for $K_C$ and $K_P$ once in terms of initial moles $a, b$ and reacted moles $x$ in a vessel of volume $V$ at total equilibrium pressure $P$ makes solving numerical problems much faster.

### 1. Homogeneous Gas Reaction with $\Delta n_g = 0$: $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$

Suppose we start with $a$ moles of $\text{H}_2$ and $b$ moles of $\text{I}_2$ in a vessel of volume $V$, and $x$ moles of $\text{H}_2$ react to reach equilibrium.

| Stage | $\text{H}_2(g)$ | $\text{I}_2(g)$ | $2\text{HI}(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $b$ | $0$ |
| Change in moles | $-x$ | $-x$ | $+2x$ |
| Equilibrium moles | $a - x$ | $b - x$ | $2x$ |

Total moles at equilibrium: $n_{\text{total}} = (a - x) + (b - x) + 2x = a + b$.

Dividing equilibrium moles by volume $V$ gives the molar concentrations, so $K_C$ is:

$$
K_C = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]} = \frac{\left(\frac{2x}{V}\right)^2}{\left(\frac{a - x}{V}\right)\left(\frac{b - x}{V}\right)} = \frac{4x^2}{(a - x)(b - x)}
$$

Notice that $V$ cancels completely because $\Delta n_g = 2 - (1 + 1) = 0$. Using partial pressures $p_i = X_i P$:

$$
K_P = \frac{(p_{\text{HI}})^2}{p_{\text{H}_2} \times p_{\text{I}_2}} = \frac{\left(\frac{2x}{a + b}P\right)^2}{\left(\frac{a - x}{a + b}P\right)\left(\frac{b - x}{a + b}P\right)} = \frac{4x^2}{(a - x)(b - x)}
$$

Thus, $K_C = K_P$ and both are independent of volume $V$ and total pressure $P$.

### 2. Dissociation with $\Delta n_g = 0$: $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$

Starting with $a$ moles of $\text{NO}(g)$, let $x$ moles of $\text{NO}$ dissociate at equilibrium. By stoichiometry ($2 : 1 : 1$), $\frac{x}{2}$ moles each of $\text{N}_2$ and $\text{O}_2$ are formed.

| Stage | $2\text{NO}(g)$ | $\text{N}_2(g)$ | $\text{O}_2(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $0$ | $0$ |
| Equilibrium moles | $a - x$ | $\frac{x}{2}$ | $\frac{x}{2}$ |

Again $\Delta n_g = (1 + 1) - 2 = 0$, so $V$ and $P$ cancel:

$$
K_C = K_P = \frac{[\text{N}_2][\text{O}_2]}{[\text{NO}]^2} = \frac{\left(\frac{x}{2}\right)\left(\frac{x}{2}\right)}{(a - x)^2} = \frac{x^2}{4(a - x)^2}
$$

### 3. Liquid-Phase Esterification: $\text{CH}_3\text{COOH}(l) + \text{C}_2\text{H}_5\text{OH}(l) \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l)$

Starting with $a$ moles of acetic acid and $b$ moles of ethanol in a total liquid volume $V$, let $x$ moles react.

| Stage | $\text{CH}_3\text{COOH}(l)$ | $\text{C}_2\text{H}_5\text{OH}(l)$ | $\text{CH}_3\text{COOC}_2\text{H}_5(l)$ | $\text{H}_2\text{O}(l)$ |
| :--- | :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $b$ | $0$ | $0$ |
| Equilibrium moles | $a - x$ | $b - x$ | $x$ | $x$ |

Since the number of moles on both sides is equal ($1 + 1 = 1 + 1$), volume $V$ cancels:

$$
K_C = \frac{[\text{CH}_3\text{COOC}_2\text{H}_5][\text{H}_2\text{O}]}{[\text{CH}_3\text{COOH}][\text{C}_2\text{H}_5\text{OH}]} = \frac{x^2}{(a - x)(b - x)}
$$

Because all reactants and products are liquids (no gaseous species), **$K_P$ is not defined** for this reaction.

### 4. Dissociation with $\Delta n_g = +1$: $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$

Starting with $a$ moles of $\text{PCl}_5(g)$ in volume $V$, let $x$ moles dissociate.

| Stage | $\text{PCl}_5(g)$ | $\text{PCl}_3(g)$ | $\text{Cl}_2(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $0$ | $0$ |
| Equilibrium moles | $a - x$ | $x$ | $x$ |

Total moles at equilibrium: $n_{\text{total}} = (a - x) + x + x = a + x$.

For $K_C$, one factor of $V$ remains in the denominator because $\Delta n_g = 2 - 1 = +1$:

$$
K_C = \frac{\left(\frac{x}{V}\right)\left(\frac{x}{V}\right)}{\left(\frac{a - x}{V}\right)} = \frac{x^2}{(a - x)V}
$$

For $K_P$, substituting partial pressures $p_i = \frac{n_i}{a + x} P$:

$$
K_P = \frac{\left(\frac{x}{a + x}P\right)\left(\frac{x}{a + x}P\right)}{\left(\frac{a - x}{a + x}P\right)} = \frac{x^2 P}{(a + x)(a - x)} = \frac{x^2 P}{a^2 - x^2}
$$

### 5. Ammonia Synthesis ($\Delta n_g = -2$): $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$

Starting with $a$ moles of $\text{N}_2$ and $b$ moles of $\text{H}_2$ in volume $V$, let $x$ moles of $\text{N}_2$ react. By stoichiometry, $3x$ moles of $\text{H}_2$ are consumed and $2x$ moles of $\text{NH}_3$ are formed.

![Graph of ammonia equilibrium yield against pressure at different temperatures](assets/ammonia-yield-pressure.webp)
*Figure: Equilibrium yield of ammonia as a function of pressure and temperature.*

| Stage | $\text{N}_2(g)$ | $3\text{H}_2(g)$ | $2\text{NH}_3(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $a$ | $b$ | $0$ |
| Equilibrium moles | $a - x$ | $b - 3x$ | $2x$ |

Total moles at equilibrium: $n_{\text{total}} = (a - x) + (b - 3x) + 2x = a + b - 2x$.

Because $\Delta n_g = 2 - (1 + 3) = -2$, $V^2$ appears in the numerator of $K_C$:

$$
K_C = \frac{\left(\frac{2x}{V}\right)^2}{\left(\frac{a - x}{V}\right)\left(\frac{b - 3x}{V}\right)^3} = \frac{4x^2 V^2}{(a - x)(b - 3x)^3}
$$

For $K_P$, using partial pressures $p_i = \frac{n_i}{a + b - 2x} P$:

$$
K_P = \frac{\left(\frac{2x}{a + b - 2x}P\right)^2}{\left(\frac{a - x}{a + b - 2x}P\right)\left(\frac{b - 3x}{a + b - 2x}P\right)^3} = \frac{4x^2 (a + b - 2x)^2}{(a - x)(b - 3x)^3 P^2}
$$

---

## Progressive Worked Examples

Let us apply the ICE table method and the general expressions above to solve four standard equilibrium problems step by step.

### Example 2: Finding Equilibrium Moles When $\Delta n_g = 0$

$5\text{ mol}$ of $\text{H}_2(g)$ and $5\text{ mol}$ of $\text{I}_2(g)$ vapour are placed in a $10\text{ L}$ vessel. Determine the moles of each gas at equilibrium if $K_C = 49$ for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$.

**Idea / Strategy:** Set up an ICE table in moles. Since $\Delta n_g = 0$, the volume $V = 10\text{ L}$ cancels out, and taking the square root avoids solving a quadratic equation.

Step 1: Set up the ICE table:

| Stage | $\text{H}_2(g)$ | $\text{I}_2(g)$ | $2\text{HI}(g)$ |
| :--- | :--- | :--- | :--- |
| Initial ($t = 0$) | $5$ | $5$ | $0$ |
| Equilibrium ($t = t_{\text{eq}}$) | $5 - x$ | $5 - x$ | $2x$ |

Step 2: Substitute into $K_C$:

$$
49 = \frac{\left(\frac{2x}{V}\right)^2}{\left(\frac{5 - x}{V}\right)^2} = \frac{(2x)^2}{(5 - x)^2}
$$

Step 3: Take the positive square root of both sides:

$$
7 = \frac{2x}{5 - x}
$$

$$
35 - 7x = 2x \implies 9x = 35 \implies x = \frac{35}{9}\text{ mol}
$$

Step 4: Calculate the equilibrium moles of each species:

- Moles of $\text{H}_2 = 5 - \frac{35}{9} = \frac{10}{9}\text{ mol}$
- Moles of $\text{I}_2 = 5 - \frac{35}{9} = \frac{10}{9}\text{ mol}$
- Moles of $\text{HI} = 2\left(\frac{35}{9}\right) = \frac{70}{9}\text{ mol}$

### Example 3: Finding Initial Moles Needed for a Target Conversion

How many moles of $\text{H}_2(g)$ should be mixed with each mole of $\text{I}_2(g)$ vapour in order to convert $90\%$ of the $\text{I}_2$ into $\text{HI}(g)$, given $K_C = 50$ for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$?

**Idea / Strategy:** Let $x$ be the initial moles of $\text{H}_2$ per $1\text{ mol}$ of $\text{I}_2$. A $90\%$ conversion of $1\text{ mol}$ $\text{I}_2$ means $0.9\text{ mol}$ of $\text{I}_2$ reacts.

Step 1: Set up the ICE table:

| Stage | $\text{H}_2(g)$ | $\text{I}_2(g)$ | $2\text{HI}(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $x$ | $1$ | $0$ |
| Equilibrium moles | $x - 0.9$ | $1 - 0.9 = 0.1$ | $2(0.9) = 1.8$ |

Step 2: Substitute into $K_C = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]}$ (volume $V$ cancels):

$$
50 = \frac{(1.8)^2}{(x - 0.9)(0.1)} = \frac{3.24}{0.1(x - 0.9)}
$$

Step 3: Solve for $x$:

$$
x - 0.9 = \frac{3.24}{50 \times 0.1} = \frac{3.24}{5} = 0.648
$$

$$
x = 0.9 + 0.648 = 1.548\text{ mol}
$$

So $1.548\text{ mol}$ of $\text{H}_2(g)$ must be mixed with each mole of $\text{I}_2(g)$.

### Example 4: Dissociation Equilibrium When Volume Matters ($\Delta n_g \ne 0$)

$2\text{ mol}$ of $\text{PCl}_5(g)$ is placed in a $10\text{ L}$ vessel. Calculate the equilibrium concentration of each gas if $K_C = 0.2\text{ M}$ for $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$.

**Idea / Strategy:** Because $\Delta n_g = +1$, the volume $V = 10\text{ L}$ does not cancel. Divide equilibrium moles by $10\text{ L}$ before substituting into $K_C$, then solve the resulting quadratic equation.

Step 1: Set up the ICE table in moles and concentrations ($V = 10\text{ L}$):

| Stage | $\text{PCl}_5(g)$ | $\text{PCl}_3(g)$ | $\text{Cl}_2(g)$ |
| :--- | :--- | :--- | :--- |
| Initial moles | $2$ | $0$ | $0$ |
| Equilibrium moles | $2 - x$ | $x$ | $x$ |
| Equilibrium conc. ($\text{M}$) | $\frac{2 - x}{10}$ | $\frac{x}{10}$ | $\frac{x}{10}$ |

Step 2: Substitute into $K_C$:

$$
0.2 = \frac{\left(\frac{x}{10}\right)^2}{\left(\frac{2 - x}{10}\right)} = \frac{x^2}{10(2 - x)}
$$

Step 3: Rearrange and solve the quadratic equation:

$$
2(2 - x) = x^2 \implies x^2 + 2x - 4 = 0
$$

$$
x = \frac{-2 \pm \sqrt{4 + 16}}{2} = -1 \pm \sqrt{5}
$$

Since $x > 0$, we choose $x = \sqrt{5} - 1 \approx 1.24\text{ mol}$.

Step 4: Calculate equilibrium concentrations:

- $[\text{PCl}_5] = \frac{2 - 1.24}{10} = 0.076\text{ M}$
- $[\text{PCl}_3] = \frac{1.24}{10} = 0.124\text{ M}$
- $[\text{Cl}_2] = \frac{1.24}{10} = 0.124\text{ M}$

### Example 5: Calculating $K_P$ from Mole Percentage and Total Pressure

A $1 : 3$ molar ratio mixture of $\text{N}_2(g)$ and $\text{H}_2(g)$ yields $20\%$ by mole of $\text{NH}_3(g)$ at a total equilibrium pressure of $30\text{ atm}$. Calculate $K_P$ for $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$.

**Idea / Strategy:** Let the initial moles be $a$ and $3a$. Use the given mole fraction $X_{\text{NH}_3} = 0.20$ to find $x$ in terms of $a$, compute the mole fraction and partial pressure of every gas, and plug into $K_P$.

Step 1: Set up the ICE table:

| Stage | $\text{N}_2(g)$ | $3\text{H}_2(g)$ | $2\text{NH}_3(g)$ |
| :--- | :--- | :--- | :--- |
| Initial ($t = 0$) | $a$ | $3a$ | $0$ |
| Equilibrium ($t = t_{\text{eq}}$) | $a - x$ | $3(a - x)$ | $2x$ |

Total moles at equilibrium: $n_{\text{total}} = (a - x) + 3(a - x) + 2x = 4a - 2x$.

Step 2: Use the mole fraction of $\text{NH}_3$ ($20\% = 0.2$) to find $x$:

$$
X_{\text{NH}_3} = \frac{2x}{4a - 2x} = 0.2 \implies 2x = 0.8a - 0.4x \implies 2.4x = 0.8a \implies x = \frac{a}{3}
$$

Step 3: Find the partial pressures at $P_T = 30\text{ atm}$:

- $P_{\text{NH}_3} = X_{\text{NH}_3} \times P_T = 0.2 \times 30 = 6\text{ atm}$
- $X_{\text{N}_2} = \frac{a - a/3}{4a - 2a/3} = \frac{2/3}{10/3} = 0.2 \implies P_{\text{N}_2} = 0.2 \times 30 = 6\text{ atm}$
- $X_{\text{H}_2} = \frac{3(a - a/3)}{4a - 2a/3} = 0.6 \implies P_{\text{H}_2} = 0.6 \times 30 = 18\text{ atm}$

Step 4: Compute $K_P$:

$$
K_P = \frac{(P_{\text{NH}_3})^2}{(P_{\text{N}_2})(P_{\text{H}_2})^3} = \frac{(6)^2}{(6)(18)^3} = \frac{6}{5832} = 1.03 \times 10^{-3}\text{ atm}^{-2}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Reaction quotient ($Q_C$) | $Q_C = \frac{[\text{C}]^c [\text{D}]^d}{[\text{A}]^a [\text{B}]^b}$ | Instantaneous concentration ratio; $\text{M}^{\Delta n_g}$ |
| $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$ | $K_C = K_P = \frac{4x^2}{(a - x)(b - x)}$ | $\Delta n_g = 0$; dimensionless |
| $2\text{NO}(g) \rightleftharpoons \text{N}_2(g) + \text{O}_2(g)$ | $K_C = K_P = \frac{x^2}{4(a - x)^2}$ | $\Delta n_g = 0$; dimensionless |
| $\text{CH}_3\text{COOH}(l) + \text{C}_2\text{H}_5\text{OH}(l) \rightleftharpoons \text{Ester}(l) + \text{H}_2\text{O}(l)$ | $K_C = \frac{x^2}{(a - x)(b - x)}$ | Liquid phase only ($K_P$ not defined); dimensionless |
| $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ | $K_C = \frac{x^2}{(a - x)V}$, $K_P = \frac{x^2 P}{a^2 - x^2}$ | $\Delta n_g = +1$; $K_C$ in $\text{M}$, $K_P$ in $\text{atm}$ |
| $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ | $K_C = \frac{4x^2 V^2}{(a - x)(b - 3x)^3}$, $K_P = \frac{4x^2 (a + b - 2x)^2}{(a - x)(b - 3x)^3 P^2}$ | $\Delta n_g = -2$; $K_C$ in $\text{M}^{-2}$, $K_P$ in $\text{atm}^{-2}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing extent ($K$) with rate:**
   - *Wrong:* Assuming a reaction with $K_C = 10^{30}$ happens instantaneously.
   - *Right:* $K_C$ only tells you the **extent** of conversion at equilibrium, not how fast equilibrium is reached.

2. **Plugging moles instead of concentrations into $K_C$ when $\Delta n_g \ne 0$:**
   - *Wrong:* Writing $K_C = \frac{x^2}{a - x}$ for $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ and forgetting $V$.
   - *Right:* Volume $V$ only cancels when $\Delta n_g = 0$. Whenever $\Delta n_g \ne 0$, divide every mole term by $V$ before substituting into $K_C$.

3. **Writing $K_P$ for liquid-phase reactions:**
   - *Wrong:* Trying to calculate $K_P$ for liquid esterification ($\text{CH}_3\text{COOH}(l) + \text{C}_2\text{H}_5\text{OH}(l) \rightleftharpoons \text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l)$).
   - *Right:* $K_P$ is defined only for reactions involving gases; for all-liquid reactions, only $K_C$ is defined.

4. **Using initial total moles instead of equilibrium total moles in $K_P$:**
   - *Wrong:* Using $a + b$ as the total moles in $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ when computing mole fractions.
   - *Right:* Total moles at equilibrium is $a + b - 2x$, not $a + b$.

---

## Quick Check (Try It Yourself)

**Question 1:** For the reaction $\text{NOBr}(g) \rightleftharpoons \text{NO}(g) + \frac{1}{2}\text{Br}_2(g)$ at $90^\circ\text{C}$, $K_P = 0.15\text{ atm}^{1/2}$. If a mixture contains $P_{\text{NOBr}} = 0.5\text{ atm}$, $P_{\text{NO}} = 0.4\text{ atm}$, and $P_{\text{Br}_2} = 0.20\text{ atm}$, will $\text{Br}_2$ be formed or consumed?

<details>
<summary>Show Answer & Explanation</summary>

Calculate $Q_P$ using the current partial pressures:

$$Q_P = \frac{P_{\text{NO}} (P_{\text{Br}_2})^{1/2}}{P_{\text{NOBr}}} = \frac{(0.4)(0.20)^{1/2}}{0.50} \approx 0.36$$

Since $Q_P = 0.36 > K_P = 0.15$, the reaction will shift in the **reverse (backward) direction**, so **$\text{Br}_2$ will be consumed**.

</details>

**Question 2:** Which of the following equilibrium constants indicates that both reactants and products are present in appreciable concentrations at equilibrium: (a) $K_C = 4.0 \times 10^{31}$, (b) $K_C = 4.8 \times 10^{-31}$, or (c) $K_C = 4.64 \times 10^{-3}$?

<details>
<summary>Show Answer & Explanation</summary>

**(c) $K_C = 4.64 \times 10^{-3}$**. It lies in the intermediate range $10^{-3} \le K_C \le 10^3$, where appreciable concentrations of both reactants and products coexist at equilibrium.

</details>

**Question 3:** In the reaction $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, if you start with $a$ moles of $\text{N}_2$ and $b$ moles of $\text{H}_2$ and $x$ moles of $\text{N}_2$ react, what is the total number of moles in the container at equilibrium?

<details>
<summary>Show Answer & Explanation</summary>

At equilibrium, the moles are $(a - x)$ for $\text{N}_2$, $(b - 3x)$ for $\text{H}_2$, and $2x$ for $\text{NH}_3$. Adding them together gives:

$$n_{\text{total}} = (a - x) + (b - 3x) + 2x = a + b - 2x$$

</details>

