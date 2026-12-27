---
deckId: "jee-physics-gravitation-keplers-laws-of-planetary-motion-deck-01"
lessonId: "jee-physics-gravitation-keplers-laws-of-planetary-motion"
title: "Kepler's Laws of Planetary Motion - Part 1"
subject: "Physics"
chapter: "Gravitation"
description: "Covers Kepler's First Law of Orbits, Second Law of Areas, angular momentum conservation, areal velocity, and elliptical orbital periods."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [keplers-laws, orbit, ellipse]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** What does Kepler's First Law (Law of Orbit) state regarding the path of planets around the Sun?

**Hint:** Think about geometric conic sections and where the central star is located relative to the path.

**Solution:**
**Answer:**
1. Every planet moves around the Sun in an elliptical orbit rather than a purely circular one.
2. The Sun is located at one of the two foci of the elliptical path.
3. A circle is simply a special case of an ellipse where the two foci coincide at the center.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [keplers-laws, areal-velocity, areas]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** What is Kepler's Second Law (Law of Areas) often referred to, and what does it describe about the motion of a planet?

**Hint:** Consider the geometric area swept out per unit time by the line joining the Sun and the planet.

**Solution:**
**Answer:**
1. Also known as the **Law of Areal Velocity**.
2. It states that the radius vector drawn from the center of the Sun to a planet sweeps out equal areas in equal intervals of time.
3. This implies that planets move faster when they are closer to the Sun (perihelion) and slower when they are farther away (aphelion).

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [keplers-laws, time-period, elliptical-orbits]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** State Kepler's Third Law (Law of Time Period) for planets orbiting the Sun, and write the mathematical proportionality relation.

**Hint:** Relate the square of the orbital period to a key geometric parameter of the ellipse.

**Solution:**
**Answer:**
1. Kepler's Third Law states that the square of the time period ($T$) of revolution of a planet is directly proportional to the cube of the semi-major axis ($a$) of its elliptical orbit.
2. Mathematical relation: \(T^2 \propto a^3\).
3. For circular orbits, this simplifies to \(T^2 \propto r^3\), where \(r\) is the orbital radius.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angular-momentum, torque, gravitation]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Write the formula for the angular momentum \(L\) of a planet of mass \(m\) moving with velocity \(v\) at distance \(r\) from the Sun, where \(\theta\) is the angle between \(\vec{r}\) and \(\vec{v}\).

**Hint:** Use the standard cross-product magnitude formula for angular momentum vector.

**Solution:**
**Answer:**
1. Formula: \(L = m v r \sin\theta\).
2. Here, \(m\) is the planet mass, \(v\) is its orbital speed, \(r\) is its distance from the Sun.
3. \(\theta\) is the angle between the radius vector \(\vec{r}\) and the velocity vector \(\vec{v}\).

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [areal-velocity, angular-momentum, keplers-laws]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Express the areal velocity \(\frac{dA}{dt}\) of a planet in terms of its mass \(m\) and angular momentum \(L\).

**Hint:** Start with the differential wedge area \(dA = \frac{1}{2} r v \sin\theta \, dt\) and substitute \(L = m v r \sin\theta\).

**Solution:**
**Answer:**
1. Areal velocity differential: \(dA = \frac{1}{2} r (v \, dt \sin\theta)\).
2. Dividing by \(dt\): \(\frac{dA}{dt} = \frac{1}{2} v r \sin\theta\).
3. Multiplying and dividing by \(m\): \(\frac{dA}{dt} = \frac{m v r \sin\theta}{2m} = \frac{L}{2m}\).

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [time-period, elliptical-orbit, angular-momentum]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** What is the formula for the total orbital time period \(T\) of a planet in an elliptical orbit with semi-major axis \(a\), semi-minor axis \(b\), mass \(m\), and constant angular momentum \(L\)?

**Hint:** Integrate the constant areal velocity \(\frac{dA}{dt} = \frac{L}{2m}\) over the total area of the ellipse (\(\pi a b\)).

**Solution:**
**Answer:**
1. Total area of an ellipse is \(A = \pi a b\).
2. Since \(\frac{dA}{dt} = \frac{L}{2m}\) is constant, \(\int_{0}^{\pi a b} dA = \int_{0}^{T} \frac{L}{2m} \, dt \implies \pi a b = \frac{L}{2m} T\).
3. Solving for \(T\) gives: \(T = \frac{2\pi m a b}{L}\).

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [orbital-speed, circular-orbit, gravitation]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Write the formula for the orbital speed \(v\) of a satellite or planet of mass \(m_0\) revolving in a circular orbit of radius \(r\) around a central body of mass \(M_s\).

**Hint:** Equate the gravitational attraction force \(\frac{G M_s m_0}{r^2}\) to the required centripetal force \(\frac{m_0 v^2}{r}\).

**Solution:**
**Answer:**
1. Equating gravitational force to centripetal force: \(\frac{m_0 v^2}{r} = \frac{G M_s m_0}{r^2}\).
2. Cancel \(m_0\) and solve for \(v\).
3. Orbital speed formula: \(v = \sqrt{\frac{G M_s}{r}}\).

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [time-period, circular-orbit, keplers-laws]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Derive the exact expression for the square of the time period \(T^2\) of a circular orbit of radius \(r\) around a central star of mass \(M_s\).

**Hint:** Substitute \(v = \sqrt{\frac{G M_s}{r}}\) into the time period relation \(T = \frac{2\pi r}{v}\) and square both sides.

**Solution:**
**Answer:**
1. Circumference divided by orbital speed: \(T = \frac{2\pi r}{v} = 2\pi r \sqrt{\frac{r}{G M_s}}\).
2. Square both sides: \(T^2 = (2\pi r)^2 \left(\frac{r}{G M_s}\right)\).
3. Final expression: \(T^2 = \left(\frac{4\pi^2}{G M_s}\right) r^3\).

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [angular-momentum, torque, keplers-laws]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Show step-by-step why the angular momentum of a planet about the center of the Sun remains strictly conserved throughout its orbit.

**Hint:** Analyze the line of action of the gravitational force vector relative to the pivot (Sun's center) and use \(\tau = \frac{dL}{dt}\).

**Solution:**
**Answer:**
1. The gravitational force exerted by the Sun on the planet always acts along the line joining their centers.
2. Therefore, the line of action of this central force passes directly through the pivot point (the center of the Sun), making the perpendicular lever arm equal to zero.
3. Torque about the Sun is zero: \(\tau_{\text{about Sun}} = \vec{r} \times \vec{F} = 0\).
4. Since \(\tau = \frac{dL}{dt} = 0\), the angular momentum \(L\) is constant.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [areal-velocity, calculus, geometry]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Derive the expression for the areal velocity \(\frac{dA}{dt} = \frac{1}{2} v r \sin\theta\) by considering the area swept by the radius vector in a small time interval \(dt\).

**Hint:** Treat the infinitesimal sector swept by radius vector \(\vec{r}$ and displacement $v \, dt$ as a triangle with base $r$ and height $v \, dt \sin\theta$.

**Solution:**
**Answer:**
1. In time interval \(dt\), a planet moves a small distance \(v \, dt\) along its trajectory.
2. The radius vector sweeps out a narrow triangular wedge with base \(r\) and height equal to the perpendicular component of displacement: \(h = v \, dt \sin\theta\).
3. Area of this triangular wedge: \(dA = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} r (v \, dt \sin\theta)\).
4. Dividing by \(dt\) gives areal velocity: \(\frac{dA}{dt} = \frac{1}{2} v r \sin\theta\).

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [orbital-period, ratio-method, keplers-laws]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Two planets orbit the Sun with orbital radii \(R\) and \(9R\). If the inner planet has an orbital period \(T\), what is the orbital period of the outer planet?

**Hint:** Use Kepler's Third Law ratio \(\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3\).

**Solution:**
**Answer:**
1. Set up Kepler's Third Law ratio: \(\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3\).
2. Substitute given values: \(\left(\frac{T_2}{T}\right)^2 = \left(\frac{9R}{R}\right)^3 = 9^3 = 729\).
3. Take the square root of both sides: \(\frac{T_2}{T} = \sqrt{729} = 27\).
4. Result: \(T_2 = 27T\).

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [jupiter-earth, orbital-period, calculation]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** The Earth and Jupiter orbit the Sun with radii \(10^7\text{ m}\) and \(4 \times 10^7\text{ m}\) respectively. If Earth's year is \(365\text{ days}\), find Jupiter's orbital period.

**Hint:** Set up the ratio \(\left(\frac{T_{\text{Jupiter}}}{T_{\text{Earth}}}\right)^2 = \left(\frac{r_{\text{Jupiter}}}{r_{\text{Earth}}}\right)^3\).

**Solution:**
**Answer:**
1. Write Kepler's Third Law ratio: \(\left(\frac{T_{\text{Jupiter}}}{365}\right)^2 = \left(\frac{4 \times 10^7}{10^7}\right)^3\).
2. Evaluate the cube term: \(4^3 = 64\).
3. Take the square root of both sides: \(\frac{T_{\text{Jupiter}}}{365} = \sqrt{64} = 8\).
4. Solve for \(T_{\text{Jupiter}}\): \(T_{\text{Jupiter}} = 8 \times 365\text{ days}\).

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [satellites, orbital-radius, time-period]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Two satellites \(S_1\) and \(S_2\) revolve around a planet in circular orbits with periods \(1\text{ h}\) and \(8\text{ h}\). If \(S_1\) has an orbital radius of \(10^4\text{ km}\), find the orbital radius of \(S_2\).

**Hint:** Use the inverse form \(R_2 = R_1 \left(\frac{T_2}{T_1}\right)^{2/3}\).

**Solution:**
**Answer:**
1. Set up the time period ratio: \(\left(\frac{R_2}{R_1}\right)^3 = \left(\frac{T_2}{T_1}\right)^2\).
2. Substitute periods: \(\left(\frac{R_2}{R_1}\right)^3 = \left(\frac{8\text{ h}}{1\text{ h}}\right)^2 = 64\).
3. Take the cube root of both sides: \(\frac{R_2}{R_1} = 64^{1/3} = 4\).
4. Multiply by \(R_1 = 10^4\text{ km}\) to get \(R_2 = 4 \times 10^4\text{ km}\).

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ellipse, circle, geometry]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Compare a circle and an ellipse in the context of Kepler's First Law: what are the key geometric differences and how is a circle related to an ellipse?

**Hint:** Consider the eccentricity or the position of the two focal points in both shapes.

**Solution:**
**Answer:**
1. An ellipse has two foci, a semi-major axis \(a\), and a semi-minor axis \(b\), with eccentricity \(0 < e < 1\).
2. A circle is a special case of an ellipse where the two foci merge into a single central point (eccentricity \(e = 0\), and \(a = b = r\)).
3. Kepler's First Law generalizes planetary paths from perfect circles to ellipses, with the central body at one focus.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [areal-velocity, linear-speed, conservation]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Contrast the constancy of areal velocity (\(\frac{dA}{dt}\)) versus linear speed (\(v\)) for a planet moving along an elliptical orbit.

**Hint:** Check whether distance \(r\) from the Sun changes during the orbit.

**Solution:**
**Answer:**
1. Areal velocity \(\frac{dA}{dt} = \frac{L}{2m}\) is **strictly constant** at all points along the elliptical orbit because angular momentum \(L\) is conserved.
2. Linear speed \(v\) is **not constant**; it varies continuously, reaching its maximum value at perihelion (closest approach) and minimum at aphelion (farthest distance) to keep \(v \cdot r \sin\theta\) constant.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, central-body, keplers-laws]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** **JEE Trap:** Can you directly apply Kepler's Third Law ratio \(\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}\) to compare the Earth's orbit around the Sun with the Moon's orbit around the Earth? Explain why or why not.

**Hint:** Look closely at the proportionality constant in \(T^2 = \left(\frac{4\pi^2}{G M_s}\right) r^3\).

**Solution:**
**Answer:**
1. **No, you cannot.**
2. The proportionality constant \(\frac{4\pi^2}{G M_s}\) explicitly depends on the mass \(M_s\) of the **central body being orbited**.
3. Since Earth orbits the Sun (\(M_{\text{Sun}}\)) while the Moon orbits the Earth (\(M_{\text{Earth}}\)), the central masses are completely different, so Kepler's Third Law ratio only applies between bodies orbiting the **same** central mass.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, semi-major-axis, ellipse]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** **JEE Trap:** When calculating the orbital time period \(T\) of a planet in an elliptical orbit, which geometric axis (semi-major axis \(a\) or semi-minor axis \(b\)) determines \(T^2 \propto \text{axis}^3\)?

**Hint:** Recall which axis represents the average Sun-planet distance in radial scaling.

**Solution:**
**Answer:**
1. Only the **semi-major axis \(a\)** determines the time period via \(T^2 \propto a^3\).
2. The semi-minor axis \(b\) or perihelion/aphelion extremes do not replace \(a\) in Kepler's Third Law formula.
3. Mistakenly using \(b\) is a frequent calculation error in advanced problems.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kepler-first-law, geometry, asset]
- **Asset:** assets/kepler-first-law.webp
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Referring to the elliptical orbit diagram with the Sun at one focus, identify the positions of perihelion (closest point) and aphelion (farthest point) relative to the semi-major axis \(a\).

**Hint:** Perihelion distance is \(a(1-e)\) and aphelion distance is \(a(1+e)\) where \(e\) is eccentricity.

**Solution:**
**Answer:**
1. **Perihelion:** The point on the ellipse closest to the Sun (located at distance \(r_{\min} = a(1-e)\) from the focus).
2. **Aphelion:** The point on the ellipse farthest from the Sun (located at distance \(r_{\max} = a(1+e)\)).
3. The total major axis length is \(2a\), centered through the foci.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [kepler-second-law, areal-velocity, asset]
- **Asset:** assets/kepler-second-law.webp
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** Based on the areal velocity diagram (Kepler's Second Law), explain why a planet sweeps out shorter arc lengths along its orbit when it is far from the Sun compared to when it is close.

**Hint:** The swept area in time \(dt\) is \(\frac{1}{2} r (v \, dt)\). To keep area \(dA\) constant as \(r\) increases, what must happen to linear arc speed \(v \, dt\)?

**Solution:**
**Answer:**
1. The areal velocity \(\frac{dA}{dt} = \frac{1}{2} r v \sin\theta\) is constant.
2. When the planet is far from the Sun (large \(r\), near aphelion), the radius vector is long, so a smaller linear arc length (\(v \, dt\)) is required to sweep out the same wedge area \(dA\).
3. When close to the Sun (small \(r\), near perihelion), \(r\) is small, so the planet must travel a much larger arc length in the same time interval \(dt\).

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [log-log-graph, slope, keplers-third-law]
- **Source:** keplers-laws-of-planetary-motion.md

**Front:** On a logarithmic graph of \(\log T\) versus \(\log R\) for planets orbiting a star of mass \(M_s\), what is the exact numerical slope and what does the y-intercept represent?

**Hint:** Take the logarithm of \(T^2 = \left(\frac{4\pi^2}{G M_s}\right) R^3\) and map it to \(y = m x + C\).

**Solution:**
**Answer:**
1. Taking logs of \(T^2 = \left(\frac{4\pi^2}{G M_s}\right) R^3\) gives \(2\log T = \log\left(\frac{4\pi^2}{G M_s}\right) + 3\log R\).
2. Dividing by 2: \(\log T = \frac{3}{2}\log R + \frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)\).
3. **Slope (\(m\)):** \(\frac{3}{2}\).
4. **y-intercept (\(C\)):** \(\frac{1}{2}\log\left(\frac{4\pi^2}{G M_s}\right)\).
