---
deckId: "jee-physics-electromagnetic-induction-magnetic-flux-and-faraday-lenz-laws-deck-01"
lessonId: "jee-physics-electromagnetic-induction-magnetic-flux-and-faraday-lenz-laws"
title: "Magnetic Flux and Faraday and Lenz Laws Deck 1"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Master magnetic flux calculation, Faraday's law of induction, Lenz's law, and induced emf/current problems."
cardCount: 20
---

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-flux, fundamentals]
- **Source:** notes
- **Asset:** assets/magnetic-flux-plane-surface.webp

**Front:** What physical quantity does magnetic flux ($\phi_B$) measure, and what everyday analogy is used to understand it?

**Hint:** Think about holding a net in a wind stream and what factors affect how much air passes through.

**Solution:**
**Answer:** Magnetic flux measures the total amount of magnetic field lines passing through a given surface. 
1. Analogy: Holding a butterfly net in the wind.
2. The air flow depends on wind strength, net area, and tilt angle, exactly analogous to magnetic field strength, surface area, and orientation.

---

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** [area-vector, flux]
- **Source:** notes

**Front:** How is the area vector $\vec{A}$ defined for a flat planar surface in electromagnetic induction calculations?

**Hint:** Consider the direction relative to the plane of the surface.

**Solution:**
**Answer:** The area vector $\vec{A}$ has a magnitude equal to the surface area $A$ and a direction perpendicular (normal) to the plane of the surface.
1. Magnitude = $A$.
2. Direction = normal vector $\hat{n}$ perpendicular to the surface plane.

---

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** [faraday-law, induction]
- **Source:** notes

**Front:** According to Michael Faraday's experimental discoveries, what is the fundamental condition required to induce an electric voltage (emf) in a circuit?

**Hint:** Does a steady, unchanging magnetic field produce an emf in a stationary loop?

**Solution:**
**Answer:** An electric emf is induced only when the magnetic flux linked with the circuit **changes with time**.
1. A constant magnetic field produces zero induced emf in a stationary loop.
2. Emf appearance requires $\frac{d\phi}{dt} \neq 0$.

---

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnetic-flux, formula]
- **Source:** notes

**Front:** What is the formula for magnetic flux $\phi_B$ through a flat surface of area $A$ in a uniform magnetic field $\vec{B}$, where $\theta$ is the angle between $\vec{B}$ and the area vector $\vec{A}$?

**Hint:** It involves a vector dot product between $\vec{B}$ and $\vec{A}$.

**Solution:**
**Answer:** $\phi_B = \vec{B} \cdot \vec{A} = BA\cos\theta$.
1. $\vec{B}$: Uniform magnetic field vector.
2. $\vec{A}$: Area vector normal to the surface.
3. $\theta$: Angle between $\vec{B}$ and $\vec{A}$.

---

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** [magnetic-flux, calculus]
- **Source:** notes
- **Asset:** assets/magnetic-flux-tilted-loop.webp

**Front:** How is magnetic flux calculated for a curved surface or when the magnetic field is non-uniform across the surface?

**Hint:** Divide the surface into tiny patches and integrate.

**Solution:**
**Answer:** $\phi = \int \vec{B} \cdot d\vec{A}$.
1. Divide the surface into infinitesimal area elements $d\vec{A}$.
2. Compute the dot product $\vec{B} \cdot d\vec{A}$ for each patch.
3. Integrate over the entire surface area.

---

## Card 6

- **Type:** formula
- **Difficulty:** easy
- **Tags:** [faraday-law, formula]
- **Source:** notes

**Front:** State the mathematical equation for Faraday's law of electromagnetic induction, including the significance of the negative sign.

**Hint:** The induced emf equals the rate of change of flux with time.

**Solution:**
**Answer:** $E = -\frac{d\phi}{dt}$.
1. $E$: Induced electromotive force (emf).
2. $\frac{d\phi}{dt}$: Time rate of change of magnetic flux.
3. Negative sign: Represents Lenz's law, indicating that the induced emf opposes the change in flux.

---

## Card 7

- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ohm-law, induced-current]
- **Source:** notes

**Front:** Given an induced emf $E$ in a closed conducting loop of total resistance $R$, what is the formula for the magnitude of the induced current $i$?

**Hint:** Apply Ohm's law to the induced voltage source.

**Solution:**
**Answer:** $i = \frac{|E|}{R}$.
1. $|E|$: Magnitude of the induced emf.
2. $R$: Total electrical resistance of the loop.
3. $i$: Magnitude of the induced current in Amperes.

---

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** [flux, geometry]
- **Source:** notes

**Front:** If the angle given in a problem is $\alpha$, defined as the angle between the magnetic field $\vec{B}$ and the **plane** of the coil (rather than the area vector), what is the correct formula for magnetic flux $\phi_B$?

**Hint:** Relate $\alpha$ to the angle $\theta$ between $\vec{B}$ and the normal area vector $\vec{A}$.

**Solution:**
**Answer:** $\phi_B = BA\sin\alpha$.
1. The area vector $\vec{A}$ is perpendicular to the plane, so $\theta = 90^\circ - \alpha$.
2. $\cos(90^\circ - \alpha) = \sin\alpha$.
3. Thus, $\phi_B = BA\cos(90^\circ - \alpha) = BA\sin\alpha$.

---

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [magnetic-flux, orientation]
- **Source:** notes

**Front:** Derive the flux values for the two extreme orientations of a coil in a uniform magnetic field: (a) field perpendicular to the coil plane, and (b) field parallel to the coil plane.

**Hint:** Determine the angle $\theta$ between $\vec{B}$ and the area vector $\vec{A}$ for each case.

**Solution:**
**Answer:** 
1. (a) Field perpendicular to coil plane: $\vec{B}$ is parallel to $\vec{A}$, so $\theta = 0^\circ$. Then $\phi_B = BA\cos 0^\circ = BA$ (maximum flux).
2. (b) Field parallel to coil plane: $\vec{B}$ is perpendicular to $\vec{A}$, so $\theta = 90^\circ$. Then $\phi_B = BA\cos 90^\circ = 0$ (zero flux).

---

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [faraday-law, rate-of-change]
- **Source:** notes

**Front:** A coil of constant area $A$ is in a uniform magnetic field perpendicular to its plane. If the magnetic field decreases at a uniform rate $\frac{dB}{dt} = -k$ (where $k > 0$), derive the magnitude of the induced emf.

**Hint:** Substitute $\phi = BA$ into Faraday's law $E = -\frac{d\phi}{dt}$ and take the derivative with respect to time $t$.

**Solution:**
**Answer:** $|E| = A \left|\frac{dB}{dt}\right| = Ak$.
1. Flux is $\phi(t) = B(t)A$ since area $A$ is constant and $\theta = 0^\circ$.
2. Induced emf is $E = -\frac{d\phi}{dt} = -A \frac{dB}{dt}$.
3. Taking magnitude: $|E| = A \left|\frac{dB}{dt}\right|$.

---

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** [lenzs-law, magnet]
- **Source:** notes
- **Asset:** assets/lenzs-law-magnet-approaching-ring.webp

**Front:** A bar magnet's North pole ($N$) approaches a stationary conducting ring. What is the direction of the induced current in the ring as viewed from the magnet, and why?

**Hint:** The ring opposes the increase in flux by creating its own opposing magnetic field.

**Solution:**
**Answer:** Anticlockwise.
1. The approaching North pole increases leftward magnetic flux through the ring.
2. By Lenz's law, the ring produces a rightward opposing magnetic field.
3. By the right-hand rule, an opposing rightward field is created by an anticlockwise current (acting as a North pole to repel the magnet).

---

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** [lenzs-law, conservation-of-energy]
- **Source:** notes

**Front:** Why does Lenz's law (and the resulting repulsive force on an approaching magnet) directly reflect the principle of conservation of energy?

**Hint:** Think about where thermal energy (heat) in the conducting ring comes from.

**Solution:**
**Answer:** Energy conservation requires that electrical/thermal energy produced in the ring comes from mechanical work done against opposing magnetic forces.
1. If the force were attractive, the magnet would accelerate while generating heat, creating energy from nothing.
2. Repulsion slows the magnet down, converting its kinetic energy into electrical energy and heat.

---

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** [straight-wire, induced-current]
- **Source:** notes
- **Asset:** assets/wire-magnetic-field-rhr.webp

**Front:** A long straight wire carries a constant upward current $i$. A rectangular loop placed to its right moves directly away from the wire. What is the direction of the induced current?

**Hint:** Determine the direction of the wire's magnetic field and whether the flux through the moving loop increases or decreases.

**Solution:**
**Answer:** Clockwise.
1. The wire's magnetic field to its right points into the page ($\otimes$) and weakens with distance.
2. As the loop moves away, inward magnetic flux decreases.
3. By Lenz's law, the loop induces a current to create an inward magnetic field ($\otimes$) to oppose the decrease, which corresponds to a clockwise current.

---

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** [decreasing-field, circuit]
- **Source:** notes

**Front:** A conducting loop of area $2\text{ m}^2$ and resistance $5\ \Omega$ lies perpendicular to an outward magnetic field. If the field decreases at $10\text{ T/s}$, what is the induced current magnitude and direction?

**Hint:** Use Faraday's law for emf, Ohm's law for current, and Lenz's law for direction.

**Solution:**
**Answer:** $4\text{ A}$, anticlockwise.
1. Emf magnitude: $|E| = A\left|\frac{dB}{dt}\right| = 2 \times 10 = 20\text{ V}$.
2. Current: $i = \frac{20}{5} = 4\text{ A}$.
3. Direction: Outward field is decreasing, so induced current produces an outward field (anticlockwise by right-hand rule) to oppose the decrease.

---

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [flux-comparison, electrostatic-magnetic]
- **Source:** notes

**Front:** Compare magnetic flux ($\phi_B$) with electrostatic electric flux ($\phi_E$). What is a key fundamental difference regarding their source field lines?

**Hint:** Think about Gauss's law for magnetism ($\nabla \cdot \vec{B} = 0$) versus Gauss's law for electrostatics.

**Solution:**
**Answer:** Electric field lines begin on positive charges and end on negative charges (open lines), whereas magnetic field lines are always continuous closed loops (no magnetic monopoles).
1. Net magnetic flux through any closed surface is always zero ($\oint \vec{B} \cdot d\vec{A} = 0$).
2. Electric flux through a closed surface equals enclosed charge divided by $\varepsilon_0$.

---

## Card 16

- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [lenzs-law, misconceptions]
- **Source:** notes

**Front:** Clarify the common misconception: Does Lenz's law state that the induced magnetic field opposes the external magnetic field $\vec{B}_{\text{external}}$? Explain.

**Hint:** Test this when the external magnetic field is *decreasing* rather than increasing.

**Solution:**
**Answer:** No, Lenz's law opposes the **change in magnetic flux**, not the external field itself.
1. If flux is increasing, the induced field opposes $\vec{B}_{\text{external}}$.
2. If flux is decreasing, the induced field **supports** $\vec{B}_{\text{external}}$ (points in the same direction) to try to prevent the flux from dropping.

---

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, angle-confusion]
- **Source:** notes

**Front:** **JEE Trap Alert:** A student writes $\phi = BA\cos 30^\circ$ for a coil whose plane makes $30^\circ$ with the magnetic field lines. Why is this incorrect, and what is the correct expression?

**Hint:** Remember what $\theta$ represents in $\phi = BA\cos\theta$.

**Solution:**
**Answer:** Incorrect because $30^\circ$ is the angle with the *plane*, not the normal area vector $\vec{A}$.
1. The angle $\theta$ between $\vec{B}$ and $\vec{A}$ is $\theta = 90^\circ - 30^\circ = 60^\circ$.
2. The correct flux is $\phi = BA\cos 60^\circ = BA\sin 30^\circ$.

---

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, steady-field]
- **Source:** notes

**Front:** **JEE Trap Alert:** A stationary loop is placed in an extremely strong uniform magnetic field of $10\text{ T}$. A student calculates a massive induced emf because $B$ is so large. Why is this reasoning flawed?

**Hint:** What does Faraday's law depend on: the magnitude of $B$ or its rate of change?

**Solution:**
**Answer:** Flawed because induced emf depends on the **rate of change of flux** ($\frac{d\phi}{dt}$), not the magnitude of $B$.
1. Since the field is constant and the loop is stationary, $\frac{d\phi}{dt} = 0$.
2. The induced emf is $0$ regardless of how large $B$ is.

---

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, faraday-experiment]
- **Source:** notes
- **Asset:** assets/faraday-emf-experiment.webp

**Front:** Referring to Faraday's standard electromagnetic induction setup (or flux geometry), what happens to the galvanometer needle when a magnet is held completely stationary inside or near a coil?

**Hint:** Does holding a magnet stationary create any flux change with time?

**Solution:**
**Answer:** The galvanometer shows zero deflection (no induced current).
1. A stationary magnet produces a constant magnetic field.
2. Flux remains constant ($\frac{d\phi}{dt} = 0$), so no emf is induced. Motion is required.

---

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, conceptual]
- **Source:** quiz

**Front:** A circular coil of area $0.4\text{ m}^2$ is in a uniform magnetic field of $5\text{ T}$. The plane of the coil makes $30^\circ$ with the field. If $B$ drops to zero uniformly in $0.1\text{ s}$, what is the magnitude of the induced emf?

**Hint:** Find the initial flux using the angle between $\vec{B}$ and the normal vector, then divide flux change by time interval.

**Solution:**
**Answer:** $10\text{ V}$.
1. Plane angle is $30^\circ$, so normal angle $\theta = 90^\circ - 30^\circ = 60^\circ$.
2. Initial flux $\phi_i = 5 \times 0.4 \times \cos 60^\circ = 1\text{ Wb}$.
3. Final flux $\phi_f = 0$. Emf magnitude $|E| = \frac{|0 - 1|}{0.1} = 10\text{ V}$.
