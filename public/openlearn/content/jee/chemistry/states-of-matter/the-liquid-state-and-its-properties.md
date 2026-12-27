## Introduction

Why does water bead up on a freshly waxed car, rise up a narrow paper towel, boil faster on a mountain peak, and pour much more easily than honey? All of these everyday phenomena come down to the **liquid state** a fascinating middle ground between the rigid order of solids and the chaotic freedom of gases.

Imagine a crowded subway platform where people are packed closely together. Unlike passengers seated in assigned auditorium chairs (a **solid**), people on the platform can slide past one another and rearrange to fit the shape of the room. Yet unlike runners sprinting across an open field (a **gas**), they are still shoulder-to-shoulder and cannot easily be squeezed into a smaller space. Liquids behave in much the same way: their molecules are held close together by **intermolecular attractive forces** (cohesive forces), while their **thermal energy** gives them just enough motion to flow.

Before starting this lesson, you should be comfortable with:
- Basic ideas of **kinetic energy** and **temperature** (higher temperature means faster-moving molecules).
- The **ideal gas equation** ($PV = nRT$) and **intermolecular forces** (such as van der Waals forces and hydrogen bonding).

---

## General Characteristics of Liquids

Because liquids sit between solids and gases, they combine **fluidity** (like gases) with **near-incompressibility** (like solids). Five core properties define the liquid state:

### 1. Shape

Liquids have **no fixed shape** of their own; they take the shape of the container they are placed in. Although liquid molecules are mobile, they do not expand to fill the entire container like gases they remain confined to the lower part of the vessel under gravity.

### 2. Definite Volume

Liquids have a **definite volume**. Their molecules are closely packed and held together by strong cohesive forces, preventing them from flying apart freely.

### 3. High Density

Because molecules in a liquid are packed much more tightly than in a gas, liquids have **much higher densities than gases** (though generally slightly lower than solids). For example, at $100^\circ\text{C}$ and $1\text{ atm}$, liquid water has a density of $0.958\text{ g mL}^{-1}$. Under the exact same temperature and pressure, water vapour calculated from the ideal gas law $d = \frac{MP}{RT}$ has a density of only $0.000588\text{ g mL}^{-1}$. Liquid water is over $1600$ times denser than steam at the same conditions!

### 4. Low Compressibility

In a liquid, molecules are already in close contact. If you try to push them closer together by applying pressure, repulsive forces rise sharply, so the volume decreases very little. Thus, liquids are **relatively incompressible** compared to gases (though slightly less incompressible than solids).

### 5. Slow Diffusion

When two miscible liquids are placed together, they mix slowly as molecules of one liquid wander into the other. Because the free space between molecules is small and molecular speeds are much lower than in gases, **liquids diffuse much more slowly than gases**.

---

## Evaporation and Factors Affecting It

Leave a saucer of water on a table and it eventually disappears, even without heating it to boiling. This spontaneous conversion of a liquid into vapour on standing is called **evaporation**.

Why does evaporation happen below the boiling point? At any given temperature, not every molecule in a liquid moves at the exact same speed. While the *average* kinetic energy is fixed by the temperature, individual molecules have a spread of energies: some move slowly, some at intermediate speeds, and a few move very fast. When a fast-moving molecule near the **surface** has enough kinetic energy to overcome the inward pull of its neighbours, it breaks free into the air.

Four key factors control how fast a liquid evaporates:

1. **Nature of the Liquid (Intermolecular Forces):** Liquids with weaker intermolecular (cohesive) forces evaporate faster because less energy is needed for surface molecules to escape. For example, diethyl ether evaporates faster than ethyl alcohol, which evaporates faster than water. Increasing the extent of hydrogen bonding strengthens intermolecular forces in the following orders:
   - $\text{Ether} < \text{Alcohol} < \text{Water}$
   - $\text{Alcohol} < \text{Glycol} < \text{Glycerol}$
2. **Surface Area:** Evaporation is a **surface phenomenon**. A larger exposed surface area gives more molecules a chance to be at the boundary and escape, increasing the rate of evaporation.
3. **Temperature:** Raising the temperature increases the average kinetic energy of the molecules, so a larger fraction of surface molecules can overcome attractive forces and escape. Thus, evaporation rate increases with temperature.
4. **Flow of Air Current Over the Surface:** Moving air sweeps away vapour molecules that have just escaped from the surface, preventing them from bouncing back into the liquid. This increases the rate of evaporation in an open vessel.

---

## Heat of Vaporisation and Heat of Condensation

Breaking intermolecular attractions to turn a liquid into a gas requires energy. The quantity of heat required to evaporate a unit mass of a given liquid at constant temperature is called the **heat of vaporisation**.

- Liquids with stronger intermolecular forces have a **higher heat of vaporisation**.
- As temperature rises, molecules already have more thermal energy and the liquid becomes less dense, so the heat of vaporisation **decreases with increasing temperature**.
- At the **critical temperature** ($T_C$), the distinction between liquid and gas disappears, and the heat of vaporisation becomes **zero**.

When the reverse process happens vapour condenses back into a liquid heat is released. This is called the **heat of condensation**, and at the same temperature, it is **numerically equal** to the heat of vaporisation.

---

## Vapour Pressure and Equilibrium

Now imagine placing a liquid inside a **closed** container instead of an open dish. At first, molecules evaporate from the surface into the empty space above. Since they cannot escape the container, they bounce off the walls and occasionally strike the liquid surface, getting trapped again a process called **condensation**.

```mermaid
flowchart LR
    A[Liquid Molecules] -->|Evaporation| B[Vapour Molecules]
    B -->|Condensation| A
    B -->|At Equilibrium| C[Rate of Evaporation = Rate of Condensation]
```

As more molecules enter the vapour phase, the rate of condensation rises until it matches the rate of evaporation. At this point, the system reaches **dynamic equilibrium**, and the concentration of vapour molecules remains constant.

The pressure exerted by the vapour in equilibrium with its liquid at a given temperature is called the **vapour pressure**. Assuming ideal behaviour for the vapour, we can express this pressure using the ideal gas equation:

$$
P = \frac{n}{V}RT = CRT
$$

where $P$ is the vapour pressure, $C = \frac{n}{V}$ is the molar concentration of the vapour (in $\text{mol L}^{-1}$), $R$ is the gas constant, and $T$ is the absolute temperature (in $\text{K}$).

### Vapour Pressure Curves and Volatile Liquids

Because raising the temperature increases the rate of evaporation and decreases the rate of condensation, **vapour pressure always increases with temperature**. At any given temperature, different liquids have different vapour pressures because their cohesive forces differ. Liquids that vaporise easily have weak cohesive forces and relatively high vapour pressures; these are called **volatile liquids**.

![Log-linear chart of vapour pressure versus temperature for various liquids](assets/vapor-pressure-chart.webp)
*Figure: Vapour pressure curves showing how vapour pressure increases with temperature and how more volatile liquids reach atmospheric pressure at lower temperatures.*

The table below compares the vapour pressures (in $\text{mm Hg}$) of water, ethyl alcohol, and diethyl ether across temperatures:

| Substance | $0^\circ\text{C}$ | $20^\circ\text{C}$ | $40^\circ\text{C}$ | $80^\circ\text{C}$ | $100^\circ\text{C}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Water** | $4.6$ | $17.5$ | $55.0$ | $355.5$ | $760.3$ |
| **Ethyl alcohol** | $12.2$ | $43.9$ |   | $812.6$ | $1693.3$ |
| **Diethyl ether** | $185.3$ | $442.2$ | $921.1$ | $2993.6$ | $4859.4$ |

### The Clausius-Clapeyron Equation

If you know the vapour pressure $P_1$ of a liquid at temperature $T_1$ and its molar heat of vaporisation $\Delta H$, you can predict its vapour pressure $P_2$ at another temperature $T_2$ using the **Clausius-Clapeyron equation**:

$$
\log\left(\frac{P_2}{P_1}\right) = \frac{\Delta H}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

Here, $\Delta H$ is the latent heat (molar enthalpy) of vaporisation, $R$ is the molar gas constant, and $T_1, T_2$ are in kelvin ($\text{K}$).

---

## Boiling Point and External Pressure

When you heat a liquid in an open vessel, its vapour pressure climbs steadily. Eventually, the vapour pressure becomes equal to the **external atmospheric pressure** pushing down on the liquid surface. At this temperature, bubbles of vapour can form *inside* the bulk of the liquid, rise to the surface, and burst. This process is **boiling**, and the temperature at which it occurs is the **boiling point**.

- During boiling, the **temperature remains constant** until all the liquid has vaporised. Heat must still be supplied continuously because high-energy molecules are constantly leaving the liquid as vapour.
- The **normal boiling point** is the temperature at which a liquid's vapour pressure equals exactly $1\text{ atm}$ ($760\text{ mm Hg}$). From the vapour pressure behaviour of the three liquids above:
  - **Diethyl ether:** $34.6^\circ\text{C}$
  - **Ethyl alcohol:** $78.5^\circ\text{C}$
  - **Water:** $100^\circ\text{C}$

### Effect of External Pressure and Altitude

Because boiling happens when vapour pressure matches external pressure, changing the external pressure changes the boiling point:
- **Higher external pressure** ($> 1\text{ atm}$): The liquid must be heated to a higher temperature for its vapour pressure to match the higher external pressure, so the boiling point **increases**.
- **Lower external pressure** ($< 1\text{ atm}$): At **high altitudes**, atmospheric pressure is below $760\text{ mm Hg}$, so water boils at a temperature **below $100^\circ\text{C}$**.

### Evaporation vs. Boiling

Although both processes convert a liquid into vapour, they differ in important ways:

| Feature | Evaporation | Boiling |
| :--- | :--- | :--- |
| **Temperature** | Takes place spontaneously at **all temperatures**. | Occurs only at a **specific temperature** where vapour pressure equals atmospheric pressure. |
| **Where it occurs** | **Surface phenomenon** (occurs only at the liquid surface). | **Bulk phenomenon** (bubbles form below the surface throughout the liquid). |

Notice an important consequence: **boiling does not occur when a liquid is heated in a closed vessel**, because the trapped vapour raises the internal pressure continuously, preventing the vapour pressure from ever overcoming a fixed open-air external pressure to form free-bursting bubbles.

---

## Freezing Point and Heat of Fusion

When a liquid is cooled, its molecules lose kinetic energy and slow down. Eventually, intermolecular attractive forces become strong enough to lock the molecules in place and stop rotational motion the solid begins to form.

- **Freezing point:** The temperature at which the vapour pressures of the solid and liquid forms of a substance become equal. It is identical to the **melting point** of the solid.
- **Normal freezing point:** The temperature at which the liquid and solid forms are in equilibrium under a pressure of $1\text{ atm}$.
- **Heat of fusion:** The amount of heat that must be removed to freeze a unit mass of the liquid at its freezing point.
- **Effect of pressure:** Increasing external pressure causes the freezing point of some liquids to rise and others to fall. However, because both solids and liquids are almost incompressible, the **effect of pressure on the freezing point is very small**.

---

## Surface Tension

Think of a molecule deep inside a glass of water versus one sitting right at the top surface. Inside the bulk liquid, a molecule is surrounded on all sides by neighbours, so the attractive pulls cancel out and the **net force on it is zero**. At the surface, however, there are no liquid molecules above only below and to the sides. This **unbalanced inward pull** draws surface molecules toward the interior and forces the liquid to **minimize its surface area**.

![Cross-sectional diagram of surface tension forces supporting an object on water](assets/surface-tension-diagram.webp)
*Figure: Cross-section illustrating how surface tension pulls along the depressed liquid surface to support a lightweight object without it sinking.*

**Surface tension** is a measure of this inward force acting downwards, perpendicular to the surface plane. Formally, it is defined as the **force acting on the surface at right angles to any line of unit length**. Its CGS unit is $\text{dyne cm}^{-1}$.

### Factors Affecting Surface Tension

- **Temperature:** As temperature increases, molecules move faster and intermolecular attractive forces weaken. Therefore, **surface tension decreases with increasing temperature**.
- **Additives:** Adding chemicals such as **soaps, detergents, alcohol, or camphor** lowers the surface tension of water.

### Everyday Phenomena Explained by Surface Tension

1. **Spherical droplets:** Because surface tension tries to minimize surface area, and a **sphere** has the smallest surface area for a given volume, small liquid droplets naturally pull themselves into spheres.
2. **Insects walking on water:** Surface tension makes the top layer of water behave like a stretched elastic membrane, supporting lightweight insects without letting them sink.
3. **Cleaning action of soaps and detergents:** By lowering the surface tension of water, soap and detergent solutions can penetrate tiny fabric fibres, surround greasy dirt particles, and wash them away.

### Capillary Action and Surface Energy

4. **Capillary action:** The tendency of a liquid to rise into narrow pores and tiny openings (such as narrow glass tubes or plant vessels) is driven by surface tension.
5. **Surface energy:** Increasing or extending the surface area of a liquid requires work against the inward molecular pull. The **work required to increase the surface area by unit area** is called **surface energy**, measured in $\text{erg cm}^{-2}$ (CGS) or $\text{J m}^{-2}$ (SI).

![Diagram of capillary rise and meniscus formation in narrow tubes](assets/capillary-action.webp)
*Figure: Capillary action in narrow tubes driven by surface tension and meniscus curvature.*

---

## Viscosity and Laminar Flow

Pour water and honey side by side and you immediately see **viscosity** in action. Viscosity is a liquid's **resistance to flow**, caused by internal friction between adjacent layers of fluid as they slip past one another. Strong intermolecular forces such as **hydrogen bonding** and **van der Waals forces** hold molecules together and resist this sliding, producing high viscosity.

![Diagram showing laminar flow layers with a velocity gradient between surfaces](assets/laminar-shear-flow.webp)
*Figure: Laminar flow showing fluid layers sliding past one another with a regular gradation of velocity.*

### Laminar Flow and Velocity Gradient

When a liquid flows smoothly over a fixed flat surface, the layer in direct contact with the surface is stationary. Each layer above moves faster than the one below it, creating a regular gradation of speed called **laminar flow**. If you pick any middle layer, the faster layer above it tries to accelerate it, while the slower layer below it tries to drag it back.

If the velocity changes by $du$ across a perpendicular distance $dz$ between two layers, the **velocity gradient** is $\frac{du}{dz}$. Maintaining this steady flow requires a tangential force $F$ that is proportional to both the contact area $A$ between the layers and the velocity gradient:

$$
F \propto A \quad \text{and} \quad F \propto \frac{du}{dz}
$$

Combining both proportionalities gives Newton's law of viscosity:

$$
F = \eta A \frac{du}{dz}
$$

Here, $\eta$ (eta) is the **coefficient of viscosity**, defined as the tangential force required per unit area when the velocity gradient is unity ($A = 1$, $\frac{du}{dz} = 1$).

### Units of Coefficient of Viscosity

- **SI unit:** $\text{N s m}^{-2} = \text{Pa s} = \text{kg m}^{-1}\text{ s}^{-1}$
- **CGS unit:** $\text{poise}$ (named after Jean Louis Poiseuille), where:

$$
1\text{ poise} = 1\text{ g cm}^{-1}\text{ s}^{-1} = 10^{-1}\text{ kg m}^{-1}\text{ s}^{-1}
$$

### Effect of Temperature and the Example of Glass

- **Temperature:** As temperature rises, molecules gain higher kinetic energy and can overcome intermolecular attractions more easily to slip past one another. Thus, **the viscosity of a liquid decreases as temperature increases**.
- **Glass as an extremely viscous liquid:** Glass is actually an extremely viscous liquid rather than a true crystalline solid. Its flow is so slow that it feels solid, yet over many decades, windowpanes in old buildings can become slightly thicker at the bottom than at the top.

---

## Progressive Worked Examples

### Example 1: Comparing Liquid and Vapour Concentration Using $P = CRT$

At $100^\circ\text{C}$ ($373.15\text{ K}$) and $1\text{ atm}$ pressure, calculate the molar concentration $C$ of water vapour in equilibrium with liquid water, and verify its density in $\text{g mL}^{-1}$ (given molar mass of water $M = 18.015\text{ g mol}^{-1}$ and $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$).

**Idea / Strategy:** Use the ideal-gas form of vapour pressure $P = CRT$ to find the molar concentration $C$ in $\text{mol L}^{-1}$, then convert molar concentration to mass per millilitre to compare with liquid water ($0.958\text{ g mL}^{-1}$).

**Step 1:** Rearrange $P = CRT$ to solve for $C$:

$$
C = \frac{P}{RT} = \frac{1\text{ atm}}{0.0821\text{ L atm mol}^{-1}\text{ K}^{-1} \times 373.15\text{ K}} = 0.03264\text{ mol L}^{-1}
$$

**Step 2:** Convert molar concentration to density in $\text{g mL}^{-1}$ (since $1\text{ L} = 1000\text{ mL}$):

$$
d_{\text{vapour}} = \frac{C \times M}{1000\text{ mL L}^{-1}} = \frac{0.03264\text{ mol L}^{-1} \times 18.015\text{ g mol}^{-1}}{1000\text{ mL L}^{-1}} = 0.000588\text{ g mL}^{-1}
$$

**Step 3:** Compare with liquid water ($0.958\text{ g mL}^{-1}$):

$$
\frac{d_{\text{liquid}}}{d_{\text{vapour}}} = \frac{0.958}{0.000588} \approx 1629
$$

Liquid water is about $1629$ times denser than water vapour at $100^\circ\text{C}$ and $1\text{ atm}$, showing how tightly packed liquid molecules are.

---

### Example 2: Force in Laminar Flow and Unit Conversion

A liquid with a coefficient of viscosity $\eta = 10\text{ poise}$ flows in laminar layers over a flat plate of contact area $A = 0.02\text{ m}^2$. If the velocity increases by $0.5\text{ m s}^{-1}$ over a vertical separation of $2\text{ mm}$ ($0.002\text{ m}$), calculate the tangential force $F$ required to maintain the flow.

**Idea / Strategy:** First convert $\eta$ from CGS units ($\text{poise}$) to SI units ($\text{kg m}^{-1}\text{ s}^{-1}$ or $\text{Pa s}$), compute the velocity gradient $\frac{du}{dz}$, and apply $F = \eta A \frac{du}{dz}$.

**Step 1:** Convert $\eta$ to SI units using $1\text{ poise} = 10^{-1}\text{ kg m}^{-1}\text{ s}^{-1}$:

$$
\eta = 10\text{ poise} = 10 \times 10^{-1}\text{ kg m}^{-1}\text{ s}^{-1} = 1.0\text{ N s m}^{-2}
$$

**Step 2:** Calculate the velocity gradient $\frac{du}{dz}$:

$$
\frac{du}{dz} = \frac{0.5\text{ m s}^{-1}}{0.002\text{ m}} = 250\text{ s}^{-1}
$$

**Step 3:** Substitute into $F = \eta A \frac{du}{dz}$:

$$
F = (1.0\text{ N s m}^{-2})(0.02\text{ m}^2)(250\text{ s}^{-1}) = 5.0\text{ N}
$$

A tangential force of $5.0\text{ N}$ is required to maintain this laminar velocity gradient.

---

### Example 3: Finding Heat of Vaporisation Using the Clausius-Clapeyron Equation

From the vapour pressure table, water has a vapour pressure of $355.5\text{ mm Hg}$ at $80^\circ\text{C}$ and $760.3\text{ mm Hg}$ at $100^\circ\text{C}$. Estimate the molar heat of vaporisation $\Delta H$ of water (use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

**Idea / Strategy:** Convert both temperatures to kelvin, substitute $(T_1, P_1)$ and $(T_2, P_2)$ into the Clausius-Clapeyron equation, and solve for $\Delta H$.

**Step 1:** Convert temperatures to kelvin:

$$
T_1 = 80 + 273 = 353\text{ K}, \qquad T_2 = 100 + 273 = 373\text{ K}
$$

**Step 2:** Compute $\log\left(\frac{P_2}{P_1}\right)$ and $\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$:

$$
\log\left(\frac{760.3}{355.5}\right) = \log(2.1387) = 0.33015
$$

$$
\frac{1}{353} - \frac{1}{373} = \frac{373 - 353}{353 \times 373} = \frac{20}{131669} = 1.5190 \times 10^{-4}\text{ K}^{-1}
$$

**Step 3:** Substitute into the Clausius-Clapeyron equation and solve for $\Delta H$:

$$
0.33015 = \frac{\Delta H}{2.303 \times 8.314\text{ J mol}^{-1}\text{ K}^{-1}} \times (1.5190 \times 10^{-4}\text{ K}^{-1})
$$

$$
\Delta H = \frac{0.33015 \times 2.303 \times 8.314}{1.5190 \times 10^{-4}} \approx 41616\text{ J mol}^{-1} \approx 41.6\text{ kJ mol}^{-1}
$$

The molar heat of vaporisation of water in this temperature range is approximately $41.6\text{ kJ mol}^{-1}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Vapour pressure (ideal gas)** | $P = \frac{n}{V}RT = CRT$ | $C$ = vapour concentration ($\text{mol L}^{-1}$), $T$ in $\text{K}$ |
| **Clausius-Clapeyron equation** | $\log\left(\frac{P_2}{P_1}\right) = \frac{\Delta H}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$ | $\Delta H$ = heat of vaporisation, $T$ in $\text{K}$ |
| **Surface tension** | Force per unit length | $\text{dyne cm}^{-1}$ (CGS) |
| **Surface energy** | Work per unit area | $\text{erg cm}^{-2}$ (CGS) or $\text{J m}^{-2}$ (SI) |
| **Viscous force (laminar flow)** | $F = \eta A \frac{du}{dz}$ | $\eta$ = coefficient of viscosity, $\frac{du}{dz}$ = velocity gradient |
| **Viscosity unit conversion** | $1\text{ poise} = 1\text{ g cm}^{-1}\text{ s}^{-1} = 10^{-1}\text{ kg m}^{-1}\text{ s}^{-1}$ | SI: $\text{N s m}^{-2} = \text{Pa s} = \text{kg m}^{-1}\text{ s}^{-1}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** "Heating water in a closed pressure-tight container makes it boil at $100^\circ\text{C}$."
   **Right:** **Boiling does not occur in a closed vessel.** Boiling requires bubbles to form and expand against a fixed external pressure; in a closed vessel, trapped vapour increases the pressure above the liquid continuously.

2. **Wrong:** "Stronger intermolecular forces mean higher vapour pressure."
   **Right:** Stronger intermolecular forces hold molecules tightly in the liquid, making it *harder* to escape. Therefore, stronger intermolecular forces give **lower vapour pressure** and **slower evaporation** (e.g., $\text{Ether} < \text{Alcohol} < \text{Water}$ in intermolecular forces means $\text{Ether} > \text{Alcohol} > \text{Water}$ in vapour pressure).

3. **Wrong:** "Using Celsius temperatures $t_1, t_2$ directly in the Clausius-Clapeyron equation."
   **Right:** Always convert temperatures to **kelvin** ($T = t^\circ\text{C} + 273$) before computing $\frac{1}{T_1} - \frac{1}{T_2}$.

4. **Wrong:** "Confusing $1\text{ poise}$ with $1\text{ Pa s}$."
   **Right:** $1\text{ poise} = 10^{-1}\text{ Pa s}$ ($0.1\text{ kg m}^{-1}\text{ s}^{-1}$), so $1\text{ Pa s} = 10\text{ poise}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Arrange **alcohol, glycol, and glycerol** in increasing order of their **rate of evaporation** at room temperature.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\text{Glycerol} < \text{Glycol} < \text{Alcohol}$

**Explanation:** The extent of hydrogen bonding (and therefore intermolecular attractive forces) increases in the order $\text{Alcohol} < \text{Glycol} < \text{Glycerol}$. Stronger intermolecular forces make it harder for surface molecules to escape, so glycerol evaporates slowest and alcohol evaporates fastest.

</details>

**Question 2:** How does the **surface tension** and **viscosity** of water change when temperature increases, and what happens to water's surface tension if a small amount of soap is added?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Both **surface tension** and **viscosity** of water **decrease** as temperature increases, and adding soap **lowers** the surface tension of water.

**Explanation:** Raising the temperature increases molecular kinetic energy and weakens the effective intermolecular attractions, reducing both the inward surface pull (surface tension) and internal friction between layers (viscosity). Soaps and detergents disrupt surface cohesive forces and lower water's surface tension.

</details>

**Question 3:** A liquid has a coefficient of viscosity of $2.5\text{ poise}$. Express this value in SI units ($\text{Pa s}$), and state what happens to its heat of vaporisation when it reaches its critical temperature $T_C$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\eta = 0.25\text{ Pa s}$, and the heat of vaporisation becomes **zero** at $T_C$.

**Explanation:** Using $1\text{ poise} = 10^{-1}\text{ kg m}^{-1}\text{ s}^{-1} = 10^{-1}\text{ Pa s}$:

$$
\eta = 2.5 \times 10^{-1}\text{ Pa s} = 0.25\text{ Pa s}
$$

Heat of vaporisation decreases as temperature rises and becomes zero at the critical temperature $T_C$.

</details>

