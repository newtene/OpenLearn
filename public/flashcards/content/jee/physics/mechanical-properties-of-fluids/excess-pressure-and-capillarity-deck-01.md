---
deckId: "jee-physics-mechanical-properties-of-fluids-excess-pressure-and-capillarity-deck-01"
lessonId: "jee-physics-mechanical-properties-of-fluids-excess-pressure-and-capillarity"
title: "Excess Pressure and Capillarity Deck 1"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Core concepts of excess pressure inside soap bubbles, liquid drops, and air bubbles, along with cohesive forces and contact angles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [excess-pressure, surface-tension, soap-bubble]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Why is the pressure on the concave side of any curved liquid-gas interface always greater than the pressure on the convex side?
**Hint:** Think about the inward contracting tendency of surface tension acting like an elastic membrane.
**Solution:**
**Answer:**
1. Surface tension acts tangentially along the liquid surface, trying to minimize surface area.
2. For a curved surface, the inward pull of surface tension components does not cancel out.
3. To maintain mechanical equilibrium against this inward elastic force, the fluid on the concave side must exert a higher outward pressure than the fluid on the convex side.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [excess-pressure, soap-bubble, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the formula for the excess pressure inside a spherical soap bubble of radius $r$ and surface tension $T$?
**Hint:** Remember how many free liquid-gas surfaces a soap bubble possesses.
**Solution:**
**Answer:**
1. A soap bubble has **two** free surfaces (inner and outer) in contact with air.
2. The inward force due to surface tension is $T \times 2(2\pi r) = 4\pi r T$.
3. Balancing this against the outward excess pressure force $(p - p_a)\pi r^2$ gives $p - p_a = \frac{4T}{r}$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [excess-pressure, liquid-drop, air-bubble]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the formula for the excess pressure inside a liquid drop or an air bubble submerged in a liquid of surface tension $T$ and radius $r$?
**Hint:** Count how many free liquid-air interfaces exist for a solid liquid drop versus a soap bubble.
**Solution:**
**Answer:**
1. A liquid drop or a submerged air bubble has only **one** free liquid-gas interface.
2. The inward surface tension force is $T \times (2\pi r) = 2\pi r T$.
3. Equating this to the excess pressure force $(p - p_a)\pi r^2$ yields $p - p_a = \frac{2T}{r}$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [excess-pressure, thick-soap-bubble, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Write the general formula for the pressure difference across a thick soap bubble with distinct inner radius $R_1$ and outer radius $R_2$.
**Hint:** Add the pressure jumps across both individual surfaces separately.
**Solution:**
**Answer:**
1. Crossing the outer surface of radius $R_2$ into the soap film adds $\frac{2S}{R_2}$.
2. Crossing the inner surface of radius $R_1$ into the interior air adds $\frac{2S}{R_1}$.
3. The total pressure difference is $\Delta P = 2S\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [common-surface, coalescing-bubbles, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the formula for the radius of curvature $r$ of the common film when two soap bubbles of radii $r_1$ and $r_2$ ($r_1 < r_2$) coalesce?
**Hint:** Express the pressure difference between the two bubbles using excess pressure formulas.
**Solution:**
**Answer:**
1. The pressure difference across the shared film is $\frac{4T}{r_1} - \frac{4T}{r_2} = \frac{4T}{r}$.
2. Dividing by $4T$ gives $\frac{1}{r} = \frac{1}{r_1} - \frac{1}{r_2}$.
3. Solving for $r$ yields $r = \frac{r_1 r_2}{r_2 - r_1}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [surface-tension, force-balance, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Write the force balance equation used to derive excess pressure for a spherical liquid drop cut into two hemispheres.
**Hint:** Equate outward excess pressure force over cross-sectional area to inward surface tension force along perimeter.
**Solution:**
**Answer:**
1. Outward force due to excess pressure $(p - p_a)$ acting on cross-sectional area $\pi r^2$: $F_{\text{press}} = (p - p_a)\pi r^2$.
2. Inward force due to surface tension $T$ acting along circumference $2\pi r$: $F_{\text{ST}} = T(2\pi r)$.
3. Equating both gives $(p - p_a)\pi r^2 = 2\pi r T \implies p - p_a = \frac{2T}{r}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [excess-pressure, thick-soap-bubble, derivation]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Derive the excess pressure inside a thick soap bubble having inner radius $R_1$, outer radius $R_2$, and surface tension $S$.
**Hint:** Apply the single-surface pressure jump $\frac{2S}{R}$ successively across both interfaces.
**Solution:**
**Answer:**
1. Let outside atmospheric pressure be $P_0$.
2. Crossing the outer surface of radius $R_2$ into the soap film increases pressure by $\frac{2S}{R_2}$.
3. Crossing the inner surface of radius $R_1$ into the trapped air ($P_1$) increases pressure by another $\frac{2S}{R_1}$.
4. Thus, $P_1 - P_0 = 2S\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [coalescing-bubbles, common-surface, derivation]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Derive the radius of curvature $r$ of the common film formed when two soap bubbles of radii $r_1$ and $r_2$ ($r_1 < r_2$) coalesce.
**Hint:** Equate the pressure difference between the two bubbles to the excess pressure across the shared soap film.
**Solution:**
**Answer:**
1. Pressure inside smaller bubble: $P_1 = P_0 + \frac{4T}{r_1}$. Pressure inside larger bubble: $P_2 = P_0 + \frac{4T}{r_2}$.
2. Since $r_1 < r_2$, $P_1 > P_2$, so the common film bulges into the larger bubble with excess pressure $\frac{4T}{r}$.
3. Equating pressure difference: $P_1 - P_2 = \frac{4T}{r_1} - \frac{4T}{r_2} = \frac{4T}{r}$.
4. Simplifying gives $\frac{1}{r} = \frac{1}{r_1} - \frac{1}{r_2}$, so $r = \frac{r_1 r_2}{r_2 - r_1}$.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cohesive-force, adhesive-force, contact-angle]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Define cohesive forces and adhesive forces in the context of fluid behavior at solid boundaries.
**Hint:** Think about whether the molecules are identical or different.
**Solution:**
**Answer:**
1. **Cohesive force ($F_c$):** The attractive force between molecules of the **same** substance (e.g., water-water molecules).
2. **Adhesive force ($F_a$):** The attractive force between molecules of **different** substances (e.g., water-glass molecules).
3. The competition between $F_c$ and $F_a$ determines the contact angle and whether a liquid wets a solid.

## Card 10
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [contact-angle, wetting, non-wetting]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Compare wetting and non-wetting liquids in terms of the relative strength of cohesive ($F_c$) and adhesive ($F_a$) forces and their contact angles ($\theta_C$).
**Hint:** Think of water on glass versus mercury on glass.
**Solution:**
**Answer:**
1. **Wetting liquid (e.g., water on clean glass):** Adhesive forces dominate ($F_a > F_c$), resulting in an acute contact angle ($\theta_C < 90^\circ$) and a concave meniscus.
2. **Non-wetting liquid (e.g., mercury on glass):** Cohesive forces dominate ($F_c \gg F_a$), resulting in an obtuse contact angle ($\theta_C > 90^\circ$) and a convex meniscus.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [meniscus-shape, contact-angle, water-mercury]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Why does water form a concave meniscus against a clean glass wall while mercury forms a convex meniscus?
**Hint:** Compare cohesive forces within the liquid to adhesive forces between the liquid and glass.
**Solution:**
**Answer:**
1. For water on glass, adhesive forces exceed cohesive forces ($F_a > F_c$), pulling the liquid up the walls and creating a concave meniscus ($\theta_C < 90^\circ$).
2. For mercury on glass, cohesive forces far exceed adhesive forces ($F_c \gg F_a$), causing mercury atoms to pull away from the glass and form a convex meniscus ($\theta_C > 90^\circ$).

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [submerged-bubble, hydrostatic-pressure, excess-pressure]
- **Source:** excess-pressure-and-capillarity.md

**Front:** An air bubble of radius $r$ is formed at depth $h$ below the surface of water of density $\rho$. Write the exact expression for the total pressure inside the bubble.
**Hint:** Account for atmospheric pressure, hydrostatic pressure, and the excess pressure across a single liquid-gas interface.
**Solution:**
**Answer:**
1. Atmospheric pressure at the water surface is $P_{\text{atm}}$.
2. Hydrostatic pressure at depth $h$ is $\rho g h$.
3. Excess pressure across the single liquid-air interface of the air bubble is $\frac{2T}{r}$.
4. Total internal pressure $P_{\text{in}} = P_{\text{atm}} + \rho g h + \frac{2T}{r}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [manometer, pressure-correction, capillary-radius]
- **Source:** excess-pressure-and-capillarity.md

**Front:** In a U-tube manometer with limbs of different capillary radii $r_1$ and $r_2$, why must the capillary pressure drops be accounted for when measuring gas pressure differences?
**Hint:** Each meniscus creates a pressure drop $\frac{2T}{r}$ right below the liquid surface.
**Solution:**
**Answer:**
1. The pressure immediately below a curved meniscus is lower than the gas pressure above it by $\frac{2T}{r}$ (for wetting liquids).
2. Because the two limbs have unequal radii $r_1 \neq r_2$, the pressure corrections $\frac{2T}{r_1}$ and $\frac{2T}{r_2}$ do not cancel out.
3. Failing to subtract these meniscus pressure drops leads to systematic errors in measuring the true pressure difference $P_1 - P_2$.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [pressure-jump, spherical-interface, concave-convex]
- **Source:** excess-pressure-and-capillarity.md

**Front:** State the rule for determining whether pressure increases or decreases when crossing a curved liquid-gas interface.
**Hint:** Think about concave versus convex sides.
**Solution:**
**Answer:**
1. When crossing any curved liquid-gas interface from the **convex side to the concave side**, the pressure **increases** by $\frac{2T}{R}$ per surface.
2. Conversely, when crossing from the concave side to the convex side, the pressure decreases by $\frac{2T}{R}$ per surface.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, soap-bubble, air-bubble]
- **Source:** excess-pressure-and-capillarity.md

**Front:** **JEE Trap:** A student uses the formula $\Delta P = \frac{4T}{r}$ to calculate the excess pressure inside an air bubble trapped deep inside a beaker of water. Explain why this is incorrect.
**Hint:** Count the number of free liquid-gas surfaces for an air bubble inside liquid versus a soap bubble in air.
**Solution:**
**Answer:**
1. An air bubble inside a liquid has only **one** liquid-air interface (air is inside, water surrounds it).
2. A soap bubble in air has **two** free surfaces (inner and outer liquid-air films).
3. The correct excess pressure for an air bubble in liquid is $\frac{2T}{r}$, not $\frac{4T}{r}$.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, soap-bubble, pressure-difference]
- **Source:** excess-pressure-and-capillarity.md

**Front:** **JEE Trap:** When two soap bubbles of unequal radii are blown at opposite ends of a narrow connecting tube, what happens to the smaller bubble? Explain the physical reason.
**Hint:** Compare the excess pressures inside the smaller and larger bubbles.
**Solution:**
**Answer:**
1. Excess pressure is inversely proportional to radius ($\Delta P \propto \frac{1}{r}$), so the smaller bubble has a higher internal pressure than the larger bubble.
2. Air flows from the higher pressure region (smaller bubble) to the lower pressure region (larger bubble).
3. Consequently, the smaller bubble shrinks and blows air into the larger bubble until it disappears.

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [contact-angle, solid-liquid-interface, diagram]
- **Asset:** assets/contact-angle.webp
- **Source:** excess-pressure-and-capillarity.md

**Front:** In the contact angle diagram, exactly where is the contact angle $\theta_C$ measured with respect to the solid surface?
**Hint:** Look at the three-phase boundary where solid, liquid, and gas meet.
**Solution:**
**Answer:**
1. The contact angle $\theta_C$ is measured inside the liquid.
2. It is the angle between the tangent drawn to the liquid surface at the contact point and the solid surface, pointing toward the interior of the liquid droplet.

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, excess-pressure, soap-bubble]
- **Source:** excess-pressure-and-capillarity.quiz.json

**Front:** **Quiz Check:** Why does a soap bubble have an excess pressure formula of $\frac{4T}{r}$ while a water drop has $\frac{2T}{r}$?
**Hint:** Count the number of liquid-air bounding surfaces.
**Solution:**
**Answer:**
1. A soap bubble is a thin film enclosing air, creating two free surfaces (inner and outer) exposed to air.
2. A water drop is solid liquid with only one bounding surface in contact with external air.
3. Doubling the free surfaces doubles the surface tension restoring force, giving $\frac{4T}{r}$ for the soap bubble versus $\frac{2T}{r}$ for the drop.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [excess-pressure, spherical-symmetry, soap-film]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Why are small soap bubbles and liquid droplets perfectly spherical in shape?
**Hint:** Think about how surface tension forces distribute themselves when minimizing surface area.
**Solution:**
**Answer:**
1. Surface tension acts uniformly in all directions along the liquid surface to minimize total surface area for a given volume.
2. For a fixed volume, a sphere has the minimum possible surface area.
3. Consequently, uniform surface tension forces compress the interior equally from all sides, creating a perfect sphere.

## Card 20
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [contact-angle, silver-water, intermediate]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the contact angle and meniscus shape for a liquid-solid system where cohesive and adhesive forces exactly balance each other ($\theta_C = 90^\circ$)?
**Hint:** Think about what happens when the resultant force at the wall is purely vertical.
**Solution:**
**Answer:**
1. The contact angle is exactly $\theta_C = 90^\circ$ (e.g., water against a clean silver surface).
2. The liquid surface meets the solid wall at a right angle, producing a completely **flat meniscus**.
3. Because there is no vertical component of capillary pull, there is neither capillary rise nor capillary depression.
