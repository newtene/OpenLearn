# Photoelectric Effect and Einstein Equation

## Introduction

Why do solar panels generate electricity when sunlight hits them, and why does ultraviolet light cause certain metals to spark or discharge while bright red light cannot? In classical physics, light was treated purely as a continuous wave, which predicted that any color of light if made bright enough should eventually knock electrons out of a metal surface. Experiments showed the exact opposite, creating a puzzle that could only be solved by treating light as discrete packets of energy.

Think of knocking an electron out of a metal like trying to knock a heavy coconut off a high shelf using balls. Throwing a thousand lightweight ping-pong balls (low-energy red photons) one after another will never dislodge the coconut, no matter how fast you throw them. However, a single fast-moving baseball (a high-energy ultraviolet photon) carries enough punch to knock the coconut off immediately.

Before diving into this lesson, you should be comfortable with:

- Planck's quantum theory relation $E = h\nu = \frac{hc}{\lambda}$, where $h = 6.626 \times 10^{-34}\text{ J s}$ is Planck's constant and $c = 3 \times 10^{8}\text{ m s}^{-1}$ is the speed of light.
- Basic unit conversions between Joules ($\text{J}$) and electron-volts ($\text{eV}$), where $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.
- Basic kinetic energy, $K.E. = \frac{1}{2}mv^2$.

## What Is the Photoelectric Effect?

In 1887, Hertz observed that when light of a certain frequency strikes the surface of a metal, electrons are ejected from the metal. This phenomenon is called the **photoelectric effect**, and the ejected electrons are called **photoelectrons**.

A few metals with low ionization energy, such as **Caesium (Cs)**, show the photoelectric effect under visible light, whereas many other metals require more energetic ultraviolet light.

Experiments on the photoelectric effect revealed three key observations that wave theory could not explain:

1. **No time lag:** Electrons are ejected as soon as light of sufficient energy strikes the metal surface. There is no delay between illumination and emission.
2. **Threshold frequency ($\nu_0$):** Light of just any frequency cannot eject electrons. There is a minimum frequency, called the **threshold (or critical) frequency ($\nu_0$)**, required to just cause ejection. This threshold frequency depends on the nature of the metal. Above $\nu_0$, higher-frequency light produces faster photoelectrons (for example, blue light produces faster electrons than red light).
3. **Role of intensity:** Increasing the intensity (brightness) of light of the same frequency increases the number of photoelectrons emitted per second (increasing the photoelectric current), provided emission is permitted. However, the kinetic energy of the emitted electrons does not change with intensity.

## Einstein's Explanation and Mechanism

In 1905, Albert Einstein extended Planck's quantum theory to explain the photoelectric effect. Instead of viewing light as a continuous wave, Einstein proposed that light consists of a stream of discrete energy particles quanta of energy called **photons**, each carrying energy $E = h\nu$.

![Diagram showing photons of different wavelengths striking a metal surface and ejecting electrons only when photon energy exceeds the work function](content/jee/chemistry/s-block-elements/assets/photoelectric-effect.webp)
*Figure: Photoelectric emission occurs when incoming photons have frequency above the metal's threshold frequency.*

When a photon strikes an electron inside the metal, it transfers its entire energy to that single electron in a one-to-one interaction:

- If the incident photon's frequency is **less than the threshold frequency** ($\nu < \nu_0$), its energy $h\nu$ is too small to free the electron from the attractive pull of the nucleus. No electrons are ejected, no matter how intense the light is.
- If the incident photon's frequency **equals the threshold frequency** ($\nu = \nu_0$), the photon imparts just enough energy ($h\nu_0$) to liberate the electron from the metal surface with zero kinetic energy ($K.E. = 0$).
- If the incident photon's frequency is **greater than the threshold frequency** ($\nu > \nu_0$), part of the photon's energy ($h\nu_0$) is used to overcome the nuclear attraction and free the electron, while the remaining excess energy is converted into the **kinetic energy** of the emitted photoelectron.

The minimum energy of a photon required to liberate an electron from a metal surface is called the **threshold energy** or **work function** ($\phi$).

$$
\phi = h\nu_0
$$

The work function $\phi$ is a constant for a particular metal.

## Deriving Einstein's Photoelectric Equation

Because total energy is conserved in the photon-electron collision, the energy of the incoming photon equals the energy needed to remove the electron plus the maximum kinetic energy of the emitted photoelectron.

$$
\text{Energy of photon} = \text{Work function} + \text{Maximum kinetic energy of photoelectron}
$$

Writing this in terms of frequency $\nu$ and threshold frequency $\nu_0$ gives **Einstein's photoelectric equation**:

$$
h\nu = h\nu_0 + K.E._{\max}
$$

Since the maximum kinetic energy of an electron of mass $m$ moving with maximum speed $v$ is $K.E._{\max} = \frac{1}{2}mv^2$, we can also write:

$$
h\nu = h\nu_0 + \frac{1}{2}mv^2
$$

Rearranging for the maximum kinetic energy gives:

$$
K.E._{\max} = \frac{1}{2}mv^2 = h\nu - h\nu_0 = h(\nu - \nu_0)
$$

## Graphical Analysis of $K.E._{\max}$ vs Frequency ($\nu$)

To see how kinetic energy depends on frequency, compare Einstein's equation with the standard straight-line equation $y = mx + c$:

![Linear plot of maximum kinetic energy of emitted electrons versus light frequency for caesium, zinc, and silver](assets/photoelectric-ke-vs-frequency.webp)
*Figure: Linear relationship between maximum kinetic energy and incident frequency for different metals, showing parallel lines with slope h and distinct threshold frequencies.*

$$
K.E._{\max} = h\nu - h\nu_0
$$

Here:

- The vertical axis ($y$) is $K.E._{\max}$.
- The horizontal axis ($x$) is the incident frequency $\nu$.
- The **slope** ($m$) is Planck's constant $h$, which is the same for all metals.
- The **$y$-intercept** ($c$) is $-h\nu_0 = -\phi$ (magnitude $h\nu_0$), which depends on the metal.

When $K.E._{\max}$ is plotted against $\nu$, the graph is a straight line that begins at $\nu = \nu_0$ (where $K.E._{\max} = 0$) and rises linearly with slope $h$. Extending the line backward to the vertical axis gives an intercept of magnitude $h\nu_0$ (the work function of the metal).

## Important Conclusions from the Photoelectric Effect

The photoelectric effect establishes four fundamental principles about light and electrons:

1. **Particle nature of radiation:** The photoelectric effect directly demonstrates that electromagnetic radiation behaves as discrete particles (photons) when interacting with matter.
2. **Zero rest mass of a photon:** A photon is a quantum of energy whose rest mass is zero. Because it has zero rest mass, a photon can transfer all of its energy to the electron it strikes and disappear completely.
3. **Photoelectron count is independent of frequency:** Changing the frequency of incident light (above $\nu_0$) changes the kinetic energy of individual photoelectrons, not the number of photoelectrons emitted (assuming the photon count is fixed).
4. **$K.E._{\max}$ is independent of light intensity:** Increasing the intensity of light increases the number of photons striking the metal per second (and thus the number of emitted photoelectrons), but it does not change the energy of each individual photon, so $K.E._{\max}$ remains unchanged.

## Progressive Worked Examples

### Example 1: Comparing Light Colors Using Threshold Frequency

**Idea / Strategy:** Use the visible spectrum order ($\text{VIBGYOR}$) to compare frequencies and wavelengths. Wavelength increases from Violet to Red, so frequency decreases from Violet to Red.

From a metal surface, photoelectrons are never ejected by orange light, but they are ejected by green light. Predict whether photoelectrons will be ejected from the same metal by: (i) Red light, (ii) Blue light, and (iii) Yellow light.

1. Along the visible spectrum $\text{V I B G Y O R}$, wavelength $\lambda$ increases toward Red, while frequency $\nu$ increases toward Violet.
2. Since green light causes emission and orange light does not, the threshold frequency $\nu_0$ of the metal lies somewhere between the frequency of orange light and green light:

$$
\nu_{\text{orange}} < \nu_0 \le \nu_{\text{green}}
$$

3. **(i) Red light:** Red has a lower frequency than orange ($\nu_{\text{red}} < \nu_{\text{orange}} < \nu_0$). Therefore, **no** photoelectrons are ejected.
4. **(ii) Blue light:** Blue has a higher frequency than green ($\nu_{\text{blue}} > \nu_{\text{green}} \ge \nu_0$). Therefore, **yes**, photoelectrons are ejected.
5. **(iii) Yellow light:** Yellow lies between orange and green ($\nu_{\text{orange}} < \nu_{\text{yellow}} < \nu_{\text{green}}$). Because we do not know the exact value of $\nu_0$ within this range, we **cannot say** for certain whether yellow light will eject electrons.

### Example 2: Finding Threshold Frequency from Two Incident Frequencies

**Idea / Strategy:** Write Einstein's photoelectric equation for both frequencies and set up the given ratio of kinetic energies so Planck's constant $h$ cancels out.

When electromagnetic radiation of frequency $5 \times 10^{15}\text{ Hz}$ falls on a metal surface, the maximum kinetic energy of the emitted photoelectrons is double that when radiation of frequency $3 \times 10^{15}\text{ Hz}$ falls on the same metal. Calculate the threshold frequency $\nu_0$ for the metal.

1. Write $(K.E._{\max})$ for each frequency:

$$
(K.E.)_1 = h(5 \times 10^{15}) - h\nu_0
$$

$$
(K.E.)_2 = h(3 \times 10^{15}) - h\nu_0
$$

2. Apply the given condition $(K.E.)_1 = 2(K.E.)_2$:

$$
h(5 \times 10^{15}) - h\nu_0 = 2\left[h(3 \times 10^{15}) - h\nu_0\right]
$$

3. Divide both sides by $h$:

$$
5 \times 10^{15} - \nu_0 = 6 \times 10^{15} - 2\nu_0
$$

4. Solve for $\nu_0$:

$$
2\nu_0 - \nu_0 = 6 \times 10^{15} - 5 \times 10^{15}
$$

$$
\nu_0 = 1 \times 10^{15}\text{ Hz}
$$

### Example 3: Photon Energy, Kinetic Energy, and Maximum Velocity

**Idea / Strategy:** First compute the photon energy $E = \frac{hc}{\lambda}$ in Joules, convert it to $\text{eV}$, subtract the work function $\phi$ to find $K.E._{\max}$, convert $K.E._{\max}$ back to Joules, and finally solve $\frac{1}{2}mv^2 = K.E._{\max}$ for $v$.

A photon of wavelength $\lambda = 3 \times 10^{-7}\text{ m}$ ($3000\text{ \AA}$) strikes a metal surface whose work function is $2.20\text{ eV}$. Calculate: (i) the energy of the photon in $\text{J}$ and $\text{eV}$, (ii) the kinetic energy of the emitted photoelectron in $\text{eV}$ and $\text{J}$, and (iii) the maximum velocity of the emitted photoelectron. (Take $h = 6.6 \times 10^{-34}\text{ J s}$, $c = 3 \times 10^{8}\text{ m s}^{-1}$, $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$, and $m = 9.1 \times 10^{-31}\text{ kg}$.)

**Step 1: Photon energy in $\text{J}$ and $\text{eV}$**

$$
E = h\nu = \frac{hc}{\lambda} = \frac{(6.6 \times 10^{-34}\text{ J s})(3 \times 10^{8}\text{ m s}^{-1})}{3 \times 10^{-7}\text{ m}} = 6.6 \times 10^{-19}\text{ J}
$$

Convert to $\text{eV}$ using $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$:

$$
E = \frac{6.6 \times 10^{-19}\text{ J}}{1.6 \times 10^{-19}\text{ J/eV}} = 4.125\text{ eV}
$$

**Step 2: Kinetic energy of the emitted photoelectron in $\text{eV}$ and $\text{J}$**

Using Einstein's photoelectric equation with $\phi = 2.20\text{ eV}$:

$$
K.E._{\max} = E - \phi = 4.125\text{ eV} - 2.20\text{ eV} = 1.925\text{ eV}
$$

Convert $K.E._{\max}$ to Joules:

$$
K.E._{\max} = 1.925\text{ eV} \times 1.6 \times 10^{-19}\text{ J/eV} = 3.08 \times 10^{-19}\text{ J}
$$

**Step 3: Maximum velocity of the emitted photoelectron**

Set $\frac{1}{2}mv^2 = K.E._{\max}$:

$$
\frac{1}{2}mv^2 = 3.08 \times 10^{-19}\text{ J}
$$

$$
v = \sqrt{\frac{2 \times 3.08 \times 10^{-19}\text{ J}}{9.1 \times 10^{-31}\text{ kg}}} = 8.22 \times 10^{5}\text{ m s}^{-1}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Photon energy | $E = h\nu = \frac{hc}{\lambda}$ | Energy of one photon ($\text{J}$ or $\text{eV}$); $h = 6.626 \times 10^{-34}\text{ J s}$ |
| Work function (threshold energy) | $\phi = h\nu_0$ | Minimum energy to liberate an electron; constant for a metal ($\text{J}$ or $\text{eV}$) |
| Einstein's photoelectric equation | $h\nu = h\nu_0 + K.E._{\max}$ | Energy conservation for a single photon-electron collision ($\text{J}$ or $\text{eV}$) |
| Maximum kinetic energy | $K.E._{\max} = \frac{1}{2}mv^2 = h(\nu - \nu_0)$ | Maximum kinetic energy of ejected photoelectron ($\text{J}$); $m = 9.1 \times 10^{-31}\text{ kg}$ |
| Linear plot ($K.E._{\max}$ vs $\nu$) | $K.E._{\max} = h\nu - h\nu_0$ | Straight line with slope $h$ and vertical-axis intercept magnitude $h\nu_0$ |

## Common Mistakes and JEE Traps

1. **Thinking brighter light makes electrons faster:**
   - **Wrong:** Increasing the intensity of light increases the maximum kinetic energy of the ejected photoelectrons.
   - **Right:** Increasing intensity increases the number of photons hitting the metal per second, which increases the number of emitted photoelectrons (photocurrent), while $K.E._{\max}$ depends only on frequency ($\nu$) and work function ($\phi$).

2. **Assuming any light can eject electrons if you wait long enough:**
   - **Wrong:** Low-frequency light ($\nu < \nu_0$) will eventually eject electrons if it is very bright or shines for a long time.
   - **Right:** If $\nu < \nu_0$, no electrons are ejected at all, regardless of intensity or exposure time, because each photon lacks the minimum energy $h\nu_0$.

3. **Mixing $\text{eV}$ and $\text{J}$ when computing velocity:**
   - **Wrong:** Plugging $K.E._{\max}$ directly in $\text{eV}$ into $\frac{1}{2}mv^2$ with $m$ in $\text{kg}$.
   - **Right:** Always convert $K.E._{\max}$ from $\text{eV}$ to Joules ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$) before solving $\frac{1}{2}mv^2 = K.E._{\max}$ for velocity in $\text{m s}^{-1}$.

## Quick Check (Try It Yourself)

1. Light of frequency $\nu = 2\nu_0$ strikes a metal surface whose threshold frequency is $\nu_0$. What is the maximum kinetic energy of the emitted photoelectrons in terms of $h$ and $\nu_0$?

<details>
<summary>Show Answer & Explanation</summary>

Using Einstein's photoelectric equation:

$$
K.E._{\max} = h\nu - h\nu_0 = h(2\nu_0) - h\nu_0 = h\nu_0
$$

The maximum kinetic energy is $h\nu_0$.

</details>

2. A beam of blue light ($\nu > \nu_0$) ejects photoelectrons from a metal plate. If you double the intensity of the blue light without changing its frequency, what happens to (a) the number of emitted photoelectrons and (b) their maximum kinetic energy?

<details>
<summary>Show Answer & Explanation</summary>

**(a)** The number of emitted photoelectrons increases (doubles), because higher intensity means more photons strike the surface per second.

**(b)** The maximum kinetic energy $K.E._{\max}$ remains unchanged, because $K.E._{\max} = h\nu - h\nu_0$ depends only on the frequency of light and the work function of the metal, not on intensity.

</details>

3. On a graph of $K.E._{\max}$ (on the vertical axis) versus incident frequency $\nu$ (on the horizontal axis) for two different metals A and B, how do the slopes of the two lines compare, and what does the vertical-axis intercept represent?

<details>
<summary>Show Answer & Explanation</summary>

Both lines are parallel and have the exact same slope equal to Planck's constant $h$, because $K.E._{\max} = h\nu - h\nu_0$. The magnitude of the vertical-axis intercept represents the work function ($\phi = h\nu_0$) of each metal.

</details>

