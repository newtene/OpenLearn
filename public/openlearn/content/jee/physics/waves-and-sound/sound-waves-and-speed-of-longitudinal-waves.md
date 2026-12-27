## Introduction

Every time you hear someone speak, listen to music from a speaker, or hear thunder rolling across the sky, you are detecting tiny, rapid pressure ripples traveling through the air. Unlike light, which can cross empty space from the Sun to the Earth, sound needs a material medium air, water, or a solid to carry energy from one place to another.

Think of a long line of people standing shoulder to shoulder. If you gently push the first person forward and pull them back, they bump into the second person, who bumps into the third, and a pulse of crowding and spacing travels down the line even though each person only sways back and forth around their starting spot. That is exactly how a sound wave moves through a medium.

Before diving into this lesson, you should be comfortable with:
- Basic progressive wave terms: amplitude, wavelength ($\lambda$), frequency ($f$), angular frequency ($\omega = 2\pi f$), wave number ($k = 2\pi/\lambda$), and wave speed ($v = f\lambda = \omega/k$).
- Newton's second law ($F = ma$) and basic elasticity (stress, strain, bulk modulus $B$, and Young's modulus $Y$).
- The ideal gas law ($PV = nRT$ or $P/\rho = RT/M$).

---

## Nature of Sound Waves

Sound waves are **mechanical waves**. Because they rely on interactions between neighboring particles of a medium, they require a material medium for propagation and cannot travel through a vacuum.

![Diagram showing a longitudinal sound wave traveling from a speaker to a human ear as alternating compressions and rarefactions in air](assets/sound-compression-rarefaction.webp)
*Figure: A vibrating source creates alternating regions of compression and rarefaction that propagate longitudinally through the air to a detector.*

When a vibrating source (such as a tuning fork or speaker cone) moves forward, it pushes adjacent medium particles closer together, creating a region of higher density and higher pressure called a **compression**. When it moves backward, it pulls back, leaving a region of lower density and lower pressure called a **rarefaction**. Sound waves consist of alternating compression and rarefaction pulses traveling through the medium.

Because the particles of the medium vibrate back and forth **parallel** to the direction of wave propagation, sound waves are **longitudinal waves** (also called pressure or compressional waves).

- **In gases and liquids (fluids):** Mechanical waves are always longitudinal. Fluids flow under shearing stress and cannot provide a restoring force for transverse shear, so transverse mechanical waves cannot propagate in fluids.
- **In solids:** Mechanical waves can be either transverse or longitudinal depending on how the solid is excited, and the two types travel at different speeds.

The speed at which a compression pulse travels depends on two fundamental properties of the medium: its **elasticity** (how strongly it resists deformation and springs back) and its **inertia** (its density).

---

## Sound as a Pressure Wave

While we can describe a longitudinal sound wave by tracking how far each particle moves from equilibrium (the displacement wave), it is often more useful to track how much the pressure rises and falls above and below the undisturbed atmospheric pressure (the pressure wave), because our ears and microphones respond directly to pressure variations.

### Relating Excess Pressure to Displacement

Imagine a longitudinal wave traveling along the $+x$-direction in a fluid. At time $t$, a fluid particle whose undisturbed position is $x$ undergoes a longitudinal displacement $y$ along the $x$-axis:

$$
y = y_0 \sin \left[ \omega \left( t - \frac{x}{v} \right) \right]
$$

where $y_0$ (also written $A$) is the displacement amplitude, $\omega$ is the angular frequency, and $v$ is the wave speed.

Now consider a thin cylindrical slice of fluid of cross-sectional area $A$ between $x$ and $x + \Delta x$. Its undisturbed volume is $V = A \Delta x$. At time $t$, the left face shifts by $y$ and the right face shifts by $y + \Delta y$, so the increase in volume of this element is:

$$
\Delta V = A \Delta y
$$

Differentiating the displacement equation with respect to $x$ (holding $t$ constant) gives $\Delta y = \frac{\partial y}{\partial x} \Delta x$:

$$
\Delta y = -y_0 \frac{\omega}{v} \cos \left[ \omega \left( t - \frac{x}{v} \right) \right] \Delta x
$$

Dividing $\Delta V$ by the original volume $V = A \Delta x$ gives the **volume strain**:

$$
\frac{\Delta V}{V} = \frac{\partial y}{\partial x} = -\frac{y_0 \omega}{v} \cos \left[ \omega \left( t - \frac{x}{v} \right) \right]
$$

By definition, the **bulk modulus** $B$ of the fluid relates the excess pressure $p$ (volume stress) to the volume strain:

$$
p = -B \frac{\Delta V}{V} = -B \frac{\partial y}{\partial x}
$$

The minus sign makes physical sense: when the element is compressed ($\Delta V < 0$), the excess pressure $p$ is positive. Substituting $\frac{\partial y}{\partial x}$ into this relation gives the **pressure wave equation**:

$$
p = \frac{B y_0 \omega}{v} \cos \left[ \omega \left( t - \frac{x}{v} \right) \right]
$$

### Pressure Amplitude and the $\pi/2$ Phase Shift

From the cosine expression above, the maximum excess pressure called the **pressure amplitude** $p_0$ is:

$$
p_0 = \frac{B \omega}{v} y_0 = B k y_0
$$

where $k = \frac{\omega}{v} = \frac{2\pi}{\lambda}$ is the wave number. Rearranging for displacement amplitude gives $y_0 = \frac{p_0 \lambda}{2\pi B}$.

As we will derive in the next section, the wave speed in a fluid satisfies $v = \sqrt{B/\rho}$, which means $B = \rho v^2$. Substituting $B = \rho v^2$ and denoting displacement amplitude as $A$ (i.e. $y_0 = A$), we obtain another widely used form for pressure amplitude:

$$
p_0 = \rho v A \omega
$$

Notice the mathematical form of the two waves:
- Displacement is a **sine** function: $y = y_0 \sin \left[ \omega \left( t - \frac{x}{v} \right) \right]$.
- Excess pressure is a **cosine** function: $p = p_0 \cos \left[ \omega \left( t - \frac{x}{v} \right) \right] = p_0 \sin \left[ \omega \left( t - \frac{x}{v} \right) + \frac{\pi}{2} \right]$.

This means there is a **$\pi/2$ ($90^\circ$) phase shift** between displacement and pressure:
- Wherever particle displacement is **zero** ($y = 0$), the excess pressure is at a **maximum or minimum** ($p = \pm p_0$).
- Wherever particle displacement is **maximum** ($y = \pm y_0$), the excess pressure is **zero** ($p = 0$, normal equilibrium pressure).

---

## Speed of a Longitudinal Wave

Why does sound travel much faster in water or steel than in air? To find out, we apply Newton's second law to a small fluid element and see how the wave equation emerges naturally.

### Derivation in a Fluid Element

Consider a fluid element $ab$ confined inside a tube of uniform cross-sectional area $S$ and undisturbed thickness $\Delta x$. Let the undisturbed equilibrium pressure be $P_0$ and the equilibrium density be $\rho$.

The mass of this fluid element is:

$$
m = \rho S \Delta x
$$

Even as the wave passes and the element's volume and density fluctuate, the mass $m$ inside the element remains constant.

When a longitudinal disturbance passes:
- Face $a$ (on the left) shifts by $y$, and the pressure on it becomes $P_0 + \Delta P_1$.
- Face $b$ (on the right) shifts by $y + \Delta y$, and the pressure on it becomes $P_0 + \Delta P_2$.

The net force pushing the element toward the $+x$-direction comes from the pressure difference across its two faces:

$$
F_{\text{net}} = (P_0 + \Delta P_1)S - (P_0 + \Delta P_2)S = (\Delta P_1 - \Delta P_2)S
$$

Its acceleration is $a = \frac{\partial^2 y}{\partial t^2}$. Applying Newton's second law ($F_{\text{net}} = ma$):

$$
(\Delta P_1 - \Delta P_2)S = (\rho S \Delta x) \frac{\partial^2 y}{\partial t^2}
$$

Dividing both sides by $S \Delta x$ and noting that $\Delta P_2 - \Delta P_1$ is the change in excess pressure across $\Delta x$:

$$
-\frac{\Delta P_2 - \Delta P_1}{\Delta x} = \rho \frac{\partial^2 y}{\partial t^2}
$$

Taking the limit as $\Delta x \to 0$, and writing $p$ for the excess pressure $\Delta P$:

$$
-\frac{\partial p}{\partial x} = \rho \frac{\partial^2 y}{\partial t^2}
$$

Now substitute our excess pressure relation $p = -B \frac{\partial y}{\partial x}$:

$$
-\frac{\partial}{\partial x} \left( -B \frac{\partial y}{\partial x} \right) = \rho \frac{\partial^2 y}{\partial t^2} \implies B \frac{\partial^2 y}{\partial x^2} = \rho \frac{\partial^2 y}{\partial t^2}
$$

Rearranging gives the longitudinal wave equation:

$$
\frac{\partial^2 y}{\partial t^2} = \frac{B}{\rho} \frac{\partial^2 y}{\partial x^2}
$$

Comparing this directly with the standard wave equation $\frac{\partial^2 y}{\partial t^2} = v^2 \frac{\partial^2 y}{\partial x^2}$, we obtain the speed of a longitudinal wave in a fluid (gas or liquid):

$$
v = \sqrt{\frac{B}{\rho}}
$$

### Speed of a Longitudinal Wave in a Solid Rod

When a longitudinal wave travels along a solid rod or bar, compressing the rod lengthwise causes it to bulge sideways slightly. Because the sides are free to expand, the relevant elastic constant is **Young's modulus** $Y$ rather than the bulk modulus $B$. Thus, the speed of a longitudinal wave in a solid rod is:

$$
v = \sqrt{\frac{Y}{\rho}}
$$

Since solids have much larger elastic moduli ($Y$) than gases have bulk moduli ($B$), sound travels dramatically faster in solid rods than in air.

---

## Speed of Sound in an Ideal Gas (Laplace Correction)

If we try to compute the speed of sound in air using $v = \sqrt{B/\rho}$, we need the correct bulk modulus $B$ of air during a sound wave.

Because the compressions and rarefactions of a sound wave happen very rapidly, and air is a poor conductor of heat, there is no time for heat to flow out of compressed regions or into rarefied regions. Therefore, Laplace recognized that the propagation of sound in a gas is an **adiabatic process**, not an isothermal one.

### Deriving the Adiabatic Bulk Modulus

For an ideal gas undergoing an adiabatic process:

$$
P V^{\gamma} = \text{constant}
$$

where $\gamma = \frac{C_P}{C_V}$ is the adiabatic index (ratio of molar heat capacity at constant pressure to that at constant volume).

Differentiating both sides with respect to $V$:

$$
V^{\gamma} \frac{dP}{dV} + \gamma P V^{\gamma - 1} = 0
$$

Dividing through by $V^{\gamma - 1}$:

$$
V \frac{dP}{dV} + \gamma P = 0 \implies -V \frac{dP}{dV} = \gamma P
$$

Since bulk modulus is defined as $B = -V \frac{dP}{dV}$, the **adiabatic bulk modulus** of an ideal gas is:

$$
B_{\text{adiabatic}} = \gamma P
$$

Substituting $B = \gamma P$ into $v = \sqrt{B/\rho}$ gives the Laplace formula for the speed of sound in an ideal gas:

$$
v = \sqrt{\frac{\gamma P}{\rho}}
$$

From the ideal gas law $PV = nRT = \frac{m}{M}RT$, where $M$ is the molar mass and $\rho = m/V$, we have $\frac{P}{\rho} = \frac{RT}{M}$. Substituting this gives the temperature form:

$$
v = \sqrt{\frac{\gamma R T}{M}}
$$

where $T$ is the absolute temperature in Kelvin ($\text{K}$).

---

## Factors Affecting the Speed of Sound in a Gas

Looking at $v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}}$, we can predict exactly how environmental conditions and wave properties affect the speed of sound.

### Effect of Temperature

For a given gas, $\gamma$, $R$, and $M$ are constants, so the speed of sound depends only on the square root of the absolute temperature:

![Graph showing the speed of sound in dry air increasing with temperature in degrees Celsius](assets/speed-of-sound-temperature.webp)
*Figure: Speed of sound in dry air as a function of temperature, showing the square-root dependence on absolute temperature and its nearly linear behavior near zero degrees Celsius.*

$$
v \propto \sqrt{T}
$$

If $v_1$ and $v_2$ are the speeds of sound at Celsius temperatures $t_1^\circ\text{C}$ and $t_2^\circ\text{C}$, then:

$$
\frac{v_1}{v_2} = \sqrt{\frac{T_1}{T_2}} = \sqrt{\frac{273 + t_1}{273 + t_2}}
$$

Let $v_0$ be the speed of sound at $0^\circ\text{C}$ ($T_0 = 273\text{ K}$) and $v_t$ be the speed at $t^\circ\text{C}$:

$$
\frac{v_t}{v_0} = \sqrt{\frac{273 + t}{273}} = \left( 1 + \frac{t}{273} \right)^{1/2}
$$

When $t$ is small compared to $273$, we can use the binomial approximation $(1 + x)^{1/2} \approx 1 + \frac{x}{2}$:

$$
\frac{v_t}{v_0} \approx 1 + \frac{t}{546} \implies v_t \approx v_0 \left( 1 + \frac{t}{546} \right)
$$

Putting $v_0 = 332\text{ m/s}$ for dry air at $0^\circ\text{C}$:

$$
v_t \approx 332 + \frac{332}{546} t \approx (332 + 0.61 t)\text{ m/s}
$$

This tells us that near $0^\circ\text{C}$, the speed of sound in air increases by approximately **$0.61\text{ m/s}$ for every $1^\circ\text{C}$ rise in temperature**.

### Effect of Pressure

At constant temperature, an ideal gas obeys Boyle's law: $\frac{P}{\rho} = \frac{RT}{M} = \text{constant}$. If you double the pressure $P$ at constant temperature, the density $\rho$ also doubles, so their ratio $P/\rho$ stays unchanged.

Therefore, **changing the pressure has no effect on the speed of sound in a gas**, provided the temperature remains constant.

### Effect of Relative Humidity

Air is primarily a mixture of nitrogen ($M \approx 28\text{ g/mol}$) and oxygen ($M \approx 32\text{ g/mol}$). Water vapor has a lower molar mass ($M \approx 18\text{ g/mol}$).

When relative humidity increases, the fraction of water molecules in the air increases, which **decreases the effective molar mass $M$** of the gas mixture. Since $v = \sqrt{\gamma R T / M}$, lowering $M$ causes the **speed of sound to increase**. Sound travels slightly faster on a humid day than on a dry day at the same temperature.

### Independence from Wave Characteristics

The speed of sound in a medium is determined solely by the medium's properties ($\gamma$, $T$, $M$ for a gas; $B$ or $Y$ and $\rho$ for liquids/solids). It is **completely independent** of:
- Amplitude and loudness
- Frequency and pitch
- Phase
- Quality (timbre)

---

## Progressive Worked Examples

### Example 1: Pressure Amplitude from Displacement Amplitude

A sound wave of frequency $1000\text{ Hz}$ travels through air at $v = 340\text{ m/s}$. The density of air is $\rho = 1.25\text{ kg/m}^3$, and the displacement amplitude of the air particles is $A = 1.0 \times 10^{-6}\text{ m}$. Find the angular frequency, wave number, and pressure amplitude.

**Idea / Strategy:** Use $\omega = 2\pi f$ and $k = \omega/v$ to get the wave parameters, then apply $p_0 = \rho v A \omega$ to find the pressure amplitude.

**Step 1:** Calculate the angular frequency $\omega$:

$$
\omega = 2\pi f = 2\pi (1000) = 2000\pi \approx 6283\text{ rad/s}
$$

**Step 2:** Calculate the wave number $k$:

$$
k = \frac{\omega}{v} = \frac{2000\pi}{340} \approx 18.48\text{ m}^{-1}
$$

**Step 3:** Calculate the pressure amplitude $p_0$:

$$
p_0 = \rho v A \omega = (1.25)(340)(1.0 \times 10^{-6})(2000\pi) = 0.85\pi \approx 2.67\text{ Pa}
$$

---

### Example 2: Longitudinal Wave Speed in a Solid Rod

A uniform steel rod has Young's modulus $Y = 2 \times 10^{11}\text{ N/m}^2$ and density $\rho = 8 \times 10^3\text{ kg/m}^3$. Calculate the speed of a longitudinal wave traveling along the rod.

**Idea / Strategy:** For a longitudinal wave in a solid rod, use $v = \sqrt{Y/\rho}$ (not bulk modulus $B$).

**Step 1:** Substitute the given values of $Y$ and $\rho$:

$$
v = \sqrt{\frac{Y}{\rho}} = \sqrt{\frac{2 \times 10^{11}}{8 \times 10^3}}
$$

**Step 2:** Simplify the fraction under the square root:

$$
v = \sqrt{\frac{200 \times 10^9}{8 \times 10^3}} = \sqrt{25 \times 10^6} = 5000\text{ m/s}
$$

---

### Example 3: Speed of Sound at Room Temperature (Exact vs. Linear Approximation)

The speed of sound in dry air at $0^\circ\text{C}$ is $332\text{ m/s}$. Find the speed of sound at $27^\circ\text{C}$ using (a) the exact temperature ratio formula and (b) the linear approximation, and compare the two results.

**Idea / Strategy:** Convert Celsius temperatures to Kelvin for the exact formula $v_1/v_2 = \sqrt{T_1/T_2}$, and use $v_t = 332 + 0.61 t$ for the linear approximation.

**Step 1:** Exact formula:
At $0^\circ\text{C}$, $T_1 = 273\text{ K}$ and $v_1 = 332\text{ m/s}$. At $27^\circ\text{C}$, $T_2 = 273 + 27 = 300\text{ K}$.

$$
v_{27} = 332 \sqrt{\frac{300}{273}} = 332 \sqrt{1.0989} \approx 332 \times 1.0483 \approx 348.0\text{ m/s}
$$

**Step 2:** Linear approximation:

$$
v_{27} \approx 332 + 0.61(27) = 332 + 16.47 = 348.5\text{ m/s}
$$

Both methods agree closely (within $0.5\text{ m/s}$) because $27^\circ\text{C}$ is relatively small compared to $273\text{ K}$.

---

### Example 4: Doubling the Speed of Sound by Heating

At what Celsius temperature will the speed of sound in air be double its value at $0^\circ\text{C}$?

**Idea / Strategy:** Because $v \propto \sqrt{T}$ where $T$ is in Kelvin (never Celsius!), set $v_2/v_1 = 2$ and solve for $T_2$, then convert back to $^\circ\text{C}$.

**Step 1:** Set up the ratio using absolute temperatures:

$$
\frac{v_2}{v_1} = \sqrt{\frac{T_2}{T_1}} \implies 2 = \sqrt{\frac{273 + t}{273}}
$$

**Step 2:** Square both sides and solve for $t$:

$$
4 = \frac{273 + t}{273} \implies 273 + t = 4 \times 273 = 1092
$$

$$
t = 1092 - 273 = 819^\circ\text{C}
$$

Notice that the linear approximation $v_t = 332 + 0.61t$ would fail badly here because $t = 819^\circ\text{C}$ is not small compared to $273\text{ K}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Excess pressure | $p = -B \frac{\partial y}{\partial x}$ | $B$: bulk modulus ($\text{Pa}$); $\frac{\partial y}{\partial x}$: volume strain |
| Pressure amplitude | $p_0 = B k y_0 = \rho v A \omega$ | $p_0$: max excess pressure ($\text{Pa}$); $A = y_0$: displacement amplitude ($\text{m}$) |
| Longitudinal speed (fluid) | $v = \sqrt{\frac{B}{\rho}}$ | $B$: bulk modulus ($\text{N/m}^2$); $\rho$: density ($\text{kg/m}^3$) |
| Longitudinal speed (solid rod) | $v = \sqrt{\frac{Y}{\rho}}$ | $Y$: Young's modulus ($\text{N/m}^2$) |
| Adiabatic bulk modulus (gas) | $B = \gamma P$ | $\gamma = C_P/C_V$; $P$: equilibrium pressure ($\text{Pa}$) |
| Speed of sound in ideal gas | $v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}}$ | $T$: absolute temperature ($\text{K}$); $M$: molar mass ($\text{kg/mol}$) |
| Temperature ratio | $\frac{v_1}{v_2} = \sqrt{\frac{273 + t_1}{273 + t_2}}$ | $t_1, t_2$: temperatures in $^\circ\text{C}$ |
| Linear approximation (air) | $v_t \approx 332 + 0.61 t\text{ m/s}$ | Valid for small $t$ near $0^\circ\text{C}$ |

---

## Common Mistakes and JEE Traps

1. **Using Celsius instead of Kelvin in $v \propto \sqrt{T}$:**
   - **Wrong:** Saying the speed of sound at $20^\circ\text{C}$ is $\sqrt{2}$ times the speed at $10^\circ\text{C}$.
   - **Right:** Always convert to Kelvin first: $\frac{v_{20}}{v_{10}} = \sqrt{\frac{273 + 20}{273 + 10}} = \sqrt{\frac{293}{283}}$.

2. **Confusing isothermal and adiabatic bulk modulus for gases:**
   - **Wrong:** Using $B = P$ (isothermal) in $v = \sqrt{B/\rho}$.
   - **Right:** Sound propagation in a gas is rapid and adiabatic, so $B = \gamma P$ and $v = \sqrt{\gamma P/\rho}$.

3. **Thinking higher pressure increases the speed of sound in a gas:**
   - **Wrong:** Assuming $v = \sqrt{\gamma P/\rho}$ means $v \propto \sqrt{P}$.
   - **Right:** At constant temperature, increasing $P$ increases $\rho$ in the exact same proportion ($P/\rho = RT/M = \text{constant}$), so $v$ does not change.

4. **Thinking displacement maxima and pressure maxima occur at the same place:**
   - **Wrong:** Assuming maximum compression (maximum pressure) happens where particles have maximum displacement.
   - **Right:** Displacement and pressure are $\pi/2$ out of phase. Pressure is maximum where displacement is zero, and excess pressure is zero where displacement is maximum.

---

## Quick Check (Try It Yourself)

**Question 1:** A sound wave in air is described by $y = A \sin(\omega t - kx)$. At a point where the particle displacement is instantaneously zero ($y = 0$), what is the magnitude of the excess pressure?

<details>
<summary>Show Answer & Explanation</summary>

The excess pressure is at its **maximum magnitude** $p_0 = \rho v A \omega = B k A$.

Because $y = A \sin(\omega t - kx)$ and $p = p_0 \cos(\omega t - kx)$, the two waves are $\pi/2$ out of phase. Whenever $\sin(\omega t - kx) = 0$ (zero displacement), $\cos(\omega t - kx) = \pm 1$, meaning the excess pressure has maximum magnitude $p_0$.

</details>

**Question 2:** If the atmospheric pressure increases from $1\text{ atm}$ to $2\text{ atm}$ while the air temperature remains constant at $27^\circ\text{C}$, what happens to the speed of sound in air?

<details>
<summary>Show Answer & Explanation</summary>

The speed of sound **remains unchanged**.

From $v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}}$, at constant temperature $T$, the ratio $P/\rho$ stays constant (doubling $P$ also doubles $\rho$). Hence $v$ is independent of pressure at constant temperature.

</details>

**Question 3:** Why does sound travel faster in humid air than in dry air at the same temperature?

<details>
<summary>Show Answer & Explanation</summary>

Water vapor has a lower molar mass ($18\text{ g/mol}$) than dry air (mostly nitrogen at $28\text{ g/mol}$ and oxygen at $32\text{ g/mol}$). Increasing relative humidity increases the proportion of water molecules, which **lowers the average molar mass $M$** of the air. By $v = \sqrt{\frac{\gamma R T}{M}}$, a smaller $M$ gives a higher speed of sound.

</details>

