---
deckId: "jee-physics-mechanical-properties-of-fluids-bernoulli-applications-venturimeter-and-efflux-deck-01"
lessonId: "jee-physics-mechanical-properties-of-fluids-bernoulli-applications-venturimeter-and-efflux"
title: "Bernoulli Applications: Venturimeter and Efflux - Deck 1"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Master venturimeter principles, pressure drop derivations, Torricelli's theorem for efflux velocity, and horizontal jet trajectories."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [fluid-dynamics, venturimeter, pressure]
- **Source:** notes-introduction

**Front:** What is a venturimeter and what is its primary purpose in fluid mechanics?
**Hint:** Think about how constricted pipes affect fluid velocity and pressure.
**Solution:**
**Answer:** A venturimeter is a device consisting of a horizontal pipe with a smooth constriction (throat) used to measure the flow speed and volume discharge rate of an incompressible fluid.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [efflux, torricelli-theorem, fluid-flow]
- **Source:** notes-efflux

**Front:** What is meant by the "speed of efflux" when applied to a fluid container?
**Hint:** Consider an orifice or hole punched on the side of a tank.
**Solution:**
**Answer:** The speed of efflux is the velocity at which a liquid streams out through a small hole (orifice) made on the side or bottom of a container filled with fluid.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [discharge, flow-rate, continuity]
- **Source:** notes-venturimeter

**Front:** Define the volume discharge (or volume flow rate) in a pipe and state its units.
**Hint:** It relates cross-sectional area and fluid velocity.
**Solution:**
**Answer:** Volume discharge is the volume of fluid passing a given cross-section per unit time, given by $\frac{dV}{dt} = A v$. Its standard SI unit is $\text{m}^3/\text{s}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [venturimeter, pressure-difference, continuity]
- **Source:** notes-venturimeter

**Front:** Write the formula relating the pressure difference $P_1 - P_2$ between the wide section (area $A_1$) and narrow throat (area $A_2$) of a horizontal venturimeter to the wide section speed $v_1$.
**Hint:** Combine Bernoulli's equation with $v_2 = \frac{A_1}{A_2}v_1$.
**Solution:**
**Answer:** 
$$P_1 - P_2 = \frac{1}{2}\rho v_1^2 \left[\left(\frac{A_1}{A_2}\right)^2 - 1\right]$$

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [venturimeter, flow-speed, manometer]
- **Source:** notes-venturimeter

**Front:** Write the explicit formula for the fluid flow speed $v_1$ in the wide section of a horizontal venturimeter in terms of manometer height difference $h$ and areas $A_1, A_2$.
**Hint:** Equate pressure drop $\rho g h$ to the venturimeter pressure difference formula and solve for $v_1$.
**Solution:**
**Answer:** 
$$v_1 = \sqrt{\frac{2gh}{\left(\frac{A_1}{A_2}\right)^2 - 1}}$$

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torricelli-theorem, efflux, velocity]
- **Source:** notes-efflux

**Front:** State Torricelli's theorem formula for the velocity of efflux $v$ of a liquid emerging from an orifice at depth $h$ below the free surface.
**Hint:** It resembles the velocity of an object falling freely under gravity from height $h$.
**Solution:**
**Answer:** 
$$v = \sqrt{2gh}$$

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [projectile-motion, efflux-jet, range]
- **Source:** notes-range

**Front:** Write the formula for the horizontal range $R$ of a fluid jet emerging from an orifice at depth $h$ in a tank of total height $H$.
**Hint:** Multiply horizontal speed $v = \sqrt{2gh}$ by vertical fall time $t = \sqrt{\frac{2(H - h)}{g}}$.
**Solution:**
**Answer:** 
$$R = 2\sqrt{h(H - h)}$$

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tank-draining, calculus, differential-equation]
- **Source:** notes-emptying-time

**Front:** Write the formula for the total time $t$ required to drain a cylindrical tank of cross-sectional area $A$ and initial liquid height $H$ through a small hole of area $a$ at the bottom.
**Hint:** Integrate $-\frac{A}{a\sqrt{2g}} y^{-1/2} dy$ from $H$ to $0$.
**Solution:**
**Answer:** 
$$t = \frac{A}{a}\sqrt{\frac{2H}{g}}$$

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [venturimeter, bernoulli, continuity]
- **Source:** notes-venturimeter

**Front:** Outline the derivation steps to find the pressure difference $P_1 - P_2$ across a horizontal venturimeter.
**Hint:** Start with horizontal Bernoulli, then substitute $v_2$ from the continuity equation.
**Solution:**
**Answer:** 
1. Write horizontal Bernoulli's equation: $P_1 + \frac{1}{2}\rho v_1^2 = P_2 + \frac{1}{2}\rho v_2^2$.
2. Use continuity: $v_2 = \frac{A_1}{A_2}v_1$.
3. Substitute $v_2$ and rearrange to isolate $P_1 - P_2 = \frac{1}{2}\rho v_1^2 \left[\left(\frac{A_1}{A_2}\right)^2 - 1\right]$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [torricelli-theorem, energy-conservation, efflux]
- **Source:** notes-efflux

**Front:** Outline the energy-conservation derivation of Torricelli's theorem for efflux velocity from an open tank.
**Hint:** Apply Bernoulli's equation between the free surface ($v_{\text{surface}} \approx 0$) and the orifice.
**Solution:**
**Answer:** 
1. Surface energy per unit volume: $E_{\text{surface}} = P_0 + \rho g h$.
2. Orifice energy per unit volume: $E_{\text{orifice}} = P_0 + \frac{1}{2}\rho v^2$.
3. Equate energies ($E_{\text{surface}} = E_{\text{orifice}}$) and cancel $P_0$ and $\rho$ to get $v = \sqrt{2gh}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [venturimeter, pipeline, industrial-measurement]
- **Source:** notes-venturimeter

**Front:** How do vertical piezometer tubes attached to a venturimeter indicate fluid flow velocity?
**Hint:** Pressure changes create a difference in liquid column heights.
**Solution:**
**Answer:** The higher velocity at the narrow throat causes a localized pressure drop. This pressure difference supports a measurable height difference $h$ in the vertical manometer tubes, which directly yields flow speed.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [efflux-jet, symmetry, projectile]
- **Source:** notes-range

**Front:** Explain why two different orifices punched at depths $h$ and $H - h$ in a tank of height $H$ produce the exact same horizontal range.
**Hint:** Examine the symmetry of the range formula $R = 2\sqrt{h(H - h)}$.
**Solution:**
**Answer:** A shallow hole has low efflux speed but a long fall time, whereas a deep hole has high efflux speed but a short fall time. Swapping $h$ and $H - h$ yields identical products $h(H - h)$, producing the same range $R$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [maximum-range, optimization, calculus]
- **Source:** notes-range

**Front:** At what depth $h$ should an orifice be placed in a tank of height $H$ to achieve the maximum horizontal range, and what is that maximum range?
**Hint:** Differentiate $R^2 = 4(Hh - h^2)$ with respect to $h$.
**Solution:**
**Answer:** 
1. Set derivative $\frac{d(R^2)}{dh} = 4(H - 2h) = 0 \implies h = H/2$.
2. Substituting $h = H/2$ gives the maximum range $R_{\max} = H$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [tank-draining, flow-rate, time-ratio]
- **Source:** notes-emptying-time

**Front:** Compare the time taken to drain the first half of a tank ($H$ to $H/2$) versus the second half ($H/2$ to $0$). Which half takes longer and why?
**Hint:** Efflux speed depends on height as $\sqrt{2gy}$, so pressure decreases as water drains.
**Solution:**
**Answer:** The second half ($t_2$) takes longer than the first half ($t_1$). The ratio is $\frac{t_1}{t_2} = \sqrt{2} - 1 \approx 0.414$. The bottom half drains slower because lower water height results in smaller efflux velocity.

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [venturimeter, density, manometer]
- **Source:** notes-venturimeter

**Front:** Does the fluid density $\rho$ of the flowing liquid appear in the final formula for venturimeter wide-section speed $v_1$? Why or why not?
**Hint:** Look at how pressure difference is equated to manometer height difference $\rho g h$.
**Solution:**
**Answer:** No, fluid density $\rho$ cancels out. The pressure drop $\frac{1}{2}\rho v_1^2[\dots]$ is equated to $\rho g h$, where $\rho$ appears on both sides and cancels out completely.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, venturimeter, area-ratio]
- **Source:** notes-traps

**Front:** Identify the common algebraic mistake students make when rearranging the venturimeter equation for $v_1$ involving area ratios.
**Hint:** Check whether the area ratio is squared or linear inside the denominator square root.
**Solution:**
**Answer:** Students often mistakenly write $\frac{A_1}{A_2} - 1$ instead of the correct squared ratio $\left(\frac{A_1}{A_2}\right)^2 - 1$, forgetting that $v_2^2 = \left(\frac{A_1}{A_2}\right)^2 v_1^2$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, torricelli, height-definitions]
- **Source:** notes-traps

**Front:** What is the common trap regarding the height $h$ used in Torricelli's efflux formula $v = \sqrt{2gh}$ versus projectile range?
**Hint:** Distinguish depth below liquid surface versus height above ground.
**Solution:**
**Answer:** In $v = \sqrt{2gh}$, $h$ is ALWAYS the vertical depth **below the free liquid surface**, NOT the height of the hole above the ground (which determines fall time $H - h$).

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, tank-emptying, constant-rate]
- **Source:** notes-traps

**Front:** Why is calculating tank-emptying time by dividing total volume by initial flow rate incorrect, and what factor does it miss?
**Hint:** Think about how water level and efflux speed change dynamically over time.
**Solution:**
**Answer:** Dividing total volume by initial flow rate assumes constant speed and yields $t = \frac{A}{a}\sqrt{\frac{H}{2g}}$, which is half the true time. It misses the fact that efflux speed decreases continuously as $\sqrt{2gy}$ as the water level drops.

## Card 19
- **Asset:** assets/venturimeter-diagram.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [venturimeter, pressure-tubes, diagram-analysis]
- **Source:** notes-venturimeter

**Front:** Based on the venturimeter diagram, why does the liquid column stand lower in the vertical tube attached to the narrow throat compared to the wide section?
**Hint:** Relate fluid speed to static pressure via Bernoulli's principle.
**Solution:**
**Answer:** As fluid speeds up in the narrow throat, its static pressure drops significantly according to Bernoulli's principle. Lower static pressure supports a shorter liquid column in the second manometer tube ($h$ lower).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-mcq, efflux-range, problem-solving]
- **Source:** notes-quiz

**Front:** A large tank is filled with water to a total height $H = 10\text{ m}$. A small hole is punched at a depth $h = 2\text{ m}$ below the water surface. At what other depth below the water surface would a second hole give the exact same horizontal range on the ground?
**Hint:** Use the symmetry property of horizontal range $R_h = R_{H-h}$.
**Solution:**
**Answer:** 
1. Range symmetry formula states $R_h = R_{H-h}$.
2. For $H = 10\text{ m}$ and $h = 2\text{ m}$, the symmetric depth is $H - h = 10 - 2 = 8\text{ m}$.
3. **Correct Answer:** $8\text{ m}$.
