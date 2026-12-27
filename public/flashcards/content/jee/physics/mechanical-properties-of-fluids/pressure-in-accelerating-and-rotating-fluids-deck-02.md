---
deckId: "jee-physics-mechanical-properties-of-fluids-pressure-in-accelerating-and-rotating-fluids-deck-02"
lessonId: "jee-physics-mechanical-properties-of-fluids-pressure-in-accelerating-and-rotating-fluids"
title: "Pressure in Accelerating and Rotating Fluids Deck 2"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Covers uniform rotation of cylindrical fluid containers, paraboloid free surfaces, volume conservation, and radial pressure."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [uniform-rotation, centrifugal-force, rotating-fluids]
- **Source:** lesson-text

**Front:** What geometric shape does the free surface of a liquid take when a cylindrical container is rotated uniformly about its vertical axis at angular velocity $\omega$?
**Hint:** Think about the balance between radial centrifugal force and downward gravitational force.
**Solution:**
**Answer:** The free surface takes the shape of a **paraboloid of revolution** (whose vertical cross-section is a parabola).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rotating-fluids, centrifugal-force, force-balance]
- **Source:** lesson-text

**Front:** In the rotating reference frame of a cylindrical vessel spinning at $\omega$, what are the two main forces acting on a small fluid element of mass $m$ at radial distance $x$?
**Hint:** One force acts downward and the other acts radially outward.
**Solution:**
**Answer:** 
1. Downward gravitational weight: $W = mg$
2. Radially outward centrifugal force: $F_c = m\omega^2 x$

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [paraboloid, free-surface, differential-equation]
- **Source:** lesson-text

**Front:** How do you derive the differential equation for the free-surface profile $y(x)$ of a liquid in a vessel rotating at angular velocity $\omega$?
**Hint:** Set the tangent slope $\frac{dy}{dx}$ equal to the ratio of radial centrifugal force to gravitational force.
**Solution:**
**Answer:**
1. The free surface must be perpendicular to the net force, so $\frac{dy}{dx} = \tan\theta = \frac{F_c}{mg}$.
2. Substituting $F_c = m\omega^2 x$ and $mg$ gives $\frac{dy}{dx} = \frac{\omega^2 x}{g}$.
3. Integrating from $0$ to $x$ yields $y = \frac{\omega^2 x^2}{2g}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [paraboloid-volume, rotating-fluids, geometry]
- **Source:** lesson-text

**Front:** What is the formula for the volume $V_P$ of an empty paraboloid of revolution of radius $R$ and maximum depth $\frac{\omega^2 R^2}{2g}$?
**Hint:** Integrate the horizontal disc volume element $dV = \pi x^2 dy$ from $0$ to $R$.
**Solution:**
**Answer:**
$$V_P = \frac{\pi \omega^2 R^4}{4g}$$
which is exactly half the volume of the circumscribing cylinder of radius $R$ and height $\frac{\omega^2 R^2}{2g}$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, volume-conservation, periphery-rise]
- **Source:** lesson-text

**Front:** When a cylindrical vessel of radius $R$ partially filled with liquid to rest height $h_0$ is rotated at $\omega$ without spilling, how much does the liquid level rise at the periphery?
**Hint:** Use volume conservation equating the liquid volume to the cylinder minus the paraboloid volume $V_P$.
**Solution:**
**Answer:**
The liquid level rises at the periphery by:
$$h_{\max} - h_0 = \frac{\omega^2 R^2}{4g}$$
and falls at the central axis by an equal amount ($h_0 - h_{\min} = \frac{\omega^2 R^2}{4g}$).

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, periphery-rise, axis-fall]
- **Source:** lesson-text

**Front:** Compare the liquid level rise at the periphery ($h_{\max} - h_0$) with the liquid level fall at the central axis ($h_0 - h_{\min}$) in a rotating vessel without spilling.
**Hint:** Check the volume conservation derivation coefficients.
**Solution:**
**Answer:**
The rise at the periphery is **exactly equal** to the fall at the central axis ($h_{\max} - h_0 = h_0 - h_{\min} = \frac{\omega^2 R^2}{4g}$), because the paraboloid shape is symmetric above and below its vertex level.

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [rotating-cylinder, spilling, common-mistakes]
- **Source:** Common Mistakes

**Front:** Why is it a mistake to use $h_{\max} - h_0 = \frac{\omega^2 R^2}{4g}$ after water has already started spilling over the brim of a rotating cylinder?
**Hint:** Does the total volume of liquid inside the cylinder remain equal to $\pi R^2 h_0$ after spilling?
**Solution:**
**Answer:** 
1. Once liquid spills over the brim, the total liquid volume inside the vessel is no longer equal to the initial rest volume $\pi R^2 h_0$.
2. Volume conservation with $h_0$ fails; instead, you must apply boundary conditions directly (e.g., $y(R) - y(0) = H$).

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [radial-pressure, rotating-fluid, pressure-distribution]
- **Source:** lesson-text

**Front:** What is the formula for the pressure $P_B$ at radial distance $x$ inside a rotating liquid along the horizontal level of the paraboloid vertex?
**Hint:** Add the hydrostatic pressure due to the parabolic height $y = \frac{\omega^2 x^2}{2g}$ above vertex pressure $P_0$.
**Solution:**
**Answer:**
$$P_B = P_0 + \frac{1}{2}\rho \omega^2 x^2$$
showing that pressure increases quadratically with radial distance from the rotation axis.

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [rotating-vessel, paraboloid, diagram-reference]
- **Source:** lesson-text
- **Asset:** assets/rotating-fluid-vessel.webp

**Front:** What does the diagram in `assets/rotating-fluid-vessel.webp` represent for a liquid in a rotating cylinder?
**Hint:** Examine the forces acting on a fluid element $dm$ on the curved free surface.
**Solution:**
**Answer:** It shows the cross-section of a cylindrical vessel rotating about its vertical axis, displaying the outward centrifugal force ($m\omega^2 x$), downward weight ($mg$), and the curved parabolic free surface.

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [parabola-demo, immiscible-liquids, diagram-reference]
- **Source:** lesson-text
- **Asset:** assets/rotating-fluid-parabola-demo.webp

**Front:** What experimental setup or phenomenon is illustrated in `assets/rotating-fluid-parabola-demo.webp`?
**Hint:** Look at the curved interface between two fluids under rotation.
**Solution:**
**Answer:** It shows an experimental setup of rotating fluid cells demonstrating the parabolic interface and profile formed when liquids are driven outward by rotation.

## Card 11
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, axis-fall, quick-check]
- **Source:** Quick Check 3

**Front:** A cylindrical vessel of radius $R = 0.5\text{ m}$ contains water to initial height $h_0 = 1.0\text{ m}$. When rotated at $\omega = 4\text{ rad/s}$, what is the water level rise at the wall? ($g = 10\text{ m/s}^2$, no spilling)
**Hint:** Use the formula $h_{\max} - h_0 = \frac{\omega^2 R^2}{4g}$.
**Solution:**
**Answer:**
$$h_{\max} - h_0 = \frac{(4)^2 (0.5)^2}{4(10)} = \frac{16 \times 0.25}{40} = \frac{4}{40} = 0.1\text{ m}$$
The water level rises by $0.1\text{ m}$ at the wall.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, spilling-brim, Example 2]
- **Source:** Example 2 (Part 1)

**Front:** A cylinder of radius $R = 1\text{ m}$ and height $H = 3\text{ m}$ is two-thirds filled with water. At what angular velocity $\omega$ does water just start spilling over the brim? ($g = 10\text{ m/s}^2$)
**Hint:** Use $h_{\max} = H$ and $H - h = \frac{\omega^2 R^2}{4g}$.
**Solution:**
**Answer:**
1. Initial height $h = \frac{2}{3}(3) = 2\text{ m}$.
2. At spilling, $h_{\max} = H = 3\text{ m}$.
3. $\omega = \sqrt{\frac{4g(H - h)}{R^2}} = \sqrt{\frac{4(10)(3 - 2)}{1^2}} = \sqrt{40}\text{ rad/s} \approx 6.32\text{ rad/s}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rotating-cylinder, exposed-base, Example 2]
- **Source:** Example 2 (Part 2)

**Front:** In the same cylinder ($R = 1\text{ m}$, $H = 3\text{ m}$), what angular velocity $\omega$ is required so that the centre of the base is just exposed? ($g = 10\text{ m/s}^2$)
**Hint:** The paraboloid vertex touches $(0, 0)$ at the base centre, and its rim reaches $(R, H)$.
**Solution:**
**Answer:**
1. Vertex is at $y_0 = 0$ on the base centre, and rim reaches $y = H$ at $r = R$.
2. Using $H = \frac{\omega^2 R^2}{2g} + 0$:
3. $\omega = \sqrt{\frac{2gH}{R^2}} = \sqrt{\frac{2(10)(3)}{1^2}} = \sqrt{60}\text{ rad/s} \approx 7.75\text{ rad/s}$.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, common-mistakes, height-fractions]
- **Source:** Common Mistakes

**Front:** Why is it incorrect to assume that the liquid level at the wall rises by $\frac{\omega^2 R^2}{2g}$ above the initial rest height $h_0$?
**Hint:** Check the total height difference versus the rise above rest height.
**Solution:**
**Answer:** 
1. $\frac{\omega^2 R^2}{2g}$ is the **total depth** ($h_{\max} - h_{\min}$) from the rim to the vertex of the paraboloid.
2. The rise above the rest height $h_0$ is only half of that ($\frac{\omega^2 R^2}{4g}$), because the vertex falls by $\frac{\omega^2 R^2}{4g}$ below $h_0$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, total-height-difference]
- **Source:** lesson-text

**Front:** What is the total height difference $h_{\max} - h_{\min}$ between the highest point at the rim and the lowest point at the axis in a rotating liquid cylinder?
**Hint:** Evaluate $y(R) - y(0)$ using the paraboloid equation $y = \frac{\omega^2 x^2}{2g}$.
**Solution:**
**Answer:**
$$h_{\max} - h_{\min} = \frac{\omega^2 R^2}{2g}$$

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rotating-cylinder, axis-fall, quiz-anchor]
- **Source:** par-4 (quiz anchor)

**Front:** A cylindrical vessel of radius $R$ is partially filled with liquid to $h_0$ and rotated at $\omega$ without spilling. What is the expression for the fall in liquid level at the central axis?
**Hint:** Use $h_{\min} = h_0 - \frac{\omega^2 R^2}{4g}$.
**Solution:**
**Answer:**
The liquid level falls at the central axis by $\frac{\omega^2 R^2}{4g}$.

## Card 17
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [rotating-cylinder, spilling-brim, quiz-anchor]
- **Source:** par-6 (quiz anchor)

**Front:** A cylindrical vessel of height $H = 4\text{ m}$ and radius $R = 1\text{ m}$ is filled with water to $h = 3\text{ m}$. At what angular velocity $\omega$ does water just start spilling over the brim? ($g = 10\text{ m/s}^2$)
**Hint:** Use $h_{\max} = H = 4\text{ m}$ in $h_{\max} - h = \frac{\omega^2 R^2}{4g}$.
**Solution:**
**Answer:**
$$\omega = \sqrt{\frac{4g(H - h)}{R^2}} = \sqrt{\frac{4(10)(4 - 3)}{1^2}} = \sqrt{40}\text{ rad/s}$$

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [paraboloid, optical-telescopes, liquid-mirror]
- **Source:** lesson-text

**Front:** Why are rotating liquid mirrors (such as mercury-spinning telescopes) shaped as paraboloids of revolution?
**Hint:** What property do paraboloid reflectors share regarding parallel incoming light rays?
**Solution:**
**Answer:** A paraboloid of revolution naturally focuses parallel incident light rays onto a single focal point, making rotating liquid mercury an inexpensive way to form large-aperture primary telescope mirrors.

## Card 19
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [centrifuge, rotating-fluids, density-separation]
- **Source:** lesson-text

**Front:** How do industrial centrifuges use rotational fluid pressure gradients to separate substances of different densities?
**Hint:** Consider how radial pressure variation scales with density $\rho$ and radius $x$.
**Solution:**
**Answer:** 
1. Radial pressure inside a rotating fluid is $P(x) = P_0 + \frac{1}{2}\rho\omega^2 x^2$.
2. Because pressure scales directly with density $\rho$, denser suspended particles experience a stronger inward pressure gradient force, causing them to be flung outward faster and separate from lighter fluids.

## Card 20
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [horizontal-acceleration, uniform-rotation, free-surface-shape]
- **Source:** lesson-text

**Front:** Compare the shape of the free surface in a horizontally accelerating container versus a uniformly rotating cylindrical container.
**Hint:** One produces a flat tilted plane, while the other produces a curved axisymmetric surface.
**Solution:**
**Answer:**
1. **Horizontal acceleration:** Produces a **flat, inclined plane** surface because the horizontal acceleration and gravity are both uniform across the container.
2. **Uniform rotation:** Produces a **paraboloid of revolution** because the centrifugal acceleration ($\omega^2 x$) varies linearly with radial distance $x$ from the axis.
