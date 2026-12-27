# Experimental Applications of First Order Kinetics

## Introduction

In a textbook, a first-order reaction is usually tracked using concentration $[A]_t$ at time $t$. In a real chemistry lab, however, you rarely have a magic probe that reads molarity directly while a reaction is running. Instead, chemists measure a **physical or chemical property** that changes proportionally as the reactant is consumed or the product is formed such as total gas pressure, gas volume, titration volume, or the rotation of polarized light.

Think of it like tracking how much battery life remains on your phone by watching the screen brightness or the percentage bar, or tracking how fast a crowd leaves a stadium by counting cars exiting the parking lot. You are not counting every molecule directly; you are measuring an observable signal that is locked to the reaction's progress.

Before diving into these applications, make sure you are comfortable with:
- The integrated first-order rate law:
  

$$
k = \frac{1}{t} \ln \left( \frac{a}{a - x} \right) = \frac{2.303}{t} \log_{10} \left( \frac{a}{a - x} \right)
$$

  where $a$ is the initial concentration ($C_0$) and $(a - x)$ is the concentration remaining at time $t$ ($C_t$).
- Basic stoichiometry and ideal gas behavior at constant temperature and volume ($P \propto n$).

---

## Case 1: First-Order Gaseous Reactions

When a reaction involves gases at **constant volume and constant temperature**, the partial pressure of each gas is directly proportional to its number of moles (and therefore its molar concentration). This allows us to monitor reaction progress simply by reading a pressure gauge even when a gas is produced from the decomposition of a solid or liquid.

Depending on the experiment, pressure data may be reported in one of three ways:
1. **Partial pressure of the reactant** at different times.
2. **Total pressure of the reaction system** at different times.
3. **Pressure at only a few selected time points** (such as $t = 0$, $t = t$, and $t = \infty$).

### Derivation for $A(g) \rightarrow nB(g)$

Suppose only reactant $A(g)$ is present initially at pressure $P_0$. As the reaction proceeds, let $x$ be the drop in partial pressure of $A$ at time $t$. By stoichiometry, for every $x$ units of $A$ consumed, $nx$ units of $B(g)$ are produced:

| Species | Initial Pressure ($t = 0$) | Pressure at Time $t$ | Final Pressure ($t = \infty$) |
| :--- | :--- | :--- | :--- |
| $A(g)$ | $P_0$ | $P_A = P_0 - x$ | $0$ |
| $B(g)$ | $0$ | $nx$ | $nP_0$ |
| **Total Pressure** | $P_0$ | $P_t = P_0 + (n - 1)x$ | $P_f = nP_0$ |

Let us solve for $P_A$ in terms of the measurable quantities $P_0$, $P_t$, and $n$.

First, express the total pressure $P_t$ at time $t$:

$$
P_t = (P_0 - x) + nx = P_0 + (n - 1)x
$$

Rearranging this gives the pressure drop $x$:

$$
x = \frac{P_t - P_0}{n - 1}
$$

Next, substitute $x$ into the partial pressure of $A$ at time $t$:

$$
P_A = P_0 - x = P_0 - \frac{P_t - P_0}{n - 1} = \frac{nP_0 - P_0 - P_t + P_0}{n - 1} = \frac{nP_0 - P_t}{n - 1}
$$

Since concentration is proportional to partial pressure at constant temperature and volume, we have $a \propto P_0$ and $(a - x) \propto P_A$. Substituting these into the first-order rate law gives:

$$
k = \frac{2.303}{t} \log \left[ \frac{P_0 (n - 1)}{nP_0 - P_t} \right]
$$

After infinite time ($t \rightarrow \infty$), all of $A$ is converted to $B$, so the final total pressure is:

$$
P_f = nP_0
$$

> **Key Exam Tip:** Do not blindly memorize this formula for every problem. Instead, write the stoichiometry table ($t = 0$ and $t = t$) and derive the expression for $P_A$ from $P_t$ for each specific reaction!

### Volume Measurement of Evolved Gas

If a reaction produces a gas from a solid or liquid for example, the thermal decomposition of ammonium nitrite:

$$
\text{NH}_4\text{NO}_2(s) \xrightarrow{\Delta} 2\text{H}_2\text{O}(l) + \text{N}_2(g)
$$

we can monitor the reaction by collecting the $\text{N}_2(g)$ produced and measuring its volume at constant temperature and pressure. Let $V_t$ be the volume of $\text{N}_2$ collected at time $t$, and $V_\infty$ be the total volume of $\text{N}_2$ collected at the end of the reaction ($t = \infty$).

Intuitively, the total gas that *can* be produced ($V_\infty$) represents the total initial reactant ($a$), while the gas *already* produced ($V_t$) represents the amount reacted ($x$). Therefore:
- $a \propto V_\infty$
- $x \propto V_t$
- $(a - x) \propto (V_\infty - V_t)$

Substituting into the first-order integrated rate law gives:

$$
k = \frac{2.303}{t} \log \left( \frac{V_\infty}{V_\infty - V_t} \right)
$$

---

## Case 2: Titration Method

When reactants or products are in solution and do not produce a gas, we can withdraw a fixed volume of the reaction mixture at regular time intervals and titrate it against a standard reagent. The volume of titrant consumed (the **titre value**) gives us the milliequivalents or millimoles of the species present, using the appropriate valence factors.

![Laboratory titration setup showing a burette clamped above a reaction flask on a stir plate](assets/titration-setup.webp)
*Figure: Standard titration setup used to measure titre volumes of KMnO4 or NaOH at fixed time intervals.*

### Decomposition of Hydrogen Peroxide ($\text{H}_2\text{O}_2$)

Hydrogen peroxide decomposes in aqueous solution according to:

$$
2\text{H}_2\text{O}_2(l) \xrightarrow{\Delta} 2\text{H}_2\text{O}(l) + \text{O}_2(g)
$$

If we withdraw a fixed volume of the $\text{H}_2\text{O}_2$ solution at time $t$ and titrate it with a standard $\text{KMnO}_4$ solution, the volume $V$ of $\text{KMnO}_4$ required is directly proportional to the **undecomposed $\text{H}_2\text{O}_2$** remaining in the sample.
- At $t = 0$, the titre volume $V_0$ corresponds to the initial concentration $a$.
- At time $t$, the titre volume $V_t$ corresponds to $(a - x)$.

Thus, the rate constant is:

$$
k = \frac{2.303}{t} \log \left( \frac{V_0}{V_t} \right)
$$

### Acid Hydrolysis of Methyl Acetate

Consider the acid-catalyzed hydrolysis of methyl acetate in the presence of excess water and an acid catalyst ($\text{HCl}$):

$$
\text{CH}_3\text{COOCH}_3 + \text{H}_2\text{O (excess)} \xrightarrow{\text{H}^+ (\text{HCl})} \text{CH}_3\text{COOH} + \text{CH}_3\text{OH}
$$

To track this reaction, a fixed volume of the reaction mixture is withdrawn at different time intervals and titrated against a standard $\text{NaOH}$ solution using **phenolphthalein** as an indicator.

Why does the titre value *increase* over time here? Because $\text{NaOH}$ neutralizes **both** the $\text{HCl}$ catalyst (whose amount stays constant) and the $\text{CH}_3\text{COOH}$ product (which increases as the reaction proceeds):
- $V_0$ = volume of $\text{NaOH}$ used at $t = 0$ (exclusively for $\text{HCl}$, since no acetic acid has formed yet).
- $V_t$ = volume of $\text{NaOH}$ used at time $t$ (for $\text{HCl}$ plus the $\text{CH}_3\text{COOH}$ formed up to time $t$).
- $V_\infty$ = volume of $\text{NaOH}$ used at $t = \infty$ (for $\text{HCl}$ plus all $\text{CH}_3\text{COOH}$ formed upon complete reaction).

Subtracting $V_0$ removes the constant contribution of the $\text{HCl}$ catalyst:
- $x \propto (V_t - V_0)$
- $a \propto (V_\infty - V_0)$
- $(a - x) \propto (V_\infty - V_t)$

Substituting these into the first-order rate law gives:

$$
k = \frac{2.303}{t} \log \left( \frac{V_\infty - V_0}{V_\infty - V_t} \right)
$$

---

## Case 3: Optical Rotation Measurement (Polarimetry)

If a reaction involves **at least one optically active species** (either as a reactant or as a product), we can follow its progress using a **polarimeter**, which measures the angle of rotation of plane-polarized light without disturbing the reaction mixture.

![Schematic diagram of a polarimeter showing light source, polarizer, sample tube with optically active solution, and analyzer](content/jee/chemistry/isomerism/assets/polarimeter-schematic.webp)
*Figure: Polarimeter schematic illustrating how an optically active reaction mixture rotates plane-polarized light by angle r.*

Let $r_0$, $r_t$, and $r_\infty$ be the angles of optical rotation at $t = 0$, $t = t$, and $t = \infty$, respectively. Because the change in optical rotation from start to finish is proportional to the total reactant initially present, and the remaining change from time $t$ to the end is proportional to the reactant remaining:
- $(r_\infty - r_0) \propto a$
- $(r_\infty - r_t) \propto (a - x)$

Substituting these into the integrated first-order rate equation gives:

$$
k = \frac{1}{t} \ln \left( \frac{r_\infty - r_0}{r_\infty - r_t} \right) = \frac{2.303}{t} \log \left( \frac{r_\infty - r_0}{r_\infty - r_t} \right)
$$

### Inversion of Cane Sugar

A classic example is the acid-catalyzed hydrolysis of sucrose (cane sugar):

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} + \text{H}_2\text{O (excess)} \xrightarrow{\text{H}^+} \text{C}_6\text{H}_{12}\text{O}_6\text{ (glucose)} + \text{C}_6\text{H}_{12}\text{O}_6\text{ (fructose)}
$$

A solution of sucrose is **dextrorotatory** (rotates plane-polarized light to the right), whereas the resulting equimolar mixture of glucose and fructose is **levorotatory** (rotates light to the left). Because the sign of optical rotation flips during the reaction, this process is called the **inversion of cane sugar**. If the polarimeter readings at $t = 0$, $t$, and $\infty$ are denoted $\theta_0$, $\theta_t$, and $\theta_\infty$, the rate constant is:

$$
k = \frac{1}{t} \ln \left( \frac{\theta_\infty - \theta_0}{\theta_\infty - \theta_t} \right)
$$

---

## Case 4: First-Order Growth Reactions

Unlike chemical decay where reactants disappear, processes like **bacterial multiplication** or **viral growth** increase over time at a rate proportional to the current population.

Suppose a population (or colony size) starts at $a$ at $t = 0$, and grows by an amount $x$ by time $t$, so the population at time $t$ is $(a + x)$:

| Time | Population (or Colony) |
| :--- | :--- |
| $0$ | $a$ |
| $t$ | $a + x$ |

The rate of growth is proportional to the present population:

$$
\frac{dx}{dt} = k(a + x) \implies \frac{dx}{a + x} = k\,dt
$$

Integrating both sides gives:

$$
\ln(a + x) = kt + C
$$

At $t = 0$, $x = 0$, so $C = \ln a$. Substituting $C$ back in:

$$
\ln(a + x) = kt + \ln a \implies kt = \ln \left( \frac{a + x}{a} \right)
$$

Solving for $k$:

$$
k = \frac{1}{t} \ln \left( \frac{a + x}{a} \right) = \frac{2.303}{t} \log_{10} \left( \frac{a + x}{a} \right)
$$

### Generation Time

The **generation time** is the time required for the population to double that is, when $x = a$ (so $a + x = 2a$). Substituting $x = a$ into the equation gives:

$$
t = \frac{2.303}{k} \log_{10}(2) = \frac{0.693}{k}
$$

Notice that generation time is mathematically identical to the half-life of a first-order decay reaction!

---

## First-Order Reversible Reactions

Many chemical reactions do not go to 100% completion; instead, the product converts back into the reactant until equilibrium is reached. Consider a reversible reaction where both the forward and backward steps are first order, with rate constants $k_f$ and $k_b$:

![Concentration versus time curves for a reversible reaction approaching equilibrium](assets/reversible-reaction-kinetics.webp)
*Figure: Concentration profiles of reactant and product approaching equilibrium in a reversible reaction.*

$$
A \underset{k_b}{\overset{k_f}{\rightleftharpoons}} B
$$

Let us track the concentrations from start to equilibrium, where $x_{\text{eq}}$ is the equilibrium concentration of product $B$:

| Time | $[A]$ | $[B]$ |
| :--- | :--- | :--- |
| $t = 0$ | $a$ | $0$ |
| $t = t$ | $a - x$ | $x$ |
| $t = t_{\text{eq}}$ | $a - x_{\text{eq}}$ | $x_{\text{eq}}$ |

At equilibrium, the net rates of change vanish:

$$
\frac{d[A]}{dt} = \frac{d[B]}{dt} = 0
$$

At any time $t$, the net rate of disappearance of $A$ and appearance of $B$ are:

$$
\frac{d[A]}{dt} = -k_f[A] + k_b[B], \qquad \frac{d[B]}{dt} = k_f[A] - k_b[B]
$$

Substituting $[A] = a - x$ and $[B] = x$ into $\frac{d[B]}{dt} = \frac{dx}{dt}$:

$$
\frac{dx}{dt} = k_f(a - x) - k_b x = k_f a - (k_f + k_b)x
$$

At equilibrium ($x = x_{\text{eq}}$), $\frac{dx}{dt} = 0$, which gives a key relation:

$$
0 = k_f a - (k_f + k_b)x_{\text{eq}} \implies k_f a = (k_f + k_b)x_{\text{eq}}
$$

Substituting $k_f a = (k_f + k_b)x_{\text{eq}}$ back into the differential equation:

$$
\frac{dx}{dt} = (k_f + k_b)x_{\text{eq}} - (k_f + k_b)x = (k_f + k_b)(x_{\text{eq}} - x)
$$

Separating variables and integrating from $x = 0$ at $t = 0$ to $x$ at time $t$:

$$
\int_0^x \frac{dx}{x_{\text{eq}} - x} = (k_f + k_b) \int_0^t dt
$$

$$
\left[ -\ln(x_{\text{eq}} - x) \right]_0^x = (k_f + k_b)t
$$

$$
\ln \left( \frac{x_{\text{eq}}}{x_{\text{eq}} - x} \right) = (k_f + k_b)t
$$

Therefore, the sum of the forward and backward rate constants is:

$$
k_f + k_b = \frac{1}{t} \ln \left( \frac{x_{\text{eq}}}{x_{\text{eq}} - x} \right)
$$

---

## Progressive Worked Examples

### Example 1: Verifying First-Order Kinetics via $\text{KMnO}_4$ Titration

**Idea / Strategy:** The volume $V$ of $\text{KMnO}_4$ required to titrate a fixed aliquot of $\text{H}_2\text{O}_2$ is proportional to the remaining $\text{H}_2\text{O}_2$. Thus $V_0$ represents $a$ and $V_t$ represents $(a - x)$. If the calculated $k$ values at every time point are nearly constant, the reaction is first order.

The following data were obtained for the decomposition of aqueous $\text{H}_2\text{O}_2$:

| Time (min) | $0$ | $10$ | $20$ | $30$ | $40$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Volume $V$ of $\text{KMnO}_4$ (mL) | $25.0$ | $20.0$ | $15.7$ | $12.5$ | $9.6$ |

Show that the decomposition is a first-order reaction and find the average rate constant in $\text{s}^{-1}$.

**Solution:**
Using $k = \frac{2.303}{t} \log \left( \frac{V_0}{V_t} \right)$ with $V_0 = 25.0\text{ mL}$:

1. At $t = 10\text{ min}$:
   

$$
k = \frac{2.303}{10} \log \left( \frac{25.0}{20.0} \right) = 0.022318\text{ min}^{-1} = \frac{0.022318}{60}\text{ s}^{-1} = 0.000372\text{ s}^{-1}
$$

2. At $t = 20\text{ min}$:
   

$$
k = \frac{2.303}{20} \log \left( \frac{25.0}{15.7} \right) = 0.023265\text{ min}^{-1} = 0.000387\text{ s}^{-1}
$$

3. At $t = 30\text{ min}$:
   

$$
k = \frac{2.303}{30} \log \left( \frac{25.0}{12.5} \right) = 0.02311\text{ min}^{-1} = 0.000385\text{ s}^{-1}
$$

4. At $t = 40\text{ min}$:
   

$$
k = \frac{2.303}{40} \log \left( \frac{25.0}{9.6} \right) = 0.023932\text{ min}^{-1} = 0.0003983\text{ s}^{-1}
$$

Because $k$ remains nearly constant across all time intervals, the decomposition of $\text{H}_2\text{O}_2$ is a **first-order reaction**, with an average rate constant of $0.0003879\text{ s}^{-1}$.

### Example 2: First-Order Gaseous Decomposition

**Idea / Strategy:** Set up the partial pressure table for $A(g) \rightarrow 2B(g)$ ($n = 2$), express $P_A$ in terms of $P_0$ and $P_t$, and substitute into the first-order rate equation.

For the first-order gaseous reaction $A(g) \rightarrow 2B(g)$ at constant volume and temperature, the initial pressure of pure $A$ is $P_0 = 100\text{ mmHg}$. After $10\text{ min}$, the total pressure is $P_t = 150\text{ mmHg}$. Find the rate constant $k$ and the final pressure $P_f$.

**Solution:**
Let $x$ be the pressure drop of $A$ at $t = 10\text{ min}$. Since $n = 2$:
- $P_A = P_0 - x$
- $P_B = 2x$
- $P_t = (P_0 - x) + 2x = P_0 + x$

Solving for $x$:

$$
x = P_t - P_0 = 150 - 100 = 50\text{ mmHg}
$$

So the partial pressure of $A$ remaining is:

$$
P_A = P_0 - x = 100 - 50 = 50\text{ mmHg}
$$

Now apply the first-order rate law:

$$
k = \frac{2.303}{10} \log \left( \frac{100}{50} \right) = \frac{2.303 \times 0.3010}{10} = 0.0693\text{ min}^{-1}
$$

At infinite time, all $A$ converts to $2B$, so the final pressure is:

$$
P_f = nP_0 = 2 \times 100 = 200\text{ mmHg}
$$

### Example 3: Acid Hydrolysis of Methyl Acetate

**Idea / Strategy:** Remember that $V_0$ titrates only the $\text{HCl}$ catalyst, while $V_t$ and $V_\infty$ titrate both $\text{HCl}$ and the acetic acid formed. Subtract $V_0$ from both $V_\infty$ and $V_t$ before taking the ratio.

During the acid hydrolysis of methyl acetate in the presence of $\text{HCl}$, a fixed volume of the reaction mixture required $20.0\text{ mL}$ of standard $\text{NaOH}$ at $t = 0$, $35.0\text{ mL}$ at $t = 15\text{ min}$, and $50.0\text{ mL}$ after complete hydrolysis ($t = \infty$). Calculate the pseudo-first-order rate constant $k$.

**Solution:**
Identify the titre values:
- $V_0 = 20.0\text{ mL}$
- $V_t = 35.0\text{ mL}$ at $t = 15\text{ min}$
- $V_\infty = 50.0\text{ mL}$

Compute the quantities proportional to $a$ and $(a - x)$:
- $V_\infty - V_0 = 50.0 - 20.0 = 30.0\text{ mL}$
- $V_\infty - V_t = 50.0 - 35.0 = 15.0\text{ mL}$

Substitute into the rate constant formula:

$$
k = \frac{2.303}{15} \log \left( \frac{30.0}{15.0} \right) = \frac{2.303 \times 0.3010}{15} = 0.0462\text{ min}^{-1}
$$

### Example 4: Bacterial Growth and Generation Time

**Idea / Strategy:** Use the first-order growth law $k = \frac{2.303}{t}\log_{10}\left(\frac{a + x}{a}\right)$ where $(a + x)$ is the population at time $t$, then find the doubling (generation) time using $t = \frac{0.693}{k}$.

A bacterial culture grows from an initial count of $10^4$ cells to $10^5$ cells in $20\text{ min}$ following first-order growth kinetics. Calculate the growth rate constant $k$ and the generation time.

**Solution:**
Here, initial population $a = 10^4$, and population at $t = 20\text{ min}$ is $a + x = 10^5$.

$$
k = \frac{2.303}{20} \log_{10} \left( \frac{10^5}{10^4} \right) = \frac{2.303}{20} \log_{10}(10) = \frac{2.303}{20} = 0.11515\text{ min}^{-1}
$$

The generation time (time for the population to double, $x = a$) is:

$$
t_{\text{gen}} = \frac{0.693}{k} = \frac{0.693}{0.11515} \approx 6.02\text{ min}
$$

---

## Quick Formula Summary

| Quantity / Case | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Gaseous reaction ($A(g) \rightarrow nB(g)$) | $k = \frac{2.303}{t}\log\left[\frac{P_0(n-1)}{nP_0 - P_t}\right]$, $P_f = nP_0$ | $P_0$: initial pressure; $P_t$: total pressure at $t$; $P_f$: final pressure; $k$ in $\text{time}^{-1}$ |
| Gas volume evolved | $k = \frac{2.303}{t}\log\left(\frac{V_\infty}{V_\infty - V_t}\right)$ | $V_t$: gas volume at $t$; $V_\infty$: total gas volume at $t = \infty$; $k$ in $\text{time}^{-1}$ |
| Titration of reactant ($\text{H}_2\text{O}_2$ with $\text{KMnO}_4$) | $k = \frac{2.303}{t}\log\left(\frac{V_0}{V_t}\right)$ | $V_0, V_t$: titre volumes of $\text{KMnO}_4$ at $t=0$ and $t$; $k$ in $\text{time}^{-1}$ |
| Ester hydrolysis (titration with $\text{NaOH}$) | $k = \frac{2.303}{t}\log\left(\frac{V_\infty - V_0}{V_\infty - V_t}\right)$ | $V_0$: titre for $\text{HCl}$ catalyst; $V_t, V_\infty$: titres at $t$ and $\infty$; $k$ in $\text{time}^{-1}$ |
| Polarimetry (optical rotation) | $k = \frac{1}{t}\ln\left(\frac{r_\infty - r_0}{r_\infty - r_t}\right)$ | $r_0, r_t, r_\infty$: optical rotation angles at $0, t, \infty$; $k$ in $\text{time}^{-1}$ |
| First-order growth & generation time | $k = \frac{2.303}{t}\log_{10}\left(\frac{a+x}{a}\right)$, $t_{\text{gen}} = \frac{0.693}{k}$ | $a$: initial population; $a+x$: population at $t$; $t_{\text{gen}}$ in time units |
| First-order reversible reaction ($A \rightleftharpoons B$) | $k_f + k_b = \frac{1}{t}\ln\left(\frac{x_{\text{eq}}}{x_{\text{eq}} - x}\right)$ | $x$: product conc. at $t$; $x_{\text{eq}}$: equilibrium product conc.; $k_f + k_b$ in $\text{time}^{-1}$ |

---

## Common Mistakes and JEE Traps

- **Wrong:** Using $\frac{P_0}{P_t}$ directly in $k = \frac{2.303}{t}\log\left(\frac{P_0}{P_t}\right)$ for a gaseous reaction $A(g) \rightarrow nB(g)$.
  **Right:** $P_t$ is the *total* pressure ($P_A + P_B$), not the partial pressure $P_A$ of the reactant. Always solve for $P_A = \frac{nP_0 - P_t}{n - 1}$ first (or derive it from the stoichiometry table).

- **Wrong:** Using $k = \frac{2.303}{t}\log\left(\frac{V_0}{V_t}\right)$ for the acid hydrolysis of methyl acetate titrated with $\text{NaOH}$.
  **Right:** In ester hydrolysis, $V_t$ *increases* with time because acetic acid is being produced alongside the constant $\text{HCl}$ catalyst. You must use $k = \frac{2.303}{t}\log\left(\frac{V_\infty - V_0}{V_\infty - V_t}\right)$.

- **Wrong:** Confusing $k_f$ with $(k_f + k_b)$ in a reversible first-order reaction $A \rightleftharpoons B$.
  **Right:** The integrated expression $\frac{1}{t}\ln\left(\frac{x_{\text{eq}}}{x_{\text{eq}} - x}\right)$ gives the **sum** $(k_f + k_b)$, not $k_f$ alone. To find $k_f$ and $k_b$ individually, combine $(k_f + k_b)$ with the equilibrium constant $K_{\text{eq}} = \frac{k_f}{k_b} = \frac{x_{\text{eq}}}{a - x_{\text{eq}}}$.

- **Wrong:** Dropping the sign of $r_0$, $r_t$, or $r_\infty$ in polarimetry (especially during sucrose inversion where $r_0 > 0$ and $r_\infty < 0$).
  **Right:** Keep the algebraic signs (+ for dextrorotatory, $-$ for levorotatory) intact when computing $(r_\infty - r_0)$ and $(r_\infty - r_t)$.

---

## Quick Check (Try It Yourself)

1. For the first-order gaseous reaction $A(g) \rightarrow 3B(g)$, the initial pressure of pure $A$ is $P_0 = 80\text{ mmHg}$. What will be the final total pressure $P_f$ after infinite time, and what is $P_A$ if $P_t = 120\text{ mmHg}$?

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 3$, so the final total pressure at $t = \infty$ is:

$$P_f = nP_0 = 3 \times 80 = 240\text{ mmHg}$$

At $P_t = 120\text{ mmHg}$, using $P_t = P_0 + (n - 1)x$:

$$120 = 80 + (3 - 1)x \implies 2x = 40 \implies x = 20\text{ mmHg}$$

Therefore, the partial pressure of $A$ remaining is $P_A = P_0 - x = 80 - 20 = 60\text{ mmHg}$.

</details>

2. In the acid hydrolysis of methyl acetate, why is $V_0$ (the volume of $\text{NaOH}$ used at $t = 0$) non-zero?

<details>
<summary>Show Answer & Explanation</summary>

At $t = 0$, no acetic acid ($\text{CH}_3\text{COOH}$) has formed yet, but the reaction mixture already contains the acid catalyst ($\text{HCl}$). Therefore, $V_0$ represents the volume of $\text{NaOH}$ required exclusively to neutralize the $\text{HCl}$ catalyst.

</details>

3. A reversible first-order reaction $A \underset{k_b}{\overset{k_f}{\rightleftharpoons}} B$ starts with pure $A$ and reaches an equilibrium product concentration $x_{\text{eq}} = 0.8\text{ M}$. At $t = 10\text{ min}$, the product concentration is $x = 0.4\text{ M}$. Calculate $k_f + k_b$.

<details>
<summary>Show Answer & Explanation</summary>

Using $k_f + k_b = \frac{1}{t} \ln \left( \frac{x_{\text{eq}}}{x_{\text{eq}} - x} \right)$:

$$k_f + k_b = \frac{1}{10} \ln \left( \frac{0.8}{0.8 - 0.4} \right) = \frac{1}{10} \ln(2) = \frac{0.693}{10} = 0.0693\text{ min}^{-1}$$

</details>

