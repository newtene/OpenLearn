## Introduction

Have you ever put on a pair of polarised sunglasses on a sunny afternoon and noticed how the blinding glare off a wet road or car windshield suddenly vanishes, while the rest of the world stays bright and clear? That everyday magic is **polarisation of light** a phenomenon that reveals something fundamental about the nature of light itself.

While interference and diffraction prove that light behaves as a wave, they do not tell us *which way* the wave oscillates. Sound waves in air are longitudinal (they vibrate back and forth along the direction of travel), whereas waves on a guitar string are transverse (they vibrate perpendicular to the direction of travel). **Polarisation is the unmistakable signature of a transverse wave.** Light waves are transverse electromagnetic waves, and by filtering their oscillations, we can control glare, build flat-screen displays, create 3D cinema, and even inspect stress inside glass and plastics.

**Prerequisites:** Before starting this lesson, you should be familiar with basic wave concepts (amplitude, intensity proportional to the square of amplitude), Snell's law of refraction, and total internal reflection.

---

## Transverse EM Wave Nature of Light

Light propagates as a **transverse electromagnetic (EM) wave**, consisting of mutually perpendicular electric and magnetic field oscillations that are both perpendicular to the direction of wave propagation.

Why do we focus almost exclusively on the electric field when studying optics? In an electromagnetic wave, the magnitude of the electric field is much larger than the magnitude of the magnetic field. Because of this, optical interactions with matter are dominated by the electric field, and we generally describe light simply in terms of **electric field oscillations**.

Think of shaking a jump rope tied to a wall. You can shake your hand up and down, left and right, or at any diagonal angle every vibration is perpendicular to the rope's length. Similarly, as a light wave travels forward, its electric field vector oscillates in a plane perpendicular to the direction of propagation.

---

## Unpolarised vs. Plane-Polarised Light

In ordinary light sources such as the sun or a light bulb, billions of atoms emit light independently at random orientations. As a result, the electric field vectors are distributed symmetrically in all possible directions in the plane perpendicular to the direction of propagation.

![Unpolarised light passing through a vertical polariser to become vertically plane-polarised light](assets/vertical-polarization.webp)
*Figure: A vertical polariser transmits only the vertical electric field oscillations from incoming unpolarised light, producing plane-polarised light.*

### Unpolarised vs. Plane-Polarised Light

- **Unpolarised light:** Ordinary light in which the electric field vectors oscillate in all directions perpendicular to the direction of wave propagation. Any arbitrary electric field vector in this plane can always be resolved into two perpendicular components: a **horizontal oscillation** and a **vertical oscillation**.
- **Polarisation of light:** The phenomenon of restricting the vibrations of the electric field vector to a single direction in a plane perpendicular to the direction of propagation of the light wave. The resulting wave is called **plane-polarised light** (or linearly polarised light).

### Plane of Oscillation vs. Plane of Polarisation

When light is plane-polarised, two mutually perpendicular planes are defined relative to the wave:

| Term | Definition |
| :--- | :--- |
| **Plane of oscillation** | The plane in which the electric field oscillations actually occur in plane-polarised light (this plane also contains the direction of propagation). |
| **Plane of polarisation** | The plane perpendicular to the plane of oscillation (it contains the direction of propagation, and there are no electric field vibrations in this plane). |

Light can be polarised by passing it through certain crystals such as **tourmaline** or a **polaroid**.

---

## Polaroids: Polariser and Analyser

A **polaroid** is a practical, man-made device used to produce plane-polarised light. It works on the principle of **selective absorption** and is much more effective than natural tourmaline crystals.

Structurally, a polaroid is a thin film of ultramicroscopic crystals of **quinine iodosulphate** aligned with their optic axes parallel to each other. Every polaroid has a characteristic direction called its **transmission axis** (or pass axis): it allows electric field oscillations **parallel** to the transmission axis to pass through, while strongly absorbing oscillations perpendicular to it.

Depending on its role in an experiment, a polaroid (or polarising crystal) is given a specific name:

- **Polariser:** The crystal or polaroid on which **unpolarised light** is incident to produce plane-polarised light.
- **Analyser:** The crystal or polaroid on which **already polarised light** is incident, used to test or analyse its polarisation state.

### Parallel vs. Perpendicular Transmission Axes

Imagine passing a vibrating rope through two picket fences:

1. **Parallel axes ($\theta = 0^\circ$):** When the transmission axes of the polariser and analyser are **parallel** to each other, the whole of the plane-polarised light coming from the polariser passes freely through the analyser.
2. **Perpendicular / Crossed axes ($\theta = 90^\circ$):** When the transmission axis of the analyser is **perpendicular** to that of the polariser, the vibrations emerging from the polariser are perpendicular to the analyser's transmission axis and are completely absorbed. **No light** passes through the analyser.

---

## Malus's Law

What happens when the transmission axis of the analyser is neither parallel ($0^\circ$) nor perpendicular ($90^\circ$), but tilted at an intermediate angle $\theta$ relative to the polariser?

![Diagram showing unpolarised light passing through a polariser and an analyser tilted at an angle theta](assets/malus-law.webp)
*Figure: Malus's law setup: plane-polarised light from the polariser passes through an analyser whose transmission axis is tilted by angle theta.*

### Intuition and Derivation

Suppose plane-polarised light of amplitude $A_0$ and intensity $I_0$ emerges from the polariser and strikes an analyser whose transmission axis makes an angle $\theta$ with the polariser's transmission axis.

We can resolve the electric field amplitude $A_0$ into two perpendicular components:
1. $A_0 \cos\theta$, parallel to the analyser's transmission axis (this component is **transmitted**).
2. $A_0 \sin\theta$, perpendicular to the analyser's transmission axis (this component is **absorbed**).

Therefore, the amplitude $A$ of the transmitted light is:

$$
A = A_0 \cos\theta
$$

Since the intensity of a wave is proportional to the square of its amplitude ($I \propto A^2$), squaring both sides gives:

$$
A^2 = A_0^2 \cos^2\theta \implies I = I_0 \cos^2\theta
$$

This relation is **Malus's law**: the intensity of plane-polarised light transmitted through an analyser varies as the square of the cosine of the angle $\theta$ between the plane of transmission of the analyser and that of the polariser.

Checking the extreme angles confirms our earlier picket-fence intuition:
- At $\theta = 0^\circ$: $\cos 0^\circ = 1$, so $I = I_0$ and $A = A_0$ (maximum transmission).
- At $\theta = 90^\circ$: $\cos 90^\circ = 0$, so $I = 0$ and $A = 0$ (complete extinction).

### What Happens When Unpolarised Light Strikes a Polariser?

If **unpolarised light** of intensity $I_i$ is incident on a polariser (a polaroid or a Nicol prism), its electric field vectors are equally distributed over all angles $\theta$ from $0$ to $2\pi$. Because the average value of $\cos^2\theta$ over a full cycle is $\frac{1}{2}$, the intensity of the emerging plane-polarised light is **halved**:

$$
I_0 = \frac{I_i}{2}
$$

If this plane-polarised light then passes through an analyser tilted at an angle $\theta$ to the polariser, the final transmitted intensity is:

$$
I = I_0 \cos^2\theta = \frac{I_i}{2} \cos^2\theta
$$

---

## Methods of Producing Polarised Light

There are five primary physical mechanisms for producing plane-polarised light from unpolarised light.

```mermaid
flowchart TD
    A["Unpolarised Light"] --> B["1. Reflection (Brewster's Law)"]
    A --> C["2. Dichroism (Tourmaline / Polaroids)"]
    A --> D["3. Double Refraction (Calcite / Quartz)"]
    A --> E["4. Nicol Prism (Calcite + Canada Balsam)"]
    A --> F["5. Scattering (90 deg to Incident Beam)"]
```

### 1. Polarisation by Reflection and Brewster's Law

Brewster discovered that when a beam of unpolarised light is reflected from the surface of a transparent medium of refractive index $\mu$, the reflected light becomes **completely plane-polarised** at one specific angle of incidence called the **angle of polarisation** (or Brewster's angle), denoted by $\theta_p$.

![Unpolarised light incident at Brewster's angle producing a completely plane-polarised reflected ray perpendicular to a partially polarised refracted ray](assets/brewsters-angle.webp)
*Figure: At Brewster's angle, the reflected ray is completely plane-polarised and perpendicular to the partially polarised refracted ray.*

At this special angle $\theta_p$:
1. The reflected ray and the refracted ray are **perpendicular** to each other:

$$
\theta_p + \theta_r = 90^\circ
$$

2. Applying Snell's law ($\mu = \frac{\sin\theta_p}{\sin\theta_r}$) and substituting $\theta_r = 90^\circ - \theta_p$ gives **Brewster's law**:

$$
\mu = \frac{\sin\theta_p}{\sin(90^\circ - \theta_p)} = \frac{\sin\theta_p}{\cos\theta_p} = \tan\theta_p
$$

- **Refracted ray at $\theta_p$:** While the reflected light is completely plane-polarised (with vibrations perpendicular to the plane of incidence), the refracted light is **partially polarised**.
- **Away from Brewster's angle ($i < \theta_p$ or $i > \theta_p$):** Both the reflected and refracted rays are **partially polarised**.
- **Common values:** For **glass**, $\theta_p \approx 57^\circ$; for **water**, $\theta_p \approx 53^\circ$.

### 2. Polarisation by Dichroism

Some crystals, such as **tourmaline**, and sheets of **quinine iodosulphate** (polaroids) have the property of strongly absorbing light whose electric field vibrations are perpendicular to a specific direction (the transmission axis), while transmitting light with vibrations parallel to it. This selective absorption of one polarisation component over the other is called **dichroism**.

### 3. Polarisation by Double Refraction

When unpolarised light enters certain anisotropic crystals such as **calcite, quartz, and tourmaline** it splits into two light beams of equal intensities with **perpendicular polarisations**. This phenomenon is called **double refraction** (or birefringence).

- **Ordinary ray (O-ray):** Obeys Snell's law of refraction and travels with the same speed $v_o$ in all directions inside the crystal.
- **Extraordinary ray (E-ray):** Does **not** obey Snell's law in general; its speed $v_e$ varies with direction inside the crystal.
- **Optic axis:** Along one particular fixed direction inside the crystal, the speeds of the two rays are equal ($v_e = v_o$). This direction is called the **optic axis** of the crystal. Note that the optic axis is a *direction*, not a single geometric line in the crystal. Crystals with one optic axis are called **uniaxial crystals**.

In directions perpendicular to the optic axis, uniaxial crystals fall into two categories:

| Crystal Type | Example | Speed Comparison ($\perp$ to optic axis) | Refractive Index Comparison |
| :--- | :--- | :--- | :--- |
| **Negative crystal** | Calcite | $v_e > v_o$ | $\mu_e < \mu_o$ |
| **Positive crystal** | Quartz | $v_e < v_o$ | $\mu_e > \mu_o$ |

### 4. Nicol Prism

A **Nicol prism** is an optical device made from a **calcite crystal** designed to isolate a single plane-polarised beam (the E-ray) from the O-ray.

![Schematic of a Nicol prism showing calcite crystal halves joined by Canada balsam, with total internal reflection of the O-ray and transmission of the E-ray](assets/nicol-prism.webp)
*Figure: Inside a Nicol prism, the O-ray undergoes total internal reflection at the Canada balsam layer while the plane-polarised E-ray is transmitted.*

It is constructed by cutting a calcite crystal diagonally and cementing the two halves back together with a transparent layer of **Canada balsam**. Because calcite is a negative crystal, its refractive index for the O-ray is greater than for the E-ray ($\mu_o > \mu_e$). Crucially, the refractive index of Canada balsam lies **between** those of calcite for the O-ray and E-ray:

$$
\mu_e < \mu_{\text{Canada balsam}} < \mu_o
$$

When unpolarised light enters the Nicol prism:
1. It splits into the O-ray and E-ray by double refraction.
2. For the **O-ray**, Canada balsam acts as an optically *rarer* medium ($\mu_o > \mu_{\text{balsam}}$). At the prism's geometry, the O-ray strikes the Canada balsam layer at an angle greater than the critical angle and undergoes **total internal reflection (TIR)**, after which it is absorbed at a **blackened surface** on the side of the prism.
3. For the **E-ray**, Canada balsam acts as an optically *denser* medium ($\mu_e < \mu_{\text{balsam}}$), so TIR cannot occur. The E-ray passes straight through the Canada balsam layer and emerges as **completely plane-polarised light**.

### 5. Polarisation by Scattering

When unpolarised light is scattered by small particles (such as air molecules):
- Light scattered in directions **perpendicular** ($90^\circ$) to the direction of the incident light is **completely plane-polarised**.
- The **transmitted** light (straight ahead) remains **unpolarised**.
- Light scattered in all other directions is **partially polarised**.

---

## Optical Activity and Specific Rotation

When plane-polarised light passes through certain substances, the plane of polarisation is rotated about the direction of propagation through a certain angle $\theta$. This phenomenon is called **optical activity** (or optical rotation), and such substances are called **optically active** substances.

Depending on the direction of rotation (when looking against the direction of oncoming light):
- **Dextro-rotatory (right-handed):** Rotates the plane of polarisation **clockwise**.
- **Laevo-rotatory (left-handed):** Rotates the plane of polarisation **anti-clockwise**.

**Why does optical activity occur?** It arises from the asymmetry of the molecule or the crystal structure as a whole. For example:
- A solution of **cane-sugar** is dextro-rotatory due to its asymmetrical **molecular structure**.
- Crystals of **quartz** can be dextro- or laevo-rotatory due to **structural (crystal) asymmetry** which completely vanishes when the quartz is fused (melted), because the crystal lattice is destroyed.

### Specific Rotation and Polarimeter

The optical activity of a substance is measured using a **polarimeter** (which places the sample tube between a polariser and a rotatable analyser) and is quantified in terms of **specific rotation** $[\alpha]_\lambda^t$.

Specific rotation is defined as the rotation produced by a solution of length $L = 10\text{ cm} = 1\text{ dm}$ and unit concentration ($C = 1\text{ g/cc}$) for a given wavelength $\lambda$ of light at a given temperature $t$:

$$
[\alpha]_\lambda^t = \frac{\theta}{L \times C}
$$

where:
- $\theta$ is the observed angle of rotation (in degrees),
- $L$ is the length of the sample tube (in $\text{dm}$, where $1\text{ dm} = 10\text{ cm}$),
- $C$ is the concentration of the solution (in $\text{g/cc}$).

---

## Applications of Polarisation

Polarisation is not just a textbook curiosity it underpins technologies across optics, electronics, navigation, and biology:

1. **Determining refractive index:** By measuring the polarising angle $\theta_p$ and applying Brewster's law ($\mu = \tan\theta_p$), the refractive index of dark transparent substances can be determined.
2. **Reducing glare:** Polarising filters block horizontally polarised glare reflected from roads, water, and glass surfaces.
3. **Liquid Crystal Displays (LCDs):** In calculators and watches, numbers and letters are formed by liquid crystals that control light transmission through polarisation.
4. **CD players:** A polarised laser beam acts as a contactless optical needle to read encoded digital data and produce sound from a compact disc.
5. **Three-dimensional (3D) pictures:** Polarisation is used in recording and reproducing 3D images by sending differently polarised views to the left and right eyes.
6. **Solar-compass navigation:** Polarisation of scattered sunlight is used for navigation in a solar-compass in polar regions.
7. **Photoelasticity:** Polarised light is used in optical stress analysis of transparent materials, a technique known as photoelasticity.
8. **Molecular and crystal asymmetry:** Polarisation is used to study structural asymmetries in molecules and crystals through the phenomenon of optical activity.
9. **DNA and RNA surface study:** Polarised light is used to study the surface structure of nucleic acids (DNA and RNA).

---

## Worked Examples

### Example 1: Malus's Law with Unpolarised Incident Light

Unpolarised light of intensity $I_i = 32\text{ W/m}^2$ passes through a polariser and then through an analyser whose transmission axis makes an angle of $30^\circ$ with the polariser's transmission axis. Find the intensity of the light emerging from the analyser.

**Idea / Strategy:** Unpolarised light first loses half its intensity on passing through the polariser ($I_0 = I_i / 2$), and then the resulting plane-polarised light obeys Malus's law ($I = I_0 \cos^2\theta$) at the analyser.

**Step 1: Intensity after the polariser.**

$$
I_0 = \frac{I_i}{2} = \frac{32}{2} = 16\text{ W/m}^2
$$

**Step 2: Apply Malus's law at the analyser for $\theta = 30^\circ$.**

$$
I = I_0 \cos^2(30^\circ) = 16 \times \left(\frac{\sqrt{3}}{2}\right)^2 = 16 \times \frac{3}{4} = 12\text{ W/m}^2
$$

**Answer:** The emerging light has an intensity of $12\text{ W/m}^2$.

---

### Example 2: Three Polaroids in Series

Unpolarised light of intensity $I_i$ is incident on a system of three polaroids $P_1, P_2,$ and $P_3$. The transmission axes of $P_1$ and $P_3$ are perpendicular to each other, while the transmission axis of $P_2$ makes an angle of $45^\circ$ with $P_1$. What fraction of the incident intensity $I_i$ emerges from $P_3$?

**Idea / Strategy:** Apply the unpolarised-to-polarised halving rule at $P_1$, then apply Malus's law sequentially at $P_2$ and $P_3$, using the angle between each pair of *adjacent* polaroids.

**Step 1: Intensity after $P_1$.**

$$
I_1 = \frac{I_i}{2}
$$

**Step 2: Intensity after $P_2$ (angle with $P_1$ is $45^\circ$).**

$$
I_2 = I_1 \cos^2(45^\circ) = \frac{I_i}{2} \times \left(\frac{1}{\sqrt{2}}\right)^2 = \frac{I_i}{2} \times \frac{1}{2} = \frac{I_i}{4}
$$

**Step 3: Intensity after $P_3$.**
Since $P_1$ and $P_3$ are at $90^\circ$ and $P_2$ is at $45^\circ$ to $P_1$, the angle between $P_2$ and $P_3$ is $90^\circ - 45^\circ = 45^\circ$.

$$
I_3 = I_2 \cos^2(45^\circ) = \frac{I_i}{4} \times \frac{1}{2} = \frac{I_i}{8}
$$

**Answer:** A fraction $\frac{1}{8}$ of the incident intensity emerges from $P_3$. (Notice that inserting $P_2$ between crossed polaroids allows light to pass through!)

---

### Example 3: Brewster's Law and Angle of Refraction

A beam of unpolarised light is incident on a transparent glass slab of refractive index $\mu = \sqrt{3}$ at the polarising angle. Find (a) the angle of polarisation $\theta_p$ and (b) the angle of refraction $\theta_r$.

**Idea / Strategy:** Use Brewster's law $\mu = \tan\theta_p$ to find $\theta_p$, and then use the perpendicularity condition $\theta_p + \theta_r = 90^\circ$ to find $\theta_r$.

**Step 1: Find the angle of polarisation $\theta_p$.**

$$
\tan\theta_p = \mu = \sqrt{3} \implies \theta_p = 60^\circ
$$

**Step 2: Find the angle of refraction $\theta_r$.**
At the polarising angle, the reflected and refracted rays are perpendicular:

$$
\theta_p + \theta_r = 90^\circ \implies \theta_r = 90^\circ - 60^\circ = 30^\circ
$$

**Answer:** $\theta_p = 60^\circ$ and $\theta_r = 30^\circ$.

---

### Example 4: Specific Rotation Using a Polarimeter

A $20\text{ cm}$ long polarimeter tube containing a sugar solution of concentration $0.25\text{ g/cc}$ rotates the plane of polarisation by $33^\circ$ clockwise. Calculate the specific rotation of the sugar solution, and state whether it is dextro- or laevo-rotatory.

**Idea / Strategy:** Convert the tube length from centimetres to decimetres ($1\text{ dm} = 10\text{ cm}$) and substitute into $[\alpha]_\lambda^t = \frac{\theta}{L \times C}$.

**Step 1: Convert length to decimetres.**

$$
L = 20\text{ cm} = 2\text{ dm}
$$

**Step 2: Compute specific rotation.**

$$
[\alpha]_\lambda^t = \frac{\theta}{L \times C} = \frac{33^\circ}{2 \times 0.25} = \frac{33^\circ}{0.5} = 66^\circ\text{ dm}^{-1}\text{ (g/cc)}^{-1}
$$

**Step 3: Identify handedness.**
Because the plane of polarisation is rotated clockwise (looking against the direction of light), the solution is **dextro-rotatory**.

**Answer:** Specific rotation is $66^\circ\text{ dm}^{-1}\text{ (g/cc)}^{-1}$, and the solution is dextro-rotatory.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Transmitted intensity (unpolarised $\to$ polariser)** | $I_0 = \frac{I_i}{2}$ | $I_i$: incident unpolarised intensity; $I_0$: transmitted polarised intensity ($\text{W/m}^2$) |
| **Malus's law (intensity)** | $I = I_0 \cos^2\theta$ | $\theta$: angle between transmission axes of polariser and analyser |
| **Malus's law (amplitude)** | $A = A_0 \cos\theta$ | $A_0$: incident polarised amplitude; $A$: transmitted amplitude |
| **Brewster's law** | $\mu = \tan\theta_p$ | $\mu$: refractive index of medium; $\theta_p$: polarising angle |
| **Reflected-refracted angle relation** | $\theta_p + \theta_r = 90^\circ$ | $\theta_r$: angle of refraction at Brewster's angle |
| **Specific rotation** | $[\alpha]_\lambda^t = \frac{\theta}{L \times C}$ | $\theta$: rotation (degrees); $L$: length ($\text{dm}$, $1\text{ dm} = 10\text{ cm}$); $C$: concentration ($\text{g/cc}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to halve unpolarised light at the first polaroid:**
   - *Wrong:* Applying $I = I_i \cos^2\theta$ directly to unpolarised light of intensity $I_i$ passing through a single polariser.
   - *Right:* Unpolarised light always drops to $I_0 = \frac{I_i}{2}$ after the first polariser (independent of the polariser's orientation). Malus's law $\cos^2\theta$ applies at the *second* polaroid (analyser).

2. **Confusing the angle in Malus's law when a third polaroid is inserted:**
   - *Wrong:* Measuring $\theta$ of the third polaroid with respect to the *first* polaroid instead of the *middle* polaroid.
   - *Right:* Always take $\theta$ as the angle between the **adjacent** polaroids through which the light passes sequentially.

3. **Thinking the refracted ray is also completely polarised at Brewster's angle:**
   - *Wrong:* Assuming both reflected and refracted rays are completely plane-polarised at $i = \theta_p$.
   - *Right:* At $i = \theta_p$, only the **reflected** ray is completely plane-polarised; the **refracted** ray is **partially polarised**. For $i \neq \theta_p$, both are partially polarised.

4. **Using centimetres instead of decimetres for $L$ in specific rotation:**
   - *Wrong:* Plugging $L = 20\text{ cm}$ directly into $[\alpha]_\lambda^t = \frac{\theta}{L \times C}$.
   - *Right:* Specific rotation is defined for $L = 10\text{ cm} = 1\text{ dm}$, so always convert $L$ to **decimetres** ($L_{\text{dm}} = L_{\text{cm}} / 10$).

---

## Quick Check (Try It Yourself)

**Question 1:** Unpolarised light of intensity $I_i$ passes through two polaroids whose transmission axes are inclined at $60^\circ$ to each other. What is the intensity of the emergent light?

<details>
<summary>Show Answer & Explanation</summary>

After passing through the first polaroid (polariser), the unpolarised light becomes plane-polarised with intensity:

$$I_0 = \frac{I_i}{2}$$

After passing through the second polaroid (analyser) at $\theta = 60^\circ$, by Malus's law:

$$I = I_0 \cos^2(60^\circ) = \frac{I_i}{2} \times \left(\frac{1}{2}\right)^2 = \frac{I_i}{8}$$

</details>

**Question 2:** Light is incident from air onto a transparent liquid at the polarising angle, and the refracted ray makes an angle of $37^\circ$ with the normal. Find the refractive index of the liquid (take $\tan 53^\circ \approx \frac{4}{3}$).

<details>
<summary>Show Answer & Explanation</summary>

At the polarising angle $\theta_p$, the reflected and refracted rays are perpendicular:

$$\theta_p + \theta_r = 90^\circ \implies \theta_p = 90^\circ - 37^\circ = 53^\circ$$

By Brewster's law:

$$\mu = \tan\theta_p = \tan 53^\circ \approx \frac{4}{3} \approx 1.33$$

</details>

**Question 3:** In a Nicol prism, which ray emerges as plane-polarised light, and what happens to the other ray?

<details>
<summary>Show Answer & Explanation</summary>

The **extraordinary ray (E-ray)** passes through the Canada balsam layer and emerges as plane-polarised light. The **ordinary ray (O-ray)** undergoes **total internal reflection** at the Canada balsam layer (since $\mu_o > \mu_{\text{Canada balsam}} > \mu_e$) and is absorbed at the blackened surface of the prism.

</details>

