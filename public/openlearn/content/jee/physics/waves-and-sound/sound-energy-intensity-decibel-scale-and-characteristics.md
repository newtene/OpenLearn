## Introduction

Imagine standing near a concert speaker: the air in front of the speaker literally vibrates, pushing against your eardrums and transferring energy from the speaker to your ears. That transfer of energy is why a loud explosion can rattle windows miles away, while a soft whisper barely reaches across a quiet room. Yet energy alone does not tell the whole story your ear can also tell whether a sound is high-pitched like a mosquito or low-pitched like a lion, and whether a note is played on a sitar or a veena even at the exact same volume and pitch.

Before diving in, you only need to know the basic equation of a plane progressive wave, $y = A\sin(\omega t - kx)$, along with wave speed $v = \omega / k$ and the relation between pressure amplitude and displacement amplitude in a sound wave, $p_0 = \rho v A \omega$.

In this lesson, you will learn how to quantify the energy, power, and intensity of a sound wave, how intensity drops with distance from a point source, how the decibel scale compresses huge intensity ranges into manageable numbers, and how loudness, pitch, and quality (timbre) define what we actually hear.

## Energy Density and Power Transmitted by a Wave

When a progressive wave travels through a medium, the particles of the medium do not travel along with the wave instead, they oscillate back and forth about their mean positions, carrying both kinetic energy and potential energy forward.

Consider a plane progressive wave propagating along the positive $x$-axis with velocity $v$ across a cross-sectional area $S$ in a medium of density $\rho$:

$$
y = A\sin(\omega t - kx)
$$

Differentiating with respect to time $t$ gives the instantaneous particle velocity $v_{\text{pa}}$:

$$
v_{\text{pa}} = \frac{dy}{dt} = A\omega \cos(\omega t - kx)
$$

An element of the medium of thickness $dx$ and cross-sectional area $S$ has volume $dV = S\,dx$ and mass $dm = \rho S\,dx$. Therefore, the kinetic energy per unit volume of the wave is:

$$
\text{KE per unit volume} = \frac{1}{2}\rho \left(\frac{dy}{dt}\right)^2 = \frac{1}{2}\rho A^2 \omega^2 \cos^2(\omega t - kx)
$$

Because a harmonic oscillator swaps energy back and forth between kinetic and potential forms, the maximum kinetic energy equals the maximum potential energy and equals the total mechanical energy $E$, i.e., $(\text{KE})_{\max} = (\text{PE})_{\max} = E$. Setting $\cos^2(\omega t - kx) = 1$ gives the total energy per unit volume, known as the **energy density** $U$:

$$
U = \frac{1}{2}\rho A^2 \omega^2
$$

Thus, the total energy $\Delta E$ contained in a cylindrical volume $\Delta V = S\Delta x$ of the medium is:

$$
\Delta E = U \Delta V = \frac{1}{2}\rho A^2 \omega^2 S \Delta x
$$

Since the wave advances a distance $\Delta x$ in time $\Delta t$ at wave speed $v = \frac{\Delta x}{\Delta t}$, the **power** $P$ (the rate of energy transmission across area $S$) is:

$$
P = \frac{\Delta E}{\Delta t} = \frac{1}{2}\rho v \omega^2 A^2 S
$$

For a **vibrating string**, $\rho S$ represents the mass per unit length $m$ of the string, so the power transmitted along the string takes the compact form:

$$
P = \frac{1}{2} m v \omega^2 A^2
$$

## Sound Intensity and Its Dependence on Amplitude and Pressure

Power tells you the total energy crossing an entire surface per second, while **intensity** $I$ tells you how concentrated that power is it is the average energy transmitted per unit normal area per second (power per unit area).

Dividing the power $P$ by the cross-sectional area $S$ gives the intensity $I$ in terms of the displacement amplitude $A$:

$$
I = \frac{\Delta E}{S \Delta t} = \frac{P}{S} = \frac{1}{2}\rho v \omega^2 A^2
$$

Notice that comparing $I = \frac{\Delta E}{S\Delta t}$ with $U = \frac{\Delta E}{S\Delta L}$ (where $\Delta V = S\Delta L$ and $\frac{\Delta L}{\Delta t} = v$) gives a simple relationship between intensity (energy flux) and energy density:

$$
\frac{I}{U} = \frac{\Delta E}{S\Delta t} \times \frac{S\Delta L}{\Delta E} = v \implies I = Uv
$$

In other words, intensity equals energy density multiplied by wave velocity.

Because sound is a pressure wave as well as a displacement wave, it is often more convenient to express intensity in terms of the **pressure amplitude** $p_0$. Using $p_0 = \rho v A \omega$, we substitute $A = \frac{p_0}{\rho v \omega}$ into the intensity formula:

$$
I = \frac{1}{2} \left(\frac{p_0}{\rho v \omega}\right)^2 \rho v \omega^2 = \frac{p_0^2}{2\rho v}
$$

For a given source and medium (so $\rho$, $v$, and $\omega$ are fixed), intensity is directly proportional to the square of the displacement amplitude and the square of the pressure amplitude:

$$
I \propto A^2 \quad \text{and} \quad I \propto p_0^2
$$

Doubling the amplitude of a sound wave therefore quadruples the intensity it carries.

### Spherical Wave Attenuation: Inverse-Square Law

When an isotropic point source emits sound uniformly in all directions with constant power $P$, that same power spreads out over larger and larger spherical shells as the distance $r$ from the source increases. Because the surface area of a sphere of radius $r$ is $S = 4\pi r^2$, the intensity at distance $r$ is:

![Diagram illustrating the inverse-square law for radiation spreading radially from a point source S through spherical surface areas at increasing radii.](assets/inverse-square-law.webp)
*Figure: Power emitted by an isotropic point source S spreads over spherical surfaces whose area grows as r^2, causing intensity to fall as 1/r^2.*

$$
I = \frac{P}{S} = \frac{P}{4\pi r^2}
$$

Since $P$ is constant for the source and $I \propto A^2$ in a given medium, we get:

$$
I \propto \frac{1}{r^2} \quad \text{and} \quad A^2 \propto \frac{1}{r^2} \implies A \propto \frac{1}{r}
$$

If you double your distance from a point source, the wave amplitude drops to half, and the sound intensity drops to one-fourth.

## The Decibel Scale and Loudness

The human ear is sensitive to an astonishingly wide range of sound intensities from the faintest audible sound at $I_0 = 10^{-12}\text{ W/m}^2$ (the **threshold of human hearing**) all the way up to $1\text{ W/m}^2$ (the **threshold of pain**), a factor of $10^{12}$! Working with numbers spanning twelve orders of magnitude is inconvenient, so instead of specifying intensity directly in $\text{W/m}^2$, we use a logarithmic scale called the **sound level** ($SL$ or $L$), measured in **decibels (dB)**:

$$
L = 10 \log_{10}\left(\frac{I}{I_0}\right)\text{ dB}
$$

where $I_0 = 10^{-12}\text{ W/m}^2$.

- At the threshold of hearing ($I = I_0 = 10^{-12}\text{ W/m}^2$), $L = 10 \log_{10}(1) = 0\text{ dB}$.
- At the threshold of pain ($I = 1\text{ W/m}^2$), $L = 10 \log_{10}(10^{12}) = 120\text{ dB}$.

We also use decibels as a relative measure to compare two sounds of intensities $I_1$ and $I_2$:

$$
SL_1 - SL_2 = 10 \log_{10}\left(\frac{I_1}{I_0}\right) - 10 \log_{10}\left(\frac{I_2}{I_0}\right) = 10 \log_{10}\left(\frac{I_1}{I_2}\right)
$$

For example, if one sound has twice the intensity of another ($I_1 / I_2 = 2$), their sound levels differ by $10 \log_{10}(2) \approx 3\text{ dB}$. Keep in mind that a **ratio** of two intensities corresponds to a **difference** in their sound levels, not a ratio of sound levels.

## Three Characteristics of Sound

Our ears distinguish one sound from another using three subjective characteristics loudness, pitch, and quality each tied to a distinct physical property of the sound wave.

### Loudness

**Loudness** is the sensation received by the ear due to the intensity of sound:

$$
L \propto \log_{10} I
$$

A greater amplitude of vibration produces a greater intensity ($I \propto A^2$), resulting in a louder sound (as in a shout), while a smaller intensity produces a softer sound. On the decibel scale, loudness is quantified by $L = 10 \log_{10}(I/I_0)\text{ dB}$ with $I_0 = 10^{-12}\text{ W/m}^2$.

### Pitch

**Pitch** is the sensation received by the ear due to frequency, and it is the characteristic that distinguishes a **shrill** (or sharp) sound from a **grave** (or flat) sound. Higher frequency produces a higher pitch and a shriller sound.

Two classic comparisons illustrate the difference between pitch and loudness:

- The buzzing of a bee or humming of a mosquito has a **high pitch** (high frequency) but **low loudness**, whereas the roar of a lion has **large loudness** (high intensity) but **low pitch** (low frequency).
- Due to more harmonics, the pitch of a female voice is usually higher than that of a male voice.

### Quality (or Timbre)

**Quality** (also called **timbre**) is the sensation received by the ear due to the **waveform** of the sound. Even if two sounds have the exact same intensity (loudness) and the exact same fundamental frequency (pitch), they produce different sensations in the ear if their waveforms differ.

![Comparison of four periodic waveforms sine, square, triangle, and sawtooth having the same fundamental frequency and phase.](content/jee/physics/alternating-current/assets/ac-waveforms.webp)
*Figure: Different waveforms sharing the same fundamental frequency and amplitude produce distinct sound qualities (timbres) due to their different overtone content.*

Because the shape of a waveform depends on the **overtones** (harmonics) present, the quality of a sound depends on the number of overtones present and their relative intensities. (The dependence of quality on phase is controversial.)

In everyday life, quality explains why:

- You can recognize a person by listening to their voice without seeing them, because each voice has a definite quality.
- The same musical note played on a sitar and a veena at the same loudness produces different sensations on the ear.
- It can be difficult to recognize someone's voice over a telephone or tape recording when the transmission distorts or drops overtones, resulting in poor sound quality.

| Characteristic | Physical Quantity It Depends On | What It Distinguishes | Everyday Example |
| :--- | :--- | :--- | :--- |
| Loudness | Intensity $I$ ($L \propto \log_{10} I$) | Loud vs. soft sound | Roar of a lion (loud) vs. whisper (soft) |
| Pitch | Frequency $f$ | Shrill (sharp) vs. grave (flat) sound | Buzzing bee (high pitch) vs. lion roar (low pitch) |
| Quality (Timbre) | Waveform (number and relative intensities of overtones/harmonics) | Different voices or instruments at the same pitch and loudness | Sitar vs. veena playing the same note |

## Worked Examples

### Example 1: Radio Speaker Power Increase in Decibels

The power of sound from the speaker of a radio is $20\text{ mW}$. By turning the volume control knob, the power of sound is increased to $400\text{ mW}$. What is the power increase in $\text{dB}$ compared to the original power?

**Idea / Strategy:** For a fixed speaker and listener position, intensity $I$ is directly proportional to the transmitted power $P$, so the intensity ratio $\frac{I_2}{I_1}$ equals the power ratio $\frac{P_2}{P_1}$. Use the relative sound level formula $\Delta SL = 10\log_{10}\left(\frac{I_2}{I_1}\right)$.

Given $P_1 = 20\text{ mW}$ and $P_2 = 400\text{ mW}$:

$$
\Delta SL = SL_2 - SL_1 = 10 \log_{10}\left(\frac{I_2}{I_1}\right) = 10 \log_{10}\left(\frac{P_2}{P_1}\right)
$$

Substitute the power values:

$$
\Delta SL = 10 \log_{10}\left(\frac{400}{20}\right) = 10 \log_{10}(20)
$$

Since $\log_{10}(20) = \log_{10}(2 \times 10) = \log_{10}(2) + 1 \approx 0.301 + 1 = 1.301$:

$$
\Delta SL \approx 10 \times 1.301 \approx 13\text{ dB}
$$

The power increase is approximately $13\text{ dB}$.

### Example 2: Comparing Intensities of an 80 dB Sound and a 20 dB Whisper

How much more intense is an $80\text{ dB}$ sound than a $20\text{ dB}$ whisper?

**Idea / Strategy:** A difference in decibel levels corresponds to a ratio of intensities via $SL_2 - SL_1 = 10\log_{10}\left(\frac{I_2}{I_1}\right)$. Solve for $\frac{I_2}{I_1}$.

Let $SL_2 = 80\text{ dB}$ and $SL_1 = 20\text{ dB}$:

$$
SL_2 - SL_1 = 10 \log_{10}\left(\frac{I_2}{I_1}\right)
$$

$$
80 - 20 = 10 \log_{10}\left(\frac{I_2}{I_1}\right)
$$

$$
60 = 10 \log_{10}\left(\frac{I_2}{I_1}\right) \implies \log_{10}\left(\frac{I_2}{I_1}\right) = 6
$$

Converting from logarithmic form to exponential form:

$$
\frac{I_2}{I_1} = 10^6
$$

An $80\text{ dB}$ sound is $10^6$ (one million) times more intense than a $20\text{ dB}$ whisper.

### Example 3: Intensity and Electromagnetic Fields from a Point Source

An observer is at a distance of $1\text{ m}$ from a point light source whose power output is $1\text{ kW}$. Calculate the magnitude of the electric and magnetic fields assuming that the source is monochromatic, radiates uniformly in all directions, and behaves like a travelling plane wave at the point of observation. Given $\frac{\mu_0}{4\pi} = 10^{-7}\text{ H/m}$ and $c = 3 \times 10^8\text{ m/s}$.

**Idea / Strategy:** First, find the intensity $I$ at distance $r = 1\text{ m}$ using the spherical inverse-square formula $I = \frac{P}{4\pi r^2}$. Then relate intensity to the electric and magnetic fields of an electromagnetic wave using $I = \frac{1}{\mu_0}EB$ and $\frac{E}{B} = c$.

Step 1: Calculate the intensity at $r = 1\text{ m}$ for $P = 1\text{ kW} = 10^3\text{ W}$:

$$
I = \frac{P}{S} = \frac{P}{4\pi r^2} = \frac{10^3}{4\pi (1)^2} = \frac{10^3}{4\pi}\text{ W/m}^2
$$

Step 2: Express $I$ in terms of $E$ alone using $B = \frac{E}{c}$:

$$
I = \frac{1}{\mu_0} E B = \frac{1}{\mu_0} E \left(\frac{E}{c}\right) = \frac{E^2}{\mu_0 c} \implies E = \sqrt{I \mu_0 c}
$$

Substitute $I = \frac{10^3}{4\pi}\text{ W/m}^2$, $\mu_0 = 4\pi \times 10^{-7}\text{ H/m}$, and $c = 3 \times 10^8\text{ m/s}$:

$$
E = \sqrt{\left(\frac{10^3}{4\pi}\right) \times (4\pi \times 10^{-7}) \times (3 \times 10^8)} = \sqrt{3 \times 10^4} = 100\sqrt{3} \approx 173\text{ V/m}
$$

Step 3: Find the magnetic field $B$ using $B = \frac{E}{c}$:

$$
B = \frac{E}{c} = \frac{100\sqrt{3}}{3 \times 10^8} = \frac{1}{\sqrt{3}} \times 10^{-6} \approx 5.77 \times 10^{-7}\text{ Wb/m}^2
$$

Note two useful follow-ups from these values:
- Using $B = \mu_0 H$, the magnetic field intensity is $H = \frac{5.77 \times 10^{-7}}{4\pi \times 10^{-7}} \approx 0.46\text{ A/m}$.
- Here $E$ and $B$ represent RMS values, so the peak values of the fields are $E_0 = \sqrt{2}E$ and $B_0 = \sqrt{2}B$.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Energy density | $U = \frac{1}{2}\rho A^2 \omega^2$ | Total mechanical energy per unit volume ($\text{J/m}^3$) |
| Power transmitted (3D / medium) | $P = \frac{1}{2}\rho v \omega^2 A^2 S$ | Energy transmitted per second across area $S$ ($\text{W}$) |
| Power transmitted (string) | $P = \frac{1}{2} m v \omega^2 A^2$ | $m = \rho S$ is mass per unit length ($\text{W}$) |
| Sound intensity (displacement) | $I = \frac{1}{2}\rho v \omega^2 A^2 = Uv$ | Power per unit normal area ($\text{W/m}^2$) |
| Sound intensity (pressure) | $I = \frac{p_0^2}{2\rho v}$ | $p_0 = \rho v A \omega$ is pressure amplitude ($\text{W/m}^2$) |
| Spherical wave attenuation | $I = \frac{P}{4\pi r^2},\quad A \propto \frac{1}{r}$ | Isotropic point source of power $P$ at distance $r$ |
| Sound level (decibels) | $L = 10\log_{10}\left(\frac{I}{I_0}\right)$ | $I_0 = 10^{-12}\text{ W/m}^2$ ($0\text{ dB}$); unit is $\text{dB}$ |
| Relative sound level | $SL_1 - SL_2 = 10\log_{10}\left(\frac{I_1}{I_2}\right)$ | Difference in $\text{dB}$ from intensity ratio |
| EM wave intensity | $I = \frac{EB}{\mu_0},\quad \frac{E}{B} = c$ | RMS fields $E$ ($\text{V/m}$) and $B$ ($\text{Wb/m}^2$) |

## Common Mistakes and JEE Traps

1. **Treating decibel ratios as intensity ratios**
   - *Wrong:* Thinking an $80\text{ dB}$ sound is $\frac{80}{20} = 4$ times as intense as a $20\text{ dB}$ sound.
   - *Right:* A ratio of intensities corresponds to a **difference** in sound levels: $80 - 20 = 60\text{ dB} \implies \frac{I_2}{I_1} = 10^{60/10} = 10^6$.

2. **Confusing $I \propto 1/r^2$ with $A \propto 1/r^2$ for spherical waves**
   - *Wrong:* Assuming amplitude also drops as $1/r^2$ from a point source.
   - *Right:* Intensity drops as $I \propto \frac{1}{r^2}$, and because $I \propto A^2$, amplitude drops more slowly as $A \propto \frac{1}{r}$.

3. **Mixing up loudness and pitch**
   - *Wrong:* Assuming a high-pitched sound must also be loud, or a loud sound must have a high frequency.
   - *Right:* Loudness depends on intensity ($I \propto A^2$), whereas pitch depends on frequency ($f$). A buzzing bee has high pitch and low loudness; a lion's roar has high loudness and low pitch.

## Quick Check (Try It Yourself)

1. If the displacement amplitude $A$ of a sound wave in a given medium is tripled while its frequency remains unchanged, by what factor does its sound intensity $I$ change?

<details>
<summary>Show Answer & Explanation</summary>

The intensity increases by a factor of $9$.

For a given source and medium ($\rho$, $v$, and $\omega$ constant), intensity is proportional to the square of the amplitude:

$$
I = \frac{1}{2}\rho v \omega^2 A^2 \implies I \propto A^2
$$

Tripling $A$ gives $I_{\text{new}} \propto (3A)^2 = 9A^2$, so $I_{\text{new}} = 9I$.

</details>

2. Two sound waves have intensities in the ratio $I_1 : I_2 = 100 : 1$. What is the difference in their sound levels $SL_1 - SL_2$ in decibels?

<details>
<summary>Show Answer & Explanation</summary>

The difference in sound levels is $20\text{ dB}$.

Using the relative sound level formula:

$$
SL_1 - SL_2 = 10 \log_{10}\left(\frac{I_1}{I_2}\right) = 10 \log_{10}(100) = 10 \times 2 = 20\text{ dB}
$$

</details>

3. At distance $r$ from an isotropic point source of sound, the displacement amplitude is $A$. What is the displacement amplitude at distance $3r$?

<details>
<summary>Show Answer & Explanation</summary>

The displacement amplitude is $\frac{A}{3}$.

For a spherical wave from an isotropic point source, $I = \frac{P}{4\pi r^2}$ and $I \propto A^2$, so:

$$
A \propto \frac{1}{r}
$$

Increasing the distance by a factor of $3$ reduces the amplitude by a factor of $3$, giving $\frac{A}{3}$.

</details>

