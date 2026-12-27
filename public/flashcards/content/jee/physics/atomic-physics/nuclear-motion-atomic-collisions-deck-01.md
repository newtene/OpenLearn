---
deckId: "jee-physics-atomic-physics-nuclear-motion-atomic-collisions-deck-01"
lessonId: "jee-physics-atomic-physics-nuclear-motion-atomic-collisions"
title: "Nuclear Motion, Reduced Mass, and Atomic Collisions"
subject: "Physics"
chapter: "Atomic Physics"
description: "Master reduced mass effects in Bohr model, center of mass orbital motion, atomic collisions with kinetic energy limits, and photon recoil."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reduced-mass, center-of-mass, bohr-model]
- **Source:** nuclear-motion-atomic-collisions.md
- **Asset:** assets/two-body-center-of-mass.webp

**Front:** In the rigorous two-body treatment of a hydrogen-like atom with a finite nuclear mass $M$ and electron mass $m$, what physical point remains stationary (or moves with constant velocity) while both particles revolve in circular orbits?

**Hint:** Think about the balance point of internal forces between two orbiting bodies.

**Solution:**
**Answer:** The **centre of mass (CM)** of the system.
1. Because electrostatic attraction is an internal force, the centre of mass of the nucleus-electron system remains stationary or moves at uniform velocity.
2. Both particles revolve in circular orbits around this centre of mass in opposite directions, maintaining a constant separation $r = r_1 + r_2$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [reduced-mass, formula, definitions]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** What is the mathematical expression for the reduced mass $\mu$ of a system consisting of a nucleus of mass $M$ and an electron of mass $m$?

**Hint:** It is a standard combination of two masses in denominator sum over numerator product.

**Solution:**
**Answer:** $\mu = \frac{Mm}{M + m}$
1. The reduced mass $\mu$ simplifies two-body relative motion into an equivalent single-particle problem.
2. When the nucleus is infinitely heavy ($M \to \infty$), $\mu \approx m$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [angular-velocity, orbital-motion, kinematics]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** In a revolving two-body atomic system, do the nucleus and the electron rotate with the same linear speed, the same orbital radius, or the same angular velocity?

**Hint:** Consider how they must stay on opposite sides of the centre of mass at all times.

**Solution:**
**Answer:** The **same angular velocity $\omega$**.
1. For the separation $r = r_1 + r_2$ between the nucleus and electron to remain constant, both particles must complete one full revolution in the exact same time period $T$.
2. Hence, they share identical angular velocity $\omega$, while their linear speeds ($v_1 = r_1\omega$ and $v_2 = r_2\omega$) and radii differ.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, centre-of-mass, orbital-radii]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** Given that the distance between nucleus ($M$) and electron ($m$) is $r$, and their distances from the centre of mass are $r_1$ and $r_2$ respectively, derive the expression for the electron's orbital radius $r_2$.

**Hint:** Use the definition of the centre of mass ($Mr_1 = mr_2$) combined with $r_1 + r_2 = r$.

**Solution:**
**Answer:** $r_2 = \frac{Mr}{M + m}$
1. By CM definition, $Mr_1 = mr_2 \implies r_1 = \frac{m}{M}r_2$.
2. Substitute into $r_1 + r_2 = r$: $\frac{m}{M}r_2 + r_2 = r \implies r_2\left(\frac{M+m}{M}\right) = r$.
3. Solving yields $r_2 = \frac{Mr}{M+m}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [energy-levels, reduced-mass, bohr-model]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** How is the modified total energy level $E_n$ of a hydrogen-like atom with finite nuclear mass related to the fixed-nucleus energy level $-(13.6\text{ eV})\frac{Z^2}{n^2}$?

**Hint:** Replace the electron mass $m$ with the reduced mass $\mu$.

**Solution:**
**Answer:** $E_n = -(13.6\text{ eV})\left(\frac{Z^2}{n^2}\right)\left(\frac{\mu}{m}\right)$
1. In all Bohr formulas, finite nuclear motion is accounted for by replacing the electron mass $m$ with the reduced mass $\mu$.
2. Since $\mu < m$, the energy levels are slightly less negative (closer to zero) than in the fixed-nucleus model.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [orbital-radius, reduced-mass, bohr-radius]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** State the modified expression for the orbital radius $r_n$ of a hydrogen-like atom taking nuclear motion into account, in terms of the standard Bohr radius $a_0 = 0.529\text{ \AA}$.

**Hint:** Radius is inversely proportional to mass; note how the $\mu/m$ ratio appears inverted.

**Solution:**
**Answer:** $r_n = (0.529\text{ \AA})\left(\frac{n^2}{Z}\right)\left(\frac{m}{\mu}\right)$
1. Because $r \propto \frac{1}{\mu}$, replacing $m$ with $\mu$ introduces the inverse ratio $\frac{m}{\mu}$.
2. Since $\frac{m}{\mu} > 1$, the finite-mass orbit is slightly larger than the fixed-nucleus Bohr orbit.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [positronium, reduced-mass, hydrogen-comparison]
- **Source:** nuclear-motion-atomic-collisions.md
- **Asset:** assets/positronium-orbit.webp

**Front:** What is the reduced mass $\mu$ and the energy level scaling factor $\frac{E'_n}{E_n}$ for a positronium atom (consisting of an electron and a positron, each of mass $m$)?

**Hint:** Compute $\mu = \frac{m \cdot m}{m + m}$.

**Solution:**
**Answer:** $\mu = \frac{m}{2}$ and $\frac{E'_n}{E_n} = \frac{1}{2}$
1. The reduced mass is $\mu = \frac{m \cdot m}{m + m} = \frac{m}{2}$.
2. Since energy levels scale directly with reduced mass ($E_n \propto \mu$), positronium energy levels are exactly half of ordinary hydrogen energy levels ($E'_n = \frac{1}{2}E_n$).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [positronium, spectral-wavelength, energy-levels]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** How do the spectral emission wavelengths $\lambda'_n$ of positronium compare to the corresponding wavelengths $\lambda_n$ of ordinary hydrogen?

**Hint:** Wavelength is inversely proportional to transition energy $\Delta E$.

**Solution:**
**Answer:** $\lambda'_n = 2\lambda_n$ (wavelengths are doubled).
1. The transition energy is halved in positronium ($\Delta E' = \frac{1}{2}\Delta E$).
2. Since $\lambda = \frac{hc}{\Delta E}$, halving the energy difference doubles the emitted wavelength.

---

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [collisions, momentum-conservation, kinetic-energy]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** Why can a moving neutron with $11\text{ eV}$ of kinetic energy *not* excite a stationary hydrogen atom from $n=1$ to $n=2$ (which requires $10.2\text{ eV}$), even though $11\text{ eV} > 10.2\text{ eV}$?

**Hint:** Consider linear momentum conservation when the target atom is free to move.

**Solution:**
**Answer:** Classical mechanics limits the maximum energy loss in a head-on collision of equal masses to $\Delta E_{\max} = \frac{K}{2}$.
1. For $K = 11\text{ eV}$, the maximum possible energy loss is $\frac{11}{2} = 5.5\text{ eV}$.
2. Because $5.5\text{ eV} < 10.2\text{ eV}$, momentum conservation prevents the conversion of $10.2\text{ eV}$ into internal excitation.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [collisions, max-energy-loss, equal-masses]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** For a head-on elastic/inelastic collision between a projectile of mass $m$ and a stationary target of equal mass $m$ with initial kinetic energy $K$, what is the maximum possible kinetic energy loss $\Delta E_{\max}$ (occurring in a perfectly inelastic collision where they stick together)?

**Hint:** Apply momentum conservation $mv_0 = 2mv_f$ to find final kinetic energy $K_f$.

**Solution:**
**Answer:** $\Delta E_{\max} = \frac{K}{2}$
1. Final velocity after sticking together: $v_f = \frac{v_0}{2}$.
2. Final kinetic energy: $K_f = \frac{1}{2}(2m)\left(\frac{v_0}{2}\right)^2 = \frac{K}{2}$.
3. Energy loss $\Delta E_{\max} = K - \frac{K}{2} = \frac{K}{2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [collisions, threshold-energy, excitation]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** What is the minimum kinetic energy $K$ required for a neutron colliding head-on with a stationary hydrogen atom in its ground state to excite the hydrogen atom to the $n=2$ state ($10.2\text{ eV}$ transition)?

**Hint:** Set $\Delta E_{\max} \ge 10.2\text{ eV}$ using the equal-mass collision formula.

**Solution:**
**Answer:** $K \ge 20.4\text{ eV}$
1. For equal masses, maximum energy loss is $\Delta E_{\max} = \frac{K}{2}$.
2. For excitation to $n=2$, we require $\frac{K}{2} \ge 10.2\text{ eV}$.
3. Solving gives $K \ge 20.4\text{ eV}$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [photon-recoil, momentum-conservation, energy-conservation]
- **Source:** nuclear-motion-atomic-collisions.md
- **Asset:** assets/bohr-photon-emission.webp

**Front:** Derive the recoil speed $v$ of a free hydrogen atom of mass $m$ when it drops from an excited state and emits a photon of transition energy $\Delta E$, neglecting the atom's recoil kinetic energy $\frac{1}{2}mv^2$.

**Hint:** Use momentum conservation $mv = \frac{h}{\lambda'}$ combined with photon energy $\frac{hc}{\lambda'} \approx \Delta E$.

**Solution:**
**Answer:** $v = \frac{\Delta E}{mc}$
1. Momentum conservation: $mv = \frac{h}{\lambda'}$.
2. Energy conservation (neglecting atomic $\frac{1}{2}mv^2$): $\frac{hc}{\lambda'} \approx \Delta E \implies \frac{h}{\lambda'} \approx \frac{\Delta E}{c}$.
3. Substituting gives $mv = \frac{\Delta E}{c} \implies v = \frac{\Delta E}{mc}$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, centre-of-mass, two-body-motion]
- **Source:** nuclear-motion-atomic-collisions.md
- **Asset:** assets/two-body-center-of-mass.webp

**Front:** Referring to the two-body center-of-mass diagram, what do position vectors $r_1$ and $r_2$ represent, and how does the relation $Mr_1 = mr_2$ arise?

**Hint:** $r_1$ is the nucleus distance from CM, $r_2$ is the electron distance from CM.

**Solution:**
**Answer:** $r_1$ and $r_2$ are the distances of nucleus $M$ and electron $m$ from their common centre of mass.
1. The centre of mass is defined by placing the origin at the CM, so the weighted sum of position vectors is zero: $Mr_1 - mr_2 = 0$.
2. This yields the balance relation $Mr_1 = mr_2$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, reduced-mass, hydrogen-spectrum]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** If the finite mass of the nucleus is included in the Bohr theory of hydrogen, how does the calculated Rydberg constant $R_{\infty}$ change to the actual Rydberg constant $R_H$ for hydrogen?

**Hint:** Substitute $m$ with $\mu$ in the constant expression $R = \frac{m e^4}{8\varepsilon_0^2 h^3 c}$.

**Solution:**
**Answer:** $R_H = R_{\infty}\left(\frac{\mu}{m}\right)$
1. The Rydberg constant is directly proportional to the orbiting mass.
2. Replacing $m$ with the reduced mass $\mu = \frac{Mm}{M+m}$ scales the infinite-mass Rydberg constant $R_{\infty}$ by the factor $\frac{\mu}{m}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, atomic-collisions, center-of-mass-frame]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** Two identical hydrogen atoms, both initially in the ground state, collide head-on with equal and opposite velocities in the lab frame. What fraction of their total kinetic energy $2K$ is available for internal excitation in the center-of-mass frame?

**Hint:** In the CM frame, what is the total kinetic energy available at closest approach?

**Solution:**
**Answer:** **100%** (all of the kinetic energy in the CM frame can be converted to excitation).
1. In the lab frame, momentum conservation limits energy loss to $K/2$.
2. In the center-of-mass frame, the total kinetic energy available for inelastic collision is $K_{\text{total}} = 2 \times \left(\frac{1}{2}m\left(\frac{v_0}{2}\right)^2 \times 2\right)$ or simply the kinetic energy in relative motion, allowing up to all kinetic energy to convert if speeds permit.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [atomic-collisions, elastic-inelastic, definitions]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** What distinguishes a purely elastic atomic collision from an inelastic atomic collision in terms of mechanical energy and quantum state changes?

**Hint:** Look at whether internal energy levels change.

**Solution:**
**Answer:**
1. **Elastic Collision:** Total kinetic energy is conserved; the atom remains in its ground state ($\Delta E = 0$).
2. **Inelastic Collision:** Part of the kinetic energy is converted into internal excitation or ionization energy ($\Delta E > 0$), jumping the atom to a higher quantum state.

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [heavy-ion-collisions, unequal-masses, energy-loss]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** A projectile of mass $m$ with initial kinetic energy $K$ makes a perfectly inelastic head-on collision with a stationary target of mass $M$. What is the maximum fraction of kinetic energy $\frac{\Delta E_{\max}}{K}$ available for excitation?

**Hint:** Use momentum conservation $mv_0 = (m+M)v_f$ to find final kinetic energy $K_f = \frac{m}{m+M}K$.

**Solution:**
**Answer:** $\frac{\Delta E_{\max}}{K} = \frac{M}{m + M}$
1. Final velocity: $v_f = \frac{m}{m+M}v_0$.
2. Final kinetic energy: $K_f = \frac{1}{2}(m+M)v_f^2 = \frac{m}{m+M}K$.
3. Max energy loss: $\Delta E_{\max} = K - K_f = \left(1 - \frac{m}{m+M}\right)K = \frac{M}{m+M}K$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [he-plus-ion, collisions, threshold-energy]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** Using the unequal-mass maximum energy loss formula $\Delta E_{\max} = \frac{M}{m+M}K$, what minimum kinetic energy $K$ does a neutron (mass $m$) need to excite a stationary $\text{He}^+$ ion (mass $4m$) from its ground state to its first excited state ($40.8\text{ eV}$)?

**Hint:** Set $\Delta E_{\max} = \frac{4m}{m+4m}K = \frac{4}{5}K \ge 40.8\text{ eV}$.

**Solution:**
**Answer:** $K \ge 51.0\text{ eV}$
1. $\Delta E_{\max} = \frac{4}{5}K$.
2. Equating to excitation threshold: $\frac{4}{5}K = 40.8\text{ eV}$.
3. Solving gives $K = \frac{5 \times 40.8}{4} = 51.0\text{ eV}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, energy-levels, hydrogen-atom]
- **Source:** nuclear-motion-atomic-collisions.md
- **Asset:** content/jee/chemistry/structure-of-atom/assets/hydrogen-energy-levels.webp

**Front:** According to the hydrogen energy level diagram, what is the exact energy difference $\Delta E$ between the ground state ($n=1$) and the first excited state ($n=2$) that atomic collision projectiles must supply?

**Hint:** Use $E_n = -\frac{13.6}{n^2}\text{ eV}$ for $n=1$ and $n=2$.

**Solution:**
**Answer:** $\Delta E = 10.2\text{ eV}$
1. Ground state energy $E_1 = -13.6\text{ eV}$.
2. First excited state energy $E_2 = -\frac{13.6}{2^2} = -3.4\text{ eV}$.
3. $\Delta E = E_2 - E_1 = -3.4 - (-13.6) = 10.2\text{ eV}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, recoil, momentum]
- **Source:** nuclear-motion-atomic-collisions.md

**Front:** When a hydrogen atom emits a photon of frequency $\nu$, why is the actual frequency (or wavelength $\lambda'$) slightly shifted compared to the fixed-nucleus transition value?

**Hint:** Energy conservation must include the recoil kinetic energy of the atom.

**Solution:**
**Answer:** Because a fraction of the transition energy is carried away as recoil kinetic energy of the emitting atom.
1. Total transition energy is shared between the photon and the recoiling atom: $\Delta E = \frac{hc}{\lambda'} + \frac{1}{2}mv^2$.
2. Consequently, the photon receives slightly less than the full transition energy $\Delta E$, resulting in a slightly longer wavelength $\lambda' > \lambda$.
