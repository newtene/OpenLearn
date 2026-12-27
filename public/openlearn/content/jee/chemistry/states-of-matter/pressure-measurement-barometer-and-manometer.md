# Pressure Measurement with Barometer and Manometer

## Introduction

Have you ever noticed your ears pop when an airplane climbs or when you drive up a steep mountain road? That sensation happens because the air around you has weight, and as you go higher, there is less air pressing down from above. Measuring that invisible push and the pressure of gases trapped inside laboratory flasks or industrial tanks is essential in chemistry, meteorology, and engineering.

Think of atmospheric pressure like standing at the bottom of a deep swimming pool: the water above you pushes down on every square centimetre of your body. In the same way, we live at the bottom of an ocean of air. To measure this atmospheric push and compare it with confined gases, chemists use two classic instruments: the **barometer** and the **manometer**.

### Prerequisites

Before diving in, make sure you are comfortable with:
- The basic definition of pressure as force per unit area ($P = F / A$).
- Density ($\rho$ or $d$) as mass per unit volume ($\rho = m / V$).
- Unit conversions for pressure:

$$
1\text{ atm} = 1.013\text{ bar} = 1.013 \times 10^5\text{ N/m}^2 = 1.013 \times 10^5\text{ Pa}
$$

$$
1\text{ atm} = 76\text{ cm of Hg} = 760\text{ mm of Hg} = 760\text{ torr}
$$

---

## Fluid Pressure and the Barometer Equation

Imagine balancing a tall column of liquid on a small horizontal patch at the base of a container. The downward push at the bottom comes from the weight of the liquid column directly above that patch. Because a heavier or taller column weighs more, fluid pressure increases with both liquid density and vertical depth.

Let us derive the exact formula step by step for a liquid column of height $h$, density $\rho$, and cross-sectional area $A$ under gravity $g$:

### Step 1: Express pressure as force per unit area

$$
P = \frac{F}{A} = \frac{m \times g}{A}
$$

### Step 2: Replace mass with volume times density

Since $\text{mass} = \text{volume} \times \text{density}$, and the volume of a cylindrical column is $A \times h$:

$$
P = \frac{\text{Volume} \times \rho \times g}{A} = \frac{A \times h \times \rho \times g}{A}
$$

### Step 3: Cancel the cross-sectional area

$$
P = h \rho g
$$

Notice a remarkable result: **the cross-sectional area $A$ cancels out completely**. If you double the area of the tube, both the volume and the mass of the liquid double, but that doubled weight now rests on twice the area. Therefore, **liquid pressure depends only on the vertical height $h$ (and density $\rho$), not on the width or cross-section of the tube**.

---

## The Mercury Barometer

A **barometer** is an instrument used to measure **atmospheric pressure** ($P_{\text{atm}}$ or $P_0$).

![Schematic diagram of a simple mercury barometer with a vertical mercury column and reservoir](assets/mercury-barometer.webp)
*Figure: Schematic of a simple mercury barometer showing the vertical mercury column supported by atmospheric pressure on the reservoir.*

### Construction

1. Take a thin, narrow, calibrated glass capillary tube closed at one end and fill it completely to the brim with mercury ($\text{Hg}$).
2. Invert the tube carefully into a trough (reservoir) filled with mercury.
3. The mercury level inside the tube drops slightly and then comes to rest, leaving a **perfect vacuum** in the closed space at the top of the tube.

### Force-Balance Equation

At equilibrium, the mercury column inside the tube is at rest, so the upward force from the external atmospheric pressure pushing on the open mercury surface in the trough must exactly balance the downward weight of the mercury column of height $h$:

$$
P_0 \times A = \rho A g h
$$

Dividing both sides by the cross-sectional area $A$:

$$
P_0 = \rho g h
$$

Here:
- $P_0 = P_{\text{atm}}$ is the external atmospheric pressure.
- $\rho$ is the density of mercury.
- $g$ is the acceleration due to gravity.
- $h$ is the vertical height of the mercury column above the surface level in the trough.

At sea level under $1\text{ atm}$ of pressure, this vertical mercury height is $h = 76\text{ cm} = 760\text{ mm}$.

---

## Why Mercury Is Used in Barometers

Why not fill a barometer with water instead of toxic, expensive mercury? Three physical properties make mercury uniquely suited for barometers:

| Property of Mercury | Practical Advantage in a Barometer |
| :--- | :--- |
| **Very high density** ($13.6\text{ g/cm}^3$) | Keeps the column height $h$ small ($76\text{ cm}$ at $1\text{ atm}$), making the tube easy to handle and read. |
| **Does not stick to glass** | Moves freely inside the narrow glass tube without wetting the walls, giving a clean, accurate reading. |
| **Non-volatile at room temperature** | Produces negligible mercury vapour in the space above the column, so the space remains effectively a vacuum and vapour pressure can be neglected. |

---

## The Open-End Manometer

While a barometer measures the surrounding atmosphere, a **manometer** measures the pressure of a gas confined inside a vessel. An **open-end manometer** compares the gas pressure directly against atmospheric pressure.

![Diagram comparing open-end and closed-end U-tube manometers](assets/open-end-manometer.webp)
*Figure: Comparison of U-tube manometer configurations showing how fluid height differences relate gas pressure to atmospheric pressure or vacuum.*

### Construction

It consists of a U-shaped glass tube partially filled with mercury, with one limb shorter than the other:
- The **shorter limb** is connected to the vessel containing the gas, so the mercury in this limb experiences $P_{\text{gas}}$.
- The **longer limb** is open to the air, so the mercury in this limb experiences $P_{\text{atm}}$.

By comparing the mercury levels in the two limbs, we get three possible cases (where $P_{\text{atm}}$ and $h$ are measured in $\text{cm of Hg}$ or $\text{mm of Hg}$):

### Case I: Mercury level is the same in both limbs

When neither side pushes harder than the other, the levels match:

$$
P_{\text{gas}} = P_{\text{atm}}
$$

### Case II: Mercury level in the longer (open) limb is higher

The gas pushes the mercury down on its side and up into the open limb by a vertical height difference $h$. This means the gas pressure is greater than atmospheric pressure:

$$
P_{\text{gas}} = P_{\text{atm}} + h
$$

### Case III: Mercury level in the shorter (gas) limb is higher

The atmosphere pushes the mercury down on the open side and up into the gas limb by a vertical height difference $h$. This means the gas pressure is less than atmospheric pressure:

$$
P_{\text{gas}} = P_{\text{atm}} - h
$$

```mermaid
flowchart TD
    A["Compare Hg levels in Open-End Manometer"] --> B{"Are both Hg levels equal?"}
    B -- "Yes" --> C["P_gas = P_atm"]
    B -- "No" --> D{"Which limb has higher Hg?"}
    D -- "Longer (open) limb" --> E["P_gas = P_atm + h"]
    D -- "Shorter (gas) limb" --> F["P_gas = P_atm - h"]
```

---

## The Closed-End Manometer

When a gas is at **low pressure**, comparing it against a large atmospheric pressure ($760\text{ mm of Hg}$) can be inconvenient. A **closed-end manometer** solves this by removing atmospheric pressure from the equation altogether.

![Illustration of a U-tube fluid manometer showing vertical height difference](assets/u-tube-manometer.webp)
*Figure: U-tube manometer illustrating the vertical fluid level difference used to determine gas pressure.*

### Construction and Working

- Like the open-end version, it is a U-tube with one limb shorter than the other, partially filled with mercury.
- The **longer limb is sealed**, and the space above the mercury on the closed end is **completely evacuated (vacuum)**, meaning the pressure above it is zero.
- The **shorter limb** is connected to the gas vessel. The gas pushes down on the mercury in the shorter limb, raising the mercury in the closed limb by a vertical height difference $h$.

Because there is only vacuum above the closed-end mercury column, the gas pressure directly supports that mercury column:

$$
P_{\text{gas}} = \text{Difference in the Hg level in the two limbs} = h
$$

---

## Worked Examples

### Example 1: Pressure Inside an Open Mercury Tank

An open tank is filled with mercury ($\text{Hg}$) up to a height of $76\text{ cm}$. If the atmospheric pressure is $P_{\text{atm}} = 1\text{ atm}$, find the pressure at:
1. The bottom ($A$) of the tank.
2. The middle ($B$) of the tank.

**Idea / Strategy:** The total pressure at any depth inside an open tank is the sum of the atmospheric pressure pushing on the top surface and the hydrostatic pressure of the mercury column above that point. Since $76\text{ cm of Hg} = 1\text{ atm}$, we can convert each mercury depth directly into atmospheres.

**Step 1: Find the pressure at the bottom ($A$)**

At the bottom, the full $76\text{ cm}$ column of mercury sits above point $A$, which exerts $P_{\text{Hg}} = 1\text{ atm}$:

$$
P_A = P_{\text{atm}} + P_{\text{Hg}} = 1\text{ atm} + 1\text{ atm} = 2\text{ atm}
$$

**Step 2: Find the pressure at the middle ($B$)**

At the middle of the tank, the depth of mercury above point $B$ is half of $76\text{ cm}$ ($38\text{ cm}$), which exerts $P_{\text{Hg}} = \frac{1}{2}\text{ atm} = 0.5\text{ atm}$:

$$
P_B = P_{\text{atm}} + P_{\text{Hg}} = 1\text{ atm} + \frac{1}{2}\text{ atm} = 1.5\text{ atm}
$$

---

### Example 2: Equivalent Height of a Water Column

Find the height of water ($h_w$) that must be filled to create the same fluid pressure at the bottom as $76\text{ cm}$ of mercury. Given: $d_w = 1\text{ g/cm}^3$, $d_{\text{Hg}} = 13.6\text{ g/cm}^3$, and $h_{\text{Hg}} = 76\text{ cm}$.

**Idea / Strategy:** Set the hydrostatic pressure of the water column equal to the hydrostatic pressure of the mercury column ($P_{\text{water}} = P_{\text{Hg}}$). Since $g$ appears on both sides, it cancels out, leaving a simple inverse density-height relation.

**Step 1: Equate the two fluid pressures**

$$
P_{\text{water}} = P_{\text{Hg}}
$$

$$
h_w d_w g = h_{\text{Hg}} d_{\text{Hg}} g
$$

**Step 2: Cancel $g$ and substitute the given values**

$$
h_w d_w = h_{\text{Hg}} d_{\text{Hg}}
$$

$$
h_w \times 1\text{ g/cm}^3 = 76\text{ cm} \times 13.6\text{ g/cm}^3
$$

**Step 3: Solve for $h_w$**

$$
h_w = 1033.6\text{ cm}
$$

A water barometer would need to be over $10.3\text{ m}$ tall just to match $76\text{ cm}$ of mercury, which clearly shows why mercury's high density is so practical.

---

### Example 3: Two Immiscible Fluids in an Open Tank

Two immiscible fluids are filled in an open tank: a denser bottom layer of height $h_1$ and density $d_1$, and a lighter top layer of height $h_2$ and density $d_2$ ($d_1 > d_2$). Find the pressure at:
1. The bottom of the tank.
2. The middle point of the bottom layer.

**Idea / Strategy:** Just as atmospheric pressure adds to a single liquid layer, each fluid layer adds its own $h d g$ contribution to the pressure below it. Add the contributions from top to bottom.

**Step 1: Pressure at the bottom of the tank**

Starting from the open surface at $P_{\text{atm}}$, we pass through the entire top layer ($h_2 d_2 g$) and the entire bottom layer ($h_1 d_1 g$):

$$
P_{\text{bottom}} = P_{\text{atm}} + h_2 d_2 g + h_1 d_1 g
$$

**Step 2: Pressure at the middle point of the bottom layer**

To reach the midpoint of the bottom layer, we pass through the full top layer ($h_2 d_2 g$) and only half of the bottom layer ($\frac{h_1}{2} d_1 g$):

$$
P_{\text{middle}} = P_{\text{atm}} + h_2 d_2 g + \frac{h_1}{2} d_1 g
$$

---

### Example 4: Gas Pressure Using an Open-End Manometer

Find the pressure of the gas inside a container if an open-end mercury manometer attached to the container shows a height difference of $60\text{ mm}$ ($P_{\text{atm}} = 760\text{ mm of Hg}$), for:
- **Case I:** $P_{\text{atm}} < P_{\text{gas}}$
- **Case II:** $P_{\text{atm}} > P_{\text{gas}}$

**Idea / Strategy:** Always identify which side is pushing harder. If $P_{\text{gas}} > P_{\text{atm}}$, the gas pushes mercury up the open limb, so add $h$ to $P_{\text{atm}}$. If $P_{\text{atm}} > P_{\text{gas}}$, the atmosphere pushes mercury up the gas limb, so subtract $h$ from $P_{\text{atm}}$.

**Step 1: Solve Case I ($P_{\text{atm}} < P_{\text{gas}}$)**

$$
P_{\text{gas}} = P_{\text{atm}} + 60\text{ mm} = 760\text{ mm} + 60\text{ mm} = 820\text{ mm of Hg}
$$

**Step 2: Solve Case II ($P_{\text{atm}} > P_{\text{gas}}$)**

$$
P_{\text{atm}} = P_{\text{gas}} + 60\text{ mm}
$$

$$
760\text{ mm} = P_{\text{gas}} + 60\text{ mm}
$$

$$
P_{\text{gas}} = 700\text{ mm of Hg}
$$

---

## Quick Formula Summary

| Quantity / Case | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Pressure definition** | $P = \frac{F}{A}$ | Force $F$ ($\text{N}$) per unit area $A$ ($\text{m}^2$); $\text{Pa}$ or $\text{N/m}^2$ |
| **Hydrostatic / Barometer pressure** | $P_0 = \rho g h$ | $\rho$: fluid density, $g$: gravity, $h$: vertical column height |
| **Equivalent column heights** | $h_1 d_1 = h_2 d_2$ | Compares heights of two fluids giving the same pressure |
| **Two immiscible fluids (bottom)** | $P = P_{\text{atm}} + h_2 d_2 g + h_1 d_1 g$ | Sum of atmospheric pressure and both fluid layers |
| **Open manometer (equal levels)** | $P_{\text{gas}} = P_{\text{atm}}$ | Both pressures in $\text{cm}$ or $\text{mm of Hg}$ |
| **Open manometer (longer limb higher)** | $P_{\text{gas}} = P_{\text{atm}} + h$ | $h$: height difference in $\text{Hg}$ levels |
| **Open manometer (shorter limb higher)** | $P_{\text{gas}} = P_{\text{atm}} - h$ | $h$: height difference in $\text{Hg}$ levels |
| **Closed-end manometer** | $P_{\text{gas}} = h$ | $h$: difference in $\text{Hg}$ level (vacuum above closed limb) |

---

## Common Mistakes and JEE Traps

1. **Assuming tube width affects barometer height**
   - **Wrong:** A wider barometer tube holds more mercury, so it gives a smaller or larger height $h$.
   - **Right:** Pressure $P_0 = \rho g h$ is independent of cross-sectional area; only vertical height $h$ matters.

2. **Mixing up $+h$ and $-h$ in an open-end manometer**
   - **Wrong:** Always writing $P_{\text{gas}} = P_{\text{atm}} + h$ without checking which limb is higher.
   - **Right:** Add $h$ only when the **longer (open) limb** has the higher mercury level; subtract $h$ when the **shorter (gas) limb** has the higher mercury level.

3. **Adding $P_{\text{atm}}$ to a closed-end manometer reading**
   - **Wrong:** Calculating $P_{\text{gas}} = P_{\text{atm}} + h$ for a closed-end manometer.
   - **Right:** The closed end is under **vacuum** ($0$ pressure), so $P_{\text{gas}}$ equals $h$ directly.

4. **Using non-matching units when adding $P_{\text{atm}}$ and $h$**
   - **Wrong:** Adding $76\text{ cm}$ and $60\text{ mm}$ directly to get $136$.
   - **Right:** Convert both to the same unit first ($760\text{ mm} + 60\text{ mm} = 820\text{ mm of Hg}$, or $76\text{ cm} + 6\text{ cm} = 82\text{ cm of Hg}$).

---

## Quick Check (Try It Yourself)

1. If a mercury barometer is replaced with a fluid of density $6.8\text{ g/cm}^3$ (half the density of mercury), what vertical height of that fluid will support $1\text{ atm}$ of atmospheric pressure?

<details>
<summary>Show Answer & Explanation</summary>

Using the equivalent column relation $h_1 d_1 = h_2 d_2$ with $h_{\text{Hg}} = 76\text{ cm}$ and $d_{\text{Hg}} = 13.6\text{ g/cm}^3$:

$$
h_{\text{fluid}} \times 6.8\text{ g/cm}^3 = 76\text{ cm} \times 13.6\text{ g/cm}^3
$$

$$
h_{\text{fluid}} = 76 \times 2 = 152\text{ cm}
$$

</details>

2. An open-end mercury manometer is connected to a gas bulb. If the mercury level in the **shorter limb** (connected to the gas) is $4.5\text{ cm}$ higher than in the open limb, and $P_{\text{atm}} = 76\text{ cm of Hg}$, what is the pressure of the gas?

<details>
<summary>Show Answer & Explanation</summary>

Because the mercury level in the **shorter (gas) limb** is higher, the atmosphere is pushing harder than the gas ($P_{\text{atm}} > P_{\text{gas}}$):

$$
P_{\text{gas}} = P_{\text{atm}} - h = 76\text{ cm} - 4.5\text{ cm} = 71.5\text{ cm of Hg}
$$

</details>

3. A closed-end manometer connected to a low-pressure gas vessel shows a mercury height difference of $35\text{ mm}$. What is the gas pressure in $\text{mm of Hg}$?

<details>
<summary>Show Answer & Explanation</summary>

In a closed-end manometer, the closed limb contains a vacuum above the mercury, so the gas pressure equals the difference in mercury levels directly:

$$
P_{\text{gas}} = 35\text{ mm of Hg}
$$

</details>

