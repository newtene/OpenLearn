## Introduction

When you leave a metal spoon resting in a pot of simmering soup, the handle soon becomes too hot to hold even though it never touched the flame. Heat has traveled through the solid metal from the hot end to your hand. Understanding how fast heat moves through materials, what slows it down, and how different layers combine is essential for everything from designing cookware and insulating buildings to cooling electronic components.

Think of heat flowing through a solid rod much like water flowing through a pipe or electric current flowing through a resistor. A larger temperature difference drives more heat, while a thicker, less conductive barrier holds it back. Before diving in, you should be comfortable with basic temperature scales (Celsius and Kelvin), elementary calculus (derivatives and basic integration of $1/x$ and $1/x^2$), and the idea of heat capacity.

## Modes of Heat Transfer: Conduction, Convection, and Radiation

Heat can travel from a hotter region to a cooler region by three distinct mechanisms. Conduction dominates in solids, convection dominates in fluids (liquids and gases), and radiation requires no material medium at all.

The table below compares the three modes across their mechanism, medium requirement, speed, and where each applies.

| Property | Conduction | Convection | Radiation |
| --- | --- | --- | --- |
| **Mechanism** | Free electrons or vibrational motion of molecules (particles stay in place) | Actual motion of particles of the medium from one place to another | Electromagnetic waves (transfers heat without heating the intervening medium) |
| **Medium Requirement** | Required | Required | Not required |
| **Speed** | Slow process | Slow process | Fast process ($3 \times 10^8\text{ m/s}$) |
| **Applicability** | Solids (and mercury) | Fluids (liquids and gases) | All media, including vacuum |

### How Conduction Works at the Atomic Level

When one end of an iron rod is placed in a fire, the atoms and free electrons at the hot end vibrate with larger amplitudes. They collide with neighboring atoms, passing along vibrational energy step by step down the length of the rod. Every particle remains at its own mean position, yet thermal energy steadily advances from the hot end to the cold end.

## Steady State, Variable State, and Thermal Equilibrium

Before we write equations for heat flow, we need to distinguish between the transient warm-up phase and the stable operating phase of a conductor.

![Diagram showing heat conduction along a solid rod with an arrow indicating heat flow direction](assets/heat-conduction-rod.webp)
*Figure: Heat conduction along a rod from the hot end toward the cooler end.*

### The Three-Thermometer Insulated Rod Experiment

Imagine a metal rod $AB$ with end $A$ inserted into a heater chamber and end $B$ exposed to the surroundings. The sides of the rod are wrapped in a poor conductor of heat such as cotton or felt fabric so no heat escapes sideways. Three thermometers are inserted at sections $1$, $2$, and $3$ along the rod. Initially, the entire rod is at room temperature and all three thermometers read the same value.

When the heater is switched on, end $A$ warms up first and conducts heat toward end $B$:

- **Variable State:** At first, each section of the rod absorbs part of the incoming heat to raise its own temperature. The thermometer readings increase with time, maintaining $T_1 > T_2 > T_3$. Because temperatures are changing with time, this initial phase is called the **variable state**.
- **Steady State:** After some time, the temperature of end $B$ becomes constant and equal to that of the surroundings. Heat absorption at every section ceases, and each thermometer settles to a fixed reading ($T_1$, $T_2$, and $T_3$ remain constant with time, even though $T_1 > T_2 > T_3$ along the rod). This is the **steady state**.
- **Thermal Equilibrium:** Steady state is distinct from **thermal equilibrium**, in which the temperature at *every* position $x$ in the slab must be identical.

### Consequences of Steady State in a Uniform Slab

In steady state, no heat is absorbed or emitted by any cross-section of an insulated slab, and no heat leaks out through the adiabatic side walls. Therefore, the same amount of heat flows through every cross-section in a given time interval:

$$
Q_1 = Q = Q_2
$$

Because the rate of heat flow $Q/t$ is constant everywhere along a uniform slab of constant cross-sectional area $A$ and thermal conductivity $K$, the **temperature gradient** $\frac{dT}{dx}$ is constant throughout the slab.

## Fourier's Law of Heat Conduction

Experiments show that the rate at which heat crosses a plane inside a material depends on three things: the cross-sectional area $A$ perpendicular to the flow, the steepness of the temperature drop with distance, and an intrinsic property of the material itself.

![Heat conduction through a slab placed between two thermal reservoirs at different temperatures](assets/heat-conduction-slab.webp)
*Figure: Steady-state heat conduction across a slab between two temperature reservoirs.*

Consider a slab of face area $A$ and thickness $L$ whose faces are maintained at temperatures $T_H$ and $T_C$ ($T_H > T_C$). Across a thin slice of thickness $dx$ where the temperature changes from $T$ to $T + dT$, the rate of heat flow $\frac{dQ}{dt}$ (or $\frac{Q}{t}$ in steady state) is given by **Fourier's law of heat conduction**:

$$
\frac{dQ}{dt} = -K A \frac{dT}{dx}
$$

Here, $\frac{dT}{dx}$ is the **temperature gradient** (rate of change of temperature with position), and $K$ is the **thermal conductivity** of the material. Because temperature decreases in the direction of heat flow, $dT$ is negative; the minus sign ensures that $\frac{dQ}{dt}$ is positive in the direction from high temperature to low temperature.

For a uniform slab in steady state, the temperature gradient is constant across the entire thickness $L$:

$$
\frac{dT}{dx} = \frac{\Delta T}{L} = \frac{T_C - T_H}{L}
$$

Substituting this into Fourier's law gives the steady-state conduction equation:

$$
\frac{Q}{t} = K A \left(\frac{T_H - T_C}{L}\right)
$$

### Thermal Conductivity $K$ and Material Properties

Thermal conductivity $K$ measures how readily a material conducts heat:

- **SI Unit:** $\text{J s}^{-1}\text{ m}^{-1}\text{ K}^{-1}$ (equivalently $\text{W m}^{-1}\text{ K}^{-1}$)
- **Dimensions:** $[M^1 L^1 T^{-3} \theta^{-1}]$
- **Ideal (perfect) conductor:** $K = \infty$
- **Ideal (perfect) insulator / bad conductor:** $K = 0$
- **Cooking utensils:** For cooking food efficiently, utensils with **low specific heat** (so they heat up quickly without wasting energy) and **high thermal conductivity** (so heat spreads rapidly and evenly) are most suitable.

## Thermal Resistance and the Ohm's Law Analogy

When insulating a house in cold weather or keeping a meal hot in a tiffin-box, we want to *oppose* heat flow. Defining a **thermal resistance** $R$ turns steady-state heat conduction problems into simple electrical circuit problems.

Rearranging the steady-state slab equation gives:

$$
\frac{Q}{t} = \frac{T_H - T_C}{L / (K A)}
$$

If we define **thermal current** as $i_T = \frac{Q}{t}$ and **thermal resistance** as:

$$
R = \frac{L}{K A}
$$

then Fourier's law becomes mathematically identical to **Ohm's law**:

$$
i_T = \frac{T_H - T_C}{R}
$$

In this analogy:

| Thermal Quantity | Electrical Analogy |
| --- | --- |
| Temperature difference ($T_H - T_C$) | Potential difference ($\Delta V$) |
| Thermal current ($i_T = dQ/dt$) | Electric current ($I = dq/dt$) |
| Thermal resistance ($R = L/(KA)$) | Electrical resistance ($R = \rho L / A$) |
| Thermal conductivity ($K$) | Electrical conductivity ($\sigma = 1/\rho$) |

Because steady-state thermal current is conserved at every cross-section, **Kirchhoff's current law** also applies: at any junction where there is no heat source or sink, the sum of outgoing thermal currents is zero:

$$
\sum \left(\frac{dQ}{dt}\right)_{\text{outgoing}} = 0
$$

## Slabs in Series

When heat must pass sequentially through two or more slabs of different materials (say, a brick wall lined with insulation), the same thermal current passes through each slab one after another just like resistors in series.

![Composite walls in series with different materials and thermal conductivities](assets/slabs-in-series.webp)
*Figure: Heat conduction through composite slabs arranged in series.*

Consider two slabs of the same cross-sectional area $A$, with thicknesses $L_1, L_2$ and thermal conductivities $K_1, K_2$, placed end-to-end between temperatures $T_1$ and $T_2$ (with interface temperature $T_0$).

### Step-by-Step Derivation for Series Slabs

Since the slabs are in series, their thermal resistances add:

$$
R_{\text{eq}} = R_1 + R_2
$$

Substituting $R = L/(KA)$ for each slab and for an equivalent single slab of total length $L_1 + L_2$ and equivalent conductivity $K_{\text{eq}}$:

$$
\frac{L_1 + L_2}{K_{\text{eq}} A} = \frac{L_1}{K_1 A} + \frac{L_2}{K_2 A}
$$

Canceling the common area $A$ and solving for $K_{\text{eq}}$:

$$
K_{\text{eq}} = \frac{L_1 + L_2}{\frac{L_1}{K_1} + \frac{L_2}{K_2}} = \frac{\sum L_i}{\sum \frac{L_i}{K_i}}
$$

## Slabs in Parallel

When two slabs sit side-by-side between the same two temperature reservoirs $T_1$ and $T_2$ (such as a window pane next to a wooden frame), heat flows through both paths simultaneously under the same temperature difference just like resistors in parallel.

![Composite walls arranged in parallel between two temperatures](assets/slabs-in-parallel.webp)
*Figure: Heat conduction through composite slabs arranged in parallel.*

Consider two slabs of the same thickness $L$, with cross-sectional areas $A_1, A_2$ and thermal conductivities $K_1, K_2$.

### Step-by-Step Derivation for Parallel Slabs

For parallel thermal paths, the reciprocal of the equivalent thermal resistance equals the sum of the reciprocals:

$$
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}
$$

Since $\frac{1}{R} = \frac{K A}{L}$, substituting for an equivalent slab of total area $A_1 + A_2$ and length $L$ gives:

$$
\frac{K_{\text{eq}} (A_1 + A_2)}{L} = \frac{K_1 A_1}{L} + \frac{K_2 A_2}{L}
$$

Canceling $L$ and solving for $K_{\text{eq}}$:

$$
K_{\text{eq}} = \frac{K_1 A_1 + K_2 A_2}{A_1 + A_2} = \frac{\sum K_i A_i}{\sum A_i}
$$

## Radial Conduction in Cylinders and Spheres

When heat flows radially outward from the inside of a thick pipe or spherical shell to the outside, the cross-sectional area $A$ is no longer constant it grows larger as the radius increases. We therefore slice the shell into thin concentric layers of thickness $dx$ and integrate.

### Thick Cylindrical Shell

Consider a hollow cylinder of length $L$, inner radius $a$ at temperature $T_1$, outer radius $b$ at temperature $T_2$, and thermal conductivity $k$. A thin cylindrical shell at radius $x$ of thickness $dx$ has surface area $A(x) = 2\pi x L$. Its infinitesimal thermal resistance is:

$$
dR = \frac{dx}{k (2\pi x L)}
$$

Integrating from $x = a$ to $x = b$ gives the total radial thermal resistance:

$$
R_{\text{eq}} = \int_a^b \frac{dx}{2\pi k L x} = \frac{\ln(b/a)}{2\pi k L}
$$

Applying Ohm's law for heat flow yields the radial heat current:

$$
\frac{dQ}{dt} = \frac{T_1 - T_2}{R_{\text{eq}}} = \frac{2\pi k L (T_1 - T_2)}{\ln(b/a)}
$$

### Thick Spherical Shell

Consider a hollow spherical shell of inner radius $r_1$ at temperature $T_1$, outer radius $r_2$ at temperature $T_2$, and thermal conductivity $K$. At radius $x$, the spherical surface area is $A(x) = 4\pi x^2$. By Fourier's law, the steady-state power $P = \frac{dQ}{dt}$ is:

$$
P = -K (4\pi x^2) \frac{dT}{dx}
$$

Separating variables and integrating from $x = r_1$ ($T = T_1$) to $x = r_2$ ($T = T_2$):

$$
\int_{r_1}^{r_2} \frac{dx}{x^2} = -\frac{4\pi K}{P} \int_{T_1}^{T_2} dT
$$

$$
\left[\frac{1}{r_1} - \frac{1}{r_2}\right] = \frac{4\pi K}{P}(T_1 - T_2)
$$

Solving for the rate of heat flow $P$:

$$
P = \frac{4\pi K r_1 r_2 (T_1 - T_2)}{r_2 - r_1}
$$

## Junction Temperature Problems

When multiple rods meet at a common junction (with no heat source or sink at the junction), Kirchhoff's current law tells us that the net outgoing thermal current from the junction must be zero. If the junction is at temperature $T$ and the outer ends of rods $1, 2, 3, \dots$ are at $T_1, T_2, T_3, \dots$ with thermal resistances $R_1, R_2, R_3, \dots$, then:

$$
\frac{T - T_1}{R_1} + \frac{T - T_2}{R_2} + \frac{T - T_3}{R_3} + \cdots = 0
$$

Solving this linear equation directly gives the steady-state junction temperature $T$.

## Worked Examples

### Example 1: Heat Flow Through an Aluminium Cube

One face of an aluminium cube of edge $2\text{ m}$ is maintained at $100^\circ\text{C}$ and the opposite face is maintained at $0^\circ\text{C}$. All other surfaces are covered by adiabatic walls. Find the amount of heat flowing through the cube in $5\text{ s}$. (Thermal conductivity of aluminium is $209\text{ W/m-}^\circ\text{C}$.)

**Idea / Strategy:** Use the steady-state slab conduction formula $Q = \frac{K A (T_H - T_C) t}{L}$, noting that for a cube of edge $2\text{ m}$, the cross-sectional area is $A = 2^2 = 4\text{ m}^2$ and the path length is $L = 2\text{ m}$.

**Solution:**
Given: $L = 2\text{ m}$, $A = (2\text{ m})^2 = 4\text{ m}^2$, $T_H = 100^\circ\text{C}$, $T_C = 0^\circ\text{C}$, $K = 209\text{ W/m-}^\circ\text{C}$, and $t = 5\text{ s}$.

$$
\frac{Q}{t} = \frac{K A (T_H - T_C)}{L}
$$

$$
Q = \frac{(209\text{ W/m-}^\circ\text{C})(4\text{ m}^2)(100^\circ\text{C} - 0^\circ\text{C})(5\text{ s})}{2\text{ m}} = 209000\text{ J} = 209\text{ kJ}
$$

### Example 2: Heat Conduction Through a Brick Wall

Calculate the quantity of heat conducted through $2\text{ m}^2$ of a brick wall $12\text{ cm}$ thick in $1\text{ hour}$ if the temperature on one side is $8^\circ\text{C}$ and on the other side is $28^\circ\text{C}$. (Thermal conductivity of brick $= 0.13\text{ W m}^{-1}\text{ K}^{-1}$.)

**Idea / Strategy:** Convert all quantities to SI units ($L$ in meters, $t$ in seconds), compute the temperature gradient $\Delta T / L$, and apply $Q = K A t \times (\text{temperature gradient})$.

**Solution:**
Given: $A = 2\text{ m}^2$, $L = 12\text{ cm} = 12 \times 10^{-2}\text{ m}$, $t = 1\text{ hour} = 3600\text{ s}$, $\Delta T = 28^\circ\text{C} - 8^\circ\text{C} = 20\text{ K}$, $K = 0.13\text{ W m}^{-1}\text{ K}^{-1}$.

$$
\text{Temperature gradient} = \frac{28 - 8}{12 \times 10^{-2}}\text{ K m}^{-1}
$$

$$
Q = K A t \times \text{temperature gradient} = 0.13 \times 2 \times 3600 \times \frac{20}{12 \times 10^{-2}} = 156000\text{ J}
$$

### Example 3: Heat Loss from a Cylindrical Copper Tube

Steam at $373\text{ K}$ is passed through a tube of radius $10\text{ cm}$ and length $2\text{ m}$. The thickness of the tube wall is $5\text{ mm}$ and the thermal conductivity of the material is $390\text{ W m}^{-1}\text{ K}^{-1}$. Calculate the heat lost per second if the outside temperature is $0^\circ\text{C}$.

**Idea / Strategy:** Because the wall thickness ($5\text{ mm}$) is much smaller than the tube radius ($100\text{ mm}$), heat conducts across a thin cylindrical wall of surface area $A = 2\pi r L$ and thickness $L_{\text{wall}} = 5\text{ mm}$.

**Solution:**
Given: $r = 10\text{ cm} = 0.1\text{ m}$, length $= 2\text{ m}$, wall thickness $L = 5\text{ mm} = 0.005\text{ m}$, $T_1 = 373\text{ K}$, $T_2 = 0^\circ\text{C} = 273\text{ K}$, $K = 390\text{ W m}^{-1}\text{ K}^{-1}$, $t = 1\text{ s}$.

$$
A = 2\pi r (\text{length}) = 2\pi (0.1)(2) = 0.4\pi\text{ m}^2
$$

$$
Q = \frac{K A (T_1 - T_2) t}{L} = \frac{390 \times 0.4\pi \times (373 - 273) \times 1}{0.005} \approx 98 \times 10^5\text{ J}
$$

Thus, the heat lost per second is approximately $98 \times 10^5\text{ J/s}$.

### Example 4: Hollow Spherical Ball (Rate of Flow and Intermediate Temperature)

A hollow spherical ball of inner radius $a$ and outer radius $2a$ is made of a uniform material of constant thermal conductivity $K$. The temperature inside the ball is maintained at $2T_0$ and outside the ball it is $T_0$. In steady state, find: (1) the rate at which heat flows out of the ball, and (2) the temperature at $r = 3a/2$.

**Idea / Strategy:** In steady state, the outward thermal current $C_1 = \frac{dQ}{dt} = -K(4\pi r^2)\frac{dT}{dr}$ is constant with respect to $r$. Integrate to find $T(r)$ using the boundary conditions at $r = a$ and $r = 2a$.

**Solution:**
From Fourier's law in spherical symmetry:

$$
C_1 = \frac{dQ}{dt} = -K (4\pi r^2)\frac{dT}{dr} \implies \frac{dT}{dr} = -\frac{C_1}{4\pi K r^2}
$$

Integrating with respect to $r$:

$$
T(r) = \frac{C_1}{4\pi K r} + C_2
$$

Applying the boundary conditions $T(a) = 2T_0$ and $T(2a) = T_0$:

$$
2T_0 = \frac{C_1}{4\pi K a} + C_2, \qquad T_0 = \frac{C_1}{4\pi K (2a)} + C_2
$$

Subtracting the second equation from the first gives:

$$
T_0 = \frac{C_1}{8\pi K a} \implies C_1 = \frac{dQ}{dt} = 8\pi a K T_0
$$

Substituting $C_1$ back gives $C_2 = 0$, so $T(r) = \frac{2a T_0}{r}$. At $r = \frac{3a}{2}$:

$$
T\left(\frac{3a}{2}\right) = \frac{2a T_0}{3a/2} = \frac{4T_0}{3}
$$

### Example 5: Compound Plate in Series

Two parallel plates $A$ and $B$ are joined together to form a compound plate. Their thicknesses are $x_A = 4.0\text{ cm}$ and $x_B = 2.5\text{ cm}$, and each has cross-sectional area $100\text{ cm}^2$. Their thermal conductivities are $K_A = 200\text{ W/m-}^\circ\text{C}$ and $K_B = 400\text{ W/m-}^\circ\text{C}$. The outer surface of plate $A$ is at $100^\circ\text{C}$ and the outer surface of plate $B$ is at $0^\circ\text{C}$. Find: (1) the rate of heat flow through any cross-section, (2) the interface temperature, and (3) the equivalent thermal conductivity.

**Idea / Strategy:** Treat the two plates as thermal resistances in series ($R = R_1 + R_2$). Use the total resistance for the heat current, then apply Ohm's law to plate $B$ alone for the interface temperature.

**Solution:**
Convert to SI units: $A = 100\text{ cm}^2 = 0.01\text{ m}^2$, $x_A = 0.04\text{ m}$, $x_B = 0.025\text{ m}$.

The equivalent thermal resistance is:

$$
R = R_1 + R_2 = \frac{1}{A}\left(\frac{x_A}{K_A} + \frac{x_B}{K_B}\right)
$$

**(1) Rate of heat flow:**

$$
\frac{\Delta Q}{\Delta t} = \frac{A(\theta_1 - \theta_2)}{\frac{x_A}{K_A} + \frac{x_B}{K_B}} = \frac{(0.01\text{ m}^2)(100^\circ\text{C})}{\frac{0.04\text{ m}}{200\text{ W/m-}^\circ\text{C}} + \frac{0.025\text{ m}}{400\text{ W/m-}^\circ\text{C}}} \approx 3810\text{ W}
$$

**(2) Interface temperature $\theta$:**
Using the steady-state heat current through plate $B$:

$$
\frac{\Delta Q}{\Delta t} = \frac{A(\theta - 0^\circ\text{C})}{x_B / K_B} \implies 3810\text{ W} = \frac{(0.01\text{ m}^2)(\theta - 0^\circ\text{C})}{0.025\text{ m} / (400\text{ W/m-}^\circ\text{C})} \implies \theta \approx 25^\circ\text{C}
$$

**(3) Equivalent thermal conductivity $K$:**

$$
\frac{x_A + x_B}{K} = \frac{x_A}{K_A} + \frac{x_B}{K_B} \implies K = \frac{x_A + x_B}{\frac{x_A}{K_A} + \frac{x_B}{K_B}} = 248\text{ W/m-}^\circ\text{C}
$$

### Example 6: Ratio of Ice Melting Rates in Series vs. Parallel Slabs

Two identical-dimension slabs of length $\ell$ and area $A$, with thermal conductivities $2K$ and $K$, are placed between reservoirs at $100^\circ\text{C}$ and $0^\circ\text{C}$ first in series (setup 1), and then in parallel (setup 2). Find the ratio of the rate of ice melting in setup (1) to setup (2).

**Idea / Strategy:** The rate of ice melting is directly proportional to the rate of heat flow $dQ/dt = \Delta T / R_{\text{eq}}$. Since $\Delta T = 100^\circ\text{C}$ is the same in both setups, the ratio of rates equals the inverse ratio of equivalent thermal resistances.

**Solution:**
For setup (1) (series):

$$
(R_{\text{eq}})_1 = R_1 + R_2 = \frac{\ell}{2KA} + \frac{\ell}{KA} = \frac{3\ell}{2KA}
$$

For setup (2) (parallel):

$$
\frac{1}{(R_{\text{eq}})_2} = \frac{1}{R_1} + \frac{1}{R_2} = \frac{2KA}{\ell} + \frac{KA}{\ell} = \frac{3KA}{\ell} \implies (R_{\text{eq}})_2 = \frac{\ell}{3KA}
$$

Therefore, the ratio of the rates of ice melting is:

$$
\frac{(dQ/dt)_1}{(dQ/dt)_2} = \frac{(R_{\text{eq}})_2}{(R_{\text{eq}})_1} = \frac{\ell / (3KA)}{3\ell / (2KA)} = \frac{2}{9}
$$

### Example 7: Effective Conductivity of a Compound Setup

Two slabs of equal cross-sectional area $A$ are connected in series between temperatures $T_1$ and $T_2$. The first slab has length $2\ell$ and conductivity $K$; the second slab has length $\ell$ and conductivity $3K$. Find $K_{\text{eff}}$ of the setup.

**Idea / Strategy:** Equate the total series thermal resistance $R_1 + R_2$ to the resistance of a single equivalent slab of total length $2\ell + \ell = 3\ell$.

**Solution:**

$$
R_{\text{eq}} = R_1 + R_2 \implies \frac{3\ell}{K_{\text{eff}} A} = \frac{2\ell}{KA} + \frac{\ell}{3KA}
$$

$$
\frac{3\ell}{K_{\text{eff}} A} = \frac{7\ell}{3KA} \implies K_{\text{eff}} = \frac{9K}{7}
$$

### Example 8: Common Junction of Aluminium, Copper, and Steel Rods

Three identical rods of length $1\text{ m}$ each, having cross-sectional area $1\text{ cm}^2$ each and made of aluminium, copper, and steel respectively, are maintained at $12^\circ\text{C}$, $4^\circ\text{C}$, and $50^\circ\text{C}$ at their separate ends. Find the temperature of their common junction. ($K_{\text{Cu}} = 400\text{ W/m-K}$, $K_{\text{Al}} = 200\text{ W/m-K}$, $K_{\text{steel}} = 50\text{ W/m-K}$.)

**Idea / Strategy:** Apply Kirchhoff's current law at the common junction at temperature $T$: the sum of outgoing thermal currents through all three rods must equal zero.

**Solution:**
Compute the thermal resistances using $R = L/(KA)$:

$$
R_{\text{Al}} = \frac{1}{200 \times 10^{-4}} = \frac{10^4}{200}, \qquad R_{\text{steel}} = \frac{10^4}{50}, \qquad R_{\text{Cu}} = \frac{10^4}{400}
$$

By Kirchhoff's current law at the junction ($i_{\text{Al}} + i_{\text{steel}} + i_{\text{Cu}} = 0$):

$$
\frac{T - 12}{R_{\text{Al}}} + \frac{T - 50}{R_{\text{steel}}} + \frac{T - 4}{R_{\text{Cu}}} = 0
$$

Substituting the resistances and multiplying through by $10^4$:

$$
200(T - 12) + 50(T - 50) + 400(T - 4) = 0
$$

Dividing by $50$:

$$
4(T - 12) + (T - 50) + 8(T - 4) = 0
$$

$$
13T = 48 + 50 + 32 = 130 \implies T = 10^\circ\text{C}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| --- | --- | --- |
| **Fourier's Law** | $\frac{dQ}{dt} = -K A \frac{dT}{dx}$ | Rate of heat conduction ($\text{J/s}$ or $\text{W}$) |
| **Steady-State Slab Flow** | $\frac{Q}{t} = K A \left(\frac{T_H - T_C}{L}\right)$ | Uniform slab with adiabatic sides ($\text{W}$) |
| **Thermal Resistance** | $R = \frac{L}{K A}$ | Opposition to heat flow ($\text{K/W}$) |
| **Thermal Ohm's Law** | $i_T = \frac{T_H - T_C}{R}$ | Thermal current analogy ($\text{W}$) |
| **Series Equivalent $K$** | $K_{\text{eq}} = \frac{\sum L_i}{\sum (L_i / K_i)}$ | Same $i_T$ through each slab ($\text{W/m-K}$) |
| **Parallel Equivalent $K$** | $K_{\text{eq}} = \frac{\sum K_i A_i}{\sum A_i}$ | Same $\Delta T$ across each slab ($\text{W/m-K}$) |
| **Cylindrical Shell Resistance** | $R_{\text{eq}} = \frac{\ln(b/a)}{2\pi k L}$ | Radial conduction from $r = a$ to $r = b$ ($\text{K/W}$) |
| **Spherical Shell Heat Flow** | $P = \frac{4\pi K r_1 r_2 (T_1 - T_2)}{r_2 - r_1}$ | Radial conduction from $r_1$ to $r_2$ ($\text{W}$) |

## Common Mistakes and JEE Traps

1. **Confusing Steady State with Thermal Equilibrium**
   - **Wrong:** Thinking every point in a steady-state rod has the same temperature.
   - **Right:** In steady state, temperature at each point is constant *with time*, but still varies *with position* ($T_1 > T_2 > T_3$). Thermal equilibrium means the temperature is uniform everywhere.

2. **Averaging $K$ Arithmetic-Mean Style for Series Slabs**
   - **Wrong:** Using $K_{\text{eq}} = \frac{K_1 + K_2}{2}$ for two equal-length slabs in series.
   - **Right:** Resistances add in series, so $K_{\text{eq}} = \frac{L_1 + L_2}{L_1/K_1 + L_2/K_2}$ (for equal lengths, the harmonic mean $\frac{2K_1 K_2}{K_1 + K_2}$). Arithmetic averaging only applies to equal-area slabs in *parallel*.

3. **Using Wrong Area or Length in Cube/Brick Problems**
   - **Wrong:** Confusing the face area $A$ perpendicular to heat flow with the total surface area of the block.
   - **Right:** $A$ is strictly the cross-sectional area *perpendicular* to the direction of heat flow, and $L$ is the distance *along* the direction of heat flow.

4. **Using Flat-Slab Formula for Thick Cylinders or Spheres**
   - **Wrong:** Setting $A = 2\pi r_1 L$ and $L = r_2 - r_1$ in $R = L/(KA)$ for a thick cylindrical shell.
   - **Right:** Because area changes with radius, you must integrate: $R_{\text{eq}} = \frac{\ln(b/a)}{2\pi k L}$ for a thick cylinder and $P = \frac{4\pi K r_1 r_2 (T_1 - T_2)}{r_2 - r_1}$ for a thick sphere.

## Quick Check (Try It Yourself)

1. A uniform rod of length $10\text{ m}$, cross-sectional area $2\text{ cm}^2$, and thermal conductivity $0.2\text{ W/m-K}$ is in steady state with its ends at $100^\circ\text{C}$ and $0^\circ\text{C}$. At what distance $x$ from the hot end is the temperature $60^\circ\text{C}$, and what is the rate of heat flow?

<details>
<summary>Show Answer & Explanation</summary>

In steady state, the temperature gradient is constant along a uniform rod:

$$
\frac{100 - 60}{x} = \frac{100 - 0}{10} \implies 400 = 100x \implies x = 4\text{ m}
$$

The rate of heat flow is:

$$
\frac{dQ}{dt} = K A \frac{\Delta T}{\Delta x} = \frac{0.2 \times 2 \times 10^{-4} \times (100 - 0)}{10} = 4 \times 10^{-4}\text{ W}
$$

</details>

2. What are the ideal values of thermal conductivity $K$ for a perfect conductor and a perfect insulator, and what combination of specific heat and thermal conductivity is best for cooking utensils?

<details>
<summary>Show Answer & Explanation</summary>

For an ideal (perfect) conductor, $K = \infty$. For an ideal (perfect) insulator, $K = 0$. For cooking food, utensils with **low specific heat** and **high thermal conductivity** are most suitable.

</details>

3. One end of a brass rod $2\text{ m}$ long and $1\text{ cm}$ in radius is maintained at $250^\circ\text{C}$. In steady state, the rate of heat flow across any cross-section is $0.5\text{ cal s}^{-1}$. Find the temperature of the other end. ($K = 0.26\text{ cal s}^{-1}\text{ cm}^{-1}\ ^\circ\text{C}^{-1}$.)

<details>
<summary>Show Answer & Explanation</summary>

Here $A = \pi r^2 = 3.142 \times 1^2 = 3.142\text{ cm}^2$ and $L = 2\text{ m} = 200\text{ cm}$. Using $\frac{Q}{t} = \frac{K A (T_1 - T_2)}{L}$:

$$
T_1 - T_2 = \frac{(Q/t) L}{K A} = \frac{0.5 \times 200}{0.26 \times 3.142} = 122.4^\circ\text{C}
$$

Therefore:

$$
T_2 = 250^\circ\text{C} - 122.4^\circ\text{C} = 127.6^\circ\text{C}
$$

</details>

