---
deckId: "jee-physics-magnetic-effects-of-current-crossed-fields-velocity-selector-cyclotron-hall-effect-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-crossed-fields-velocity-selector-cyclotron-hall-effect"
title: "Lorentz Force, Velocity Selector, Cyclotron, and Hall Effect - Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Master foundational principles of Lorentz force, parallel and crossed fields, velocity selectors, cyclotrons, and the Hall effect."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [lorentz-force, electric-field, magnetic-field]
- **Source:** notes-section-lorentz-force

**Front:**
What is the mathematical expression for the total Lorentz force acting on a particle of charge $q$ moving with instantaneous velocity $\vec{v}$ in a region with electric field $\vec{E}$ and magnetic field $\vec{B}$?

**Hint:**
It is the vector sum of the electric force and the magnetic force acting on the charge.

**Solution:**
**Answer:** $\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})$
1. The electric force is $\vec{F}_e = q\vec{E}$.
2. The magnetic force is $\vec{F}_m = q(\vec{v} \times \vec{B})$.
3. Substituting both into the vector sum yields the total Lorentz force.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-force, work, kinetic-energy]
- **Source:** notes-section-lorentz-force

**Front:**
Why does the magnetic component of the Lorentz force perform zero work on a moving charged particle?

**Hint:**
Consider the angle between the magnetic force vector and the particle's instantaneous velocity vector $\vec{v}$.

**Solution:**
**Answer:** The magnetic force is always perpendicular to velocity.
1. The magnetic force is given by $\vec{F}_m = q(\vec{v} \times \vec{B})$, which is strictly orthogonal to $\vec{v}$.
2. Instantaneous power delivered is $P = \vec{F}_m \cdot \vec{v} = 0$.
3. Since work done is the time integral of power, magnetic force does zero work and cannot change kinetic energy or speed.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cyclotron, angular-frequency, time-period]
- **Source:** notes-section-parallel-fields

**Front:**
Write the formula for the cyclotron angular frequency $\omega$ and time period $T$ of a charge $q$ and mass $m$ moving in a uniform perpendicular magnetic field $B$.

**Hint:**
Equate the magnetic force to the centripetal force in uniform circular motion.

**Solution:**
**Answer:** $\omega = \frac{qB}{m}$ and $T = \frac{2\pi m}{qB}$
1. Set $qvB = \frac{mv^2}{r}$ to find radius $r = \frac{mv}{qB}$.
2. Angular frequency $\omega = \frac{v}{r} = \frac{qB}{m}$.
3. Time period $T = \frac{2\pi}{\omega} = \frac{2\pi m}{qB}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cyclotron, frequency, resonance]
- **Source:** notes-section-cyclotron

**Front:**
What is the formula for the cyclotron operating frequency $\nu$ (oscillator frequency), and does it depend on the particle's speed or orbit radius?

**Hint:**
Use the time period formula $T = \frac{2\pi m}{qB}$ and take its reciprocal.

**Solution:**
**Answer:** $\nu = \frac{Bq}{2\pi m}$; it is completely independent of speed and radius.
1. Cyclotron frequency is the reciprocal of the time period: $\nu = \frac{1}{T}$.
2. Substituting $T$: $\nu = \frac{Bq}{2\pi m}$.
3. Because $v$ and $r$ cancel out in the period derivation, frequency remains constant as the particle spirals outward.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cyclotron, kinetic-energy, max-energy]
- **Source:** notes-section-cyclotron

**Front:**
Derive the expression for the maximum kinetic energy $E_{\max}$ of an ion of charge $q$ and mass $m$ accelerated in a cyclotron with maximum dee radius $r_0$ and magnetic field $B$.

**Hint:**
Use the maximum speed $v_{\max} = \frac{qBr_0}{m}$ at the outer rim.

**Solution:**
**Answer:** $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$
1. Maximum speed at outer radius $r_0$ is $v_{\max} = \frac{qBr_0}{m}$.
2. Kinetic energy $E_{\max} = \frac{1}{2}mv_{\max}^2$.
3. Substitute $v_{\max}$ to get $E_{\max} = \frac{1}{2}m\left(\frac{qBr_0}{m}\right)^2 = \frac{q^2 B^2}{2m}r_0^2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallel-fields, helix, acceleration]
- **Source:** notes-section-parallel-fields

**Front:**
Describe the qualitative trajectory of a charged particle entering at an angle $\theta$ ($0^\circ < \theta < 180^\circ$) into uniform parallel electric and magnetic fields.

**Hint:**
Split the motion into components parallel and perpendicular to the common field axis.

**Solution:**
**Answer:** A helix with an increasing pitch along the field axis.
1. Parallel component: constant acceleration along the field due to $\vec{E}$, increasing speed $v_x(t)$.
2. Perpendicular component: uniform circular motion in the plane perpendicular to $\vec{B}$ due to magnetic force.
3. Combining constant radius circular motion with accelerated linear motion produces a stretching helix.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [crossed-fields, cycloid, differential-equations]
- **Source:** notes-section-crossed-fields

**Front:**
For an electron (charge $-e$, mass $m$) released from rest at the origin in crossed fields $\vec{E} = -E\hat{j}$ and $\vec{B} = -B\hat{k}$, what differential equation governs its vertical velocity component $u_y(t)$?

**Hint:**
Write out $a_x$ and $a_y$ from the Lorentz force, then differentiate $a_y$ with respect to time $t$.

**Solution:**
**Answer:** $\frac{d^2 u_y}{dt^2} = -\omega^2 u_y$ where $\omega = \frac{eB}{m}$
1. Equations of motion: $\frac{du_x}{dt} = \frac{eB}{m}u_y$ and $\frac{du_y}{dt} = \frac{e}{m}(E - u_x B)$.
2. Differentiate $u_y$ equation with respect to $t$: $\frac{d^2 u_y}{dt^2} = -\frac{eB}{m}\frac{du_x}{dt}$.
3. Substitute $\frac{du_x}{dt}$ to yield $\frac{d^2 u_y}{dt^2} = -\left(\frac{eB}{m}\right)^2 u_y$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [velocity-selector, wien-filter, crossed-fields]
- **Source:** notes-section-velocity-selector

**Front:**
State the operating condition (velocity $v$) for a velocity selector (Wien filter) using perpendicular electric field $E$ and magnetic field $B$. Does this condition depend on the particle's mass or charge?

**Hint:**
Equate the magnitude of the electric force to the magnetic force.

**Solution:**
**Answer:** $v = \frac{E}{B}$; it is independent of both mass and charge.
1. Set electric force equal to magnetic force: $qE = qvB$.
2. Charge $q$ cancels out, yielding $v = \frac{E}{B}$.
3. Only particles with this exact speed pass undeflected.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [thomson-experiment, em-ratio, accelerating-potential]
- **Source:** notes-section-velocity-selector

**Front:**
Write down J.J. Thomson's formula for the specific charge $\frac{e}{m}$ of an electron in terms of velocity selector electric field $E$, magnetic field $B$, and accelerating potential difference $\Delta V$.

**Hint:**
Combine velocity selector condition $v = \frac{E}{B}$ with energy conservation $v = \sqrt{\frac{2e\Delta V}{m}}$.

**Solution:**
**Answer:** $\frac{e}{m} = \frac{E^2}{2(\Delta V)B^2}$
1. From velocity selector: $v^2 = \frac{E^2}{B^2}$.
2. From acceleration: $v^2 = \frac{2e\Delta V}{m}$.
3. Equate both expressions for $v^2$ and rearrange for $\frac{e}{m}$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [hall-effect, hall-voltage, charge-carriers]
- **Source:** notes-section-hall-effect

**Front:**
What two primary properties of charge carriers inside a conductor or semiconductor can be determined by measuring the Hall effect?

**Hint:**
Think about the sign of the transverse voltage polarity and the magnitude formula containing number density $n$.

**Solution:**
**Answer:** The sign (nature) of charge carriers and their number density $n$.
1. Polarity of Hall voltage $V_H$ reveals whether carriers are positive (holes) or negative (electrons).
2. Magnitude $V_H = \frac{iBd}{neA}$ allows calculating the carrier number density $n$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electric-field, magnetic-field, work-energy]
- **Source:** notes-section-lorentz-force

**Front:**
Compare the work done on a moving charged particle by a uniform electric field versus a uniform magnetic field.

**Hint:**
Consider how each field's force vector relates to the particle's velocity vector $\vec{v}$.

**Solution:**
**Answer:** Electric field does non-zero work and changes speed; magnetic field does zero work and changes only direction.
1. $\vec{F}_e = q\vec{E}$ has a component along $\vec{v}$, changing kinetic energy.
2. $\vec{F}_m = q(\vec{v} \times \vec{B})$ is always orthogonal to $\vec{v}$, doing zero work ($P = 0$).
3. Magnetic field bends trajectories without altering particle speed.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cyclotron, proton, deuteron, mass]
- **Source:** notes-section-cyclotron

**Front:**
If a proton and a deuteron (mass twice that of a proton) are accelerated in the same cyclotron under the same magnetic field $B$ and maximum radius $r_0$, how do their maximum kinetic energies compare?

**Hint:**
Use $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$ and note their charges are equal ($q = e$).

**Solution:**
**Answer:** The proton's maximum kinetic energy is twice that of the deuteron ($2:1$).
1. Since $E_{\max} \propto \frac{1}{m}$ for equal $q$, $B$, and $r_0$:
2. $\frac{E_{\text{proton}}}{E_{\text{deuteron}}} = \frac{m_{\text{deuteron}}}{m_{\text{proton}}} = \frac{2m_p}{m_p} = 2$.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [cyclotron, resonance, frequency]
- **Source:** notes-section-common-mistakes

**Front:**
**Trap:** A student claims that as a proton spirals outward in a cyclotron and its speed increases, the oscillator frequency must be continuously increased to maintain resonance. Is this correct?

**Hint:**
Check whether the cyclotron frequency formula $\nu = \frac{Bq}{2\pi m}$ depends on particle speed.

**Solution:**
**Answer:** Incorrect. Cyclotron frequency is independent of speed.
1. The time period $T = \frac{2\pi m}{qB}$ and frequency $\nu = \frac{Bq}{2\pi m}$ contain no velocity term.
2. Faster particles travel larger circular arcs, keeping transit time per semi-circle constant (non-relativistically).
3. A fixed-frequency oscillator remains in resonance throughout acceleration.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [velocity-selector, mass, charge]
- **Source:** notes-section-common-mistakes

**Front:**
**Trap:** A student asserts that heavy ions require a higher electric-to-magnetic field ratio ($E/B$) to pass undeflected through a velocity selector compared to light ions. Is this correct?

**Hint:**
Write down the force balance equation $qE = qvB$ and solve for $v$.

**Solution:**
**Answer:** Incorrect. Mass and charge do not appear in the velocity selector condition.
1. Force balance: $qE = qvB$.
2. Charge $q$ cancels out, and mass $m$ never enters the equation.
3. The required speed is strictly $v = \frac{E}{B}$ for all particles regardless of mass or charge.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [velocity-selector, asset, crossed-fields]
- **Source:** notes-section-velocity-selector
- **Asset:** assets/velocity-selector.webp

**Front:**
Describe the setup and visual operation of a velocity selector as illustrated in the lesson diagram.

**Hint:**
Refer to the perpendicular arrangement of electric and magnetic fields through which a charged particle beam passes.

**Solution:**
**Answer:** Perpendicular $E$ and $B$ fields balance forces for a specific speed $v = E/B$.
1. Electric field pushes charges in one transverse direction while magnetic field pushes them in the opposite transverse direction.
2. Particles with $v = E/B$ experience zero net transverse deflection and pass straight through the collimating slit.
3. All other speeds are deflected into the aperture walls.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [cyclotron, frequency, transit-time]
- **Source:** notes-section-quick-check

**Front:**
In a cyclotron, if the magnetic field $B$ is doubled while keeping the maximum dee radius $r_0$ constant, by what factor does the maximum kinetic energy $E_{\max}$ increase?

**Hint:**
Examine the dependence of $E_{\max}$ on $B$ in the formula $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$.

**Solution:**
**Answer:** $E_{\max}$ increases by a factor of 4.
1. Formula: $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$.
2. Since $E_{\max} \propto B^2$, doubling $B$ multiplies energy by $2^2 = 4$.
3. The maximum energy quadruples.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hall-effect, hall-voltage, transverse-field]
- **Source:** notes-section-hall-effect

**Front:**
What is the Hall voltage ($V_H$), and across which dimensions of a current-carrying conductor does it develop?

**Hint:**
Think of a flat strip carrying current in a magnetic field perpendicular to its faces.

**Solution:**
**Answer:** A transverse potential difference developed across the width (sides) of a conductor.
1. When current flows through a conductor in a transverse magnetic field, charge carriers are pushed sideways.
2. This transverse accumulation creates an electric field $E_H$.
3. The potential difference across the transverse width $d$ is the Hall voltage $V_H = E_H d$.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hall-effect, carrier-density, formula]
- **Source:** notes-section-hall-effect

**Front:**
Write the formula relating the Hall voltage $V_H$ to current $i$, magnetic field $B$, strip width $d$, elementary charge $e$, cross-sectional area $A$, and carrier number density $n$.

**Hint:**
Substitute drift velocity $v = \frac{i}{neA}$ into the relation $V_H = vBd$.

**Solution:**
**Answer:** $V_H = \frac{iBd}{neA}$ (or $n = \frac{iBd}{eAV_H}$)
1. Transverse balance gives $V_H = vBd$.
2. Current density relation gives drift speed $v = \frac{i}{neA}$.
3. Substituting $v$ into $V_H$ yields $V_H = \frac{iBd}{neA}$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [crossed-fields, cycloid, max-height]
- **Source:** notes-section-crossed-fields

**Front:**
For an electron of mass $m$ and charge $-e$ released from rest in crossed fields $\vec{E} = -E\hat{j}$ and $\vec{B} = -B\hat{k}$, what is the formula for its maximum vertical displacement $y_{\max}$ during its cycloid trajectory?

**Hint:**
Use $y(t) = \frac{E}{B\omega}(1 - \cos\omega t)$ evaluated at the first point where vertical velocity $u_y = 0$.

**Solution:**
**Answer:** $y_{\max} = \frac{2Em}{eB^2}$
1. Peak height occurs at $\omega t = \pi$, where $\cos\pi = -1$.
2. Substituting into $y(t)$ gives $y_{\max} = \frac{E}{B\omega}(1 - (-1)) = \frac{2E}{B\omega}$.
3. Replacing $\omega = \frac{eB}{m}$ yields $y_{\max} = \frac{2Em}{eB^2}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [velocity-selector, protons, alpha-particles]
- **Source:** notes-section-quick-check

**Front:**
In a velocity selector with $E = 3.0 \times 10^4\text{ V/m}$ and $B = 0.05\text{ T}$, both protons and $\alpha$-particles are injected at speed $v = 6.0 \times 10^5\text{ m/s}$. Which particles pass through undeflected?

**Hint:**
Check the selector speed $v = \frac{E}{B}$ and recall whether mass or charge affects the selection condition.

**Solution:**
**Answer:** Both protons and $\alpha$-particles pass through undeflected.
1. Selector required speed is $v = \frac{3.0 \times 10^4}{0.05} = 6.0 \times 10^5\text{ m/s}$.
2. The injected particles have this exact speed.
3. Since the velocity selector condition is independent of mass and charge, both pass straight through.
