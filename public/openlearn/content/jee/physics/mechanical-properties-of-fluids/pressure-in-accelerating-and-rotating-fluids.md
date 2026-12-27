## Introduction

When you carry a cup of coffee and suddenly step forward, the coffee tilts backward and threatens to spill over the rear rim. If you stir a glass of tea rapidly with a spoon, the liquid dips at the centre and climbs up the walls. In both situations, the fluid is no longer in ordinary static equilibrium it is accelerating or rotating.

Understanding how pressure and free-surface shapes respond to acceleration and rotation is essential in engineering and physics. It explains how fuel behaves in accelerating rockets, how liquid-mirror telescopes form parabolic reflectors by spinning mercury, and how centrifuges separate substances by density.

**Prerequisites:** Before starting this lesson, you should be comfortable with hydrostatic pressure variation in a stationary fluid ($P = P_0 + \rho g h$), Newton's second law ($F = ma$), and basic definite integration ($\int x^3 \, dx$).

---

## Fluids Under Constant Horizontal Acceleration

### Why Pressure Changes Horizontally

In a stationary fluid, all points at the same horizontal level have the same pressure because there is no horizontal force needed to accelerate any fluid element. However, when a container of liquid accelerates horizontally to the right with constant acceleration $a$, every fluid element inside must also accelerate to the right at $a$ once it settles into a new equilibrium relative to the container. Because the fluid particles are at rest relative to one another, the laws of fluid statics still apply, but in a modified form that accounts for the acceleration.

For a horizontal slice of fluid to accelerate to the right, the fluid behind it (on the left) must push harder than the fluid in front of it (on the right). This requires a horizontal pressure gradient: pressure increases in the direction opposite to the acceleration.

### Derivation of Horizontal Pressure Difference

Consider a container holding a liquid of density $\rho$ accelerating horizontally to the right with constant acceleration $a$. Pick two points $A$ and $B$ at the same horizontal level, separated by a horizontal distance $l$ along the line of acceleration (with $A$ to the left of $B$).

Imagine an imaginary horizontal cylinder of fluid of cross-sectional area $\Delta A$ and length $l$ stretching from $A$ to $B$. Let the pressure at $A$ be $P_A$ and the pressure at $B$ be $P_B$.

### Step 1: Identify Horizontal Forces on the Fluid Cylinder

The horizontal forces acting on the ends of this fluid cylinder are $P_A \Delta A$ pushing to the right and $P_B \Delta A$ pushing to the left. The mass of the fluid inside the cylinder is:

$$
m = \rho (\Delta A \, l)
$$

### Step 2: Apply Newton's Second Law

Since the fluid cylinder accelerates to the right at $a$, the net rightward force equals $ma$:

$$
P_A \Delta A - P_B \Delta A = m a
$$

Substitute $m = \rho (\Delta A \, l)$:

$$
(P_A - P_B) \Delta A = (\Delta A \, l) \rho a
$$

Dividing both sides by $\Delta A$ gives the horizontal pressure difference:

$$
P_A - P_B = l \rho a
$$

In general, for two points at the same horizontal level separated by distance $l$ along the acceleration vector:

$$
P_1 - P_2 = l \rho a
$$

Thus, two points at the same horizontal level do **not** have equal pressure in a horizontally accelerating fluid; the trailing point has higher pressure.

### Derivation of Free-Surface Inclination

Because the container has no vertical acceleration, the vertical pressure variation is still governed by gravity alone. If atmospheric pressure is $P_0$, and points $A$ and $B$ lie at vertical depths $h_1$ and $h_2$ directly below the tilted free surface, then:

![Diagram of a fluid in a horizontally accelerating tank showing the tilted free surface and forces on a fluid element](assets/accelerated-fluid-tank.webp)
*Figure: Free-surface inclination in a tank accelerating horizontally at a, showing the gravitational force and fictitious inertial force acting on a fluid element dm.*

$$
P_A = P_0 + h_1 \rho g \quad \text{and} \quad P_B = P_0 + h_2 \rho g
$$

Substituting these into $P_A - P_B = l \rho a$:

$$
(P_0 + h_1 \rho g) - (P_0 + h_2 \rho g) = l \rho a
$$

$$
(h_1 - h_2) \rho g = l \rho a
$$

Dividing by $l \rho g$ yields the slope of the free surface:

$$
\frac{h_1 - h_2}{l} = \frac{a}{g}
$$

If $\theta$ is the angle that the free surface makes with the horizontal, then $\tan\theta = \frac{h_1 - h_2}{l}$, so:

$$
\tan\theta = \frac{a}{g}
$$

The free surface tilts upward toward the back of the accelerating container.

### Example 1: Liquid-Filled Trolley Sliding Down a Smooth Inclined Plane

**Idea / Strategy:** A trolley sliding freely down a smooth incline has both horizontal and downward vertical components of acceleration. We resolve its acceleration $a = g\sin\alpha$ into horizontal ($a_x$) and vertical ($a_y$) components, then apply the free-surface inclination formula using the effective vertical gravity $(g - a_y)$.

![Free-body diagram of an object on a frictionless inclined plane showing weight and normal force](content/jee/physics/newtons-laws-of-motion-and-friction/assets/wedge-block-fbd.webp)
*Figure: Free-body diagram on a frictionless inclined plane illustrating how gravitational weight resolves into components perpendicular and parallel to the incline.*

**Problem:** A trolley containing a liquid of density $\rho$ slides down a smooth inclined plane of angle $\alpha$ with the horizontal. Determine the angle of inclination $\theta$ of the free surface with the horizontal.

**Solution:**

1. Since the inclined plane is smooth (frictionless), the acceleration of the trolley down the incline is:

$$
a = g \sin\alpha
$$

2. Resolve this acceleration into horizontal (rightward) and vertical (downward) components:

$$
a_x = a \cos\alpha = g \sin\alpha \cos\alpha
$$

$$
a_y = a \sin\alpha = g \sin^2\alpha \quad (\text{downward})
$$

3. Because $a_y$ is directed downward, the effective downward acceleration due to gravity in the vertical direction is $(g - a_y)$. The inclination $\theta$ of the free surface with the horizontal satisfies:

$$
\tan\theta = \frac{a_x}{g - a_y}
$$

4. Substitute $a_x$ and $a_y$:

$$
\tan\theta = \frac{g \sin\alpha \cos\alpha}{g(1 - \sin^2\alpha)} = \frac{\sin\alpha \cos\alpha}{\cos^2\alpha} = \tan\alpha
$$

5. Therefore:

$$
\theta = \alpha
$$

**Physical Insight:** The free surface becomes parallel to the inclined plane. This happens because the net effective gravity inside the freely sliding trolley is perpendicular to the inclined plane.

---

## Fluids Under Vertical Acceleration

### Intuition: Feeling Heavier or Lighter in an Elevator

When a beaker of water sits inside an elevator accelerating upward, the bottom of the beaker must push upward harder not only to support the weight of the water, but also to accelerate it upward. As a result, pressure increases more rapidly with depth than in a stationary fluid. Conversely, if the elevator accelerates downward, the fluid feels lighter and pressure increases more slowly with depth.

### Derivation of Vertical Pressure Difference

Consider two points $A$ (lower) and $B$ (upper) separated by a vertical distance $h$ inside a liquid of density $\rho$ that is accelerating **upward** with acceleration $a$.

Imagine a vertical fluid cylinder of length $h$ and flat cross-sectional area $\Delta S$ with its bottom face at $A$ and top face at $B$.

### Step 1: Identify Vertical Forces on the Fluid Cylinder

Three vertical forces act on this cylinder:
- Upward force on the bottom face: $P_A \Delta S$
- Downward force on the top face: $P_B \Delta S$
- Downward weight of the fluid cylinder: $W = mg = (\Delta S) h \rho g$

### Step 2: Apply Newton's Second Law Upward

Since the cylinder accelerates upward at $a$:

$$
P_A \Delta S - P_B \Delta S - (\Delta S) h \rho g = (\Delta S) h \rho a
$$

Dividing both sides by $\Delta S$ and rearranging:

$$
P_A - P_B = \rho (g + a) h
$$

### Special Cases and Combined Acceleration

- **Downward acceleration ($a$ downward):** Replacing $a$ with $-a$ gives:

$$
P_A - P_B = \rho (g - a) h
$$

- **Downward acceleration exceeding $g$ ($a > g$):** If the vessel is accelerated downward faster than free fall, $(g - a)$ becomes negative, and the fluid moves to occupy the upper part of the container.
- **Arbitrary acceleration ($\vec{a} = a_x \hat{i} + a_y \hat{j}$):** When a fluid accelerates at an angle $\phi$ above the horizontal ($a_x = a\cos\phi$, $a_y = a\sin\phi$ upward), horizontal and vertical effects superpose independently:
  - Horizontal pressure difference over separation $l$: $\Delta P = l \rho a_x = l \rho a \cos\phi$
  - Vertical pressure difference over separation $h$: $\Delta P = \rho (g + a_y) h = \rho (g + a \sin\phi) h$
  - Free-surface inclination with the horizontal: $\tan\theta = \frac{a_x}{g + a_y} = \frac{a\cos\phi}{g + a\sin\phi}$

---

## Fluids in Uniform Rotation

### Centrifugal Force and the Paraboloid Free Surface

When a cylindrical vessel containing a liquid is rotated uniformly about its vertical axis at angular velocity $\omega$, the liquid is flung outward toward the walls until it reaches a steady curved shape.

![Diagram of a fluid in a rotating cylindrical vessel showing the curved free surface and forces on a fluid element](assets/rotating-fluid-vessel.webp)
*Figure: Cross-section of a rotating fluid vessel showing the outward centrifugal force and downward gravitational force acting on a fluid element dm at the curved free surface.*

In the rotating reference frame of the container, a small fluid element of mass $m$ at radial distance $x$ from the central axis experiences two forces:
1. Downward gravitational weight: $mg$
2. Radially outward centrifugal force: $m \omega^2 x$

In equilibrium, the free surface at any point $(x, y)$ must be perpendicular to the net effective force $F_{\text{net}}$ acting on the fluid element. If $\theta$ is the angle that the tangent to the free surface makes with the horizontal at distance $x$, geometry gives:

$$
\frac{dy}{dx} = \tan\theta = \frac{m\omega^2 x}{mg} = \frac{\omega^2 x}{g}
$$

### Deriving the Free-Surface Equation

Taking the origin $(0, 0)$ at the lowest point of the curved surface (on the axis of rotation) and integrating from $0$ to $x$:

![Photograph of two immiscible liquids rotated in a narrow vertical container forming a parabolic interface](assets/rotating-fluid-parabola-demo.webp)
*Figure: Experimental setup of a rotating narrow fluid cell demonstrating the parabolic profile formed when denser fluid is driven outward by rotation.*

$$
\int_0^y dy = \int_0^x \frac{\omega^2 x}{g} \, dx
$$

$$
y = \frac{\omega^2 x^2}{2g}
$$

Because $y$ is proportional to $x^2$, the cross-section is a parabola, and the 3D free surface is a **paraboloid of revolution**.

### Height Relations and Volume of the Paraboloid of Revolution

Suppose a cylindrical vessel of radius $R$ initially holds liquid to a uniform height $h_0$ when at rest. When rotated at angular velocity $\omega$ (assuming no liquid spills over the rim), the liquid level drops to $h_{\min}$ at the axis ($x = 0$) and rises to $h_{\max}$ at the periphery ($x = R$).

From the paraboloid equation at $x = R$, the height difference between the rim and the centre is:

$$
h_{\max} - h_{\min} = \frac{\omega^2 R^2}{2g}
$$

$$
h_{\max} = h_{\min} + \frac{\omega^2 R^2}{2g}
$$

### Step 1: Volume of the Paraboloid of Revolution ($V_P$)

To relate $h_{\max}$ and $h_{\min}$ to the initial height $h_0$, we need the volume $V_P$ of the empty paraboloid space above the liquid surface.

Consider a thin horizontal elemental disc inside the paraboloid at height $y$, having radius $x$ and thickness $dy$. Its volume is:

$$
dV = \pi x^2 \, dy
$$

From $y = \frac{\omega^2 x^2}{2g}$, differentiate with respect to $x$:

$$
dy = \frac{\omega^2 x}{g} \, dx
$$

Substitute $dy$ into $dV$:

$$
dV = \frac{\pi \omega^2 x^3}{g} \, dx
$$

Integrate from $x = 0$ to $x = R$:

$$
V_P = \int_0^R \frac{\pi \omega^2 x^3}{g} \, dx = \frac{\pi \omega^2}{g} \left[ \frac{x^4}{4} \right]_0^R = \frac{\pi \omega^2 R^4}{4g}
$$

Notice that we can also write this as:

$$
V_P = \frac{\pi R^2}{2} \left( \frac{\omega^2 R^2}{2g} \right)
$$

This shows a neat geometric fact: the volume of a paraboloid of revolution is exactly **half** the volume of the circumscribing cylinder of radius $R$ and height $\frac{\omega^2 R^2}{2g}$.

### Step 2: Volume Conservation   Periphery Rise Equals Axis Fall

Since no liquid spills, the initial volume of liquid equals the volume of a cylinder of height $h_{\max}$ minus the empty paraboloid volume $V_P$:

$$
h_0 \pi R^2 = h_{\max} \pi R^2 - V_P
$$

Substitute $V_P = \frac{\pi R^2}{2}\left(\frac{\omega^2 R^2}{2g}\right)$:

$$
h_0 \pi R^2 = h_{\max} \pi R^2 - \frac{\pi R^2}{2}\left(\frac{\omega^2 R^2}{2g}\right)
$$

Divide both sides by $\pi R^2$:

$$
h_0 = h_{\max} - \frac{\omega^2 R^2}{4g}
$$

Rearranging for $h_{\max}$:

$$
h_{\max} = h_0 + \frac{\omega^2 R^2}{4g}
$$

Now substitute $h_{\max} = h_{\min} + \frac{\omega^2 R^2}{2g}$ into this equation:

$$
h_{\min} + \frac{\omega^2 R^2}{2g} = h_0 + \frac{\omega^2 R^2}{4g}
$$

$$
h_{\min} = h_0 - \frac{\omega^2 R^2}{4g}
$$

Comparing these two results:
- Rise at the periphery: $h_{\max} - h_0 = \frac{\omega^2 R^2}{4g}$
- Fall at the axis: $h_0 - h_{\min} = \frac{\omega^2 R^2}{4g}$

**Key Conclusion:** As long as no liquid spills, the rise in the liquid level at the periphery is **equal** to the fall in the liquid level at the axis.

### Radial Pressure Variation Inside the Rotating Fluid

Consider a point $B$ inside the liquid at radial distance $x$ from the rotation axis, lying at the same horizontal level as the vertex $A$ of the paraboloid (where the surface pressure is atmospheric pressure $P_0$).

Because there is no vertical acceleration, the pressure at $B$ equals the atmospheric pressure plus the hydrostatic pressure of the liquid column of height $y = \frac{\omega^2 x^2}{2g}$ directly above $B$:

$$
P_B = P_0 + \rho g y
$$

Substitute $y = \frac{\omega^2 x^2}{2g}$:

$$
P_B = P_0 + \rho g \left( \frac{\omega^2 x^2}{2g} \right)
$$

$$
P_B = P_0 + \frac{1}{2} \rho \omega^2 x^2
$$

Notice that the pressure increases quadratically with radial distance $x$ from the axis, and this expression holds along any horizontal plane inside the rotating fluid (with $P_0$ replaced by the pressure on the axis at that same horizontal level).

### Example 2: Rotating Cylindrical Vessel   Spilling and Exposed Base

**Idea / Strategy:** For Part 1, water just reaches the brim without spilling, so volume conservation holds and the periphery rises by $H - h = \frac{\omega^2 R^2}{4g}$. For Part 2, water has already spilled so volume conservation with the initial height no longer applies; instead, the paraboloid vertex touches the centre of the base ($y_0 = 0$) while its rim reaches $y = H$ at $r = R$.

**Problem:** A cylinder of radius $R = 1\text{ m}$ and height $H = 3\text{ m}$, two-thirds filled with water, is rotated about its vertical axis. Determine the angular velocity $\omega$ when:
1. The water just starts spilling over the brim.
2. The point at the centre of the base is just exposed.
(Take $g = 10\text{ m/s}^2$.)

**Solution:**

**Part 1: Water just starts spilling over the brim**

1. Initial water height:

$$
h = \frac{2}{3}H = \frac{2}{3}(3\text{ m}) = 2\text{ m}
$$

2. At the moment water just starts spilling, the height at the periphery reaches the top of the vessel: $h_{\max} = H = 3\text{ m}$. Using $h_{\max} = h + \frac{\omega^2 R^2}{4g}$:

$$
H - h = \frac{\omega^2 R^2}{4g}
$$

3. Solve for $\omega$:

$$
\omega = \sqrt{\frac{4g(H - h)}{R^2}} = \sqrt{\frac{4(10)(3 - 2)}{1^2}} = \sqrt{40}\text{ rad s}^{-1} \approx 6.32\text{ rad s}^{-1}
$$

**Part 2: Centre of the base is just exposed**

1. When the centre of the base is just exposed, the vertex of the paraboloid sits on the base at $(r = 0, y_0 = 0)$, and the rim of the paraboloid is at the top edge $(r = R = 1\text{ m}, y = H = 3\text{ m})$.

2. Using the paraboloid equation $y = \frac{\omega^2 r^2}{2g} + y_0$:

$$
H = \frac{\omega^2 R^2}{2g} + 0
$$

3. Solve for $\omega$:

$$
\omega = \sqrt{\frac{2gH}{R^2}} = \sqrt{\frac{2(10)(3)}{1^2}} = \sqrt{60}\text{ rad s}^{-1} \approx 7.75\text{ rad s}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Horizontal pressure difference | $P_1 - P_2 = l\rho a$ | Pressure difference over horizontal separation $l$ along $a$ ($\text{Pa}$) |
| Free-surface slope (horizontal $a$) | $\tan\theta = \frac{a}{g}$ | Angle $\theta$ of free surface with horizontal (dimensionless) |
| Vertical pressure difference (upward $a$) | $P_A - P_B = \rho(g + a)h$ | Pressure difference over vertical height $h$ ($\text{Pa}$) |
| Vertical pressure difference (downward $a$) | $P_A - P_B = \rho(g - a)h$ | Pressure difference when accelerating downward at $a$ ($\text{Pa}$) |
| General free-surface slope | $\tan\theta = \frac{a_x}{g + a_y}$ | $a_x$ horizontal, $a_y$ upward vertical acceleration |
| Centrifugal force on fluid element | $F_c = m\omega^2 x$ | Outward pseudo-force at radius $x$ ($\text{N}$) |
| Rotating free-surface profile | $y = \frac{\omega^2 x^2}{2g}$ | Height above vertex at radial distance $x$ ($\text{m}$) |
| Volume of paraboloid of revolution | $V_P = \frac{\pi \omega^2 R^4}{4g}$ | Volume of paraboloid of radius $R$ ($\text{m}^3$) |
| Periphery rise / axis fall | $h_{\max} - h_0 = h_0 - h_{\min} = \frac{\omega^2 R^2}{4g}$ | Valid when no liquid spills ($\text{m}$) |
| Total height difference (rim to axis) | $h_{\max} - h_{\min} = \frac{\omega^2 R^2}{2g}$ | Total depth of paraboloid ($\text{m}$) |
| Radial pressure variation | $P_B = P_0 + \frac{1}{2}\rho\omega^2 x^2$ | Pressure at radius $x$ on vertex level ($\text{Pa}$) |

---

## Common Mistakes and JEE Traps

1. **Using $h_{\max} - h_0 = \frac{\omega^2 R^2}{4g}$ after water has already spilled**
   - **Wrong:** Applying volume conservation with the initial height $h_0$ to find when the base is exposed.
   - **Right:** Once water spills over the brim, the total liquid volume in the cylinder is no longer $\pi R^2 h_0$. For the exposed-base condition, use the paraboloid boundary directly: $y(R) - y(0) = H = \frac{\omega^2 R^2}{2g}$.

2. **Confusing $\frac{\omega^2 R^2}{2g}$ with $\frac{\omega^2 R^2}{4g}$**
   - **Wrong:** Assuming the rim rises by $\frac{\omega^2 R^2}{2g}$ above the initial rest level $h_0$.
   - **Right:** $\frac{\omega^2 R^2}{2g}$ is the total height difference between $h_{\max}$ and $h_{\min}$. Half of that ($\frac{\omega^2 R^2}{4g}$) is the rise above $h_0$, and the other half is the fall below $h_0$.

3. **Wrong sign for $a_y$ in inclined-plane trolley problems**
   - **Wrong:** Writing $\tan\theta = \frac{a_x}{g + a_y}$ when a trolley slides *down* an incline.
   - **Right:** Since the vertical component $a_y = g\sin^2\alpha$ is directed *downward*, the effective gravity is $g - a_y$, giving $\tan\theta = \frac{a_x}{g - a_y} = \tan\alpha$.

4. **Assuming equal pressure at the same horizontal level in accelerating fluids**
   - **Wrong:** Applying Pascal's horizontal-level rule ($P_1 = P_2$) when a container accelerates horizontally or rotates.
   - **Right:** Horizontal pressure is constant only when there is no horizontal acceleration and no rotation. Under horizontal acceleration $a$, $P_1 - P_2 = l\rho a$; under rotation $\omega$, $P(x) = P_{\text{axis}} + \frac{1}{2}\rho\omega^2 x^2$.

---

## Quick Check (Try It Yourself)

**Question 1:** A rectangular tank filled with water ($\rho = 1000\text{ kg/m}^3$) accelerates horizontally at $a = 5\text{ m/s}^2$. Find the pressure difference between two points at the same horizontal level separated by $l = 0.8\text{ m}$ along the direction of acceleration.

<details>
<summary>Show Answer & Explanation</summary>

Using $P_1 - P_2 = l \rho a$:

$$P_1 - P_2 = (0.8\text{ m})(1000\text{ kg/m}^3)(5\text{ m/s}^2) = 4000\text{ Pa}$$

The trailing point has a pressure $4000\text{ Pa}$ higher than the leading point.

</details>

**Question 2:** A container of liquid ($\rho = 1200\text{ kg/m}^3$) is inside an elevator accelerating downward at $a = 2\text{ m/s}^2$. What is the pressure difference between two points separated vertically by $h = 1.5\text{ m}$? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

For downward acceleration $a$, the vertical pressure difference is $P_A - P_B = \rho(g - a)h$:

$$P_A - P_B = (1200)(10 - 2)(1.5) = 1200 \times 8 \times 1.5 = 14400\text{ Pa}$$

</details>

**Question 3:** A cylindrical vessel of radius $R = 0.5\text{ m}$ contains water to an initial height $h_0 = 1.0\text{ m}$. When rotated about its vertical axis at $\omega = 4\text{ rad/s}$, how much does the water level rise at the wall? (Assume no spilling and take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

The rise at the periphery equals $\frac{\omega^2 R^2}{4g}$:

$$h_{\max} - h_0 = \frac{(4)^2 (0.5)^2}{4(10)} = \frac{16 \times 0.25}{40} = \frac{4}{40} = 0.1\text{ m}$$

The water level rises by $0.1\text{ m}$ at the wall (and falls by $0.1\text{ m}$ at the central axis).

</details>

