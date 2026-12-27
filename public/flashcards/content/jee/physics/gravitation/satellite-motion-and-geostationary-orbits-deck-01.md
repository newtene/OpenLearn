---
deckId: "jee-physics-gravitation-satellite-motion-and-geostationary-orbits-deck-01"
lessonId: "jee-physics-gravitation-satellite-motion-and-geostationary-orbits"
title: "Satellite Motion Energy and Geostationary Orbits Deck 1"
subject: "Physics"
chapter: "Gravitation"
description: "Comprehensive flashcards covering satellite orbital velocity, energy relations, binding energy, geostationary orbits, and orbital mechanics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, satellite-motion, orbital-velocity]
- **Source:** notes

**Front:** What physical mechanism maintains an artificial satellite in a stable circular orbit around a planet without falling to the surface?

**Hint:** Think about the balance between the attractive gravitational force pulling inward and the required centripetal force for circular motion.

**Solution:**
**Answer:** Gravitational force provides the exact centripetal force required to bend the satellite's straight-line inertial path into a circular trajectory, keeping it in a continuous state of free fall around the planet.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gravitation, satellite-motion, orbital-velocity]
- **Source:** notes

**Front:** Write the formula for the orbital velocity $v_0$ of a satellite of mass $m_0$ orbiting a planet of mass $M_e$ at a radial distance $r$ from its centre.

**Hint:** Equate the gravitational force $\frac{GM_e m_0}{r^2}$ to the centripetal force $\frac{m_0 v^2}{r}$ and solve for $v$.

**Solution:**
**Answer:** 
$$
v_0 = \sqrt{\frac{GM_e}{r}}
$$
where $G$ is the universal gravitational constant, $M_e$ is the planet's mass, and $r$ is the orbital radius from the centre.

---

## Card 3
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [gravitation, satellite-motion, orbital-velocity]
- **Source:** notes

**Front:** How does the orbital velocity of a satellite depend on the mass $m_0$ of the satellite itself?

**Hint:** Look at the mass terms that appear (or cancel out) during the derivation of orbital velocity.

**Solution:**
**Answer:** Orbital velocity is completely independent of the satellite's mass $m_0$. A massive space station and a tiny CubeSat at the exact same orbital radius $r$ must travel at the identical orbital speed.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravitation, satellite-motion, stability]
- **Source:** notes

**Front:** Why is it physically impossible for a stable circular satellite orbit to lie in a plane parallel to the equator at a northern latitude such as $45^\circ\text{ N}$?

**Hint:** Consider the direction of the gravitational force vector exerted by a spherically symmetric Earth.

**Solution:**
**Answer:** The gravitational force always acts directly toward the centre of the Earth, not toward the centre of a latitude circle. Therefore, the plane of any stable orbit must pass strictly through the centre of the Earth.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, satellite-energy, kinetic-energy]
- **Source:** notes

**Front:** Derive the expression for the kinetic energy ($KE$) of a satellite of mass $m_0$ orbiting a planet of mass $M_e$ at radius $r$.

**Hint:** Start with $KE = \frac{1}{2}m_0 v_0^2$ and use the orbital condition $\frac{m_0 v_0^2}{r} = \frac{GM_e m_0}{r^2}$.

**Solution:**
**Answer:** 
1. From the force balance, $m_0 v_0^2 = \frac{GM_e m_0}{r}$.
2. Substitute into kinetic energy: \(KE = \frac{1}{2}m_0 v_0^2\).
3. Result: 
$$
KE = \frac{GM_e m_0}{2r}
$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gravitation, satellite-energy, potential-energy]
- **Source:** notes

**Front:** What is the gravitational potential energy $U$ of a planet-satellite system consisting of planet mass $M_e$ and satellite mass $m_0$ separated by distance $r$, taking zero potential energy at infinity?

**Hint:** Recall the standard potential energy formula for two point masses separated by distance $r$.

**Solution:**
**Answer:** 
$$
U = -\frac{GM_e m_0}{r}
$$
The negative sign indicates that the system is bound by attractive gravitational forces.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gravitation, satellite-energy, total-energy]
- **Source:** notes

**Front:** Derive the total mechanical energy $TE$ of a satellite in a circular orbit of radius $r$ around a planet of mass $M_e$.

**Hint:** Add the kinetic energy $KE = \frac{GM_e m_0}{2r}$ and gravitational potential energy $U = -\frac{GM_e m_0}{r}$.

**Solution:**
**Answer:**
1. Sum kinetic and potential energy: \(TE = KE + U\).
2. Substitute terms: \(TE = \frac{GM_e m_0}{2r} - \frac{GM_e m_0}{r}\).
3. Result: 
$$
TE = -\frac{GM_e m_0}{2r}
$$

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [gravitation, binding-energy, satellite-energy]
- **Source:** notes

**Front:** Define the binding energy ($BE$) of an orbiting satellite and explain what its magnitude represents physically.

**Hint:** Think about how much external energy must be added to the satellite-planet system for the satellite to escape to infinity with zero residual speed.

**Solution:**
**Answer:** The binding energy is defined as the magnitude of the total mechanical energy ($BE = -TE = \frac{GMm}{2r}$). It represents the minimum external energy required to unbind the satellite from the planet's gravitational well.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, binding-energy, angular-momentum]
- **Source:** notes

**Front:** Express the binding energy ($BE$) of a satellite of mass $m$ orbiting at radius $r$ in terms of its angular momentum $L$.

**Hint:** Use $L = m v_0 r$ to substitute for velocity or kinetic energy $BE = \frac{1}{2}mv_0^2$.

**Solution:**
**Answer:** 
$$
BE = \frac{L^2}{2mr^2}
$$
derived by substituting $v_0 = \frac{L}{mr}$ into $BE = \frac{1}{2}mv_0^2$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, orbit-transfer, work-done]
- **Source:** notes

**Front:** Write the formula for the external work $W$ required to transfer a satellite of mass $m$ from an initial circular orbit of radius $r_1$ to a final circular orbit of radius $r_2$ around a planet of mass $M$.

**Hint:** Use the work-energy theorem: $W = E_2 - E_1$, where $E = -\frac{GMm}{2r}$.

**Solution:**
**Answer:** 
$$
W = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)
$$
which gives the exact energy change required for the orbital transfer.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [gravitation, orbit-transfer, work-done]
- **Source:** notes

**Front:** When a satellite is transferred from a lower circular orbit of radius $r_1$ to a higher circular orbit of radius $r_2$ ($r_2 > r_1$), does its final kinetic energy increase or decrease?

**Hint:** Remember that orbital velocity $v_0 = \sqrt{\frac{GM}{r}}$ decreases as radius $r$ increases.

**Solution:**
**Answer:** Its kinetic energy decreases, because $KE = \frac{GMm}{2r}$ is inversely proportional to $r$. Although total mechanical energy increases (becomes less negative), kinetic energy drops while potential energy increases by a larger amount.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gravitation, geostationary-satellite, parking-orbit]
- **Source:** notes

**Front:** What are the four essential conditions that a satellite must satisfy to be classified as a geostationary (parking-orbit) satellite?

**Hint:** Think about orbital period, equatorial alignment, direction of rotation, and relative position to an Earth observer.

**Solution:**
**Answer:** 
1. Time period $T = 24\text{ hours}$ (matching Earth's rotation).
2. Orbit must lie strictly in the Earth's equatorial plane.
3. Must revolve West to East (same sense as Earth).
4. Appears completely stationary relative to an observer on the ground.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gravitation, geostationary-satellite, orbital-radius]
- **Source:** notes

**Front:** What is the standard orbital radius $r$ and height $h$ above the Earth's surface for a geostationary satellite in terms of Earth's radius $R_e$?

**Hint:** Use Kepler's third law $T^2 = \frac{4\pi^2}{GM_e}r^3$ with $T = 24\text{ hours}$.

**Solution:**
**Answer:** 
Orbital radius $r \approx 6.6 R_e$, and height above the surface $h \approx 5.6 R_e \approx 36000\text{ km}$, with an orbital speed of $3.1\text{ km/s}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [gravitation, geostationary-satellite, latitude-limit]
- **Source:** notes

**Front:** Why cannot a single geostationary satellite provide continuous line-of-sight telecommunication signals to the North and South Poles?

**Hint:** Consider the spherical geometry of Earth and the tangent line drawn from the satellite to the Earth's surface.

**Solution:**
**Answer:** Because the Earth is a sphere, the horizon limit creates a maximum receivable latitude $\theta = \cos^{-1}\left(\frac{R_e}{R_e + h}\right)$, beyond which line-of-sight signals from an equatorial orbit are blocked by the Earth's curvature.

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gravitation, geostationary-satellite, surface-area]
- **Source:** notes

**Front:** Write the formula for the Earth surface area $S$ covered (visible) by a single geostationary satellite at height $h$ above Earth radius $R_e$.

**Hint:** Multiply the solid angle of the spherical cap $\Omega = 2\pi(1 - \cos\theta)$ by $R_e^2$.

**Solution:**
**Answer:** 
$$
S = \frac{2\pi h R_e^2}{R_e + h}
$$
representing the visible surface area on Earth within line of sight of the satellite.

---

## Card 16
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [gravitation, geostationary-satellite, parking-orbit]
- **Source:** notes
- **Asset:** content/jee/physics/units-and-dimensions/assets/satellite-orbit.webp

**Front:** Describe how a geostationary satellite appears positioned relative to an observer standing on the rotating Earth according to its orbital plane and period.

**Hint:** Refer to the geostationary orbit diagram showing equatorial alignment and synchronized angular speed.

**Solution:**
**Answer:** The satellite remains directly fixed above a single geographic longitude on the equator at all times because its orbital angular velocity matches the Earth's rotational angular velocity ($\omega_{\text{sat}} = \omega_{\text{Earth}}$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [gravitation, common-mistakes, launch-energy]
- **Source:** notes

**Front:** Explain the common beginner trap when calculating the minimum launch energy required to place a satellite from the Earth's surface into a circular orbit at height $h = R$.

**Hint:** Check whether only potential energy change ($\Delta U$) is considered or if orbital kinetic energy is also required.

**Solution:**
**Answer:** Beginners often mistakenly compute launch energy using only $\Delta U = U_f - U_i$. The correct approach must include both the potential energy change and the final orbital kinetic energy $K_f = \frac{1}{2}mv_0^2$, yielding $K_i = \frac{3}{4}mgR$ instead of $\frac{1}{2}mgR$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [gravitation, relative-motion, satellite-speed]
- **Source:** notes

**Front:** Two satellites orbit Earth at the same height $R$ above the surface, one moving Eastwards and the other Westwards at speed $v_0$. Which one has a shorter observed time period from the Earth's surface, and why?

**Hint:** Compare their relative speeds with respect to the Earth's surface rotation $R\omega$.

**Solution:**
**Answer:** The **westward** satellite has a shorter observed time period ($T_{\text{west}} = \frac{2\pi R}{v_0 + R\omega}$) because its relative speed with respect to the rotating Earth is higher ($v_0 + R\omega$) than the eastward satellite ($v_0 - R\omega$).

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [gravitation, orbital-decay, drag-force]
- **Source:** notes

**Front:** In an orbital decay problem under cosmic dust drag $F = av^2$, how is the infinitesimal energy loss $dE$ related to the drag work $dW$?

**Hint:** Apply the work-energy theorem $dE = dW$, equating the differential change in total mechanical energy $E = -\frac{GMm}{2r}$ to $-F v\,dt$.

**Solution:**
**Answer:** 
1. Energy differential: $dE = \frac{GMm}{2r^2}dr$.
2. Drag work rate: $dW = -F v dt = -\frac{(GM)^{3/2}a}{r^{3/2}}dt$.
3. Equating $dE = dW$ yields the differential time equation $dt = -\frac{m}{2a\sqrt{GM}} r^{-1/2} dr$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [gravitation, satellite-motion, practice]
- **Source:** notes

**Front:** A satellite is in a circular orbit with kinetic energy $K$. What are its potential energy $U$ and total mechanical energy $TE$?

**Hint:** Use the fundamental energy scaling relations for circular orbits ($KE = -TE = -\frac{PE}{2}$).

**Solution:**
**Answer:** 
- Potential energy: $U = -2K$
- Total mechanical energy: $TE = -K$
derived from the virial theorem and circular orbit energy identities.
