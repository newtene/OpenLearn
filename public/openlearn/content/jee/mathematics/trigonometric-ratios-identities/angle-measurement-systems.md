# Angle Measurement Systems and Arc Length

## Introduction

Why do engineers, navigators, and physicists all rely on the same geometric ideas? Whether you are calculating the height of a distant mountain, guiding a ship across open water, or analyzing the trajectory of a projectile, you are working with triangles and angles. **Trigonometry** derived from the Greek words *trigon* (three sides) and *metron* (measure) literally means measuring the sides of a triangle.

At its core, a triangle has **six fundamental parameters**: three sides and three angles. Trigonometry is the branch of mathematics that studies how these six parameters relate to one another. Originally developed to solve geometric problems for surveyors, sea captains, and engineers, trigonometry now powers modern fields including:

- **Heights and distances:** Finding the height of a tower, building, or mountain using only the distance from a viewpoint and the angle of elevation, or measuring the distance of a shore from a point at sea and predicting ocean tide heights.
- **Aviation and navigation:** Accounting for speed, direction, distance, and wind velocity to chart flight paths, or using a compass to pinpoint locations and see the horizon.
- **Science and engineering:** Modeling seismic waves in seismology, designing electric circuits, describing atomic states, and analyzing musical tones.
- **Marine biology and criminology:** Estimating the depth of sunlight for algae photosynthesis, measuring the size of large marine animals like whales, and reconstructing projectile trajectories or collision angles.

Before you can evaluate trigonometric ratios like $\sin \theta$ or $\cos \theta$, you need a precise way to **define, orient, and measure angles**.

**Prerequisites:** Basic familiarity with right-angled triangles, the Cartesian coordinate plane ($x$- and $y$-axes), and elementary fraction arithmetic.

---

## Sign Convention and the Four Quadrants

In everyday geometry, angles are just positive numbers between $0^\circ$ and $180^\circ$. In trigonometry and JEE mathematics, an angle is formed by **rotating a ray** from an initial position (the positive $x$-axis) to a terminal position. Because rotation has a direction, angles carry a sign.

![Cartesian coordinate plane showing the origin, x and y axes, and the four quadrants](assets/cartesian-quadrants.webp)
*Figure: The Cartesian plane divided into four quadrants by the perpendicular x- and y-axes.*

- **Positive ($+$ve) angle:** Measured by rotating **anticlockwise** (counter-clockwise) from the positive $x$-axis.
- **Negative ($-$ve) angle:** Measured by rotating **clockwise** from the positive $x$-axis.

The $x$- and $y$-axes divide the plane into four regions called **quadrants**. If $\alpha$ is an angle measured anticlockwise from the positive $x$-axis (within one full revolution from $0^\circ$ to $360^\circ$), its quadrant is determined as follows:

| Quadrant | Angle Range (Degrees) | Angle Range (Radians) |
| :--- | :--- | :--- |
| **Ist Quadrant** | $0^\circ < \alpha < 90^\circ$ | $0 < \alpha < \frac{\pi}{2}$ |
| **IInd Quadrant** | $90^\circ < \alpha < 180^\circ$ | $\frac{\pi}{2} < \alpha < \pi$ |
| **IIIrd Quadrant** | $180^\circ < \alpha < 270^\circ$ | $\pi < \alpha < \frac{3\pi}{2}$ |
| **IVth Quadrant** | $270^\circ < \alpha < 360^\circ$ | $\frac{3\pi}{2} < \alpha < 2\pi$ |

Note that angles like $0^\circ, 90^\circ, 180^\circ, 270^\circ$, and $360^\circ$ lie directly on the coordinate axes rather than strictly inside any quadrant.

### Example 1: Identifying the Quadrant of a Positive Angle

Find the quadrant in which the angle $\alpha = 215^\circ$ lies.

**Idea / Strategy:** Compare the given positive angle directly against the standard quadrant intervals between $0^\circ$ and $360^\circ$.

**Step 1:** Check the inequality bounds for $215^\circ$:

$$
180^\circ < 215^\circ < 270^\circ
$$

**Step 2:** Match the interval to the quadrant table. Since the angle lies strictly between $180^\circ$ and $270^\circ$, it falls in the **IIIrd quadrant**.

### Example 2: Locating a Negative Angle and a Multi-Revolution Angle

Determine the quadrant for: (i) $\theta_1 = -50^\circ$ and (ii) $\theta_2 = 820^\circ$.

**Idea / Strategy:** Any full rotation of $360^\circ$ brings the terminal ray back to the exact same position. Add or subtract multiples of $360^\circ$ until the angle lies between $0^\circ$ and $360^\circ$.

**Part (i): $\theta_1 = -50^\circ$**

**Step 1:** Add $360^\circ$ to convert the clockwise rotation into an equivalent anticlockwise angle:

$$
-50^\circ + 360^\circ = 310^\circ
$$

**Step 2:** Since $270^\circ < 310^\circ < 360^\circ$, the angle $-50^\circ$ lies in the **IVth quadrant**.

**Part (ii): $\theta_2 = 820^\circ$**

**Step 1:** Subtract multiples of $360^\circ$ ($2 \times 360^\circ = 720^\circ$):

$$
820^\circ - 2 \times 360^\circ = 820^\circ - 720^\circ = 100^\circ
$$

**Step 2:** Since $90^\circ < 100^\circ < 180^\circ$, the angle $820^\circ$ lies in the **IInd quadrant**.

---

## Systems of Measurement of Angle

Just as length can be measured in meters, feet, or inches, an angle can be measured in three different systems. The reference benchmark for all three systems is **one right angle** (the angle between two perpendicular lines).

```mermaid
flowchart TD
    A["1 Right Angle"] --> B["Degree / Sexagesimal (English)<br/>1 right angle = 90°"]
    A --> C["Grade / Centesimal (French)<br/>1 right angle = 100ᵍ"]
    A --> D["Radian / Circular<br/>1 right angle = π/2 rad"]
```

### 1. The Degree (Sexagesimal or English) System

**Intuition:** Take two perpendicular lines and divide the right angle between them into $90$ equal parts. Each part is called **one degree** ($1^\circ$). For finer precision, each degree is subdivided into $60$ equal **minutes**, and each minute into $60$ equal **seconds** (base $60$, hence *sexagesimal*).

$$
1\text{ right angle} = 90^\circ
$$

$$
2\text{ right angles} = 180^\circ
$$

$$
1^\circ = 60'\quad\text{and}\quad 1' = 60''
$$

**Step-by-Step Conversion Tip:** To convert degrees, minutes, and seconds into a single fractional degree, divide minutes by $60$ and seconds by $3600$:

$$
D^\circ M' S'' = \left(D + \frac{M}{60} + \frac{S}{3600}\right)^\circ
$$

*(Caution: If the entire angle is negative, such as $-47^\circ 30'$, the negative sign applies to the whole angle: $-\left(47 + \frac{30}{60}\right)^\circ$, NOT $-47^\circ + 30'$.)*

### 2. The Grade (Centesimal or French) System

**Intuition:** Developed to align angle measurement with the decimal (base-$100$) system, this system divides a right angle into $100$ equal parts called **grades** ($1^g$). Each grade is divided into $100$ minutes, and each minute into $100$ seconds.

$$
1\text{ right angle} = 100^g
$$

$$
1^g = 100'\quad\text{and}\quad 1' = 100''
$$

*(Note: Although the prime symbols $'$ and $''$ look identical to those in the degree system, in the grade system $1^g = 100'$ and $1' = 100''$, whereas in the degree system $1^\circ = 60'$ and $1' = 60''$.)*

### Example 3: Writing Compound Angles in Pure Degree and Pure Grade Form

Express: (i) $12^\circ 45'$ in pure degrees, and (ii) $24^g 50' 25''$ in pure grades.

**Idea / Strategy:** Use base-$60$ division for the sexagesimal (degree) system and base-$100$ division for the centesimal (grade) system.

**Part (i): $12^\circ 45'$**

**Step 1:** Convert $45'$ into degrees using $1^\circ = 60'$:

$$
45' = \frac{45}{60}^\circ = \frac{3}{4}^\circ = 0.75^\circ
$$

**Step 2:** Add to the whole degrees:

$$
12^\circ 45' = 12^\circ + \frac{3}{4}^\circ = \frac{51}{4}^\circ = 12.75^\circ
$$

**Part (ii): $24^g 50' 25''$**

**Step 1:** Convert seconds to grades using $1' = 100''$ and $1^g = 100'$ (so $1^g = 10000''$):

$$
50' = \frac{50}{100}^g = 0.50^g,\qquad 25'' = \frac{25}{10000}^g = 0.0025^g
$$

**Step 2:** Sum all parts:

$$
24^g 50' 25'' = 24 + 0.50 + 0.0025 = 24.5025^g
$$

---

### 3. The Radian (Circular) System and Arc Length

**Intuition:** Degrees ($90$ parts in a right angle) and grades ($100$ parts) are human-chosen conventions. The **radian** is nature's own unit of angle because it connects the angle directly to the geometry of a circle.

![Circle of radius r with an arc of length L subtending a central angle theta](content/jee/physics/circular-motion/assets/circle-arc-angle.webp)
*Figure: A circular arc of length L subtending a central angle theta in a circle of radius r, illustrating the relation L = r*theta.*

Take a circle of radius $r$ with center $O$. If you wrap a piece of string of length $\ell = r$ along the circumference from point $A$ to point $B$, the angle $\angle AOB$ subtended at the center is defined as **1 radian**, written as $1^c$.

In general, if a circular arc of length $\ell$ subtends an angle $\theta$ (in radians) at the center of a circle of radius $r$:

$$
\theta = \frac{\text{arc}}{\text{radius}} \implies \ell = r\theta
$$

**Domain / Condition:** In the formula $\ell = r\theta$, the angle $\theta$ **must be in radians**, and $\ell$ and $r$ must be in the same unit of length (e.g., both in $\text{cm}$ or both in $\text{m}$), with $r > 0$.

**Step-by-Step Derivation of $\pi^c = 180^\circ$:**

- If $\ell = r$, then $\theta = 1^c$.
- If $\ell = 2r$, then $\theta = 2^c$.
- If $\ell = kr$, then $\theta = k^c$.
- For a **semicircle**, the arc length is half the circumference, $\ell = \pi r$, so the angle subtended is $\theta = \pi^c$. Since a straight line (semicircle) forms $2\text{ right angles} = 180^\circ$, we get the fundamental bridge:

$$
\pi^c = 180^\circ \quad \text{or} \quad \frac{\pi^c}{2} = 90^\circ = 1\text{ right angle}
$$

From this identity, we obtain two essential unit conversions:

$$
1^\circ = \frac{\pi^c}{180} \approx 0.01746\text{ rad}
$$

$$
1^c = \frac{180^\circ}{\pi} \approx \frac{180}{22/7} = \frac{630}{11}^\circ \approx 57.2^\circ
$$

### Example 4: Finding the Ratio of Radii for Equal Arc Lengths

If the arcs of the same length in two circles subtend angles of $60^\circ$ and $75^\circ$ at their centers, find the ratio of their radii.

**Idea / Strategy:** Because $\ell = r\theta$ requires $\theta$ to be in **radians**, first convert both degree angles to radians, then equate the two arc lengths.

**Step 1:** Let $r_1$ and $r_2$ be the radii of the two circles, and let $s$ be the common length of each arc.

**Step 2:** Convert both central angles from degrees to radians using $1^\circ = \frac{\pi}{180}\text{ rad}$:

$$
60^\circ = \left(60 \times \frac{\pi}{180}\right)^c = \left(\frac{\pi}{3}\right)^c
$$

$$
75^\circ = \left(75 \times \frac{\pi}{180}\right)^c = \left(\frac{5\pi}{12}\right)^c
$$

**Step 3:** Apply $\theta = \frac{s}{r}$ (or $s = r\theta$) to each circle:

$$
s = r_1 \left(\frac{\pi}{3}\right) \quad \text{and} \quad s = r_2 \left(\frac{5\pi}{12}\right)
$$

**Step 4:** Equate the two expressions for $s$ and solve for $r_1 : r_2$:

$$
\frac{\pi}{3} r_1 = \frac{5\pi}{12} r_2
$$

Divide both sides by $\pi$ and multiply by $12$:

$$
4 r_1 = 5 r_2 \implies \frac{r_1}{r_2} = \frac{5}{4}
$$

Therefore, the ratio of their radii is $r_1 : r_2 = 5 : 4$.

### Example 5: Finding Central Angle and Arc Length (JEE Level)

A circular wire of radius $7\text{ cm}$ is cut and bent to lie along the circumference of a hoop whose radius is $48\text{ cm}$. Find the angle in degrees subtended by the wire at the center of the hoop.

**Idea / Strategy:** The length of the wire remains unchanged when bent. Compute the circumference of the original circle to get the arc length $\ell$, find $\theta$ in radians on the hoop using $\ell = r\theta$, and convert to degrees.

**Step 1:** Find the total length of the wire (circumference of radius $r_{\text{wire}} = 7\text{ cm}$):

$$
\ell = 2\pi r_{\text{wire}} = 2\pi(7) = 14\pi\text{ cm}
$$

**Step 2:** Use $\ell = R\theta$ on the hoop of radius $R = 48\text{ cm}$:

$$
\theta = \frac{\ell}{R} = \frac{14\pi}{48} = \frac{7\pi}{24}\text{ radians}
$$

**Step 3:** Convert $\theta$ from radians to degrees using $\pi\text{ rad} = 180^\circ$:

$$
\theta = \frac{7\pi}{24} \times \frac{180^\circ}{\pi} = \frac{7 \times 180^\circ}{24} = \frac{7 \times 15^\circ}{2} = \frac{105^\circ}{2} = 52^\circ 30'
$$

---

## Unified Conversion Relation Between Systems

Suppose an angle has measure $D$ in degrees, $G$ in grades, and $R$ in radians. Since $90^\circ$, $100^g$, and $\frac{\pi}{2}\text{ radians}$ all represent the exact same **1 right angle**, the fraction of a right angle represented by the given angle must be identical in all three systems:

![Unit circle chart comparing degree and radian measures across all four quadrants](assets/degree-radian-conversion.webp)
*Figure: Standard degree and radian angle conversions around a full circle.*

$$
\frac{D}{90} = \frac{G}{100} = \frac{R}{\pi / 2}
$$

**Proof:**
- In degrees, $1\text{ right angle} = 90^\circ$, so $D^\circ = \frac{D}{90}\text{ right angles}$.
- In grades, $1\text{ right angle} = 100^g$, so $G^g = \frac{G}{100}\text{ right angles}$.
- In radians, $1\text{ right angle} = \frac{\pi}{2}\text{ rad}$, so $R^c = \frac{R}{\pi/2}\text{ right angles}$.

Equating the three expressions gives $\frac{D}{90} = \frac{G}{100} = \frac{R}{\pi/2}$.

### Example 6: Converting Degrees to Radians

Find the radian measures corresponding to the following degree measures: (i) $25^\circ$ and (ii) $-47^\circ 30'$.

**Idea / Strategy:** Use $180^\circ = \pi\text{ radians}$ (or $\frac{D}{90} = \frac{R}{\pi/2}$). For angles with minutes, convert the minutes to fractional degrees first while keeping the negative sign outside the entire quantity.

**Part (i): $25^\circ$**

**Step 1:** Multiply by $\frac{\pi}{180}$:

$$
25^\circ = \frac{\pi}{180} \times 25\text{ radian}
$$

**Step 2:** Simplify the fraction by dividing numerator and denominator by $5$:

$$
25^\circ = \frac{5\pi}{36}\text{ radian}
$$

**Part (ii): $-47^\circ 30'$**

**Step 1:** Convert $30'$ into degrees using $1^\circ = 60'$:

$$
-47^\circ 30' = -\left(47 + \frac{30}{60}\right)^\circ = -47\frac{1}{2}^\circ = -\frac{95}{2}\text{ degree}
$$

**Step 2:** Multiply by $\frac{\pi}{180}$ to convert to radians:

$$
-\frac{95}{2}\text{ degree} = \frac{\pi}{180} \times \left(-\frac{95}{2}\right)\text{ radian}
$$

**Step 3:** Divide $95$ and $180$ by $5$ (giving $19$ and $36$):

$$
-47^\circ 30' = -\frac{19}{36 \times 2}\pi\text{ radian} = -\frac{19\pi}{72}\text{ radian}
$$

### Example 7: Converting Radians to Degrees, Minutes, and Seconds

Find the degree measures corresponding to the following radian measures (use $\pi = \frac{22}{7}$): (i) $\frac{11}{16}$ and (ii) $-4$.

**Idea / Strategy:** Multiply the radian measure by $\frac{180}{\pi}$, substitute $\pi = \frac{22}{7}$, and convert any remaining fractional degrees into minutes ($\times 60$) and fractional minutes into seconds ($\times 60$).

**Part (i): $\frac{11}{16}$ radians**

**Step 1:** Convert to degrees using $\pi\text{ radian} = 180^\circ$:

$$
\frac{11}{16}\text{ radian} = \frac{180}{\pi} \times \frac{11}{16}\text{ degree} = \frac{45 \times 11}{\pi \times 4}\text{ degree}
$$

**Step 2:** Substitute $\pi = \frac{22}{7}$:

$$
= \frac{45 \times 11 \times 7}{22 \times 4}\text{ degree} = \frac{45 \times 7}{2 \times 4}\text{ degree} = \frac{315}{8}\text{ degree}
$$

**Step 3:** Express as a mixed fraction and convert the remainder to minutes ($1^\circ = 60'$) and seconds ($1' = 60''$):

$$
\frac{315}{8}^\circ = 39\frac{3}{8}^\circ = 39^\circ + \frac{3 \times 60}{8}' = 39^\circ + \frac{45}{2}' = 39^\circ + 22' + \frac{1}{2}'
$$

$$
= 39^\circ 22' + \frac{1}{2} \times 60'' = 39^\circ 22' 30''
$$

**Part (ii): $-4$ radians**

**Step 1:** Multiply by $\frac{180}{\pi}$ and substitute $\pi = \frac{22}{7}$:

$$
-4\text{ radian} = \frac{180}{\pi} \times (-4)\text{ degree} = \frac{180 \times 7 \times (-4)}{22}\text{ degree} = -\frac{2520}{11}\text{ degree}
$$

**Step 2:** Convert to a mixed fraction:

$$
-\frac{2520}{11}^\circ = -229\frac{1}{11}^\circ
$$

**Step 3:** Convert the fractional part to minutes and seconds:

$$
-\left(229^\circ + \frac{1 \times 60}{11}'\right) = -\left(229^\circ + 5' + \frac{5}{11}'\right)
$$

$$
= -\left(229^\circ + 5' + \frac{5 \times 60}{11}''\right) \approx -229^\circ 5' 27''
$$

### Example 8: Linking Grades, Degrees, and Radians (JEE Level)

If the difference between the number of grades and the number of degrees of an angle is $10$, find the angle in radians.

**Idea / Strategy:** Express both $G$ and $D$ in terms of a single variable using $\frac{D}{90} = \frac{G}{100}$, solve the given condition, and convert to radians using $\frac{D}{90} = \frac{R}{\pi/2}$.

**Step 1:** From $\frac{D}{90} = \frac{G}{100}$, express $G$ in terms of $D$:

$$
G = \frac{100}{90} D = \frac{10}{9} D
$$

**Step 2:** Substitute into $G - D = 10$:

$$
\frac{10}{9} D - D = 10 \implies \frac{D}{9} = 10 \implies D = 90^\circ
$$

**Step 3:** Convert $D = 90^\circ$ to radians:

$$
\frac{90}{90} = \frac{R}{\pi / 2} \implies R = \frac{\pi}{2}\text{ radians}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Angle Sign Convention** | Anticlockwise $= +$ve, Clockwise $= -$ve | Measured from positive $x$-axis |
| **Quadrants (1st to 4th)** | $0^\circ\text{–}90^\circ$, $90^\circ\text{–}180^\circ$, $180^\circ\text{–}270^\circ$, $270^\circ\text{–}360^\circ$ | Strictly inside quadrants (axes excluded) |
| **Degree (Sexagesimal)** | $1\text{ right angle} = 90^\circ$, $1^\circ = 60'$, $1' = 60''$ | English system (base $60$ subdivisions) |
| **Grade (Centesimal)** | $1\text{ right angle} = 100^g$, $1^g = 100'$, $1' = 100''$ | French system (base $100$ subdivisions) |
| **Arc Length & Radian** | $\ell = r\theta$ | $\theta$ MUST be in radians; $r > 0$ |
| **Degree–Radian Bridge** | $\pi^c = 180^\circ$, $1^\circ \approx 0.01746\text{ rad}$, $1^c \approx 57.2^\circ$ | $1^c$ when $\ell = r$ |
| **Three-System Conversion** | $\frac{D}{90} = \frac{G}{100} = \frac{R}{\pi / 2}$ | $D$ in degrees, $G$ in grades, $R$ in radians |

---

## Common Mistakes and JEE Traps

1. **Plugging degrees directly into $\ell = r\theta$:**
   - *Wrong:* For $r = 10\text{ cm}$ and $\theta = 60^\circ$, writing $\ell = 10 \times 60 = 600\text{ cm}$.
   - *Right:* Always convert degrees to radians first: $60^\circ = \frac{\pi}{3}\text{ rad}$, so $\ell = 10 \times \frac{\pi}{3} = \frac{10\pi}{3}\text{ cm}$.

2. **Misapplying the minus sign in negative degree-minute angles:**
   - *Wrong:* Writing $-47^\circ 30' = -47^\circ + \frac{1}{2}^\circ = -46.5^\circ$.
   - *Right:* The negative sign applies to the entire angle: $-47^\circ 30' = -\left(47 + \frac{30}{60}\right)^\circ = -47.5^\circ = -\frac{95}{2}^\circ$.

3. **Confusing $1^\circ$ and $1\text{ rad}$ (or $60'$ vs $100'$):**
   - *Wrong:* Treating $\sin 1$ as $\sin 1^\circ$, or assuming $1^\circ = 100'$ in the degree system.
   - *Right:* An angle written without a degree symbol ($^\circ$) is in **radians**, and $1^c \approx 57.2^\circ$ is much larger than $1^\circ$. Also, $1^\circ = 60'$ (sexagesimal) while $1^g = 100'$ (centesimal).

---

## Quick Check (Try It Yourself)

### Question 1
Convert $135^\circ$ into radians and into grades.

<details>
<summary>Show Answer & Explanation</summary>

Using $\frac{D}{90} = \frac{G}{100} = \frac{R}{\pi / 2}$ with $D = 135$:

$$
\frac{135}{90} = \frac{3}{2}
$$

- **In radians:** $\frac{R}{\pi / 2} = \frac{3}{2} \implies R = \frac{3\pi}{4}\text{ radians}$.
- **In grades:** $\frac{G}{100} = \frac{3}{2} \implies G = 150^g$.

</details>

### Question 2
In which quadrant does the angle $-200^\circ$ lie?

<details>
<summary>Show Answer & Explanation</summary>

Add $360^\circ$ to find the equivalent anticlockwise angle:

$$
-200^\circ + 360^\circ = 160^\circ
$$

Since $90^\circ < 160^\circ < 180^\circ$, the angle $-200^\circ$ lies in the **IInd quadrant**.

</details>

### Question 3
An arc of length $11\text{ cm}$ subtends an angle of $30^\circ$ at the center of a circle. Find the radius of the circle (use $\pi = \frac{22}{7}$).

<details>
<summary>Show Answer & Explanation</summary>

First convert $30^\circ$ to radians:

$$\theta = 30 \times \frac{\pi}{180} = \frac{\pi}{6}\text{ rad}$$

Now apply $\ell = r\theta$ with $\ell = 11\text{ cm}$:

$$
r = \frac{\ell}{\theta} = \frac{11}{\pi / 6} = \frac{66}{\pi}
$$

Substitute $\pi = \frac{22}{7}$:

$$
r = \frac{66 \times 7}{22} = 3 \times 7 = 21\text{ cm}
$$

</details>

