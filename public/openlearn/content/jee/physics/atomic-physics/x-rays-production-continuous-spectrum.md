# X-Rays Production and Continuous Spectrum

## Introduction

When fast-moving electrons slam into a metal target and suddenly decelerate, they release a burst of high-energy electromagnetic radiation known as **X-rays**. This phenomenon is the backbone of medical imaging, airport security scanners, and crystal structure analysis.

Think of it like throwing a handful of high-speed marbles at a heavy steel wall. Some marbles stop dead on impact and release all their kinetic energy in a single sharp shockwave, while others bounce and graze past atoms, losing smaller fractions of their energy. In an X-ray tube, electrons play the role of those marbles, and the resulting radiation spans a smooth, continuous range of wavelengths with a sharp lower limit.

Before diving in, you should be comfortable with two basic ideas from quantum physics:
- The energy of a photon is $E = h\nu = \frac{hc}{\lambda}$, where $hc \approx 12400\text{ eV}\cdot\text{\AA}$ (or $1242\text{ eV}\cdot\text{nm}$).
- An electron of charge $e$ accelerated through a potential difference $V$ acquires a kinetic energy $K = eV$.

---

## Discovery and Properties of X-Rays

X-rays were discovered by **Wilhelm Roentgen**. Unlike visible light, X-rays carry much higher photon energy and have much shorter wavelengths, which allows them to pass through materials that block ordinary light.

### Key Properties

- **Nature and speed:** X-rays are electromagnetic waves that are invisible to the human eye and travel at speed $c = 3 \times 10^8\text{ m/s}$ in vacuum.
- **Wavelength range:** Their wavelengths lie between $0.1\text{ \AA}$ and $10\text{ \AA}$.
- **Photon energy:** X-ray photons have energies roughly $1000$ times greater than those of visible light photons.
- **Origin:** They are produced when fast-moving electrons with kinetic energies on the order of several $\text{keV}$ strike a metallic target.

### Position in the Electromagnetic Spectrum

As frequency $\nu$ increases across the electromagnetic spectrum (and wavelength $\lambda$ decreases), X-rays sit between ultraviolet radiation and gamma rays:

![Diagram of the electromagnetic spectrum showing wavelength, frequency, and radiation regions from radio waves to gamma rays](assets/electromagnetic-spectrum-x-rays.webp)
*Figure: The electromagnetic spectrum ordered by wavelength and frequency, showing X-rays positioned between ultraviolet radiation and gamma rays.*

| Region | Abbreviation | Trend as You Move Right |
| :--- | :--- | :--- |
| Radio Waves | RW | Lowest frequency ($\nu$), longest wavelength ($\lambda$) |
| Microwaves | MW | Frequency increases |
| Infrared | IR | Frequency increases |
| Visible Light | V | Frequency increases |
| Ultraviolet | UV | Frequency increases |
| **X-Rays** | **X** | **$\lambda \approx 0.1\text{ \AA}$ to $10\text{ \AA}$, $\sim 1000\times$ visible photon energy** |
| Gamma Rays | $\gamma$ | Highest frequency ($\nu$), shortest wavelength ($\lambda$) |

---

## Production of X-Rays by a Coolidge Tube

To produce X-rays reliably in a controlled lab or medical setting, we need a steady source of electrons, a way to aim and accelerate them to high speeds, and a target that can survive the intense heat of impact. The **Coolidge tube** accomplishes all three inside an evacuated glass chamber connected to a vacuum pump.

```mermaid
flowchart LR
    A["Heated Filament (10 V supply)"] -->|"Emits electrons"| B["Collimator"]
    B -->|"Shapes narrow electron beam"| C["Accelerating Voltage (several kV)"]
    C -->|"Accelerates electrons to keV energy"| D["Metallic Target (Mo or W)"]
    D -->|"Emits radiation"| E["X-Rays"]
    D -->|"Most energy lost as heat"| F["Copper Block & Rod (Heat Sink)"]
```

### How the Coolidge Tube Works

- **Filament (Electron Source):** Applying a low voltage (around $10\text{ V}$) across the filament heats it up, causing it to emit electrons.
- **Collimator:** The emitted electrons are shaped into a focused beam by the collimator.
- **Accelerating Voltage:** A high potential difference (on the order of $\text{kV}$) is applied between the filament and the target, accelerating the electrons to energies of several $\text{keV}$.
- **Target Impact and Heat Dissipation:** When the high-speed electrons strike the metallic target (such as molybdenum $\text{Mo}$ or tungsten $\text{W}$), X-rays are emitted. However, a significant fraction of the electrons' energy is lost and converted into heat. To prevent overheating, the target is mounted on a **copper block** attached to a **copper rod**, which conducts heat away from the target.

![Schematic diagram of a cooled X-ray tube showing the cathode, anode target, cooling system, and emitted X-rays](assets/coolidge-xray-tube.webp)
*Figure: Schematic of a Coolidge X-ray tube illustrating the heated cathode emitting electrons toward an angled metallic anode target with cooling to dissipate heat.*

### Target Material Requirements

Because the target endures continuous high-energy electron bombardment, it must satisfy three key requirements:

| Target Property | Why It Must Be High |
| :--- | :--- |
| **Melting Point** | Prevents the target from melting under intense electron bombardment. |
| **Specific Heat Capacity** | Allows the target to absorb large amounts of thermal energy without a rapid temperature rise. |
| **Atomic Number ($Z$)** | Heavy nuclei (such as $\text{Mo}$ or $\text{W}$) are effective for X-ray production. |

### Independent Controls in a Coolidge Tube

You can independently tune either the **energy** or the **number** of X-ray photons produced:
- **To get more energetic electrons (and higher-energy X-rays):** Increase the **accelerating voltage** $V$.
- **To get a greater number of photons (higher intensity):** Increase the **voltage across the filament** (which heats the filament more and emits more electrons per second).

---

## Continuous X-Ray Spectrum and Cutoff Wavelength

When we pass the emitted X-rays through an analyzer and plot their **intensity $I$ against wavelength $\lambda$**, we observe a smooth, continuous curve starting from a sharp minimum wavelength $\lambda_{\min}$, rising to a peak, and trailing off at longer wavelengths. (Sharp spikes corresponding to characteristic X-rays also appear on top of this curve, depending on the target element.)

![Graph of X-ray intensity versus wavelength showing the continuous bremsstrahlung curve, sharp cutoff wavelength, and characteristic peaks](assets/continuous-xray-spectrum.webp)
*Figure: X-ray emission spectrum plotting intensity against wavelength, showing the smooth continuous bremsstrahlung curve starting at the cutoff wavelength alongside sharp characteristic peaks.*

### Why Is the Spectrum Continuous?

When fast electrons enter the metallic target, they undergo collisions and decelerate by different amounts. Some electrons lose only a small fraction of their kinetic energy in a single encounter, emitting low-energy (long-wavelength) photons; others lose larger fractions, emitting higher-energy (shorter-wavelength) photons. Because electrons can lose any fraction of their kinetic energy up to $100\%$, the emitted radiation forms a **continuous spectrum**.

![Diagram of bremsstrahlung showing an incoming electron deflected near an atomic nucleus and emitting a photon](assets/bremsstrahlung-mechanism.webp)
*Figure: Bremsstrahlung emission: a fast electron decelerates and deflects in the electric field of a target nucleus, releasing its lost kinetic energy as an X-ray photon.*

### Derivation of the Cutoff (Minimum) Wavelength

The **minimum wavelength $\lambda_{\min}$** (also called the **cutoff wavelength**) corresponds to the **maximum possible photon energy** $h\nu_{\max}$. This occurs in the limiting case where an electron loses **all** of its kinetic energy $eV$ in a single collision to emit one X-ray photon.

Equating the maximum photon energy to the electron's kinetic energy:

$$
eV = h\nu_{\max} = \frac{hc}{\lambda_{\min}}
$$

Rearranging for $\lambda_{\min}$:

$$
\lambda_{\min} = \frac{hc}{eV}
$$

Using $hc = 12400\text{ eV}\cdot\text{\AA}$, we get the practical formula:

$$
\lambda_{\min} = \frac{12400}{V\text{ (in volts)}}\text{ \AA}
$$

### How Accelerating Voltage $V$ and Target $Z$ Affect the Spectrum

Looking at the formula $\lambda_{\min} = \frac{hc}{eV}$, notice what is **missing**: the atomic number $Z$ of the target!

| Parameter Changed | Effect on $\lambda_{\min}$ | Effect on Continuous Spectrum |
| :--- | :--- | :--- |
| **Accelerating voltage $V$ increased ($V' > V$, same $Z$)** | $\lambda_{\min}$ **decreases** (shifts left) | Overall intensity increases across wavelengths |
| **Target material changed ($Z'$ vs $Z$, same $V$)** | $\lambda_{\min}$ **remains unchanged** | Same cutoff wavelength $\lambda_{\min}$ for both metals |

Because $\lambda_{\min}$ depends **only** on the accelerating voltage $V$ applied between the target and the filament, two different metal targets ($Z$ and $Z'$) operated at the same voltage $V$ will share the exact same cutoff wavelength $\lambda_{\min}$.

---

## Worked Examples

### Example 1: Maximum-Energy X-Rays from a TV Tube (Easy)

A TV tube operates with an accelerating potential of $20\text{ kV}$. What are the maximum-energy X-rays emitted from the TV set?

**Idea / Strategy:**
The maximum possible energy of an emitted X-ray photon equals the full kinetic energy $K = eV$ gained by an electron across the accelerating potential, which happens if the electron is brought to rest in a single collision emitting one photon.

**Solution:**
The accelerating potential is:

$$
V = 20\text{ kV} = 20 \times 10^3\text{ V}
$$

The kinetic energy acquired by each electron is:

$$
K = eV = 20\text{ keV}
$$

If an electron is brought to rest by a single collision in which one X-ray photon is emitted, all of its kinetic energy converts into that photon's energy:

$$
E_{\max} = 20\text{ keV}
$$

Thus, the maximum-energy X-rays from the TV set have an energy of **$20\text{ keV}$**.

---

### Example 2: Photon Wavelength from Partial Energy Loss (Medium)

An X-ray tube operates at $20\text{ kV}$. A particular electron loses $5\%$ of its kinetic energy to emit an X-ray photon at the first collision. Find the wavelength corresponding to this photon.

**Idea / Strategy:**
First find the total kinetic energy of the electron ($K = eV$). Since only $5\%$ of this energy becomes the photon's energy $E$, calculate $E = 0.05 K$ and convert it to wavelength using $\lambda = \frac{hc}{E}$.

**Solution:**
The kinetic energy acquired by the electron is:

$$
K = eV = 20 \times 10^3\text{ eV}
$$

The energy of the emitted photon is $5\%$ of $K$:

$$
E = 0.05 \times 20 \times 10^3\text{ eV} = 10^3\text{ eV}
$$

Using $E = \frac{hc}{\lambda}$ with $h = 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}$ and $c = 3 \times 10^8\text{ m/s}$:

$$
\lambda = \frac{(4.14 \times 10^{-15}\text{ eV}\cdot\text{s}) \times (3 \times 10^8\text{ m/s})}{10^3\text{ eV}}
$$

$$
\lambda = \frac{1242\text{ eV}\cdot\text{nm}}{10^3\text{ eV}} = 1.24\text{ nm}
$$

The wavelength of the emitted X-ray photon is **$1.24\text{ nm}$** (or $12.4\text{ \AA}$).

---

### Example 3: Effect of Changing Target and Voltage on Cutoff Wavelength (JEE Level)

An X-ray tube with a molybdenum target ($Z = 42$) operates at an accelerating voltage of $24.8\text{ kV}$.
1. Find the cutoff wavelength $\lambda_{\min}$.
2. If the molybdenum target is replaced by a tungsten target ($Z = 74$) at the same voltage, what is the new cutoff wavelength?
3. If the accelerating voltage is then doubled to $49.6\text{ kV}$ with the tungsten target, what is the new cutoff wavelength?

**Idea / Strategy:**
The cutoff wavelength $\lambda_{\min} = \frac{12400}{V\text{ (in volts)}}\text{ \AA}$ depends solely on the accelerating voltage $V$ and is completely independent of the target's atomic number $Z$.

**Solution:**
1. At $V = 24.8\text{ kV} = 24800\text{ V}$:

$$
\lambda_{\min} = \frac{12400}{24800}\text{ \AA} = 0.5\text{ \AA}
$$

2. Replacing molybdenum ($Z = 42$) with tungsten ($Z = 74$) while keeping $V = 24.8\text{ kV}$ unchanged does not alter $\lambda_{\min}$, because cutoff wavelength is independent of target material:

$$
\lambda_{\min}' = 0.5\text{ \AA}
$$

3. Doubling the accelerating voltage to $V'' = 49.6\text{ kV} = 49600\text{ V}$ halves the cutoff wavelength:

$$
\lambda_{\min}'' = \frac{12400}{49600}\text{ \AA} = 0.25\text{ \AA}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Electron kinetic energy | $K = eV$ | Energy gained by an electron across accelerating voltage $V$ (in $\text{eV}$ if $V$ is in volts) |
| Photon energy | $E = h\nu = \frac{hc}{\lambda}$ | $hc \approx 12400\text{ eV}\cdot\text{\AA} = 1242\text{ eV}\cdot\text{nm}$ |
| Cutoff condition | $eV = h\nu_{\max} = \frac{hc}{\lambda_{\min}}$ | Maximum X-ray photon energy equals electron kinetic energy |
| Cutoff (minimum) wavelength | $\lambda_{\min} = \frac{12400}{V\text{ (in volts)}}\text{ \AA}$ | Depends **only** on accelerating voltage $V$; independent of target $Z$ |

---

## Common Mistakes and JEE Traps

1. **Thinking $\lambda_{\min}$ depends on the target material $Z$**
   - **Wrong:** "Using a target with a higher atomic number $Z$ decreases $\lambda_{\min}$."
   - **Right:** $\lambda_{\min} = \frac{hc}{eV}$ depends **only** on the accelerating voltage $V$. Two different targets at the same $V$ have the exact same $\lambda_{\min}$.

2. **Confusing filament voltage with accelerating voltage**
   - **Wrong:** "Increasing the filament voltage increases the maximum energy of the X-ray photons."
   - **Right:** Increasing the **filament voltage** emits more electrons, increasing the **number of photons** (intensity). Only increasing the **accelerating voltage** increases the energy of each electron and reduces $\lambda_{\min}$.

3. **Forgetting to convert $\text{kV}$ to $\text{V}$ in the $12400$ formula**
   - **Wrong:** Using $\lambda_{\min} = \frac{12400}{20}\text{ \AA}$ for $V = 20\text{ kV}$.
   - **Right:** The formula $\lambda_{\min} = \frac{12400}{V}$ requires $V$ in **volts**, so for $20\text{ kV} = 20000\text{ V}$, $\lambda_{\min} = \frac{12400}{20000} = 0.62\text{ \AA}$.

---

## Quick Check (Try It Yourself)

1. **Cutoff Wavelength Calculation:** What is the minimum wavelength of X-rays emitted by a tube operating at an accelerating potential of $31\text{ kV}$?

<details>
<summary>Show Answer & Explanation</summary>

Convert $V$ to volts: $V = 31\text{ kV} = 31000\text{ V}$. Using the cutoff wavelength formula:

$$
\lambda_{\min} = \frac{12400}{31000}\text{ \AA} = 0.4\text{ \AA}
$$

</details>

2. **Coolidge Tube Controls:** In a Coolidge tube, you want to produce **more X-ray photons per second** without changing the minimum wavelength $\lambda_{\min}$. Which voltage should you increase?

<details>
<summary>Show Answer & Explanation</summary>

Increase the **voltage across the filament**. Heating the filament further increases the rate of electron emission, producing more photons without changing the accelerating voltage $V$ (so $\lambda_{\min}$ stays the same).

</details>

3. **Comparing Targets:** Target A ($Z = 42$) and Target B ($Z = 74$) are both bombarded by electrons accelerated through $40\text{ kV}$. How do their continuous spectrum cutoff wavelengths compare?

<details>
<summary>Show Answer & Explanation</summary>

They are **equal**. The cutoff wavelength $\lambda_{\min} = \frac{hc}{eV}$ depends only on the accelerating voltage $V$ and is independent of the target material's atomic number $Z$.

</details>

