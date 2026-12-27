# Photoelectric Effect Setup and Work Function

## Introduction

When light strikes certain metal surfaces, it can knock electrons right out of the metal. This phenomenon, known as the **photoelectric effect**, is one of the foundational experiments of modern physics because it revealed that light does not behave purely as a continuous wave it delivers energy in discrete packets called **photons**. Today, this same principle powers solar panels, light sensors, and automatic doors.

Think of an electron inside a metal like a marble resting at the bottom of a shallow bowl. To roll the marble out over the rim, you must give it at least enough energy to climb the height of the bowl's wall. Any extra energy you give it beyond that minimum becomes the marble's kinetic energy as it rolls away. In the photoelectric effect, the "height of the wall" is a property of the metal called its **work function**, and the "kick" comes from an incoming photon.

Before diving in, it helps to be comfortable with basic electric circuits (current, potential difference, ammeter, and voltmeter) and the electron-volt ($\text{eV}$) as a unit of energy, where $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.

---

## Core Definitions: Photoelectric Effect, Photoelectron, and Photoelectric Current

To understand how light frees electrons from a metal, we first define the phenomenon and the electrical quantities we observe.

### Photoelectric Effect and Photoelectron

When electromagnetic radiations of suitable wavelength are incident on a metallic surface, electrons are emitted from the surface. This phenomenon is called the **photoelectric effect**.

![Diagram of incoming light photons striking a solid surface and ejecting photoelectrons](assets/photoelectric-effect-solid.webp)
*Figure: Incident light delivers energy in discrete packets to a metallic surface, ejecting photoelectrons when the photon energy is sufficient to free electrons from the solid.*

The electron emitted during the photoelectric effect is called a **photoelectron**.

### Photoelectric Current

To produce the photoelectric effect, only a metal surface and light of suitable wavelength are necessary. However, to observe and measure it, we must connect the metal in a complete electrical circuit. If current passes through the circuit during the photoelectric effect, that current is called the **photoelectric current** (or photocurrent).

---

## Work Function ($\phi$ or $W$)

Not all metals release electrons equally easily. Some metals hold onto their outer electrons tightly, while others let them go with a relatively small input of energy.

![Work function energy diagram](assets/work-function-energy-diagram.webp)
*Figure: Work function energy diagram*

**Intuition:** Just as different bowls have different wall heights, different metals require different minimum energies to free an electron from their surface.

The minimum energy required to make an electron free from a metal is called its **work function**. It is a constant for a given metal and is denoted by $\phi$ or $W$.

- Among all metals, the work function is **minimum for Cesium** ($1.9\text{ eV}$).
- It is relatively small for **alkali metals** (such as Cesium, Potassium, Sodium, and Lithium), which is why alkali metals are commonly used as photosensitive surfaces.

### Work Functions of Some Photosensitive Metals

| Metal | Work Function ($\text{eV}$) | Metal | Work Function ($\text{eV}$) |
| :--- | :---: | :--- | :---: |
| **Cesium** | $1.9$ | **Calcium** | $3.2$ |
| **Potassium** | $2.2$ | **Copper** | $4.5$ |
| **Sodium** | $2.3$ | **Silver** | $4.7$ |
| **Lithium** | $2.5$ | **Platinum** | $5.6$ |

Notice the clear trend: alkali metals sit at the top-left with low work functions ($1.9\text{ eV}$ to $2.5\text{ eV}$), whereas noble/transition metals like Copper, Silver, and Platinum require much more energy ($4.5\text{ eV}$ to $5.6\text{ eV}$).

---

## Experimental Apparatus for Studying the Photoelectric Effect

To measure how many electrons are ejected and how fast they are moving, physicists use a dedicated laboratory setup.

![Schematic of the photoelectric effect apparatus with an evacuated quartz tube, emitter, collector, and voltage circuit](assets/photoelectric-apparatus.webp)
*Figure: Experimental apparatus showing an evacuated quartz tube housing the emitter and collector electrodes connected to an adjustable voltage source and current-measuring circuit.*

**Intuition:** Imagine two metal plates sealed inside a vacuum tube so that ejected electrons do not bump into air molecules. By shining light on one plate and applying an adjustable voltage between the two plates, we can either help the electrons cross the gap or push them back to measure their maximum energy.

### Components of the Experimental Setup

| Component | Label / Symbol | Role in the Experiment |
| :--- | :---: | :--- |
| **Evacuated tube** |   | Keeps the space between plates free of air so photoelectrons travel unimpeded |
| **Cathode / Emitter** | Plate $1$ ($C$) | The photosensitive metal plate on which light of intensity $I$ and frequency $\nu$ is incident; emits photoelectrons |
| **Anode / Collector** | Plate $2$ ($A$) | The opposite metal plate that collects the emitted photoelectrons |
| **Galvanometer / Ammeter** | $G$ or $A$ | Connected in series with the tube to detect and measure the photoelectric current ($I_p$) |
| **Voltmeter** | $V$ | Connected across the cathode and anode to measure the potential difference ($V_A - V_C$) |
| **Cell and Rheostat** |   | A cell of a few volts paired with a variable resistor (rheostat) to vary the potential difference between anode and cathode, including reversing polarity |

In the basic observation circuit, the cathode ($1$) and anode ($2$) are connected directly through a galvanometer ($G$) to detect the flow of photoelectrons. In the full experimental arrangement, an ammeter ($A$) measures the current, a voltmeter ($V$) measures $V_A - V_C$, and a cell with a rheostat allows smooth adjustment of the potential difference applied to the anode relative to the cathode.

---

## Saturation Current, Retarding Potential, and Stopping Potential

By varying the potential difference $V_A - V_C$ between the anode and the cathode using the rheostat, we observe two crucial regimes: one where *every* emitted electron is collected, and one where *no* electron can reach the anode.

![Graph of photoelectric current on the vertical axis versus applied voltage on the horizontal axis](assets/photocurrent-vs-voltage.webp)
*Figure: Current versus voltage plot for the photoelectric effect showing the photocurrent leveling off at saturation current for positive voltages and dropping to zero at the negative stopping voltage.*

### Saturation Current

**Intuition:** Suppose light is knocking $N$ electrons off the cathode every second. As you make the anode more positive relative to the cathode, more of those emitted electrons are pulled across to the anode, so the current rises. Eventually, *all* $N$ electrons emitted per second are reaching the anode. Making the anode even more positive cannot increase the current further because no more electrons are being emitted.

When all the photoelectrons emitted by the cathode reach the anode, the current flowing in the circuit at that instant is known as the **saturation current**. This is the **maximum value of photoelectric current** for a given incident light intensity.

In the case of saturation current:

$$
\text{Rate of emission of photoelectrons} = \text{Rate of flow of photoelectrons}
$$

If the intensity of incident light is increased while keeping the frequency constant, more photons strike the cathode per unit time, so the saturation current increases by the same factor by which the intensity increases ($I_p \propto \text{Intensity}$).

### Retarding Potential

Now suppose we reverse the polarity so that the anode is at a negative potential with respect to the cathode ($V_A - V_C < 0$). Because electrons are negatively charged, this negative anode repels them and slows them down.

A negative potential of the anode with respect to the cathode whose magnitude is **less than** the stopping potential is called a **retarding potential**. Under a retarding potential, slower electrons are turned back, while faster electrons still have enough kinetic energy to overcome the repulsion and reach the anode, so the photocurrent drops but is not yet zero.

### Stopping Potential (Cut-off Voltage, $V_s$)

**Intuition:** As we make the anode more and more negative, fewer electrons can make it across. At a certain critical negative potential, even the single fastest, most energetic photoelectron is stopped just before touching the anode, and the circuit current drops to zero.

The **minimum magnitude of negative potential of the anode with respect to the cathode for which the photoelectric current becomes zero** is called the **stopping potential** (also known as the **cut-off voltage**), denoted by $V_s$.

Key properties of stopping potential $V_s$:
1. $V_s$ is taken as a **positive quantity** representing the magnitude of the negative potential $-V_s$ at which $I_p = 0$.
2. **Stopping potential is independent of the intensity of incident light** (at a fixed frequency). Increasing intensity increases the *number* of photons and therefore the saturation current, but it does not change the energy of individual photons, so $V_s$ stays the same.
3. As the frequency $\nu$ of incident light increases, the stopping potential $V_s$ increases.

---

## Kinetic Energy Range of Photoelectrons and $KE_{\max} = eV_s$

**Intuition:** Why do different photoelectrons emerge with different speeds even when the incoming light has a single frequency? An electron right at the metal's surface escapes with the full leftover energy, whereas an electron deeper inside may lose some energy through internal collisions before reaching the surface.

### Step-by-Step Derivation of $KE_{\max} = eV_s$

Consider the fastest photoelectron emitted from the cathode with maximum kinetic energy $KE_{\max}$.

1. As this electron travels from the cathode ($C$) toward the anode ($A$) under the stopping potential (where $V_A - V_C = -V_s$), the electrostatic retarding force does negative work on the electron of charge $-e$.
2. At the exact stopping potential $V_s$, the fastest electron comes momentarily to rest ($KE_{\text{final}} = 0$) just as it reaches the anode.
3. By the work-energy theorem, the loss in kinetic energy equals the electrostatic work required to stop the electron:

$$
KE_{\max} - 0 = eV_s
$$

Therefore, the maximum kinetic energy of a photoelectron at the cathode is:

$$
KE_{\max} = eV_s
$$

### Kinetic Energy Range of Photoelectrons

Because electrons emitted from the metal surface have different energies (some lose energy in internal collisions while escaping, and the luckiest ones at the surface lose none), whenever the photoelectric effect takes place, electrons are ejected with kinetic energies ranging from $0$ to $KE_{\max}$:

$$
0 \le KE_e \le eV_s
$$

---

## Worked Examples

### Example 1: Finding Maximum Kinetic Energy, Work Function, and Threshold Frequency from Stopping Potential (Easy)

In an experiment on photoelectric emission, the following observations were made:
- Wavelength of the incident light, $\lambda = 1.98 \times 10^{-7}\text{ m}$
- Stopping potential, $V_s = 2.5\text{ V}$

Find: (a) the kinetic energy of photoelectrons with maximum speed, (b) the work function of the metal, and (c) the threshold frequency.

**Idea / Strategy:**
Use $KE_{\max} = eV_s$ to get the maximum kinetic energy directly in $\text{eV}$, compute the incident photon energy $E = \frac{hc}{\lambda}$ using $hc = 12400\text{ eV}\cdot\text{Å}$, and then use energy conservation $E = W + KE_{\max}$ to find the work function $W$ and threshold frequency $\nu_{\text{th}} = \frac{W}{h}$.

**(a) Maximum kinetic energy:**

Since $V_s = 2.5\text{ V}$ and $KE_{\max} = eV_s$:

$$
KE_{\max} = e(2.5\text{ V}) = 2.5\text{ eV}
$$

**(b) Work function ($W$):**

Convert the wavelength to Angstroms: $\lambda = 1.98 \times 10^{-7}\text{ m} = 1980\text{ Å}$. The energy of each incident photon is:

$$
E = \frac{hc}{\lambda} = \frac{12400\text{ eV}\cdot\text{Å}}{1980\text{ Å}} \approx 6.26\text{ eV}
$$

Using $E = W + KE_{\max}$:

$$
W = E - KE_{\max} = 6.26\text{ eV} - 2.5\text{ eV} = 3.76\text{ eV}
$$

**(c) Threshold frequency ($\nu_{\text{th}}$):**

At threshold, $h\nu_{\text{th}} = W$. Converting $W$ to Joules ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$) and using $h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$:

$$
\nu_{\text{th}} = \frac{W}{h} = \frac{3.76 \times 1.6 \times 10^{-19}\text{ J}}{6.6 \times 10^{-34}\text{ J}\cdot\text{s}} \approx 9.1 \times 10^{14}\text{ Hz}
$$

---

### Example 2: Finding an Unknown Wavelength from Threshold Wavelength and Stopping Potential (Medium)

A metallic surface is irradiated with monochromatic light of variable wavelength. Above a wavelength of $5000\text{ Å}$, no photoelectrons are emitted from the surface. With an unknown wavelength $\lambda$, the stopping potential is found to be $3\text{ V}$. Find the unknown wavelength $\lambda$.

**Idea / Strategy:**
The maximum wavelength that can cause emission is the threshold wavelength $\lambda_{\text{th}} = 5000\text{ Å}$, which gives the work function $W = \frac{hc}{\lambda_{\text{th}}}$. Combine this with $KE_{\max} = eV_s = 3\text{ eV}$ in the photoelectric equation $KE_{\max} = E - W$.

**Step 1: Find the work function $W$ from $\lambda_{\text{th}}$:**

$$
W = \frac{hc}{\lambda_{\text{th}}} = \frac{12400\text{ eV}\cdot\text{Å}}{5000\text{ Å}} = 2.48\text{ eV}
$$

**Step 2: Apply $KE_{\max} = E - W$ with $KE_{\max} = eV_s = 3\text{ eV}$:**

$$
3\text{ eV} = \frac{12400\text{ eV}\cdot\text{Å}}{\lambda} - 2.48\text{ eV}
$$

$$
\frac{12400\text{ eV}\cdot\text{Å}}{\lambda} = 3\text{ eV} + 2.48\text{ eV} = 5.48\text{ eV}
$$

**Step 3: Solve for $\lambda$:**

$$
\lambda = \frac{12400}{5.48}\text{ Å} \approx 2262\text{ Å}
$$

---

### Example 3: Multi-Wavelength Beam on a Cesium-Like Surface (JEE Level)

A beam of light consists of four wavelengths: $4000\text{ Å}$, $4800\text{ Å}$, $6000\text{ Å}$, and $7000\text{ Å}$, each of intensity $I = 1.5 \times 10^{-3}\text{ W m}^{-2}$. The beam falls normally on an area $A = 10^{-4}\text{ m}^2$ of a clean metallic surface of work function $W = 1.9\text{ eV}$. Assuming no loss of light energy (each capable photon emits one electron), calculate the number of photoelectrons liberated per second.

**Idea / Strategy:**
First calculate the photon energy $E = \frac{12400}{\lambda}$ (in $\text{eV}$) for each of the four wavelengths and compare it against the work function $W = 1.9\text{ eV}$. Only wavelengths with $E \ge W$ can eject photoelectrons. Then sum the number of incident photons per second, $\frac{IA}{E}$, for those capable wavelengths.

**Step 1: Compute photon energies for each wavelength:**

$$
E_1 = \frac{12400}{4000} = 3.1\text{ eV}
$$

$$
E_2 = \frac{12400}{4800} = 2.58\text{ eV}
$$

$$
E_3 = \frac{12400}{6000} = 2.06\text{ eV}
$$

$$
E_4 = \frac{12400}{7000} = 1.77\text{ eV}
$$

Since the work function is $W = 1.9\text{ eV}$, only the wavelengths $4000\text{ Å}$, $4800\text{ Å}$, and $6000\text{ Å}$ have $E \ge 1.9\text{ eV}$ and can emit photoelectrons. The $7000\text{ Å}$ photons ($1.77\text{ eV} < 1.9\text{ eV}$) cannot eject any electrons.

**Step 2: Calculate the number of photoelectrons emitted per second:**

Since each capable photon emits one electron, the number of photoelectrons emitted per second equals the number of capable photons incident per second:

$$
n = \frac{I_1 A_1}{E_1} + \frac{I_2 A_2}{E_2} + \frac{I_3 A_3}{E_3} = IA\left(\frac{1}{E_1} + \frac{1}{E_2} + \frac{1}{E_3}\right)
$$

Converting the denominator energies from $\text{eV}$ to Joules by multiplying by $1.6 \times 10^{-19}\text{ J/eV}$:

$$
n = \frac{(1.5 \times 10^{-3})(10^{-4})}{1.6 \times 10^{-19}}\left(\frac{1}{3.1} + \frac{1}{2.58} + \frac{1}{2.06}\right)
$$

$$
n \approx 1.12 \times 10^{12}\text{ photoelectrons/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Work function** | $W \text{ or } \phi$ | Minimum energy to free an electron from metal ($\text{eV}$); lowest for Cesium ($1.9\text{ eV}$) |
| **Photon energy** | $E = h\nu = \dfrac{hc}{\lambda}$ | $hc = 12400\text{ eV}\cdot\text{Å}$; $h = 4.136 \times 10^{-15}\text{ eV}\cdot\text{s} = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$ |
| **Maximum kinetic energy** | $KE_{\max} = eV_s$ | $V_s$ is stopping potential (positive magnitude); if $V_s$ is in Volts, $KE_{\max}$ is in $\text{eV}$ |
| **Photoelectron KE range** | $0 \le KE_e \le eV_s$ | Electrons emerge with all kinetic energies from $0$ up to $KE_{\max}$ |
| **Saturation current condition** | $\text{Rate of emission} = \text{Rate of flow}$ | Maximum photocurrent; proportional to intensity $I$ at constant $\nu$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the effect of intensity on stopping potential:**
   - **Wrong:** Increasing the intensity of light increases the stopping potential $V_s$ because more energy hits the metal.
   - **Right:** Stopping potential $V_s$ is **independent of intensity**. Higher intensity increases the number of photons per second, which increases the **saturation current**, while $V_s$ (and $KE_{\max}$) stays unchanged at fixed frequency.

2. **Assuming all photoelectrons have kinetic energy $eV_s$:**
   - **Wrong:** Every emitted photoelectron leaves the cathode with kinetic energy $eV_s$.
   - **Right:** $eV_s$ is only the **maximum** kinetic energy ($KE_{\max}$). Due to energy losses before escaping the surface, photoelectrons have a range of kinetic energies: $0 \le KE_e \le eV_s$.

3. **Mixing up retarding potential and stopping potential:**
   - **Wrong:** Any negative potential on the anode relative to the cathode stops the photocurrent completely.
   - **Right:** A **retarding potential** is a negative anode potential whose magnitude is *less than* $V_s$; current still flows (though reduced). Only when the magnitude reaches $V_s$ (the **stopping potential** or **cut-off voltage**) does the current drop to zero.

4. **Using $\text{V}$ and $\text{eV}$ inconsistently in calculations:**
   - **Wrong:** Plugging $V_s = 2.5\text{ V}$ directly as $KE_{\max} = 2.5\text{ J}$.
   - **Right:** $KE_{\max} = eV_s$. When $V_s = 2.5\text{ V}$, $KE_{\max} = 2.5\text{ eV}$ (or $2.5 \times 1.6 \times 10^{-19}\text{ J}$).

---

## Quick Check (Try It Yourself)

1. **Lowest work function metal:** Which photosensitive metal has the lowest work function, and what is its value in $\text{eV}$?

<details>
<summary>Show Answer & Explanation</summary>

**Cesium** has the lowest work function among metals, with a value of **$1.9\text{ eV}$**. In general, alkali metals have relatively low work functions compared to metals like Copper ($4.5\text{ eV}$), Silver ($4.7\text{ eV}$), and Platinum ($5.6\text{ eV}$).

</details>

2. **Saturation current and intensity:** A photocell operating at a fixed frequency shows a saturation current of $4\text{ }\mu\text{A}$ and a stopping potential of $1.8\text{ V}$. If the intensity of the incident light is doubled without changing the frequency, what are the new saturation current and stopping potential?

<details>
<summary>Show Answer & Explanation</summary>

- **New saturation current:** **$8\text{ }\mu\text{A}$** (doubles because saturation current is directly proportional to intensity when frequency is kept constant).
- **New stopping potential:** **$1.8\text{ V}$** (unchanged because stopping potential is independent of intensity).

</details>

3. **Kinetic energy range:** In a photoelectric experiment, the current drops to zero when the anode is at $-3.2\text{ V}$ with respect to the cathode. What is the range of kinetic energies of the emitted photoelectrons in $\text{eV}$?

<details>
<summary>Show Answer & Explanation</summary>

Here, the stopping potential is $V_s = 3.2\text{ V}$. Therefore, the maximum kinetic energy is:

$$
KE_{\max} = eV_s = 3.2\text{ eV}
$$

Since emitted photoelectrons have kinetic energies from $0$ up to $KE_{\max}$, the kinetic energy range is:

$$
0 \le KE_e \le 3.2\text{ eV}
$$

</details>

