# Wave Motion and Types of Waves

## Introduction

Imagine dropping a pebble into a still pond or plucking a stretched guitar string. Within a fraction of a second, ripples race outward across the water, and sound reaches your ears yet the water itself does not flow to the edge of the pond, and the guitar string stays tied to the instrument. What actually travels from one place to another?

**A wave** is a disturbance that carries energy and momentum from one location to another without transporting matter. Understanding wave motion is the foundation for everything that follows in acoustics, optics, and modern physics from musical instruments and seismic tremors to radio signals and quantum mechanics.

**Prerequisites:** Basic familiarity with oscillatory motion (vibrations about a mean position), elasticity (restoring forces in solids and fluids), and fundamental SI units (metre, second, hertz).

---

## Characteristics of Wave Motion

Unlike a single particle, a wave is spread over a region of space without sharp, clear-cut boundaries, so we cannot pin it down to one exact point. Because no mass moves along with the wave, we describe waves using wave-specific quantities **amplitude**, **wavelength**, **frequency**, and **phase** which have no meaning for a point particle.

Every mechanical wave travelling through a medium shares three defining features:

1. **Local vibration without permanent displacement:** The particles of the medium execute relatively small vibrations about their mean (equilibrium) positions, but they are not permanently displaced in the direction of wave propagation.
2. **Sequential motion:** Each successive particle of the medium executes a motion quite similar to its predecessor, either along or perpendicular to the line of travel of the wave.
3. **Energy transfer without matter transfer:** During wave motion, only energy (and momentum) is transferred from one place to another not a portion of the medium itself.

### Dimensions of Wave Propagation

We can also classify waves by the number of dimensions in which they spread energy outward:

| Dimension | How Energy Propagates | Everyday Example |
| :--- | :--- | :--- |
| One-dimensional (1D) | Along a single line | Waves moving along a stretched string |
| Two-dimensional (2D) | Across a flat surface | Surface waves or ripples on water |
| Three-dimensional (3D) | Radially outward in all directions | Sound or light waves from a point source |

---

## Classification of Waves

Not all waves need a physical medium to travel. Depending on whether a medium is required and whether we are dealing with classical disturbances or quantum particles waves fall into three broad categories.

```mermaid
flowchart TD
    A[Waves] --> B[Mechanical / Elastic Waves]
    A --> C[Non-Mechanical / Electromagnetic Waves]
    A --> D[Matter Waves]
    B --> E[Transverse Waves]
    B --> F[Longitudinal Waves]
    C --> G[Always Transverse]
```

### Mechanical (Elastic) Waves

**Mechanical waves** require a material medium for their propagation. Both the **elasticity** and the **density** of the medium play a crucial role in how these waves travel, which is why mechanical waves are also called **elastic waves**. Familiar examples include waves on strings and springs, seismic waves, and sound waves.

### Non-Mechanical (Electromagnetic) Waves

**Non-mechanical waves** do not require any material medium and can propagate freely through a vacuum. All **electromagnetic waves (EMW)** including visible light, heat (infrared), radio waves, microwaves, X-rays, and $\gamma$-rays are non-mechanical.

### Matter Waves

Beyond mechanical and electromagnetic waves, **matter waves** represent the wavelike properties of particles and are governed by the laws of quantum physics.

---

## Transverse and Longitudinal Waves

Mechanical waves are divided into two types based on how the particles of the medium vibrate relative to the direction in which the wave travels.

### Transverse Waves

In a **transverse wave**, the particles of the medium vibrate **at right angles (perpendicular)** to the direction of wave motion (energy propagation). The disturbance travels as alternating **crests** (peaks above the mean position) and **troughs** (valleys below the mean position). Waves on stretched strings are always transverse.

### Longitudinal Waves

In a **longitudinal wave**, the particles of the medium vibrate **in the same direction (parallel)** to the direction of wave motion. Instead of crests and troughs, the disturbance travels as alternating **compressions** (regions where particles crowd together at higher pressure) and **rarefactions** (regions where particles spread apart at lower pressure). Because of these pressure variations, longitudinal waves are also called **pressure** or **compressional waves**. Waves on springs and sound waves in air are classic examples.

![Diagram of air molecules forming compressions and rarefactions in a longitudinal sound wave](assets/longitudinal-compressions-rarefactions.webp)
*Figure: Longitudinal sound wave propagating through air as alternating compressions (crowded molecules) and rarefactions (spread-out molecules).*

### Comparing Transverse and Longitudinal Waves

| Feature | Transverse Wave | Longitudinal Wave |
| :--- | :--- | :--- |
| Particle vibration direction | Perpendicular to wave motion | Parallel to wave motion |
| Propagates as | Crests and troughs | Compressions and rarefactions |
| Also known as | Shear wave (in solids) | Pressure or compressional wave |
| Examples | Waves on a stretched string, all EM waves | Sound waves in air/water, waves on a spring |

![Comparison of a transverse harmonic wave and a longitudinal harmonic wave showing wavelength and pressure regions](assets/transverse-vs-longitudinal-wave.webp)
*Figure: Comparison of particle displacement in a transverse wave versus a longitudinal wave, with wavelength $\lambda$ and high- and low-pressure regions marked.*

### Medium Elasticity and Wave Types

Whether a medium can support transverse or longitudinal waves depends directly on its elastic properties:

- **Non-mechanical waves:** All non-mechanical (electromagnetic) waves are **transverse**.
- **Fluids (gases and liquids):** Mechanical waves in gases and liquids are **always longitudinal** (for example, sound waves in air and water).
- **Solids:** Mechanical waves in solids can be **either transverse or longitudinal**, depending on how the solid is excited. Moreover, the speeds of transverse and longitudinal waves in the same solid are different.

---

## Basic Wave Quantities and Formulas

To describe a wave quantitatively, we connect how fast a particle vibrates in time with how far the wave pattern stretches in space.

### Time Period ($T$) and Frequency ($f$ or $n$)

Think of standing at one spot and watching crests pass by. The **time period** $T$ is the time taken for one complete vibration (one full cycle of the wave), measured in seconds ($\text{s}$).

The **wave frequency** $f$ (also written as $n$ or $\nu$) is the number of vibrations completed by the particles of the medium in one second, measured in hertz ($\text{Hz}$). Since one vibration takes $T$ seconds, the number of vibrations per second is its reciprocal:

$$
f = \frac{1}{T} \quad \text{and} \quad T = \frac{1}{f}
$$

An important physical fact: frequency $f$ and time period $T$ are characteristics of the **source** producing the wave and remain independent of the medium through which the wave travels.

### Wavelength ($\lambda$)

If you freeze the wave at a single instant, the pattern repeats itself in space. The **wavelength** $\lambda$ (measured in metres, $\text{m}$) is the distance travelled by the wave in one time period $T$. Equivalently, it is the distance between two successive crests or between two successive troughs.

![Transverse wave diagram illustrating crests, troughs, amplitude, and wavelength](assets/wave-characteristics.webp)
*Figure: Wave characteristics diagram showing crests, troughs, amplitude, and wavelength ($\lambda$) as the distance between successive crests.*

### Wave Velocity ($v$)

**Wave velocity** $v$ (or $c$, measured in $\text{m/s}$) is the distance travelled by the wave in one second. Since the wave travels a distance of one wavelength $\lambda$ in one time period $T$, its speed is distance divided by time:

$$
v = \frac{\lambda}{T}
$$

Substituting $f = \frac{1}{T}$ gives the fundamental wave speed relation:

$$
v = f \lambda
$$

When a wave passes from one medium into another, its frequency $f$ stays constant (set by the source), so its speed and wavelength change proportionally:

$$
\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}
$$

---

## Worked Examples

### Example 1: Why Fluids Lack Transverse Mechanical Waves and Strings Are Always Transverse

Explain why (a) transverse mechanical waves cannot be propagated in liquids and gases, while (b) waves on strings are always transverse.

**Idea / Strategy:** Connect the type of wave (transverse vs. longitudinal) to the restoring force the medium can provide under deformation (shear stress vs. compression/tension).

**Solution:**

1. **Part (a)   Liquids and gases:** To transmit a transverse mechanical wave, a medium must be elastic enough to provide a restoring force when acted upon by **shearing stress** (sideways sliding of layers). Liquids and gases simply flow when subjected to shearing stress; they cannot sustain shear stress to provide a restoring force. Therefore, liquids and gases cannot transmit transverse mechanical waves.
2. **Part (b)   Waves on strings:** Longitudinal waves are pressure waves that travel via compressions and rarefactions. A string is non-stretchable (inextensible in the sense of sustaining bulk compressions and rarefactions along its length), so compressions and rarefactions cannot be produced in it. Consequently, longitudinal waves cannot propagate along a string. Waves on a string are therefore always transverse and only when the string is under tension $T$, because if tension is zero, the wave speed $v = \sqrt{T / \mu} = 0$ and no transverse mechanical wave can propagate.

### Example 2: Finding Wavelength and Time Period from Frequency and Speed

A sound wave of frequency $660\text{ Hz}$ travels through air at a speed of $330\text{ m/s}$. Find (a) the time period of vibration of the air particles, and (b) the wavelength of the sound wave. If this wave enters water where its speed becomes $1485\text{ m/s}$, what is its new wavelength?

**Idea / Strategy:** Use $T = 1/f$ for the time period, $v = f\lambda$ for the wavelength in air, and keep $f$ constant when the wave enters water to find the new wavelength.

**Solution:**

1. **Time period in air:** Using $T = \frac{1}{f}$ with $f = 660\text{ Hz}$:

$$
T = \frac{1}{660}\text{ s} \approx 1.52 \times 10^{-3}\text{ s}
$$

2. **Wavelength in air:** Rearranging $v = f\lambda$ gives $\lambda = \frac{v}{f}$:

$$
\lambda = \frac{330}{660} = 0.5\text{ m}
$$

3. **Wavelength in water:** When a wave crosses from air into water, its frequency remains $f = 660\text{ Hz}$. Using $\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$ (or directly $\lambda_2 = \frac{v_2}{f}$):

$$
\lambda_2 = \frac{1485}{660} = 2.25\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Frequency | $f = \frac{1}{T}$ | Vibrations per second ($\text{Hz}$ or $\text{s}^{-1}$); set by the source |
| Time period | $T = \frac{1}{f}$ | Time for one complete vibration ($\text{s}$) |
| Wave velocity | $v = f\lambda$ | Distance travelled per second ($\text{m/s}$) |
| Medium change relation | $\frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}$ | Ratio of speeds equals ratio of wavelengths at constant $f$ |
| Transverse speed on string | $v = \sqrt{\frac{T}{\mu}}$ | Speed in terms of string tension $T$ ($\text{N}$) and linear mass density $\mu$ ($\text{kg/m}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Thinking particles of the medium travel forward with the wave | Particles only vibrate about their mean positions; only energy and momentum travel forward |
| Assuming frequency $f$ changes when a wave enters a new medium | Frequency $f$ is fixed by the source; speed $v$ and wavelength $\lambda$ change together so $v/f = \lambda$ |
| Assuming sound waves in solids must be longitudinal only | Solids support both longitudinal and transverse mechanical waves, travelling at different speeds |
| Thinking a slack string ($T = 0$) can carry a transverse wave | A string requires tension $T > 0$ to provide a restoring force; at $T = 0$, $v = \sqrt{T/\mu} = 0$ |

---

## Quick Check (Try It Yourself)

1. A wave travels through a medium. Do the particles of the medium move permanently from the source to the detector? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

No. In wave motion, the particles of the medium only execute small vibrations about their mean positions. Only energy and momentum are transferred from the source to the detector, without any net transport of matter.

</details>

2. Classify each of the following as **transverse** or **longitudinal**: (a) light waves in vacuum, (b) sound waves in air, (c) waves on a taut guitar string.

<details>
<summary>Show Answer & Explanation</summary>

- (a) **Light waves in vacuum:** Transverse (all non-mechanical / electromagnetic waves are transverse).
- (b) **Sound waves in air:** Longitudinal (mechanical waves in gases and liquids are always longitudinal).
- (c) **Waves on a taut guitar string:** Transverse (waves on strings under tension are always transverse).

</details>

3. A wave of frequency $500\text{ Hz}$ has a wavelength of $0.6\text{ m}$. Calculate its wave speed and time period.

<details>
<summary>Show Answer & Explanation</summary>

Using $v = f\lambda$:

$$
v = 500 \times 0.6 = 300\text{ m/s}
$$

Using $T = \frac{1}{f}$:

$$
T = \frac{1}{500} = 0.002\text{ s}
$$

</details>

