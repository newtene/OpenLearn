# Stefan-Boltzmann Law, Wien's Law, Solar Constant, and Newton Cooling

## Introduction

Every object around you whether it is a glowing tungsten filament, a cup of hot tea, or the Sun itself is continuously broadcasting energy into space in the form of electromagnetic waves. Unlike conduction or convection, **thermal radiation** needs no material medium at all; that is how energy from the Sun crosses the vacuum of space to warm the Earth.

Think of a campfire on a cold night. Even if the air between you and the fire is chilly, you feel warmth on your face immediately because infrared radiation travels straight to your skin. At the same time, your own body is radiating heat back toward the surroundings. Whether an object warms up or cools down depends on the tug-of-war between how fast it **emits** radiation and how fast it **absorbs** radiation from its environment.

Before diving in, make sure you are comfortable with:
- Converting temperatures between Celsius ($^\circ\text{C}$) and Kelvin ($\text{K}$): $T(\text{K}) = \theta(^\circ\text{C}) + 273$.
- Basic specific heat capacity ($\Delta Q = m s \Delta T$) and basic calculus (integration of $1/x$ and exponential functions).

---

## Thermal Radiation, Emissivity, and Prevost's Theory

When radiant energy $Q$ strikes a surface, it splits into three parts: reflected radiation $Q_r$, absorbed radiation $Q_a$, and transmitted radiation $Q_t$. By energy conservation:

$$
Q = Q_r + Q_a + Q_t \implies r + a + t = 1
$$

where $r = Q_r/Q$ is the reflection coefficient, $a = Q_a/Q$ is the absorptive power (unitless), and $t = Q_t/Q$ is the transmittive coefficient. An **ideal blackbody** is an idealized object that absorbs all electromagnetic radiation falling on it ($a = 1$, $r = 0$, $t = 0$).

According to **Prevost's theory of heat energy exchange**, every body at any temperature above absolute zero ($0\text{ K}$) continuously emits and absorbs thermal radiation:
- If the body's temperature $T_b$ is greater than the surrounding temperature $T_s$ ($T_b > T_s$), its rate of emission exceeds its rate of absorption, so it cools down.
- If $T_b < T_s$, it absorbs more than it emits, so it warms up.
- If $T_b = T_s$, emission equals absorption, and its temperature remains constant.

By **Kirchhoff's law**, good absorbers are also good emitters. A real surface emits less than an ideal blackbody at the same temperature. We measure this using **emissivity** ($e$), defined as the ratio of the emissive power $E$ of a real body to the emissive power $E_0$ of an ideal blackbody at the same temperature:

$$
e = \frac{E}{E_0}
$$

Here $0 < e < 1$ for real surfaces (for example, $e \approx 0.05$ for polished aluminum and $e \approx 0.95$ for soot), $e = 1$ for an ideal blackbody, and $e = 0$ for a perfect reflector.

---

## Stefan-Boltzmann Law

### Emissive Power and Total Radiated Energy

Why does a piece of iron glow dull red when heated moderately, and then shine blindingly white-hot at higher temperatures? The total energy radiated per unit area per second called **emissive power** ($E$, in $\text{W/m}^2$ or $\text{J m}^{-2}\text{s}^{-1}$) grows extraordinarily fast with temperature.

For an **ideal blackbody** ($e = 1$), **Stefan's radiation law** (Stefan-Boltzmann law) states that the emissive power is proportional to the fourth power of its **absolute temperature** $T$ (in Kelvin):

$$
E = \sigma T^4
$$

For a general surface of area $A$ and emissivity $e$, the total radiant power $P$ (energy emitted per second) is:

$$
P = e \sigma A T^4
$$

If the body radiates steadily for a time $t$, the **total radiated energy** $Q$ is simply the power multiplied by time:

$$
Q = e \sigma A T^4 t
$$

Here, $\sigma$ is the universal **Stefan-Boltzmann constant**:

$$
\sigma = 5.67 \times 10^{-8}\text{ W m}^{-2}\text{K}^{-4}
$$

### Dimensions of Stefan's Constant

To find the dimensional formula of $\sigma$, rearrange $P = \sigma A T^4$ (for a blackbody) as $\sigma = \frac{P}{A T^4}$:
- Power $P = \frac{\text{Energy}}{\text{Time}}$ has dimensions $\frac{[M^1 L^2 T^{-2}]}{[T^1]} = [M^1 L^2 T^{-3}]$.
- Area $A$ has dimensions $[L^2]$.
- Temperature $T^4$ has dimensions $[\theta^4]$.

Dividing these gives:

$$
[\sigma] = \frac{[M^1 L^2 T^{-3}]}{[L^2][\theta^4]} = [M^1 L^0 T^{-3} \theta^{-4}]
$$

### Net Rate of Heat Loss and Rate of Cooling

Because a body at temperature $T_b$ is surrounded by an environment at temperature $T_s$, it emits radiation at rate $e A \sigma T_b^4$ while simultaneously absorbing radiation from the surroundings at rate $e A \sigma T_s^4$. When $T_b > T_s$, the **net rate of heat loss** is:

$$
\frac{dQ}{dt} = e A \sigma (T_b^4 - T_s^4) = -m s \frac{dT_b}{dt}
$$

where $m$ is the mass of the body and $s$ is its specific heat capacity. Rearranging gives the **rate of cooling** (the rate of fall in temperature):

$$
-\frac{dT_b}{dt} = \frac{e A \sigma (T_b^4 - T_s^4)}{m s}
$$

Notice the clear distinction: **rate of heat loss** ($dQ/dt$, in Watts) depends on $e$, $A$, and temperatures, whereas **rate of cooling** ($-dT_b/dt$, in $\text{K/s}$ or $^\circ\text{C/s}$) also depends inversely on the body's heat capacity $ms$.

---

## Newton's Law of Cooling

### Conditions for Newton's Law of Cooling

Stefan's fourth-power law can be cumbersome when temperatures are close to room temperature. Newton's law of cooling is a simpler linear law that applies under three strict conditions:
1. The **temperature difference** between the body and its surroundings must be **small**.
2. The loss of heat from the body must occur by **radiation only**.
3. The **temperature of the surroundings** $\theta_0$ must remain **constant** during cooling.

### Derivation from Stefan's Law

Let the body's temperature be $\theta$ and the constant surrounding temperature be $\theta_0$ (both in Kelvin), with a small excess temperature $\Delta \theta = \theta - \theta_0 \ll \theta_0$. Starting from the net rate of heat loss:

$$
\frac{dQ}{dt} = e A \sigma (\theta^4 - \theta_0^4) = e A \sigma \left[(\theta_0 + \Delta \theta)^4 - \theta_0^4\right]
$$

Factor out $\theta_0^4$:

$$
\frac{dQ}{dt} = e A \sigma \theta_0^4 \left[\left(1 + \frac{\Delta \theta}{\theta_0}\right)^4 - 1\right]
$$

Since $\frac{\Delta \theta}{\theta_0} \ll 1$, apply the binomial approximation $(1 + x)^4 \approx 1 + 4x$:

$$
\frac{dQ}{dt} \approx e A \sigma \theta_0^4 \left[1 + \frac{4 \Delta \theta}{\theta_0} - 1\right] = 4 e A \sigma \theta_0^3 (\theta - \theta_0)
$$

Since $\frac{dQ}{dt} = -m s \frac{d\theta}{dt}$, we substitute to get:

$$
-m s \frac{d\theta}{dt} = 4 e A \sigma \theta_0^3 (\theta - \theta_0)
$$

$$
\frac{d\theta}{dt} = -k(\theta - \theta_0)
$$

where the cooling constant $k$ is:

$$
k = \frac{4 e \sigma \theta_0^3 A}{m s}
$$

Because $\theta - \theta_0$ is a temperature *difference*, you can plug in temperatures in either $^\circ\text{C}$ or $\text{K}$ once $k$ is treated as a constant for the given surroundings.

### Exponential Form and the $\ln(T - T_s)$ vs $t$ Graph

To find how temperature $\theta$ varies with time $t$, separate variables in $\frac{d\theta}{dt} = -k(\theta - \theta_0)$ and integrate from initial temperature $\theta_i$ at $t = 0$ to final temperature $\theta_f$ at time $t$:

$$
\int_{\theta_i}^{\theta_f} \frac{d\theta}{\theta - \theta_0} = \int_0^t -k \, dt
$$

$$
\ln\left(\frac{\theta_f - \theta_0}{\theta_i - \theta_0}\right) = -k t
$$

Exponentiating both sides gives the **exponential cooling formula**:

$$
\theta_f - \theta_0 = (\theta_i - \theta_0) e^{-k t} \quad \text{or} \quad \theta_f = \theta_0 + (\theta_i - \theta_0) e^{-k t}
$$

This shows two key graphs:
- **$\theta$ vs $t$**: An exponential decay curve starting at $\theta_i$ and asymptotically approaching the surrounding temperature $\theta_0$.
- **$\ln(T - T_s)$ vs $t$**: Taking the natural log of $(T - T_s) = (T_0 - T_s) e^{-kt}$ gives $\ln(T - T_s) = \ln(T_0 - T_s) - kt$. Plotting $\ln(T - T_s)$ on the vertical axis against $t$ on the horizontal axis yields a **straight line** with a negative slope $-k$ and vertical intercept $\ln(T_0 - T_s)$.

### Approximate Average-Temperature Method

When you only need a quick estimate or when solving standard multiple-choice problems over a small cooling interval from $\theta_i$ to $\theta_f$ in time $t$ you can replace the instantaneous temperature $\theta$ with the **average temperature** $\langle \theta \rangle = \frac{\theta_i + \theta_f}{2}$:

$$
\frac{\theta_i - \theta_f}{t} = k \left(\frac{\theta_i + \theta_f}{2} - \theta_0\right)
$$

Remember that this average-temperature equation is an **approximation**, while the logarithmic/exponential equation gives the **exact** result.

```mermaid
flowchart TD
    A["Hot body at T_b in surroundings at T_s"] --> B{"Is (T_b - T_s) << T_s?"}
    B -- "No (Large difference)" --> C["Use Stefan-Boltzmann Law: dQ/dt = e A sigma (T_b^4 - T_s^4)"]
    B -- "Yes (Small difference, radiation only, constant T_s)" --> D["Use Newton's Law of Cooling: d theta / dt = -k (theta - theta_0)"]
    D --> E["Exact: (theta_f - theta_0) = (theta_i - theta_0) e^(-kt)"]
    D --> F["Approximate: (theta_i - theta_f)/t = k ((theta_i + theta_f)/2 - theta_0)"]
```

---

## Solar Constant and Temperature of the Sun

The **solar constant** ($S$) is the solar radiant energy received per unit area per unit time by a black surface held perpendicular to the Sun's rays at the mean distance of the Earth (in the absence of Earth's atmosphere):

![Solar radiation spectrum at the top of Earth's atmosphere and at sea level compared to a blackbody curve](assets/solar-spectrum.webp)
*Figure: Solar spectral irradiance above Earth's atmosphere and at sea level, closely matching an ideal blackbody spectrum.*

$$
S = 1340\text{ W/m}^2 = 1.937\text{ cal cm}^{-2}\text{min}^{-1}
$$

### Deriving the Sun's Surface Temperature

Let $R$ be the radius of the Sun, $T$ be its surface temperature, and $d$ be the mean distance between the Sun and the Earth (the radius of Earth's orbit). Treating the Sun as a blackbody with emissive power $E = \sigma T^4$:

1. Total energy emitted by the Sun per second across its surface area $4\pi R^2$:

$$
P_{\text{Sun}} = E \times 4\pi R^2 = \sigma T^4 (4\pi R^2)
$$

2. As this radiation spreads outward to distance $d$, it distributes uniformly over a giant sphere of surface area $4\pi d^2$. Therefore, the energy falling per unit area per second at Earth's orbit (the solar constant $S$) is:

$$
S = \frac{4\pi R^2 E}{4\pi d^2} = \frac{E R^2}{d^2} = \frac{\sigma T^4 R^2}{d^2}
$$

3. Solving for the Sun's surface temperature $T$:

$$
T = \left(\frac{S d^2}{\sigma R^2}\right)^{1/4}
$$

Substituting $S = 1340\text{ W/m}^2$, $d = 1.5 \times 10^{11}\text{ m}$, $R = 7 \times 10^8\text{ m}$, and $\sigma = 5.7 \times 10^{-8}\text{ W m}^{-2}\text{K}^{-4}$:

$$
T = \left(\frac{1340 \times (1.5 \times 10^{11})^2}{5.7 \times 10^{-8} \times (7 \times 10^8)^2}\right)^{1/4} = 5732\text{ K}
$$

---

## Spectral Energy Distribution and Wien's Displacement Law

A hot body does not emit radiation at just one wavelength; it emits a continuous spectrum from $\lambda = 0$ to $\lambda = \infty$, with different amounts of energy at different wavelengths. **Spectral emissive power** ($E_\lambda$) is the emissive power per unit wavelength range at wavelength $\lambda$:

![Blackbody spectral energy distribution curves at different temperatures showing Wien's displacement of the peak wavelength](assets/wiens-law.webp)
*Figure: Spectral energy distribution of a blackbody at different temperatures: as temperature increases, total emitted energy (area under the curve) grows and the peak wavelength shifts toward shorter wavelengths.*

$$
E_\lambda = \frac{dE}{d\lambda}
$$

Thus, $E_\lambda \, d\lambda$ is the emissive power between $\lambda$ and $\lambda + d\lambda$, and the **total area under the $E_\lambda$ vs $\lambda$ curve** equals the total emissive power:

$$
\text{Area} = \int_0^\infty E_\lambda \, d\lambda = E = e \sigma T^4
$$

These spectral energy distribution curves were measured experimentally by **Lummer and Pringsheim** and explained mathematically by **Planck**.

### Key Features of $E_\lambda$ vs $\lambda$ and $E_\nu$ vs $\nu$ Curves

When we plot $E_\lambda$ vs $\lambda$ for three temperatures $T_3 > T_2 > T_1$:
1. As wavelength increases, $E_\lambda$ first increases, reaches a peak at a characteristic wavelength $\lambda_m$, and then decreases.
2. As temperature increases ($T_3 > T_2 > T_1$), the peak wavelength shifts toward **shorter wavelengths** ($\lambda_{m3} < \lambda_{m2} < \lambda_{m1}$).
3. The height of the peak grows rapidly with temperature: $E_{\lambda,\max} \propto T^5$.
4. The area under the curve grows as $T^4$ ($\frac{A_1}{A_2} = \left(\frac{T_1}{T_2}\right)^4$).

Similarly, if we plot spectral emissive power against frequency ($E_\nu$ vs $\nu$) for $T_3 > T_2 > T_1$, the peak shifts toward **higher frequencies** ($\nu_3 > \nu_2 > \nu_1$) as temperature rises.

### Wien's Displacement Law

**Wien's displacement law** states that the wavelength $\lambda_m$ corresponding to maximum emission is inversely proportional to the absolute temperature $T$:

$$
\lambda_m \propto \frac{1}{T} \implies \lambda_m T = b
$$

where $b$ is **Wien's constant**:

$$
b = 2.89 \times 10^{-3}\text{ m}\cdot\text{K}
$$

For comparing different temperatures:

$$
\lambda_{m1} T_1 = \lambda_{m2} T_2 = \lambda_{m3} T_3 = b
$$

The dimensions of $b$ are simply length times temperature:

$$
[b] = [M^0 L^1 T^0 \theta^1]
$$

Using the wave relation $c = \nu_m \lambda_m$, the **frequency** at peak emission is directly proportional to temperature:

$$
\nu_m = \frac{c}{\lambda_m} = \left(\frac{c}{b}\right) T
$$

---

## Worked Examples

### Example 1: Percentage Increase in Emissive Power

**Problem:** If the temperature of an ideal blackbody is increased by $50\%$, what will be the percentage increase in the quantity of radiation emitted from its surface?

**Idea / Strategy:** Use Stefan's law $E \propto T^4$ to compare the new emissive power $E'$ with the initial emissive power $E$.

**Solution:**
Let the initial temperature be $T$. A $50\%$ increase gives the new temperature:

$$
T' = T + 0.5 T = 1.5 T = \frac{3}{2} T
$$

Since $E \propto T^4$:

$$
E' \propto (T')^4 = \left(\frac{3}{2}\right)^4 T^4 = \frac{81}{16} T^4 \approx 5 T^4
$$

(Note: $\frac{81}{16} = 5.0625$, which is commonly rounded to $5$ in quick exam estimates.)

Using $E' \approx 5E$:

$$
\text{Percentage increase} = \frac{E' - E}{E} \times 100\% = \frac{5 T^4 - T^4}{T^4} \times 100\% = 400\%
$$

*(Exact value without rounding: $406.25\%$.)*

---

### Example 2: Initial Net Rate of Heat Loss

**Problem:** A body of emissivity $e = \frac{1}{3}$ at $127^\circ\text{C}$ is kept in a room at $27^\circ\text{C}$. Calculate the initial rate of heat loss if the surface area of the body is $10\text{ cm}^2$. (Take $\sigma = 6 \times 10^{-8}\text{ W m}^{-2}\text{K}^{-4}$.)

**Idea / Strategy:** Convert both temperatures to Kelvin and the area to $\text{m}^2$, then apply the net radiation heat-loss formula $\frac{dQ}{dt} = e A \sigma (T_b^4 - T_s^4)$.

**Solution:**
1. Convert to SI units:
   - $T_b = 127 + 273 = 400\text{ K}$
   - $T_s = 27 + 273 = 300\text{ K}$
   - $A = 10\text{ cm}^2 = 10 \times 10^{-4}\text{ m}^2$
2. Substitute into the net heat-loss equation:

$$
\frac{dQ}{dt} = \frac{1}{3} \times (10 \times 10^{-4}) \times (6 \times 10^{-8}) \times \left[(400)^4 - (300)^4\right]
$$

$$
\frac{dQ}{dt} = 2 \times 10^{-11} \times 10^8 (256 - 81) = 2 \times 10^{-3} \times 175 = 350 \times 10^{-3}\text{ W} = 0.35\text{ W}
$$

---

### Example 3: Cooling Rate Ratio of Two Spheres

**Problem:** Two spheres of the same material and same initial temperature are kept in the same surroundings. If $r_2 = 2 r_1$, find the ratio of the rate of cooling of the first sphere to the second sphere (and vice versa).

**Idea / Strategy:** Express the rate of cooling $-\frac{d\theta}{dt} = \frac{e A \sigma (T_b^4 - T_s^4)}{m s}$ in terms of radius $r$ using $A = 4\pi r^2$ and $m = \rho \cdot \frac{4}{3}\pi r^3$.

**Solution:**
Since both spheres have the same material ($\rho$, $s$, $e$ are identical) and the same $T_b$ and $T_s$:

$$
\text{Rate of cooling} \propto \frac{A}{m} = \frac{4\pi r^2}{\rho \left(\frac{4}{3}\pi r^3\right)} \propto \frac{1}{r}
$$

Taking the ratio of sphere 1 to sphere 2:

$$
\frac{(\text{Rate of cooling})_1}{(\text{Rate of cooling})_2} = \frac{A_1 / m_1}{A_2 / m_2} = \frac{r_1^2}{r_2^2} \times \frac{r_2^3}{r_1^3} = \frac{r_2}{r_1} = \frac{2 r_1}{r_1} = \frac{2}{1}
$$

Therefore, $(\text{Rate of cooling})_2 : (\text{Rate of cooling})_1 = 1 : 2$. The smaller sphere cools twice as fast!

---

### Example 4: Cooling from $40^\circ\text{C}$ to $35^\circ\text{C}$ to $30^\circ\text{C}$ (Exact vs Approximate)

**Problem:** A body at $40^\circ\text{C}$ is kept in surroundings at a constant temperature of $20^\circ\text{C}$. Its temperature falls to $35^\circ\text{C}$ in $10\text{ minutes}$. Find how much more time it will take to reach $30^\circ\text{C}$.

**Idea / Strategy:** Solve first using the exact exponential form $(\theta_f - \theta_0) = (\theta_i - \theta_0) e^{-kt}$ to find $k$, then repeat using the approximate average-temperature formula to compare.

**Solution:**

**Method 1 (Exact Exponential Method):**
1. For the first interval ($40^\circ\text{C} \to 35^\circ\text{C}$ in $t_1 = 10\text{ min}$):

$$
(35 - 20) = (40 - 20) e^{-10k} \implies e^{-10k} = \frac{15}{20} = \frac{3}{4} \implies k = \frac{\ln(4/3)}{10}\text{ min}^{-1}
$$

2. For the next interval ($35^\circ\text{C} \to 30^\circ\text{C}$ in time $t$):

$$
(30 - 20) = (35 - 20) e^{-kt} \implies e^{-kt} = \frac{10}{15} = \frac{2}{3} \implies kt = \ln\left(\frac{3}{2}\right)
$$

3. Substitute $k$:

$$
\left(\frac{\ln(4/3)}{10}\right) t = \ln\left(\frac{3}{2}\right) \implies t = 10 \, \frac{\ln(3/2)}{\ln(4/3)} \approx 14.096\text{ min}
$$

**Method 2 (Approximate Average-Temperature Method):**
1. First interval ($40^\circ\text{C} \to 35^\circ\text{C}$): $\langle \theta \rangle = \frac{40 + 35}{2} = 37.5^\circ\text{C}$.

$$
\frac{35 - 40}{10} = -k(37.5 - 20) \implies -0.5 = -17.5 k \implies k = \frac{1}{35}\text{ min}^{-1}
$$

2. Second interval ($35^\circ\text{C} \to 30^\circ\text{C}$): $\langle \theta \rangle = \frac{35 + 30}{2} = 32.5^\circ\text{C}$.

$$
\frac{30 - 35}{t} = -k(32.5 - 20) = -\frac{12.5}{35}
$$

$$
t = \frac{5 \times 35}{12.5} = 14\text{ min}
$$

---

### Example 5: Heater Heating and Cooling Problems

**Problem A (Powered Heater):** A heater is connected to a $200\text{ W}$ power supply and kept in surroundings at $20^\circ\text{C}$. Its temperature becomes steady at $40^\circ\text{C}$.
1. Find the net rate of heat absorption by the heater at $35^\circ\text{C}$.
2. If the rate of temperature rise at $35^\circ\text{C}$ was $1^\circ\text{C/s}$, find the heat capacity of the heater.
3. With heat capacity $C = 50\text{ J/K}$, find the rate of temperature rise at $38^\circ\text{C}$.
4. After reaching steady state ($40^\circ\text{C}$), the heater is switched off. Find the rate of heat loss and rate of cooling just after switching off.
5. Write the temperature-time equation $T(t)$ after switching off and describe the $\ln(T - T_s)$ vs $t$ graph.
6. Find the time taken to cool from $40^\circ\text{C}$ to $25^\circ\text{C}$ after switching off.
7. Estimate the time taken to cool from $39.5^\circ\text{C}$ to $38.5^\circ\text{C}$ using the linear/average approximation.

**Idea / Strategy:** At steady state, power supplied equals heat loss rate $K(T_H - T_s)$, which gives the constant $K$. While powered, $\text{net absorption} = P_{\text{in}} - K(T - T_s) = C \frac{dT}{dt}$. After switching off, only cooling occurs.

**Solution:**
1. At steady state ($40^\circ\text{C}$), heat loss equals $200\text{ W}$:

$$
200 = K(40 - 20) \implies K = 10\text{ W/}^\circ\text{C}
$$

At $T_H = 35^\circ\text{C}$, the heat loss rate is $\left(\frac{dQ}{dt}\right)_{\text{loss}} = 10(35 - 20) = 150\text{ W}$.
Thus, the net rate of heat absorption is $200 - 150 = 50\text{ W}$.

2. Using $\text{Rate of absorption} = m s \frac{dT}{dt} = C \frac{dT}{dt}$:

$$
50 = C(1) \implies C = 50\text{ J/K}
$$

3. At $38^\circ\text{C}$, rate of emission $= 10(38 - 20) = 180\text{ W}$, so net absorption $= 200 - 180 = 20\text{ W}$.

$$
20 = 50 \frac{dT}{dt} \implies \frac{dT}{dt} = \frac{2}{5} = 0.4^\circ\text{C/s}
$$

4. Just after switching off at $40^\circ\text{C}$:
   - Rate of heat loss $= 10(40 - 20) = 200\text{ W}$.
   - Rate of cooling $= \frac{dQ/dt}{C} = \frac{200}{50} = 4^\circ\text{C/s}$.

5. After switching off, $\frac{dQ}{dt} = K(T - T_s) = -m s \frac{dT}{dt}$. Integrating from $T_0 = 40^\circ\text{C}$ at $t = 0$ to $T$ at time $t$:

$$
\int_{T_0}^{T} \frac{dT}{T - T_s} = -\frac{K}{m s} \int_0^t dt \implies \ln\left(\frac{T - T_s}{T_0 - T_s}\right) = -\frac{K}{m s} t
$$

$$
T = T_s + (T_0 - T_s) e^{-\frac{K}{m s} t} = 20 + 20 e^{-t/5}
$$

The graph of $\ln(T - T_s)$ vs $t$ is a straight line with negative slope $-\frac{K}{ms} = -0.2\text{ s}^{-1}$ and y-intercept $\ln(T_0 - T_s) = \ln(20)$.

6. For $T = 25^\circ\text{C}$:

$$
25 = 20 + (40 - 20) e^{-10t/50} \implies \frac{5}{20} = e^{-t/5} \implies e^{t/5} = 4 \implies t = 5 \ln 4\text{ s}
$$

7. Average temperature between $39.5^\circ\text{C}$ and $38.5^\circ\text{C}$ is $\langle T \rangle = 39^\circ\text{C}$.
   Rate of heat loss $= 10(39 - 20) = 190\text{ W}$.

$$
190 \cdot t = 50(39.5 - 38.5) \implies t = \frac{50}{190} = \frac{5}{19}\text{ s}
$$

**Problem B (Finding Room Temperature):** A liquid takes $30\text{ s}$ to cool from $80^\circ\text{C}$ to $70^\circ\text{C}$ and $70\text{ s}$ to cool from $60^\circ\text{C}$ to $50^\circ\text{C}$. Find the room temperature $\theta_0$.

**Idea / Strategy:** Apply the average-temperature method to both intervals and divide the two equations to eliminate $k$.

**Solution:**
- First case ($80^\circ\text{C} \to 70^\circ\text{C}$ in $30\text{ s}$):

$$
\frac{80 - 70}{30} = k\left(\frac{80 + 70}{2} - \theta_0\right) \implies \frac{1}{3} = k(75 - \theta_0)
$$

- Second case ($60^\circ\text{C} \to 50^\circ\text{C}$ in $70\text{ s}$):

$$
\frac{60 - 50}{70} = k\left(\frac{60 + 50}{2} - \theta_0\right) \implies \frac{1}{7} = k(55 - \theta_0)
$$

Dividing the first equation by the second:

$$
\frac{7}{3} = \frac{75 - \theta_0}{55 - \theta_0} \implies 385 - 7\theta_0 = 225 - 3\theta_0 \implies 4\theta_0 = 160 \implies \theta_0 = 40^\circ\text{C}
$$

---

### Example 6: Furnace Temperature from Wien's Displacement Law

**Problem:** The temperature of a furnace is $2000^\circ\text{C}$, and in its spectrum the maximum intensity is obtained at about $4000\text{ \AA}$. If the maximum intensity shifts to $2000\text{ \AA}$, calculate the new temperature of the furnace in $^\circ\text{C}$.

**Idea / Strategy:** Apply Wien's displacement law $\lambda_{m1} T_1 = \lambda_{m2} T_2$, making sure to convert the temperature to Kelvin first.

**Solution:**
1. Convert initial temperature to Kelvin:

$$T_1 = 2000 + 273 = 2273\text{ K}$$

2. Apply $\lambda_{m1} T_1 = \lambda_{m2} T_2$:

$$4000 \times 2273 = 2000 \times T_2 \implies T_2 = 2 \times 2273 = 4546\text{ K}$$

3. Convert back to Celsius:

$$\theta_2 = 4546 - 273 = 4273^\circ\text{C}$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Emissive power (blackbody) | $E = \sigma T^4$ | Power per unit area; $\text{W/m}^2$ ($\sigma = 5.67 \times 10^{-8}\text{ W m}^{-2}\text{K}^{-4}$, $[\sigma] = [M^1 L^0 T^{-3} \theta^{-4}]$) |
| Radiated power (general) | $P = e \sigma A T^4$ | $e = \text{emissivity}$ ($0 < e < 1$), $A = \text{area}$; $\text{W}$ |
| Total radiated energy | $Q = e \sigma A T^4 t$ | Total energy emitted in time $t$; $\text{J}$ |
| Net heat loss rate | $\frac{dQ}{dt} = e A \sigma (T_b^4 - T_s^4) = -m s \frac{dT_b}{dt}$ | Net power lost when $T_b > T_s$; $\text{W}$ |
| Newton's law of cooling | $\frac{d\theta}{dt} = -k(\theta - \theta_0)$ | $k = \frac{4 e \sigma \theta_0^3 A}{m s}$; valid for small $(\theta - \theta_0)$ |
| Exponential cooling | $\theta_f - \theta_0 = (\theta_i - \theta_0) e^{-kt}$ | Exact temperature at time $t$; $\ln(T - T_s)$ vs $t$ is linear with slope $-k$ |
| Average cooling method | $\frac{\theta_i - \theta_f}{t} = k\left(\frac{\theta_i + \theta_f}{2} - \theta_0\right)$ | Approximate rate over a small temperature drop |
| Solar constant | $S = \frac{\sigma T^4 R^2}{d^2}$ | $S = 1340\text{ W/m}^2 = 1.937\text{ cal cm}^{-2}\text{min}^{-1}$; gives $T_{\text{Sun}} = 5732\text{ K}$ |
| Spectral energy area | $\int_0^\infty E_\lambda \, d\lambda = e \sigma T^4$ | Total area under $E_\lambda$ vs $\lambda$ curve; peak height $\propto T^5$ |
| Wien's displacement law | $\lambda_m T = b$ | $b = 2.89 \times 10^{-3}\text{ m}\cdot\text{K}$, $[b] = [M^0 L^1 T^0 \theta^1]$; $\nu_m = \frac{c}{b} T$ |

---

## Common Mistakes and JEE Traps

1. **Plugging Celsius into Stefan's Law or Wien's Law**
   - **Wrong:** Saying that heating a blackbody from $27^\circ\text{C}$ to $54^\circ\text{C}$ increases $E$ by $2^4 = 16$ times, or using $\theta(^\circ\text{C})$ in $\lambda_m T = b$.
   - **Right:** Both $E = \sigma T^4$ and $\lambda_m T = b$ require **absolute temperature in Kelvin**. Going from $27^\circ\text{C}$ ($300\text{ K}$) to $54^\circ\text{C}$ ($327\text{ K}$) changes $E$ by $(327/300)^4$, not $2^4$.

2. **Confusing "Rate of Heat Loss" with "Rate of Cooling"**
   - **Wrong:** Assuming two spheres of the same material and area-to-volume properties have the same rate of cooling just because their $dQ/dt$ is the same.
   - **Right:** Rate of heat loss is $\frac{dQ}{dt} = e A \sigma (T_b^4 - T_s^4)$, whereas rate of cooling is $\frac{dT_b}{dt} = \frac{dQ/dt}{m s}$. Two bodies with different $m s$ cool at different rates even if they lose heat at the same rate.

3. **Using the Approximate Average Method When Exact Time Is Needed (or Vice Versa)**
   - **Wrong:** Treating $\frac{\theta_i - \theta_f}{t} = k(\langle \theta \rangle - \theta_0)$ as an exact identity for large temperature drops.
   - **Right:** The average-temperature formula is an approximation; for exact values (or when $\ln$ options appear), always use $(\theta_f - \theta_0) = (\theta_i - \theta_0) e^{-kt}$.

4. **Using $\lambda_m \propto T$ Instead of $\lambda_m \propto 1/T$**
   - **Wrong:** Thinking higher temperature means a longer peak wavelength.
   - **Right:** As $T$ increases, $\lambda_m$ **decreases** ($\lambda_m T = b$), while peak **frequency** $\nu_m$ **increases** ($\nu_m = \frac{c}{b} T$).

---

## Quick Check (Try It Yourself)

1. A blackbody is at $27^\circ\text{C}$ and has a surface area of $\frac{1}{5.67}\text{ m}^2$. Taking $\sigma = 5.67 \times 10^{-8}\text{ W m}^{-2}\text{K}^{-4}$, find the power emitted by it.

<details>
<summary>Show Answer & Explanation</summary>

Convert temperature to Kelvin: $T = 27 + 273 = 300\text{ K}$. For a blackbody, $e = 1$.

$$P = e \sigma A T^4 = 1 \times (5.67 \times 10^{-8}) \times \left(\frac{1}{5.67}\right) \times (300)^4$$

$$P = 10^{-8} \times 81 \times 10^8 = 81\text{ W}$$

</details>

2. Body $A$ has peak wavelength $\lambda_{mA} = 500\text{ \AA}$ and body $B$ has $\lambda_{mB} = 1000\text{ \AA}$. Assuming both are ideal blackbodies, find (a) the temperature ratio $T_A / T_B$ and (b) the ratio of their emissive powers $E_A / E_B$.

<details>
<summary>Show Answer & Explanation</summary>

(a) By Wien's displacement law, $\lambda_m T = b$:

$$\frac{T_A}{T_B} = \frac{\lambda_{mB}}{\lambda_{mA}} = \frac{1000\text{ \AA}}{500\text{ \AA}} = \frac{2}{1}$$

(b) By Stefan's law, $E = \sigma T^4$:

$$\frac{E_A}{E_B} = \frac{\sigma T_A^4}{\sigma T_B^4} = \left(\frac{T_A}{T_B}\right)^4 = \left(\frac{2}{1}\right)^4 = \frac{16}{1}$$

</details>

3. What are the dimensional formulas of Stefan's constant $\sigma$ and Wien's constant $b$?

<details>
<summary>Show Answer & Explanation</summary>

- From $\sigma = \frac{P}{A T^4}$: $[\sigma] = \frac{[M^1 L^2 T^{-3}]}{[L^2][\theta^4]} = [M^1 L^0 T^{-3} \theta^{-4}]$.
- From $b = \lambda_m T$: $[b] = [L^1][\theta^1] = [M^0 L^1 T^0 \theta^1]$.

</details>

