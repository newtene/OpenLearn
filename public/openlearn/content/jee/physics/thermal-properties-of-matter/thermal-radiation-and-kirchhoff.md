# Thermal Radiation, Blackbodies, Prevost Theory, and Kirchhoff's Law

## Introduction

Stand outside on a sunny afternoon and you feel the warmth of the Sun almost instantly even though $1.5 \times 10^{11}\text{ m}$ of empty vacuum separates the Sun from Earth. Neither conduction (which needs a solid or stationary medium) nor convection (which needs a moving fluid) can carry heat across empty space. Instead, energy arrives by **thermal radiation**: electromagnetic waves traveling at the speed of light ($3 \times 10^8\text{ m/s}$) without heating the intervening medium.

Think of standing near a campfire on a cold night. The air between you and the fire stays chilly, yet your face feels warm because the fire sends out invisible infrared waves along with visible light. Every object around you even an ice cube is constantly broadcasting and receiving these electromagnetic waves.

**Prerequisites:** Basic familiarity with heat energy ($Q$), temperature in kelvins ($T$), and the three modes of heat transfer (conduction, convection, and radiation).

### Key Properties of Thermal Radiation

Before we quantify how surfaces interact with radiation, keep these foundational facts in mind:

- **No medium required:** Thermal radiation travels freely through a vacuum.
- **Travels in straight lines:** Placing an opaque object in the path of thermal radiation casts a sharp shadow.
- **Obeys the inverse-square law:** Just like light, radiation intensity spreads out over larger spherical areas as distance increases.
- **Electromagnetic nature:** Thermal radiation shares the properties of light (including polarization) and differs only in wavelength and frequency thermal radiation typically has a longer wavelength than visible light.

---

## What Happens When Radiation Hits a Surface?

Imagine a beam of sunlight hitting a glass windowpane. Part of the light bounces off the front glass (reflection), part warms the glass slightly (absorption), and the rest passes straight through into the room (transmission). By conservation of energy, the total incident energy must be accounted for by these three fates.

Let $Q$ be the total radiant energy incident on a body's surface. It splits into three parts:

- $Q_r$: energy reflected by the surface
- $Q_a$: energy absorbed by the body
- $Q_t$: energy transmitted through the body

By energy conservation:

$$
Q = Q_r + Q_a + Q_t
$$

Dividing both sides by the total incident energy $Q$ gives the dimensionless coefficients:

$$
\frac{Q_r}{Q} + \frac{Q_a}{Q} + \frac{Q_t}{Q} = 1
$$

$$
r + a + t = 1
$$

Here, we define three surface coefficients (each unitless, lying between $0$ and $1$):

- **Reflection coefficient (reflectance),** $r = \frac{Q_r}{Q}$
- **Absorptive coefficient (absorptance),** $a = \frac{Q_a}{Q}$
- **Transmittive coefficient (transmittance),** $t = \frac{Q_t}{Q}$

When expressed as percentages, these are called **reflection power**, **absorption power**, and **transmission power**:

$$
\text{Reflection power} = \left(\frac{Q_r}{Q} \times 100\right)\%
$$

$$
\text{Absorption power} = \left(\frac{Q_a}{Q} \times 100\right)\%
$$

$$
\text{Transmission power} = \left(\frac{Q_t}{Q} \times 100\right)\%
$$

### Limiting Cases and Ideal Blackbodies

Real materials sit somewhere in the middle, but three idealized extremes help us build intuition:

![Diagram of a hollow cavity with a small opening acting as an approximate blackbody](assets/blackbody-cavity.webp)
*Figure: A hollow cavity with a tiny pinhole approximates an ideal blackbody: incident radiation entering the opening undergoes multiple internal reflections and is almost completely absorbed.*

| Idealized Surface | Coefficients | Physical Meaning |
|---|---|---|
| **Perfect reflector** | $r = 1$, $a = 0$, $t = 0$ | Bounces back 100% of incident radiation; absorbs nothing |
| **Ideal blackbody (ideal absorber)** | $a = 1$, $r = 0$, $t = 0$ | Absorbs 100% of all electromagnetic waves falling on it |
| **Perfect transmitter** | $t = 1$, $a = 0$, $r = 0$ | Lets 100% of incident radiation pass straight through |

Because a rough black surface reflects almost no visible light, it looks black to our eyes. That is why an object that absorbs all incident electromagnetic waves ($a = 1$) is called a **perfect blackbody** (or simply a **blackbody**). In practice, a hollow cavity with a tiny pinhole acts as a near-ideal blackbody: any radiation entering the pinhole bounces around inside and is almost completely absorbed before it can escape.

### Lampblack vs. Polished Silver in Sunlight

Consider two identical metal blocks placed side by side in bright sunlight. One block has a rough surface coated with **lampblack** (fine black soot), while the other has a highly **polished silver** surface. Thermometers inserted into the two blocks tell a dramatic story:

- **Lampblack-coated block:** Absorbs about $97\%$ of the incident radiant energy ($a \approx 0.97$) and reflects only about $3\%$. Its temperature rises **rapidly**.
- **Polished silver-coated block:** Absorbs only about $10\%$ of the incident radiant energy ($a \approx 0.10$) and reflects about $90\%$ like a mirror. Its temperature rises **slowly**.

This simple experiment shows that surface texture and finish not just what a material is made of underneath govern how much radiant energy a body absorbs.

---

## Prevost's Theory of Heat Energy Exchange

You might wonder: if you place a cold ice cube inside a warm room, does the ice cube emit any radiation at all, or does it only absorb heat from the room?

**Pierre Prevost** answered this with a clean, universal principle: **every body continuously emits as well as absorbs thermal radiation at all temperatures above absolute zero ($0\text{ K}$)**, and this two-way exchange continues indefinitely.

- **What controls emission?** The rate at which a body **emits** radiation depends on the nature of its surface and its **own temperature** ($T_b$).
- **What controls absorption?** The rate at which a body **absorbs** radiation depends on the nature of its surface and the **temperature of its surroundings** ($T_s$).

Whether the body heats up, cools down, or stays at the same temperature depends solely on the balance between these two continuous rates:

```mermaid
flowchart TD
    A["Body at temperature T_b in surroundings at T_s (both > 0 K)"] --> B{"Compare T_b and T_s"}
    B -->|"T_b < T_s (Cold body)"| C["Emission rate < Absorption rate"]
    C --> D["Net heat gained; T_b increases"]
    B -->|"T_b > T_s (Hot body)"| E["Emission rate > Absorption rate"]
    E --> F["Net heat lost; T_b decreases"]
    B -->|"T_b = T_s (Equilibrium)"| G["Emission rate = Absorption rate"]
    G --> H["No net heat exchange; T_b stays constant"]
```

### The Three Regimes of Exchange

1. **Heating ($T_b < T_s$):** A cold body in warmer surroundings radiates less energy per second than it absorbs from the surroundings. Net energy flows into the body, so its temperature $T_b$ rises.
2. **Cooling ($T_b > T_s$):** A hot body in cooler surroundings radiates more energy per second than it absorbs from the surroundings. Net energy flows out of the body, so its temperature $T_b$ falls.
3. **Thermal equilibrium ($T_b = T_s$):** Emission and absorption do not stop! Instead, the energy radiated per unit time equals the energy absorbed per unit time, so $T_b$ remains constant.

### Limiting Temperature of Prevost's Theory ($0\text{ K}$)

At **absolute zero ($0\text{ K}$)**, all atoms of a substance remain in their lowest energy (ground) state. Because no atomic transitions are available to release energy, emission of thermal radiation becomes impossible at $0\text{ K}$. Therefore, Prevost's theory of heat energy exchange does not apply at $0\text{ K}$, making $0\text{ K}$ the **limiting temperature** of Prevost's theory.

---

## Quantifying Absorption and Emission

To move from qualitative ideas to calculations, we need precise definitions for how strongly a surface absorbs and emits radiation.

### Absorptive Power ($a$)

The **absorptive power** (or absorptive coefficient) $a$ of a surface is the ratio of radiant energy absorbed ($Q_a$) to total radiant energy incident ($Q$) on it:

$$
a = \frac{Q_a}{Q}
$$

It is unitless. For any real surface, $0 < a < 1$, while for an ideal blackbody, $a = 1$.

### Emissive Power ($E$)

The **emissive power** $E$ of a surface at a given temperature is the amount of radiant heat energy emitted per unit surface area per unit time:

$$
E = \frac{\Delta Q}{\Delta t \, A}
$$

Its SI unit is $\text{J m}^{-2}\text{ s}^{-1}$, which is equivalent to $\text{W/m}^2$. Physically, $E$ is the total radiation intensity leaving the surface across all wavelengths.

### Spectral Emissive Power ($E_\lambda$)

A glowing hot object does not emit all its energy at a single wavelength; it spreads its radiation across a continuous spectrum from $\lambda = 0$ to $\lambda \to \infty$. To describe how much energy is emitted around a specific wavelength $\lambda$, we define **spectral emissive power** $E_\lambda$ as the emissive power per unit wavelength range:

![Graph of spectral radiance versus wavelength for blackbodies at different temperatures](assets/blackbody-spectrum.webp)
*Figure: Spectral energy distribution curves for an ideal blackbody at different temperatures, showing how emitted intensity varies continuously with wavelength.*

$$
E_\lambda = \frac{dE}{d\lambda}
$$

Thus, $E_\lambda \, d\lambda$ is the emissive power emitted in the narrow wavelength band between $\lambda$ and $\lambda + d\lambda$. Integrating across all wavelengths recovers the total emissive power $E$ (the area under the $E_\lambda$ versus $\lambda$ curve):

$$
E = \int_0^\infty E_\lambda \, d\lambda
$$

Similarly, the emissive power between any two wavelengths $\lambda_1$ and $\lambda_2$ is $\int_{\lambda_1}^{\lambda_2} E_\lambda \, d\lambda$.

### Emissivity ($e$)

Real surfaces emit less radiation than an ideal blackbody at the same temperature. **Emissivity** $e$ compares a real body's emissive power $E$ to the emissive power $E_0$ of an ideal blackbody at the exact same temperature $T$:

$$
e = \frac{E}{E_0}
$$

Emissivity is unitless and lies in the range $0 \le e \le 1$:

- $e = 1$ for an ideal blackbody (perfect emitter and absorber)
- $e = 0$ for a perfect reflector
- $0 < e < 1$ for real surfaces (for example, polished aluminium has $e \approx 0.05$, whereas soot/carbon black has $e \approx 0.95$)

---

## Kirchhoff's Law of Radiation

Why does a rough black surface both heat up faster in sunlight *and* cool down faster at night than a shiny metallic surface? **Kirchhoff's law** connects absorption and emission directly.

At a given temperature $T$, for all bodies, the ratio of their spectral emissive power ($e_\lambda$) to their spectral absorptive power ($a_\lambda$) at wavelength $\lambda$ is a constant and that constant equals the spectral emissive power ($E_\lambda$) of an ideal blackbody at the same temperature:

$$
\frac{e_\lambda}{a_\lambda} = E_\lambda = \text{constant (at fixed } T\text{)}
$$

For any two bodies $1$ and $2$ at the same temperature:

$$
\left(\frac{e_\lambda}{a_\lambda}\right)_1 = \left(\frac{e_\lambda}{a_\lambda}\right)_2 = E_\lambda
$$

Because $E_\lambda$ is fixed at a given temperature, it follows immediately that:

$$
e_\lambda \propto a_\lambda
$$

In words: **good absorbers are good emitters, and bad absorbers are bad emitters.** For a surface as a whole, Kirchhoff's law is often summarized by saying that its emissivity equals its absorptivity:

$$
e = a
$$

### Experimental Confirmation: Ritchie Apparatus and Leslie Container

Kirchhoff's law is confirmed experimentally using the **Ritchie apparatus**, whose main base is a **Leslie container** (a hollow metal cube or vessel filled with hot water so that all its faces stay at the same temperature, but each face has a different surface finish such as matte black paint versus polished metal).

![Visible-light and infrared thermal images comparing black-painted and polished aluminum faces of Leslie's cube](assets/leslies-cube.webp)
*Figure: Visible-light and infrared views of Leslie's cube at uniform temperature: the black-painted face emits thermal radiation strongly, whereas the polished metal face emits weakly.*

When the Leslie container radiates toward sensors, the blackened face (which is a good absorber) emits much more thermal radiation than the polished metallic face (which is a poor absorber), directly verifying that $e_\lambda \propto a_\lambda$ at the same temperature.

### Everyday Application: Why Deserts Have Hot Days and Cold Nights

Desert sand is rough and dark, making it a strong absorber of solar radiation ($a$ is high). During the day, when sunlight falls on the sand, it absorbs radiant energy rapidly and the desert becomes very hot. At night, by Kirchhoff's law, a good absorber is also a good emitter so the sand radiates its thermal energy away rapidly, making desert nights cold.

---

## Worked Examples

### Example 1: Energy Conservation for Incident Radiation

A glass plate receives $800\text{ J}$ of thermal radiation. It reflects $120\text{ J}$ and absorbs $200\text{ J}$, while the rest is transmitted through it. Find the reflection coefficient ($r$), absorptive coefficient ($a$), transmittive coefficient ($t$), and the transmission power in percent.

**Idea / Strategy:** Use energy conservation $Q = Q_r + Q_a + Q_t$ to find the transmitted energy $Q_t$, then divide each part by the total incident energy $Q$.

1. Calculate the transmitted energy $Q_t$:

$$
Q_t = Q - (Q_r + Q_a) = 800\text{ J} - (120\text{ J} + 200\text{ J}) = 480\text{ J}
$$

2. Compute the three dimensionless coefficients:

$$
r = \frac{Q_r}{Q} = \frac{120}{800} = 0.15
$$

$$
a = \frac{Q_a}{Q} = \frac{200}{800} = 0.25
$$

$$
t = \frac{Q_t}{Q} = \frac{480}{800} = 0.60
$$

3. Check that $r + a + t = 0.15 + 0.25 + 0.60 = 1.00$.

4. Convert the transmittive coefficient to transmission power:

$$
\text{Transmission power} = \left(\frac{Q_t}{Q} \times 100\right)\% = 60\%
$$

---

### Example 2: Emissive Power and Emissivity

A spherical metal body of surface area $0.05\text{ m}^2$ is maintained at temperature $T$. It radiates $450\text{ J}$ of thermal energy in $10\text{ s}$. If an ideal blackbody at the same temperature $T$ has an emissive power $E_0 = 1500\text{ W/m}^2$, find the emissive power $E$ and emissivity $e$ of the metal body.

**Idea / Strategy:** First compute emissive power from $E = \frac{\Delta Q}{\Delta t \, A}$, then compare it with the blackbody value $E_0$ using $e = \frac{E}{E_0}$.

1. Calculate the emissive power $E$:

$$
E = \frac{\Delta Q}{\Delta t \, A} = \frac{450\text{ J}}{(10\text{ s})(0.05\text{ m}^2)} = \frac{450}{0.5} = 900\text{ W/m}^2
$$

2. Calculate the emissivity $e$:

$$
e = \frac{E}{E_0} = \frac{900\text{ W/m}^2}{1500\text{ W/m}^2} = 0.60
$$

---

### Example 3: Applying Kirchhoff's Law Across Two Surfaces

At temperature $T$ and wavelength $\lambda$, a blackbody has spectral emissive power $E_\lambda = 4.0 \times 10^5\text{ W m}^{-3}$. At the same temperature and wavelength, Surface A has spectral absorptive power $a_{\lambda, A} = 0.80$, while Surface B has spectral emissive power $e_{\lambda, B} = 1.0 \times 10^5\text{ W m}^{-3}$. Find $e_{\lambda, A}$ and $a_{\lambda, B}$.

**Idea / Strategy:** By Kirchhoff's law, $\frac{e_\lambda}{a_\lambda} = E_\lambda$ holds for every body at the same temperature $T$ and wavelength $\lambda$.

1. For Surface A:

$$
\frac{e_{\lambda, A}}{a_{\lambda, A}} = E_\lambda \implies e_{\lambda, A} = a_{\lambda, A} E_\lambda = 0.80 \times (4.0 \times 10^5\text{ W m}^{-3}) = 3.2 \times 10^5\text{ W m}^{-3}
$$

2. For Surface B:

$$
\frac{e_{\lambda, B}}{a_{\lambda, B}} = E_\lambda \implies a_{\lambda, B} = \frac{e_{\lambda, B}}{E_\lambda} = \frac{1.0 \times 10^5\text{ W m}^{-3}}{4.0 \times 10^5\text{ W m}^{-3}} = 0.25
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Energy conservation | $Q = Q_r + Q_a + Q_t$ | Total incident radiation splits into reflected, absorbed, and transmitted parts ($\text{J}$) |
| Surface coefficients | $r + a + t = 1$ | $r = Q_r/Q$, $a = Q_a/Q$, $t = Q_t/Q$ (unitless) |
| Emissive power | $E = \frac{\Delta Q}{\Delta t \, A}$ | Radiant energy emitted per unit area per second ($\text{W/m}^2$ or $\text{J m}^{-2}\text{ s}^{-1}$) |
| Spectral emissive power | $E_\lambda = \frac{dE}{d\lambda}$, $E = \int_0^\infty E_\lambda \, d\lambda$ | Emissive power per unit wavelength ($\text{W/m}^3$) |
| Emissivity | $e = \frac{E}{E_0}$ | Ratio of body's emissive power to blackbody's at same $T$ ($0 \le e \le 1$, unitless) |
| Kirchhoff's law | $\frac{e_\lambda}{a_\lambda} = E_\lambda = \text{constant}$ | At fixed $T$, good absorbers are good emitters ($e = a$) |

---

## Common Mistakes and JEE Traps

1. **Thinking an object at thermal equilibrium ($T_b = T_s$) stops radiating:**
   - *Wrong:* "At thermal equilibrium, the body neither emits nor absorbs radiation."
   - *Right:* By Prevost's theory, emission and absorption continue at equal rates at every temperature above $0\text{ K}$; only the *net* heat exchange is zero.

2. **Confusing "black in visible light" with "ideal blackbody":**
   - *Wrong:* "Only black-painted objects can be blackbodies, and shiny objects absorb zero radiation."
   - *Right:* Lampblack absorbs about $97\%$ (not $100\%$), while polished silver still absorbs about $10\%$ of incident sunlight. An ideal blackbody ($a = 1$) absorbs *all* electromagnetic wavelengths, not just visible light.

3. **Comparing $e_\lambda$ and $a_\lambda$ at different temperatures:**
   - *Wrong:* "Since $e_\lambda / a_\lambda = E_\lambda$, the ratio is the same even if Body 1 is at $300\text{ K}$ and Body 2 is at $600\text{ K}$."
   - *Right:* Kirchhoff's law applies **at a given temperature**. Changing $T$ changes the blackbody spectral emissive power $E_\lambda$.

4. **Forgetting the $0\text{ K}$ limit of Prevost's theory:**
   - *Wrong:* "Bodies emit radiation even at $0\text{ K}$."
   - *Right:* At $0\text{ K}$, all atoms remain in the ground state, so emission is impossible; $0\text{ K}$ is the limiting temperature of Prevost's theory.

---

## Quick Check (Try It Yourself)

1. An opaque surface reflects $35\%$ of the radiant energy incident on it. What is its absorptive coefficient $a$?

<details>
<summary>Show Answer & Explanation</summary>

Since the surface is opaque, no radiation is transmitted, so $t = 0$. From energy conservation:

$$
r + a + t = 1
$$

With $r = 0.35$ and $t = 0$:

$$
a = 1 - 0.35 = 0.65
$$

</details>

2. A hot iron ball at $T_b = 500\text{ K}$ is placed inside an evacuated chamber whose walls are kept at $T_s = 300\text{ K}$. Does the ball absorb any radiation from the walls while it cools? Explain using Prevost's theory.

<details>
<summary>Show Answer & Explanation</summary>

**Yes.** According to Prevost's theory, every body above $0\text{ K}$ continuously emits and absorbs thermal radiation. The iron ball absorbs radiation from the $300\text{ K}$ walls, but because $T_b > T_s$, its rate of emission exceeds its rate of absorption, so it experiences a net loss of heat and cools down.

</details>

3. Two identical cubes are filled with boiling water at the same temperature: one cube is painted with lampblack and the other is polished silver. Which cube cools faster by radiation, and which law explains why?

<details>
<summary>Show Answer & Explanation</summary>

The **lampblack-painted cube** cools faster. Lampblack is a much better absorber of radiation ($\approx 97\%$) than polished silver ($\approx 10\%$). By **Kirchhoff's law** ($e_\lambda \propto a_\lambda$, or $e = a$), good absorbers are good emitters at the same temperature, so the lampblack surface radiates heat away faster.

</details>

