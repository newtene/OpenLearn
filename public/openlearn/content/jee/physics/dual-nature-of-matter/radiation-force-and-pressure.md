# Force and Pressure due to Radiation

## Introduction

We usually think of light as something weightless it illuminates a room, warms our skin, and lets us see, without ever feeling like a physical push. Yet light carries momentum, and whenever light hits a surface, it exerts a real mechanical force and pressure on that surface. In space, where there is no air resistance, this tiny "push" of sunlight is strong enough to propel spacecraft equipped with giant reflective sails, and in modern physics laboratories, focused laser beams can trap and levitate microscopic particles.

![Diagram of the 1903 Nichols radiometer torsion balance used to measure radiation pressure](assets/nichols-radiometer-setup.webp)
*Figure: Historical torsion-balance apparatus designed by Nichols and Hull to detect and measure the tiny mechanical pressure exerted by a light beam.*

To picture why light pushes, imagine throwing a stream of tiny rubber balls at a wall. If the balls stick to the wall like clay, they transfer their forward momentum to the wall. If they bounce straight back like elastic tennis balls, they undergo twice the change in momentum and push the wall twice as hard. Photons the particles of light behave in the exact same way when they are absorbed or reflected by a surface.

Before diving in, you only need two familiar ideas:
- **Photon energy and momentum:** A photon of wavelength $\lambda$ and frequency $\nu$ carries energy $E = h\nu = \frac{hc}{\lambda}$ and linear momentum $p = \frac{h}{\lambda} = \frac{E}{c}$, where $h$ is Planck's constant and $c$ is the speed of light in vacuum.
- **Newton's second law:** Force equals the rate of change of momentum ($F = \frac{\Delta p}{\Delta t}$), and pressure equals the normal force per unit area ($P = \frac{F_{\perp}}{A}$).

---

## Photon Momentum and Surface Coefficients

Every photon in a monochromatic light beam of wavelength $\lambda$ travels at speed $c$ and carries a definite linear momentum of magnitude:

$$
p = \frac{h}{\lambda} = \frac{E}{c}
$$

When a beam of light of intensity $I$ falls on a surface, each photon either gets **absorbed** by the surface or **reflected** back (assuming **no transmission** through the surface). We describe the surface using two dimensionless coefficients:
- **Absorption coefficient ($a$):** The fraction of incident photons absorbed by the surface.
- **Reflection coefficient ($r$):** The fraction of incident photons reflected by the surface.

Because no photons pass through the surface, every incident photon is either absorbed or reflected, which gives the fundamental constraint:

$$
a + r = 1
$$

This simple relation lets us write the absorption coefficient in terms of $r$ as $a = 1 - r$ whenever we analyze partially reflecting surfaces.

---

## Normal Incidence on a Surface

Consider a parallel beam of light of intensity $I$ and wavelength $\lambda$ falling **perpendicularly (normally)** on a flat surface of area $A$.

Before looking at specific surfaces, let us count how many photons strike the area $A$ every second. Since intensity $I$ is the energy crossing unit normal area per unit time, the total energy incident per unit time is $IA$. Dividing this power by the energy of a single photon ($h\nu = \frac{hc}{\lambda}$) gives the number of photons incident per unit time, $n$:

$$
n = \frac{IA}{h\nu} = \frac{IA\lambda}{hc}
$$

Now let us see what happens to the momentum of these photons in three distinct cases.

### Case I: Perfectly Absorbing Surface ($a = 1, r = 0$)

When the surface is completely black and absorbs every photon, each photon arrives with downward momentum $\frac{h}{\lambda}$ and ends with zero momentum. Therefore, the change in momentum of one photon is:

$$
\Delta p = \frac{h}{\lambda} \quad \text{(upward)}
$$

Multiplying this single-photon momentum change by the number of photons arriving per second ($n$) gives the total rate of change of momentum of the photons:

$$
F_{\text{photons}} = n \Delta p = \left(\frac{IA\lambda}{hc}\right) \cdot \frac{h}{\lambda} = \frac{IA}{c} \quad \text{(upward)}
$$

Notice how the wavelength $\lambda$ and Planck's constant $h$ cancel out completely! By Newton's third law, the force $F$ exerted by the light beam on the plate is equal and opposite:

$$
F = \frac{IA}{c} \quad \text{(downward)}
$$

Dividing this normal force by the surface area $A$ gives the **radiation pressure** $P$:

$$
P = \frac{F}{A} = \frac{I}{c}
$$

### Case II: Perfectly Reflecting Surface ($r = 1, a = 0$)

When the surface is a perfect mirror, each photon arrives with downward momentum $\frac{h}{\lambda}$ and bounces straight back with upward momentum $\frac{h}{\lambda}$. Reversing direction doubles the momentum change of a single photon:

$$
\Delta p = \frac{h}{\lambda} - \left(-\frac{h}{\lambda}\right) = \frac{2h}{\lambda} \quad \text{(upward)}
$$

Multiplying by the photon arrival rate $n = \frac{IA\lambda}{hc}$ gives the force on the plate:

$$
F = \left(\frac{IA\lambda}{hc}\right) \cdot \frac{2h}{\lambda} = \frac{2IA}{c} \quad \text{(downward)}
$$

Dividing by area $A$ gives the radiation pressure for normal reflection:

$$
P = \frac{2I}{c}
$$

### Case III: Partially Absorbing and Reflecting Surface ($0 < r < 1, a + r = 1$)

In real surfaces, a fraction $r$ of the incident photons are reflected and the remaining fraction $a = 1 - r$ are absorbed. We can find the total force by adding the contributions from both groups of photons:

- **Number of reflected photons per unit time:** $n_r = \frac{IA\lambda}{hc} r$
- **Number of absorbed photons per unit time:** $n_a = \frac{IA\lambda}{hc}(1 - r)$

For the absorbed photons, each undergoes a momentum change of $\frac{h}{\lambda}$, producing a downward force $F_a$:

$$
F_a = \frac{IA\lambda}{hc}(1 - r) \cdot \frac{h}{\lambda} = \frac{IA}{c}(1 - r) \quad \text{(downward)}
$$

For the reflected photons, each undergoes a momentum change of $\frac{2h}{\lambda}$, producing a downward force $F_r$:

$$
F_r = \frac{IA\lambda}{hc} r \cdot \frac{2h}{\lambda} = \frac{2IAr}{c} \quad \text{(downward)}
$$

Since both $F_a$ and $F_r$ act in the same downward direction, the total force $F$ is simply their sum:

$$
F = F_a + F_r = \frac{IA}{c}(1 - r) + \frac{2IAr}{c} = \frac{IA}{c}(1 + r) \quad \text{(downward)}
$$

Dividing by the area $A$ gives the general radiation pressure formula at normal incidence:

$$
P = \frac{F}{A} = \frac{I}{c}(1 + r)
$$

Notice that setting $r = 0$ immediately recovers Case I ($P = \frac{I}{c}$), and setting $r = 1$ recovers Case II ($P = \frac{2I}{c}$).

| Surface Type | Coefficients | Force on Plate ($F$) | Radiation Pressure ($P$) |
| :--- | :--- | :--- | :--- |
| Perfectly Absorbing | $a = 1, r = 0$ | $\frac{IA}{c}$ | $\frac{I}{c}$ |
| Perfectly Reflecting | $r = 1, a = 0$ | $\frac{2IA}{c}$ | $\frac{2I}{c}$ |
| Partially Reflecting | $0 < r < 1, a + r = 1$ | $\frac{IA}{c}(1 + r)$ | $\frac{I}{c}(1 + r)$ |

---

## Oblique Incidence at Angle $\theta$

Now suppose the light beam strikes the flat surface of area $A$ at an angle $\theta$ measured from the **normal** (vertical) to the surface. Two important changes happen compared to normal incidence:

![Radiation pressure reflection](assets/radiation-pressure-reflection.webp)
*Figure: Radiation pressure reflection*

1. **The effective cross-sectional area of the beam is smaller:** Intensity $I$ is defined as power per unit *normal* area ($I = \frac{P_{\text{beam}}}{A \cos\theta}$). Therefore, the energy hitting the slanted surface of area $A$ per unit time is $IA \cos\theta$, and the number of photons hitting the surface per unit time is:

$$
n = \frac{IA \cos\theta \cdot \lambda}{hc}
$$

2. **Momentum has both normal and tangential components:** A photon approaching at angle $\theta$ to the vertical has a normal (downward) momentum component $\frac{h}{\lambda}\cos\theta$ and a tangential (horizontal) momentum component $\frac{h}{\lambda}\sin\theta$.

Let us analyze all three surface cases under oblique incidence.

### Case I: Perfectly Absorbing Surface ($a = 1, r = 0$)

Each absorbed photon starts with momentum $\frac{h}{\lambda}$ directed downward at angle $\theta$ to the vertical and ends with zero momentum. Thus, the change in momentum of each photon is $\frac{h}{\lambda}$ directed upward at angle $\theta$ to the vertical.

Multiplying by the photon rate $n = \frac{IA \cos\theta \cdot \lambda}{hc}$ gives the total force on the plate:

$$
F = \left(\frac{IA \cos\theta \cdot \lambda}{hc}\right) \cdot \frac{h}{\lambda} = \frac{IA \cos\theta}{c}
$$

This force points **downward at angle $\theta$ to the vertical** (along the direction of the incident beam). However, **pressure** is defined as the *normal* force per unit area ($P = \frac{F \cos\theta}{A}$). Taking the vertical component $F \cos\theta$ gives:

$$
P = \frac{F \cos\theta}{A} = \frac{IA \cos^2\theta}{cA} = \frac{I}{c}\cos^2\theta
$$

### Case II: Perfectly Reflecting Surface ($r = 1, a = 0$)

When a photon reflects elastically at angle $\theta$ to the normal, we resolve its momentum into components parallel and perpendicular to the surface:
- **Parallel (horizontal) component:** $\frac{h}{\lambda}\sin\theta$ before reflection and $\frac{h}{\lambda}\sin\theta$ after reflection (in the same horizontal direction). There is **zero change** in horizontal momentum.
- **Perpendicular (vertical) component:** $\frac{h}{\lambda}\cos\theta$ downward before reflection, and $\frac{h}{\lambda}\cos\theta$ upward after reflection.

Therefore, the net change in momentum of one reflected photon is purely normal to the surface:

$$
\Delta p = \frac{2h}{\lambda}\cos\theta \quad \text{(upward)}
$$

Multiplying by the photon rate $n = \frac{IA \cos\theta \cdot \lambda}{hc}$ gives the force on the plate:

$$
F = \left(\frac{IA \cos\theta \cdot \lambda}{hc}\right) \cdot \frac{2h}{\lambda}\cos\theta = \frac{2IA \cos^2\theta}{c} \quad \text{(downward, normal to surface)}
$$

Because this entire force acts normal to the surface, dividing by $A$ directly gives the radiation pressure:

$$
P = \frac{F}{A} = \frac{2I \cos^2\theta}{c}
$$

### Case III: Partially Absorbing and Reflecting Surface ($0 < r < 1, a + r = 1$)

When a fraction $r$ of the photons reflect and a fraction $a = 1 - r$ are absorbed, the photon rates are:
- **Reflected photons per unit time:** $n_r = \frac{IA \cos\theta \cdot \lambda r}{hc}$
- **Absorbed photons per unit time:** $n_a = \frac{IA \cos\theta \cdot \lambda}{hc}(1 - r)$

Each group produces a force in a different direction:
- **Force due to absorbed photons ($F_a$):** Acts at angle $\theta$ to the vertical (along the incident beam):

$$
F_a = \frac{IA \cos\theta}{c}(1 - r)
$$

- **Force due to reflected photons ($F_r$):** Acts vertically downward (normal to the surface):

$$
F_r = \frac{2IAr \cos^2\theta}{c}
$$

Because $\vec{F}_a$ and $\vec{F}_r$ are inclined at angle $\theta$ to each other, we combine them using vector addition ($F_R = \sqrt{F_r^2 + F_a^2 + 2 F_a F_r \cos\theta}$), which yields the resultant force magnitude:

$$
F_R = \frac{IA \cos\theta}{c}\sqrt{(1 - r)^2 + 4r^2\cos^2\theta + 4r(r - 1)\cos^2\theta}
$$

To find the **radiation pressure**, we only need the total *normal* component of force divided by area $A$, which is $\frac{F_a \cos\theta + F_r}{A}$:

$$
P = \frac{F_a \cos\theta + F_r}{A} = \frac{IA \cos\theta (1 - r)\cos\theta}{cA} + \frac{2IAr \cos^2\theta}{cA}
$$

Simplifying this expression gives:

$$
P = \frac{I \cos^2\theta}{c}(1 - r) + \frac{I \cos^2\theta}{c}(2r) = \frac{I \cos^2\theta}{c}(1 + r)
$$

| Surface Type (Oblique Incidence at $\theta$) | Magnitude of Total Force ($F$) | Direction of Force | Radiation Pressure ($P$) |
| :--- | :--- | :--- | :--- |
| Perfectly Absorbing ($a = 1, r = 0$) | $\frac{IA \cos\theta}{c}$ | At angle $\theta$ to normal | $\frac{I}{c}\cos^2\theta$ |
| Perfectly Reflecting ($r = 1, a = 0$) | $\frac{2IA \cos^2\theta}{c}$ | Along normal | $\frac{2I \cos^2\theta}{c}$ |
| Partially Reflecting ($0 < r < 1$) | $\frac{IA \cos\theta}{c}\sqrt{(1 - r)^2 + 4r^2\cos^2\theta + 4r(r - 1)\cos^2\theta}$ | Between normal and incident beam | $\frac{I \cos^2\theta}{c}(1 + r)$ |

---

## Worked Examples

### Example 1: Comparing Absorbing and Reflecting Plates at Normal Incidence (Easy)

A monochromatic light beam of intensity $I = 1500\text{ W/m}^2$ falls normally on a flat plate of area $A = 2.0\text{ m}^2$. Calculate the force and radiation pressure on the plate if it is (a) perfectly absorbing, and (b) perfectly reflecting. Take $c = 3 \times 10^8\text{ m/s}$.

**Idea / Strategy:** Use the normal-incidence formulas directly: $F = \frac{IA}{c}$ and $P = \frac{I}{c}$ for a perfectly absorbing plate ($a = 1, r = 0$), and double both values for a perfectly reflecting plate ($r = 1, a = 0$).

**(a) Perfectly absorbing plate ($a = 1, r = 0$):**

$$
F = \frac{IA}{c} = \frac{1500 \times 2.0}{3 \times 10^8} = \frac{3000}{3 \times 10^8} = 1.0 \times 10^{-5}\text{ N}
$$

$$
P = \frac{I}{c} = \frac{1500}{3 \times 10^8} = 5.0 \times 10^{-6}\text{ N/m}^2
$$

**(b) Perfectly reflecting plate ($r = 1, a = 0$):**

$$
F = \frac{2IA}{c} = 2 \times (1.0 \times 10^{-5}) = 2.0 \times 10^{-5}\text{ N}
$$

$$
P = \frac{2I}{c} = 2 \times (5.0 \times 10^{-6}) = 1.0 \times 10^{-5}\text{ N/m}^2
$$

---

### Example 2: Levitating a Plate in Air Against Gravity (Medium)

A plate of mass $10\text{ g}$ is in equilibrium in air due to the force exerted by a light beam on the plate. Calculate the power of the beam, assuming the plate is perfectly absorbing. (Take $g = 10\text{ m/s}^2$ and $c = 3.0 \times 10^8\text{ m/s}$.)

**Idea / Strategy:** For the plate to remain suspended in equilibrium, the upward force exerted by the photons must exactly balance the downward gravitational force $mg$. Since the plate is perfectly absorbing, $F_{\text{photon}} = \frac{IA}{c} = \frac{P_{\text{beam}}}{c}$, where $P_{\text{beam}} = IA$ is the power of the beam.

**Step 1:** Calculate the downward gravitational force on the plate:

$$
m = 10\text{ g} = 10 \times 10^{-3}\text{ kg}
$$

$$
F_{\text{gravitational}} = mg = (10 \times 10^{-3}\text{ kg}) \times 10\text{ m/s}^2 = 10^{-1}\text{ N}
$$

**Step 2:** Set the upward radiation force equal to the gravitational force:

$$
F_{\text{photon}} = F_{\text{gravitational}}
$$

$$
\frac{P_{\text{beam}}}{c} = 10^{-1}\text{ N}
$$

**Step 3:** Solve for the beam power $P_{\text{beam}}$:

$$
P_{\text{beam}} = (3.0 \times 10^8\text{ m/s}) \times 10^{-1}\text{ N} = 3 \times 10^7\text{ W}
$$

---

### Example 3: Oblique Incidence on a Partially Reflecting Surface (JEE Level)

A light beam of intensity $I = 6.0 \times 10^8\text{ W/m}^2$ is incident at an angle $\theta = 60^\circ$ to the normal on a flat plate of area $A = 0.5\text{ m}^2$ having reflection coefficient $r = 0.5$ and no transmission. Find (a) the radiation pressure $P$ on the plate, (b) the force $F_a$ due to absorbed photons, and (c) the force $F_r$ due to reflected photons. Take $c = 3.0 \times 10^8\text{ m/s}$.

**Idea / Strategy:** At oblique incidence on a partially reflecting surface ($0 < r < 1, a + r = 1$), the normal radiation pressure is $P = \frac{I \cos^2\theta}{c}(1 + r)$. The absorbed photons exert a force $F_a = \frac{IA \cos\theta}{c}(1 - r)$ along the incident beam direction, while the reflected photons exert a force $F_r = \frac{2IAr \cos^2\theta}{c}$ purely along the normal.

**Step 1:** Evaluate $\cos\theta$ and $\cos^2\theta$ for $\theta = 60^\circ$:

$$
\cos 60^\circ = \frac{1}{2}, \qquad \cos^2 60^\circ = \frac{1}{4}
$$

**Step 2:** Calculate the radiation pressure $P$:

$$
P = \frac{I \cos^2\theta}{c}(1 + r) = \frac{6.0 \times 10^8 \times \frac{1}{4}}{3.0 \times 10^8}(1 + 0.5) = 2 \times \frac{1}{4} \times 1.5 = 0.75\text{ N/m}^2
$$

**Step 3:** Calculate the force due to absorbed photons ($F_a$):

$$
F_a = \frac{IA \cos\theta}{c}(1 - r) = \frac{6.0 \times 10^8 \times 0.5 \times \frac{1}{2}}{3.0 \times 10^8}(1 - 0.5) = 0.5 \times 0.5 = 0.25\text{ N}
$$

This force acts at $60^\circ$ to the normal (along the direction of the incident beam).

**Step 4:** Calculate the force due to reflected photons ($F_r$):

$$
F_r = \frac{2IAr \cos^2\theta}{c} = \frac{2 \times 6.0 \times 10^8 \times 0.5 \times 0.5 \times \frac{1}{4}}{3.0 \times 10^8} = 0.25\text{ N}
$$

This force acts perpendicular (normal) to the plate.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| Photon momentum | $p = \frac{h}{\lambda} = \frac{E}{c}$ | Units: $\text{kg}\cdot\text{m/s}$ (or $\text{eV}\cdot\text{s/m}$) |
| Surface coefficients | $a + r = 1$ | No transmission; $a$ = absorbed fraction, $r$ = reflected fraction |
| Photon arrival rate (normal) | $n = \frac{IA\lambda}{hc}$ | Photons per second ($\text{s}^{-1}$) hitting area $A$ normally |
| Normal force (general) | $F = \frac{IA}{c}(1 + r)$ | Units: $\text{N}$; set $r=0$ for absorbing, $r=1$ for reflecting |
| Normal pressure (general) | $P = \frac{I}{c}(1 + r)$ | Units: $\text{N/m}^2$ (Pa) |
| Photon arrival rate (oblique) | $n = \frac{IA\cos\theta \cdot \lambda}{hc}$ | $\theta$ is measured from the normal to the surface |
| Oblique force ($a = 1, r = 0$) | $F = \frac{IA\cos\theta}{c}$ | Directed along the incident beam (angle $\theta$ to normal) |
| Oblique force ($r = 1, a = 0$) | $F = \frac{2IA\cos^2\theta}{c}$ | Directed along the normal; $\Delta p = \frac{2h}{\lambda}\cos\theta$ per photon |
| Oblique pressure (general) | $P = \frac{I\cos^2\theta}{c}(1 + r)$ | Normal force per unit area; valid for all $0 \le r \le 1$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting one factor of $\cos\theta$ in oblique radiation pressure:**
   - **Wrong:** Writing $P = \frac{I\cos\theta}{c}$ for a perfectly absorbing surface or $P = \frac{2I\cos\theta}{c}$ for a perfectly reflecting surface at angle $\theta$.
   - **Right:** Two factors of $\cos\theta$ appear! One comes from the reduced projected area ($A\cos\theta$ intercepting the beam), and the second comes from either taking the normal component of $F_a$ (for absorption) or from $\Delta p = \frac{2h}{\lambda}\cos\theta$ (for reflection). Thus, $P = \frac{I\cos^2\theta}{c}(1 + r)$.

![Ray diagram showing the angle of incidence and angle of reflection measured from the normal to a mirror](content/jee/physics/ray-optics/assets/law-of-reflection.webp)
*Figure: Ray diagram defining the angle of incidence and angle of reflection with respect to the line normal to the reflecting surface.*

2. **Measuring $\theta$ from the surface instead of the normal:**
   - **Wrong:** Plugging the grazing angle (angle with the surface) directly into $\cos\theta$.
   - **Right:** In all radiation force and pressure formulas here, $\theta$ is the angle between the incident ray and the **normal** to the surface. If a problem gives the angle $\alpha$ with the surface, use $\theta = 90^\circ - \alpha$ (so $\cos\theta = \sin\alpha$).

3. **Simply adding $F_a + F_r$ as scalars at oblique incidence:**
   - **Wrong:** Writing $F_R = F_a + F_r$ when $0 < r < 1$ and $\theta \ne 0$.
   - **Right:** $F_a$ points along the incident beam (angle $\theta$ to the normal), while $F_r$ points purely along the normal. They must be added as vectors, not scalars, unless $\theta = 0^\circ$.

---

## Quick Check (Try It Yourself)

1. **Wavelength Independence:** Two monochromatic laser beams of equal power $P_{\text{beam}}$, one red ($\lambda = 600\text{ nm}$) and one blue ($\lambda = 400\text{ nm}$), fall normally on identical perfectly reflecting mirrors. Which beam exerts a greater force on the mirror?

<details>
<summary>Show Answer & Explanation</summary>

Both beams exert the **exact same force**.

At normal incidence on a perfectly reflecting mirror ($r = 1$), the force is:

$$F = \frac{2IA}{c} = \frac{2P_{\text{beam}}}{c}$$

Although each blue photon carries more momentum ($\frac{h}{\lambda}$) than a red photon, the blue beam has proportionally fewer photons per second for the same total power. The wavelength $\lambda$ cancels out completely.

</details>

2. **Normal vs. Oblique Pressure:** A light beam of intensity $I$ strikes a perfectly reflecting mirror ($r = 1$) at an angle of $60^\circ$ to the normal. By what factor does the radiation pressure change compared to normal incidence ($\theta = 0^\circ$) with the same intensity $I$?

<details>
<summary>Show Answer & Explanation</summary>

The radiation pressure drops to **one-fourth** ($\frac{1}{4}$) of its normal-incidence value.

For a perfectly reflecting surface at angle $\theta$:

$$P = \frac{2I\cos^2\theta}{c}$$

At $\theta = 0^\circ$, $P_0 = \frac{2I}{c}$. At $\theta = 60^\circ$, $\cos 60^\circ = \frac{1}{2}$, so $\cos^2 60^\circ = \frac{1}{4}$ and:

$$P = \frac{2I}{c} \cdot \frac{1}{4} = \frac{P_0}{4}$$

</details>

3. **Balancing Weight with a Reflecting Plate:** In Example 2, if the $10\text{ g}$ plate were **perfectly reflecting** ($r = 1$) instead of perfectly absorbing, what beam power would be needed to hold it in equilibrium in air?

<details>
<summary>Show Answer & Explanation</summary>

A power of $1.5 \times 10^7\text{ W}$ is needed half as much as for the absorbing plate.

For a perfectly reflecting plate at normal incidence, $F_{\text{photon}} = \frac{2P_{\text{beam}}}{c}$. Balancing gravity ($mg = 10^{-1}\text{ N}$):

$$\frac{2P_{\text{beam}}}{c} = 10^{-1} \implies P_{\text{beam}} = \frac{3.0 \times 10^8 \times 10^{-1}}{2} = 1.5 \times 10^7\text{ W}$$

</details>

