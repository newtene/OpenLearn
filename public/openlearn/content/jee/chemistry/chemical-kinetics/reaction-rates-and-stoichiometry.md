## Introduction

Thermodynamics tells us *whether* a chemical reaction can happen, but it says nothing about *how fast* it will happen. Diamond turning into graphite is thermodynamically favorable, yet your jewelry is safe for lifetimes because the transformation is unimaginably slow. On the other hand, neutralizing an acid with a base happens the instant the two solutions touch. **Chemical kinetics** bridges that gap by measuring and explaining the speed of chemical change.

Think of a road trip from one city to another: knowing the start and end elevations tells you whether you are going downhill, but it does not tell you your speed in kilometers per hour. To know how quickly you are moving, you track how your position changes over time either averaged over a whole hour or read straight off the speedometer at a single instant. In chemistry, we do the exact same thing, except we track how **concentration** (or **pressure** for gases) changes with time.

Before diving in, make sure you are comfortable with **molarity** ($\text{M} = \text{mol L}^{-1}$), **stoichiometric coefficients** in balanced chemical equations, the **ideal gas law** ($PV = nRT$), and basic **slopes and derivatives** ($\frac{dy}{dx}$).

### What Chemical Kinetics Studies

**Chemical kinetics** is the branch of physical chemistry that deals with three core questions:

1. **The rate of reactions** (how fast reactants are consumed and products are formed).
2. **The mechanism** by which reactions proceed (the step-by-step molecular pathway).
3. **The factors affecting the rate of reaction** (such as concentration, temperature, catalysts, and pressure).

## Classification of Reactions by Rate

Not all reactions run on the same clock. Based on how fast they proceed at ordinary conditions, chemical reactions are broadly divided into three categories.

| Category | Time Scale / Measurability | Nature & Key Feature | Examples |
| :--- | :--- | :--- | :--- |
| **Very fast (Instantaneous) reactions** | Complete in about $10^{-14}\text{ s}$ to $10^{-16}\text{ s}$; rate is almost impossible to measure | Generally involve ionic species (ionic reactions) | $\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$ |
| **Very slow reactions** | Take days or months to show any measurable change at room temperature | Rate is too slow to measure conveniently | Rusting of iron; $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ at ordinary temperature without a catalyst |
| **Moderate (or slow) reactions** | Proceed at measurable rates at normal temperature | Mostly molecular in nature; ideal for kinetic study | $2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2$; $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$ |

## Rate of Disappearance and Rate of Appearance

To measure how fast a reaction is running, we pick any one reactant or product and watch its concentration change over a time interval $\Delta t$. Since reactants are used up, their concentration drops ($\Delta C < 0$), whereas products build up ($\Delta C > 0$). Because we always want reaction speeds to be positive numbers, we place a minus sign in front of reactant changes and a plus sign in front of product changes.

The **rate of disappearance of a reactant** (ROD) or **rate of appearance of a product** (ROA) is defined as the change in concentration (or pressure for gaseous substances) of that species per unit time:

$$
\text{Rate of reactant or product} = \frac{\text{Change in concentration of reactant or product}}{\text{Time taken in change}} = \pm \frac{\Delta C}{\Delta t}
$$

Here:

- $\Delta C$ is the change in concentration during a small time interval $\Delta t$.
- The $+$ sign is used when referring to product concentration (appearance of product).
- The $-$ sign is used when referring to reactant concentration (disappearance of reactant).
- The standard unit is $\text{M time}^{-1}$ (for example, $\text{M s}^{-1}$ or $\text{mol L}^{-1}\text{ s}^{-1}$).

## Rate of Reaction (ROR) and Stoichiometry

If two runners run a relay where Runner B takes $3$ steps for every $2$ steps of Runner A, quoting their individual step counts gives two different numbers for the same race. Chemical equations behave the same way: in $2\text{A} \to 3\text{B}$, three moles of $\text{B}$ appear for every two moles of $\text{A}$ that disappear, so $\text{ROA(B)}$ is larger than $\text{ROD(A)}$ even though both describe the exact same reaction!

To define a single, unambiguous **rate of reaction (ROR)** that is the same no matter which species you measure, we divide each species' rate by its **stoichiometric coefficient**:

$$
\text{Rate of reaction (ROR)} = \frac{\text{Change in concentration of reactant or product}}{\text{Stoichiometric coefficient} \times \text{Time taken}}
$$

Like ROD and ROA, ROR is always a positive quantity and has units of $\text{M time}^{-1}$.

### Step-by-Step Derivation for $2\text{A} \to 3\text{B}$

Suppose we start with an initial concentration $a$ of $\text{A}$ and $0$ of $\text{B}$ at $t = 0$. After time $t$, suppose $2x$ moles per liter of $\text{A}$ have reacted, forming $3x$ moles per liter of $\text{B}$:

| Time | $[\text{A}]$ | $[\text{B}]$ |
| :--- | :--- | :--- |
| $t = 0$ | $a$ | $0$ |
| $t = t$ | $a - 2x$ | $3x$ |

Now compute each individual rate:

$$
\text{Rate of disappearance of A} = -\frac{\Delta [\text{A}]}{\Delta t} = -\frac{(a - 2x) - a}{t - 0} = \frac{2x}{t}
$$

$$
\text{Rate of appearance of B} = +\frac{\Delta [\text{B}]}{\Delta t} = \frac{3x - 0}{t - 0} = \frac{3x}{t}
$$

Dividing each by its stoichiometric coefficient gives the exact same value $\frac{x}{t}$:

$$
\text{Rate of reaction w.r.t. A} = \frac{1}{2}\left(-\frac{\Delta [\text{A}]}{\Delta t}\right) = \frac{x}{t}
$$

$$
\text{Rate of reaction w.r.t. B} = \frac{1}{3}\left(\frac{\Delta [\text{B}]}{\Delta t}\right) = \frac{x}{t}
$$

### General Relation Between Species

For any general balanced reaction $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$, the rate of reaction connects all four species:

$$
\text{Rate of reaction} = -\frac{1}{a}\frac{\Delta [\text{A}]}{\Delta t} = -\frac{1}{b}\frac{\Delta [\text{B}]}{\Delta t} = \frac{1}{c}\frac{\Delta [\text{C}]}{\Delta t} = \frac{1}{d}\frac{\Delta [\text{D}]}{\Delta t}
$$

For example, for the synthesis of ammonia, $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$:

$$
\text{Rate of reaction} = -\frac{d[\text{N}_2]}{dt} = -\frac{1}{3}\frac{d[\text{H}_2]}{dt} = \frac{1}{2}\frac{d[\text{NH}_3]}{dt}
$$

## Average, Instantaneous, and Initial Rates

Just as a car's average speed over a $2$-hour trip differs from the speedometer reading at a specific second, reaction rates change as reactants are consumed. We therefore distinguish between three types of rates.

### Average Rate of Reaction ($r_{\text{avg}}$)

The **average rate of reaction** is the rate measured over a finite, measurable time interval $\Delta t = t_2 - t_1$. For a reaction $\text{A} \to \text{B}$ where reactant concentration changes from $[\text{A}]_1$ at $t_1$ to $[\text{A}]_2$ at $t_2$:

$$
r_{\text{avg}} = -\frac{[\text{A}]_2 - [\text{A}]_1}{t_2 - t_1} = -\frac{\Delta [\text{A}]}{\Delta t} = \frac{\Delta [\text{B}]}{\Delta t}
$$

On a concentration-versus-time plot, $[\text{A}]$ curves downward while $[\text{B}]$ curves upward. The average rate over $[t_1, t_2]$ equals the negative slope of the secant line connecting $(t_1, [\text{A}]_1)$ and $(t_2, [\text{A}]_2)$.

### Instantaneous Rate of Reaction ($r_{\text{inst}}$)

The **instantaneous rate of reaction** is the rate at one specific instant $t$ during the reaction. We obtain it mathematically by shrinking the time interval $\Delta t$ toward zero:

$$
r_{\text{inst}} = \lim_{\Delta t \to 0} (\text{Average rate}) = \lim_{\Delta t \to 0} \left(-\frac{\Delta [\text{A}]}{\Delta t}\right) = \lim_{\Delta t \to 0} \left(+\frac{\Delta [\text{B}]}{\Delta t}\right)
$$

$$
r_{\text{inst}} = -\frac{d[\text{A}]}{dt} = +\frac{d[\text{B}]}{dt}
$$

Graphically, on a plot of reactant concentration $[R]$ versus time $t$, the **slope of the tangent** at time $t$ is negative, so the instantaneous rate is:

$$
r_{\text{inst}} = -\frac{d[R]}{dt} = -\text{slope of tangent at } t
$$

### Initial Rate

The **initial rate** is simply the instantaneous rate at the very start of the reaction ($t = 0$), found from the slope of the tangent drawn at $t = 0$.

## Important Facts and Gaseous Reaction Rates

Keep these three essential rules in mind whenever you solve rate problems:

1. **All rates in kinetics are positive.** Whether you calculate ROR, ROD, or ROA, the numerical value is always $> 0$. The minus sign in $-\frac{d[\text{A}]}{dt}$ is there precisely to cancel the negative sign of $d[\text{A}]$ when $[\text{A}]$ decreases.
2. **ROR depends on stoichiometric coefficients, whereas ROD and ROA do not.** If you double all coefficients in a balanced equation, the ROR expression changes by a factor of $\frac{1}{2}$, while $-\frac{d[\text{A}]}{dt}$ (ROD) and $+\frac{d[\text{B}]}{dt}$ (ROA) remain physical measurements of concentration change per unit time.
3. **Gaseous reactions can be expressed in pressure units or molarity units.** At constant temperature, the rate of a gas-phase reaction is often measured in $\text{atm s}^{-1}$ (or $\text{pressure time}^{-1}$):

$$
r = \pm \frac{\Delta P}{\Delta t}
$$

To convert between pressure rate and concentration rate ($\text{M time}^{-1}$), start from the ideal gas law:

$$
PV = nRT \implies P = \left(\frac{n}{V}\right)RT = CRT \implies C = \frac{P}{RT}
$$

Differentiating or taking changes at constant $T$ gives:

$$
r_{\text{conc}} = \frac{1}{RT}\left(\pm \frac{\Delta P}{\Delta t}\right)
$$

## Worked Examples

### Example 1: Relating ROA, ROD, and ROR from Moles and Volume

For the reaction $2\text{A} \to 3\text{B} + 4\text{C}$, the number of moles of $\text{B}$ increases by $6 \times 10^{-3}\text{ mol}$ in $10\text{ s}$ in a $10\text{ L}$ container. Find the rate of appearance of $\text{B}$ and $\text{C}$, the rate of disappearance of $\text{A}$, and the rate of reaction.

**Idea / Strategy:** First convert the mole change of $\text{B}$ into a concentration change ($\Delta[\text{B}] = \frac{\Delta n}{V}$), divide by $\Delta t$ to get $\text{ROA(B)}$, and then use the stoichiometric ROR equality to find all other rates.

**Step 1: Find $\text{ROA(B)}$.**

$$
\Delta[\text{B}] = \frac{6 \times 10^{-3}\text{ mol}}{10\text{ L}} = 6 \times 10^{-4}\text{ M}
$$

$$
\text{ROA(B)} = \frac{d[\text{B}]}{dt} = \frac{6 \times 10^{-4}\text{ M}}{10\text{ s}} = 6 \times 10^{-5}\text{ M s}^{-1}
$$

**Step 2: Write the stoichiometric rate relation.**

$$
\text{ROR} = -\frac{1}{2}\frac{d[\text{A}]}{dt} = \frac{1}{3}\frac{d[\text{B}]}{dt} = \frac{1}{4}\frac{d[\text{C}]}{dt}
$$

**Step 3: Calculate $\text{ROR}$, $\text{ROA(C)}$, and $\text{ROD(A)}$.**

$$
\text{ROR} = \frac{1}{3} \times \text{ROA(B)} = \frac{1}{3}(6 \times 10^{-5}) = 2 \times 10^{-5}\text{ M s}^{-1}
$$

$$
\text{ROA(C)} = 4 \times \text{ROR} = 4(2 \times 10^{-5}) = 8 \times 10^{-5}\text{ M s}^{-1}
$$

$$
\text{ROD(A)} = 2 \times \text{ROR} = 2(2 \times 10^{-5}) = 4 \times 10^{-5}\text{ M s}^{-1}
$$

### Example 2: Finding Stoichiometric Coefficients from Rate Ratios

For the reaction $a\text{A} + b\text{B} \to c\text{C}$, it is given that $-\frac{d[\text{A}]}{dt} = 2\left(-\frac{d[\text{B}]}{dt}\right) = 1.5\left(\frac{d[\text{C}]}{dt}\right)$. Calculate the ratio $a : b : c$.

**Idea / Strategy:** Express each individual rate in terms of a single parameter $k$, then match the result to the standard ROR equation $\frac{\text{ROD(A)}}{a} = \frac{\text{ROD(B)}}{b} = \frac{\text{ROA(C)}}{c}$.

**Step 1: Set the given equalities equal to $k$.**

$$
-\frac{d[\text{A}]}{dt} = k, \qquad -\frac{d[\text{B}]}{dt} = \frac{k}{2}, \qquad \frac{d[\text{C}]}{dt} = \frac{k}{1.5} = \frac{2k}{3}
$$

**Step 2: Substitute into the ROR expression.**

$$
\frac{1}{a}\left(-\frac{d[\text{A}]}{dt}\right) = \frac{1}{b}\left(-\frac{d[\text{B}]}{dt}\right) = \frac{1}{c}\left(\frac{d[\text{C}]}{dt}\right)
$$

$$
\frac{k}{a} = \frac{k}{2b} = \frac{2k}{3c}
$$

**Step 3: Solve for the simplest whole-number ratio $a : b : c$.**

From $\frac{1}{a} = \frac{1}{2b} = \frac{2}{3c}$, we get $a : b : c = 1 : \frac{1}{2} : \frac{2}{3}$. Multiplying through by $6$ clears the fractions:

$$
a : b : c = 6 : 3 : 4
$$

### Example 3: Converting Mass Rates Using Stoichiometry

In the reaction $2\text{NO}_2 \to 2\text{NO} + \text{O}_2$, the rate of formation of $\text{NO}$ is $6\text{ g min}^{-1}$. Calculate the rate of disappearance of $\text{NO}_2$ in $\text{g min}^{-1}$.

**Idea / Strategy:** Stoichiometric coefficients relate *molar* rates, not mass rates! Always convert grams per minute to moles per minute first, apply the stoichiometric ratio, and then convert back to grams per minute.

**Step 1: Convert the rate of formation of $\text{NO}$ to $\text{mol min}^{-1}$.**

Molar mass of $\text{NO} = 14 + 16 = 30\text{ g mol}^{-1}$.

$$
\text{Rate of formation of NO} = \frac{6\text{ g min}^{-1}}{30\text{ g mol}^{-1}} = \frac{1}{5}\text{ mol min}^{-1} = 0.2\text{ mol min}^{-1}
$$

**Step 2: Relate molar rates using stoichiometry.**

From $2\text{NO}_2 \to 2\text{NO} + \text{O}_2$:

$$
-\frac{1}{2}\frac{dn_{\text{NO}_2}}{dt} = \frac{1}{2}\frac{dn_{\text{NO}}}{dt} \implies -\frac{dn_{\text{NO}_2}}{dt} = \frac{dn_{\text{NO}}}{dt} = 0.2\text{ mol min}^{-1}
$$

**Step 3: Convert the molar rate of $\text{NO}_2$ back to $\text{g min}^{-1}$.**

Molar mass of $\text{NO}_2 = 14 + 2(16) = 46\text{ g mol}^{-1}$.

$$
\text{Rate of disappearance of NO}_2 = 0.2\text{ mol min}^{-1} \times 46\text{ g mol}^{-1} = 9.2\text{ g min}^{-1}
$$

### Example 4: Finding ROA and ROR from ROD

For the reaction $2\text{A} + 3\text{B} \to 4\text{C}$, if the rate of disappearance of $\text{B}$ is $9 \times 10^{-3}\text{ M min}^{-1}$, calculate the rate of appearance of $\text{C}$ and the rate of the chemical reaction.

**Idea / Strategy:** Use the stoichiometric relation $-\frac{1}{3}\frac{d[\text{B}]}{dt} = \frac{1}{4}\frac{d[\text{C}]}{dt} = \text{ROR}$ directly.

**Step 1: Calculate the rate of chemical reaction (ROR).**

$$
\text{ROR} = -\frac{1}{3}\frac{d[\text{B}]}{dt} = \frac{1}{3}(9 \times 10^{-3}\text{ M min}^{-1}) = 3 \times 10^{-3}\text{ M min}^{-1}
$$

**Step 2: Calculate the rate of appearance of $\text{C}$.**

$$
\frac{1}{4}\frac{d[\text{C}]}{dt} = \text{ROR} \implies \frac{d[\text{C}]}{dt} = 4 \times (3 \times 10^{-3}\text{ M min}^{-1}) = 12 \times 10^{-3}\text{ M min}^{-1}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **ROD / ROA** | $\pm \frac{\Delta C}{\Delta t}$ | Change in concentration per unit time ($-$ for reactant, $+$ for product); $\text{M time}^{-1}$ |
| **Rate of Reaction (ROR)** | $-\frac{1}{a}\frac{\Delta[\text{A}]}{\Delta t} = \frac{1}{c}\frac{\Delta[\text{C}]}{\Delta t}$ | Stoichiometrically normalized rate for $a\text{A} + b\text{B} \to c\text{C} + d\text{D}$; $\text{M time}^{-1}$ |
| **Average Rate** | $r_{\text{avg}} = -\frac{[\text{A}]_2 - [\text{A}]_1}{t_2 - t_1}$ | Rate over a finite time interval $\Delta t$; $\text{M time}^{-1}$ |
| **Instantaneous Rate** | $r_{\text{inst}} = -\frac{d[\text{A}]}{dt} = \frac{d[\text{B}]}{dt} = -\text{slope}$ | Rate at a specific instant $t$ (tangent slope); $\text{M time}^{-1}$ |
| **Initial Rate** | $r_0 = \left(-\frac{d[\text{A}]}{dt}\right)_{t=0}$ | Instantaneous rate at $t = 0$; $\text{M time}^{-1}$ |
| **Gaseous Rate** | $r = \pm \frac{\Delta P}{\Delta t}$, $r_{\text{conc}} = \frac{1}{RT}\left(\pm \frac{\Delta P}{\Delta t}\right)$ | Pressure rate ($\text{atm s}^{-1}$) and its conversion to molarity rate ($\text{M s}^{-1}$) |

## Common Mistakes and JEE Traps

1. **Equating mass rates directly using stoichiometry.**
   - **Wrong:** Saying that in $2\text{NO}_2 \to 2\text{NO} + \text{O}_2$, if $\text{NO}$ forms at $6\text{ g min}^{-1}$, $\text{NO}_2$ disappears at $6\text{ g min}^{-1}$.
   - **Right:** Stoichiometric ratios apply to **molar** rates (or molarity rates in fixed volume), never directly to grams per minute. Always divide by molar mass first.
2. **Confusing ROR with ROD or ROA.**
   - **Wrong:** Reporting $-\frac{d[\text{A}]}{dt}$ as the rate of reaction when $\text{A}$ has a stoichiometric coefficient $a \neq 1$.
   - **Right:** $\text{ROD(A)} = -\frac{d[\text{A}]}{dt}$, whereas $\text{ROR} = -\frac{1}{a}\frac{d[\text{A}]}{dt}$. Always check whether the question asks for the rate of disappearance/appearance or the rate of reaction.
3. **Leaving a negative sign on a reactant's rate.**
   - **Wrong:** Writing $\text{ROD(A)} = -4 \times 10^{-5}\text{ M s}^{-1}$ because $[\text{A}]$ is decreasing.
   - **Right:** Every rate in chemical kinetics (ROD, ROA, and ROR) is **always positive**. The minus sign in $-\frac{\Delta[\text{A}]}{\Delta t}$ ensures a positive answer.
4. **Forgetting to divide by container volume.**
   - **Wrong:** Using $\Delta n / \Delta t$ in $\text{mol s}^{-1}$ as if it were $\text{M s}^{-1}$ when the volume $V \neq 1\text{ L}$.
   - **Right:** Concentration is $C = \frac{n}{V}$, so always divide moles by the container volume in liters before computing rates in $\text{M time}^{-1}$.

## Quick Check (Try It Yourself)

**Question 1:** Which of the following reactions proceeds at a measurable rate under normal conditions and is best suited for a typical kinetics experiment?
A. $\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$
B. Rusting of iron at room temperature
C. $2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$
D. $\text{H}_2 + \text{O}_2 \to \text{H}_2\text{O}$ at room temperature without a catalyst

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** C

$2\text{N}_2\text{O}_5 \to 4\text{NO}_2 + \text{O}_2$ is a **moderate molecular reaction** whose rate is easily measurable at normal temperature. Option A is an instantaneous ionic reaction ($10^{-14}$ to $10^{-16}\text{ s}$), while Options B and D are very slow reactions taking days or months at room temperature.

</details>

**Question 2:** For the reaction $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$, if the rate of disappearance of $\text{H}_2$ is $6 \times 10^{-4}\text{ M s}^{-1}$, what is the rate of appearance of $\text{NH}_3$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $4 \times 10^{-4}\text{ M s}^{-1}$

Using the stoichiometric rate relation:

$$\text{ROR} = -\frac{1}{3}\frac{d[\text{H}_2]}{dt} = \frac{1}{2}\frac{d[\text{NH}_3]}{dt}$$

$$\text{ROR} = \frac{1}{3}(6 \times 10^{-4}) = 2 \times 10^{-4}\text{ M s}^{-1}$$

$$\text{ROA}(\text{NH}_3) = \frac{d[\text{NH}_3]}{dt} = 2 \times \text{ROR} = 4 \times 10^{-4}\text{ M s}^{-1}$$

</details>

**Question 3:** A gaseous reaction $\text{A}(g) \to \text{B}(g)$ is studied at constant temperature $T$. If the partial pressure of $\text{A}$ drops at a rate of $0.821\text{ atm s}^{-1}$, how do you express this rate in $\text{M s}^{-1}$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $r_{\text{conc}} = \frac{0.821}{RT}\text{ M s}^{-1}$

Since $PV = nRT \implies C = \frac{P}{RT}$ at constant temperature, the concentration rate is related to the pressure rate by:

$$r_{\text{conc}} = \frac{1}{RT}\left(-\frac{\Delta P}{\Delta t}\right) = \frac{0.821}{RT}\text{ M s}^{-1}$$

</details>

