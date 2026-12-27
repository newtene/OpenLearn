## Introduction

Have you ever wondered why a metal spoon left in a hot cup of tea heats up quickly, while the water in a swimming pool stays cool even after hours of bright summer sunshine? Both situations involve the flow of thermal energy, yet different materials and different masses respond to that energy in dramatically different ways.

Think of heat like money being transferred between two bank accounts. Money only "flows" during a transaction; once it lands in the other account, it simply becomes part of that account's balance. In physics, **heat** is energy on the move between two systems because of a temperature difference. Understanding how to measure this moving energy, how mechanical work can generate it, and how much of it a substance needs to warm up forms the foundation of **calorimetry**.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic algebra, SI and CGS unit conversions, the concept of gravitational potential energy ($mgh$), and basic power ($P = \Delta Q / \Delta t$). A familiarity with basic definite integration ($\int T^n \, dT$) will also help in the final example.

## What Is Heat?

When you place a hot iron block next to a cold copper block, energy flows from the hotter object to the colder one until both reach the same temperature.

**Heat** is defined as the energy transferred between two bodies or between adjacent parts of the same body as a result of a temperature difference. Because heat is strictly **energy in transit**, it only has meaning while energy is actively being transferred. Once that energy enters the cooler body, it becomes part of the **internal energy** of the receiving body. For this reason, phrases like *"heat in a body"* or *"heat of a body"* are physically meaningless.

At the microscopic level, heating a body means its molecules begin to move with greater **kinetic energy**.

### Units of Heat

Because heat is a form of energy, its SI unit is the **joule** ($\text{J}$). However, before heat was understood as a form of energy, a separate unit the **calorie** ($\text{cal}$) was defined based on how water warms up.

- **SI unit:** joule ($\text{J}$)
- **CGS unit:** calorie ($\text{cal}$)

**Definition of 1 calorie:** One calorie is the amount of heat needed to increase the temperature of $1\text{ g}$ of water from $14.5^\circ\text{C}$ to $15.5^\circ\text{C}$ at $1\text{ atm}$ pressure.

The conversion between the two units is:

$$
1\text{ cal} = 4.18\text{ J}
$$

## Mechanical Equivalent of Heat

In the early days of physics, heat was not recognized as a form of energy; it was thought to be a separate substance needed to raise temperature or change phase. Later, a series of experiments demonstrated that you can also raise the temperature of a system simply by doing **mechanical work** on it such as rubbing your hands together or stirring water with paddles.

![Engraving of James Joule's paddle-wheel apparatus converting gravitational potential energy of a falling weight into heat in water](assets/joule-apparatus.webp)
*Figure: Joule's apparatus demonstrating the mechanical equivalent of heat: a falling weight drives paddles that stir water, converting mechanical work into a measurable temperature rise.*

These experiments established that mechanical work and heat are equivalent forms of energy transfer. If mechanical work $W$ produces the exact same temperature change as a quantity of heat $H$, they are directly proportional:

$$
W = JH
$$

Here, $J$ is called the **mechanical equivalent of heat**, expressed in $\text{J/cal}$. Physically, $J$ tells you how many joules of mechanical work are needed to raise the temperature of $1\text{ g}$ of water by $1^\circ\text{C}$ (from $14.5^\circ\text{C}$ to $15.5^\circ\text{C}$):

$$
J = 4.18\text{ J/cal}
$$

*(Note: When $W$ and $H$ are both measured in joules, the conversion factor is simply $1$.)*

## Specific Heat Capacity

Imagine heating $1\text{ kg}$ of water and $1\text{ kg}$ of iron on identical burners. The iron gets scorching hot in seconds, while the water barely feels warm. Different materials have different "thermal appetites."

When a body is heated without changing its phase, the heat gained or lost ($\Delta Q$) is directly proportional to:
1. The mass of the body: $\Delta Q \propto m$
2. The rise or fall in temperature: $\Delta Q \propto \Delta T$

Combining these two relationships gives:

$$
\Delta Q \propto m \Delta T \implies \Delta Q = m s \Delta T
$$

Here, $s$ is a material property called the **specific heat capacity** (or simply **specific heat**) of the substance. Rearranging for $s$:

$$
s = \frac{Q}{m \Delta T}
$$

**Specific heat capacity** is the amount of heat gained or released by a unit mass of a substance to raise or lower its temperature by $1^\circ\text{C}$ (or $1\text{ K}$).

### When Specific Heat Varies with Temperature

If $s$ stays constant over the temperature range, we use $\Delta Q = m s \Delta T$. However, if $s$ depends on temperature, we must break the temperature change into tiny steps $dT$:

$$
dQ = m s \, dT
$$

Integrating over the entire temperature change gives the total heat required:

$$
Q = \int m s \, dT
$$

### Units and Key Values

- **SI unit of $s$:** $\text{J/kg-K}$ (or $\text{J/kg-}^\circ\text{C}$)
- **CGS unit of $s$:** $\text{cal/g-}^\circ\text{C}$

Water has an unusually high specific heat capacity, while ice and steam each have half the specific heat of liquid water:

| Substance / Phase | Specific Heat ($s$) in CGS / Practical Units | Specific Heat ($s$) in SI Units |
| :--- | :--- | :--- |
| **Liquid Water** | $1\text{ cal/g-}^\circ\text{C} = 1\text{ kcal/kg-}^\circ\text{C} = 1000\text{ cal/kg-}^\circ\text{C}$ | $4200\text{ J/kg-}^\circ\text{C}$ (or $4.18 \times 10^3\text{ J/kg-K}$) |
| **Ice** | $0.5\text{ cal/g-}^\circ\text{C}$ ($\frac{1}{2} s_{\text{water}}$) | $2100\text{ J/kg-}^\circ\text{C}$ |
| **Steam** | $0.5\text{ cal/g-}^\circ\text{C}$ ($\frac{1}{2} s_{\text{water}}$) | $2100\text{ J/kg-}^\circ\text{C}$ |

## Heat Capacity (Thermal Capacity)

While specific heat capacity describes $1\text{ kg}$ (or $1\text{ g}$) of a material, **heat capacity** (or **thermal capacity**) describes an entire object of mass $m$.

**Heat capacity** of a body is defined as the amount of heat required to raise the temperature of that entire body by $1^\circ\text{C}$ (or $1\text{ K}$).

$$
\text{Heat Capacity} = m s
$$

- **CGS unit:** $\text{cal/}^\circ\text{C}$ (or $\text{cal }^\circ\text{C}^{-1}$)
- **SI unit:** $\text{J/K}$ (or $\text{J K}^{-1}$)

## Special Cases of Specific Heat Capacity

Specific heat is not always a fixed positive number it depends on *how* the process happens. Three important special cases appear frequently in conceptual physics questions:

![Graph of water temperature versus heat added showing sloped heating segments and flat isothermal phase-change plateaus](assets/water-temp-vs-heat-svg.webp)
*Figure: Temperature versus heat added for water: sloped segments reflect finite specific heat capacities of ice, liquid water, and steam, while flat horizontal plateaus show isothermal phase changes where specific heat is effectively infinite.*

### Isothermal Phase Change ($s = \infty$)

During melting or boiling at constant pressure, a substance absorbs heat ($Q \neq 0$) while its temperature remains completely constant ($\Delta T = 0$). Substituting $\Delta T = 0$ into $s = \frac{Q}{m \Delta T}$ gives:

$$
s = \frac{Q}{m(0)} = \infty
$$

Thus, the specific heat of a substance during an isothermal change of state is **infinite**.

### Adiabatic Shaking in a Thermos Flask ($s = 0$)

Suppose you vigorously shake a liquid sealed inside an insulated thermos flask. No heat enters or leaves the flask ($Q = 0$), yet the mechanical work done by shaking increases the liquid's temperature ($\Delta T \neq 0$). Substituting $Q = 0$ into $s = \frac{Q}{m \Delta T}$ gives:

$$
s = \frac{0}{m \Delta T} = 0
$$

Thus, the effective specific heat in this adiabatic process is **zero**.

### Saturated Water Vapour ($s < 0$)

To raise the temperature of saturated water vapour while keeping it saturated, heat ($Q$) must actually be *withdrawn* from it. Because $Q$ is negative while $\Delta T$ is positive, the specific heat of saturated water vapour is **negative**.

### Variation of Specific Heat of Water with Temperature

At $1\text{ atm}$ pressure, the specific heat of liquid water is not strictly constant between $0^\circ\text{C}$ and $100^\circ\text{C}$. If you plot $s$ versus temperature $T$:
- At $0^\circ\text{C}$, $s \approx 1.008\text{ cal/g-}^\circ\text{C}$.
- It dips to $1.000\text{ cal/g-}^\circ\text{C}$ at $15^\circ\text{C}$ and reaches a **minimum near $35^\circ\text{C}$**, then rises gently toward $100^\circ\text{C}$.
- Across the entire $0^\circ\text{C}$ to $100^\circ\text{C}$ range, the total variation is **less than $1\%$**, which is why we safely treat $s_{\text{water}}$ as a constant ($1\text{ cal/g-}^\circ\text{C}$) in standard calculations.

## Water Equivalent

In calorimetry experiments, a metal vessel (calorimeter) also absorbs or releases heat alongside the liquid inside it. To simplify calculations, we often replace the metal vessel mentally with an equivalent mass of water.

The **water equivalent** ($W$ or $m_w$) of a body is the mass of water that requires the same amount of heat for the same temperature rise $\Delta T$ as the body itself.

Setting the heat absorbed by the body equal to the heat absorbed by the equivalent mass of water:

$$
m s \Delta T = m_w s_w \Delta T \implies W = m_w = \frac{m s}{s_w}
$$

When specific heat is expressed in $\text{cal/g-}^\circ\text{C}$, we have $s_w = 1\text{ cal/g-}^\circ\text{C}$, so the formula simplifies to:

$$
W = m s \quad (\text{in grams, when } s \text{ is in cal/g-}^\circ\text{C})
$$

## Worked Examples

### Example 1: Mechanical Potential Energy in Calories

What is the change in potential energy (in calories) of a $10\text{ kg}$ mass after falling $10\text{ m}$? (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** First compute the gravitational potential energy change $\Delta U = mgh$ in joules, then convert joules to calories using the mechanical equivalent of heat $J$.

1. Calculate the change in potential energy in joules:

$$
\Delta U = m g h = 10 \times 10 \times 10 = 1000\text{ J}
$$

2. Convert joules to calories using $1\text{ cal} = 4.186\text{ J}$:

$$
\Delta U = \frac{1000}{4.186}\text{ cal} \approx 238.9\text{ cal}
$$

### Example 2: Heating Water

Find the heat required to increase the temperature of $1\text{ kg}$ of water by $20^\circ\text{C}$.

**Idea / Strategy:** Since $s_{\text{water}}$ is constant over this range, apply $\Delta Q = m s \Delta T$ directly using matching mass and specific heat units.

1. Identify the given values: $m = 1\text{ kg}$, $\Delta T = 20^\circ\text{C}$, and $s_{\text{water}} = 1\text{ kcal/kg-}^\circ\text{C}$.
2. Substitute into the specific heat formula:

$$
\Delta Q = m s \Delta T = 1 \times 1 \times 20 = 20\text{ kcal}
$$

### Example 3: Finding Final Temperature of a Liquid

If $15\text{ g}$ of a liquid with specific heat $s = 3\text{ cal/g-K}$ at $25^\circ\text{C}$ is supplied $450\text{ cal}$ of heat, find its final temperature.

**Idea / Strategy:** Use $\Delta Q = m s (T_f - T_i)$ and solve for the final temperature $T_f$. Notice that a temperature difference $\Delta T$ in Kelvin equals the temperature difference in Celsius.

1. Substitute the known values into $\Delta Q = m s \Delta T$:

$$
450 = 15 \times 3 \times (T_f - 25)
$$

2. Simplify and solve for $T_f$:

$$
450 = 45 (T_f - 25)
$$

$$
T_f - 25 = \frac{450}{45} = 10
$$

$$
T_f = 35^\circ\text{C}
$$

### Example 4: Rate of Temperature Rise in a Geyser

A geyser of power $2.09\text{ kW}$ has a capacity of $5\text{ kg}$ of water. Just after starting it, find the rate of change of temperature of the water. Given $s_{\text{water}} = 1\text{ cal/(g-K)}$.

**Idea / Strategy:** Power is the rate of heat supply, $\frac{\Delta Q}{\Delta t}$. Differentiate or divide $\Delta Q = m s \Delta T$ by $\Delta t$, and convert all quantities to SI units.

1. Convert the power and specific heat to SI units:
   - Power: $\frac{\Delta Q}{\Delta t} = 2.09\text{ kW} = 2.09 \times 10^3\text{ J/s}$
   - Specific heat of water: $s_{\text{water}} = 1\text{ cal/(g-K)} = 4.18 \times 10^3\text{ J/(kg-K)}$

2. Write the rate form of the heat equation:

$$
\frac{\Delta Q}{\Delta t} = m s \left(\frac{\Delta T}{\Delta t}\right)
$$

3. Substitute the values and solve for $\frac{\Delta T}{\Delta t}$:

$$
2.09 \times 10^3 = 5 \times (4.18 \times 10^3) \times \left(\frac{\Delta T}{\Delta t}\right)
$$

$$
\frac{\Delta T}{\Delta t} = \frac{2.09 \times 10^3}{5 \times 4.18 \times 10^3} = \frac{1}{5 \times 2} = \frac{1}{10}\text{ K/s} = 0.1\text{ K/s}
$$

### Example 5: Temperature-Dependent Specific Heat

The specific heat of a substance depends on temperature as $s = 3T^2$, where temperature $T$ is in kelvin and the constant $3$ is in SI units. Find the heat required to raise the temperature of unit mass ($m = 1\text{ kg}$) from $2\text{ K}$ to $5\text{ K}$.

**Idea / Strategy:** Because $s$ varies with $T$, $\Delta Q = m s \Delta T$ cannot be used. Integrate $dQ = m s \, dT$ from $T = 2\text{ K}$ to $T = 5\text{ K}$.

1. Set up the integral with $m = 1\text{ kg}$ and $s = 3T^2$:

$$
\Delta Q = \int dQ = \int_{2}^{5} m s \, dT = \int_{2}^{5} 1 \times 3T^2 \, dT
$$

2. Evaluate the definite integral:

$$
\Delta Q = \left[ T^3 \right]_{2}^{5} = 5^3 - 2^3 = 125 - 8 = 117\text{ J}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Calorie–Joule Conversion** | $1\text{ cal} = 4.18\text{ J}$ | Heat to raise $1\text{ g}$ water from $14.5^\circ\text{C}$ to $15.5^\circ\text{C}$ |
| **Mechanical Equivalent of Heat** | $W = J H$ | $J = 4.18\text{ J/cal}$; $W$ in $\text{J}$, $H$ in $\text{cal}$ |
| **Heat Transfer (Constant $s$)** | $\Delta Q = m s \Delta T$ | $s$ in $\text{J/kg-K}$ (SI) or $\text{cal/g-}^\circ\text{C}$ (CGS) |
| **Heat Transfer (Variable $s$)** | $Q = \int m s \, dT$ | Used when specific heat $s$ depends on $T$ |
| **Heat Capacity** | $C = m s$ | Heat for $1^\circ\text{C}$ rise of whole body; $\text{J/K}$ or $\text{cal/}^\circ\text{C}$ |
| **Water Equivalent** | $W = \frac{m s}{s_w}$ | $W = m s$ (in $\text{g}$) when $s$ is in $\text{cal/g-}^\circ\text{C}$ |

## Common Mistakes and JEE Traps

1. **Treating "heat" as a property stored inside a body:**
   - **Wrong:** Saying a hot cup of coffee "contains a lot of heat."
   - **Right:** Heat is strictly energy *in transit* due to a temperature difference. Inside the body, it is **internal energy**.

2. **Mixing up SI and CGS units in $\Delta Q = m s \Delta T$:**
   - **Wrong:** Using $m$ in $\text{kg}$ with $s = 1\text{ cal/g-}^\circ\text{C}$ and assuming the answer is in joules or calories without converting.
   - **Right:** Match units consistently either $m$ in $\text{g}$ with $s$ in $\text{cal/g-}^\circ\text{C}$ (gives $\text{cal}$), $m$ in $\text{kg}$ with $s$ in $\text{kcal/kg-}^\circ\text{C}$ (gives $\text{kcal}$), or $m$ in $\text{kg}$ with $s = 4200\text{ J/kg-K}$ (gives $\text{J}$).

3. **Using $\Delta Q = m s \Delta T$ when specific heat depends on temperature:**
   - **Wrong:** Plugging an average or endpoint value of $s(T)$ into $m s \Delta T$ when $s = 3T^2$.
   - **Right:** Whenever $s$ is a function of $T$, you must integrate: $Q = \int_{T_i}^{T_f} m s(T) \, dT$.

4. **Assuming specific heat is always a positive finite number:**
   - **Wrong:** Thinking $s$ can never be $0$, $\infty$, or negative.
   - **Right:** $s = \infty$ during an isothermal phase change ($\Delta T = 0$), $s = 0$ during adiabatic heating like shaking a thermos ($Q = 0$), and $s < 0$ for saturated water vapour.

## Quick Check (Try It Yourself)

1. A student shakes cold water inside a perfectly insulated thermos flask for several minutes and notices the temperature rises slightly. What is the specific heat capacity of the water for this process?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $s = 0$

Because the thermos flask is insulated, no heat is transferred into or out of the water ($Q = 0$), yet its temperature increases ($\Delta T \neq 0$). Using $s = \frac{Q}{m \Delta T}$:

$$
s = \frac{0}{m \Delta T} = 0
$$

</details>

2. A copper calorimeter of mass $100\text{ g}$ has a specific heat capacity of $0.1\text{ cal/g-}^\circ\text{C}$. What is its heat capacity and its water equivalent?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Heat capacity $= 10\text{ cal/}^\circ\text{C}$; Water equivalent $= 10\text{ g}$.

The heat capacity is:

$$
m s = 100\text{ g} \times 0.1\text{ cal/g-}^\circ\text{C} = 10\text{ cal/}^\circ\text{C}
$$

In calories, $s_w = 1\text{ cal/g-}^\circ\text{C}$, so the water equivalent is:

$$
W = \frac{m s}{s_w} = \frac{100 \times 0.1}{1} = 10\text{ g}
$$

</details>

3. How much mechanical work (in joules) must be done to produce the same heating effect as $50\text{ cal}$ of heat? (Take $J = 4.18\text{ J/cal}$.)

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $209\text{ J}$

Using the mechanical equivalent of heat $W = J H$:

$$
W = 4.18\text{ J/cal} \times 50\text{ cal} = 209\text{ J}
$$

</details>

