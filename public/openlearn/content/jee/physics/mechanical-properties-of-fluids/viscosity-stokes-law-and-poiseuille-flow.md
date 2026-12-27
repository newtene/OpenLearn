## Introduction

Imagine dragging a spoon through a jar of honey versus stirring a glass of water. Honey resists your motion strongly, while water glides around the spoon with ease. That internal resistance to flow essentially **fluid friction** is called **viscosity**. Understanding viscosity is essential for explaining everything from how lubricating oil reduces wear in an engine, to why tiny raindrops drift gently to the ground instead of hitting like bullets, to how blood flows through narrow capillaries.

**Prerequisites:** Before diving in, you should be comfortable with basic Newtonian mechanics ($F = ma$, free-body diagrams, torque $\tau = I\alpha$), Archimedes' principle (buoyant force $F_b = V\rho_f g$), and elementary calculus (derivatives and basic integration).

## What Is Viscosity?

**Viscosity** is the property of a fluid (liquid or gas) by virtue of which it opposes the relative motion between its adjacent layers. Just as friction opposes relative sliding between two solid surfaces, viscosity acts as **internal friction** within a fluid.

When fluid layers slide past one another at different speeds, an **internal tangential force** develops between them that tries to retard their relative motion. This retarding tangential force is called the **viscous force** ($F_{\text{vis}}$).

### Laminar Flow Assumptions

To analyze viscous forces mathematically, consider a fluid confined between two flat horizontal glass plates: a fixed bottom plate and an upper plate pulled at a constant velocity $v$ by a horizontal force $F$. We make two key assumptions for **laminar flow** (smooth, layered flow):

1. **No-slip condition at boundaries:** The fluid in direct contact with a surface has the exact same velocity as that surface. Thus, the top layer in contact with the moving plate travels at velocity $v$, while the bottom-most layer in contact with the fixed plate is at rest ($0$).
2. **Uniform (linear) velocity gradient:** The velocity of the fluid layers increases uniformly from the stationary bottom layer to the moving top layer. For any intermediate layer, the faster layer above it pulls it forward, while the slower layer below it pulls it backward.

## Newton's Law of Viscosity

When the upper plate moves at a constant velocity $v$ over a fluid layer of thickness $l$, a vertical fluid element $abcd$ shears into a tilted shape $abc'd'$ as the top shifts by $\Delta x$ in time $\Delta t$. The rate of change of shear strain is $\frac{d}{dt}\left(\frac{\Delta x}{l}\right) = \frac{v}{l}$.

![Diagram of laminar shear flow between a fixed bottom plate and a moving top plate showing a linear velocity gradient](assets/laminar-shear-svg.webp)
*Figure: Laminar shear flow between a stationary bottom plate and a moving top plate, illustrating the linear velocity gradient.*

Newton's law of viscosity states that the **coefficient of viscosity** ($\eta$) is the ratio of shear stress to the rate of change of shear strain (the **velocity gradient** $\frac{du}{dy}$):

$$
\eta = \frac{\text{Shear stress}}{\text{Rate of change of shear strain}} = \frac{F / A}{\frac{d}{dt}\left(\frac{\Delta x}{l}\right)} = \frac{F / A}{v / l}
$$

More generally, for an infinitesimally thin layer of thickness $dy$ where the velocity changes from $u$ to $u + du$, the viscous force is:

$$
F_{\text{vis}} = \eta A \frac{du}{dy}
$$

Here:
- $F_{\text{vis}}$ is the tangential viscous force between adjacent layers.
- $\eta$ is the coefficient of viscosity of the fluid.
- $A$ is the contact area of the fluid layer.
- $\frac{du}{dy}$ is the **velocity gradient** perpendicular to the direction of flow.

When the upper plate moves at a constant speed ($a = 0$), the applied external force $F$ balances the viscous drag: $F - F_{\text{vis}} = 0 \implies F = F_{\text{vis}} = \eta A \frac{du}{dy}$.

### Newtonian vs. Non-Newtonian Fluids

Not all fluids exhibit a straight-line velocity profile between parallel plates. Fluids are classified based on how their velocity gradient $\frac{du}{dy}$ behaves:

| Fluid Type | Velocity Gradient $\frac{du}{dy}$ | Velocity Profile |
| :--- | :--- | :--- |
| **Newtonian Fluids** | Constant across the depth ($\frac{du}{dy} = \text{constant}$) | Linear velocity profile from bottom to top plate |
| **Non-Newtonian Fluids** | Not constant across the depth ($\frac{du}{dy} \neq \text{constant}$) | Curved (non-linear) velocity profile |

### Units and Dimensions of Viscosity

From $\eta = \frac{F / A}{du / dy}$, we can determine the units and dimensional formula of the coefficient of viscosity:

| Property | Value / Expression |
| :--- | :--- |
| **SI Unit** | $\text{N}\cdot\text{s}/\text{m}^2$ (also called **decapoise**, $\text{kg}\cdot\text{m}^{-1}\text{s}^{-1}$) |
| **CGS Unit** | $\text{dyne}\cdot\text{s}/\text{cm}^2$ (also called **poise**) |
| **Unit Conversion** | $1\text{ decapoise} = 10\text{ poise}$ (so $1\text{ poise} = 0.1\text{ N}\cdot\text{s}/\text{m}^2$) |
| **Dimensions** | $[M^1 L^{-1} T^{-1}]$ |

## Worked Examples on Newton's Law of Viscosity

### Example 1: Moving Plate over a Stationary Liquid Layer

A plate of area $2\text{ m}^2$ is made to move horizontally with a speed of $2\text{ m/s}$ by applying a horizontal tangential force over the free surface of a liquid. If the depth of the liquid is $1\text{ m}$, the liquid in contact with the bottom is stationary, and the coefficient of viscosity of the liquid is $0.01\text{ poise}$, find the tangential force needed to move the plate.

**Idea / Strategy:** Convert $\eta$ from poise (CGS) to decapoise (SI), compute the linear velocity gradient $\frac{\Delta v}{\Delta y}$, and apply Newton's law of viscosity $F = \eta A \frac{\Delta v}{\Delta y}$.

1. **Convert viscosity to SI units:**

$$
\eta = 0.01\text{ poise} = 0.01 \times 10^{-1}\text{ N}\cdot\text{s}/\text{m}^2 = 10^{-3}\text{ N}\cdot\text{s}/\text{m}^2
$$

2. **Calculate the velocity gradient:**

$$
\frac{\Delta v}{\Delta y} = \frac{2 - 0}{1 - 0} = 2\text{ s}^{-1}
$$

3. **Find the tangential force:**

$$
F = \eta A \frac{\Delta v}{\Delta y} = (0.01 \times 10^{-1})(2)(2) = 4 \times 10^{-3}\text{ N}
$$

### Example 2: Rowing a Boat at Constant Velocity

A man is rowing a boat with a constant velocity $v_0$ in a river. The contact area of the boat with the water is $A$, the coefficient of viscosity of water is $\eta$, and the depth of the river is $D$. Find the force required to row the boat.

**Idea / Strategy:** Since the boat moves at constant velocity ($a = 0$), the forward rowing force $F$ must exactly balance the backward viscous drag $F_T$.

1. **Apply Newton's second law:**

$$
F - F_T = ma = 0 \implies F = F_T
$$

2. **Find the velocity gradient across the river depth $D$:**

$$
\frac{dv}{dz} = \frac{v_0 - 0}{D} = \frac{v_0}{D}
$$

3. **Compute the viscous force:**

$$
F = F_T = \eta A \frac{dv}{dz} = \frac{\eta A v_0}{D}
$$

### Example 3: Cubical Block Sliding on a Lubricated Inclined Plane

A cubical block (of side $2\text{ m}$) of mass $20\text{ kg}$ slides down a $30^\circ$ inclined plane lubricated with oil of viscosity $\eta = 10^{-1}\text{ poise}$ at a constant velocity of $10\text{ m/s}$. Find the thickness $h$ of the oil layer. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** At constant velocity, the component of gravity pulling the block down the incline ($mg\sin\theta$) is balanced by the viscous drag $F = \eta A \frac{v}{h}$ acting up the incline.

1. **Identify the given quantities in SI units:**
   - Mass $m = 20\text{ kg}$, incline angle $\theta = 30^\circ$, $g = 10\text{ m/s}^2$
   - Contact area of the cubical face $A = (\text{side})^2 = 2^2 = 4\text{ m}^2$
   - Constant speed $v = 10\text{ m/s}$
   - Viscosity $\eta = 10^{-1}\text{ poise} = 10^{-1} \times 10^{-1}\text{ N}\cdot\text{s}/\text{m}^2 = 10^{-2}\text{ N}\cdot\text{s}/\text{m}^2$

2. **Equate the driving force to the viscous drag:**

$$
mg \sin\theta = \eta A \frac{v}{h}
$$

3. **Substitute values and solve for $h$:**

$$
20 \times 10 \times \sin 30^\circ = 10^{-2} \times 4 \times \frac{10}{h}
$$

$$
100 = \frac{0.4}{h} \implies h = \frac{0.4}{100} = 4 \times 10^{-3}\text{ m} = 4\text{ mm}
$$

### Example 4: Coaxial Rotating Cylinder Viscous Torque

A central solid cylinder of mass $m$ and radius $R_1$ (of unit length) is placed coaxially inside a fixed hollow cylinder of radius $R_2$, with the annular gap filled with a liquid of viscosity $\eta$. The inner cylinder starts with an initial angular velocity $\omega_0$. Find the time after which its angular velocity becomes $\frac{\omega_0}{2}$.

**Idea / Strategy:** The tangential speed of the inner cylinder's surface is $\omega R_1$, while the outer wall is at rest ($v = 0$). Find the viscous torque $\tau$ as a function of $\omega$, equate $\tau = I\left(-\frac{d\omega}{dt}\right)$, and integrate from $\omega_0$ to $\frac{\omega_0}{2}$.

1. **Find the velocity gradient and viscous force (per unit length):**

$$
\frac{dv}{dz} = \frac{\omega R_1 - 0}{R_2 - R_1}
$$

$$
F = \eta A \frac{dv}{dz} = \eta (2\pi R_1) \frac{\omega R_1}{R_2 - R_1}
$$

2. **Calculate the retarding viscous torque $\tau$:**

$$
\tau = F R_1 = \frac{2\pi \eta R_1^3 \omega}{R_2 - R_1}
$$

3. **Apply rotational dynamics ($\tau = I\alpha$) for the solid cylinder ($I = \frac{1}{2}m R_1^2$):**

$$
I\left(-\frac{d\omega}{dt}\right) = \frac{2\pi \eta R_1^3 \omega}{R_2 - R_1}
$$

$$
\frac{m R_1^2}{2}\left(-\frac{d\omega}{dt}\right) = \frac{2\pi \eta R_1^3 \omega}{R_2 - R_1}
$$

4. **Separate variables and integrate from $\omega = \omega_0$ at $t = 0$ to $\omega = \frac{\omega_0}{2}$ at time $t$:**

$$
-\int_{\omega_0}^{\omega_0 / 2} \frac{d\omega}{\omega} = \int_{0}^{t} \frac{4\pi \eta R_1}{m(R_2 - R_1)}\,dt
$$

$$
-\ln\left(\frac{\omega_0 / 2}{\omega_0}\right) = \frac{4\pi \eta R_1}{m(R_2 - R_1)} t
$$

$$
t = \frac{m(R_2 - R_1)\ln 2}{4\pi \eta R_1}
$$

## Stokes' Law and Terminal Velocity

When a small sphere moves through a viscous fluid, the fluid exerts a retarding drag force on it. **Stokes' law** states that the viscous force acting on a sphere of radius $r$ moving with velocity $V$ (relative to the fluid) in a fluid of viscosity $\eta$ is:

![Diagram showing streamlines around a sphere in Stokes flow and the forces acting on it](content/jee/physics/units-and-dimensions/assets/stokes-sphere.webp)
*Figure: Streamlines and viscous drag around a sphere moving through a viscous fluid in Stokes flow.*

$$
F_{\text{vis}} = -6\pi \eta r V
$$

The negative sign indicates that $F_{\text{vis}}$ always acts opposite to the velocity $V$.

### Derivation of Terminal Velocity ($V_T$)

Consider a spherical body of radius $r$ and density $\rho_b$ released from rest in a fluid of density $\rho_f$ and viscosity $\eta$. Three vertical forces act on the sphere:
1. **Weight** (downward): $mg = \rho_b V_{\text{sphere}} g = \rho_b \left(\frac{4}{3}\pi r^3\right)g$
2. **Buoyant force** (upward): $F_b = \rho_f V_{\text{sphere}} g = \rho_f \left(\frac{4}{3}\pi r^3\right)g$
3. **Viscous drag** (opposing motion): $F_{\text{vis}} = 6\pi \eta r V$

As the sphere speeds up, the viscous drag grows until the net force becomes zero ($a = 0$). From that moment onward, the sphere moves at a constant **terminal velocity** $V_T$:

$$
ma = mg - F_b - F_{\text{vis}} = 0
$$

$$
\rho_b \left(\frac{4}{3}\pi r^3\right) g - \rho_f \left(\frac{4}{3}\pi r^3\right) g - 6\pi \eta r V_T = 0
$$

Solving for $V_T$:

$$
V_T = \frac{(\rho_b - \rho_f)\frac{4}{3}\pi r^3 g}{6\pi \eta r} = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta}
$$

### Special Cases of Terminal Velocity

1. **Solid object falling in air:** Since $\rho_b \gg \rho_f = \rho_{\text{air}}$, we can neglect $\rho_f$:

$$
V_T \approx \frac{2\rho_b r^2 g}{9\eta}
$$

2. **Air bubble rising in water:** Since $\rho_b = \rho_{\text{air}} \ll \rho_w = \rho_f$, the buoyant force exceeds the weight, so the bubble accelerates upward:

$$
V_T \approx -\frac{2\rho_w r^2 g}{9\eta}
$$

The negative sign simply indicates that the terminal velocity is directed upward (opposite to gravity).

### Velocity as a Function of Time $v(t)$

How does a sphere released from rest ($V = 0$ at $t = 0$) approach its terminal velocity? Writing Newton's second law before terminal velocity is reached:

$$
\frac{dV}{dt} = a = \frac{mg - F_b}{m} - \left(\frac{6\pi \eta r}{m}\right)V
$$

Let $K = \frac{mg - F_b}{m}$ and $C = \frac{6\pi \eta r}{m}$. Then:

$$
\frac{dV}{dt} = K - CV
$$

Separating variables and integrating from $V = 0$ at $t = 0$ to $V$ at time $t$:

$$
\int_{0}^{V} \frac{dV}{K - CV} = \int_{0}^{t} dt
$$

$$
\left[-\frac{1}{C}\ln(K - CV)\right]_{0}^{V} = t \implies \ln\left(\frac{K - CV}{K}\right) = -Ct
$$

$$
1 - \frac{C}{K}V = e^{-Ct} \implies V(t) = \frac{K}{C}\left(1 - e^{-Ct}\right)
$$

Notice that as $t \to \infty$, $V \to \frac{K}{C} = V_T$ (also denoted $v_0$), which matches our terminal velocity formula:

$$
v(t) = v_0\left(1 - e^{-Ct}\right), \quad \text{where } v_0 = V_T = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta}
$$

### Applications of Stokes' Law

1. Raindrops reach a very small terminal velocity compared to the speed a freely falling body would acquire from cloud height.
2. Descending safely by a parachute with a much smaller terminal velocity.
3. Determination of electronic charge in Millikan's oil-drop experiment.

### Example 5: Rate of Heat Loss vs. Radius at Terminal Velocity

A spherical ball is moving with terminal velocity inside a liquid. Determine how the rate of heat loss depends on the radius $r$ of the ball.

**Idea / Strategy:** At terminal velocity, all gravitational potential energy lost per second is dissipated as heat by the viscous force, so the rate of heat loss equals the mechanical power $P = F_{\text{vis}} \times v$.

1. **Write the power dissipated by viscous drag:**

$$
\text{Rate of heat loss} = F_{\text{vis}} \cdot v_T = (6\pi \eta r v_T) \cdot v_T = 6\pi \eta r v_T^2
$$

2. **Substitute $v_T = \frac{2gr^2(\rho_b - \rho_f)}{9\eta}$:**

$$
\text{Rate of heat loss} = 6\pi \eta r \left[\frac{2gr^2(\rho_b - \rho_f)}{9\eta}\right]^2
$$

3. **Identify the dependence on $r$:**

Since $v_T \propto r^2$, we have $r \cdot v_T^2 \propto r \cdot (r^2)^2 = r^5$. Therefore:

$$
\text{Rate of heat loss} \propto r^5
$$

### Example 6: Water Drop Falling in Air

A drop of water of radius $0.0015\text{ mm}$ is falling in air. If the coefficient of viscosity of air is $1.8 \times 10^{-5}\text{ kg}\cdot\text{m}^{-1}\text{s}^{-1}$, what is the terminal velocity of the drop? (Density of air can be neglected; take $\rho_{\text{water}} = 10^3\text{ kg/m}^3$ and $g = 9.8\text{ m/s}^2$.)

**Idea / Strategy:** Convert the radius to meters and apply the terminal velocity formula with $\sigma = \rho_{\text{air}} \approx 0$.

1. **Convert the radius to SI units:**

$$
r = 0.0015\text{ mm} = 15 \times 10^{-4}\text{ mm} = \frac{15 \times 10^{-4}}{1000}\text{ m} = 1.5 \times 10^{-6}\text{ m}
$$

2. **Substitute into the terminal velocity formula:**

$$
v_T = \frac{2r^2(\rho - \sigma)g}{9\eta} = \frac{2 \times (1.5 \times 10^{-6})^2 \times 10^3 \times 9.8}{9 \times 1.8 \times 10^{-5}}
$$

$$
v_T = \frac{2 \times 2.25 \times 10^{-12} \times 10^3 \times 9.8}{16.2 \times 10^{-5}} = 2.72 \times 10^{-4}\text{ m/s}
$$

## Reynolds Number and Flow Regimes

Not all fluid flow is smooth and layered. When you gradually increase the speed of flow, at a certain speed called the **critical speed** the flow transitions from smooth **laminar flow** to chaotic **turbulent flow**.

![Comparison of velocity distributions in a circular pipe for laminar flow and turbulent flow](assets/laminar-turbulent-pipe-svg.webp)
*Figure: Velocity distribution in a circular pipe comparing laminar flow with time-averaged and instantaneous turbulent flow.*

The type of flow pattern is determined by a dimensionless quantity called the **Reynolds number** ($Re$):

$$
Re = \frac{\rho v d}{\eta}
$$

Here:
- $\rho$ is the density of the fluid.
- $v$ is the mean speed of flow.
- $d$ is the diameter of the obstacle or boundary of the fluid flow (such as a pipe).
- $\eta$ is the coefficient of viscosity of the fluid.

Notice that for fluids with lower density $\rho$ and higher viscosity $\eta$, $Re$ stays smaller, making laminar flow more probable. Although there is no sharp universal cutoff, the standard flow classification is:

| Reynolds Number ($Re$) | Type of Flow |
| :--- | :--- |
| $Re < 1000$ | **Laminar** |
| $1000 \le Re \le 2000$ | **May be laminar or turbulent** (transitional) |
| $Re > 2000$ | **Often turbulent** |

## Poiseuille's Formula and Liquid Resistance

Jean Léonard Marie Poiseuille studied the steady, streamline (laminar) flow of a liquid through narrow capillary tubes. He found that when a pressure difference $P$ is maintained across the two ends of a capillary tube of length $l$ and radius $r$, the volume of liquid flowing out per second (volume flow rate $V$) is:
1. Directly proportional to the pressure difference $P$.
2. Directly proportional to the fourth power of the radius $r^4$ of the capillary tube.
3. Inversely proportional to the coefficient of viscosity $\eta$ of the liquid.
4. Inversely proportional to the length $l$ of the capillary tube.

Combining these relationships with the proportionality constant $K = \frac{\pi}{8}$ gives **Poiseuille's formula**:

$$
V = \frac{\pi P r^4}{8\eta l}
$$

### Liquid Resistance

Notice the striking similarity between Poiseuille's formula and Ohm's law ($I = \frac{\Delta V}{R_{\text{elec}}}$) in electricity! If we rewrite Poiseuille's formula as $V = \frac{P}{R}$, we define **liquid resistance** $R$ as:

$$
R = \frac{8\eta l}{\pi r^4}
$$

Because $R \propto \frac{1}{r^4}$, even a small change in the radius of a tube dramatically changes its resistance to flow (halving the radius increases resistance by $16$ times).

### Series Combination of Tubes

When two capillary tubes of lengths $l_1, l_2$ and radii $r_1, r_2$ are connected in **series** across a total pressure difference $P$:
1. The total pressure difference is the sum of the pressure drops across each tube: $P = P_1 + P_2$.
2. The volume flow rate $V$ is the same through both tubes: $V = V_1 = V_2$.

Substituting $P_1 = V R_1$ and $P_2 = V R_2$:

$$
P = P_1 + P_2 = V\left(\frac{8\eta l_1}{\pi r_1^4} + \frac{8\eta l_2}{\pi r_2^4}\right) = V(R_1 + R_2)
$$

$$
V = \frac{P}{R_1 + R_2} = \frac{P}{R_{\text{eff}}}
$$

Thus, the effective liquid resistance in **series** is:

$$
R_{\text{eff}} = R_1 + R_2
$$

### Parallel Combination of Tubes

When two capillary tubes are connected in **parallel** across a pressure difference $P$:
1. The pressure difference across each tube is the same: $P = P_1 = P_2$.
2. The total volume flow rate is the sum of the flow rates through each tube: $V = V_1 + V_2$.

Substituting $V_1 = \frac{P}{R_1}$ and $V_2 = \frac{P}{R_2}$:

$$
V = V_1 + V_2 = \frac{P \pi r_1^4}{8\eta l_1} + \frac{P \pi r_2^4}{8\eta l_2} = P\left(\frac{1}{R_1} + \frac{1}{R_2}\right) = \frac{P}{R_{\text{eff}}}
$$

Thus, the effective liquid resistance in **parallel** is:

$$
\frac{1}{R_{\text{eff}}} = \frac{1}{R_1} + \frac{1}{R_2} \quad \text{or} \quad R_{\text{eff}} = \frac{R_1 R_2}{R_1 + R_2}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Newton's Law of Viscosity** | $F_{\text{vis}} = \eta A \frac{du}{dy}$ | Tangential viscous force; $\eta$ in $\text{N}\cdot\text{s}/\text{m}^2$ (decapoise) or poise |
| **Viscosity Unit Conversion** | $1\text{ decapoise} = 10\text{ poise}$ | Dimensions: $[M^1 L^{-1} T^{-1}]$ |
| **Stokes' Law** | $F_{\text{vis}} = -6\pi \eta r V$ | Drag on sphere of radius $r$ moving at speed $V$ |
| **Terminal Velocity** | $V_T = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta}$ | Constant velocity when weight, buoyancy, and drag balance |
| **Velocity vs. Time** | $v(t) = V_T(1 - e^{-Ct})$ | Approach to terminal velocity from rest ($C = \frac{6\pi\eta r}{m}$) |
| **Rate of Heat Loss at $V_T$** | $P = 6\pi \eta r V_T^2 \propto r^5$ | Viscous power dissipated at terminal velocity |
| **Reynolds Number** | $Re = \frac{\rho v d}{\eta}$ | Dimensionless; determines laminar ($< 1000$) vs. turbulent ($> 2000$) |
| **Poiseuille's Formula** | $V = \frac{\pi P r^4}{8\eta l}$ | Volume flow rate in a capillary tube ($\text{m}^3/\text{s}$) |
| **Liquid Resistance** | $R = \frac{8\eta l}{\pi r^4}$ | $R_{\text{series}} = R_1 + R_2$; $\frac{1}{R_{\text{parallel}}} = \frac{1}{R_1} + \frac{1}{R_2}$ |

## Common Mistakes and JEE Traps

1. **Forgetting to convert poise to SI units ($\text{N}\cdot\text{s}/\text{m}^2$):**
   - *Wrong:* Plugging $\eta = 0.01\text{ poise}$ directly into $F = \eta A \frac{v}{l}$ with area in $\text{m}^2$ and velocity in $\text{m/s}$.
   - *Right:* Always convert CGS to SI using $1\text{ poise} = 0.1\text{ N}\cdot\text{s}/\text{m}^2$ (since $1\text{ decapoise} = 10\text{ poise}$).

2. **Confusing Poiseuille's $r^4$ dependence with area $r^2$:**
   - *Wrong:* Assuming flow rate doubles or quadruples when a pipe's radius doubles.
   - *Right:* From $V = \frac{\pi P r^4}{8\eta l}$, doubling the radius increases the volume flow rate by $2^4 = 16$ times (for the same pressure difference and length).

3. **Omitting buoyancy in Stokes' terminal velocity:**
   - *Wrong:* Writing $V_T = \frac{2\rho_b r^2 g}{9\eta}$ for every fluid.
   - *Right:* Always use $(\rho_b - \rho_f)$ unless $\rho_f \ll \rho_b$ (like a solid or water drop in air). For a rising air bubble in water, $\rho_f > \rho_b$ makes $(\rho_b - \rho_f)$ negative, meaning the bubble moves upward!

## Quick Check (Try It Yourself)

1. A flat plate of area $0.5\text{ m}^2$ moves at $4\text{ m/s}$ over a $0.02\text{ m}$ thick layer of oil of viscosity $2\text{ poise}$ resting on a fixed surface. What horizontal force is required to maintain this constant speed?

<details>
<summary>Show Answer & Explanation</summary>

First convert viscosity from CGS to SI: $\eta = 2\text{ poise} = 0.2\text{ N}\cdot\text{s}/\text{m}^2$.

The velocity gradient is:

$$\frac{du}{dy} = \frac{4 - 0}{0.02} = 200\text{ s}^{-1}$$

Using Newton's law of viscosity:

$$F = \eta A \frac{du}{dy} = 0.2 \times 0.5 \times 200 = 20\text{ N}$$

</details>

2. Two spherical balls of the same material have radii $r$ and $2r$ and fall through the same viscous liquid at their respective terminal velocities. What is the ratio of their terminal velocities, and what is the ratio of their rates of heat loss?

<details>
<summary>Show Answer & Explanation</summary>

Since $V_T = \frac{2(\rho_b - \rho_f)r^2 g}{9\eta} \propto r^2$, the ratio of terminal velocities is:

$$\frac{V_{T1}}{V_{T2}} = \left(\frac{r}{2r}\right)^2 = \frac{1}{4}$$

Since the rate of heat loss at terminal velocity is $P = 6\pi \eta r V_T^2 \propto r^5$, the ratio of their rates of heat loss is:

$$\frac{P_1}{P_2} = \left(\frac{r}{2r}\right)^5 = \frac{1}{32}$$

</details>

3. Two identical capillary tubes, each of liquid resistance $R$, are connected first in series and then in parallel across the same pressure difference $P$. Find the ratio of the volume flow rate in the parallel combination ($V_p$) to that in the series combination ($V_s$).

<details>
<summary>Show Answer & Explanation</summary>

In series, the effective resistance is:

$$R_s = R + R = 2R \implies V_s = \frac{P}{2R}$$

In parallel, the effective resistance is:

$$R_p = \frac{R \cdot R}{R + R} = \frac{R}{2} \implies V_p = \frac{P}{R/2} = \frac{2P}{R}$$

Taking the ratio:

$$\frac{V_p}{V_s} = \frac{2P / R}{P / (2R)} = 4$$

</details>

