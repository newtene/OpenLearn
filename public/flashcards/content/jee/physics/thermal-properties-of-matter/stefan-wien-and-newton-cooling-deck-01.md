---
deckId: "jee-physics-thermal-properties-of-matter-stefan-wien-and-newton-cooling-deck-01"
lessonId: "jee-physics-thermal-properties-of-matter-stefan-wien-and-newton-cooling"
title: "Stefan-Boltzmann Law, Wien's Law, Solar Constant, and Newton Cooling Deck 1"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Flashcards covering thermal radiation, Prevost's theory, Stefan-Boltzmann law, emissive power, net heat loss, Newton's law of cooling, Wien's displacement law, and solar constant calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["thermal-radiation", "prevosts-theory", "heat-transfer"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** What is thermal radiation and how does it differ fundamentally from conduction and convection in terms of requiring a material medium?

**Hint:** Think about how energy from the Sun reaches the Earth through the vacuum of space.

**Solution:**
**Answer:** Thermal radiation is the emission of energy in the form of electromagnetic waves by all bodies at temperatures above absolute zero ($0\text{ K}$). Unlike conduction and convection, thermal radiation requires **no material medium** for its propagation and can travel through a vacuum at the speed of light.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["blackbody", "absorptivity", "radiation-coefficients"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** When radiant energy strikes a surface, it splits into reflected ($Q_r$), absorbed ($Q_a$), and transmitted ($Q_t$) components. State the energy conservation relation in terms of reflection ($r$), absorption ($a$), and transmission ($t$) coefficients, and define an ideal blackbody.

**Hint:** Divide the total incident energy equation by $Q$, and recall what happens to radiation falling on a perfect absorber.

**Solution:**
**Answer:** 
1. Energy conservation gives $Q = Q_r + Q_a + Q_t$, leading to $r + a + t = 1$, where $r = Q_r/Q$, $a = Q_a/Q$, and $t = Q_t/Q$.
2. An **ideal blackbody** is an idealized body that absorbs all electromagnetic radiation incident on it, meaning $a = 1$, $r = 0$, and $t = 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["prevosts-theory", "thermal-equilibrium", "emission-absorption"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Summarize Prevost's theory of heat exchange regarding how a body's temperature relative to its surroundings determines whether it warms up, cools down, or remains in thermal equilibrium.

**Hint:** Consider the continuous competition between emission and absorption rates at temperatures above absolute zero.

**Solution:**
**Answer:** 
1. Every body continuously emits and absorbs thermal radiation.
2. If body temperature $T_b > T_s$ (surroundings), emission exceeds absorption $\implies$ body cools down.
3. If $T_b < T_s$, absorption exceeds emission $\implies$ body warms up.
4. If $T_b = T_s$, emission equals absorption $\implies$ thermal equilibrium is maintained.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["stefan-boltzmann-law", "emissive-power", "blackbody-radiation"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** State the Stefan-Boltzmann law for an ideal blackbody emissive power $E$, and write the formula for total radiant power $P$ emitted by a real body of surface area $A$ and emissivity $e$.

**Hint:** Emissive power depends on the fourth power of absolute temperature.

**Solution:**
**Answer:** 
1. For an ideal blackbody ($e = 1$), emissive power $E = \sigma T^4$, where $\sigma$ is the Stefan-Boltzmann constant.
2. For a real surface with emissivity $e$ and area $A$, total radiant power is $P = e \sigma A T^4$, and total radiated energy in time $t$ is $Q = e \sigma A T^4 t$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** ["stefans-constant", "dimensional-analysis", "units"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Derive the dimensional formula and SI units of the Stefan-Boltzmann constant $\sigma$ starting from the power equation $P = \sigma A T^4$.

**Hint:** Express power as Energy/Time or use fundamental dimensions $[M^1 L^2 T^{-3}]$, area $[L^2]$, and temperature $[\theta^4]$.

**Solution:**
**Answer:** 
1. Rearrange $P = \sigma A T^4$ to get $\sigma = \frac{P}{A T^4}$.
2. Substitute dimensions: Power $[P] = [M^1 L^2 T^{-3}]$, Area $[A] = [L^2]$, Temperature $[T^4] = [\theta^4]$.
3. $[\sigma] = \frac{[M^1 L^2 T^{-3}]}{[L^2][\theta^4]} = [M^1 L^0 T^{-3} \theta^{-4}]$, with SI units $\text{W m}^{-2}\text{K}^{-4}$ or $\text{kg s}^{-3}\text{K}^{-4}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** ["emissive-power", "temperature-increase", "percentage-change"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** If the absolute temperature of an ideal blackbody is increased by $50\%$, calculate the exact percentage increase in its total emissive power.

**Hint:** Let initial temperature be $T$ and new temperature be $T' = 1.5 T = \frac{3}{2} T$. Use $E \propto T^4$.

**Solution:**
**Answer:** 
1. New temperature $T' = 1.5 T = \frac{3}{2} T$.
2. Since $E \propto T^4$, the new emissive power $E' = \left(\frac{3}{2}\right)^4 E = \frac{81}{16} E = 5.0625 E$.
3. Percentage increase = $\frac{E' - E}{E} \times 100\% = (5.0625 - 1) \times 100\% = 406.25\%$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["net-heat-loss", "rate-of-cooling", "thermal-radiation"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Write the general formula for the net rate of heat loss $\frac{dQ}{dt}$ of a body at temperature $T_b$ in surroundings at temperature $T_s$, and express the resulting rate of cooling $-\frac{dT_b}{dt}$ in terms of mass $m$ and specific heat capacity $s$.

**Hint:** Account for both emission to surroundings and absorption from surroundings, noting $\frac{dQ}{dt} = -ms \frac{dT_b}{dt}$.

**Solution:**
**Answer:** 
1. Net rate of heat loss: $\frac{dQ}{dt} = e A \sigma (T_b^4 - T_s^4)$.
2. Equating this to $-ms \frac{dT_b}{dt}$, the rate of cooling (fall in temperature per unit time) is:
$$-\frac{dT_b}{dt} = \frac{e A \sigma (T_b^4 - T_s^4)}{ms}$$

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["rate-of-cooling", "spherical-bodies", "mass-to-area-ratio"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Two solid spheres of the same material and same initial temperature are kept in identical surroundings. If the radius of the second sphere is $r_2 = 2 r_1$, find the ratio of the rate of cooling of the first sphere to the second sphere.

**Hint:** Express surface area $A$ and mass $m$ in terms of radius $r$ and density $\rho$, then evaluate $\frac{A}{m}$.

**Solution:**
**Answer:** 
1. Rate of cooling $-\frac{dT}{dt} = \frac{e A \sigma (T^4 - T_s^4)}{\rho V s} \propto \frac{A}{V} \propto \frac{4\pi r^2}{\frac{4}{3}\pi r^3} \propto \frac{1}{r}$.
2. Ratio for sphere 1 to sphere 2: $\frac{(\text{Rate})_1}{(\text{Rate})_2} = \frac{r_2}{r_1} = \frac{2 r_1}{r_1} = \frac{2}{1} \implies 2:1$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ["heat-loss-vs-cooling", "definitions", "thermal-properties"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** What is the precise physical difference between the "rate of heat loss" ($\frac{dQ}{dt}$, in Watts) and the "rate of cooling" ($-\frac{dT}{dt}$, in $\text{K/s}$) for a hot body?

**Hint:** Check how mass and specific heat capacity affect temperature drop for a given amount of heat lost.

**Solution:**
**Answer:** 
1. **Rate of heat loss** ($\frac{dQ}{dt}$) is the amount of thermal energy lost per second ($e A \sigma (T^4 - T_s^4)$).
2. **Rate of cooling** ($-\frac{dT}{dt}$) is the rate of temperature decrease, which equals $\frac{dQ/dt}{ms}$. A body with larger mass or specific heat capacity $ms$ has a lower rate of cooling even if its rate of heat loss is identical.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ["newtons-law-of-cooling", "conditions", "approximations"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** State the three strict physical conditions required for Newton's law of cooling to be valid as an approximation of Stefan's law.

**Hint:** Think about temperature difference magnitude, mode of heat transfer, and surrounding stability.

**Solution:**
**Answer:** 
1. The temperature difference between the body and its surroundings must be **small** ($\Delta \theta \ll \theta_0$).
2. The loss of heat from the body must occur by **radiation only** (no conduction/convection losses).
3. The **temperature of the surroundings** must remain strictly **constant** during the cooling process.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** ["newtons-law-of-cooling", "binomial-approximation", "derivation"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Starting from the exact net heat loss equation $\frac{dQ}{dt} = e A \sigma (\theta^4 - \theta_0^4)$, use the binomial approximation to derive Newton's law of cooling $\frac{d\theta}{dt} = -k(\theta - \theta_0)$.

**Hint:** Factor out $\theta_0^4$ and write $\theta = \theta_0 + \Delta \theta$ where $\frac{\Delta \theta}{\theta_0} \ll 1$.

**Solution:**
**Answer:** 
1. $\frac{dQ}{dt} = e A \sigma \theta_0^4 \left[\left(1 + \frac{\Delta \theta}{\theta_0}\right)^4 - 1\right]$.
2. Using $(1+x)^4 \approx 1 + 4x$ for small $x$, $\frac{dQ}{dt} \approx e A \sigma \theta_0^4 \left(1 + \frac{4\Delta\theta}{\theta_0} - 1\right) = 4 e A \sigma \theta_0^3 (\theta - \theta_0)$.
3. Substituting $\frac{dQ}{dt} = -ms \frac{d\theta}{dt}$ gives $\frac{d\theta}{dt} = -k(\theta - \theta_0)$ where $k = \frac{4e\sigma \theta_0^3 A}{ms}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["exponential-cooling", "temperature-time-relation", "calculus"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Write the exact exponential cooling formula $\theta_f(t)$ derived by integrating Newton's law of cooling, and describe the graphical representation of $\ln(\theta - \theta_0)$ versus time $t$.

**Hint:** Separate variables in $\frac{d\theta}{dt} = -k(\theta - \theta_0)$ and integrate from $\theta_i$ at $t=0$ to $\theta_f$ at time $t$.

**Solution:**
**Answer:** 
1. Exact exponential formula: $\theta_f - \theta_0 = (\theta_i - \theta_0) e^{-kt} \implies \theta_f = \theta_0 + (\theta_i - \theta_0) e^{-kt}$.
2. Taking natural logarithm: $\ln(\theta - \theta_0) = \ln(\theta_i - \theta_0) - kt$, which yields a **straight line** with a negative slope $-k$ and y-intercept $\ln(\theta_i - \theta_0)$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["newtons-law-of-cooling", "room-temperature", "average-method"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** A liquid takes $30\text{ s}$ to cool from $80^\circ\text{C}$ to $70^\circ\text{C}$ and $70\text{ s}$ to cool from $60^\circ\text{C}$ to $50^\circ\text{C}$ in the same room. Set up the average-temperature equations to find the room temperature $\theta_0$.

**Hint:** Use $\frac{\theta_i - \theta_f}{t} = k\left(\frac{\theta_i + \theta_f}{2} - \theta_0\right)$ for both intervals and divide them.

**Solution:**
**Answer:** 
1. Interval 1 ($80^\circ\text{C} \to 70^\circ\text{C}$, $30\text{ s}$): $\frac{10}{30} = k(75 - \theta_0) \implies \frac{1}{3} = k(75 - \theta_0)$.
2. Interval 2 ($60^\circ\text{C} \to 50^\circ\text{C}$, $70\text{ s}$): $\frac{10}{70} = k(55 - \theta_0) \implies \frac{1}{7} = k(55 - \theta_0)$.
3. Dividing equations: $\frac{7}{3} = \frac{75 - \theta_0}{55 - \theta_0} \implies 385 - 7\theta_0 = 225 - 3\theta_0 \implies 4\theta_0 = 160 \implies \theta_0 = 40^\circ\text{C}$.

---

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** ["solar-constant", "astronomical-radiation", "earth-orbit"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Define the **solar constant** ($S$), state its standard numerical value in SI units, and specify where this measurement is defined (e.g., relative to Earth's atmosphere).

**Hint:** Think about solar radiant energy falling per unit area per unit time perpendicular to sunrays at mean Earth distance.

**Solution:**
**Answer:** 
1. The solar constant is the solar radiant energy received per unit area per unit time by a black surface held perpendicular to the Sun's rays at the mean Earth-Sun distance, **in the absence of Earth's atmosphere**.
2. Standard value: $S = 1340\text{ W/m}^2 = 1.937\text{ cal cm}^{-2}\text{min}^{-1}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ["solar-constant", "sun-temperature", "derivation"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** State the formula relating the solar constant $S$, Sun radius $R$, Earth-Sun mean distance $d$, Stefan's constant $\sigma$, and Sun's surface temperature $T$.

**Hint:** Equate total sun emission $4\pi R^2 \sigma T^4$ distributed over a sphere of radius $d$ ($4\pi d^2$) to $S$.

**Solution:**
**Answer:** 
1. $S = \frac{4\pi R^2 (\sigma T^4)}{4\pi d^2} = \frac{\sigma T^4 R^2}{d^2}$.
2. Solving for surface temperature $T$:
$$T = \left(\frac{S d^2}{\sigma R^2}\right)^{1/4}$$
(yielding approximately $5732\text{ K}$).

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** ["spectral-emissive-power", "blackbody-spectrum", "lummer-pringsheim"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** What is **spectral emissive power** ($E_\lambda$), and what physical quantity does the total area under the $E_\lambda$ versus wavelength $\lambda$ curve represent?

**Hint:** $E_\lambda = \frac{dE}{d\lambda}$; integrate this across all wavelengths from $0$ to $\infty$.

**Solution:**
**Answer:** 
1. Spectral emissive power $E_\lambda = \frac{dE}{d\lambda}$ is the emissive power per unit wavelength interval at wavelength $\lambda$.
2. The total area under the $E_\lambda$ vs $\lambda$ curve represents the **total emissive power** $E$ of the body across all wavelengths:
$$\text{Area} = \int_0^\infty E_\lambda \, d\lambda = e \sigma T^4$$

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** ["spectral-distribution", "wiens-law", "temperature-shifts"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** Describe how the peak of the blackbody spectral energy distribution curve ($E_\lambda$ vs $\lambda$) shifts when the temperature of the blackbody is increased.

**Hint:** As temperature rises, does the peak shift toward shorter or longer wavelengths, and does the peak height increase or decrease?

**Solution:**
**Answer:** 
1. As temperature increases, the peak wavelength $\lambda_m$ shifts toward **shorter wavelengths** (leftward on the $\lambda$ axis).
2. The height of the peak increases rapidly ($E_{\lambda,\max} \propto T^5$), and the total area under the curve increases as $T^4$.

---

## Card 18
- **Type:** formula
- **Difficulty:** easy
- **Tags:** ["wiens-displacement-law", "wiens-constant", "peak-wavelength"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** State Wien's displacement law, give the standard value and units of Wien's constant $b$, and state its dimensional formula.

**Hint:** $\lambda_m T = b$; think about length multiplied by temperature.

**Solution:**
**Answer:** 
1. Wien's law: $\lambda_m T = b$ (product of peak wavelength and absolute temperature is constant).
2. Wien's constant $b = 2.89 \times 10^{-3}\text{ m}\cdot\text{K}$.
3. Dimensional formula: $[b] = [M^0 L^1 T^0 \theta^1]$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** ["wiens-displacement-law", "furnace-temperature", "wavelength-shift"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** A furnace is at $2000^\circ\text{C}$ and emits peak radiation at $4000\text{ \AA}$. If the peak emission shifts to $2000\text{ \AA}$, calculate the new furnace temperature in $^\circ\text{C}$.

**Hint:** Convert initial Celsius to Kelvin ($2000 + 273 = 2273\text{ K}$) and apply $\lambda_{m1} T_1 = \lambda_{m2} T_2$.

**Solution:**
**Answer:** 
1. $T_1 = 2000 + 273 = 2273\text{ K}$.
2. $\lambda_{m1} T_1 = \lambda_{m2} T_2 \implies 4000 \times 2273 = 2000 \times T_2$.
3. $T_2 = 2 \times 2273 = 4546\text{ K}$.
4. In Celsius: $\theta_2 = 4546 - 273 = 4273^\circ\text{C}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** ["quiz-review", "stefan-boltzmann", "newton-cooling"]
- **Source:** stefan-wien-and-newton-cooling.md

**Front:** A body cools from $80^\circ\text{C}$ to $60^\circ\text{C}$ in $10\text{ minutes}$ when the room temperature is $20^\circ\text{C}$. Using the linear average-temperature approximation, what is the temperature of the body after another $10\text{ minutes}$?

**Hint:** Find cooling constant $k$ using average temperature $\langle \theta \rangle = 70^\circ\text{C}$, then apply it to the second interval from $60^\circ\text{C}$ to $\theta_f$.

**Solution:**
**Answer:** 
1. First interval ($80^\circ\text{C} \to 60^\circ\text{C}$ in $10\text{ min}$): $\langle \theta \rangle = 70^\circ\text{C}$.
$$\frac{80 - 60}{10} = k(70 - 20) \implies 2 = 50 k \implies k = \frac{2}{50} = 0.04\text{ min}^{-1}$$
2. Second interval ($60^\circ\text{C} \to \theta_f$ in $10\text{ min}$): $\langle \theta \rangle = \frac{60 + \theta_f}{2}$.
$$\frac{60 - \theta_f}{10} = 0.04 \left(\frac{60 + \theta_f}{2} - 20\right) = 0.04 \left(\frac{\theta_f + 20}{2}\right) = 0.02(\theta_f + 20)$$
3. $60 - \theta_f = 0.2(\theta_f + 20) = 0.2\theta_f + 4 \implies 1.2\theta_f = 56 \implies \theta_f = \frac{56}{1.2} = \frac{140}{3} \approx 46.67^\circ\text{C}$.
