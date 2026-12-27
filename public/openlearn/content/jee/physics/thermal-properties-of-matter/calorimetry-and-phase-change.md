# Calorimetry, Mixtures, Latent Heat, and Heating Curves

## Introduction

Have you ever dropped ice cubes into a warm glass of water and noticed how the ice shrinks while the drink cools down until everything settles at one steady temperature? That everyday kitchen moment is **calorimetry** in action: the science of measuring heat exchange between substances. Whether you are designing a thermal power plant, predicting how lakes freeze in winter, or solving physics problems, understanding how energy flows when materials mix or change state is essential.

Before diving in, make sure you are comfortable with basic algebra and the idea that **heat** is energy in transit due to a temperature difference, measured in joules ($\text{J}$) or calories ($\text{cal}$), where $1\text{ cal} = 4.18\text{ J}$, and that sensible heating obeys $\Delta Q = m s \Delta T$, where $m$ is mass, $s$ is specific heat capacity, and $\Delta T$ is temperature change.

## The Law of Mixture and Thermal Equilibrium

When two or more substances at different temperatures are placed in thermal contact inside an insulated environment, heat flows from the hotter substance to the colder one. This transfer continues until all substances reach a single common temperature, called the **equilibrium temperature** (or final temperature of the mixture) $T_m$.

Because no heat escapes to the surroundings in an ideal isolated system, energy conservation gives the **Law of Mixture**:

$$
\text{Heat gained by colder substance} = \text{Heat lost by hotter substance}
$$

Suppose a substance of mass $m_1$, specific heat $s_1$, and higher initial temperature $T_1$ is mixed with a substance of mass $m_2$, specific heat $s_2$, and lower initial temperature $T_2$ ($T_1 > T_2$). Assuming no phase change occurs, the hotter substance cools from $T_1$ to $T_m$ while the colder substance warms from $T_2$ to $T_m$:

$$
m_1 s_1 (T_1 - T_m) = m_2 s_2 (T_m - T_2)
$$

We can also write this in a unified algebraic form where every term represents heat gained ($\Delta Q = m s (T_{\text{final}} - T_{\text{initial}})$). Since total net heat exchange is zero:

$$
m_1 s_1 (T_m - T_1) + m_2 s_2 (T_m - T_2) = 0
$$

This unified form is especially helpful when three or more substances are mixed, because you do not need to guess in advance which intermediate-temperature substance gains or loses heat.

## Calorimeter Construction and Water Equivalent

In a real laboratory, mixing happens inside a container, not in empty space. A **calorimeter** is a device designed to measure heat exchange accurately while minimizing heat loss to the surroundings.

![Cross-sectional diagram of a laboratory calorimeter showing the inner vessel, outer insulating jacket, stirrer, and thermometer](assets/calorimeter.webp)
*Figure: Schematic of a calorimeter with an inner vessel, insulating outer jacket, stirrer, and thermometer opening.*

### Construction of a Calorimeter

A standard laboratory calorimeter consists of three main parts:

| Component | Material / Design | Purpose |
| :--- | :--- | :--- |
| Metallic vessel and stirrer | Copper or aluminium (same material) | Holds the liquid and ensures uniform temperature throughout by stirring |
| Outer wooden jacket with glass wool | Wood lined with heat-insulating materials (glass, wool) | Acts as a heat shield to reduce heat loss from the inner vessel |
| Opening in the outer jacket | Small port at the top | Allows a mercury thermometer to be inserted into the calorimeter |

### Water Equivalent of a Calorimeter

Because the metallic vessel and stirrer sit in contact with the contents, they also absorb or release heat as their temperature changes. Instead of tracking the vessel's mass $m$ and specific heat $s$ separately every time, it is often convenient to replace the calorimeter mentally with an equivalent mass of water.

The **water equivalent** ($W$ or $m_W$) of an object is the mass of water that requires the same amount of heat for the same temperature rise $\Delta T$ as the object itself. Equating the heat absorbed by the object and by $m_W$ of water:

$$
m s \Delta T = m_W s_W \Delta T
$$

Canceling $\Delta T$ on both sides gives:

$$
W = m_W = \frac{m s}{s_W}
$$

In the CGS system, the specific heat of water is $s_W = 1\text{ cal/(g }^\circ\text{C)}$, so the water equivalent in grams is numerically equal to the heat capacity of the calorimeter:

$$
W = m s
$$

When solving problems, a calorimeter of water equivalent $W$ at initial temperature $T_c$ behaves exactly like an extra mass $W$ of water at $T_c$.

## Phase Change and Latent Heat

Adding heat does not always raise temperature. When a substance reaches its melting point or boiling point, the incoming energy goes into breaking intermolecular bonds rather than increasing the kinetic energy of molecules. As a result, the temperature stays constant while the state changes.

The **latent heat** ($L$) of a substance is the amount of heat supplied to a unit mass of the substance to change its state at constant temperature. For a mass $m$, the heat required for a phase change is:

$$
Q = m L
$$

Notice that during a phase change at constant temperature, $\Delta T = 0$, so the effective specific heat $s = \frac{Q}{m \Delta T}$ becomes infinite ($s = \infty$).

### Latent Heat of Fusion and Vaporization

There are two primary latent heats for everyday phase transitions at $1\text{ atm}$ pressure:

1. **Latent heat of fusion ($L_f$):** The heat supplied to unit mass of a substance to change it from solid to liquid at its melting point.
2. **Latent heat of vaporization ($L_v$):** The heat supplied to unit mass of a substance to change it from liquid to vapour at its boiling point.

For water and ice at $1\text{ atm}$:

| Constant | CGS Units | MKS (kcal) Units | SI Units |
| :--- | :--- | :--- | :--- |
| Latent heat of fusion of ice ($L_f$) | $80\text{ cal/g}$ | $80\text{ kcal/kg}$ | $4200 \times 80\text{ J/kg} = 0.336 \times 10^6\text{ J/kg}$ |
| Latent heat of vaporization of steam ($L_v$) | $540\text{ cal/g}$ | $540\text{ kcal/kg}$ | $4200 \times 540\text{ J/kg}$ |
| Specific heat of water ($s_W$) | $1\text{ cal/(g }^\circ\text{C)}$ | $1\text{ kcal/(kg }^\circ\text{C)}$ | $4200\text{ J/(kg }^\circ\text{C)}$ |
| Specific heat of ice ($s_{\text{ice}}$) | $0.5\text{ cal/(g }^\circ\text{C)}$ | $0.5\text{ kcal/(kg }^\circ\text{C)}$ | $2100\text{ J/(kg }^\circ\text{C)}$ |
| Specific heat of steam ($s_{\text{steam}}$) | $0.5\text{ cal/(g }^\circ\text{C)}$ | $0.5\text{ kcal/(kg }^\circ\text{C)}$ | $2100\text{ J/(kg }^\circ\text{C)}$ |

## Heating Curve (Temperature vs. Time at Constant Power)

Imagine taking a block of solid of mass $m$ and supplying heat at a constant rate (constant power $P = \frac{dQ}{dt}$). If we plot temperature $T$ on the vertical axis against time $t$ on the horizontal axis, we obtain a **heating curve** with five distinct segments: $OA$, $AB$, $BC$, $CD$, and $DE$.

![Heating curve of water showing temperature versus heat added with sloped single-phase regions and flat melting and boiling plateaus](assets/heating-curve.webp)
*Figure: Heating curve of water illustrating slanted temperature-rise segments and horizontal phase-change plateaus.*

During any single-phase heating segment, a small amount of heat $dQ = P dt$ raises the temperature by $dT$ according to $dQ = m s dT$. Equating the two:

$$
P dt = m s dT \implies \frac{dT}{dt} = \frac{P}{m s}
$$

Thus, the **slope** of a slanted segment on a temperature-time graph is $\frac{P}{m s}$, which means the specific heat (or thermal capacity $ms$) is **inversely proportional to the slope**:

$$
s \propto \frac{1}{\text{Slope}}
$$

During any flat (horizontal) segment, the temperature is constant at the transition temperature, and the heat supplied over time interval $\Delta t$ is $Q = P \Delta t = m L$. Therefore, the **length** of a horizontal plateau is directly proportional to the latent heat:

$$
L \propto \Delta t
$$

Here is what happens in each of the five regions:

| Region | Physical Process | Temperature Behavior | Key Mathematical Property |
| :--- | :--- | :--- | :--- |
| $OA$ | Heating of solid | Rises linearly to melting point $T_1$ | $\text{Slope} = \frac{P}{m s_S}$; $s_S \propto \frac{1}{\text{Slope of } OA}$ |
| $AB$ | Melting (solid to liquid) | Constant at $T_1$ (partly solid, partly liquid) | $L_f = \frac{P(t_2 - t_1)}{m} \propto \text{length } AB$; $s = \infty$ |
| $BC$ | Heating of liquid | Rises linearly from $T_1$ to boiling point $T_2$ | $\text{Slope} = \frac{P}{m s_L}$; $s_L \propto \frac{1}{\text{Slope of } BC}$ |
| $CD$ | Boiling (liquid to gas) | Constant at $T_2$ (partly liquid, partly gas) | $L_v \propto \text{length } CD$; $s = \infty$ |
| $DE$ | Heating of gas (vapour) | Rises linearly above $T_2$ | $\text{Slope} = \frac{P}{m s_V}$; $s_V \propto \frac{1}{\text{Slope of } DE}$ |

### Handling Ice-Water Mixtures (Partial Melting Check)

When ice at $0^\circ\text{C}$ is mixed with warm water, you must never blindly assume all the ice melts. Always compare the maximum heat the warm water can release when cooling to $0^\circ\text{C}$ against the heat required to melt all the ice:

```mermaid
flowchart TD
    A["Calculate Q_max = m_water * s_water * (T_water - 0)"] --> B["Calculate Q_melt = m_ice * L_f"]
    B --> C{"Is Q_max >= Q_melt?"}
    C -- "Yes" --> D["All ice melts; final T > 0 C (or T = 0 C if equal)"]
    C -- "No" --> E["Partial melting! Final T = 0 C"]
    E --> F["Mass melted: x = Q_max / L_f"]
```

## Progressive Worked Examples

### Example 1: Equilibrium Temperature When Mixing Three Liquids

**Idea / Strategy:** When three liquids of different masses, specific heats, and temperatures are mixed without phase change, use the zero-sum energy conservation form $\Delta Q = 0$ so you do not need to assume which liquid is hotter or colder than the final temperature $T$.

Let the three liquids have properties $(m_1, s_1, T_1)$, $(m_2, s_2, T_2)$, and $(m_3, s_3, T_3)$, and let $T$ be the final equilibrium temperature of the mixture.

The total heat gained or lost by all three substances must sum to zero:

$$
m_1 s_1 (T - T_1) + m_2 s_2 (T - T_2) + m_3 s_3 (T - T_3) = 0
$$

Expand each term and group the terms containing $T$ on the left-hand side:

$$
(m_1 s_1 + m_2 s_2 + m_3 s_3) T = m_1 s_1 T_1 + m_2 s_2 T_2 + m_3 s_3 T_3
$$

Divide both sides by $(m_1 s_1 + m_2 s_2 + m_3 s_3)$ to obtain the equilibrium temperature:

$$
T = \frac{m_1 s_1 T_1 + m_2 s_2 T_2 + m_3 s_3 T_3}{m_1 s_1 + m_2 s_2 + m_3 s_3}
$$

### Example 2: Finding $L_{\text{fusion}} / s_{\text{water}}$ from a Constant-Power Heating Curve

**Idea / Strategy:** Express the constant power $P$ in two ways first from the flat melting region ($Q = m L_{\text{fusion}}$) and second from the sloped liquid-heating region ($P = m s_{\text{water}} \frac{\Delta T}{\Delta t}$) and then divide the two equations to eliminate $P$ and $m$.

Heat is supplied at a constant rate $P$ to a mass $m$ of ice. Its temperature remains constant for $5\text{ min}$ during melting, and then the temperature of the resulting water increases at a rate of $2^\circ\text{C/min}$. Find $\frac{L_{\text{fusion}}}{s_{\text{water}}}$.

For the melting stage ($\Delta t = 5\text{ min}$):

$$
P \times 5 = m L_{\text{fusion}}
$$

For the liquid-heating stage ($\frac{\Delta T}{\Delta t} = 2^\circ\text{C/min}$):

$$
P = m s_{\text{water}} \frac{\Delta T}{\Delta t} = m s_{\text{water}} \times 2
$$

Substitute $P = 2 m s_{\text{water}}$ into the first equation:

$$
(2 m s_{\text{water}}) \times 5 = m L_{\text{fusion}}
$$

Cancel $m$ from both sides:

$$
\frac{L_{\text{fusion}}}{s_{\text{water}}} = 10^\circ\text{C}
$$

### Example 3: Pouring Hot Water into a Calorimeter

**Idea / Strategy:** Equate the heat lost by the hot water to the heat gained by the calorimeter using the calorimeter's given heat capacity ($100\text{ J/K}$). Keep all quantities in SI units.

A calorimeter of heat capacity $C = 100\text{ J/K}$ is at room temperature $30^\circ\text{C}$. Then $100\text{ g}$ ($0.1\text{ kg}$) of water at $40^\circ\text{C}$ with specific heat $s = 4200\text{ J/(kg K)}$ is poured into the calorimeter. Find the final temperature $t$ of the water in the calorimeter.

Heat lost by the water cooling from $40^\circ\text{C}$ to $t$:

$$
Q_{\text{lost}} = m s (40 - t) = 0.1 \times 4200 \times (40 - t) = 420(40 - t)
$$

Heat gained by the calorimeter warming from $30^\circ\text{C}$ to $t$:

$$
Q_{\text{gained}} = C (t - 30) = 100(t - 30)
$$

Setting $Q_{\text{lost}} = Q_{\text{gained}}$:

$$
420(40 - t) = 100(t - 30)
$$

$$
16800 - 420t = 100t - 3000
$$

$$
520t = 19800 \implies t = \frac{19800}{520} \approx 38.07^\circ\text{C}
$$

### Example 4: Converting $40\text{ g}$ of Ice at $-20^\circ\text{C}$ to Water at $20^\circ\text{C}$

**Idea / Strategy:** Break the process into three sequential steps along the heating curve: warming ice to $0^\circ\text{C}$, melting ice at $0^\circ\text{C}$, and warming liquid water to $20^\circ\text{C}$. Work in SI units.

Given: $m = 40\text{ g} = 0.04\text{ kg}$, $L_{\text{ice}} = 0.336 \times 10^6\text{ J/kg}$, $s_{\text{ice}} = 2100\text{ J/(kg K)}$, and $s_{\text{water}} = 4200\text{ J/(kg K)}$.

Step 1: Heat required to raise the temperature of ice from $-20^\circ\text{C}$ to $0^\circ\text{C}$ ($\Delta T = 20\text{ K}$):

$$
Q_1 = m s_{\text{ice}} \Delta T = 0.04 \times 2100 \times 20 = 1680\text{ J}
$$

Step 2: Heat required to melt the ice into water at $0^\circ\text{C}$:

$$
Q_2 = m L_{\text{ice}} = 0.04 \times 0.336 \times 10^6 = 13440\text{ J}
$$

Step 3: Heat required to warm the water from $0^\circ\text{C}$ to $20^\circ\text{C}$ ($\Delta T = 20\text{ K}$):

$$
Q_3 = m s_{\text{water}} \Delta T = 0.04 \times 4200 \times 20 = 3360\text{ J}
$$

Total heat required:

$$
Q_{\text{total}} = Q_1 + Q_2 + Q_3 = 1680 + 13440 + 3360 = 18480\text{ J}
$$

### Example 5: Converting $10\text{ g}$ of Ice at $-5^\circ\text{C}$ to Steam at $100^\circ\text{C}$

**Idea / Strategy:** Trace all four stages in CGS units (calories and grams) because the numbers are small and clean: warming ice ($-5^\circ\text{C} \to 0^\circ\text{C}$), melting ice ($0^\circ\text{C}$), warming water ($0^\circ\text{C} \to 100^\circ\text{C}$), and boiling water to steam ($100^\circ\text{C}$).

Given: $m = 10\text{ g}$, $s_{\text{ice}} = 0.5\text{ cal/(g }^\circ\text{C)}$, $s_{\text{water}} = 1\text{ cal/(g }^\circ\text{C)}$, $L_f = 80\text{ cal/g}$, and $L_v = 540\text{ cal/g}$.

$$
\Delta Q = Q_1 + Q_2 + Q_3 + Q_4
$$

Calculate each stage separately:

1. Ice from $-5^\circ\text{C}$ to $0^\circ\text{C}$: $Q_1 = 10 \times 0.5 \times 5 = 25\text{ cal}$
2. Ice at $0^\circ\text{C}$ to water at $0^\circ\text{C}$: $Q_2 = 10 \times 80 = 800\text{ cal}$
3. Water from $0^\circ\text{C}$ to $100^\circ\text{C}$: $Q_3 = 10 \times 1 \times 100 = 1000\text{ cal}$
4. Water at $100^\circ\text{C}$ to steam at $100^\circ\text{C}$: $Q_4 = 10 \times 540 = 5400\text{ cal}$

Sum the four contributions:

$$
\Delta Q = 25 + 800 + 1000 + 5400 = 7225\text{ cal}
$$

### Example 6: Passing Steam at $100^\circ\text{C}$ into Water and a Calorimeter

**Idea / Strategy:** Treat the calorimeter using its water equivalent ($0.02\text{ kg}$), so the effective mass of cold water is $0.02 + 1.1\text{ kg}$. Remember that condensed steam releases both its latent heat of vaporization at $100^\circ\text{C}$ and sensible heat as it cools from $100^\circ\text{C}$ to $80^\circ\text{C}$.

Steam at $100^\circ\text{C}$ is passed into $1.1\text{ kg}$ of water contained in a calorimeter of water equivalent $0.02\text{ kg}$ at $15^\circ\text{C}$ until the temperature of the calorimeter and its contents rises to $80^\circ\text{C}$. Given $L_v = 536\text{ cal/g} = 536\text{ kcal/kg}$, find the mass $m$ of steam condensed.

Heat gained by the calorimeter and water:

$$
Q_{\text{gained}} = (W + m_{\text{water}} s_{\text{water}}) \Delta \theta = (0.02 + 1.1 \times 1)(80 - 15) = 1.12 \times 65 = 72.8\text{ kcal}
$$

Heat lost by $m\text{ kg}$ of steam condensing at $100^\circ\text{C}$ and cooling to $80^\circ\text{C}$:

$$
Q_{\text{lost}} = m L_v + m s_{\text{water}} (100 - 80) = 536m + m(1)(20) = 556m\text{ kcal}
$$

Equating heat gained and heat lost:

$$
556m = 72.8 \implies m = \frac{72.8}{556} \approx 0.130\text{ kg}
$$

### Example 7: Partial Melting   Mixing $50\text{ g}$ of Ice at $0^\circ\text{C}$ with $100\text{ g}$ of Water at $20^\circ\text{C}$

**Idea / Strategy:** Always test whether the warm water has enough thermal energy to melt all the ice before writing an equilibrium equation for $T_f$.

Suppose $50\text{ g}$ of ice at $0^\circ\text{C}$ is mixed with $100\text{ g}$ of water at $20^\circ\text{C}$. Find the final temperature and composition of the mixture.

First, find the heat required to melt all $50\text{ g}$ of ice at $0^\circ\text{C}$:

$$
Q_{\text{melt}} = 50 \times 80 = 4000\text{ cal}
$$

Next, find the maximum heat the $100\text{ g}$ of water can release by cooling down to $0^\circ\text{C}$:

$$
Q_{\text{max}} = 100 \times 1 \times 20 = 2000\text{ cal}
$$

Since $2000\text{ cal} < 4000\text{ cal}$, the entire $50\text{ g}$ of ice will not melt. The mixture stops at the melting point $T_f = 0^\circ\text{C}$.

Let $x\text{ g}$ be the mass of ice that actually melts:

$$
x \times 80 = 2000 \implies x = 25\text{ g}
$$

Therefore, the final temperature is $0^\circ\text{C}$, and the final composition is $50 - 25 = 25\text{ g}$ of ice mixed with $100 + 25 = 125\text{ g}$ of water.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Sensible heat | $\Delta Q = m s \Delta T$ | Heat for temperature change without phase change ($\text{J}$ or $\text{cal}$) |
| Heat capacity | $C = m s$ | Heat required for $1^\circ\text{C}$ (or $1\text{ K}$) rise ($\text{J/K}$ or $\text{cal/}^\circ\text{C}$) |
| Water equivalent | $W = m_W = \frac{m s}{s_W}$ | Equivalent mass of water; $W = ms$ in CGS ($\text{g}$ or $\text{kg}$) |
| Law of mixture (2 bodies) | $m_1 s_1 (T_1 - T_m) = m_2 s_2 (T_m - T_2)$ | Heat lost equals heat gained at equilibrium $T_m$ |
| Equilibrium temperature (3 bodies) | $T = \frac{m_1 s_1 T_1 + m_2 s_2 T_2 + m_3 s_3 T_3}{m_1 s_1 + m_2 s_2 + m_3 s_3}$ | Equilibrium temperature with no phase change |
| Latent heat | $Q = m L$ | Heat for phase change at constant temperature ($L_f = 80\text{ cal/g}$, $L_v = 540\text{ cal/g}$ for water) |
| Heating curve slope | $\frac{dT}{dt} = \frac{P}{m s}$ | Constant power $P$; $s \propto \frac{1}{\text{Slope}}$ |
| Heating curve plateau | $L = \frac{P \Delta t}{m}$ | Length $\Delta t$ of flat segment is proportional to $L$ |

## Common Mistakes and JEE Traps

1. **Assuming all ice melts or all steam condenses without checking.**
   - **Wrong:** Setting $50 \times 80 + 50(1)(T_f - 0) = 100(1)(20 - T_f)$ and getting a negative $T_f$.
   - **Right:** First compare $Q_{\text{max}}$ available from cooling to $0^\circ\text{C}$ against $Q_{\text{melt}} = m_{\text{ice}} L_f$. If $Q_{\text{max}} < Q_{\text{melt}}$, then $T_f = 0^\circ\text{C}$ and only $x = Q_{\text{max}}/L_f$ melts.

2. **Forgetting the sensible heat of condensed steam (or melted ice).**
   - **Wrong:** Writing heat lost by $m$ grams of steam at $100^\circ\text{C}$ cooling to $80^\circ\text{C}$ as only $m L_v$.
   - **Right:** Steam first condenses to water at $100^\circ\text{C}$ ($m L_v$) and then cools as liquid water from $100^\circ\text{C}$ to $80^\circ\text{C}$ ($m s_{\text{water}} \Delta T$).

3. **Mixing up specific heat and slope on a Temperature-Time graph.**
   - **Wrong:** Thinking a steeper slope on a heating curve means a larger specific heat.
   - **Right:** Since $\text{Slope} = \frac{P}{m s}$, a steeper slope means a **smaller** specific heat ($s \propto \frac{1}{\text{Slope}}$).

4. **Mixing CGS and SI units in the same equation.**
   - **Wrong:** Using $m$ in grams with $s_{\text{water}} = 4200\text{ J/(kg K)}$ or mixing $\text{cal}$ with $\text{J}$.
   - **Right:** Keep every term in consistent units either all CGS ($\text{g}$, $\text{cal}$, $^\circ\text{C}$) or all SI ($\text{kg}$, $\text{J}$, $\text{K}$).

## Quick Check (Try It Yourself)

1. A solid is heated at constant power $P$. In its heating curve, the slope of the solid-heating region $OA$ is steeper than the slope of the liquid-heating region $BC$. Which phase has the larger specific heat capacity?

<details>
<summary>Show Answer & Explanation</summary>

The **liquid** phase has the larger specific heat capacity.

On a temperature-time graph at constant power $P$, the slope of a heating segment is:

$$\text{Slope} = \frac{P}{m s}$$

Because specific heat is inversely proportional to the slope ($s \propto \frac{1}{\text{Slope}}$), a gentler (smaller) slope in region $BC$ corresponds to a larger specific heat capacity $s_L > s_S$.

</details>

2. What is the water equivalent (in grams) of a copper calorimeter of mass $100\text{ g}$ and specific heat $0.1\text{ cal/(g }^\circ\text{C)}$?

<details>
<summary>Show Answer & Explanation</summary>

The water equivalent is **$10\text{ g}$**.

In CGS units where $s_W = 1\text{ cal/(g }^\circ\text{C)}$:

$$W = m s = 100\text{ g} \times 0.1 = 10\text{ g}$$

</details>

3. If $20\text{ g}$ of ice at $0^\circ\text{C}$ is mixed with $40\text{ g}$ of water at $30^\circ\text{C}$, what is the final temperature and composition of the mixture? (Use $L_f = 80\text{ cal/g}$, $s_W = 1\text{ cal/(g }^\circ\text{C)}$.)

<details>
<summary>Show Answer & Explanation</summary>

The final temperature is **$0^\circ\text{C}$**, with **$5\text{ g}$ of ice** and **$55\text{ g}$ of water**.

Heat required to melt all $20\text{ g}$ of ice:

$$Q_{\text{melt}} = 20 \times 80 = 1600\text{ cal}$$

Maximum heat $40\text{ g}$ of water can release cooling from $30^\circ\text{C}$ to $0^\circ\text{C}$:

$$Q_{\text{max}} = 40 \times 1 \times 30 = 1200\text{ cal}$$

Since $1200\text{ cal} < 1600\text{ cal}$, not all ice melts, so $T_f = 0^\circ\text{C}$. The mass of ice that melts is:

$$x = \frac{1200}{80} = 15\text{ g}$$

Remaining ice $= 20 - 15 = 5\text{ g}$, and total water $= 40 + 15 = 55\text{ g}$.

</details>

