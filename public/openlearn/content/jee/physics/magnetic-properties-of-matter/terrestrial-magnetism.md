# Terrestrial Magnetism and Earth's Magnetic Elements

## Introduction

Have you ever wondered why a simple magnetic compass needle always aligns itself roughly along the north-south direction, no matter where you stand on Earth? Sailors, pilots, and explorers have relied on this phenomenon for centuries because our planet itself acts like a giant magnet. Understanding how Earth's magnetic field is oriented and how we measure it at any location is the foundation of **terrestrial magnetism**.

Think of Earth as a huge spherical ball with a giant invisible bar magnet buried at its centre, slightly tilted relative to the spin axis of the globe. Just as you need latitude and longitude to pinpoint your position on a map, physicists use three specific quantities called **elements of Earth's magnetism** to completely describe Earth's magnetic field at any point on its surface.

**Prerequisites:** Before starting this lesson, you should be comfortable with the basic idea of a magnetic dipole (north and south poles), magnetic field lines, and resolving a vector into horizontal and vertical components using $\sin\phi$ and $\cos\phi$.

---

## Origin and History of Terrestrial Magnetism

The idea that Earth itself is magnetised was first suggested towards the end of the sixteenth century by **Dr. William Gilbert**. While the exact physical origin of Earth's magnetism is still a subject of scientific conjecture, it is well established that Earth behaves like a **magnetic dipole** inclined at a small angle of **$11.5^\circ$** to Earth's axis of rotation.

![Diagram of Earth with a bar magnet at its center and surrounding magnetic field lines](assets/earth-magnetic-dipole.webp)
*Figure: Schematic representation of Earth's magnetic field lines as a giant internal dipole magnet, showing field lines emerging near the southern hemisphere and entering near the northern hemisphere.*

There is a very important twist in how this dipole is oriented: the **south pole** of Earth's magnetic dipole lies in the **northern hemisphere** (pointing toward geographical north), while the **north pole** of Earth's magnetic dipole lies in the **southern hemisphere** (pointing toward geographical south). This is why the north pole of a freely suspended bar magnet is attracted toward geographical north opposite poles attract!

Near the **magnetic equator**, the magnetic field lines of Earth run **parallel** to the Earth's surface. Near the **magnetic poles**, the field lines enter or leave **perpendicular** to the Earth's surface.

---

## Key Definitions and Spatial-Temporal Variation

To describe Earth's magnetic field at any location precisely, we first define two vertical reference planes and a reference circle on Earth's surface.

### Magnetic Meridian (MM)

The **magnetic meridian** at a place is not a line, but a **vertical plane** passing through the axis of a freely suspended magnet at that place. Equivalently, it is the vertical plane that contains both the given place and Earth's magnetic axis.

### Geographical Meridian (GM)

The **geographical meridian** at a place is a **vertical plane** passing through the line joining geographical north and geographical south. Equivalently, it is the vertical plane that contains both the given place and Earth's axis of rotation (the geographical axis).

### Magnetic Equator and Hemispheres

The **magnetic equator** is a **great circle** (a circle whose centre coincides with Earth's centre) on Earth's surface that is perpendicular to the magnetic axis. Passing through **Trivandrum in South India**, the magnetic equator divides Earth into two hemispheres:

| Hemisphere | Magnetic Polarity Contained | Behaviour of a Freely Suspended Magnet's North Pole |
| :--- | :--- | :--- |
| **Northern Hemisphere (NHS)** | South polarity of Earth's magnetism | Dips **downwards** (towards Earth) |
| **Southern Hemisphere (SHS)** | North polarity of Earth's magnetism | Dips **upwards** (away from Earth) |

### Spatial and Temporal Variation

Earth's magnetic field is **not constant**. It changes irregularly from place to place across the surface of the Earth, and even at a single given place, it varies slowly with time.

---

## The Three Elements of Earth's Magnetism

To completely specify Earth's magnetic field vector $\vec{B}_I$ at any location both its direction in 3D space and its strength we need three parameters, known as the **elements of Earth's magnetism**.

### 1. Variation or Declination ($\theta$)

Because Earth's magnetic axis is tilted relative to its rotation axis, a compass needle usually does not point toward true geographical north. **Declination** ($\theta$) at a given place is the angle between the **geographical meridian (GM)** and the **magnetic meridian (MM)** that is, the angle between the geographical north-south direction and the direction indicated by a magnetic compass needle.

![Diagram illustrating magnetic declination as the angle between geographic north and magnetic north](assets/magnetic-declination.webp)
*Figure: Diagram showing magnetic declination as the horizontal angle between the geographic north direction and the magnetic north direction indicated by a compass needle.*

Declination is expressed as $\theta^\circ\text{ E}$ or $\theta^\circ\text{ W}$, depending on whether the north pole of the compass needle lies to the **east (right)** or to the **west (left)** of the geographical north-south line. For example, saying that the declination at **London is $10^\circ\text{ W}$** means that at London, the north pole of a compass needle points $10^\circ$ to the west (left) of geographical north.

### 2. Inclination or Angle of Dip ($\phi$)

A magnetic needle free to rotate in a vertical plane aligned with the magnetic meridian will generally tilt rather than stay flat. The **angle of dip** ($\phi$) at a place is the angle that the resultant intensity of Earth's magnetic field ($\vec{B}_I$) makes with the **horizontal line** in the magnetic meridian. Equivalently, it is the angle that the axis of a freely suspended magnet subtends with the horizontal in the magnetic meridian.

![Diagram showing a compass needle horizontal at the magnetic equator and tilting downward in the northern hemisphere and upward in the southern hemisphere](assets/magnetic-dip-angle.webp)
*Figure: Illustration of the angle of dip across Earth's surface, showing the needle lying parallel to the surface at the magnetic equator and tilting toward the magnetic poles in each hemisphere.*

- In the **Northern Hemisphere (NHS)**, because it contains Earth's magnetic south polarity, the north pole of a freely suspended magnet dips **downwards** towards Earth.
- In the **Southern Hemisphere (SHS)**, the opposite occurs the north pole dips **upwards**.
- **Measurement:** Angle of dip is measured using an instrument called a **Dip-Circle**, in which a magnetic needle is free to rotate in a vertical plane that can be set in any vertical direction.
- **Key Values:**
  - At the **magnetic equator** (where field lines are parallel to the surface): $\phi = 0^\circ$.
  - At the **magnetic poles** (where field lines are perpendicular to the surface): $\phi = 90^\circ$.
  - At **Delhi**: $\phi = 42^\circ$.

### 3. Horizontal Component of Earth's Magnetic Field ($B_H$)

At any given place, the **horizontal component** ($B_H$) is defined as the component of Earth's resultant magnetic field along the horizontal direction in the magnetic meridian. It is the component that actually aligns an ordinary horizontal compass needle.

- **Measurement:** $B_H$ is measured using a **vibration magnetometer** or a **deflection magnetometer**.
- **Key Value:** At **Delhi**, $B_H = 35\ \mu\text{T} = 0.35\text{ G}$ (using $1\text{ G} = 10^{-4}\text{ T}$).

---

## Component Equations (Step-by-Step Derivation)

Suppose at a given place, the resultant intensity of Earth's magnetic field is $B_I$ and the angle of dip is $\phi$ in the vertical plane of the magnetic meridian. We can resolve the vector $\vec{B}_I$ into two mutually perpendicular components inside the magnetic meridian:

![3D coordinate diagram of Earth's magnetic field showing Geographic North, Geographic East, Down, Magnetic North, Declination, Inclination, and Intensity](assets/earth-magnetic-field-components.webp)
*Figure: Three-dimensional representation of Earth's magnetic field vector showing the Geographic North, Geographic East, and Down axes alongside Magnetic North, Declination, Inclination, and total Intensity.*

1. **Horizontal component ($B_H$)** along the horizontal line:

$$
B_H = B_I \cos\phi
$$

2. **Vertical component ($B_V$)** perpendicular to the horizontal (vertically downwards in NHS, vertically upwards in SHS):

$$
B_V = B_I \sin\phi
$$

Dividing the vertical component equation by the horizontal component equation eliminates $B_I$ and gives the angle of dip:

$$
\tan\phi = \frac{B_V}{B_H}
$$

Squaring and adding both component equations gives the magnitude of the resultant field $B_I$:

$$
B_H^2 + B_V^2 = B_I^2 (\cos^2\phi + \sin^2\phi) = B_I^2
$$

Taking the positive square root yields:

$$
B_I = \sqrt{B_H^2 + B_V^2}
$$

Notice what happens at the special locations:
- **At the magnetic equator ($\phi = 0^\circ$):** $B_H = B_I \cos 0^\circ = B_I$ and $B_V = B_I \sin 0^\circ = 0$.
- **At the magnetic poles ($\phi = 90^\circ$):** $B_H = B_I \cos 90^\circ = 0$ and $B_V = B_I \sin 90^\circ = B_I$.

---

## Worked Examples

### Example 1: Finding Resultant Field and Vertical Component (Easy)

At a certain place, the horizontal component of Earth's magnetic field is $B_H = 0.35\text{ G}$ ($35\ \mu\text{T}$) and the angle of dip is $\phi = 60^\circ$. Find the resultant magnetic field $B_I$ and the vertical component $B_V$ at this place.

**Idea / Strategy:** Use the horizontal component relation $B_H = B_I \cos\phi$ to find $B_I$, and then use $\tan\phi = B_V / B_H$ (or $B_V = B_I \sin\phi$) to find $B_V$.

**Solution:**

1. Substitute $B_H = 0.35\text{ G}$ and $\phi = 60^\circ$ into $B_H = B_I \cos\phi$:

$$
B_I = \frac{B_H}{\cos 60^\circ} = \frac{0.35}{0.5} = 0.70\text{ G} = 70\ \mu\text{T}
$$

2. Find the vertical component $B_V$:

$$
B_V = B_H \tan 60^\circ = 0.35 \times \sqrt{3} \approx 0.606\text{ G} \approx 60.6\ \mu\text{T}
$$

**Answer:** $B_I = 0.70\text{ G}$ ($70\ \mu\text{T}$) and $B_V = 0.35\sqrt{3}\text{ G} \approx 60.6\ \mu\text{T}$.

### Example 2: Determining Dip and Resultant Field from Components (Medium)

At a location in the Northern Hemisphere, the horizontal component of Earth's magnetic field is $B_H = 30\ \mu\text{T}$ and the vertical component is $B_V = 30\sqrt{3}\ \mu\text{T}$. Find (a) the angle of dip $\phi$, (b) the resultant magnetic field $B_I$, and (c) which pole of a freely suspended magnetic needle dips downward.

**Idea / Strategy:** Use $\tan\phi = B_V / B_H$ to find the angle of dip, apply $B_I = \sqrt{B_H^2 + B_V^2}$ for the resultant field, and use the hemisphere's magnetic polarity to determine the needle's tilt.

**Solution:**

1. Calculate the angle of dip $\phi$:

$$
\tan\phi = \frac{B_V}{B_H} = \frac{30\sqrt{3}}{30} = \sqrt{3}
$$

$$
\phi = 60^\circ
$$

2. Calculate the resultant magnetic field $B_I$:

$$
B_I = \sqrt{B_H^2 + B_V^2} = \sqrt{30^2 + (30\sqrt{3})^2} = \sqrt{900 + 2700} = \sqrt{3600} = 60\ \mu\text{T}
$$

3. Since the location is in the Northern Hemisphere (NHS), which contains the south polarity of Earth's magnetism, the **north pole** of the freely suspended needle dips downward.

**Answer:** (a) $\phi = 60^\circ$, (b) $B_I = 60\ \mu\text{T}$, (c) the north pole dips downward.

### Example 3: Apparent Dip in a Rotated Vertical Plane (JEE Level)

A Dip-Circle is set in a vertical plane making an angle $\alpha = 30^\circ$ with the magnetic meridian at a place where the true angle of dip is $\phi = 45^\circ$. Find the apparent angle of dip $\phi'$ shown by the dip needle in this plane.

**Idea / Strategy:** When a vertical plane is rotated by an angle $\alpha$ away from the magnetic meridian, the vertical component $B_V$ remains unchanged, while the effective horizontal component in that plane becomes $B_H' = B_H \cos\alpha$.

**Solution:**

1. Relate $B_V$ and $B_H$ using the true dip $\phi = 45^\circ$:

$$
\tan\phi = \frac{B_V}{B_H} = \tan 45^\circ = 1 \implies B_V = B_H
$$

2. Find the effective horizontal component $B_H'$ in the plane inclined at $\alpha = 30^\circ$ to the magnetic meridian:

$$
B_H' = B_H \cos 30^\circ = B_H \frac{\sqrt{3}}{2}
$$

3. Compute the apparent angle of dip $\phi'$:

$$
\tan\phi' = \frac{B_V}{B_H'} = \frac{B_H}{B_H (\sqrt{3}/2)} = \frac{2}{\sqrt{3}}
$$

$$
\phi' = \tan^{-1}\left(\frac{2}{\sqrt{3}}\right)
$$

**Answer:** The apparent angle of dip is $\tan^{-1}\left(\frac{2}{\sqrt{3}}\right)$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units / Notes |
| :--- | :--- | :--- |
| **Horizontal component** | $B_H = B_I \cos\phi$ | Component along horizontal in MM; measured in $\text{T}$ or $\text{G}$ ($1\text{ G} = 10^{-4}\text{ T}$) |
| **Vertical component** | $B_V = B_I \sin\phi$ | Component perpendicular to horizontal; $0$ at magnetic equator |
| **Angle of dip** | $\tan\phi = \frac{B_V}{B_H}$ | $\phi = 0^\circ$ at magnetic equator, $90^\circ$ at poles, $42^\circ$ at Delhi |
| **Resultant field** | $B_I = \sqrt{B_H^2 + B_V^2}$ | Magnitude of Earth's total magnetic field at a place |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing Earth's magnetic poles with its geographical poles.**
  - *Wrong:* Thinking Earth's magnetic north pole is in the Northern Hemisphere.
  - *Right:* Earth's magnetic dipole has its **south pole** in the Northern Hemisphere (NHS) and its **north pole** in the Southern Hemisphere (SHS), which is why the north pole of a compass needle points geographically north and dips downward in NHS.

- **Trap 2: Treating meridians as lines on the ground.**
  - *Wrong:* Defining the magnetic meridian or geographical meridian as a horizontal line on Earth's surface.
  - *Right:* Both the magnetic meridian (MM) and geographical meridian (GM) are **vertical planes**, not lines.

- **Trap 3: Mixing up $\theta$ (declination) and $\phi$ (dip), or assuming a Dip-Circle always reads true dip.**
  - *Wrong:* Using the Dip-Circle reading in any arbitrary vertical plane as the true angle of dip $\phi$.
  - *Right:* A Dip-Circle gives the true angle of dip $\phi$ **only** when its vertical plane is aligned with the **magnetic meridian**. In any other vertical plane at angle $\alpha$ to the MM, it measures an apparent dip $\phi'$ given by $\tan\phi' = \frac{\tan\phi}{\cos\alpha}$.

---

## Quick Check (Try It Yourself)

1. **Dip in Hemispheres:** If you travel from Trivandrum (on the magnetic equator) to Delhi, how does the angle of dip $\phi$ change, and which end of a freely suspended magnetic needle tilts downward?

<details>
<summary>Show Answer & Explanation</summary>

At Trivandrum (on the magnetic equator), the angle of dip is $\phi = 0^\circ$ and the needle remains horizontal. As you move north to Delhi (in the Northern Hemisphere, NHS), the angle of dip increases from $0^\circ$ to $42^\circ$, and the **north pole** of the needle dips downward because NHS contains the south polarity of Earth's magnetism.

</details>

2. **Declination Meaning:** What does a magnetic declination of $10^\circ\text{ W}$ at London tell a navigator using a magnetic compass?

<details>
<summary>Show Answer & Explanation</summary>

It means the angle between the geographical meridian (GM) and the magnetic meridian (MM) is $10^\circ$, and the north pole of the compass needle points **$10^\circ$ to the west (left)** of true geographical north.

</details>

3. **Resultant Field Calculation:** At a certain place, $B_H = B_V = 25\ \mu\text{T}$. Find the angle of dip $\phi$ and the resultant magnetic field $B_I$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\tan\phi = \frac{B_V}{B_H} = \frac{25}{25} = 1$, the angle of dip is $\phi = 45^\circ$.

The resultant magnetic field is:

$$
B_I = \sqrt{B_H^2 + B_V^2} = \sqrt{25^2 + 25^2} = 25\sqrt{2}\ \mu\text{T}
$$

</details>

