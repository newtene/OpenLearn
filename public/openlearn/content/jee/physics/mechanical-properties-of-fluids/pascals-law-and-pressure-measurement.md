# Pascals Law and Pressure Measurement

## Introduction

Have you ever wondered how a mechanic can lift a two-ton car by pressing a pedal with one foot, or how a dentist smoothly raises your chair with the tap of a switch? Both rely on a remarkably simple rule about fluids at rest: squeeze an enclosed liquid in one place, and that squeeze is felt everywhere inside the container without losing any strength.

Think of a sealed toothpaste tube or a water-filled balloon. When you press on one end, the fluid pushes outward against every part of the inner wall not just right under your finger. Engineers harness this behavior to multiply forces in hydraulic machines, while scientists use columns of liquid in tubes to weigh the entire atmosphere above us or measure the pressure of trapped gases.

Before diving in, make sure you are comfortable with these two ideas:
- **Pressure** is the normal force per unit area, $P = \frac{F_{\perp}}{A}$, measured in pascals ($\text{Pa}$), where $1\text{ Pa} = 1\text{ N/m}^2$ (and $1\text{ bar} = 10^5\text{ Pa}$). Unlike force, pressure is a scalar quantity at any point inside a fluid at rest, it acts equally in all directions.
- **Hydrostatic pressure** increases with depth $h$ in a stationary fluid of uniform density $\rho$ according to $P = P_{\text{top}} + \rho g h$, and points at the same horizontal level in the **same** continuous fluid at rest have the same pressure.

---

## Pascal's Law

In a fluid at rest, molecules collide constantly with one another and with the container walls. Because a static fluid cannot sustain shear stress, any pressure change applied to a confined, incompressible fluid cannot "pile up" in one corner it spreads instantaneously and evenly throughout the fluid.

**Pascal's Law** states that pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and the walls of the containing vessel.

This single principle is the foundation of all hydraulic machinery.

---

## The Hydraulic Lift

### How Force Multiplication Works

Imagine two vertical cylinders of different cross-sectional areas a narrow cylinder of area $A_1$ and a wide cylinder of area $A_2$ connected at the bottom by a pipe and filled with an incompressible liquid such as oil. Both cylinders are fitted with movable pistons at the same horizontal level.

![Schematic of a hydraulic press showing a small input force on a narrow piston producing a larger output force on a wide piston](assets/hydraulic-press.webp)
*Figure: Force multiplication in a hydraulic press: pressure applied to the smaller piston is transmitted undiminished to the larger piston.*

When you push down on the small piston with a modest force $F_1$, you create an applied pressure:

$$
P = \frac{F_1}{A_1}
$$

By Pascal's Law, this exact same pressure $P$ is transmitted undiminished through the connecting pipe to the larger piston of area $A_2$. Because the pressure is the same in both cylinders, the upward force $F_2$ exerted by the fluid on the larger piston satisfies:

$$
P = \frac{F_1}{A_1} = \frac{F_2}{A_2}
$$

Solving for $F_2$ gives the force multiplication equation:

$$
F_2 = \left(\frac{A_2}{A_1}\right) F_1
$$

Since the output piston is much wider than the input piston ($A_2 > A_1$), the output force is much larger than the input force ($F_2 > F_1$). A hydraulic lift is therefore a **force-multiplying device** whose multiplication factor equals the ratio of the piston areas, $\frac{A_2}{A_1}$.

### Everyday Applications of Pascal's Law

Because a small input force can generate a massive output force, hydraulic systems appear wherever heavy loads must be lifted or controlled smoothly:
- **Car lifts and hydraulic jacks** in auto repair shops
- **Dentist's chairs** for smooth height adjustment
- **Hydraulic elevators** in buildings
- **Hydraulic brakes** in vehicles, where foot pressure on a small master cylinder transmits force to brake pads at the wheels

---

## Worked Examples: Hydraulic Lifts and Presses

### Example 1: Force Multiplication in a Simple Hydraulic Lift

A hydraulic car lift has a small input piston of area $A_1 = 5\text{ cm}^2$ and a large output piston of area $A_2 = 500\text{ cm}^2$ at the same horizontal level. If a downward force of $F_1 = 150\text{ N}$ is applied to the small piston, what load $F_2$ can the large piston support?

**Idea / Strategy:** Because both pistons are at the same horizontal level, Pascal's Law gives equal pressure at both pistons: $\frac{F_1}{A_1} = \frac{F_2}{A_2}$. Since only the area ratio $\frac{A_2}{A_1}$ appears, we can keep both areas in $\text{cm}^2$.

First, compute the area ratio (the force multiplication factor):

$$
\frac{A_2}{A_1} = \frac{500\text{ cm}^2}{5\text{ cm}^2} = 100
$$

Next, multiply the applied force $F_1$ by this factor to find $F_2$:

$$
F_2 = \left(\frac{A_2}{A_1}\right) F_1 = 100 \times 150\text{ N} = 1.5 \times 10^4\text{ N}
$$

The large piston can support a load of $1.5 \times 10^4\text{ N}$.

### Example 2: Hydraulic Press with a Height Difference

A hydraulic press has a larger piston of diameter $35\text{ cm}$ located at a height of $1.5\text{ m}$ above a smaller piston of diameter $10\text{ cm}$. A mass of $20\text{ kg}$ rests on the smaller piston. What is the force $F$ exerted on the load by the larger piston? Take the density of oil in the press as $\rho = 750\text{ kg/m}^3$ and $g = 9.8\text{ m/s}^2$.

**Idea / Strategy:** Here the two pistons are **not** at the same height! The smaller piston is $1.5\text{ m}$ deeper in the oil than the larger piston, so the pressure just beneath the smaller piston is greater than the pressure just beneath the larger piston by $h \rho g$. Atmospheric pressure acts equally on the top of both pistons and cancels out.

First, find the radii of the two circular pistons in meters:

$$
r_1 = \frac{10\text{ cm}}{2} = 5\text{ cm} = 5 \times 10^{-2}\text{ m}
$$

$$
r_2 = \frac{35\text{ cm}}{2} = 17.5\text{ cm} = 17.5 \times 10^{-2}\text{ m}
$$

Next, write the gauge pressure exerted by the $20\text{ kg}$ load on the smaller piston:

$$
P_1 = \frac{m g}{\pi r_1^2} = \frac{20 \times 9.8}{\pi \times (5 \times 10^{-2})^2}\text{ N/m}^2
$$

Similarly, write the gauge pressure on the larger piston due to the load force $F$:

$$
P_2 = \frac{F}{\pi r_2^2} = \frac{F}{\pi \times (17.5 \times 10^{-2})^2}\text{ N/m}^2
$$

Because the smaller piston is at a depth $h = 1.5\text{ m}$ below the larger piston, the pressure difference between the two levels is:

$$
P_1 - P_2 = h \rho g = 1.5 \times 750 \times 9.8 = 11025\text{ N/m}^2
$$

Substitute $P_1$ and $P_2$ into this relation:

$$
\frac{20 \times 9.8}{\pi \times (5 \times 10^{-2})^2} - \frac{F}{\pi \times (17.5 \times 10^{-2})^2} = 11025
$$

Evaluating the first term:

$$
P_1 \approx 24955.5\text{ N/m}^2
$$

Solving for $P_2$:

$$
P_2 = 24955.5 - 11025 = 13930.5\text{ N/m}^2
$$

Finally, multiply $P_2$ by the area of the larger piston, $A_2 = \pi \times (17.5 \times 10^{-2})^2 \approx 0.09621\text{ m}^2$:

$$
F = P_2 A_2 = 13930.5 \times 0.09621 \approx 1.3 \times 10^3\text{ N}
$$

The larger piston exerts a force of $1.3 \times 10^3\text{ N}$ on the load.

---

## U-Tube with Immiscible Liquids

Suppose you pour two liquids that do not mix (immiscible liquids, such as oil and water) into an open U-shaped tube. Because both arms are open to the atmosphere, the pressure at the top free surface of each liquid is atmospheric pressure $P_0$.

### Hydrostatic Equilibrium in a U-Tube

To analyze the heights of the two columns, draw a horizontal reference line across both arms passing through the **boundary (interface)** between the two liquids. Both points on this horizontal line call them point $3$ in the left arm and point $4$ in the right arm lie in the **same continuous lower liquid** at the same horizontal level.

In any fluid at rest, points at the same horizontal level in the same continuous liquid have equal pressure:

$$
P_3 = P_4
$$

At the same time, notice that points higher up at the same level in *different* liquids do **not** have equal pressure ($P_1 \neq P_2$), whereas points deeper down in the *same* continuous liquid do ($P_5 = P_6$).

Let $\rho_1$ be the density of the liquid in the left arm with height $h_1$ above the interface, and $\rho_2$ be the density of the liquid in the right arm with height $h_2$ above the interface. Writing the pressure at points $3$ and $4$ from the top surfaces downward:

$$
P_0 + \rho_1 g h_1 = P_0 + \rho_2 g h_2
$$

Subtracting $P_0$ from both sides and dividing by $g$ gives the U-tube equilibrium condition:

$$
\rho_1 h_1 = \rho_2 h_2
$$

Rearranging this shows that the column height above the common interface is inversely proportional to the liquid's density:

$$
h \propto \frac{1}{\rho}
$$

A less dense liquid must stand taller to produce the same hydrostatic pressure as a denser liquid.

---

## Measuring Atmospheric Pressure: Torricelli's Experiment (Mercury Barometer)

How do we measure the pressure of the air around us? Evangelista Torricelli devised a simple, ingenious instrument called the **mercury barometer**.

![Diagram of a mercury barometer showing a vertical glass tube inverted in a mercury reservoir with a vacuum at the top](assets/mercury-barometer-svg.webp)
*Figure: Torricelli's mercury barometer: atmospheric pressure on the open reservoir balances the hydrostatic pressure of the mercury column below the vacuum.*

A long glass tube closed at one end is completely filled with mercury and inverted into a dish (reservoir) of mercury. The mercury column drops slightly until it settles at a height $h$ above the mercury surface in the dish, leaving a **vacuum** ($P = 0$) in the closed space at the top of the tube.

### Deriving Atmospheric Pressure from Column Height

Consider two points at the same horizontal level as the free surface of mercury in the dish:
- **Point $1$** on the open surface of mercury in the dish, exposed directly to the atmosphere: $P_1 = P_0$.
- **Point $2$** inside the tube at the exact same horizontal level, supporting the mercury column of height $h$ with vacuum ($P = 0$) above it: $P_2 = 0 + \rho g h = \rho g h$.

Because both points lie at the same horizontal level in the same continuous liquid (mercury) at rest:

$$
P_1 = P_2
$$

$$
P_0 = \rho g h
$$

In principle, any liquid could be used in a barometer, but **mercury** is chosen because its very high density ($\rho = 13.6 \times 10^3\text{ kg/m}^3$) keeps the column height to a convenient, manageable size.

### Standard Atmospheric Pressure Calculation

At sea level, a mercury barometer typically stands at a height of $h = 760\text{ mm} = 0.760\text{ m}$. Using $\rho = 13.6 \times 10^3\text{ kg/m}^3$ and $g = 9.8\text{ m/s}^2$:

$$
P_0 = \rho g h = (13.6 \times 10^3)(9.8)(0.760) \approx 1.01 \times 10^5\text{ N/m}^2
$$

Thus, a mercury barometer reads atmospheric pressure directly from the height of its mercury column.

---

## Measuring Container Gas Pressure: The Open-Tube Manometer

While a barometer measures the surrounding atmospheric pressure, an **open-tube manometer** measures the pressure of a gas trapped inside a container. It consists of a U-shaped tube often containing mercury with one arm connected to the gas vessel and the other arm open to the atmosphere.

![Diagram comparing open-tube U-shaped manometers connected to gas containers](content/jee/chemistry/states-of-matter/assets/open-end-manometer.webp)
*Figure: Open-tube manometer measuring container gas pressure from the liquid height difference between the two arms.*

### Absolute Pressure vs. Gauge Pressure

Suppose the liquid level in the open arm stands at a height $h$ above the liquid level in the arm connected to the gas container. Pick two points at the same horizontal level in the continuous manometer liquid:
- **Point $1$** at the gas–liquid interface on the container side: $P_1 = P$ (the absolute pressure of the gas in the container).
- **Point $2$** in the open arm at the exact same horizontal level, which lies at depth $h$ below the open surface exposed to $P_0$: $P_2 = P_0 + h \rho g$.

Since points $1$ and $2$ are at the same horizontal level in the same continuous liquid at rest, $P_1 = P_2$:

$$
P = P_0 + h \rho g
$$

Rearranging this gives the **gauge pressure** the excess pressure of the gas above atmospheric pressure:

$$
P - P_0 = \rho g h
$$

Here $\rho$ is the density of the liquid used in the U-tube. Notice the distinction:
- **Absolute pressure** ($P$) is the total pressure and is always greater than or equal to zero ($P \ge 0$).
- **Gauge pressure** ($P - P_0$) is the excess pressure above $P_0$ and can even be negative if the container gas pressure is below atmospheric pressure.

### Example 3: Reading an Open-Tube Mercury Manometer

An open-tube manometer containing mercury ($\rho = 13.6 \times 10^3\text{ kg/m}^3$) is connected to a gas tank. The mercury level in the open arm stands $20\text{ cm}$ higher than in the arm connected to the tank. If a nearby barometer reads $760\text{ mm}$ of mercury ($P_0 = 1.01 \times 10^5\text{ N/m}^2$) and $g = 9.8\text{ m/s}^2$, find the gauge pressure and absolute pressure of the gas in the tank.

**Idea / Strategy:** The height difference $h = 20\text{ cm} = 0.20\text{ m}$ directly gives the gauge pressure via $\rho g h$, and adding atmospheric pressure $P_0$ gives the absolute pressure.

First, calculate the gauge pressure:

$$
P - P_0 = \rho g h = (13.6 \times 10^3)(9.8)(0.20) = 26656\text{ N/m}^2 \approx 2.67 \times 10^4\text{ Pa}
$$

Next, add atmospheric pressure $P_0 = 1.01 \times 10^5\text{ N/m}^2$ to find the absolute pressure:

$$
P = P_0 + \rho g h = 1.01 \times 10^5 + 2.67 \times 10^4 \approx 1.28 \times 10^5\text{ N/m}^2
$$

The gas has a gauge pressure of $2.67 \times 10^4\text{ Pa}$ and an absolute pressure of $1.28 \times 10^5\text{ N/m}^2$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Fluid Pressure | $P = \frac{F_{\perp}}{A}$ | Normal force per unit area; $\text{Pa}$ ($1\text{ Pa} = 1\text{ N/m}^2$, $1\text{ bar} = 10^5\text{ Pa}$) |
| Hydraulic Lift | $\frac{F_1}{A_1} = \frac{F_2}{A_2}$, $F_2 = \left(\frac{A_2}{A_1}\right) F_1$ | Force multiplication when pistons are at the same level; $F$ in $\text{N}$, $A$ in $\text{m}^2$ |
| Hydraulic Press (Height Diff.) | $P_1 - P_2 = h \rho g$ | Pressure difference when piston $1$ is at depth $h$ below piston $2$; $\text{N/m}^2$ |
| U-Tube (Immiscible Liquids) | $\rho_1 h_1 = \rho_2 h_2$ | Hydrostatic balance above the common interface; $h \propto \frac{1}{\rho}$ |
| Mercury Barometer | $P_0 = \rho g h$ | Atmospheric pressure from mercury column height $h$ below vacuum; $\text{N/m}^2$ |
| Open-Tube Manometer | $P = P_0 + h \rho g$ | Absolute gas pressure in container; $\text{N/m}^2$ |
| Gauge Pressure | $P_{\text{gauge}} = P - P_0 = \rho g h$ | Excess pressure above atmospheric pressure; can be positive or negative ($\text{Pa}$) |

---

## Common Mistakes and JEE Traps

1. **Equating pressures across different liquids at the same horizontal level:**
   - **Wrong:** Setting $P_1 = P_2$ at any horizontal line in a U-tube containing two different liquids.
   - **Right:** You may only equate pressures at the same horizontal level if both points lie in the **same continuous fluid** at rest (for example, at or below the interface in a U-tube).

2. **Ignoring height differences between hydraulic pistons:**
   - **Wrong:** Always using $\frac{F_1}{A_1} = \frac{F_2}{A_2}$ even when one piston sits higher than the other.
   - **Right:** When the pistons are separated vertically by height $h$, account for the fluid column between them: the lower piston has a higher fluid pressure by $h \rho g$ (as in Example 2).

3. **Confusing gauge pressure with absolute pressure:**
   - **Wrong:** Reporting $\rho g h$ from an open-tube manometer as the total gas pressure, or assuming gauge pressure can never be negative.
   - **Right:** $\rho g h$ is the **gauge pressure** ($P - P_0$). Add $P_0$ to get the **absolute pressure** $P$. Absolute pressure is always $\ge 0$, whereas gauge pressure can be negative.

4. **Using diameter ratios directly instead of area ratios:**
   - **Wrong:** Multiplying $F_1$ by $\frac{d_2}{d_1}$ instead of $\frac{A_2}{A_1}$.
   - **Right:** For circular pistons, $A = \pi r^2 = \frac{\pi d^2}{4}$, so $\frac{A_2}{A_1} = \left(\frac{d_2}{d_1}\right)^2$. Doubling the piston diameter multiplies the force by $4$, not $2$.

---

## Quick Check (Try It Yourself)

1. In a hydraulic lift with both pistons at the same level, the small piston has radius $2\text{ cm}$ and the large piston has radius $10\text{ cm}$. What downward force $F_1$ on the small piston is needed to support a $5000\text{ N}$ load on the large piston?

<details>
<summary>Show Answer & Explanation</summary>

By Pascal's Law, $\frac{F_1}{A_1} = \frac{F_2}{A_2}$, so:

$$
F_1 = \left(\frac{A_1}{A_2}\right) F_2 = \left(\frac{r_1}{r_2}\right)^2 F_2 = \left(\frac{2\text{ cm}}{10\text{ cm}}\right)^2 (5000\text{ N}) = \frac{1}{25} \times 5000\text{ N} = 200\text{ N}
$$

</details>

2. An open U-tube contains water ($\rho_1 = 1000\text{ kg/m}^3$) and an unknown immiscible oil in the other arm. Above the common interface, the water column is $12\text{ cm}$ tall and the oil column is $15\text{ cm}$ tall. What is the density $\rho_2$ of the oil?

<details>
<summary>Show Answer & Explanation</summary>

At the horizontal level of the interface, the pressures in both arms are equal, giving $\rho_1 h_1 = \rho_2 h_2$:

$$
\rho_2 = \rho_1 \frac{h_1}{h_2} = 1000 \times \frac{12\text{ cm}}{15\text{ cm}} = 800\text{ kg/m}^3
$$

</details>

3. Why is mercury used in a standard Torricelli barometer instead of water, even though any liquid could in principle be used?

<details>
<summary>Show Answer & Explanation</summary>

From $P_0 = \rho g h$, the column height $h$ needed to balance atmospheric pressure is inversely proportional to the liquid's density $\rho$. Mercury has a very high density ($13.6 \times 10^3\text{ kg/m}^3$), which keeps the barometer column to a practical, reasonable height ($760\text{ mm} = 0.760\text{ m}$).

</details>

