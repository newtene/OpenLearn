## Introduction

Imagine trying to knock a coconut off a high branch by throwing ping-pong balls at it. Even if you throw a thousand ping-pong balls per second, none of them individually has enough punch to dislodge the coconut. Yet a single well-aimed baseball knocks it right down. In the late nineteenth and early twentieth centuries, physicists saw the exact same surprise when shining light onto metal surfaces: dim ultraviolet light ejected electrons immediately, while blindingly bright red light could not eject a single one.

Understanding **photoelectric graphs** and **why classical wave theory failed** is the gateway to quantum physics. Every experimental curve how photocurrent responds to brightness, voltage, and frequency tells a direct story about light behaving as localized energy packets (photons) rather than a continuous wave.

**Prerequisites:** Basic familiarity with electromagnetic waves (wavelength $\lambda$, frequency $\nu$, speed of light $c = \nu\lambda$), electric potential difference, and kinetic energy.

---

## Experimental Setup and Key Terms

Before reading the graphs, picture the laboratory apparatus used to study the photoelectric effect. An evacuated glass tube contains two metal plates:

![Diagram of the photoelectric effect measurement apparatus inside an evacuated quartz tube](assets/photoelectric-apparatus.webp)
*Figure: Experimental apparatus showing ultraviolet light striking an emitter electrode inside an evacuated quartz tube to eject photoelectrons toward a collector electrode under a variable applied voltage.*

- **Emitter (Cathode, $C$):** Plate 1, which receives incident light of intensity $I$ and frequency $\nu$ and emits electrons.
- **Collector (Anode, $A$):** Plate 2, which collects the emitted electrons.

An external circuit with a cell, a rheostat (to vary the potential difference $V_A - V_C$ between anode and cathode), a voltmeter, and an ammeter (or galvanometer) completes the loop so the flow of electrons can be measured.

- **Photoelectron:** An electron emitted from the metal surface during the photoelectric effect.
- **Photoelectric current ($I_p$):** The electric current flowing through the circuit due to the motion of photoelectrons from cathode to anode.
- **Work function ($\phi$ or $W$):** The minimum energy required to free an electron from a metal surface. It is a constant property of each metal (smallest for alkali metals, with Cesium having the lowest at $1.9\text{ eV}$).
- **Saturation current ($I_s$):** The maximum photoelectric current reached when every photoelectron emitted by the cathode successfully reaches the anode.
- **Retarding potential:** A negative potential applied to the anode relative to the cathode ($V_A - V_C < 0$) whose magnitude is less than the stopping potential, slowing down photoelectrons so only the more energetic ones reach the anode.
- **Stopping potential ($V_s$):** Also called the cut-off voltage, this is the minimum magnitude of the negative potential of the anode with respect to the cathode ($V_A - V_C = -V_s$) at which the photoelectric current drops to zero. By convention, $V_s$ is reported as a positive quantity, and the most energetic photoelectron has maximum kinetic energy:

$$
K_{\max} = e V_s
$$

---

## Experimental Photoelectric Graphs

Each graph below summarizes a controlled experiment where one variable is changed while the others are held fixed.

### 1. Photocurrent vs. Light Intensity

**Intuition:** If you keep the color (frequency $\nu$) and retarding potential fixed and simply turn up the brightness (intensity $I$), more photons hit the cathode each second, freeing proportionally more electrons.

- **Graph shape:** A straight line passing directly through the origin $O$ (photocurrent on the vertical axis, intensity of light on the horizontal axis).
- **Physical meaning:** At constant frequency and fixed potential, photoelectric current is directly proportional to the intensity of incident radiation:

$$
I_p \propto I
$$

### 2. Photocurrent $I_p$ vs. Potential Difference $(V_A - V_C)$ for Different Intensities ($I_2 > I_1$)

**Intuition:** Suppose we fix the light frequency $\nu$ and sweep the anode-to-cathode voltage $(V_A - V_C)$ from negative to positive for two different intensities, $I_2 > I_1$. Even at zero voltage, some electrons reach the anode on their own. Making the anode positive pulls all emitted electrons across until the current flattens out at saturation. Making the anode negative repels electrons until, at $-V_s$, even the fastest electron is turned back.

![Photocurrent vs voltage](assets/photocurrent-vs-voltage.webp)
*Figure: Photocurrent vs voltage*

- **Graph features:**
  - Both curves start from the **exact same horizontal intercept** $-V_s$ on the negative voltage axis. Because stopping potential $V_s$ is independent of intensity, the maximum kinetic energy $K_{\max} = eV_s$ is unchanged when brightness increases.
  - As $V_A - V_C$ becomes positive, each curve rises and flattens into a horizontal plateau representing its saturation current ($I_{s1}$ for $I_1$ and $I_{s2}$ for $I_2$).
  - Because saturation current means the rate of flow equals the rate of emission, doubling the intensity doubles the saturation current ($I_{s2} > I_{s1}$ in proportion to $I_2 > I_1$).

### 3. Energy Distribution of Photoelectrons

**Intuition:** Not every electron inside the metal sits right at the surface; electrons deeper inside lose some energy on their way out. Therefore, emitted photoelectrons emerge with a spread of kinetic energies rather than a single value.

- **Graph shape:** Plotting the number of photoelectrons on the vertical axis against kinetic energy on the horizontal axis gives a curve starting at $0$, rising to a peak, and dropping back to zero at $eV_s$.
- **Physical meaning:** Photoelectrons are ejected with kinetic energies spanning from $0$ up to $K_{\max}$:

$$
0 \le KE_e \le e V_s
$$

### 4. Photocurrent $I_p$ vs. Potential Difference $(V_A - V_C)$ for Different Frequencies ($\nu_3 > \nu_2 > \nu_1$)

**Intuition:** Now keep the saturation current (or photon arrival rate) fixed and test three different frequencies $\nu_3 > \nu_2 > \nu_1$. Higher-frequency light delivers more energetic photons, so the fastest photoelectrons leave the cathode with greater kinetic energy and require a stronger negative voltage to stop.

- **Graph features:**
  - All three curves plateau at the same saturation current on the right.
  - On the negative voltage axis, the intercepts shift farther left as frequency increases: $-V_{s3}$ is to the left of $-V_{s2}$, which is to the left of $-V_{s1}$.
  - Thus, higher frequency produces a larger stopping potential ($V_{s3} > V_{s2} > V_{s1}$), meaning $K_{\max}$ increases with $\nu$.

### 5. Maximum Kinetic Energy $K_{\max}$ vs. Frequency $\nu$ for Three Metals ($m_1, m_2, m_3$)

**Intuition:** If you plot $K_{\max}$ against incident frequency $\nu$ for three different metals ($m_1, m_2, m_3$), each metal refuses to emit electrons until $\nu$ crosses its own minimum frequency. Above that threshold, $K_{\max}$ grows linearly with $\nu$, and every metal rises at the exact same steepness.

![Kmax vs frequency zinc](assets/kmax-vs-frequency-zinc.webp)
*Figure: Kmax vs frequency zinc*

- **Graph features:**
  - Three **parallel straight lines** inclined at the same angle $\theta$ to the frequency axis.
  - Horizontal-axis intercepts occur at the respective threshold frequencies $\nu_{\text{th}1} < \nu_{\text{th}2} < \nu_{\text{th}3}$.
  - Every line has the same slope:

$$
\text{Slope} = \tan\theta = A = 6.63 \times 10^{-34}\text{ J}\cdot\text{s} = h
$$

- **Derivation of the line equation:** Writing the straight-line relation as $K_{\max} = A\nu + B$ and applying the boundary condition $K_{\max} = 0$ at $\nu = \nu_{\text{th}}$ gives $0 = A\nu_{\text{th}} + B$, so $B = -A\nu_{\text{th}}$. Substituting $B$ back in yields:

$$
K_{\max} = A(\nu - \nu_{\text{th}}) = h(\nu - \nu_{\text{th}})
$$

---

## Threshold Conditions and Instantaneous Emission

From the $K_{\max}$ vs. $\nu$ graph, three experimental laws emerge directly:

![Diagram illustrating the photoelectric effect for different incident light wavelengths](assets/photoelectric-effect.webp)
*Figure: Schematic comparing incident light of different wavelengths striking a metal surface, showing that electrons are ejected only when the photon energy exceeds the work function.*

1. **Threshold frequency ($\nu_{\text{th}}$):** The minimum frequency of electromagnetic radiation that can produce the photoelectric effect for a given metal ($\nu_{\min} = \nu_{\text{th}}$).
   - Photoelectric effect occurs if and only if $\nu \ge \nu_{\text{th}}$.
   - No photoelectric effect occurs if $\nu < \nu_{\text{th}}$, regardless of intensity.
2. **Threshold wavelength ($\lambda_{\text{th}}$):** Since $\nu = c/\lambda$, a minimum frequency corresponds to a maximum wavelength ($\lambda_{\max} = \lambda_{\text{th}}$) capable of causing emission:
   - Photoelectric effect occurs if and only if $\lambda \le \lambda_{\text{th}}$.
3. **Instantaneous emission:** As soon as light of $\nu \ge \nu_{\text{th}}$ strikes the metal surface, electrons begin ejecting immediately with no measurable time delay (early experiments placed an upper limit of about $10^{-9}\text{ s}$ on any delay).

| Condition | Photoelectric Emission? | Outcome |
| :--- | :--- | :--- |
| $\nu \ge \nu_{\text{th}}$ (or $\lambda \le \lambda_{\text{th}}$) | Yes | Instantaneous emission with $0 \le KE_e \le h(\nu - \nu_{\text{th}})$ |
| $\nu < \nu_{\text{th}}$ (or $\lambda > \lambda_{\text{th}}$) | No | Zero photoelectrons, regardless of light intensity |

---

## Classical Wave Intensity Derivation

To see why classical wave theory fails, we first derive how a light wave carries energy per unit area per unit time.

**Intuition:** Imagine a beam of light traveling along the $x$-axis at speed $c$ through an imaginary cylinder of cross-sectional area $A$. During a small time interval $\Delta t$, all the electromagnetic energy packed inside a cylinder of length $c\Delta t$ sweeps across the front face $A$.

**Step-by-step derivation:**

1. Let $u_{\text{av}}$ be the average electromagnetic energy density (energy per unit volume). The volume of the cylinder crossing area $A$ in time $\Delta t$ is $(c\Delta t)A$.
2. Therefore, the total energy $U$ crossing area $A$ in time $\Delta t$ is:

$$
U = u_{\text{av}}(c\Delta t)A
$$

3. Intensity $I$ is defined as the energy crossing per unit area per unit time perpendicular to the direction of propagation:

$$
I = \frac{U}{A\Delta t} = u_{\text{av}} c
$$

4. For an electromagnetic wave with maximum electric field amplitude $E_0$, expressing $u_{\text{av}} = \frac{1}{2}\varepsilon_0 E_0^2$ gives:

$$
I = \frac{1}{2}\varepsilon_0 E_0^2 c
$$

---

## Three Failures of Classical Wave Theory

Classical wave theory treats light as a continuous wave whose energy is spread uniformly across the wavefront and governed by the electric field amplitude $E_0$. This model fails completely on three core observations of the photoelectric effect:

### 1. The Intensity Problem

- **Wave theory prediction:** Increasing the light intensity $I$ increases the electric field amplitude $E$ of the wave. Since the electric force on an electron is $eE$, a more intense beam should push electrons harder and produce a larger maximum kinetic energy $K_{\max}$.
- **Experimental reality:** $K_{\max}$ (and hence $V_s$) is completely independent of light intensity. Increasing intensity only increases the number of emitted photoelectrons (saturation current).

### 2. The Frequency Problem

- **Wave theory prediction:** Photoelectric emission should occur at **any** frequency of light, provided the beam is intense enough to supply the work function $W$.
- **Experimental reality:** Each metal has a strict cut-off frequency $\nu_{\text{th}}$. If $\nu < \nu_{\text{th}}$, no photoelectrons are emitted at all, no matter how intense the light beam is.

### 3. The Time Delay Problem

- **Wave theory prediction:** Wave energy is distributed uniformly over the entire wavefront. An electron in the metal can only collect energy over a tiny effective target area $A$ (roughly the cross-sectional area of an atom). The rate of energy absorption is $I \cdot A$, so to accumulate the work function $W = I \cdot A \cdot t$, there must be a measurable soak-up time lag:

$$
t = \frac{W}{IA}
$$

- **Experimental reality:** Even for very feeble light, no detectable time lag has ever been observed (experimental upper limit $\sim 10^{-9}\text{ s}$). Emission is instantaneous.

| Feature | Classical Wave Prediction | Experimental Observation |
| :--- | :--- | :--- |
| Effect of higher intensity $I$ | Increases $K_{\max}$ (larger force $eE$) | $K_{\max}$ unchanged; saturation current $I_s \propto I$ |
| Threshold frequency $\nu_{\text{th}}$ | Should not exist if $I$ is large enough | Strict cut-off $\nu_{\text{th}}$; no emission for $\nu < \nu_{\text{th}}$ |
| Emission time lag | Measurable delay $t = W/(IA)$ | Instantaneous (upper limit $\sim 10^{-9}\text{ s}$) |

---

## Worked Examples

### Example 1: Finding $K_{\max}$, Work Function, and Threshold Frequency (Easy)

In a photoelectric emission experiment, light of wavelength $\lambda = 1.98 \times 10^{-7}\text{ m}$ is incident on a metal surface, and the stopping potential is measured to be $2.5\text{ V}$. Find: (a) the maximum kinetic energy of the photoelectrons, (b) the work function of the metal, and (c) the threshold frequency.

**Idea / Strategy:** Convert the stopping potential directly into $K_{\max}$ in $\text{eV}$, compute the incident photon energy using $hc = 12400\text{ eV}\cdot\text{\AA}$, subtract $K_{\max}$ to get the work function $W$, and divide $W$ by Planck's constant $h$ to find $\nu_{\text{th}}$.

**Step 1:** Find the maximum kinetic energy from $V_s = 2.5\text{ V}$:

$$
K_{\max} = e V_s = 2.5\text{ eV}
$$

**Step 2:** Convert the wavelength to angstroms and find the incident photon energy:

$$
\lambda = 1.98 \times 10^{-7}\text{ m} = 1980\text{ \AA}
$$

$$
E = \frac{hc}{\lambda} = \frac{12400\text{ eV}\cdot\text{\AA}}{1980\text{ \AA}} \approx 6.26\text{ eV}
$$

**Step 3:** Calculate the work function using $W = E - K_{\max}$:

$$
W = 6.26\text{ eV} - 2.5\text{ eV} = 3.76\text{ eV}
$$

**Step 4:** Convert $W$ to joules and find the threshold frequency from $h\nu_{\text{th}} = W$:

$$
\nu_{\text{th}} = \frac{W}{h} = \frac{3.76 \times 1.6 \times 10^{-19}\text{ J}}{6.6 \times 10^{-34}\text{ J}\cdot\text{s}} \approx 9.1 \times 10^{14}\text{ Hz}
$$

---

### Example 2: Classical Wave Time-Delay Calculation (Medium)

A small potassium foil is placed perpendicular to incident light at a distance $r = 0.5\text{ m}$ from a point light source of output power $P_0 = 1.0\text{ W}$. Assuming the wave nature of light, how long would it take for the foil to soak up enough energy ($W = 1.8\text{ eV}$) to eject an electron? Assume the electron collects energy from a circular area of radius equal to a potassium atom ($r_a = 1.3 \times 10^{-10}\text{ m}$).

**Idea / Strategy:** Compute the wave intensity $I$ at distance $r$ from an isotropic point source, find the atomic target area $A = \pi r_a^2$, and use the classical time-delay formula $t = W/(IA)$.

**Step 1:** Calculate the intensity at distance $r = 0.5\text{ m}$:

$$
I = \frac{P_0}{4\pi r^2} = \frac{1.0\text{ W}}{4\pi (0.5\text{ m})^2} = 0.32\text{ W/m}^2
$$

**Step 2:** Find the effective target area $A$ of one potassium atom:

$$
A = \pi r_a^2 = \pi (1.3 \times 10^{-10}\text{ m})^2 = 5.3 \times 10^{-20}\text{ m}^2
$$

**Step 3:** Calculate the rate at which wave energy falls on this target area:

$$
\text{Rate} = I A = (0.32\text{ W/m}^2)(5.3 \times 10^{-20}\text{ m}^2) = 1.7 \times 10^{-20}\text{ J/s}
$$

**Step 4:** Compute the classical soak-up time $t = W/(IA)$:

$$
t = \frac{1.8\text{ eV} \times (1.6 \times 10^{-19}\text{ J/eV})}{1.7 \times 10^{-20}\text{ J/s}} \approx 17\text{ s}
$$

*(Note: A $17\text{ s}$ delay would be trivially measurable, yet experiments observe no delay beyond $10^{-9}\text{ s}$, proving the classical wave model fails.)*

---

### Example 3: Threshold Wavelength and Stopping Potential (Medium)

A metallic surface is irradiated with monochromatic light of variable wavelength. Above a wavelength of $5000\text{ \AA}$, no photoelectrons are emitted from the surface. With an unknown wavelength $\lambda$, the stopping potential is $3\text{ V}$. Find the unknown wavelength.

**Idea / Strategy:** The cut-off wavelength $5000\text{ \AA}$ is the threshold wavelength $\lambda_{\text{th}}$, which gives the work function $W$. Add $eV_s$ to $W$ to get the incident photon energy and solve for $\lambda$.

**Step 1:** Find the work function from $\lambda_{\text{th}} = 5000\text{ \AA}$:

$$
W = \frac{12400\text{ eV}\cdot\text{\AA}}{5000\text{ \AA}} = 2.48\text{ eV}
$$

**Step 2:** Apply the photoelectric equation $K_{\max} = E - W$ with $K_{\max} = eV_s = 3\text{ eV}$:

$$
3\text{ eV} = \frac{12400\text{ eV}\cdot\text{\AA}}{\lambda} - 2.48\text{ eV}
$$

**Step 3:** Solve for $\lambda$:

$$
\frac{12400}{\lambda} = 5.48 \implies \lambda = \frac{12400}{5.48} \approx 2262\text{ \AA}
$$

---

### Example 4: Multi-Frequency Electric Field Wave (JEE Level)

Light described at a place by the electric field equation

$$
E = (100\text{ V/m})\left[\sin(5 \times 10^{15}\text{ s}^{-1})t + \sin(8 \times 10^{15}\text{ s}^{-1})t\right]
$$

falls on a metal surface having a work function of $2.0\text{ eV}$. Calculate the maximum kinetic energy of the photoelectrons.

**Idea / Strategy:** The light contains two distinct angular frequencies ($\omega_1 = 5 \times 10^{15}\text{ s}^{-1}$ and $\omega_2 = 8 \times 10^{15}\text{ s}^{-1}$). The amplitude ($100\text{ V/m}$) determines intensity, not $K_{\max}$. The photoelectrons with the largest kinetic energy are ejected by the photons of the higher frequency $\nu = \omega_2 / (2\pi)$.

**Step 1:** Identify the higher frequency from $\omega_2 = 8 \times 10^{15}\text{ s}^{-1}$:

$$
\nu = \frac{\omega_2}{2\pi} = \frac{8 \times 10^{15}\text{ s}^{-1}}{2\pi}
$$

**Step 2:** Compute the photon energy $h\nu$ using $h = 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}$:

$$
h\nu = (4.14 \times 10^{-15}\text{ eV}\cdot\text{s}) \times \frac{8 \times 10^{15}\text{ s}^{-1}}{2\pi} \approx 5.27\text{ eV}
$$

**Step 3:** Subtract the work function to get $K_{\max}$:

$$
K_{\max} = h\nu - W = 5.27\text{ eV} - 2.0\text{ eV} = 3.27\text{ eV}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Maximum kinetic energy | $K_{\max} = eV_s$ | $V_s$ is positive stopping potential ($\text{V}$); $K_{\max}$ in $\text{eV}$ or $\text{J}$ |
| Photoelectric $K_{\max}$ vs. $\nu$ line | $K_{\max} = h(\nu - \nu_{\text{th}})$ | Slope $\tan\theta = h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$ for all metals |
| Threshold conditions | $\nu \ge \nu_{\text{th}}, \quad \lambda \le \lambda_{\text{th}}$ | $\nu_{\text{th}}$ is minimum frequency; $\lambda_{\text{th}}$ is maximum wavelength |
| Work function | $W = h\nu_{\text{th}} = \frac{hc}{\lambda_{\text{th}}}$ | Minimum escape energy; $hc = 12400\text{ eV}\cdot\text{\AA}$ |
| Classical wave intensity | $I = u_{\text{av}} c = \frac{1}{2}\varepsilon_0 E_0^2 c$ | Energy per unit area per unit time ($\text{W/m}^2$) |
| Classical time delay | $t = \frac{W}{IA}$ | Predicted soak-up time over atomic area $A$ ($\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing Stopping Potential Shift with Saturation Current:**
   - **Wrong:** Increasing light intensity $I$ shifts the stopping potential $-V_s$ farther to the left.
   - **Right:** Increasing intensity increases only the **saturation current** $I_s$; all intensities at the same frequency converge to the **same** $-V_s$. Only increasing frequency $\nu$ increases $V_s$.

2. **Thinking Slope of $K_{\max}$ vs. $\nu$ Depends on the Metal:**
   - **Wrong:** Different metals have different slopes on the $K_{\max}$ vs. $\nu$ graph because their work functions differ.
   - **Right:** Different metals produce **parallel** straight lines with the exact same slope $\tan\theta = h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$. Only the horizontal intercept ($\nu_{\text{th}}$) changes from metal to metal.

3. **Reversing the Threshold Wavelength Inequality:**
   - **Wrong:** Photoelectric emission occurs when $\lambda \ge \lambda_{\text{th}}$.
   - **Right:** Because $\nu = c/\lambda$, the condition $\nu \ge \nu_{\text{th}}$ requires $\lambda \le \lambda_{\text{th}}$. $\lambda_{\text{th}}$ is the **maximum** wavelength for emission.

4. **Using Electric Field Amplitude $E_0$ to Compute $K_{\max}$:**
   - **Wrong:** In a wave equation like $E = E_0 \sin(\omega t)$, a larger $E_0$ gives larger $K_{\max}$.
   - **Right:** $E_0$ controls intensity (number of photons per second), whereas $\omega$ gives the frequency $\nu = \omega/(2\pi)$ that determines $K_{\max}$.

---

## Quick Check (Try It Yourself)

1. **Intensity vs. Stopping Potential:** If the intensity of incident monochromatic light on a photocell is tripled while keeping the frequency constant, what happens to the saturation current and the stopping potential?

<details>
<summary>Show Answer & Explanation</summary>

The **saturation current triples**, while the **stopping potential $V_s$ remains unchanged**. At constant frequency, tripling the intensity triples the number of photons arriving per second (increasing $I_s$ by a factor of $3$), but the energy of each photon $h\nu$ and therefore $K_{\max} = eV_s$ stays the same.

</details>

2. **Parallel $K_{\max}$ vs. $\nu$ Lines:** On a $K_{\max}$ vs. $\nu$ plot for three metals $m_1, m_2, m_3$, the threshold frequencies satisfy $\nu_{\text{th}1} < \nu_{\text{th}2} < \nu_{\text{th}3}$. Which metal has the largest work function, and how do their slopes compare?

<details>
<summary>Show Answer & Explanation</summary>

Metal **$m_3$** has the largest work function because $W = h\nu_{\text{th}}$ and $\nu_{\text{th}3}$ is the largest intercept. All three lines have the **exact same slope**, equal to Planck's constant $h = 6.63 \times 10^{-34}\text{ J}\cdot\text{s}$.

</details>

3. **Classical Wave Failure:** Why does classical wave theory fail to explain the existence of a threshold frequency $\nu_{\text{th}}$?

<details>
<summary>Show Answer & Explanation</summary>

Classical wave theory predicts that wave energy depends on intensity ($I = \frac{1}{2}\varepsilon_0 E_0^2 c$), not frequency. Therefore, a sufficiently intense wave of **any** frequency should eventually supply enough energy $W$ to eject electrons, contradicting the observed cut-off frequency $\nu_{\text{th}}$ below which no emission occurs regardless of intensity.

</details>

