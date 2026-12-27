## Introduction

Imagine dropping a small pebble into a calm pond. Immediately, circular ripples spread outward across the water surface. Every particle of water along a single circular crest rises and falls together in perfect unison. Now imagine light radiating from a bulb or a distant star: even though light waves oscillate far too fast for our eyes to track individual crests, they spread outward in much the same way.

Understanding how light propagates as waves rather than just straight-line arrows is essential in optics. While ray optics tells us where light goes, **wavefronts and Huygens' principle** explain *why* light reflects at equal angles, *why* it bends when entering water or glass, and *how* phenomena like interference and diffraction arise.

Before diving in, you only need a few basic prerequisites:
- Familiarity with basic wave properties: speed $v$, frequency $\nu$ (or $f$), wavelength $\lambda$, and phase.
- Basic right-triangle trigonometry ($\sin\theta = \text{opposite} / \text{hypotenuse}$).
- The definition of refractive index from ray optics ($n = c/v$).

---

## Theories of Light: What Each Model Explains

Before we zoom in on wavefronts, it helps to see where wave theory sits in the history of physics. Scientists proposed several models to explain how light travels and interacts with matter. Each theory succeeded for some optical phenomena and failed for others.

### Summary of the Five Theories of Light

- **Newton's Corpuscular Theory:** Light propagates as tiny particles called *corpuscles*, based on the rectilinear propagation of light. Different colours of light correspond to different sizes of corpuscles.
- **Huygens' Wave Theory:** Light travels as waves through a hypothetical medium called *ether* (assumed to have high elasticity and very low density). Huygens initially proposed longitudinal light waves, though it was later established that light waves are transverse.
- **Maxwell's Electromagnetic (EM) Wave Theory:** Light travels as transverse electromagnetic waves consisting of oscillating electric and magnetic fields, requiring no material medium. In free space, their speed is

$$
c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}
$$

- **Einstein's Quantum Theory:** Light is produced, absorbed, and propagated as discrete packets of energy called *photons*, each carrying energy

$$
E = h\nu = \frac{hc}{\lambda}
$$

  where $h = 6.6 \times 10^{-34}\text{ J}\cdot\text{s}$ is Planck's constant, $\nu$ is frequency, and $\lambda$ is wavelength. (Note: in units, read $\text{J s}$ as joule-seconds.)
- **Dual Theory of Light:** Light exhibits both particle and wave characteristics. Its wave nature dominates when light interacts with light (such as interference and diffraction), while its particle nature dominates when light interacts with matter (microscopic particles, such as in the photoelectric effect).

### Comparison of Optical Phenomena Across Theories

The table below shows which optical phenomena are explained ($\checkmark$) and which are not explained ($\times$) by each of the five theories.

| S.No. | Optical Phenomenon | Corpuscular | Wave | EM Wave | Quantum | Dual |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| (i) | Rectilinear propagation | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ |
| (ii) | Reflection | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ |
| (iii) | Refraction | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ | $\checkmark$ |
| (iv) | Dispersion | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (v) | Interference | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (vi) | Diffraction | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (vii) | Polarisation | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (viii) | Double refraction | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (ix) | Doppler's effect | $\times$ | $\checkmark$ | $\checkmark$ | $\times$ | $\checkmark$ |
| (x) | Photoelectric effect | $\times$ | $\times$ | $\times$ | $\checkmark$ | $\checkmark$ |

Notice that wave theory and EM wave theory explain every wave phenomenon from dispersion to Doppler's effect, while only the quantum and dual theories explain the photoelectric effect. The dual theory is the only framework that accounts for all ten phenomena.

---

## Wavefronts and Rays

### What Is a Wavefront?

Think back to the stone thrown into a pond. At any instant, a photograph of the water surface shows circular rings where the water disturbance is maximum. Every point on one of these rings is at the exact same distance from the source, so all points on the ring oscillate in phase.

A **wavefront** is defined as **a surface of constant phase**. In other words, it is the locus of all points in a medium that are oscillating in the same phase at a given instant.

The speed with which the wavefront moves outward from the source is called the **wave speed** $v$. The energy of the wave travels outward in a direction perpendicular to the wavefront.

### Rays and the Two General Principles

In three-dimensional space, light from a point source forms concentric spherical wavefronts. The energy travels outward along straight lines emerging radially from the source. These lines are called **rays**.

If you measure the spacing between any pair of wavefronts along different rays in a uniform medium, you get the exact same distance. This gives us two fundamental principles that we will use to derive the laws of reflection and refraction:

1. **Rays are perpendicular to wavefronts.**
2. **The time taken by light to travel from one wavefront to another is the same along any ray.**

---

## Types of Wavefronts: Spherical, Cylindrical, and Plane

The shape of a wavefront depends on the geometry of the light source and how far away you observe it. As a wave spreads out over a larger area, its energy is distributed over a wider surface, which determines how its **intensity** $I$ and **amplitude** $A$ vary with distance $r$ from the source.

### Spherical Wavefront

A **point source** in a homogeneous, isotropic three-dimensional medium emits waves equally in all directions. The locus of points at a constant distance $r$ from the point source is a sphere, producing **spherical wavefronts**. The rays diverge radially outward from the point source. Because the surface area of a sphere scales as $4\pi r^2$, the intensity and amplitude vary as:

![Diagram of concentric spherical wavefronts with outward radial rays](assets/spherical-wavefront-rays.webp)
*Figure: Concentric spherical wavefronts expand outward from a central point source, with straight rays pointing radially perpendicular to every wavefront surface.*

$$
I \propto \frac{1}{r^2}, \qquad A \propto \frac{1}{r}
$$

### Cylindrical Wavefront

A **linear source** such as a narrow straight slit illuminated by another source behind it produces **cylindrical wavefronts**. Points at a fixed perpendicular distance $r$ from the line source lie on a coaxial cylinder, and the rays diverge radially perpendicular to the axis of the cylinder. Because the lateral surface area of a cylinder scales as $2\pi r L$, the intensity and amplitude vary as:

$$
I \propto \frac{1}{r}, \qquad A \propto \frac{1}{\sqrt{r}}
$$

### Plane Wavefront

If you examine a small portion of a spherical or cylindrical wavefront very far away from the source ($r \to \infty$), its curvature becomes negligible. The wavefronts behave like **parallel planes**, and the rays are parallel straight lines perpendicular to these planes. This is called a **plane wavefront**. Since the cross-sectional area of a parallel beam does not spread with distance, the intensity and amplitude remain constant with $r$:

$$
I \propto r^0, \qquad A \propto r^0
$$

### Comparison of Wavefront Types

| Type of Wavefront | Source Geometry | Ray Geometry | Intensity ($I$) | Amplitude ($A$) |
| :--- | :--- | :--- | :---: | :---: |
| Spherical | Point source | Radially diverging from a point | $I \propto \frac{1}{r^2}$ | $A \propto \frac{1}{r}$ |
| Cylindrical | Line source (narrow slit) | Radially diverging from a line | $I \propto \frac{1}{r}$ | $A \propto \frac{1}{\sqrt{r}}$ |
| Plane | Distant point or line source | Parallel lines | $I \propto r^0$ | $A \propto r^0$ |

---

## Huygens' Principle and Geometrical Construction

In the seventeenth century, the Dutch physicist and astronomer Christiaan Huygens gave a geometrical method to determine the future position and shape of a wavefront from its current position.

```mermaid
flowchart LR
    A["Wavefront F1 at t = 0"] --> B["Every point on F1 acts as a secondary source"]
    B --> C["Secondary spherical wavelets expand to radius vt in time t"]
    C --> D["Forward tangent envelope forms new wavefront F2"]
    D --> E["Repeat from F2 to get F3 after another time t"]
```

### Step-by-Step Construction for a Plane Wave

1. **Initial Wavefront ($t = 0$):** Consider a wavefront $F_1$ at time $t = 0$. It separates the undisturbed region ahead of the wave from the region the wave has already reached.
2. **Secondary Wavelets:** Every point on $F_1$ (such as $A_1, B_1, C_1, D_1$) acts as a new source of waves and emits a spherical wave called a **secondary wavelet**. After a time $t$, each spherical wavelet has radius $vt$, where $v$ is the wave speed in the medium.
3. **Forward Envelope ($F_2$):** After time $t$, the disturbance has reached all points within the region covered by these spheres. The outer boundary surface tangent to all these secondary wavelets is the new wavefront $F_2$. This tangent surface is called the **forward envelope** of the secondary wavelets.
4. **Rays and Equal Travel Time:** If the secondary wavelet from point $A_1$ on $F_1$ touches $F_2$ at $A_2$, the line segment $A_1 A_2$ is a **ray**. Because a radius to a point of tangency is perpendicular to the tangent surface, $A_1 A_2$ is perpendicular to both $F_1$ and $F_2$ and has length $vt$. When the wave speed $v$ is uniform throughout the medium, the distance $vt$ between $F_1$ and $F_2$ is the same along every ray, and the travel time $t$ is identical along every ray.
5. **Iteration:** Repeating this geometrical construction starting from $F_2$ gives the next wavefront $F_3$ after another time $t$, and so on.

![Huygens' principle diagram showing secondary wavelets forming a new wavefront](assets/huygens-wave-propagation.webp)
*Figure: Points along an initial wavefront act as sources of expanding secondary wavelets whose forward tangent envelope forms the subsequent wavefront.*

In a material medium (like water), each oscillating particle sets its neighbours into oscillation, providing a physical picture for secondary sources. Even in vacuum where no material medium exists, the exact same geometrical construction holds true for light waves.

---

## Modified Huygens' Construction: Law of Reflection and Law of Refraction

When a wavefront strikes a boundary between two media or reflects off a mirror different points on the wavefront hit the surface at different times. To handle this, we use a **modified Huygens' construction** in which secondary wavelets start at different times.

We can derive both laws in two complementary ways: directly from the **forward envelope of secondary wavelets**, and from the **equal travel time principle** along rays.

### Derivation of the Law of Refraction (Snell's Law)

Consider a plane wavefront $AB$ in medium 1 (wave speed $v_1$) incident at an angle $i$ on a plane boundary $AC$ separating medium 1 from medium 2 (wave speed $v_2$).

![Huygens' construction of a plane wavefront refracting at a boundary into a slower medium](content/jee/physics/electromagnetic-waves/assets/huygens-wavefront-refraction.webp)
*Figure: An incident plane wavefront strikes a boundary obliquely, generating secondary wavelets that travel slower in the second medium and form a tilted refracted wavefront.*

1. **Time to reach the boundary:** At the instant point $A$ on the incident wavefront touches the boundary, point $B$ is still in medium 1 at a perpendicular distance $BC$ from the boundary. From right triangle $ABC$,

$$
BC = AC \sin i
$$

   The time $t$ taken by the disturbance at $B$ to travel to $C$ in medium 1 is

$$
t = \frac{BC}{v_1} = \frac{AC \sin i}{v_1}
$$

2. **Secondary wavelets in medium 2:** During this same time $t$, the secondary wavelet originating from $A$ travels into medium 2 and grows into a sphere (or circle in 2D cross-section) of radius $v_2 t$. Meanwhile, a point $D$ between $A$ and $C$ is struck later, so its wavelet has a smaller radius, and the wavelet at $C$ has just started (zero radius).
3. **Refracted wavefront:** The new wavefront $EC$ in medium 2 is the plane passing through $C$ and tangent to the sphere of radius $v_2 t$ centred at $A$. Since $AE$ is the radius to the point of tangency $E$, $\angle AEC = 90^\circ$ and $AE = v_2 t$. If $r'$ is the angle the refracted wavefront makes with the boundary $AC$, then from right triangle $AEC$:

$$
AE = v_2 t = AC \sin r' \implies t = \frac{AC \sin r'}{v_2}
$$

4. **Equating the times:** Equating the two expressions for $t$ gives

$$
\frac{AC \sin i}{v_1} = \frac{AC \sin r'}{v_2}
$$

$$
\frac{\sin i}{\sin r'} = \frac{v_1}{v_2} = n_{21}
$$

   where $n_{21}$ is the refractive index of medium 2 with respect to medium 1. This is **Snell's law of refraction**.

If medium 1 is vacuum (speed $c$), then

$$
\frac{\sin i}{\sin r'} = \frac{c}{v_2} = n_2
$$

where $n_2$ is the absolute refractive index of medium 2. Similarly, $n_1 = c/v_1$, which gives

$$
n_{21} = \frac{v_1}{v_2} = \frac{c / n_1}{c / n_2} = \frac{n_2}{n_1}
$$

Since the absolute refractive index of air is about $1.0003$ (very close to $1$), refractive indices are practically measured with respect to air. For water, $n_1 = 1.33$, which predicts $v_1 = c / 1.33 \approx 0.75c$. Foucault's measurement of the speed of light in water in 1850 confirmed this prediction of the wave theory.

### Derivation of the Law of Reflection

For reflection, the wavefront stays in medium 1 (speed $v_1$). When point $A$ on the incident wavefront touches the reflecting surface, point $B$ takes time $t = \frac{AC \sin i}{v_1}$ to reach $C$. During this time $t$, the secondary wavelet from $A$ travels back into medium 1 with radius $v_1 t$.

The reflected wavefront is the tangent from $C$ to this sphere of radius $v_1 t$ centred at $A$, making an angle $r$ with the surface. Thus $v_1 t = AC \sin r$. Equating the two expressions for $t$ in the same medium ($v_1$) yields:

$$
\frac{AC \sin i}{v_1} = \frac{AC \sin r}{v_1} \implies \sin i = \sin r \implies i = r
$$

### Alternative Derivation Using Equal Travel Time Along Rays

We can also derive both laws using the rule that **all rays take the exact same time to travel between an incident wavefront and a reflected/refracted wavefront**.

#### Reflection via Equal Time

Consider a ray $POQ$ normal to both the incident wavefront (making angle $i$ with the surface $AB$) and the reflected wavefront (making angle $r$ with $AB$), striking the surface at point $O$. The total time taken from $P$ to $Q$ is:

$$
t_{PQ} = \frac{PO}{v_1} + \frac{OQ}{v_1} = \frac{AO \sin i}{v_1} + \frac{OB \sin r}{v_1}
$$

Since $OB = AB - OA$, we substitute to get:

$$
t_{PQ} = \frac{OA \sin i + (AB - OA)\sin r}{v_1} = \frac{AB \sin r + OA(\sin i - \sin r)}{v_1}
$$

Different rays strike the surface at different points $O$, meaning $OA$ varies from ray to ray. For the travel time $t_{PQ}$ to be the same for *all* rays, it must be independent of $OA$. Therefore, the coefficient of $OA$ must be zero:

$$
\sin i - \sin r = 0 \implies \sin i = \sin r \implies i = r
$$

#### Refraction via Equal Time

Similarly, for a ray $POR$ passing from medium 1 (speed $v_1$) into medium 2 (speed $v_2$) across boundary $AC$, the total travel time from $P$ to $R$ is:

$$
t_{PR} = \frac{PO}{v_1} + \frac{OR}{v_2} = \frac{OA \sin i}{v_1} + \frac{(AC - OA)\sin r'}{v_2}
$$

Grouping terms containing $OA$:

$$
t_{PR} = \frac{AC \sin r'}{v_2} + OA\left(\frac{\sin i}{v_1} - \frac{\sin r'}{v_2}\right)
$$

For $t_{PR}$ to be independent of which ray we choose (independent of $OA$), the coefficient of $OA$ must vanish:

$$
\frac{\sin i}{v_1} - \frac{\sin r'}{v_2} = 0 \implies \frac{\sin i}{\sin r'} = \frac{v_1}{v_2} = n_{21}
$$

---

## Wavefronts Through Prisms, Lenses, and Mirrors

Once we understand that light slows down in a denser medium and that travel time between wavefronts is equal along all rays, the action of optical instruments becomes visually obvious:

![Diagram of parallel plane wavefronts passing through a converging lens and curving toward a focus](assets/wavefront-convex-lens.webp)
*Figure: Parallel plane wavefronts slow down more in the thicker center of a converging lens than at the edges, emerging as converging spherical wavefronts directed toward the focal point.*

- **Thin Prism:** When a plane wavefront enters a prism, the bottom portion travels through the greatest thickness of glass and is delayed the most (since light travels slower in glass). As a result, the emerging wavefront is tilted toward the thicker base.
- **Convex Lens:** The central portion of an incident plane wavefront passes through the thickest part of the lens and is delayed the most, while the outer edges travel mostly through air and race ahead. The emerging wavefront has a depression at the centre it becomes a **converging spherical wavefront** heading toward the focus. Even though the central ray travels a shorter geometrical path than the edge ray, the slower speed in glass makes the total travel time from object to image identical along every ray.
- **Concave Mirror:** The central part of a plane wavefront has to travel farther to reach the mirror and return compared to the edges. Thus, the edges are reflected earlier and race ahead, producing a **converging spherical wavefront** that focuses to a point.

---

## Progressive Worked Examples

### Example 1: Comparing Amplitude and Intensity for Spherical vs. Cylindrical Wavefronts

A point source and a linear slit source each emit monochromatic light in a uniform medium. At a distance $r_1 = 2\text{ m}$ from each source, the wave amplitude is $A_0$ and the intensity is $I_0$. Find the amplitude and intensity at a distance $r_2 = 8\text{ m}$ for (a) the point source and (b) the linear slit source.

**Idea / Strategy:** Identify the wavefront geometry from the source type, then apply the corresponding scaling laws for intensity $I$ and amplitude $A$ with distance $r$.

**Step 1: Point source (Spherical wavefront).**
For a spherical wavefront, $I \propto \frac{1}{r^2}$ and $A \propto \frac{1}{r}$. Taking ratios between $r_2 = 8\text{ m}$ and $r_1 = 2\text{ m}$:

$$
\frac{I_2}{I_0} = \left(\frac{r_1}{r_2}\right)^2 = \left(\frac{2}{8}\right)^2 = \frac{1}{16} \implies I_2 = \frac{I_0}{16}
$$

$$
\frac{A_2}{A_0} = \frac{r_1}{r_2} = \frac{2}{8} = \frac{1}{4} \implies A_2 = \frac{A_0}{4}
$$

**Step 2: Linear slit source (Cylindrical wavefront).**
For a cylindrical wavefront, $I \propto \frac{1}{r}$ and $A \propto \frac{1}{\sqrt{r}}$. Taking ratios:

$$
\frac{I_2}{I_0} = \frac{r_1}{r_2} = \frac{2}{8} = \frac{1}{4} \implies I_2 = \frac{I_0}{4}
$$

$$
\frac{A_2}{A_0} = \sqrt{\frac{r_1}{r_2}} = \sqrt{\frac{2}{8}} = \frac{1}{2} \implies A_2 = \frac{A_0}{2}
$$

---

### Example 2: Secondary Wavelet Radius During Refraction

A plane wavefront in air ($n_1 \approx 1$, $c = 3 \times 10^8\text{ m/s}$) is incident on a calm water surface ($n_2 = 1.33$) at an angle of incidence $i = 30^\circ$. If the wavefront segment $AC$ along the boundary has length $10\text{ cm}$, calculate:
(a) the time $t$ taken by the wavefront to travel from $B$ to $C$ in air, and
(b) the radius of the secondary wavelet in water centred at $A$ after this time $t$.

**Idea / Strategy:** Use the triangle geometry $BC = AC \sin i$ to find the travel time $t$ in air, then compute the speed of light in water $v_2 = c/n_2$ to find the wavelet radius $v_2 t$.

**Step 1: Find the time $t$ in air.**
Given $AC = 10\text{ cm} = 0.10\text{ m}$ and $i = 30^\circ$:

$$
BC = AC \sin 30^\circ = 0.10 \times 0.5 = 0.05\text{ m}
$$

Since the speed in air is $v_1 \approx c = 3 \times 10^8\text{ m/s}$:

$$
t = \frac{BC}{v_1} = \frac{0.05}{3 \times 10^8} \approx 1.67 \times 10^{-10}\text{ s}
$$

**Step 2: Find the speed of light in water and the wavelet radius.**
In water ($n_2 = 1.33$):

$$
v_2 = \frac{c}{n_2} = \frac{3 \times 10^8}{1.33} \approx 2.26 \times 10^8\text{ m/s}
$$

The radius of the secondary wavelet centred at $A$ after time $t$ is:

$$
AE = v_2 t = \frac{c}{n_2} \times \frac{0.05}{c} = \frac{0.05}{1.33} \approx 0.0376\text{ m} = 3.76\text{ cm}
$$

---

### Example 3: Refraction Angle Using Huygens' Construction

Using the result from Example 2 ($AC = 10\text{ cm}$, $i = 30^\circ$, $AE = 3.76\text{ cm}$), determine the angle $r'$ that the refracted wavefront makes with the water surface, and verify Snell's law.

**Idea / Strategy:** In the right triangle $AEC$ formed by the refracted wavefront, $\sin r' = AE / AC$. Compare this with $n_1 \sin i = n_2 \sin r'$.

**Step 1: Calculate $\sin r'$ from the wavefront triangle $AEC$.**

$$
\sin r' = \frac{AE}{AC} = \frac{3.76\text{ cm}}{10\text{ cm}} = 0.376
$$

$$
r' = \arcsin(0.376) \approx 22.1^\circ
$$

**Step 2: Verify Snell's law.**

$$
\frac{\sin i}{\sin r'} = \frac{\sin 30^\circ}{0.376} = \frac{0.500}{0.376} \approx 1.33 = \frac{n_2}{n_1} = \frac{v_1}{v_2}
$$

The angle of refraction is $r' \approx 22.1^\circ$, which matches Snell's law exactly.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Speed of EM wave in free space | $c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}$ | $c = 3 \times 10^8\text{ m/s}$ |
| Photon energy | $E = h\nu = \frac{hc}{\lambda}$ | $h = 6.6 \times 10^{-34}\text{ J s}$; $E$ in $\text{J}$ |
| Spherical wavefront scaling | $I \propto \frac{1}{r^2}, \; A \propto \frac{1}{r}$ | Point source at distance $r$ |
| Cylindrical wavefront scaling | $I \propto \frac{1}{r}, \; A \propto \frac{1}{\sqrt{r}}$ | Line source at distance $r$ |
| Plane wavefront scaling | $I \propto r^0, \; A \propto r^0$ | Constant intensity and amplitude |
| Secondary wavelet radius | $R = vt$ | $v$ = wave speed ($\text{m/s}$), $t$ = time ($\text{s}$) |
| Law of reflection | $i = r$ | Angles measured between wavefront and surface (or ray and normal) |
| Snell's law of refraction | $\frac{\sin i}{\sin r'} = \frac{v_1}{v_2} = n_{21} = \frac{n_2}{n_1}$ | $n_{21}$ = relative refractive index (dimensionless) |
| Absolute refractive index | $n = \frac{c}{v}$ | $v$ = wave speed in medium ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming Newton's corpuscular theory or Huygens' wave theory can explain the photoelectric effect.
   **Right:** Only Einstein's quantum theory and the dual theory of light explain the photoelectric effect. Wave theory and EM wave theory fail to explain it.

2. **Wrong:** Thinking that all secondary wavelets in reflection and refraction start at the same instant $t = 0$.
   **Right:** In reflection and refraction at an oblique boundary, different points on the incident wavefront strike the boundary at different times, so secondary wavelets start at different times (their radii range from $v_2 t$ at $A$ down to $0$ at $C$).

3. **Wrong:** Confusing the amplitude scaling of a cylindrical wavefront ($A \propto 1/r$) with that of a spherical wavefront.
   **Right:** For a cylindrical wavefront, intensity falls as $I \propto 1/r$, so amplitude falls as $A \propto 1/\sqrt{r}$ (since $I \propto A^2$). Only a spherical wavefront has $A \propto 1/r$ and $I \propto 1/r^2$.

4. **Wrong:** Thinking that a ray passing through the centre of a convex lens takes less time than a ray passing near the edge because its geometrical path is shorter.
   **Right:** The total travel time from an object point to its image point is the **same** along every ray; the central ray travels through a greater thickness of glass where light moves slower, compensating for the shorter geometrical path.

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following optical phenomena CANNOT be explained by Huygens' wave theory or Maxwell's EM wave theory, and requires quantum or dual theory?
(A) Polarisation  
(B) Double refraction  
(C) Photoelectric effect  
(D) Doppler's effect  

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** (C) Photoelectric effect.

Huygens' wave theory and Maxwell's EM wave theory explain rectilinear propagation, reflection, refraction, dispersion, interference, diffraction, polarisation, double refraction, and Doppler's effect. They cannot explain the photoelectric effect, which is explained by Einstein's quantum theory and the dual theory of light.

</details>

**Question 2:** A plane wavefront travels from medium 1 (wave speed $v_1$) into medium 2 (wave speed $v_2$). If the incident wavefront makes an angle $i$ with the boundary and the refracted wavefront makes an angle $r'$ with the boundary, how are $\sin i$, $\sin r'$, $v_1$, and $v_2$ related?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:**

$$\frac{\sin i}{\sin r'} = \frac{v_1}{v_2} = n_{21}$$

By modified Huygens' construction, the time for the wavefront to travel $BC = AC \sin i$ in medium 1 equals the time for the secondary wavelet from $A$ to grow to radius $AE = AC \sin r'$ in medium 2, giving $\frac{AC \sin i}{v_1} = \frac{AC \sin r'}{v_2}$.

</details>

**Question 3:** A narrow illuminated slit produces wavefronts in a uniform medium. If you double your perpendicular distance $r$ from the slit, by what factor do the intensity $I$ and amplitude $A$ change?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Intensity becomes $\frac{1}{2}$ of its original value, and amplitude becomes $\frac{1}{\sqrt{2}}$ of its original value.

A linear slit source produces **cylindrical wavefronts**, for which $I \propto \frac{1}{r}$ and $A \propto \frac{1}{\sqrt{r}}$. Doubling $r$ halves the intensity and divides the amplitude by $\sqrt{2}$.

</details>

