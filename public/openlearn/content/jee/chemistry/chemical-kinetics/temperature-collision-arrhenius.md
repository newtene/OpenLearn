## Introduction

Why do we refrigerate milk to slow down spoilage, yet heat a pan to cook food faster? In both cases, temperature controls how fast chemical reactions happen. Whether a reaction releases heat (exothermic) or absorbs heat (endothermic), raising the temperature almost always speeds it up because molecules move faster, collide more often, and cross the reaction's energy barrier more easily.

Think of a chemical reaction like commuters trying to drive over a mountain pass between two valleys. Most cars on the road do not have enough speed to climb to the summit. If you increase the average speed of traffic (analogous to raising temperature), a much larger fraction of cars can clear the mountain pass and reach the other valley.

**Prerequisites:** Before starting this lesson, you should be comfortable with the definition of **rate of reaction**, **rate constant ($k$)**, **rate laws**, and basic **logarithms** ($\ln$ and $\log_{10}$).

---

## Temperature Coefficient

Before scientists developed a molecular-level theory of reaction rates, chemists measured the effect of temperature using a simple empirical ratio called the **temperature coefficient (T.C.)**.

It is defined as the ratio of the rate of reaction (or rate constant) at two temperatures differing by $10^\circ\text{C}$ typically taken as $25^\circ\text{C}$ and $35^\circ\text{C}$:

$$
\text{T.C.} = \frac{R_{T+10}}{R_T} = \frac{k_{T+10}}{k_T}
$$

For most chemical reactions, the temperature coefficient lies between **2 and 3**, meaning that a $10^\circ\text{C}$ rise in temperature roughly doubles or triples the reaction rate. Because reaction rate increases with temperature, we generally have $\text{T.C.} > 1$.

If we assume the temperature coefficient remains constant over a temperature interval $\Delta t = T_2 - T_1$ (in $^\circ\text{C}$ or $\text{K}$), the ratio of rate constants is given by:

$$
\frac{k_2}{k_1} = (\text{T.C.})^{\frac{\Delta t}{10}}
$$

However, the temperature coefficient method is only an empirical rule of thumb and cannot explain *why* temperature affects reaction rates so dramatically. To understand the underlying mechanism, chemists developed the **collision theory of reaction rates**.

---

## Collision Theory of Reaction Rate

Developed by **Max Trautz** and **William Lewis**, collision theory builds directly on the **kinetic theory of gases** to explain both the energetics and the mechanism of chemical reactions.

According to this theory:

1. **Collisions drive reactions:** A chemical reaction occurs only when reactant molecules collide with one another. The number of collisions taking place per second per unit volume of the reaction mixture is called the **collision frequency ($Z$)**.
2. **Not all collisions succeed:** Most collisions simply cause molecules to bounce apart without reacting (**ineffective collisions**). Only collisions that actually produce product molecules are called **effective collisions**.

```mermaid
flowchart TD
    A[Molecular Collision] --> B{Clears Energy Barrier?}
    B -- No --> C[Ineffective Collision: No Reaction]
    B -- Yes --> D{Clears Orientation Barrier?}
    D -- No --> C
    D -- Yes --> E[Effective Collision: Products Formed]
```

For a collision to be effective, the colliding molecules must simultaneously overcome **two barriers**: the **energy barrier** and the **orientation barrier**.

---

## The Energy Barrier and Activation Energy

To break existing chemical bonds and form new ones, colliding molecules cannot simply tap each other gently they must collide with sufficient total energy.

### Threshold Energy, Active Molecules, and Passive Molecules

The **threshold energy** is the minimum amount of absolute energy that colliding molecules must possess for a chemical reaction to occur. Based on this threshold, reactant molecules at a given temperature fall into two groups:

- **Active molecules:** Reactant molecules with energy equal to or greater than the threshold energy.
- **Passive molecules:** Reactant molecules with energy less than the threshold energy.

At any given temperature, a dynamic equilibrium exists between passive and active molecules:

$$
\text{Passive molecules} \rightleftharpoons \text{Active molecules}, \quad \Delta H = +\text{ve}
$$

Because converting passive molecules into active molecules is **endothermic** ($\Delta H = +\text{ve}$), raising the temperature shifts this equilibrium to the right increasing the number of active molecules and thus increasing the rate of reaction.

### Activation Energy ($E_a$)

Most reactant molecules are passive and sit at an average energy below the threshold. **Activation energy ($E_a$)** is the minimum amount of extra (excess) energy that reactant molecules must acquire so that their mutual collision breaks bonds and leads to products:

$$
E_a = \text{Threshold energy} - \text{Actual average energy of reactants}
$$

Activation energy is commonly expressed in $\text{kcal mol}^{-1}$ or $\text{kJ mol}^{-1}$. A higher energy barrier means a larger $E_a$ and a slower reaction at a given temperature.

### Exothermic and Endothermic Energy Profiles

Along the reaction path from reactants to products, molecules must climb over the top of the energy barrier (forming an unstable **activated complex** at the peak).

![Potential energy diagram of an exothermic reaction showing activation energy and lower-energy products](assets/exothermic-reaction.webp)
*Figure: Energy profile for an exothermic reaction: reactants must overcome the activation energy barrier to form lower-energy products.*

- **Exothermic reaction:** The products have lower energy than the reactants. If $E_{a1}$ is the activation energy of the forward reaction and $E_{a2}$ is the activation energy of the backward reaction, then the enthalpy change is:

$$
\Delta H = E_{a1} - E_{a2}
$$

Since $E_{a1} < E_{a2}$ for an exothermic process, $\Delta H$ is negative.

### Endothermic Reactions and Minimum Activation Energy

- **Endothermic reaction:** The products have higher energy than the reactants ($\Delta H > 0$), so the forward activation energy $E_a$ must be at least as large as $\Delta H$.

![Potential energy diagram of an endothermic reaction showing activation energy and higher-energy products](assets/endothermic-reaction.webp)
*Figure: Energy profile for an endothermic reaction: products sit at higher energy than reactants, so the minimum possible activation energy equals the enthalpy change.*

Comparing both profiles reveals an important boundary condition:

| Reaction Type | Enthalpy Change ($\Delta H$) | Minimum Possible $E_a$ |
| --- | --- | --- |
| Exothermic | $\Delta H < 0$ ($\Delta H = E_{a1} - E_{a2}$) | $0$ |
| Endothermic | $\Delta H > 0$ | $\Delta H$ |

---

## The Orientation Barrier

Possessing enough energy is necessary, but not sufficient. Reacting molecules must also collide in the **proper spatial direction (orientation)** for bonds to break and form.

Consider the reaction:

$$
A_2 + B_2 \longrightarrow 2AB
$$

- **Head-on collision (proper orientation):** When $A_2$ and $B_2$ approach each other aligned side-by-side (head-on), they form a symmetric transition state where $A-B$ bonds can form as $A-A$ and $B-B$ bonds break, yielding $2AB$ products.
- **Oblique collision (improper orientation):** When $A_2$ and $B_2$ collide at an oblique angle, the atoms are misaligned in the transition state, so **no products are formed** even if the molecules have enough energy.

Putting the collision frequency and both barriers together gives the essence of collision theory:

$$
\text{Rate} = Z \times (\text{fraction of collisions with } \text{KE} \ge E_a) \times (\text{fraction of collisions in proper orientation})
$$

---

## Maxwell-Boltzmann Distribution Curve

At any temperature, gas molecules do not all move at the same speed; their kinetic energies follow a **Maxwell-Boltzmann distribution**. Plotting the fraction of molecules against kinetic energy $E$ shows a characteristic bell-like curve skewed to the right.

When the temperature increases from $T_1$ to $T_2$ ($T_2 > T_1$), the peak of the curve flattens and shifts to higher energy. Crucially, the shaded area beyond the activation energy $E_a$ expands significantly meaning a much larger fraction of molecules now have kinetic energy $\ge E_a$.

From the Maxwellian distribution, the fraction of molecules having kinetic energy greater than or equal to $E_a$ is:

$$
\text{Fraction of effective-energy molecules} = e^{-\frac{E_a}{RT}}
$$

Since the reaction rate is proportional to this fraction, and the temperature dependence of rate comes from the rate constant $k$, we get:

$$
k \propto e^{-\frac{E_a}{RT}}
$$

---

## The Arrhenius Equation

Replacing the proportionality with the constant $A$ gives the **Arrhenius equation**:

$$
k = A e^{-\frac{E_a}{RT}}
$$

Here:

- **$k$** is the rate constant of the reaction.
- **$A$** is the **pre-exponential factor** (or **frequency factor**), which accounts for collision frequency and collisions taking place with proper orientation. Both $A$ and $E_a$ are assumed to be independent of temperature.
- **$E_a$** is the activation energy.
- **$R$** is the universal gas constant ($8.314\text{ J mol}^{-1}\text{K}^{-1}$ or $1.987\text{ cal mol}^{-1}\text{K}^{-1} \approx 2\text{ cal mol}^{-1}\text{K}^{-1}$).
- **$T$** is the absolute temperature in Kelvin ($\text{K}$).

### Behavior at Infinite Temperature

What happens if $T \to \infty$? Then $\frac{E_a}{RT} \to 0$, so $e^{-E_a/RT} \to e^0 = 1$, and:

$$
\lim_{T \to \infty} k = A
$$

Thus, $A$ represents the theoretical maximum rate constant when every properly oriented collision has enough energy to react.

### Linear Arrhenius Plots

Taking the natural logarithm of both sides of the Arrhenius equation gives a linear equation ($y = c + mx$):

![Linear Arrhenius plot of ln k against 1/T showing negative slope and intercept](assets/arrhenius-plot.webp)
*Figure: Linear Arrhenius plot of ln k versus 1/T, where the slope equals -Ea/R and the y-intercept gives ln A.*

$$
\ln k = \ln A - \frac{E_a}{R} \left(\frac{1}{T}\right)
$$

A plot of $\ln k$ versus $\frac{1}{T}$ is a straight line with:

$$
\text{Slope} = -\frac{E_a}{R}, \quad \text{y-intercept} = \ln A
$$

Converting to base-10 logarithm ($\ln x = 2.303 \log_{10} x$) gives:

$$
\log k = \log A - \frac{E_a}{2.303 R} \left(\frac{1}{T}\right)
$$

A plot of $\log k$ versus $\frac{1}{T}$ is also a straight line with:

$$
\text{Slope} = -\frac{E_a}{2.303 R}, \quad \text{y-intercept} = \log A
$$

### Two-Temperature Form

To compare rate constants $k_1$ at $T_1$ and $k_2$ at $T_2$ without knowing $A$, write the equation at both temperatures:

$$
\ln k_1 = \ln A - \frac{E_a}{RT_1} \quad \text{and} \quad \ln k_2 = \ln A - \frac{E_a}{RT_2}
$$

Subtracting the first equation from the second eliminates $\ln A$:

$$
\ln \frac{k_2}{k_1} = \frac{E_a}{R} \left( \frac{1}{T_1} - \frac{1}{T_2} \right)
$$

In base-10 logarithm form:

$$
\log \frac{k_2}{k_1} = \frac{E_a}{2.303 R} \left( \frac{T_2 - T_1}{T_1 T_2} \right)
$$

---

## Reversible Reactions with Temperature

For a reversible reaction, both the forward rate constant $k_f$ and the backward rate constant $k_b$ obey the Arrhenius equation:

$$
k_f = A_f e^{-\frac{E_{af}}{RT}}, \quad k_b = A_b e^{-\frac{E_{ab}}{RT}}
$$

Since the equilibrium constant is $K_{\text{eq}} = \frac{k_f}{k_b}$, we can divide the two expressions:

$$
K_{\text{eq}} = \frac{k_f}{k_b} = \frac{A_f e^{-E_{af}/RT}}{A_b e^{-E_{ab}/RT}} = \left(\frac{A_f}{A_b}\right) e^{-\frac{(E_{af} - E_{ab})}{RT}}
$$

Using $\Delta H = E_{af} - E_{ab}$, this becomes:

$$
K_{\text{eq}} = \left(\frac{A_f}{A_b}\right) e^{-\frac{\Delta H}{RT}}
$$

Taking the natural logarithm of both sides gives:

$$
\ln K_{\text{eq}} = -\frac{\Delta H}{RT} + \ln \left(\frac{A_f}{A_b}\right)
$$

Plotting $\ln K_{\text{eq}}$ against $\frac{1}{T}$ yields a straight line with $\text{slope} = -\frac{\Delta H}{R}$, whose sign depends on whether the reaction is endothermic or exothermic:

- **Endothermic ($\Delta H = +\text{ve}$):** The slope $-\frac{\Delta H}{R}$ is **negative**. As $\frac{1}{T}$ increases (temperature decreases), $\ln K_{\text{eq}}$ decreases.
- **Exothermic ($\Delta H = -\text{ve}$):** The slope $-\frac{\Delta H}{R}$ is **positive**. As $\frac{1}{T}$ increases (temperature decreases), $\ln K_{\text{eq}}$ increases.

---

## Worked Examples

### Example 1: Using Temperature Coefficient
For a reaction, $\text{T.C.} = 2$. Calculate $\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}}$, assuming $\text{T.C.}$ remains constant.

**Idea / Strategy:** Use the temperature coefficient relation $\frac{k_2}{k_1} = (\text{T.C.})^{\Delta t / 10}$ with $\Delta t = 40^\circ\text{C} - 25^\circ\text{C} = 15^\circ\text{C}$.

**Step 1:** Substitute $\text{T.C.} = 2$ and $\Delta t = 15$:

$$
\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}} = (2)^{\frac{15}{10}} = (2)^{\frac{3}{2}}
$$

In the chapter notes, this is evaluated as $8$ (note that mathematically $2^{3/2} \approx 2.83$, whereas $2^3 = 8$ corresponds to a $30^\circ\text{C}$ temperature interval).

---

### Example 2: Activation Energy from Temperature Coefficient
For a reaction, the temperature coefficient is $2$. Set up and calculate the activation energy $E_a$ (in $\text{kJ mol}^{-1}$) of the reaction.

**Idea / Strategy:** By convention, the temperature coefficient is measured between $T_1 = 25^\circ\text{C} = 298\text{ K}$ and $T_2 = 35^\circ\text{C} = 308\text{ K}$ with $\frac{k_2}{k_1} = 2$. Use the two-temperature Arrhenius equation with $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$.

**Step 1:** Write the two-temperature Arrhenius equation:

$$
\log \frac{k_2}{k_1} = \frac{E_a}{2.303 R} \left( \frac{T_2 - T_1}{T_1 T_2} \right)
$$

**Step 2:** Substitute $\frac{k_2}{k_1} = 2$, $T_1 = 298\text{ K}$, $T_2 = 308\text{ K}$, and $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$:

$$
\log 2 = \frac{E_a}{2.303 \times 8.314} \left( \frac{10}{298 \times 308} \right)
$$

**Step 3:** Solve for $E_a$:

$$
E_a = \frac{0.3010 \times 2.303 \times 8.314 \times 298 \times 308}{10} \approx 52897\text{ J mol}^{-1} \approx 52.9\text{ kJ mol}^{-1}
$$

---

### Example 3: Activation Energy from a $\log k$ vs $1/T$ Slope
For a first-order gaseous reaction, $\log k$ plotted against $\frac{1}{T}$ gives a straight line with a slope of $-8000$. Calculate the activation energy of the reaction.

**Idea / Strategy:** Compare $\log k = \log A - \frac{E_a}{2.303 R} \left(\frac{1}{T}\right)$ with the straight-line equation $y = c + mx$ to equate the slope to $-\frac{E_a}{2.303 R}$. Use $R = 2\text{ cal mol}^{-1}\text{K}^{-1}$.

**Step 1:** Equate the slope:

$$
-\frac{E_a}{2.303 R} = -8000 \implies \frac{E_a}{2.303 R} = 8000
$$

**Step 2:** Solve for $E_a$ using $R = 2\text{ cal mol}^{-1}\text{K}^{-1}$:

$$
E_a = 8000 \times 2.303 \times 2 = 36848\text{ cal}
$$

---

### Example 4: Finding Activation Energy and Frequency Factor $A$
The slope of the plot of $\log k$ vs $\frac{1}{T}$ for a certain reaction was found to be $-5.4 \times 10^3$. Calculate the activation energy of the reaction. If the rate constant of the reaction is $1.155 \times 10^{-2}\text{ s}^{-1}$ at $373\text{ K}$, what is its frequency factor $A$?

**Idea / Strategy:** First find $E_a$ from $\text{slope} = -\frac{E_a}{2.303 R}$ using $R = 1.987\text{ cal mol}^{-1}\text{K}^{-1}$. Then substitute $k$, $T$, and $E_a$ into $\log k = \log A - \frac{E_a}{2.303 RT}$ to solve for $A$.

**Step 1:** Calculate $E_a$:

$$
\text{Slope} = -\frac{E_a}{2.303 R} = -5.4 \times 10^3
$$

$$
E_a = 5.4 \times 10^3 \times 2.303 \times 1.987 = 24.624\text{ kcal mol}^{-1} \text{ (or } 24624\text{ cal mol}^{-1}\text{)}
$$

**Step 2:** Substitute $k = 1.155 \times 10^{-2}\text{ s}^{-1}$ and $T = 373\text{ K}$ into the logarithmic Arrhenius equation:

$$
\log(1.155 \times 10^{-2}) = \log A - \frac{24624}{2.303 \times 1.987 \times 373}
$$

**Step 3:** Solve for $A$:

$$
A = 1.764 \times 10^3\text{ s}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| Temperature Coefficient | $\text{T.C.} = \frac{k_{T+10}}{k_T}$ | Ratio of rate constants $10^\circ\text{C}$ apart (dimensionless, typically $2$ to $3$) |
| Activation Energy | $E_a = E_{\text{threshold}} - E_{\text{reactants}}$ | Extra energy needed to react ($\text{kJ mol}^{-1}$ or $\text{kcal mol}^{-1}$) |
| Enthalpy Change | $\Delta H = E_{a1} - E_{a2}$ | Forward minus backward activation energy ($\text{kJ mol}^{-1}$ or $\text{kcal mol}^{-1}$) |
| Fraction of Active Molecules | $f = e^{-E_a/RT}$ | Fraction of molecules with $\text{KE} \ge E_a$ (dimensionless) |
| Arrhenius Equation | $k = A e^{-E_a/RT}$ | Rate constant $k$ in terms of frequency factor $A$ (same units as $k$) |
| Linear Arrhenius Form | $\ln k = \ln A - \frac{E_a}{RT}$ | Slope $= -E_a/R$; intercept $= \ln A$ |
| Base-10 Arrhenius Form | $\log k = \log A - \frac{E_a}{2.303 R T}$ | Slope $= -E_a/(2.303 R)$; intercept $= \log A$ |
| Two-Temperature Form | $\ln \frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | Relates rate constants at $T_1$ and $T_2$ (in $\text{K}$) |
| Reversible Equilibrium | $\ln K_{\text{eq}} = -\frac{\Delta H}{RT} + \ln\left(\frac{A_f}{A_b}\right)$ | Slope $= -\Delta H/R$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $2.303$ factor in $\log_{10} k$ vs $1/T$ plots:**
   - **Wrong:** Saying the slope of $\log_{10} k$ vs $1/T$ is $-E_a/R$.
   - **Right:** $-E_a/R$ is the slope of $\ln k$ vs $1/T$. For $\log_{10} k$ vs $1/T$, the slope is $-E_a / (2.303 R)$.

2. **Plugging Celsius temperatures into the Arrhenius equation:**
   - **Wrong:** Using $T = 25$ and $T = 35$ directly in $k = A e^{-E_a/RT}$.
   - **Right:** Always convert temperatures to Kelvin ($25^\circ\text{C} = 298\text{ K}$, $35^\circ\text{C} = 308\text{ K}$). Only temperature *differences* ($\Delta t = T_2 - T_1$) have the same numerical value in $^\circ\text{C}$ and $\text{K}$.

3. **Assuming minimum $E_a$ is always zero:**
   - **Wrong:** Thinking any reaction can have $E_a = 0$.
   - **Right:** Only an **exothermic** reaction can have minimum $E_a = 0$. For an **endothermic** reaction, the products sit $\Delta H$ above the reactants, so the minimum possible activation energy is $E_a = \Delta H$.

4. **Reversing the slope sign for $\ln K_{\text{eq}}$ vs $1/T$:**
   - **Wrong:** Assuming $\ln K_{\text{eq}}$ vs $1/T$ always has a negative slope like $\ln k$ vs $1/T$.
   - **Right:** The slope is $-\Delta H / R$. It is negative for **endothermic** reactions ($\Delta H > 0$) and **positive** for **exothermic** reactions ($\Delta H < 0$).

---

## Quick Check (Try It Yourself)

1. For an exothermic reaction, the forward activation energy is $E_{a1} = 45\text{ kJ mol}^{-1}$ and the backward activation energy is $E_{a2} = 70\text{ kJ mol}^{-1}$. Calculate $\Delta H$ for the forward reaction.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta H = E_{a1} - E_{a2}$:

$$\Delta H = 45 - 70 = -25\text{ kJ mol}^{-1}$$

The negative sign confirms that the forward reaction is exothermic.

</details>

2. What is the limiting value of the rate constant $k$ in the Arrhenius equation as $T \to \infty$?

<details>
<summary>Show Answer & Explanation</summary>

As $T \to \infty$, $\frac{E_a}{RT} \to 0$, so $e^{-E_a/RT} \to e^0 = 1$. Therefore:

$$k \to A$$

The rate constant approaches the pre-exponential (frequency) factor $A$.

</details>

3. A plot of $\ln K_{\text{eq}}$ versus $\frac{1}{T}$ for a reversible reaction is a straight line with a positive slope. Is the forward reaction exothermic or endothermic?

<details>
<summary>Show Answer & Explanation</summary>

From $\ln K_{\text{eq}} = -\frac{\Delta H}{RT} + \ln\left(\frac{A_f}{A_b}\right)$, the slope is $-\frac{\Delta H}{R}$.

For the slope to be positive ($-\frac{\Delta H}{R} > 0$), $\Delta H$ must be negative ($\Delta H < 0$). Therefore, the forward reaction is **exothermic**.

</details>

