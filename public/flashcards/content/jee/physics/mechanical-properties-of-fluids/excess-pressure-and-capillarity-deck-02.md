---
deckId: "jee-physics-mechanical-properties-of-fluids-excess-pressure-and-capillarity-deck-02"
lessonId: "jee-physics-mechanical-properties-of-fluids-excess-pressure-and-capillarity"
title: "Excess Pressure and Capillarity Deck 2"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Capillary rise, Jurin's relation, meniscus radius, mercury depression, and capillary behavior in short tubes."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [capillarity, capillary-rise, meniscus]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is capillarity (or capillary action), and what causes liquids to rise or fall in narrow tubes?
**Hint:** Think about how surface tension and contact angle interact inside a narrow cylindrical channel.
**Solution:**
**Answer:**
1. Capillarity is the phenomenon by which a liquid spontaneously rises or falls inside a narrow tube (capillary tube) dipped into it.
2. It is caused by the combined effect of surface tension pulling along the perimeter of the meniscus and adhesive/cohesive forces determining the contact angle.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [capillary-rise, formula, surface-tension]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the standard formula for capillary rise $h$ of a liquid of density $\rho$ and surface tension $T$ in a tube of radius $r$ with contact angle $\theta$?
**Hint:** Equate upward surface tension force component to the weight of the risen liquid column.
**Solution:**
**Answer:**
1. Upward vertical force due to surface tension: $F_{\text{up}} = T(2\pi r)\cos\theta$.
2. Weight of the cylindrical liquid column supported: $W = (\pi r^2 h)\rho g$.
3. Equating $F_{\text{up}} = W$ gives the capillary rise height $h = \frac{2T\cos\theta}{r\rho g}$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [jurins-relation, capillary-rise, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Write Jurin's relation for capillary rise in two tubes of radii $r_1$ and $r_2$ for the same liquid-solid pair.
**Hint:** Express the inverse proportionality between height and tube radius.
**Solution:**
**Answer:**
1. Since fluid properties $T$, $\rho$, $g$, and $\theta$ are constant, $h \propto \frac{1}{r}$.
2. Therefore, the product of height and radius remains constant.
3. Jurin's relation is expressed as $h_1 r_1 = h_2 r_2$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [meniscus-radius, capillary-geometry, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the formula relating the meniscus radius of curvature $R$, capillary tube radius $r$, and contact angle $\theta$?
**Hint:** Use the right-angled geometry at the wall contact point.
**Solution:**
**Answer:**
1. The tube radius $r$ forms the adjacent side in the right-angled triangle where the radius of curvature $R$ is the hypotenuse.
2. The angle at the wall is the contact angle $\theta$.
3. Thus, $r = R\cos\theta \implies R = \frac{r}{\cos\theta}$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [surface-tension, mass-supported, formula]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Write the formula equating the vertical component of surface tension force to the weight of the supported liquid column in a capillary tube.
**Hint:** Surface tension acts tangentially around the inner circumference of radius $r$.
**Solution:**
**Answer:**
1. Total upward vertical force due to surface tension along inner perimeter $2\pi r$ is $F_s = T(2\pi r)\cos\theta$.
2. Weight of the risen liquid column of mass $m$ is $W = mg = (\pi r^2 h \rho)g$.
3. Equating both gives $2\pi r T \cos\theta = mg$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [meniscus-radius, capillary-geometry, derivation]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Derive the relationship between the radius of the capillary tube $r$, the radius of curvature of the meniscus $R$, and the contact angle $\theta$.
**Hint:** Consider the right-angled geometry formed by the tube wall, the meniscus center of curvature, and the contact point.
**Solution:**
**Answer:**
1. At the contact point with the wall, the tangent to the liquid meniscus makes an angle $\theta$ with the vertical tube wall.
2. The radius of the tube $r$ forms the adjacent side to angle $\theta$ in the right triangle where the radius of curvature $R$ is the hypotenuse.
3. Therefore, $r = R\cos\theta$, which gives $R = \frac{r}{\cos\theta}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [u-tube-capillary, surface-tension, derivation]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Derive the formula for surface tension $S$ using a U-tube with two different capillary radii $R_1$ and $R_2$ where liquid stands at heights $h_1$ and $h_2$.
**Hint:** Trace pressure from the left meniscus across the bottom to the right meniscus.
**Solution:**
**Answer:**
1. Start at atmospheric pressure $P_0$ above left meniscus: $P_{\text{left}} = P_0 - \frac{2S}{R_1}$.
2. Travel down to level base and up to right meniscus: $P_0 - \frac{2S}{R_1} + \rho g h_1 - \rho g h_2 + \frac{2S}{R_2} = P_0$.
3. Rearranging terms gives $2S\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = \rho g(h_1 - h_2)$.
4. Solving for $S$: $S = \frac{\rho g(h_1 - h_2)}{2(\frac{1}{R_1} - \frac{1}{R_2})}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mercury-depression, non-wetting, contact-angle]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Why does mercury dip (depress) below the external liquid level when a glass capillary tube is inserted into it?
**Hint:** Mercury is a non-wetting liquid with an obtuse contact angle ($\theta_C > 90^\circ$).
**Solution:**
**Answer:**
1. Mercury is non-wetting on glass, forming a convex meniscus ($\theta_C > 90^\circ$).
2. Crossing downward from atmospheric pressure across the convex meniscus increases the pressure inside the liquid column.
3. To maintain hydrostatic balance with the external free surface at atmospheric pressure, the mercury level inside the capillary must sink (depress) below the outside level by $h = \frac{2S}{\rho g R}$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plants, capillarity, natural-phenomena]
- **Source:** excess-pressure-and-capillarity.md

**Front:** How do tall trees draw water from their roots to their highest leaves, and what limits the maximum height achievable by capillarity alone?
**Hint:** Xylem vessels act as microscopic capillary tubes.
**Solution:**
**Answer:**
1. Xylem vessels inside plant stems act as narrow capillary tubes, allowing water to rise via capillary action.
2. However, capillary action alone is limited by Jurin's height formula ($h \propto \frac{1}{r}$); for typical tree xylem radii, capillarity can only lift water a few meters.
3. Trees overcome this limit primarily through **transpiration pull** (cohesion-tension theory).

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cleaning, grease, contact-angle, capillarity]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Why do soap and detergents improve the cleaning action of water on greasy clothes in terms of contact angle and capillarity?
**Hint:** Detergents lower surface tension and alter wetting behavior.
**Solution:**
**Answer:**
1. Detergents significantly lower the surface tension $T$ of water and reduce the contact angle $\theta_C$.
2. A smaller contact angle increases $\cos\theta_C$, allowing water to penetrate much more effectively into narrow microscopic pores and fabric fibers (enhancing capillary wetting and dirt removal).

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [water-mercury, capillarity, meniscus]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Compare the sign of capillary rise $h$ for water in a glass tube versus mercury in a glass tube.
**Hint:** Water is wetting ($\theta < 90^\circ$) while mercury is non-wetting ($\theta > 90^\circ$).
**Solution:**
**Answer:**
1. For water ($\theta < 90^\circ \implies \cos\theta > 0$), $h$ is positive, representing a **capillary rise** above the external level.
2. For mercury ($\theta > 90^\circ \implies \cos\theta < 0$), $h$ is negative, representing a **capillary depression** (dip) below the external level.

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [radius-vs-height, capillary-work, energy]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Compare the potential energy gained by a liquid rising in a capillary tube with the work done by surface tension during the rise.
**Hint:** Energy conservation in capillary action.
**Solution:**
**Answer:**
1. Potential energy gained by the risen liquid column of mass $m$ and height $h$ is $U = m g \frac{h}{2} = \frac{1}{2}\pi r^2 h^2 \rho g$.
2. The work done by surface tension is $W = 2\pi r T h \cos\theta$.
3. Interestingly, the gravitational potential energy of the risen column accounts for only **half** ($50\%$) of the total work done by surface tension; the other half is dissipated as heat during viscous flow into the tube.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, short-tube, overflow]
- **Source:** excess-pressure-and-capillarity.md

**Front:** **JEE Trap:** A capillary tube with an equilibrium rise height of $15\text{ cm}$ is cut to a length of $10\text{ cm}$. Does water overflow like a fountain from the top of the tube? Explain.
**Hint:** Think about how the meniscus adjusts its curvature and contact angle.
**Solution:**
**Answer:**
1. Water **never** overflows from a short capillary tube.
2. Instead, when water reaches the top rim of the $10\text{ cm}$ tube, it cannot rise further, so the meniscus flattens out.
3. The contact angle adjusts to a new value $\theta'_C$ satisfying $h_{\text{tube}} = \frac{2S}{\rho g r}\cos\theta'_C$, stopping right at the rim in equilibrium.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, cut-tube, contact-angle]
- **Source:** excess-pressure-and-capillarity.md

**Front:** **JEE Trap:** When a capillary tube is cut to half its equilibrium height $h$, does the meniscus become flat ($\theta'_C = 90^\circ$)? Explain.
**Hint:** Calculate $\cos\theta'_C$ using the cut height ratio.
**Solution:**
**Answer:**
1. No, the meniscus does not become flat ($\theta'_C \neq 90^\circ$).
2. The new contact angle satisfies $\frac{h}{2} = h \cos\theta'_C \implies \cos\theta'_C = \frac{1}{2}$.
3. Therefore, the new contact angle is $\theta'_C = 60^\circ$ (which is still acute, so the meniscus remains concave, just less curved).

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [capillary-rise, water-mercury, diagram]
- **Asset:** assets/capillary-rise.webp
- **Source:** excess-pressure-and-capillarity.md

**Front:** In the capillary rise diagram, what physical forces balance each other at the top of the liquid column inside the tube?
**Hint:** Look at the meniscus curvature and the vertical column weight.
**Solution:**
**Answer:**
1. The vertical component of the surface tension force acting along the contact perimeter supports the entire weight of the liquid column.
2. Concurrently, the pressure jump across the curved meniscus balances the hydrostatic pressure of the column ($\rho g h$).

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, capillary-rise, jurins-relation]
- **Source:** excess-pressure-and-capillarity.quiz.json

**Front:** **Quiz Check:** Water rises to $20\text{ mm}$ in a capillary tube. If the radius is reduced to one-third, what is the new rise height?
**Hint:** Apply Jurin's relation $h_1 r_1 = h_2 r_2$.
**Solution:**
**Answer:**
1. By Jurin's relation, $h \propto \frac{1}{r}$, so $h_1 r_1 = h_2 r_2$.
2. With $r_2 = \frac{r_1}{3}$, the new height is $h_2 = 3 h_1$.
3. $h_2 = 3 \times 20\text{ mm} = 60\text{ mm}$.

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [capillary-radius, diameter, conversion-trap]
- **Source:** excess-pressure-and-capillarity.md

**Front:** **JEE Trap:** When solving numerical problems on capillary rise, what is the most common pitfall regarding tube dimensions, and how do you avoid it?
**Hint:** Read problem statements carefully to check whether diameter or radius is given.
**Solution:**
**Answer:**
1. Problems frequently specify the **diameter** ($d$) of the tube instead of the radius ($r$).
2. Using $d$ directly in place of $r$ in $h = \frac{2T\cos\theta}{r\rho g}$ introduces a factor-of-2 error.
3. Always divide the given diameter by 2 to obtain radius $r = \frac{d}{2}$, and ensure all units are converted to SI meters.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [clean-glass, water-capillarity, contact-angle]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is the standard contact angle $\theta_C$ assumed for pure water in contact with a scrupulously clean glass capillary tube in JEE problems unless stated otherwise?
**Hint:** Think about complete wetting.
**Solution:**
**Answer:**
1. For pure water on clean glass, water wets the glass perfectly.
2. The contact angle is taken as $\theta_C = 0^\circ$.
3. Since $\cos 0^\circ = 1$, the capillary rise formula simplifies to $h = \frac{2T}{r\rho g}$.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [silver-vessel, contact-angle, flat-meniscus]
- **Source:** excess-pressure-and-capillarity.md

**Front:** What is observed when water is placed in contact with a clean silver vessel wall in terms of meniscus shape?
**Hint:** Silver-water contact angle is $90^\circ$.
**Solution:**
**Answer:**
1. The contact angle between water and silver is $\theta_C = 90^\circ$.
2. The liquid surface meets the solid wall horizontally, forming a completely **flat meniscus**.
3. There is no capillary rise or depression because $\cos 90^\circ = 0$.

## Card 20
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pressure-balance, pascal-law, capillary-rise]
- **Source:** excess-pressure-and-capillarity.md

**Front:** Explain how Pascal's law is used in Method I to derive the capillary rise formula $h = \frac{2T\cos\theta}{r\rho g}$.
**Hint:** Compare pressure at the free surface outside with pressure at the same horizontal level inside the tube.
**Solution:**
**Answer:**
1. Let point $A$ be on the outer free surface at atmospheric pressure $P_A$, and point $B$ be inside the tube at the exact same horizontal level ($P_A = P_B$ by Pascal's law).
2. The pressure just below the meniscus inside the tube is $P_C = P_B - \rho g h = P_A - \rho g h$.
3. The pressure jump across the meniscus is $P_A - P_C = \frac{2T}{R} = \frac{2T\cos\theta}{r}$, yielding $\rho g h = \frac{2T\cos\theta}{r}$.
