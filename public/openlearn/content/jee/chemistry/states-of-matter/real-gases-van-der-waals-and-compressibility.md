## Introduction

When you pump air into a bicycle tire on a hot afternoon or store cooking gas in a steel cylinder, you are dealing with gases squeezed into tight spaces where molecules constantly tug on one another and take up real physical space. The ideal gas equation, $PV = nRT$, treats gas molecules as dimensionless points that never attract or repel each other. That picture works remarkably well at room temperature and low pressure, where molecules are far apart and moving fast. Under high pressure or low temperature, however, real gases depart sharply from ideal behavior in fact, if ideal gas assumptions held everywhere, no gas could ever be liquefied into a liquid!

Think of a crowded subway car versus an empty park. In an empty park (low pressure), people can walk in straight lines without bumping into anyone or noticing each other's size. In a packed subway car (high pressure), every person's physical body takes up space that others cannot enter, and people standing close together interact. Real gas molecules behave in the exact same way: their finite size and intermolecular attractions reshape the relationship between pressure, volume, and temperature.

Before diving into this lesson, you should be comfortable with:
- The ideal gas equation ($PV = nRT$) and molar volume ($V_m = V/n$)
- The basic postulates of the Kinetic Theory of Gases (specifically point-mass molecules and zero intermolecular forces)
- Simple algebraic manipulation and basic binomial expansion

---

## Ideal Gas vs. Real Gas: How Do They Differ?

To understand why we need a new equation of state, let us first compare the behavior of a hypothetical ideal gas with that of real gases across key physical properties and graphs.

| Property / Criterion | Ideal Gas | Real Gas |
| :--- | :--- | :--- |
| **Equation of State** | Strictly obeys $PV = nRT$ under all conditions. | Does not obey $PV = nRT$ ($PV \neq nRT$). If $PV > nRT$, the gas is less compressible than an ideal gas; if $PV < nRT$, it is more compressible. |
| **Liquefaction** | No liquefaction is possible because no attractive forces exist between particles. | Liquefaction is possible below a certain temperature. Real gases follow critical phenomena and cannot liquefy above their critical temperature ($T_C$). |
| **$P$-$V$ Isotherms** | Smooth rectangular hyperbolas at all temperatures ($T_3 > T_2 > T_1$). | Follow critical phenomena ($T_3 > T_C > T_2 > T_1$): isotherms below $T_C$ show horizontal liquefaction plateaus, while those above $T_C$ approach hyperbolas. |
| **$Z$ vs. $P$ Plots** | Horizontal straight line at $Z = 1$ for all pressures and temperatures. | Curves deviate from $Z = 1$: $\text{H}_2$ and $\text{He}$ rise above $1$ immediately, whereas gases like $\text{CH}_4$ and $\text{NH}_3$ dip below $1$ at low pressure before rising at high pressure. |
| **Intermolecular Forces** | No interaction force is present between gas particles. | Interaction forces (attractive and repulsive) exist between gas particles and vary depending upon conditions. |
| **Molecular Volume** | Volume of gas particles is negligible compared to the volume of the container. | Volume of gas particles has a significant value, though it can normally be neglected at low pressure when container volume is very large. |

Real gases deviate from the ideal gas law mainly because two assumptions of the Kinetic Theory of Gases break down:
1. **Negligible molecular volume:** Real gas molecules occupy a finite, non-zero volume.
2. **Zero intermolecular forces:** Real gas molecules experience attractive (van der Waals) forces at moderate distances and strong repulsive forces when brought very close together.

---

## van der Waals Corrections and Equation of State

In 1873, Johannes Diderik van der Waals modified the ideal gas equation $P_i V_i = nRT$ by introducing two physical corrections one for the finite volume of molecules and one for intermolecular attractions.

### Volume Correction: Excluded Volume ($b$)

In the ideal gas equation $P_i V_i = nRT$, $V_i$ is the free volume in which molecules can move without obstruction. In a real gas, the molecules themselves occupy a fraction of the container's volume $V$, reducing the free space available for motion.

![Diagram illustrating the excluded volume (covolume) around a spherical gas molecule](assets/excluded-volume-covolume.webp)
*Figure: Illustration of excluded volume: the centers of neighboring spherical molecules cannot enter the sphere of radius $d$ around a given molecule.*

If two spherical molecules of diameter $d$ (radius $r = d/2$) collide, their centers cannot approach closer than distance $d$. Thus, around each molecule, there is an excluded sphere of radius $d$ whose center-to-center volume is $\frac{4}{3}\pi d^3 = \frac{4}{3}\pi (2r)^3 = 8 \times \frac{4}{3}\pi r^3$. Because this excluded sphere is shared by a pair of colliding molecules, the excluded volume per molecule is half of that, or $4 \times \frac{4}{3}\pi r^3$.

For $n$ moles of gas, the free (ideal) volume $V_i$ is:

$$
V_i = V - nb
$$

where $b$ is the **excluded volume** (or **co-volume**) per mole, a constant characteristic of each gas:

$$
b = 4 \times \left(\frac{4}{3}\pi r^3\right) N_A = \frac{16}{3}\pi r^3 N_A
$$

Notice that $b$ is four times the actual volume of one mole of gas molecules. Its common units are $\text{L mol}^{-1}$, $\text{cm}^3\text{ mol}^{-1}$, or $\text{m}^3\text{ mol}^{-1}$.

### Pressure Correction: Intermolecular Attraction ($a$)

Now consider how intermolecular attractions affect the pressure exerted on the container walls. Imagine two molecules inside a vessel:
- **Molecule $A$ (in the bulk):** Surrounded symmetrically on all sides by neighboring molecules, it experiences equal attractions in every direction. The net attractive force on molecule $A$ is zero.
- **Molecule $B$ (near the wall, about to strike it):** There are gas molecules only on the interior side of $B$, toward the center of the vessel. Consequently, $B$ experiences a net inward pull toward the bulk of the gas. This inward pull slows $B$ down just before impact, reducing its momentum and the force it delivers to the wall.

Therefore, the actual measured pressure $P_{\text{actual}}$ (or simply $P$) of a real gas is smaller than the ideal pressure $P_{\text{ideal}}$ it would exert without attractions.

How large is this pressure reduction?
1. The inward pull on any single wall-approaching molecule is proportional to the concentration (number density) of neighboring molecules pulling it back, which scales as $\frac{n}{V}$.
2. The number of molecules striking unit area of the wall per unit time is also proportional to the concentration $\frac{n}{V}$.

Multiplying these two effects together, the pressure reduction is proportional to $\left(\frac{n}{V}\right) \times \left(\frac{n}{V}\right) = \frac{n^2}{V^2}$. Introducing the proportionality constant $a$ (characteristic of the gas):

$$
P_{\text{actual}} = P_{\text{ideal}} - \frac{an^2}{V^2}
$$

Rearranging for the ideal pressure gives:

$$
P_{\text{ideal}} = P_{\text{actual}} + \frac{an^2}{V^2}
$$

### The van der Waals Equation

Substituting $P_i = P + \frac{an^2}{V^2}$ and $V_i = V - nb$ into $P_i V_i = nRT$ gives the **van der Waals equation for $n$ moles of a real gas**:

$$
\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT
$$

For $1\text{ mole}$ of gas, replacing $V/n$ with the molar volume $V_m$ gives the **molar form**:

$$
\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT
$$

### Physical Meaning and Units of Constants $a$ and $b$

- **Constant $a$ (measure of intermolecular attraction):** A larger value of $a$ means stronger attractive forces between molecules. Gases with larger $a$ values are **easier to liquefy**. Conversely, $\text{H}_2$ ($a = 0.024\text{ atm L}^2\text{ mol}^{-2}$) and $\text{He}$ ($a = 0.034\text{ atm L}^2\text{ mol}^{-2}$) have tiny $a$ values and are very difficult to liquefy.
- **Units of $a$:** $\text{atm L}^2\text{ mol}^{-2}$, $\text{dyne cm}^4\text{ mol}^{-2}$, or $\text{N m}^4\text{ mol}^{-2}$.
- **Constant $b$ (measure of molecular size):** A larger $b$ corresponds to larger molecules. Units of $b$ are $\text{L mol}^{-1}$, $\text{cm}^3\text{ mol}^{-1}$, or $\text{m}^3\text{ mol}^{-1}$.

Here are the van der Waals constants for a few common gases from experimental data:

| Gas | $a$ ($\text{atm L}^2\text{ mol}^{-2}$) | $b$ ($\text{L mol}^{-1}$) |
| :--- | :---: | :---: |
| Hydrogen ($\text{H}_2$) | $0.024$ | $0.0266$ |
| Helium ($\text{He}$) | $0.034$ | $0.0237$ |
| Nitrogen ($\text{N}_2$) | $1.39$ | $0.0319$ |
| Methane ($\text{CH}_4$) | $2.25$ | $0.0428$ |
| Carbon dioxide ($\text{CO}_2$) | $3.59$ | $0.0427$ |
| Ammonia ($\text{NH}_3$) | $4.17$ | $0.0371$ |
| Water ($\text{H}_2\text{O}$) | $5.44$ | $0.0305$ |

---

## Compressibility Factor and $Z$ vs $P$ Plots

To measure exactly how far a real gas deviates from ideal behavior at any temperature and pressure, we define the dimensionless **compressibility factor ($Z$)**:

![Generalized diagram showing how compressibility factor Z varies with pressure](assets/compressibility-factor-generalized.webp)
*Figure: Generalized compressibility factor ($Z = PV_m/RT$) diagram showing regions where real gases deviate from ideal behavior ($Z = 1$).*

$$
Z = \frac{(PV)_{\text{real}}}{(PV)_{\text{ideal}}} = \frac{V_m}{V_{m(\text{ideal})}} = \frac{PV_m}{RT}
$$

where $V_m$ is the molar volume of the real gas.

### Interpreting the Value of $Z$

- **$Z = 1$:** The gas behaves ideally ($PV_m = RT$). For an ideal gas, $Z = 1$ at all temperatures and pressures.
- **$Z < 1$:** Here $PV_m < RT$ and $V_m < V_{m(\text{ideal})}$. **Attractive forces are dominant**, pulling molecules closer together and making the gas **more compressible** than an ideal gas.
- **$Z > 1$:** Here $PV_m > RT$ and $V_m > V_{m(\text{ideal})}$. **Repulsive forces (finite molecular volume) are dominant**, resisting compression and making the gas **less compressible** than an ideal gas.

### Key Observations from $Z$ vs. $P$ Plots

1. **Effect of pressure:**
   - At **very low pressure**, $PV_m \approx RT$, so $Z \approx 1$.
   - At **low to moderate pressure**, $Z < 1$ for most gases (attractive forces dominate). Easily liquefied gases with large $a$ (such as $\text{CO}_2$) dip sharply below the $Z = 1$ line.
   - At **high pressure**, $Z > 1$ for all real gases (repulsive forces / molecular volume dominate).
2. **Exceptional behavior of $\text{H}_2$ and $\text{He}$:** At $0^\circ\text{C}$, $\text{H}_2$ and $\text{He}$ never dip below $Z = 1$; instead, $Z > 1$ at all positive pressures and increases steadily with $P$.
3. **Effect of temperature:** Increasing the temperature decreases the deviation from ideal behavior, causing $Z$ to approach $1$ over a wider range of pressures.

---

## Verifying $Z$ vs. $P$ Curves Using the van der Waals Equation

When plotted against pressure $P$, real gases display two characteristic curve shapes:
- **Type I curve** (e.g., $\text{H}_2$, $\text{He}$ at $0^\circ\text{C}$): Starts at $Z = 1$ when $P = 0$ and rises linearly with positive slope ($Z > 1$ everywhere).
- **Type II curve** (e.g., $\text{N}_2$, $\text{CH}_4$, $\text{CO}_2$): Starts at $Z = 1$ when $P = 0$, dips below $1$ at low pressure, passes through a minimum, and then rises above $1$ at high pressure.

We can derive both curves directly from the molar van der Waals equation:

$$
\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT
$$

### Case 1: At Low Pressure and Constant Temperature

At low pressure, the molar volume $V_m$ is large, so $b$ is negligible compared to $V_m$ ($V_m - b \approx V_m$). However, $\frac{a}{V_m^2}$ cannot be neglected compared to the small pressure $P$. The equation simplifies to:

$$
\left(P + \frac{a}{V_m^2}\right) V_m = RT
$$

$$
PV_m + \frac{a}{V_m} = RT
$$

Dividing both sides by $RT$:

$$
\frac{PV_m}{RT} + \frac{a}{V_m RT} = 1
$$

$$
Z = 1 - \frac{a}{V_m RT}
$$

Since $Z < 1$ here, the gas is more compressible than an ideal gas. Substituting the ideal approximation $V_m \approx \frac{RT}{P}$ into the small correction term gives $Z$ directly in terms of $P$:

$$
Z = 1 - \frac{aP}{R^2 T^2}
$$

This linear decrease with $P$ explains the initial downward dip of **Type II** curves at low pressure.

### Case 2: At High Pressure and Constant Temperature

At high pressure, $V_m$ is small, so $b$ cannot be neglected compared to $V_m$. Meanwhile, $\frac{a}{V_m^2}$ is negligible compared to the very large external pressure $P$. The equation simplifies to:

$$
P(V_m - b) = RT
$$

$$
PV_m - Pb = RT
$$

Dividing both sides by $RT$:

$$
\frac{PV_m}{RT} = 1 + \frac{Pb}{RT}
$$

$$
Z = 1 + \frac{Pb}{RT}
$$

Since $Z > 1$, the gas is harder to compress than an ideal gas at high pressure, explaining why all curves eventually rise above $Z = 1$ with slope $\frac{b}{RT}$.

### Case 3: At Low Pressure and Very High Temperature

When pressure is low and temperature is very high, $V_m$ is huge. Both $b$ (compared to $V_m$) and $\frac{a}{V_m^2}$ (compared to $P$) can be neglected, recovering the ideal gas law:

$$
PV_m = RT \implies Z = 1
$$

### Case 4: Exceptional Behavior of $\text{H}_2$ and $\text{He}$ (Type I Curve)

For $\text{H}_2$ and $\text{He}$, the molecules are very small and their van der Waals attractive forces are extremely weak, so $a \approx 0$ even at moderate temperatures like $0^\circ\text{C}$. Setting $a \approx 0$ in the van der Waals equation immediately yields $P(V_m - b) = RT$, or:

$$
Z = 1 + \frac{Pb}{RT}
$$

This predicts a straight line starting at $Z = 1$ with positive slope $\frac{b}{RT}$, matching the **Type I** curve.

---

## The Virial Equation of State

Another powerful way to express the behavior of real gases is the **virial equation of state**, which expands $PV_m$ as a power series in $\frac{1}{V_m}$:

$$
PV_m = RT\left(1 + \frac{B}{V_m} + \frac{C}{V_m^2} + \dots\right)
$$

Here, $B, C, \dots$ are temperature-dependent constants called the **second, third, ... virial coefficients**. Let us derive an expression for the second virial coefficient $B$ in terms of the van der Waals constants $a$ and $b$.

### Deriving $B$ from the van der Waals Equation

Start with the molar van der Waals equation and solve for $P$:

$$
P = \frac{RT}{V_m - b} - \frac{a}{V_m^2}
$$

Multiply both sides by $V_m$:

$$
PV_m = \frac{RT V_m}{V_m - b} - \frac{a}{V_m}
$$

Factor $V_m$ out of the denominator in the first term and $RT$ out of the entire right-hand side:

$$
PV_m = RT\left[\left(1 - \frac{b}{V_m}\right)^{-1} - \frac{a}{V_m RT}\right]
$$

Using the binomial expansion $(1 - x)^{-1} = 1 + x + x^2 + \dots$ for small $x = \frac{b}{V_m}$:

$$
\left(1 - \frac{b}{V_m}\right)^{-1} = 1 + \frac{b}{V_m} + \left(\frac{b}{V_m}\right)^2 + \dots
$$

Substituting this back in:

$$
PV_m = RT\left[1 + \frac{b}{V_m} + \dots - \frac{a}{V_m RT}\right]
$$

Grouping the $\frac{1}{V_m}$ terms gives:

$$
PV_m = RT\left[1 + \left(b - \frac{a}{RT}\right)\frac{1}{V_m} + \dots\right]
$$

Comparing this directly with $PV_m = RT\left(1 + \frac{B}{V_m} + \dots\right)$, we obtain the **second virial coefficient**:

$$
B = b - \frac{a}{RT}
$$

Notice how clean the physics is: $b$ represents repulsive (volume) effects, and $-\frac{a}{RT}$ represents attractive effects.

---

## Boyle Temperature ($T_B$)

The **Boyle temperature ($T_B$)** is the characteristic temperature at which a real gas behaves ideally over a wide range of pressures (specifically in the low-to-moderate pressure region).

Why does this happen? As temperature rises, thermal energy increases and counteracts intermolecular attractions. At $T = T_B$, the attractive forces and repulsive (excluded volume) effects cancel each other out at low pressure, making the gas molecules behave as if they were independent.

### Calculating $T_B$ Using the Second Virial Coefficient

At low pressure, higher-order terms like $\frac{C}{V_m^2}$ are negligible in the virial equation:

$$
PV_m = RT\left(1 + \frac{B}{V_m}\right)
$$

For the gas to behave ideally ($PV_m = RT$, i.e., $Z = 1$) over a range of pressures at $T = T_B$, the second virial coefficient must vanish:

$$
B = 0 \implies b - \frac{a}{RT_B} = 0
$$

Solving for $T_B$ gives:

$$
T_B = \frac{a}{Rb}
$$

### Calculating $T_B$ Using the Calculus Method

Equivalently, at the Boyle temperature, the $Z$ vs. $P$ curve is flat (horizontal) as $P \to 0$:

$$
\left(\frac{\partial Z}{\partial P}\right)_T = 0 \quad \text{at low pressure}
$$

Using the low-pressure expansion $Z = 1 + \frac{B}{V_m} \approx 1 + \frac{BP}{RT}$, differentiating with respect to $P$ at constant $T$ gives $\frac{B}{RT} = 0$, which again yields $B = 0$ and $T_B = \frac{a}{Rb}$.

### Behavior Below, At, and Above the Boyle Temperature

| Temperature Regime | Low-Pressure Behavior | High-Pressure Behavior | Overall Trend |
| :--- | :--- | :--- | :--- |
| **$T < T_B$** | $Z < 1$ (attractive forces dominate) | $Z > 1$ (repulsive forces dominate) | Exhibits a Type II dip below $1$ before rising. |
| **$T = T_B$** | $Z = 1$ over a wide low-pressure range | $Z > 1$ (molecules pushed close, repulsion dominates) | Starts flat at $Z = 1$, then curves upward. |
| **$T > T_B$** | $Z > 1$ | $Z > 1$ | $Z > 1$ at all positive pressures (Type I behavior). |
| **$T \to \infty$** | $Z \to 1$ | $Z \to 1$ | Approaches ideal gas behavior ($Z = 1$). |

![Pressure dependence of compressibility factor Z for nitrogen gas at high temperatures compared with an ideal gas](assets/n2-compressibility-high-t.webp)
*Figure: Compressibility factor $Z$ versus pressure for $\text{N}_2$ at different temperatures, showing how increasing temperature reduces deviation from the ideal gas line $Z = 1$.*

---

## Progressive Worked Examples

### Example 1: Pressure of $\text{CO}_2$ Using van der Waals vs. Ideal Gas Equations

Calculate the pressure exerted by $5\text{ mol}$ of $\text{CO}_2$ in a $1\text{ L}$ vessel at $47^\circ\text{C}$ using the van der Waals equation, and compare it with the ideal gas pressure. Given: $a = 3.592\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.0427\text{ L mol}^{-1}$, and $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$. Also, if the volume occupied by $\text{CO}_2$ molecules is negligible, calculate the pressure exerted by $1\text{ mol}$ of $\text{CO}_2$ at $273\text{ K}$ (taking molar volume as $22.4\text{ L}$).

**Idea / Strategy:** Convert temperature to Kelvin ($T = 47 + 273 = 320\text{ K}$). Substitute $n, V, T, a, b$ into the van der Waals equation for the real pressure, then use $PV = nRT$ for the ideal pressure. For the second part, set $b = 0$ in the $1\text{ mol}$ van der Waals equation.

**Step 1: Real gas pressure using the van der Waals equation**

$$
\left(P + \frac{n^2 a}{V^2}\right)(V - nb) = nRT
$$

Substituting $n = 5$, $V = 1\text{ L}$, $T = 320\text{ K}$, $a = 3.592$, and $b = 0.0427$:

$$
\left(P + \frac{25 \times 3.592}{1^2}\right)(1 - 5 \times 0.0427) = 5 \times 0.0821 \times 320
$$

$$
(P + 89.8)(0.7865) = 131.36
$$

$$
P + 89.8 = \frac{131.36}{0.7865} = 167.018\text{ atm}
$$

$$
P = 167.018 - 89.8 = 77.218\text{ atm}
$$

**Step 2: Ideal gas pressure**

$$
P_{\text{ideal}} \times 1 = 5 \times 0.0821 \times 320 = 131.36\text{ atm}
$$

Notice that the real pressure ($77.218\text{ atm}$) is much lower than the ideal pressure ($131.36\text{ atm}$) because strong attractive forces in $\text{CO}_2$ pull molecules back from the walls.

**Step 3: One mole at $273\text{ K}$ with negligible molecular volume ($b \approx 0$)**

$$
\left(P + \frac{a}{V^2}\right)V = RT \implies P = \frac{RT}{V} - \frac{a}{V^2}
$$

Using $V = 22.4\text{ L}$ at $273\text{ K}$:

$$
P = \frac{0.0821 \times 273}{22.4} - \frac{3.592}{(22.4)^2} = 0.9922\text{ atm}
$$

---

### Example 2: Compressibility Factor of $\text{CCl}_4$ Vapours at $77^\circ\text{C}$

One mole of $\text{CCl}_4$ vapour at $77^\circ\text{C}$ occupies a volume of $35.0\text{ L}$. Given $a = 20.39\text{ L}^2\text{ atm mol}^{-2}$ and $b = 0.1383\text{ L mol}^{-1}$, calculate the compressibility factor $Z$ under:
(a) the low-pressure region, and
(b) the high-pressure region.

**Idea / Strategy:** Convert temperature to Kelvin ($T = 77 + 273 = 350\text{ K}$). Use the low-pressure approximation $Z = 1 - \frac{a}{RTV}$ for part (a), and the high-pressure approximation $Z = 1 + \frac{Pb}{RT} \approx 1 + \frac{b}{V}$ for part (b).

**Part (a): Low-pressure region**

At low pressure, $V$ is large, so $V - b \approx V$. The van der Waals equation becomes:

$$
\left(P + \frac{a}{V^2}\right)V = RT \implies PV + \frac{a}{V} = RT
$$

Dividing by $RT$:

$$
Z = \frac{PV}{RT} = 1 - \frac{a}{RTV}
$$

Substituting $a = 20.39$, $R = 0.0821$, $T = 350\text{ K}$, and $V = 35.0\text{ L}$:

$$
Z = 1 - \frac{20.39}{0.0821 \times 350 \times 35} = 1 - 0.020 = 0.98
$$

**Part (b): High-pressure region**

At high pressure, $\frac{a}{V^2}$ is negligible compared to $P$, so $P + \frac{a}{V^2} \approx P$:

$$
P(V - b) = RT \implies \frac{PV}{RT} - \frac{Pb}{RT} = 1 \implies Z = 1 + \frac{Pb}{RT}
$$

Using the approximation $\frac{PV}{RT} \approx 1 \implies \frac{P}{RT} \approx \frac{1}{V}$:

$$
Z = 1 + \frac{b}{V} = 1 + \frac{0.1383}{35} = 1 + 0.004 = 1.004
$$

---

### Example 3: Deriving $Z$ at the Boyle Temperature

Derive the exact expression for the compressibility factor $Z$ of a van der Waals gas at its Boyle temperature $T_B$ in terms of $b$ and $V_m$.

**Idea / Strategy:** Express $Z = \frac{PV_m}{RT}$ from the molar van der Waals equation, then substitute $T = T_B = \frac{a}{Rb}$ and simplify algebraically.

**Step 1: Write $Z$ from the molar van der Waals equation**

From $\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT$, we have $P = \frac{RT}{V_m - b} - \frac{a}{V_m^2}$. Multiplying by $\frac{V_m}{RT}$ gives:

$$
Z = \frac{PV_m}{RT} = \frac{V_m}{V_m - b} - \frac{a}{V_m RT}
$$

**Step 2: Substitute $T = T_B = \frac{a}{Rb}$**

$$
Z = \frac{V_m}{V_m - b} - \frac{a}{V_m R \left(\frac{a}{Rb}\right)} = \frac{V_m}{V_m - b} - \frac{b}{V_m}
$$

**Step 3: Combine over a common denominator**

$$
Z = \frac{V_m^2 - b(V_m - b)}{V_m(V_m - b)} = \frac{V_m^2 - V_m b + b^2}{V_m(V_m - b)}
$$

Notice that $V_m^2 - V_m b = V_m(V_m - b)$, so splitting the numerator gives:

$$
Z = 1 + \frac{b^2}{V_m(V_m - b)}
$$

This shows that at $T = T_B$, $Z$ is slightly greater than $1$ by a second-order term $\frac{b^2}{V_m(V_m - b)}$, which is why $Z \approx 1$ at low pressure (large $V_m$) and $Z > 1$ at high pressure (small $V_m$).

---

### Example 4: Volume of a Real Gas at Its Boyle Temperature

Calculate the volume occupied by $2\text{ moles}$ of a van der Waals gas at $5\text{ atm}$ and $800\text{ K}$. Given: $a = 4.0\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.0625\text{ L mol}^{-1}$, and $R = 0.08\text{ L atm K}^{-1}\text{ mol}^{-1}$.

**Idea / Strategy:** Before grinding through a cubic equation in $V$, always check whether the given temperature equals the Boyle temperature $T_B = \frac{a}{Rb}$.

**Step 1: Check the Boyle temperature**

$$
T_B = \frac{a}{Rb} = \frac{4.0}{0.08 \times 0.0625} = \frac{4.0}{0.005} = 800\text{ K}
$$

**Step 2: Apply ideal gas behavior at $T = T_B$**

Since $T = 800\text{ K} = T_B$ and the pressure ($5\text{ atm}$) is in the low-to-moderate range, the gas behaves ideally ($PV = nRT$):

$$
5 \times V = 2 \times 0.08 \times 800
$$

$$
V = \frac{128}{5} = 25.6\text{ L}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **van der Waals Equation ($n$ mol)** | $\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT$ | Real gas equation of state |
| **van der Waals Equation ($1$ mol)** | $\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT$ | Molar form ($V_m = V/n$) |
| **Excluded Volume ($b$)** | $b = \frac{16}{3}\pi r^3 N_A$ | $4 \times$ volume of $1\text{ mol}$ molecules ($\text{L mol}^{-1}$) |
| **Attraction Constant ($a$)** | $P_{\text{ideal}} = P_{\text{actual}} + \frac{an^2}{V^2}$ | Strength of attraction ($\text{atm L}^2\text{ mol}^{-2}$) |
| **Compressibility Factor ($Z$)** | $Z = \frac{(PV)_{\text{real}}}{(PV)_{\text{ideal}}} = \frac{V_m}{V_{m(\text{ideal})}} = \frac{PV_m}{RT}$ | Dimensionless measure of non-ideality |
| **Low-Pressure $Z$** | $Z = 1 - \frac{a}{V_m RT} = 1 - \frac{aP}{R^2 T^2}$ | $Z < 1$ (attraction dominates) |
| **High-Pressure $Z$** | $Z = 1 + \frac{Pb}{RT}$ | $Z > 1$ (repulsion/volume dominates) |
| **Virial Equation of State** | $PV_m = RT\left(1 + \frac{B}{V_m} + \frac{C}{V_m^2} + \dots\right)$ | Power series expansion in $1/V_m$ |
| **Second Virial Coefficient ($B$)** | $B = b - \frac{a}{RT}$ | Net balance of repulsion ($b$) and attraction ($a/RT$) |
| **Boyle Temperature ($T_B$)** | $T_B = \frac{a}{Rb}$ | Temperature where $B = 0$ and $\left(\frac{\partial Z}{\partial P}\right)_T = 0$ |
| **$Z$ at Boyle Temperature** | $Z = 1 + \frac{b^2}{V_m(V_m - b)}$ | Exact $Z$ for van der Waals gas at $T = T_B$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Substituting $V_{\text{real}} = V - nb$ as the *larger* volume, or subtracting the pressure correction ($P - \frac{an^2}{V^2}$).
   **Right:** Real gas molecules reduce the free volume ($V_i = V - nb$), and attractions reduce the measured pressure so the ideal pressure is higher ($P_i = P + \frac{an^2}{V^2}$).

2. **Wrong:** Thinking $Z < 1$ means the gas is *less* compressible than an ideal gas.
   **Right:** $Z = \frac{V_m}{V_{m(\text{ideal})}} < 1$ means the real molar volume is *smaller* than the ideal molar volume at the same $P$ and $T$ so the gas is **more compressible**. Conversely, $Z > 1$ means **less compressible**.

3. **Wrong:** Assuming $\text{H}_2$ and $\text{He}$ dip below $Z = 1$ at $0^\circ\text{C}$ just like $\text{N}_2$ or $\text{CO}_2$.
   **Right:** Because $\text{H}_2$ and $\text{He}$ have extremely small $a$ values ($a \approx 0$), their Boyle temperatures are far below $0^\circ\text{C}$, so at $0^\circ\text{C}$ they follow $Z = 1 + \frac{Pb}{RT} > 1$ for all positive pressures.

4. **Wrong:** Neglecting $b$ at high pressure or neglecting $\frac{a}{V_m^2}$ at low pressure when simplifying the van der Waals equation.
   **Right:** At **low pressure**, $V_m$ is large so $b$ is neglected; at **high pressure**, $P$ is large so $\frac{a}{V_m^2}$ is neglected.

---

## Quick Check (Try It Yourself)

**Question 1:** A real gas has a compressibility factor $Z = 0.85$ at a certain temperature and pressure. Which intermolecular force dominates, and how does its molar volume compare to an ideal gas under the same conditions?

<details>
<summary>Show Answer & Explanation</summary>

**Attractive forces dominate**, and the real gas is **more compressible** than an ideal gas, meaning its molar volume $V_m$ is **smaller** than $V_{m(\text{ideal})}$ ($V_m = 0.85\,V_{m(\text{ideal})}$).

Because $Z = \frac{V_m}{V_{m(\text{ideal})}} = 0.85 < 1$, intermolecular attractions pull the molecules closer together, shrinking the volume below the ideal gas value.

</details>

**Question 2:** Using the van der Waals constants for $\text{NH}_3$ ($a = 4.17\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.0371\text{ L mol}^{-1}$) and $\text{CH}_4$ ($a = 2.25\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.0428\text{ L mol}^{-1}$), which gas is easier to liquefy and why?

<details>
<summary>Show Answer & Explanation</summary>

**$\text{NH}_3$ is easier to liquefy** because it has a larger van der Waals constant $a$ ($4.17 > 2.25\text{ atm L}^2\text{ mol}^{-2}$).

The constant $a$ directly measures the strength of intermolecular attractive forces; stronger attractions allow molecules to condense into a liquid more readily.

</details>

**Question 3:** A gas has van der Waals constants $a = 1.642\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.04\text{ L mol}^{-1}$. What is its Boyle temperature $T_B$? (Use $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$.)

<details>
<summary>Show Answer & Explanation</summary>

**$T_B = 500\text{ K}$**

Using the Boyle temperature formula:

$$T_B = \frac{a}{Rb} = \frac{1.642}{0.0821 \times 0.04} = \frac{1.642}{0.003284} = 500\text{ K}$$

</details>

