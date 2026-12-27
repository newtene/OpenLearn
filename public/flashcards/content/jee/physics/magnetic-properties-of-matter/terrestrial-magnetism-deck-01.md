---
deckId: "jee-physics-magnetic-properties-of-matter-terrestrial-magnetism-deck-01"
lessonId: "jee-physics-magnetic-properties-of-matter-terrestrial-magnetism"
title: "Terrestrial Magnetism Fundamentals and Earth Elements"
subject: "Physics"
chapter: "Magnetic Properties of Matter"
description: "Core definitions, historical origin, magnetic meridians, declination, inclination, and magnetic field components."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [terrestrial-magnetism, gilbert, magnetic-dipole]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md
- **Asset:** assets/earth-magnetic-dipole.webp

**Front:**
Who first suggested that Earth itself behaves as a giant magnet, and what is the approximate angle of inclination of Earth's internal magnetic dipole relative to its rotation axis?

**Hint:**
Think of the sixteenth-century physician and scientist who studied lodestones, and recall the tilt angle of Earth's magnetic axis.

**Solution:**
**Answer:** Dr. William Gilbert first suggested Earth's magnetism around the end of the sixteenth century. Earth behaves as a magnetic dipole inclined at an angle of $11.5^\circ$ to Earth's geographic axis of rotation.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-poles, northern-hemisphere, southern-hemisphere]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
What is the magnetic polarity of Earth's internal dipole located in the Northern Hemisphere (NHS), and why does the north pole of a compass needle point northward?

**Hint:**
Remember that unlike poles attract each other in magnetism.

**Solution:**
**Answer:** The **south polarity** (south magnetic pole) of Earth's internal dipole lies in the Northern Hemisphere. Because opposite poles attract, the north pole of a freely suspended compass needle is attracted toward the geographical north (magnetic south) region.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-meridian, vertical-plane]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Define the **magnetic meridian** at a given place on Earth's surface. Is it a line on the ground or a geometrical plane?

**Hint:**
Consider the vertical plane passing through a freely suspended magnet's axis.

**Solution:**
**Answer:** The magnetic meridian at a place is a **vertical plane** passing through the axis of a freely suspended magnet at that location (or equivalently, the vertical plane containing the place and Earth's magnetic axis). It is a plane, not a line on the ground.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [horizontal-component, magnetic-field, dip-angle]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Write the mathematical relation connecting the total Earth's magnetic field $B_I$, the horizontal component $B_H$, and the angle of dip $\phi$.

**Hint:**
Resolve the total magnetic vector $B_I$ along the horizontal direction in the magnetic meridian using cosine.

**Solution:**
**Answer:** 
$$
B_H = B_I \cos\phi
$$
where $B_H$ is the horizontal component, $B_I$ is the total resultant magnetic intensity, and $\phi$ is the angle of dip.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vertical-component, magnetic-field, dip-angle]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Write the formula for the vertical component $B_V$ of Earth's magnetic field in terms of total intensity $B_I$ and angle of dip $\phi$.

**Hint:**
Resolve the total magnetic vector $B_I$ perpendicular to the horizontal using sine.

**Solution:**
**Answer:** 
$$
B_V = B_I \sin\phi
$$
where $B_V$ is the vertical component directed downwards in the Northern Hemisphere and upwards in the Southern Hemisphere.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [angle-of-dip, tangent-formula, components]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
How can you express the angle of dip $\phi$ directly in terms of the horizontal component $B_H$ and vertical component $B_V$?

**Hint:**
Divide the vertical component expression by the horizontal component expression to eliminate $B_I$.

**Solution:**
**Answer:** 
$$
\tan\phi = \frac{B_V}{B_H}
$$
Taking the inverse tangent yields the angle of dip: $\phi = \tan^{-1}\left(\frac{B_V}{B_H}\right)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [resultant-field, pythagorean-relation, components]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Write the formula for the total resultant intensity of Earth's magnetic field $B_I$ given its horizontal component $B_H$ and vertical component $B_V$.

**Hint:**
Square and add the horizontal and vertical component equations, then use $\sin^2\phi + \cos^2\phi = 1$.

**Solution:**
**Answer:** 
$$
B_I = \sqrt{B_H^2 + B_V^2}
$$
This follows directly from $B_H^2 + B_V^2 = B_I^2(\cos^2\phi + \sin^2\phi) = B_I^2$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, components, resultant-field]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Derive the expression for the total resultant magnetic field $B_I = \sqrt{B_H^2 + B_V^2}$ starting from the definitions of $B_H$ and $B_V$.

**Hint:**
Write $B_H = B_I\cos\phi$ and $B_V = B_I\sin\phi$, then square both and add them together.

**Solution:**
**Answer:** 
1. Start with $B_H = B_I\cos\phi$ and $B_V = B_I\sin\phi$.
2. Square both equations: $B_H^2 = B_I^2\cos^2\phi$ and $B_V^2 = B_I^2\sin^2\phi$.
3. Add them: $B_H^2 + B_V^2 = B_I^2(\cos^2\phi + \sin^2\phi)$.
4. Since $\cos^2\phi + \sin^2\phi = 1$, taking the square root gives $B_I = \sqrt{B_H^2 + B_V^2}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, dip-angle, tangent-relation]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Show how the formula $\tan\phi = \frac{B_V}{B_H}$ is obtained from the orthogonal component equations of Earth's magnetic field.

**Hint:**
Write down $B_V = B_I\sin\phi$ as the numerator and $B_H = B_I\cos\phi$ as the denominator.

**Solution:**
**Answer:**
1. Vertical component: $B_V = B_I\sin\phi$.
2. Horizontal component: $B_H = B_I\cos\phi$.
3. Form the ratio $\frac{B_V}{B_H} = \frac{B_I\sin\phi}{B_I\cos\phi}$.
4. Canceling $B_I$ gives $\frac{B_V}{B_H} = \tan\phi$, proving $\phi = \tan^{-1}\left(\frac{B_V}{B_H}\right)$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [magnetic-equator, dip-angle, special-case]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
What are the values of angle of dip $\phi$, horizontal component $B_H$, and vertical component $B_V$ precisely at the magnetic equator?

**Hint:**
At the magnetic equator, Earth's magnetic field lines run completely parallel to the Earth's surface.

**Solution:**
**Answer:** 
- Angle of dip: $\phi = 0^\circ$.
- Horizontal component: $B_H = B_I \cos 0^\circ = B_I$ (maximum).
- Vertical component: $B_V = B_I \sin 0^\circ = 0$ (zero).

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [magnetic-poles, dip-angle, special-case]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
What are the values of angle of dip $\phi$, horizontal component $B_H$, and vertical component $B_V$ precisely at Earth's magnetic poles?

**Hint:**
At the magnetic poles, Earth's magnetic field lines enter or leave the surface perpendicular to the ground.

**Solution:**
**Answer:** 
- Angle of dip: $\phi = 90^\circ$.
- Horizontal component: $B_H = B_I \cos 90^\circ = 0$ (zero; a compass needle will not show horizontal alignment).
- Vertical component: $B_V = B_I \sin 90^\circ = B_I$ (maximum).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, calculation, horizontal-component]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
At a location where the angle of dip is $60^\circ$, the horizontal component of Earth's magnetic field is $0.35\text{ G}$. Calculate the total magnetic field $B_I$ and the vertical component $B_V$.

**Hint:**
Use $B_I = \frac{B_H}{\cos 60^\circ}$ and $B_V = B_H \tan 60^\circ$.

**Solution:**
**Answer:**
1. Resultant field: $B_I = \frac{0.35}{\cos 60^\circ} = \frac{0.35}{0.5} = 0.70\text{ G}$ ($70\ \mu\text{T}$).
2. Vertical component: $B_V = 0.35 \times \tan 60^\circ = 0.35\sqrt{3}\text{ G} \approx 0.606\text{ G}$ ($60.6\ \mu\text{T}$).

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, calculation, equal-components]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
If at a certain location the horizontal and vertical components of Earth's magnetic field are equal ($B_H = B_V = 30\ \mu\text{T}$), determine the angle of dip $\phi$ and the total magnetic field $B_I$.

**Hint:**
Compute $\tan\phi = \frac{B_V}{B_H}$ and use Pythagorean theorem $B_I = \sqrt{B_H^2 + B_V^2}$.

**Solution:**
**Answer:**
1. Angle of dip: $\tan\phi = \frac{30}{30} = 1 \implies \phi = 45^\circ$.
2. Resultant field: $B_I = \sqrt{30^2 + 30^2} = 30\sqrt{30^2 \times 2} = 30\sqrt{2}\ \mu\text{T} \approx 42.4\ \mu\text{T}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [geographic-meridian, magnetic-meridian, comparison]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
Compare the **Geographical Meridian (GM)** and the **Magnetic Meridian (MM)** in terms of their defining reference axes and planes.

**Hint:**
One involves Earth's rotational axis, while the other involves Earth's magnetic dipole axis.

**Solution:**
**Answer:**
- **Geographical Meridian:** A vertical plane passing through the geographical north and south poles (Earth's axis of rotation).
- **Magnetic Meridian:** A vertical plane passing through the magnetic north and south poles (Earth's magnetic dipole axis).
- The angle between these two vertical planes at any place is called magnetic declination ($\theta$).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [northern-hemisphere, southern-hemisphere, dip-comparison]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
How does the behaviour of a freely suspended magnetic needle differ between the Northern Hemisphere and the Southern Hemisphere regarding its vertical tilt (dip)?

**Hint:**
Recall which magnetic pole of Earth resides in each geographic hemisphere.

**Solution:**
**Answer:**
- **Northern Hemisphere:** Contains Earth's magnetic south polarity, causing the **north pole** of a suspended needle to dip **downward** toward the ground.
- **Southern Hemisphere:** Contains Earth's magnetic north polarity, causing the **north pole** of a suspended needle to dip **upward** away from the ground.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, magnetic-poles-trap, hemisphere]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
**Trap Alert:** A student claims that Earth's magnetic north pole is located in the geographic Arctic (Northern Hemisphere). Explain why this is incorrect and state the physical reality.

**Hint:**
Consider why a compass needle points to the north and what polarity attracts its north pole.

**Solution:**
**Answer:** 
- *Incorrect reasoning:* Assuming magnetic north matches geographic north.
- *Correct reality:* Earth's magnetic dipole has its **magnetic south pole** in the Northern Hemisphere (near the geographic Arctic) and its **magnetic north pole** in the Southern Hemisphere (near Antarctica). The north pole of a compass needle is attracted to the magnetic south pole located in the Northern Hemisphere.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, dip-circle, apparent-dip]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md

**Front:**
**Trap Alert:** A student takes a Dip-Circle into a random room whose walls are not aligned with the magnetic meridian and assumes the measured tilt angle is the true angle of dip $\phi$. Is this correct? Why?

**Hint:**
What happens to the effective horizontal component when the vertical plane is rotated by an angle $\alpha$ away from the magnetic meridian?

**Solution:**
**Answer:** 
- *Incorrect reasoning:* Assuming a dip-circle always reads true dip in any orientation.
- *Correct reality:* A dip-circle reads the true angle of dip **only** when its vertical plane lies in the **magnetic meridian**. In any other vertical plane making an angle $\alpha$ with the magnetic meridian, it measures an *apparent dip* $\phi'$ where $\tan\phi' = \frac{\tan\phi}{\cos\alpha} > \tan\phi$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram-analysis, field-lines, magnetic-equator]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md
- **Asset:** assets/earth-magnetic-dipole.webp

**Front:**
Based on the schematic diagram of Earth's magnetic field lines (`earth-magnetic-dipole.webp`), where are the magnetic field lines parallel to Earth's surface, and where are they perpendicular?

**Hint:**
Look at the equator versus the poles in the dipolar field line distribution.

**Solution:**
**Answer:** 
- Field lines run **parallel** to Earth's surface near the **magnetic equator** (where dip angle $\phi = 0^\circ$).
- Field lines enter or leave **perpendicular** ($\phi = 90^\circ$) to Earth's surface near the **magnetic poles**.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram-analysis, declination, geographic-vs-magnetic]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.md
- **Asset:** assets/magnetic-declination.webp

**Front:**
Referring to the magnetic declination diagram (`magnetic-declination.webp`), what does a declination value of $10^\circ\text{ E}$ signify for a compass user?

**Hint:**
Check whether "E" means the compass needle points to the east or west of geographic north.

**Solution:**
**Answer:** 
A declination of $10^\circ\text{ E}$ (East) indicates that the magnetic meridian (direction shown by the compass needle) lies $10^\circ$ to the **east (right)** of the geographical meridian (true north-south line).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [jee-level, rotation-plane, apparent-dip]
- **Source:** public/openlearn/content/jee/physics/magnetic-properties-of-matter/terrestrial-magnetism.quiz.json

**Front:**
*(Adapted from OpenLearn Quiz)* A Dip-Circle is placed in a vertical plane making an angle of $60^\circ$ with the magnetic meridian at a place where the true angle of dip is $30^\circ$. Find the tangent of the apparent angle of dip $\phi'$ in this plane.

**Hint:**
Use the apparent dip relation $\tan\phi' = \frac{\tan\phi}{\cos\alpha}$ where $\alpha = 60^\circ$ and $\phi = 30^\circ$.

**Solution:**
**Answer:**
1. The effective horizontal component in the rotated plane is $B_H' = B_H \cos 60^\circ = \frac{B_H}{2}$.
2. The vertical component $B_V$ remains unchanged: $B_V = B_H \tan 30^\circ$.
3. The apparent dip tangent is:
$$
\tan\phi' = \frac{B_V}{B_H'} = \frac{B_H \tan 30^\circ}{B_H / 2} = \frac{2}{\sqrt{3}}
$$
Thus, $\tan\phi' = \frac{2}{\sqrt{3}}$.
