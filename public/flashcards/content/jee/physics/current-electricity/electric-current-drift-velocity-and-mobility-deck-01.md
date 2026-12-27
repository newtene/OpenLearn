---
deckId: "jee-physics-current-electricity-electric-current-drift-velocity-and-mobility-deck-01"
lessonId: "jee-physics-current-electricity-electric-current-drift-velocity-and-mobility"
title: "Electric Current Drift Velocity and Mobility Deck 1"
subject: "Physics"
chapter: "Current Electricity"
description: "Covers fundamentals of electric current, average and instantaneous current, current density, microscopic thermal motion, derivation of drift velocity, and mobility."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [current, definition, fundamentals]
- **Source:** Electric Current Section

**Front:** What is the fundamental physical definition of electric current across a cross-sectional area?
**Hint:** Think about charge crossing a surface over a time interval.
**Solution:**
**Answer:** Electric current is defined as the time rate of flow of net electric charge across a given cross-sectional area, given by $I = \frac{dq}{dt}$. Its SI unit is the ampere ($\text{A}$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [current, instantaneous-current, calculus]
- **Source:** Instantaneous Electric Current Section

**Front:** How is instantaneous current defined mathematically when charge flow varies with time?
**Hint:** Take the limit of charge change over an infinitesimally small time interval.
**Solution:**
**Answer:** Instantaneous current is given by the derivative of charge with respect to time: $I = \lim_{\Delta t \to 0} \frac{\Delta q}{\Delta t} = \frac{dq}{dt}$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [charge, integration, i-t-curve]
- **Source:** Total Charge from the I-t Curve Section

**Front:** How do you determine the total charge flowing through a conductor from a current-time ($I$-$t$) graph?
**Hint:** Rearrange the differential definition of current and integrate over time limits.
**Solution:**
**Answer:** From $dq = I \, dt$, integrating both sides yields the total charge: $\Delta q = \int_{t_1}^{t_2} I \, dt$, which represents the geometric area under the $I$-$t$ curve.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [charge-calculation, average-current, problem-solving]
- **Source:** Progressive Worked Examples - Example 1

**Front:** If current decreases uniformly from $4\text{ A}$ to $0\text{ A}$ in $10\text{ s}$, what is the total charge that flows through the wire?
**Hint:** Use the arithmetic mean for uniformly varying current multiplied by the time interval.
**Solution:**
**Answer:** The average current is $I_{\text{av}} = \frac{4 + 0}{2} = 2\text{ A}$. The total charge is $\Delta q = I_{\text{av}} \times \Delta t = 2\text{ A} \times 10\text{ s} = 20\text{ C}$.

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [scalar-nature, vector-addition, current]
- **Source:** Units, Direction, and Scalar Nature Section

**Front:** Why is electric current classified as a scalar quantity even though it has a specified direction in circuit diagrams?
**Hint:** Check whether currents meeting at a junction follow standard vector addition rules.
**Solution:**
**Answer:** Electric current is a scalar because it does not obey vector addition laws; two currents meeting at a junction add algebraically ($I = I_1 + I_2$) regardless of the angle between wires.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, vector-vs-scalar, current-density]
- **Source:** Common Mistakes and JEE Traps

**Front:** What is the common misconception regarding the vector nature of electric current versus current density?
**Hint:** One is scalar, the other is vector. Do not confuse current with current density.
**Solution:**
**Answer:** Students often assume current is a vector because of circuit direction arrows. Current itself is scalar, whereas current density $\vec{J}$ is a true vector aligned with the local electric field $\vec{E}$.

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, conventional-current, electron-flow]
- **Source:** Units, Direction, and Scalar Nature Section
- **Asset:** assets/conventional-current-vs-electron-flow.webp

**Front:** What does the diagram contrasting conventional current and electron flow illustrate about their relative directions?
**Hint:** Look at the motion of positive charge versus negative electrons.
**Solution:**
**Answer:** Conventional current points in the direction positive charge would move, which is exactly opposite to the drift direction of negatively charged electrons in a metallic conductor.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [current-density, vector-field, definition]
- **Source:** Current Density Vector Section

**Front:** How is the current density vector ($\vec{J}$) defined at any point inside a conductor?
**Hint:** Consider current per unit area normal to charge flow.
**Solution:**
**Answer:** Current density $\vec{J}$ is defined as the current per unit cross-sectional area normal to the direction of flow: $\vec{J} = \frac{dI}{d\vec{A}}$. Its unit is $\text{A/m}^2$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [current-density, flux, area-vector]
- **Source:** Flux Relation When Area Is Tilted Section

**Front:** What is the mathematical relation for total current when the area vector $d\vec{A}$ is tilted at an angle $\theta$ to current density $\vec{J}$?
**Hint:** Consider the dot product of $\vec{J}$ and $d\vec{A}$.
**Solution:**
**Answer:** The total current is expressed as the flux integral of current density: $I = \int \vec{J} \cdot d\vec{A} = \int J \, dA \cos\theta$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [current-density, integration, cylindrical-conductor]
- **Source:** Progressive Worked Examples - Example 4

**Front:** How do you derive the total current $I$ through a cylindrical wire of radius $R$ when current density varies radially as $J = J_0\left(1 - \frac{r}{R}\right)$?
**Hint:** Integrate $J$ over concentric ring areas $dA = 2\pi r \, dr$ from $r = 0$ to $r = R$.
**Solution:**
**Answer:** Set up $I = \int_0^R J_0\left(1 - \frac{r}{R}\right)(2\pi r \, dr)$. Integrating term by term yields $2\pi J_0 \left[\frac{r^2}{2} - \frac{r^3}{3R}\right]_0^R = \frac{\pi J_0 R^2}{3} = \frac{J_0 A}{3}$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [time-varying-current, integration, average-current]
- **Source:** Progressive Worked Examples - Example 2

**Front:** If current varies as $i = 10 + \frac{\pi}{2}\sin(\pi t)$, find the total charge and average current from $t = 0$ to $3\text{ s}$.
**Hint:** Integrate $i(t)$ from $0$ to $3$ and divide by $3$.
**Solution:**
**Answer:** Integrating gives $q = \int_0^3 (10 + \frac{\pi}{2}\sin\pi t) \, dt = 30 + 1 = 31\text{ C}$. The average current is $I_{\text{av}} = \frac{31}{3}\text{ A}$.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [tilted-area, flux, dot-product]
- **Source:** Common Mistakes and JEE Traps

**Front:** What is the common error when applying $I = J A$ to a conductor surface that is tilted?
**Hint:** Remember the angle between the current density vector and the normal area vector.
**Solution:**
**Answer:** Using $I = JA$ directly when the cross-section is tilted is wrong. One must use $I = J A \cos\theta$, where $\theta$ is the angle between $\vec{J}$ and the normal area vector $d\vec{A}$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [thermal-motion, free-electrons, microscopic-picture]
- **Source:** Microscopic Picture Section

**Front:** What is the state of free electrons in a metallic conductor when no electric field is applied?
**Hint:** Think about continuous chaotic motion and thermal energy.
**Solution:**
**Answer:** Free electrons are in continuous random thermal motion with speeds $\sim 10^6\text{ m/s}$, but their vector average velocity is zero ($\vec{u}_{\text{avg}} = 0$), resulting in zero net current.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [thermal-speed, drift-speed, order-of-magnitude]
- **Source:** Common Mistakes and JEE Traps

**Front:** How do thermal speeds of free electrons compare in magnitude and net effect with their drift speeds in a conductor?
**Hint:** Thermal speed is huge ($10^6\text{ m/s}$) with zero net displacement; drift speed is tiny ($10^{-4}\text{ m/s}$).
**Solution:**
**Answer:** Thermal speed is extremely high ($\sim 10^6\text{ m/s}$) with random directions yielding zero net velocity, whereas drift speed is extremely slow ($\sim 10^{-4}\text{ m/s}$) in a definite direction opposite to $\vec{E}$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [relaxation-time, mean-free-path, microscopic-parameters]
- **Source:** Microscopic Picture Section

**Front:** What is relaxation time ($\tau$) in a metallic conductor, and how does it depend on temperature?
**Hint:** Think about collisions between electrons and vibrating lattice ions.
**Solution:**
**Answer:** Relaxation time $\tau$ is the average time interval between successive collisions of a free electron with positive metal ions ($\sim 10^{-14}\text{ s}$). It decreases as temperature rises because ions vibrate more vigorously.

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [drift-velocity, acceleration, relaxation-time]
- **Source:** Step-by-Step Derivation of Drift Velocity Section

**Front:** Outline the key steps in deriving the formula for drift velocity $\vec{v}_d$ from microscopic parameters.
**Hint:** Use Newton's second law for acceleration $\vec{a} = -\frac{e\vec{E}}{m}$, velocity between collisions $\vec{v}_i = \vec{u}_i + \vec{a}\tau_i$, and average over $N$ electrons.
**Solution:**
**Answer:** 1. Acceleration of an electron in field $\vec{E}$ is $\vec{a} = -\frac{e\vec{E}}{m}$. 2. Velocity after time $\tau_i$ is $\vec{v}_i = \vec{u}_i + \vec{a}\tau_i$. 3. Averaging over all electrons with $\vec{u}_{\text{avg}} = 0$ gives $\vec{v}_d = \vec{a}\tau = -\frac{e\vec{E}}{m}\tau$.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [drift-velocity, electric-field, mass-charge]
- **Source:** Step-by-Step Derivation of Drift Velocity Section

**Front:** What is the formula linking drift speed $v_d$, electric field $E$, electron mass $m$, charge $e$, and relaxation time $\tau$?
**Hint:** Take the magnitude of $\vec{v}_d = -\frac{e\vec{E}}{m}\tau$.
**Solution:**
**Answer:** The drift speed is given by $v_d = \frac{eE}{m}\tau$, which shows that drift speed is directly proportional to the applied electric field and relaxation time.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, microscopic-collisions, drift-velocity]
- **Source:** Microscopic Picture Section
- **Asset:** assets/electron-collisions-drift-velocity.webp

**Front:** What physical process is depicted in the microscopic collision diagram of free electrons inside a metal?
**Hint:** Look at zig-zag paths between positive lattice ions.
**Solution:**
**Answer:** It depicts free electrons undergoing frequent random elastic collisions with positive metal lattice ions while experiencing a net slow drift opposite to the applied electric field.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-combination, drift-velocity, carrier-density]
- **Source:** Progressive Worked Examples - Example 6

**Front:** Two wires of the same radius with carrier densities $n_1$ and $n_2$ ($n_1 : n_2 = 1 : 4$) are connected in series. What is the ratio of their drift velocities?
**Hint:** In series, current $I$ and area $A$ are constant. Use $I = neAv_d$.
**Solution:**
**Answer:** Since $I = neAv_d$ and $I, A$ are constant, $v_d \propto \frac{1}{n}$. Thus, $\frac{v_{d1}}{v_{d2}} = \frac{n_2}{n_1} = \frac{4}{1}$.

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, conceptual, current-nature]
- **Source:** Quiz Question curr-1

**Front:** (Quiz Rephrase) Why is electric current treated as a scalar even when distributed across complex circuit branches?
**Hint:** Think about vector addition failure at nodes.
**Solution:**
**Answer:** Electric current is scalar because node junctions combine currents algebraically without regard to spatial angles or vector triangle laws ($I_1 + I_2 = I_3$).
