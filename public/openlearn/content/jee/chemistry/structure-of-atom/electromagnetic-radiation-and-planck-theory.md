# Electromagnetic Radiation and Planck Quantum Theory

## Introduction

Have you ever wondered why a piece of iron heated in a furnace glows dull red first, turns bright white as it gets hotter, and eventually shifts toward blue? Or how sunlight travels millions of kilometers through empty space to warm the Earth? To understand how atoms absorb and emit light and how modern quantum theory was born we first need to understand what light is and how it carries energy.

Think of throwing a stone into a still pond: ripples spread outward across the water surface, carrying energy without the water itself traveling across the pond. Light and other forms of radiation behave in a similar wave-like way, except they do not need water or air, or any material medium to travel. Yet, at the beginning of the twentieth century, scientists discovered that when matter emits or absorbs this radiation, the smooth wave picture breaks down and energy behaves like discrete packets.

Before diving in, it helps to be comfortable with basic scientific notation (powers of $10$), unit conversions (such as converting centimeters or nanometers to meters), and simple algebraic rearrangement.

## Electromagnetic Wave Theory

In 1870, James Maxwell proposed that when an electrically charged particle moves under acceleration, it produces alternating electric and magnetic fields that are transmitted through space as **electromagnetic waves** (or **electromagnetic radiations**).

### How Electromagnetic Waves Travel

Imagine two perpendicular sheets of paper intersecting along a straight line. As the wave moves forward along that line, the electric field oscillates up and down on one sheet, while the magnetic field oscillates side to side on the other.

![Diagram of an electromagnetic wave showing mutually perpendicular electric and magnetic fields](assets/em-wave-fields.webp)
*Figure: Oscillating electric and magnetic fields vibrate in mutually perpendicular planes, both perpendicular to the direction of wave propagation.*

- **Mutually perpendicular fields:** The oscillating electric and magnetic fields produced by an accelerating charged particle are perpendicular to each other, and both are perpendicular to the direction of wave propagation.
- **Identical wave properties:** Both the electric and magnetic field components have the same wavelength, frequency, speed, and amplitude, vibrating in two mutually perpendicular planes.
- **No medium required:** Unlike mechanical waves such as sound waves or water waves, electromagnetic waves do not require a material medium and can travel through a vacuum.
- **Constant speed in vacuum:** All electromagnetic waves travel in vacuum with the speed of light:

$$
c = 3 \times 10^8\text{ m s}^{-1}
$$

When electromagnetic waves enter a different medium, their speed changes.

### The Classical Energy Assumption and Its Failure

Classical electromagnetic wave theory assumed that the energy of an electromagnetic wave depends only on its **amplitude** (intensity or brightness) and not on its frequency or wavelength. Later experiments such as black body radiation proved this assumption wrong in several physical situations, paving the way for quantum theory.

## Wave Characteristics and Formulas

To describe any wave mathematically, we track how long each cycle is in space, how rapidly cycles repeat in time, and how tall the wave is.

### Wavelength ($\lambda$)

**Wavelength** ($\lambda$) is the distance between two nearest crests or two nearest troughs. Because wavelengths of radiation span from microscopic atomic scales to kilometers, several length units are commonly used:

| Unit | Symbol | Value in Meters |
| :--- | :--- | :--- |
| Angstrom | $\text{\AA}$ | $1\text{ \AA} = 10^{-10}\text{ m}$ |
| Picometer | $\text{pm}$ | $1\text{ pm} = 10^{-12}\text{ m}$ |
| Nanometer | $\text{nm}$ | $1\text{ nm} = 10^{-9}\text{ m}$ |
| Centimeter | $\text{cm}$ | $1\text{ cm} = 10^{-2}\text{ m}$ |

### Frequency ($\nu$) and Time Period ($T$)

**Frequency** ($\nu$) is the number of waves that pass through a given point in $1\text{ s}$. Its units are Hertz ($\text{Hz}$), $\text{s}^{-1}$, or cycles per second ($\text{cps}$), where:

$$
1\text{ Hz} = 1\text{ s}^{-1}
$$

**Time period** ($T$) is the time taken by one complete wave to pass through a point. Since $\nu$ waves pass in $1\text{ s}$, one wave takes:

$$
T = \frac{1}{\nu}\text{ s}
$$

### Velocity ($c$)

**Velocity** ($c$) is the distance covered by a wave in $1\text{ s}$. Because a wave travels a distance of one wavelength ($\lambda$) in one time period ($T$), its speed is:

$$
c = \frac{\lambda}{T} = \nu\lambda
$$

Rearranging for frequency gives:

$$
\nu = \frac{c}{\lambda}
$$

Since $c$ is constant for all electromagnetic waves in vacuum, frequency ($\nu$) is inversely proportional to wavelength ($\lambda$): shorter wavelengths correspond to higher frequencies.

### Wave Number ($\bar{\nu}$)

**Wave number** ($\bar{\nu}$) is the number of waves present per unit length. If one wave has length $\lambda\text{ m}$, then in $1\text{ m}$ there are $\frac{1}{\lambda}$ waves:

$$
\bar{\nu} = \frac{1}{\lambda}
$$

Wave number is commonly expressed in $\text{cm}^{-1}$ or $\text{m}^{-1}$, with the conversion:

$$
1\text{ cm}^{-1} = 100\text{ m}^{-1}
$$

Combining $\nu = \frac{c}{\lambda}$ with $\bar{\nu} = \frac{1}{\lambda}$ gives a direct link between frequency and wave number:

$$
\nu = c\bar{\nu}
$$

### Amplitude ($a$)

**Amplitude** ($a$) is the height of a crest or the depth of a trough half the vertical distance from the top of the wave to the bottom. For light, the amplitude determines the **intensity** or **brightness** of the beam.

## The Electromagnetic Spectrum

When different types of electromagnetic radiations are arranged in order of increasing or decreasing wavelength (or frequency), we obtain the **electromagnetic spectrum**.

![Chart of the electromagnetic spectrum showing regions by wavelength and frequency](assets/em-spectrum.webp)
*Figure: The electromagnetic spectrum arranged by wavelength and frequency, highlighting the narrow visible region.*

In order of **decreasing wavelength** (and therefore **increasing frequency**):

$$
\text{Radio waves} > \text{Microwaves} > \text{Infrared} > \text{Television waves} > \text{Visible} > \text{Ultraviolet} > \text{X-rays} > \gamma\text{-rays} > \text{Cosmic rays}
$$

The visible region is only a tiny fraction of the entire electromagnetic spectrum. White light spreads into a continuous spectrum of seven colors (**VIBGYOR**) spanning wavelengths from $3800\text{ \AA}$ (violet) to $7600\text{ \AA}$ (red), corresponding to frequencies from $7.50 \times 10^{14}\text{ Hz}$ (violet) down to $4 \times 10^{14}\text{ Hz}$ (red).

| Color | Wavelength Range ($\text{\AA}$) |
| :--- | :--- |
| Violet (V) | $3800 - 4300$ |
| Indigo (I) | $4300 - 4500$ |
| Blue (B) | $4500 - 4900$ |
| Green (G) | $4900 - 5500$ |
| Yellow (Y) | $5500 - 5900$ |
| Orange (O) | $5900 - 6500$ |
| Red (R) | $6500 - 7600$ |

## Black Body Radiation

An ideal body that is a perfect absorber and a perfect emitter of radiation is called a **black body**, and the radiation it emits is called **black body radiation**.

### What Happens When a Body Is Heated

When an iron rod is heated in a furnace, it first glows dull red and becomes progressively brighter red as the temperature rises. Heating it further makes the emitted light turn white and eventually blue at very high temperatures. Because red light has a lower frequency and blue light has a higher frequency, heating shifts the emitted radiation toward higher frequencies (shorter wavelengths).

### Wavelength–Intensity Curves and Classical Failure

Experiments show that the exact frequency or wavelength distribution of black body radiation depends only on temperature. At any fixed temperature:

![Black body radiation intensity versus wavelength curves at different temperatures compared with classical theory](content/jee/physics/thermal-properties-of-matter/assets/blackbody-spectrum.webp)
*Figure: Black body radiation curves at different temperatures showing the peak shifting to shorter wavelengths as temperature increases, alongside the classical Rayleigh–Jeans divergence.*

- As wavelength decreases, the intensity of emitted radiation rises, reaches a maximum peak at a particular wavelength, and then falls again with further decrease in wavelength.
- When the temperature increases from $T_1$ to a higher temperature $T_2$ ($T_2 > T_1$), the overall intensity increases and the peak shifts toward a shorter wavelength.

Classical wave theory could not explain this observed wavelength–intensity curve, because wave theory predicted that intensity would keep increasing indefinitely at shorter wavelengths rather than peaking and dropping off.

## Planck's Quantum Theory

In 1900–1901, Max Planck resolved the black body radiation puzzle by proposing **Planck's Quantum Theory**, which was later extended by Albert Einstein in 1905.

### Discrete Packets of Energy

Instead of viewing radiant energy as continuous, Planck proposed that atoms and molecules emit or absorb energy discontinuously in small, discrete packets called **quanta**. For light, these energy packets are called **photons**.

The energy $E$ of a single quantum is directly proportional to the frequency $\nu$ of the radiation:

$$
E = h\nu
$$

Using $\nu = \frac{c}{\lambda}$ and $\bar{\nu} = \frac{1}{\lambda}$, we can also write:

$$
E = h\nu = \frac{hc}{\lambda} = hc\bar{\nu}
$$

Here, $h$ is **Planck's constant**:

$$
h = 6.626 \times 10^{-34}\text{ J s}
$$

According to Planck's theory, the total energy emitted or absorbed by a body is always an integral multiple of a quantum:

$$
E = nh\nu \quad (n = 1, 2, 3, 4, \dots)
$$

This directly connects frequency to energy: cosmic rays, $\gamma$-rays, and X-rays have very high frequencies and therefore high energy, whereas microwaves and radio waves have low frequencies and low energy.

### Important Features of Photons

- A light source emits radiation in the form of photons that travel at the speed of light.
- The energy of a single photon is $E = h\nu = \frac{hc}{\lambda}$.
- All photons travel in vacuum with speed $c = 3 \times 10^8\text{ m s}^{-1}$. Their speed does not depend on their energy.
- When photons enter a different medium, their speed changes, **however their frequency remains the same**.
- Photons travel as waves, but they are emitted or absorbed as particles (with zero rest mass).

### Useful Electron-Volt Shortcut

In atomic problems, photon energy is often expressed in electron-volts ($\text{eV}$), where $1\text{ eV} = 1.602 \times 10^{-19}\text{ J}$. Substituting $h = 6.626 \times 10^{-34}\text{ J s}$ and $c = 3 \times 10^8\text{ m s}^{-1}$ into $E = \frac{hc}{\lambda}$ gives a fast shortcut:

$$
E\text{ (in eV)} \approx \frac{12400}{\lambda\text{ (in \AA)}} = \frac{1240}{\lambda\text{ (in nm)}}
$$

## Worked Examples

### Example 1: Finding Frequency from Wave Number

Calculate the frequency of electromagnetic radiation having a wave number of $10^4\text{ cm}^{-1}$.

**Idea / Strategy:** Use $\nu = c\bar{\nu}$, making sure the units of $c$ and $\bar{\nu}$ match (convert $c$ from $\text{m s}^{-1}$ to $\text{cm s}^{-1}$).

First, express the speed of light in centimeters per second:

$$
c = 3 \times 10^8\text{ m s}^{-1} = 3 \times 10^{10}\text{ cm s}^{-1}
$$

Now multiply by the wave number:

$$
\nu = c\bar{\nu} = (3 \times 10^{10}\text{ cm s}^{-1})(10^4\text{ cm}^{-1}) = 3 \times 10^{14}\text{ Hz}
$$

### Example 2: Finding the Meter Band of a Radio Station

A radio station radiates radio waves of frequency $20\text{ kHz}$. What is the meter band (wavelength in meters) of that radio station?

**Idea / Strategy:** Convert the frequency from $\text{kHz}$ to $\text{Hz}$ ($\text{s}^{-1}$) and apply $\lambda = \frac{c}{\nu}$.

Convert frequency to $\text{Hz}$:

$$
\nu = 20\text{ kHz} = 20 \times 10^3\text{ Hz} = 2 \times 10^4\text{ s}^{-1}
$$

Calculate the wavelength:

$$
\lambda = \frac{c}{\nu} = \frac{3 \times 10^8\text{ m s}^{-1}}{2 \times 10^4\text{ s}^{-1}} = 1.5 \times 10^4\text{ m}
$$

### Example 3: Energy per Quantum from Frequency

Calculate the energy per quantum of an electromagnetic radiation of frequency $400\text{ MHz}$.

**Idea / Strategy:** Convert megahertz ($\text{MHz}$) to $\text{Hz}$ ($1\text{ MHz} = 10^6\text{ Hz}$) and use $E = h\nu$.

Convert the frequency:

$$
\nu = 400\text{ MHz} = 400 \times 10^6\text{ s}^{-1} = 4 \times 10^8\text{ s}^{-1}
$$

Apply Planck's equation:

$$
E = h\nu = (6.626 \times 10^{-34}\text{ J s})(4 \times 10^8\text{ s}^{-1}) = 2.6504 \times 10^{-25}\text{ J/quantum}
$$

### Example 4: Energy per Quantum from Wavelength

Calculate the energy per quantum of an electromagnetic radiation of wavelength $662.6\text{ nm}$.

**Idea / Strategy:** Convert nanometers to meters ($1\text{ nm} = 10^{-9}\text{ m}$) and use $E = \frac{hc}{\lambda}$.

Convert wavelength to meters:

$$
\lambda = 662.6\text{ nm} = 662.6 \times 10^{-9}\text{ m}
$$

Substitute into $E = \frac{hc}{\lambda}$:

$$
E = \frac{(6.626 \times 10^{-34}\text{ J s})(3 \times 10^8\text{ m s}^{-1})}{662.6 \times 10^{-9}\text{ m}} = 3 \times 10^{-19}\text{ J/quantum}
$$

### Example 5: Wavelength from Photon Energy in $\text{eV}$

Calculate the wavelength (in $\text{\AA}$) of an electromagnetic radiation of energy $3.1\text{ eV/quantum}$.

**Idea / Strategy:** Use the electron-volt shortcut $E\text{ (eV)} \approx \frac{12400}{\lambda\text{ (\AA)}}$ to solve directly for $\lambda$ in Angstroms.

Rearranging the shortcut formula:

$$
\lambda\text{ (\AA)} \approx \frac{12400}{E\text{ (eV)}} = \frac{12400}{3.1} = 4000\text{ \AA}
$$

### Example 6: Number of Photons Emitted per Second by a Bulb

A bulb emits light of wavelength $4500\text{ \AA}$. The bulb is rated at $150\text{ W}$ and $8\%$ of the energy is emitted as light. How many photons are emitted by the bulb per second?

**Idea / Strategy:** First find the light energy emitted in $1\text{ s}$ using the bulb's power and efficiency. Then set $E_{\text{light}} = \frac{nhc}{\lambda}$ and solve for $n$.

A $150\text{ W}$ bulb emits $150\text{ J}$ of total energy per second. With $8\%$ efficiency, the energy emitted as light per second is:

$$
E_{\text{light}} = 150\text{ J} \times \frac{8}{100} = 12\text{ J}
$$

Convert the wavelength to meters:

$$
\lambda = 4500\text{ \AA} = 4500 \times 10^{-10}\text{ m}
$$

Using $E_{\text{light}} = \frac{nhc}{\lambda}$, solve for $n$:

$$
n = \frac{E_{\text{light}} \times \lambda}{h \times c} = \frac{12\text{ J} \times 4500 \times 10^{-10}\text{ m}}{6.626 \times 10^{-34}\text{ J s} \times 3 \times 10^8\text{ m s}^{-1}} \approx 2.717 \times 10^{19}\text{ photons s}^{-1}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Time period | $T = \frac{1}{\nu}$ | Time for one wave to pass ($\text{s}$) |
| Wave speed | $c = \nu\lambda$ | Speed in vacuum $= 3 \times 10^8\text{ m s}^{-1}$ |
| Wave number | $\bar{\nu} = \frac{1}{\lambda}$ | Waves per unit length ($\text{cm}^{-1}$ or $\text{m}^{-1}$) |
| Frequency–wave number | $\nu = c\bar{\nu}$ | Frequency in $\text{Hz}$ ($\text{s}^{-1}$) |
| Energy of one photon | $E = h\nu = \frac{hc}{\lambda} = hc\bar{\nu}$ | $h = 6.626 \times 10^{-34}\text{ J s}$; energy in $\text{J}$ |
| Total quantized energy | $E = nh\nu$ | $n = 1, 2, 3, \dots$ (number of quanta) |
| Photon energy shortcut | $E\text{ (eV)} \approx \frac{12400}{\lambda\text{ (\AA)}} = \frac{1240}{\lambda\text{ (nm)}}$ | Quick conversion between $\text{eV}$ and $\lambda$ |

## Common Mistakes and JEE Traps

1. **Mixing $\text{cm}^{-1}$ and $\text{m s}^{-1}$ in $\nu = c\bar{\nu}$:**
   - *Wrong:* Multiplying $c = 3 \times 10^8\text{ m s}^{-1}$ directly by $\bar{\nu} = 10^4\text{ cm}^{-1}$ to get $3 \times 10^{12}\text{ Hz}$.
   - *Right:* Convert $c$ to $3 \times 10^{10}\text{ cm s}^{-1}$ (or convert $\bar{\nu}$ to $10^6\text{ m}^{-1}$) first, giving $\nu = 3 \times 10^{14}\text{ Hz}$.

2. **Assuming photon frequency changes when light enters a new medium:**
   - *Wrong:* Thinking that because light slows down in glass or water, both $\lambda$ and $\nu$ change.
   - *Right:* Speed and wavelength change in a different medium, **but frequency ($\nu$) remains constant**.

3. **Confusing wave intensity (brightness) with photon energy:**
   - *Wrong:* Thinking a brighter beam of red light has higher-energy photons than a dim beam of blue light.
   - *Right:* Intensity depends on the number of photons (and classically on amplitude), whereas the energy of each individual photon depends only on frequency ($\nu$) or wavelength ($\lambda$).

4. **Forgetting efficiency when counting photons from a lamp:**
   - *Wrong:* Using the full $150\text{ W}$ ($150\text{ J s}^{-1}$) when only $8\%$ is emitted as light.
   - *Right:* Multiply power by efficiency first ($150 \times 0.08 = 12\text{ J s}^{-1}$) before dividing by the energy of one photon.

## Quick Check (Try It Yourself)

1. An electromagnetic wave has a wavelength of $500\text{ nm}$. Calculate its wave number in $\text{cm}^{-1}$.

<details>
<summary>Show Answer & Explanation</summary>

First convert $\lambda$ into centimeters:

$$
\lambda = 500\text{ nm} = 500 \times 10^{-9}\text{ m} = 5 \times 10^{-7}\text{ m} = 5 \times 10^{-5}\text{ cm}
$$

Now calculate the wave number:

$$
\bar{\nu} = \frac{1}{\lambda} = \frac{1}{5 \times 10^{-5}\text{ cm}} = 2 \times 10^4\text{ cm}^{-1}
$$

</details>

2. Arrange the following electromagnetic radiations in order of **increasing energy per photon**: X-rays, microwaves, visible light, radio waves.

<details>
<summary>Show Answer & Explanation</summary>

Energy per photon is $E = \frac{hc}{\lambda}$, so shorter wavelength means higher energy. In decreasing order of wavelength, the spectrum runs: Radio waves $>$ Microwaves $>$ Visible $>$ X-rays.

Therefore, in **increasing order of energy per photon**:

$$
\text{Radio waves} < \text{Microwaves} < \text{Visible light} < \text{X-rays}
$$

</details>

3. A monochromatic light source emits photons of wavelength $310\text{ nm}$. What is the approximate energy of a single photon in $\text{eV}$?

<details>
<summary>Show Answer & Explanation</summary>

Using the shortcut formula for wavelength in nanometers:

$$
E\text{ (eV)} \approx \frac{1240}{\lambda\text{ (nm)}} = \frac{1240}{310} = 4\text{ eV}
$$

</details>

