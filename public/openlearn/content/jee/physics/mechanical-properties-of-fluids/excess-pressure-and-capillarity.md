## Introduction

Have you ever wondered why tiny soap bubbles are perfectly spherical, why water climbs up a narrow glass straw all by itself, or how tall trees draw water from their roots to their highest leaves without a mechanical pump? The answer to all of these lies in **surface tension**, which creates two remarkable phenomena: **excess pressure** across curved liquid surfaces and **capillarity** in narrow tubes.

Think of a stretched balloon. Because the rubber skin is under tension, it squeezes the air inside, making the internal pressure higher than the outside atmospheric pressure. A liquid surface behaves in a very similar way: surface tension acts like an elastic skin trying to minimize surface area, which compresses the fluid on the concave side of any curved interface.

Before diving into this lesson, you should be comfortable with:
- **Hydrostatic pressure** ($P = P_0 + \rho g h$) and **Pascal's law** (pressure at the same horizontal level in a continuous, static fluid is equal).
- **Surface tension** ($T$ or $S$), defined as force per unit length ($F = T \cdot l$) acting tangentially along a liquid surface.

---

## Excess Pressure Inside Curved Surfaces

Whenever a liquid-gas interface is curved, the pressure on the **concave** side is always greater than the pressure on the **convex** side. Let us see how much greater it is for bubbles and drops.

### Excess Pressure Inside a Soap Bubble

A soap bubble is a thin spherical liquid film with air both inside and outside. Because the film has **two** free surfaces (an inner surface and an outer surface), surface tension pulls along two circumferences when we slice the bubble in half.

Consider a spherical soap bubble of radius $r$, surface tension $T$, internal pressure $p$, and external atmospheric pressure $p_a$. Imagine cutting the bubble into two hemispheres and examining the equilibrium of one hemisphere.

1. **Force due to excess pressure:** The excess pressure $(p - p_a)$ pushes outward on the circular cross-sectional area $\pi r^2$:

$$
F_{\text{pressure}} = (p - p_a)\pi r^2
$$

2. **Force due to surface tension:** Because there are two surfaces (inner and outer), surface tension pulls the hemisphere inward along twice the circumference $2(2\pi r)$:

$$
F_{\text{ST}} = T \times 2(2\pi r) = 4\pi r T
$$

3. **Equilibrium balance:** For the hemisphere to remain in equilibrium, these two forces must balance:

$$
(p - p_a)\pi r^2 = 4\pi r T
$$

Dividing both sides by $\pi r^2$ gives the excess pressure inside a soap bubble:

$$
p - p_a = \frac{4T}{r}
$$

### Excess Pressure Inside a Liquid Drop

Unlike a soap bubble, a **liquid drop** (such as a raindrop in air) is completely filled with liquid, so it has only **one** free surface in contact with air. Repeating the same hemisphere force balance with a single circumference $2\pi r$ gives:

$$
(p - p_a)\pi r^2 = T(2\pi r)
$$

$$
p - p_a = \frac{2T}{r}
$$

### Excess Pressure Inside an Air Bubble in a Liquid

An **air bubble submerged inside a liquid** also has only **one** liquid-air interface (the air is inside, and the liquid surrounds it). Therefore, the excess pressure inside an air bubble in a liquid is identical in form to that of a liquid drop:

$$
p - p_a = \frac{2T}{r}
$$

Notice the key takeaway: **as you cross a curved interface from the convex side to the concave side, the pressure jumps up by $\frac{2T}{R}$ per surface** (or $\frac{4T}{R}$ for a thin soap film with two surfaces).

---

## Worked Examples: Excess Pressure

### Example 1: Pressure Difference Across a Thick Soap Bubble

**Idea / Strategy:** A thick soap bubble has a noticeable wall thickness, meaning its inner radius $R_1$ and outer radius $R_2$ are different. Instead of lumping both surfaces together as $\frac{4S}{r}$, apply the single-surface jump $\frac{2S}{R}$ separately as you move from the outside air (pressure $P_0$) across the outer surface, through the soap liquid, and across the inner surface to the trapped air (pressure $P_1$).

Let the surface tension of the soap solution be $S$.
- Moving from outside air ($P_0$) across the outer convex-to-concave interface of radius $R_2$ into the soap film, the pressure increases by $\frac{2S}{R_2}$.
- Moving from the soap film across the inner convex-to-concave interface of radius $R_1$ into the inner air cavity ($P_1$), the pressure increases again by $\frac{2S}{R_1}$.

Adding both jumps gives the internal pressure $P_1$:

$$
P_0 + \frac{2S}{R_1} + \frac{2S}{R_2} = P_1
$$

Thus, the pressure difference between inside and outside the thick soap bubble is:

$$
P_1 - P_0 = 2S\left(\frac{1}{R_1} + \frac{1}{R_2}\right)
$$

### Example 2: Multi-Bubble System with Three Interfaces

**Idea / Strategy:** When multiple soap films enclose nested or adjacent regions with atmospheric pressure $P_0$ on both outer sides, trace a path from one side (at $P_0$) to the other (also at $P_0$). Add $\frac{4S}{R}$ whenever you cross from the convex side to the concave side of a soap film, and subtract $\frac{4S}{R}$ whenever you cross from the concave side to the convex side.

Suppose a system of three thin soap-film interfaces of radii $R_1$, $R_2$, and $R_3$ separates regions between atmospheric pressure $P_0$ on the left and $P_0$ on the right, where the first interface curves with its concave side to the right and the second and third curve with their concave sides to the left. Starting from the left at pressure $P_0$:
1. Crossing the first soap film (radius $R_1$, convex to concave): pressure becomes $P_0 + \frac{4S}{R_1}$.
2. Crossing the second soap film (radius $R_2$, concave to convex): pressure drops by $\frac{4S}{R_2}$.
3. Crossing the third soap film (radius $R_3$, concave to convex): pressure drops by $\frac{4S}{R_3}$, reaching the right side at $P_0$.

Equating the final pressure to $P_0$:

$$
P_0 + \frac{4S}{R_1} - \frac{4S}{R_2} - \frac{4S}{R_3} = P_0
$$

This simplifies directly to the geometric relation:

$$
\frac{1}{R_1} = \frac{1}{R_2} + \frac{1}{R_3}
$$

### Example 3: Radius of the Common Surface of Two Contacting Bubbles

**Idea / Strategy:** Two soap bubbles of radii $r_1$ and $r_2$ ($r_1 < r_2$) coalesce to share a common soap film. Because the smaller bubble has a higher internal pressure ($P_1 > P_2$), it pushes the common film so that the common surface bulges into the larger bubble. The pressure difference $P_1 - P_2$ must equal the excess pressure $\frac{4T}{r}$ across the common film of radius of curvature $r$.

Let the outside atmospheric pressure be $P_0$.
- Pressure inside the smaller bubble: $P_1 = P_0 + \frac{4T}{r_1}$
- Pressure inside the larger bubble: $P_2 = P_0 + \frac{4T}{r_2}$

Since $r_1 < r_2$, we have $P_1 > P_2$. Consider a small element of area $\Delta A$ on the common film in equilibrium:

$$
P_1(\Delta A) - P_2(\Delta A) = \frac{4T}{r}\Delta A
$$

Canceling $\Delta A$ and substituting $P_1 - P_2 = \frac{4T}{r_1} - \frac{4T}{r_2}$:

$$
\frac{4T}{r_1} - \frac{4T}{r_2} = \frac{4T}{r}
$$

Dividing by $4T$:

$$
\frac{1}{r} = \frac{1}{r_1} - \frac{1}{r_2} = \frac{r_2 - r_1}{r_1 r_2}
$$

$$
r = \frac{r_1 r_2}{r_2 - r_1}
$$

### Example 4: Total Pressure Inside an Air Bubble Below Water

**Idea / Strategy:** An air bubble at depth $h$ below a water surface experiences both hydrostatic pressure ($P_{\text{atm}} + h\rho g$) just outside it and an additional excess pressure $\frac{2T}{r}$ across its single liquid-air interface.

**Problem:** Calculate the excess pressure within an air bubble of radius $0.1\text{ mm}$ in water. If the bubble is formed $10\text{ cm}$ below the water surface when atmospheric pressure is $1.013 \times 10^5\text{ Pa}$, find the total pressure inside the bubble. (Surface tension of water $T = 73 \times 10^{-3}\text{ N/m}$, $\rho = 10^3\text{ kg/m}^3$, $g = 9.8\text{ m/s}^2$.)

**Solution:**
1. Convert units to SI: $r = 0.1\text{ mm} = 0.1 \times 10^{-3}\text{ m}$, $h = 10\text{ cm} = 10 \times 10^{-2}\text{ m}$.
2. Excess pressure inside the air bubble (one surface):

$$
P_{\text{excess}} = \frac{2T}{r} = \frac{2 \times 73 \times 10^{-3}}{0.1 \times 10^{-3}} = 1460\text{ Pa}
$$

3. Hydrostatic pressure contribution at depth $h$:

$$
h\rho g = (10 \times 10^{-2}) \times 10^3 \times 9.8 = 980\text{ Pa}
$$

4. Total pressure inside the bubble:

$$
P_{\text{in}} = P_{\text{atm}} + h\rho g + \frac{2T}{r} = 101300 + 980 + 1460 = 103740\text{ Pa} \approx 1.037 \times 10^5\text{ Pa}
$$

### Example 5: Capillary Manometer Pressure Correction

**Idea / Strategy:** In a U-tube manometer with limbs of different capillary radii, the curved meniscus in each limb reduces the pressure just below the meniscus relative to the gas pressure above it (assuming a wetting liquid with $\theta = 0^\circ$). Account for both pressure drops $\frac{2T}{r_1}$ and $\frac{2T}{r_2}$ before applying Pascal's law at the lower liquid level.

**Problem:** The limbs of a manometer consist of uniform capillary tubes of radii $r_1 = 14 \times 10^{-4}\text{ m}$ and $r_2 = 7.2 \times 10^{-4}\text{ m}$. Find the correct pressure difference $P_1 - P_2$ if the liquid level in the narrower tube stands $h = 0.2\text{ m}$ above that in the broader tube. (Density of liquid $\rho = 10^3\text{ kg/m}^3$, surface tension $T = 72 \times 10^{-3}\text{ N/m}$, $g = 9.8\text{ m/s}^2$.)

**Solution:**
1. The pressure just below the meniscus in the broader tube (pressure $P_1$ above) is $P_1 - \frac{2T}{r_1}$, and in the narrower tube (pressure $P_2$ above) is $P_2 - \frac{2T}{r_2}$.
2. Equating pressures at the horizontal level of the meniscus in the broader tube:

$$
\left(P_1 - \frac{2T}{r_1}\right) - \left(P_2 - \frac{2T}{r_2}\right) = h\rho g
$$

3. Rearranging for $P_1 - P_2$:

$$
P_1 - P_2 = h\rho g - 2T\left(\frac{1}{r_2} - \frac{1}{r_1}\right)
$$

4. Substituting the given values:

$$
P_1 - P_2 = (0.2 \times 10^3 \times 9.8) - 2 \times 72 \times 10^{-3}\left(\frac{1}{7.2 \times 10^{-4}} - \frac{1}{14 \times 10^{-4}}\right)
$$

$$
P_1 - P_2 = 1960 - 97 = 1863\text{ Pa}
$$

---

## Cohesive vs. Adhesive Forces and Contact Angle

Why does water curve upward along the walls of a glass beaker while mercury curves downward? It comes down to a tug-of-war between two molecular forces:
- **Cohesive force ($F_c$):** The attractive force between molecules of the **same** substance (for example, water-water or mercury-mercury).
- **Adhesive force ($F_a$):** The attractive force between molecules of **different** substances (for example, water-glass or mercury-glass).

![Diagram showing a liquid droplet resting on a solid surface with the contact angle at the three-phase boundary](assets/contact-angle.webp)
*Figure: Contact angle formed at the solid-liquid-gas boundary, governed by the balance of cohesive and adhesive forces.*

Near the solid wall, a liquid molecule experiences a resultant force $F_R$ from both $F_a$ and $F_c$. Since a static liquid surface always adjusts to stay perpendicular to the net force acting on it, the liquid surface curves near the wall.

The **contact angle ($\theta_C$)** is defined as the angle between the tangent to the liquid surface at the point of contact and the solid surface **inside** the liquid. Its value determines whether the liquid wets the solid or forms droplets:

| Regime | Force Balance | Contact Angle ($\theta_C$) | Meniscus Shape & Behavior |
| :--- | :--- | :--- | :--- |
| **Wetting** (e.g., water on glass) | $F_a > F_c$ | $\theta_C < 90^\circ$ (acute) | Concave meniscus; liquid spreads on the surface and climbs the wall |
| **Intermediate** (e.g., silver-water) | $F_c > F_a$ (vertical resultant along wall) | $\theta_C = 90^\circ$ | Flat meniscus right up to the wall; no rise or depression |
| **Non-wetting** (e.g., mercury on glass) | $F_c \gg F_a$ | $\theta_C > 90^\circ$ (obtuse) | Convex meniscus; liquid pulls away from the wall and forms droplets |

---

## Capillary Rise and Jurin's Relation

When a very narrow tube (a **capillary tube**) of radius $r$ is dipped vertically into a liquid of density $\rho$ and surface tension $T$ (or $S$), the liquid either rises or falls inside the tube until the weight of the liquid column balances the surface tension effect.

![Diagram illustrating capillary rise of water in a narrow tube with a concave meniscus](assets/capillary-rise.webp)
*Figure: Capillary rise of a wetting liquid in a narrow tube, where the curved meniscus supports a liquid column of height h.*

### Method I: Pascal's Law and Meniscus Radius

Consider a capillary tube of radius $r$ dipped in a wetting liquid (contact angle $\theta$). The liquid forms a concave meniscus of radius of curvature $R$.

1. **Geometry of the meniscus:** From the enlarged triangle formed by the center of curvature of the meniscus, the contact point, and the tube axis, the radius of the tube $r$ and the meniscus radius $R$ are related by:

$$
R = \frac{r}{\cos\theta}
$$

2. **Pressure balance by Pascal's law:** Take point $A$ on the flat free surface outside the tube (at atmospheric pressure $P_A$) and point $B$ inside the tube at the same horizontal level. By Pascal's law:

$$
P_A = P_B
$$

If $C$ is a point just below the curved meniscus inside the tube and $h$ is the height of the liquid column, then $P_B = P_C + \rho g h$, so:

$$
P_A - P_C = \rho g h
$$

3. **Equating with excess pressure:** Since point $A$ (above the meniscus, at the same atmospheric pressure) is on the concave side and $C$ is on the convex side of the meniscus:

$$
P_A - P_C = \frac{2T}{R} = \frac{2T\cos\theta}{r}
$$

Equating the two expressions for $P_A - P_C$:

$$
\frac{2T\cos\theta}{r} = \rho g h \implies h = \frac{2T\cos\theta}{r\rho g}
$$

### Method II: Direct Pressure Jump Across the Meniscus

Using $S$ for surface tension and $R$ for the radius of curvature of the meniscus, we can start at atmospheric pressure $P_0$ just above the meniscus, step down across the meniscus to get $P_0 - \frac{2S}{R}$, and step down through the liquid column of height $h$ to reach the outside surface level (which is at $P_0$):

$$
P_0 - \frac{2S}{R} + \rho g h = P_0
$$

$$
h = \frac{2S}{\rho g R}
$$

Since $R = \frac{r}{\cos\theta}$, both methods give the exact same capillary rise formula!

### Jurin's Relation

For the same liquid and tube material (so $T$, $\theta$, $\rho$, and $g$ are constant), the capillary rise $h$ is inversely proportional to the tube radius $r$:

$$
h \propto \frac{1}{r} \implies h_1 r_1 = h_2 r_2
$$

This inverse relationship is known as **Jurin's relation**.

---

## Worked Examples: Capillarity

### Example 6: Capillary Rise of Water in Glass Tubes

**Idea / Strategy:** Identify whether the problem gives the tube's diameter or radius, convert all lengths to meters, and substitute directly into $h = \frac{2T\cos\theta}{r\rho g}$.

**Part A (Diameter $1\text{ mm}$):** Calculate the height to which water will rise in a capillary tube of diameter $1 \times 10^{-3}\text{ m}$. (Given: $T = 0.072\text{ N/m}$, $\theta = 0^\circ$, $g = 9.8\text{ m/s}^2$, $\rho = 1000\text{ kg/m}^3$.)

**Solution:**
Here, the radius is $r = \frac{1 \times 10^{-3}}{2} = 5 \times 10^{-4}\text{ m}$.

$$
h = \frac{2T\cos\theta}{r\rho g} = \frac{2 \times 0.072 \times \cos 0^\circ}{5 \times 10^{-4} \times 1000 \times 9.8} = 2.94 \times 10^{-2}\text{ m}
$$

**Part B (Radius $1\text{ mm}$):** Find the rise $h$ of water in a glass capillary of radius $r = 1\text{ mm}$ if $S = 0.075\text{ N/m}$, $\theta_C = 0^\circ$, $\rho = 1000\text{ kg/m}^3$, and $g = 10\text{ m/s}^2$.

**Solution:**

$$
h = \frac{2S\cos\theta_C}{r\rho g} = \frac{2 \times 0.075 \times 1}{1 \times 10^{-3} \times 1000 \times 10} = 0.015\text{ m} = 1.5\text{ cm}
$$

### Example 7: Using Jurin's Relation

**Idea / Strategy:** When only the capillary radius changes for the same liquid, use $h_1 r_1 = h_2 r_2$ instead of recalculating $T$, $\rho$, and $g$.

**Problem:** Water rises to a height of $20\text{ mm}$ in a capillary. If the radius of the capillary is made one-third of its previous value, what is the new value of the capillary rise?

**Solution:**
Using $h_1 r_1 = h_2 r_2$ with $r_2 = \frac{r_1}{3}$:

$$
\frac{h_2}{h_1} = \frac{r_1}{r_2} = \frac{1}{1/3} = 3
$$

$$
h_2 = 3 h_1 = 3 \times 20\text{ mm} = 60\text{ mm}
$$

### Example 8: Surface Tension from a U-Tube with Different Capillary Radii

**Idea / Strategy:** Start at atmospheric pressure $P_0$ above the meniscus in the left limb (meniscus radius $R_1$, height $h_1$), travel down to the bottom and back up to the meniscus in the right limb (meniscus radius $R_2$, height $h_2$), and equate the final pressure to $P_0$.

Let the liquid of density $\rho$ and surface tension $S$ wet both limbs of a U-tube, standing at heights $h_1$ and $h_2$ with meniscus radii $R_1$ and $R_2$. Tracing pressure from the left air-liquid interface ($P_0$) to the right air-liquid interface ($P_0$):

$$
P_0 - \frac{2S}{R_1} + \rho g h_1 - \rho g h_2 + \frac{2S}{R_2} = P_0
$$

Canceling $P_0$ and isolating $S$:

$$
2S\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \rho g (h_1 - h_2)
$$

$$
S = \frac{\rho g (h_1 - h_2)}{2\left(\frac{1}{R_1} - \frac{1}{R_2}\right)}
$$

### Example 9: Mercury Dip in a Glass Capillary

**Idea / Strategy:** For a non-wetting liquid like mercury in glass ($\theta_C > 90^\circ$), the meniscus is **convex upward**. Crossing downward from atmospheric pressure $P_0$ above the meniscus into the mercury **increases** the pressure by $\frac{2S}{R}$, so the liquid level inside the capillary must sit **below** the outside free surface to match $P_0$.

![Comparison diagram of capillary rise of water (concave meniscus) versus capillary depression of mercury (convex meniscus)](content/jee/chemistry/states-of-matter/assets/capillary-action.webp)
*Figure: Comparison of capillary rise in a wetting liquid (water, concave meniscus) and capillary dip in a non-wetting liquid (mercury, convex meniscus).*

Let the mercury level inside the capillary dip by a depth $h$ below the outside surface, and let $R$ be the radius of curvature of the convex meniscus. Starting at $P_0$ just above the meniscus inside the tube and moving down to the meniscus, then up by $h$ to match the outside surface pressure $P_0$:

$$
P_0 + \frac{2S}{R} - \rho g h = P_0
$$

$$
h = \frac{2S}{\rho g R}\quad \text{(dip)}
$$

### Example 10: Capillary Tube Cut at Half Its Equilibrium Height

**Idea / Strategy:** Water never overflows from a capillary tube of insufficient length. Instead, the meniscus flattens out increasing its effective contact angle $\theta'_C$ until the new equilibrium height matches the available length of the tube.

**Problem:** Water ($\theta_C = 0^\circ$) rises to a height $h$ in a long capillary tube. What will be the contact angle between the tube and water when the capillary tube is cut at a height $\frac{h}{2}$ above the liquid reservoir?

**Solution:**
1. Before cutting, the full height $h$ satisfies (with $\theta_C = 0^\circ$ and tube radius $R$):

$$
h = \frac{2S}{\rho g R}\cos 0^\circ = \frac{2S}{\rho g R}
$$

2. After cutting the tube at $\frac{h}{2}$, the water rises to the top rim and stops with a new contact angle $\theta'_C$:

$$
\frac{h}{2} = \frac{2S}{\rho g R}\cos\theta'_C
$$

3. Substituting $h = \frac{2S}{\rho g R}$:

$$
\frac{h}{2} = h \cos\theta'_C \implies \cos\theta'_C = \frac{1}{2} \implies \theta'_C = 60^\circ
$$

### Example 11: Mass Supported by Surface Tension

**Idea / Strategy:** The upward vertical component of the surface tension force acting around the inner perimeter $2\pi r$ of a capillary tube supports the weight $mg$ of the risen liquid column.

If a liquid of surface tension $S$ rises in a capillary tube of radius $r$ with contact angle $\theta_C$, the upward surface tension force balances the weight $mg$ of the supported column:

$$
S (2\pi r) \cos\theta_C = mg
$$

Notice what happens if the mass $m$ to be supported increases: $|\cos\theta_C|$ increases accordingly, up to its maximum physical limit ($|\cos\theta_C| \le 1$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Excess pressure (soap bubble) | $\Delta P = \frac{4T}{r}$ | Pressure difference across two spherical films ($\text{Pa}$) |
| Excess pressure (liquid drop / air bubble in liquid) | $\Delta P = \frac{2T}{r}$ | Pressure difference across a single spherical interface ($\text{Pa}$) |
| Common surface radius (two soap bubbles, $r_1 < r_2$) | $r = \frac{r_1 r_2}{r_2 - r_1}$ | Radius of curvature of shared film bulging into larger bubble ($\text{m}$) |
| Capillary manometer correction | $P_1 - P_2 = h\rho g - 2T\left(\frac{1}{r_2} - \frac{1}{r_1}\right)$ | True pressure difference accounting for capillary rise ($\text{Pa}$) |
| Meniscus radius of curvature | $R = \frac{r}{\cos\theta}$ | Connects meniscus radius $R$ to tube radius $r$ and contact angle $\theta$ ($\text{m}$) |
| Capillary rise / dip height | $h = \frac{2T\cos\theta}{r\rho g} = \frac{2S}{\rho g R}$ | Height of liquid column supported by surface tension ($\text{m}$) |
| Jurin's relation | $h_1 r_1 = h_2 r_2$ | Constant product of height and radius for a given liquid-solid pair ($\text{m}^2$) |
| Mass supported by surface tension | $S \cdot 2\pi r \cos\theta_C = mg$ | Vertical surface tension force balancing weight of liquid column ($\text{N}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake | Correct Physics |
| :--- | :--- |
| Using $\frac{4T}{r}$ for an **air bubble inside a liquid** just because it is called a "bubble." | An air bubble inside a liquid has only **one** liquid-air interface, so its excess pressure is $\frac{2T}{r}$, not $\frac{4T}{r}$. Only a soap bubble in air has two surfaces. |
| Thinking water **overflows like a fountain** when a capillary tube is shorter than the equilibrium height $h$. | Water **never** overflows from a short capillary; the meniscus adjusts its curvature and contact angle ($\cos\theta'_C = \frac{h_{\text{tube}}}{h}$) to stay in equilibrium at the rim. |
| Substituting **diameter** directly for $r$ in $\frac{2T\cos\theta}{r\rho g}$, or forgetting to convert $\text{mm}$ and $\text{cm}$ to meters. | Always halve the diameter to get the radius $r$, and convert all lengths to meters ($\text{m}$) before calculating. |
| Assuming the **common film** between two contacting bubbles is flat or curves toward the smaller bubble. | The smaller bubble has the **higher** internal pressure ($P_1 > P_2$), so it pushes the common film to bulge **into the larger bubble**. |

---

## Quick Check (Try It Yourself)

**Question 1:** Two soap bubbles of radii $3\text{ cm}$ and $6\text{ cm}$ come into contact with each other. What is the radius of curvature of their common surface, and which way does it bulge?

<details>
<summary>Show Answer & Explanation</summary>

The radius of curvature of the common surface is **$6\text{ cm}$**, and it bulges **into the larger ($6\text{ cm}$) bubble**.

Using the contacting-bubbles formula with $r_1 = 3\text{ cm}$ and $r_2 = 6\text{ cm}$:

$$r = \frac{r_1 r_2}{r_2 - r_1} = \frac{3 \times 6}{6 - 3} = \frac{18}{3} = 6\text{ cm}$$

Because the smaller bubble has a higher internal pressure ($P_1 > P_2$), the common film bulges toward the larger bubble.

</details>

**Question 2:** Water rises to a height of $24\text{ mm}$ in a clean glass capillary tube ($\theta_C = 0^\circ$). If the tube is cut so that only $12\text{ mm}$ projects above the water surface, what is the new contact angle at the rim?

<details>
<summary>Show Answer & Explanation</summary>

The new contact angle is **$60^\circ$**.

Since the tube is cut at $h' = 12\text{ mm} = \frac{h}{2}$, the water rises to the rim and adjusts its contact angle $\theta'_C$:

$$h' = h \cos\theta'_C \implies 12 = 24 \cos\theta'_C \implies \cos\theta'_C = \frac{1}{2} \implies \theta'_C = 60^\circ$$

</details>

**Question 3:** A capillary tube of radius $r$ allows water to rise to a height of $15\text{ mm}$. If a second capillary tube of the same glass has radius $\frac{r}{2}$, how high will water rise in it?

<details>
<summary>Show Answer & Explanation</summary>

Water will rise to a height of **$30\text{ mm}$**.

By Jurin's relation ($h_1 r_1 = h_2 r_2$):

$$h_2 = h_1 \frac{r_1}{r_2} = 15\text{ mm} \times \frac{r}{r/2} = 30\text{ mm}$$

</details>

