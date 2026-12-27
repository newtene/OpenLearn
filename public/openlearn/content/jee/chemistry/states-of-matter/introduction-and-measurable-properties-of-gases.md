## Introduction

Every breath you take, every weather forecast you check, and every bicycle tire you pump depends on the physics of gases. Unlike a rock or a glass of water, a gas has no fixed boundary it expands invisibly to fill whatever space is available. Yet to predict how a gas behaves in a laboratory flask, an industrial reactor, or Earth's atmosphere, we need a way to describe its state using precise, measurable numbers.

Think of a crowded room versus an empty gymnasium. In a solid, people are packed shoulder-to-shoulder and can barely shift in place. In a liquid, they can slide past one another while staying close. In a gas, a handful of people sprint freely across the entire gymnasium, bouncing off the walls. Whether matter sits still like a solid or races around like a gas comes down to a tug-of-war between two opposing tendencies at the molecular level.

**Prerequisites:** Before starting this lesson, you should be comfortable with basic algebraic rearrangement, scientific notation (powers of $10$), and the concept of molar mass ($M$) from basic stoichiometry.

---

## Intermolecular Forces vs. Thermal Energy

Matter broadly exists in three physical states: **solid**, **liquid**, and **gas**. Which state a substance adopts under given conditions is determined by the balance between two opposing tendencies among its particles:

1. **Intermolecular forces**, which are forces of attraction and repulsion between atoms or molecules.
2. **Thermal energy**, which drives the random motion of those particles.

### Attractive and Repulsive Intermolecular Forces

When molecules are separated by typical molecular distances, they experience attractive forces known as **van der Waals forces**. These attractive intermolecular forces include:

- **Dispersion forces**
- **Dipole-dipole forces**
- **Dipole-induced forces**

However, molecules cannot be pushed arbitrarily close together. When two molecules are brought very close, they exert **short-range repulsive forces** on each other. The magnitude of this repulsion rises very rapidly as the distance separating the molecules decreases.

This rapid rise in repulsion explains why **liquids and solids are hard to compress**: in both states, the molecules are already in close contact, so trying to push them closer together causes repulsive interactions to increase sharply and resist further compression.

### Thermal Energy and Thermal Motion

**Thermal energy** is the energy of a body arising from the motion of its atoms or molecules. It is directly proportional to the temperature of the substance and serves as a measure of the average kinetic energy of the particles. Because thermal energy drives particle movement, this random movement of particles is called **thermal motion**.

```mermaid
flowchart LR
    A["Intermolecular Forces (van der Waals)"] -->|"Pull molecules together"| C{"Balance Determines State"}
    B["Thermal Energy (Thermal Motion)"] -->|"Push molecules apart"| C
    C -->|"Forces >> Thermal Energy"| D["Solid"]
    C -->|"Comparable"| E["Liquid"]
    C -->|"Thermal Energy >> Forces"| F["Gas"]
```

In short, intermolecular forces tend to keep molecules together, whereas thermal energy tends to keep them apart. The three states of matter arise directly from the balance between these two competing effects.

---

## General Characteristics of Solids, Liquids, and Gases

Because the balance between intermolecular forces and thermal energy differs in each state, solids, liquids, and gases exhibit distinct macroscopic properties. Notice how their melting and boiling points relative to room temperature also reflect how strongly their particles are held together.

![Comparison of particle arrangement in solid, liquid, and gas states](content/jee/chemistry/some-basic-concepts-of-chemistry/assets/states-of-matter.webp)
*Figure: Particle spacing and motion in the solid, liquid, and gaseous states of matter.*

| Property | Solids | Liquids | Gases |
| :--- | :--- | :--- | :--- |
| **Rigidity** | Rigid | Not rigid (fluid) | Not rigid (fluid) |
| **Compressibility** | Incompressible | Almost incompressible (less incompressible than solids) | Highly compressible by applying pressure |
| **Shape** | Fixed shape | No fixed shape (takes container's shape) | No fixed shape |
| **Volume** | Definite volume | Fixed volume | No fixed volume (fills container of any size and shape completely) |
| **Melting & Boiling Points (vs. Room Temp.)** | Both melting and boiling points are above room temperature | Melting point is below room temperature; boiling point is above room temperature (under normal conditions) | Both melting and boiling points are below room temperature |
| **Density** | High | Lower than solids, but much higher than gases | Generally low |
| **Diffusion** | Negligible | Slow compared to gases | Diffuse into each other rapidly |

---

## Measurable Properties of Gases

Because gases have no fixed shape or volume and respond dramatically to changes in their surroundings, their state is described fully in terms of four measurable properties:

1. **Amount of the gas** ($m$ or $n$)
2. **Volume** ($V$)
3. **Temperature** ($T$)
4. **Pressure** ($P$)

### 1. Amount of the Gas

You cannot simply place a gas on a weighing pan by itself because it will escape into the room. Instead, you weigh the closed container holding the gas, remove the gas, and weigh the empty container again. The difference between the two readings gives the mass of the gas:

$$
m = m_{\text{filled}} - m_{\text{empty}}
$$

Here, $m$ is the mass of the gas, typically expressed in grams ($\text{g}$) or kilograms ($\text{kg}$).

In chemistry, we often need the **number of moles** ($n$) rather than just the mass. Dividing the mass in grams by the molar mass ($M$) gives the number of moles:

$$
n = \frac{m}{M}
$$

### 2. Gas Volume

Since a gas expands to occupy the entire space available to it, measuring the volume of a gas only requires measuring the internal volume of the container confining it.

Volume is commonly expressed in **litres** ($\text{L}$), **millilitres** ($\text{mL}$), **cubic centimetres** ($\text{cm}^3$), or **cubic metres** ($\text{m}^3$). Because JEE problems frequently mix these units, you should be fluent in converting between them:

- $1\text{ mL} = 1\text{ cc} = 1\text{ cm}^3$
- $1\text{ L} = 1000\text{ mL} = 1\text{ dm}^3 = 10^{-3}\text{ m}^3$
- $1\text{ m}^3 = 10^3\text{ dm}^3 = 10^6\text{ cm}^3 = 10^6\text{ mL} = 10^3\text{ L}$

### 3. Temperature

Gases expand when temperature increases. In everyday life and laboratory thermometers, temperature is measured in **degrees Celsius** ($^\circ\text{C}$, also called degree centigrade) or **degrees Fahrenheit** ($^\circ\text{F}$).

![Comparison of Celsius, Kelvin, and Fahrenheit temperature scales](assets/temperature-scales.webp)
*Figure: Comparison of the Celsius, Kelvin, and Fahrenheit temperature scales.*

However, the **SI unit** of temperature is the **kelvin** ($\text{K}$), also known as the absolute degree. Gas-law calculations require absolute temperature in kelvin, which shifts the Celsius scale so that $-273^\circ\text{C}$ corresponds to $0\text{ K}$:

$$
K = ^\circ\text{C} + 273
$$

To convert between the Celsius and Fahrenheit scales, use the linear relation:

$$
\frac{^\circ\text{C}}{5} = \frac{^\circ\text{F} - 32}{9}
$$

### 4. Pressure

Gas molecules are in continuous random motion and collide with the walls of their container. **Pressure** ($P$) is defined as the force exerted by the gas per unit area of the container walls in all directions:

$$
P = \frac{F}{A}
$$

#### Atmospheric Pressure and the Barometer

The pressure exerted by the atmosphere on Earth's surface at sea level is called **atmospheric pressure**, commonly expressed in atmospheres ($\text{atm}$). A **barometer** measures atmospheric pressure by balancing the weight of a vertical column of mercury ($\text{Hg}$) in an inverted tube against the external atmospheric pressure pushing on the mercury surface in a trough.

![Schematic diagram of a simple mercury barometer](assets/mercury-barometer.webp)
*Figure: A simple mercury barometer showing the vertical mercury column balanced by atmospheric pressure.*

Let us derive the formula for the pressure exerted by a liquid column of height $h$, density $\rho$, and cross-sectional area $A$ under acceleration due to gravity $g$:

1. Start with the definition of pressure:

$$
P = \frac{F}{A}
$$

2. The downward force is the weight of the liquid column, $F = m \times g$:

$$
P = \frac{m \times g}{A}
$$

3. Express mass as volume times density ($m = V \times \rho$):

$$
P = \frac{V \times \rho \times g}{A}
$$

4. For a uniform vertical column of height $h$ and cross-sectional area $A$, the volume is $V = A \times h$. Substituting this in:

$$
P = \frac{A \times h \times \rho \times g}{A}
$$

5. Notice that the cross-sectional area $A$ cancels out completely:

$$
P = h\rho g
$$

#### Why Tube Cross-Sectional Area Does Not Matter

Because $A$ cancels out in $P = h\rho g$, **pressure does not depend on the cross-sectional area of the barometer tube** it depends only on the vertical height $h$ of the mercury column (for a given fluid density $\rho$ and gravity $g$). Intuitively, if you double the cross-sectional area of the tube, the volume of mercury doubles and its mass doubles, but that doubled weight now rests on twice the area, so the force per unit area remains identical.

#### Pressure Unit Conversions

At sea level, standard atmospheric pressure supports a mercury column of vertical height $76\text{ cm}$ ($760\text{ mm}$). All standard pressure units are tied together by the following equivalences:

$$
1\text{ atm} = 1.013\text{ bar} = 1.013 \times 10^5\text{ N/m}^2 = 1.013 \times 10^5\text{ Pa}
$$

$$
1\text{ atm} = 76\text{ cm of Hg} = 760\text{ mm of Hg} = 760\text{ torr}
$$

---

## Worked Examples

### Example 1: Mass and Moles of a Gas Sample

An evacuated steel cylinder has a mass of $4.20\text{ kg}$. When filled with carbon dioxide ($\text{CO}_2$, molar mass $M = 44\text{ g mol}^{-1}$), the total mass of the cylinder is $4.31\text{ kg}$. Calculate the mass of $\text{CO}_2$ in grams and the number of moles of $\text{CO}_2$ inside the cylinder.

**Idea / Strategy:** Find the mass of the gas by subtracting the empty container mass from the filled container mass, convert to grams, and divide by the molar mass to get moles.

1. Convert both masses to grams:
   - $m_{\text{empty}} = 4.20\text{ kg} = 4200\text{ g}$
   - $m_{\text{filled}} = 4.31\text{ kg} = 4310\text{ g}$

2. Calculate the mass of the gas:

$$
m = m_{\text{filled}} - m_{\text{empty}} = 4310\text{ g} - 4200\text{ g} = 110\text{ g}
$$

3. Calculate the number of moles of $\text{CO}_2$:

$$
n = \frac{m}{M} = \frac{110\text{ g}}{44\text{ g mol}^{-1}} = 2.5\text{ mol}
$$

**Answer:** The cylinder contains $110\text{ g}$ ($2.5\text{ mol}$) of $\text{CO}_2$.

---

### Example 2: Converting Gas Volume Across Units

A rigid reaction vessel has an internal volume of $0.025\text{ m}^3$. Express the volume of a gas confined in this vessel in:
(a) litres ($\text{L}$) and cubic decimetres ($\text{dm}^3$)
(b) millilitres ($\text{mL}$) and cubic centimetres ($\text{cm}^3$)

**Idea / Strategy:** Since a gas fills its container completely, the gas volume equals $0.025\text{ m}^3$. Use $1\text{ m}^3 = 10^3\text{ L} = 10^3\text{ dm}^3 = 10^6\text{ cm}^3 = 10^6\text{ mL}$.

1. For litres and cubic decimetres:

$$
V = 0.025\text{ m}^3 \times \frac{10^3\text{ L}}{1\text{ m}^3} = 25\text{ L}
$$

Since $1\text{ L} = 1\text{ dm}^3$, this is also $25\text{ dm}^3$.

2. For millilitres and cubic centimetres:

$$
V = 0.025\text{ m}^3 \times \frac{10^6\text{ cm}^3}{1\text{ m}^3} = 2.5 \times 10^4\text{ cm}^3
$$

Since $1\text{ mL} = 1\text{ cm}^3$, this is also $2.5 \times 10^4\text{ mL}$.

**Answer:** (a) $25\text{ L} = 25\text{ dm}^3$; (b) $2.5 \times 10^4\text{ mL} = 2.5 \times 10^4\text{ cm}^3$.

---

### Example 3: Temperature Scale Conversions

A thermometer reads $98.6^\circ\text{F}$. Convert this temperature to the Celsius ($^\circ\text{C}$) scale and the Kelvin ($\text{K}$) scale.

**Idea / Strategy:** First convert $^\circ\text{F}$ to $^\circ\text{C}$ using $\frac{^\circ\text{C}}{5} = \frac{^\circ\text{F} - 32}{9}$, then add $273$ to obtain the absolute temperature in kelvin.

1. Substitute $^\circ\text{F} = 98.6$ into the Celsius-Fahrenheit relation:

$$
\frac{^\circ\text{C}}{5} = \frac{98.6 - 32}{9} = \frac{66.6}{9} = 7.4
$$

2. Solve for $^\circ\text{C}$:

$$
^\circ\text{C} = 5 \times 7.4 = 37^\circ\text{C}
$$

3. Convert to kelvin:

$$
K = 37 + 273 = 310\text{ K}
$$

**Answer:** $98.6^\circ\text{F} = 37^\circ\text{C} = 310\text{ K}$.

---

### Example 4: Barometer Column Height and Pressure Units

A mercury barometer at sea level records an atmospheric pressure of $76\text{ cm of Hg}$.
(a) If water (density $\rho_w = 1\text{ g cm}^{-3}$) were used instead of mercury (density $\rho_{\text{Hg}} = 13.6\text{ g cm}^{-3}$) in the barometer tube, what vertical height of water would be needed to balance the same atmospheric pressure?
(b) Express $76\text{ cm of Hg}$ in $\text{torr}$ and in pascals ($\text{Pa}$).

**Idea / Strategy:** Equate the hydrostatic pressure $h\rho g$ of the water column to that of the mercury column, noting that $g$ cancels out. Then use standard pressure equivalences for part (b).

1. Equate the pressures of the two liquid columns:

$$
P_{\text{water}} = P_{\text{Hg}}
$$

$$
h_w \rho_w g = h_{\text{Hg}} \rho_{\text{Hg}} g
$$

2. Cancel $g$ from both sides and substitute the given values:

$$
h_w \times 1\text{ g cm}^{-3} = 76\text{ cm} \times 13.6\text{ g cm}^{-3}
$$

$$
h_w = 1033.6\text{ cm} = 10.336\text{ m}
$$

3. Convert $76\text{ cm of Hg}$ to $\text{torr}$ and $\text{Pa}$:

$$
76\text{ cm of Hg} = 1\text{ atm} = 760\text{ torr} = 1.013 \times 10^5\text{ Pa}
$$

**Answer:** (a) $1033.6\text{ cm}$ ($10.336\text{ m}$) of water; (b) $760\text{ torr}$ and $1.013 \times 10^5\text{ Pa}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Mass of gas** | $m = m_{\text{filled}} - m_{\text{empty}}$ | Mass in $\text{g}$ or $\text{kg}$ |
| **Moles of gas** | $n = \frac{m}{M}$ | $m$ in $\text{g}$, $M$ = molar mass ($\text{g mol}^{-1}$) |
| **Volume conversions** | $1\text{ L} = 1000\text{ mL} = 1\text{ dm}^3 = 10^{-3}\text{ m}^3$ | $1\text{ mL} = 1\text{ cc} = 1\text{ cm}^3$; $1\text{ m}^3 = 10^6\text{ cm}^3$ |
| **Kelvin temperature** | $K = ^\circ\text{C} + 273$ | $\text{K}$ = SI unit (absolute temperature) |
| **Celsius–Fahrenheit** | $\frac{^\circ\text{C}}{5} = \frac{^\circ\text{F} - 32}{9}$ | Converts between $^\circ\text{C}$ and $^\circ\text{F}$ |
| **Pressure definition** | $P = \frac{F}{A}$ | Force per unit area ($\text{N/m}^2$ or $\text{Pa}$) |
| **Fluid column pressure** | $P = h\rho g$ | $h$ = vertical height, $\rho$ = density, $g$ = gravity |
| **Pressure equivalences** | $1\text{ atm} = 1.013\text{ bar} = 1.013 \times 10^5\text{ Pa}$ | Also $= 76\text{ cm of Hg} = 760\text{ mm of Hg} = 760\text{ torr}$ |

---

## Common Mistakes and JEE Traps

1. **Using $^\circ\text{C}$ instead of $\text{K}$, or mixing up $1\text{ atm}$ and $1\text{ bar}$:**
   - *Wrong:* Assuming $1\text{ atm} = 1\text{ bar}$ or $1\text{ bar} = 1.013 \times 10^5\text{ Pa}$.
   - *Right:* $1\text{ atm} = 1.013\text{ bar} = 1.013 \times 10^5\text{ Pa}$, whereas $1\text{ bar} = 10^5\text{ Pa}$ (slightly less than $1\text{ atm}$).

2. **Thinking a wider barometer tube lowers the mercury height:**
   - *Wrong:* Assuming that doubling the cross-sectional area $A$ halves the height $h$ because the same atmospheric pressure supports the column.
   - *Right:* In $P = h\rho g$, the cross-sectional area $A$ cancels out. A wider tube holds more mercury, but its weight is spread over a proportionally larger area, so the vertical height $h$ remains unchanged.

3. **Confusing $\text{dm}^3$ with $\text{cm}^3$ or $\text{m}^3$:**
   - *Wrong:* Writing $1\text{ m}^3 = 10^3\text{ cm}^3$ or $1\text{ L} = 1\text{ cm}^3$.
   - *Right:* $1\text{ L} = 1\text{ dm}^3 = 1000\text{ cm}^3 = 1000\text{ mL}$, and $1\text{ m}^3 = 10^3\text{ L} = 10^6\text{ cm}^3$.

---

## Quick Check (Try It Yourself)

1. Convert $25^\circ\text{C}$ into kelvin ($\text{K}$) and degrees Fahrenheit ($^\circ\text{F}$).

<details>
<summary>Show Answer & Explanation</summary>

1. Convert to kelvin:

$$
K = 25 + 273 = 298\text{ K}
$$

2. Convert to Fahrenheit:

$$
\frac{25}{5} = \frac{^\circ\text{F} - 32}{9} \implies 5 = \frac{^\circ\text{F} - 32}{9} \implies ^\circ\text{F} - 32 = 45 \implies ^\circ\text{F} = 77^\circ\text{F}
$$

</details>

2. A gas sample is confined in a $500\text{ mL}$ flask. Express its volume in $\text{dm}^3$ and in $\text{m}^3$.

<details>
<summary>Show Answer & Explanation</summary>

Since $1\text{ L} = 1000\text{ mL} = 1\text{ dm}^3 = 10^{-3}\text{ m}^3$:

$$
500\text{ mL} = 0.5\text{ L} = 0.5\text{ dm}^3
$$

$$
0.5\text{ dm}^3 = 0.5 \times 10^{-3}\text{ m}^3 = 5 \times 10^{-4}\text{ m}^3
$$

</details>

3. A gas exerts a pressure of $380\text{ torr}$. Express this pressure in $\text{atm}$ and in $\text{bar}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $1\text{ atm} = 760\text{ torr} = 1.013\text{ bar}$:

$$
P = \frac{380\text{ torr}}{760\text{ torr atm}^{-1}} = 0.5\text{ atm}
$$

$$
P = 0.5\text{ atm} \times 1.013\text{ bar atm}^{-1} = 0.5065\text{ bar}
$$

</details>

