---
deckId: "jee-physics-electromagnetic-induction-mutual-inductance-and-coupled-coils-deck-01"
lessonId: "jee-physics-electromagnetic-induction-mutual-inductance-and-coupled-coils"
title: "Mutual Inductance and Coupled Coils: Fundamentals and Calculations"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Core definitions, formulas, calculations for coaxial solenoids, concentric coils, and reciprocity theorem."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** mutual-inductance, basic-concepts, definitions
- **Source:** lesson-intro

**Front:** What is mutual inductance between two nearby circuits, and what physical role does the magnetic field play?

**Hint:** Think about how energy or disturbance is transferred from a vibrating tuning fork to a nearby stationary one without physical contact.

**Solution:**
**Answer:** Mutual inductance is the phenomenon where a changing current in one circuit induces an electromotive force (EMF) in a nearby, physically disconnected circuit. The magnetic field acts as the invisible bridge connecting them, carrying magnetic flux from the primary to the secondary circuit.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** mutual-inductance, flux-linkage, proportionality
- **Source:** lesson-definitions

**Front:** Write the defining equation relating the magnetic flux $\phi_2$ linking circuit 2 to the current $I_1$ in circuit 1, and define the proportionality constant.

**Hint:** The flux is directly proportional to the current producing it.

**Solution:**
**Answer:** The defining equation is $\phi_2 = M_{21} I_1$, where $M_{21}$ is the mutual inductance of circuit 2 with respect to circuit 1. Similarly, $\phi_1 = M_{12} I_2$ relates the flux in circuit 1 to the current in circuit 2.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** si-units, henry, dimensions
- **Source:** lesson-definitions

**Front:** What is the SI unit of mutual inductance, and what is its equivalence in volt-seconds per ampere or webers per ampere?

**Hint:** It is the exact same unit used for self-inductance $L$.

**Solution:**
**Answer:** The SI unit of mutual inductance is the henry ($\text{H}$). One henry is equivalent to one volt-second per ampere ($\text{V s A}^{-1}$) or one weber per ampere ($\text{Wb A}^{-1}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** reciprocity-theorem, symmetry, mutual-inductance
- **Source:** lesson-reciprocity

**Front:** State the Reciprocity Theorem for two coupled circuits in terms of $M_{12}$ and $M_{21}$, and explain what physical property $M$ depends on.

**Hint:** Consider whether changing the roles of primary and secondary affects the coupling constant.

**Solution:**
**Answer:** The Reciprocity Theorem states that $M_{12} = M_{21} = M$, meaning there is a single mutual inductance $M$ between any two circuits. $M$ is a purely geometric quantity depending only on the size, shape, number of turns, relative position, and orientation of the circuits, independent of currents.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** faradays-law, lenzs-law, induced-emf
- **Source:** lesson-induced-emf

**Front:** Write the formula for the EMF $\varepsilon_2$ induced in circuit 2 when the current $I_1$ in circuit 1 changes with time, and explain the negative sign.

**Hint:** Combine Faraday's law $\varepsilon = -d\phi/dt$ with $\phi_2 = M I_1$.

**Solution:**
**Answer:** The induced EMF is $\varepsilon_2 = -M \frac{dI_1}{dt}$. The negative sign represents Lenz's law, indicating that the induced EMF opposes the rate of change of current (and thus the change in magnetic flux) that produces it.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** solenoids, derivation, geometry
- **Source:** worked-example-1

**Front:** Derive the formula for the mutual inductance $M$ of two coaxial solenoids of length $\ell$ and cross-sectional area $A$ sharing a common core, with winding turns $N_1$ and $N_2$.

**Hint:** Assume current $I_1$ in solenoid 1, find the core field $B_1$, compute total flux $\phi_2$ through solenoid 2, and use $\phi_2 = M I_1$.

**Solution:**
**Answer:** 
1. The axial magnetic field inside solenoid 1 is $B_1 = \frac{\mu_0 N_1 I_1}{\ell}$.
2. The total flux linking all $N_2$ turns of solenoid 2 is $\phi_2 = N_2 B_1 A = \frac{\mu_0 N_1 N_2 A}{\ell} I_1$.
3. Comparing with $\phi_2 = M I_1$ yields $M = \frac{\mu_0 N_1 N_2 A}{\ell}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** solenoids, upper-bound, coupling
- **Source:** lesson-upper-bound

**Front:** State the strict mathematical upper bound on the mutual inductance $M$ between two coils with self-inductances $L_1$ and $L_2$, and explain when equality holds.

**Hint:** You cannot link more magnetic flux than a coil actually produces.

**Solution:**
**Answer:** The upper bound is $M \le \sqrt{L_1 L_2}$. Equality ($M = \sqrt{L_1 L_2}$) holds only in the ideal case of 100% magnetic coupling with zero flux leakage (e.g., tightly wound coils sharing a common core).

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** solenoids, calculation, numbers
- **Source:** worked-example-1-eval

**Front:** Calculate the mutual inductance of two coaxial solenoids each of length $0.5\text{ m}$ and cross-sectional area $10^{-3}\text{ m}^2$, where $N_1 = 500$ turns and $N_2 = 1000$ turns ($\mu_0 = 4\pi \times 10^{-7}\text{ T m A}^{-1}$).

**Hint:** Substitute values directly into $M = \frac{\mu_0 N_1 N_2 A}{\ell}$.

**Solution:**
**Answer:** 
1. Substitute $N_1 = 500$, $N_2 = 1000$, $A = 10^{-3}$, $\ell = 0.5$, and $\mu_0 = 4\pi \times 10^{-7}$.
2. $M = \frac{(4\pi \times 10^{-7})(500)(1000)(10^{-3})}{0.5} = \frac{2\pi \times 10^{-4}}{0.5} = 4\pi \times 10^{-4}\text{ H}$ (approx. $1.26\text{ mH}$).

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** concentric-coils, derivation, small-loop
- **Source:** worked-example-2

**Front:** Derive the mutual inductance between two concentric coplanar circular coils of radii $a_1$ and $a_2$ with $a_1 \ll a_2$.

**Hint:** Pass current $i$ through the larger coil ($a_2$), assume its field at the center is uniform over the area of the smaller coil ($a_1$), and apply reciprocity.

**Solution:**
**Answer:** 
1. Magnetic field at the center of larger coil: $B = \frac{\mu_0 i}{2 a_2}$.
2. Flux linkage in smaller coil of area $\pi a_1^2$: $\phi_1 = B (\pi a_1^2) = \frac{\mu_0 \pi a_1^2}{2 a_2} i$.
3. By reciprocity, $M = \frac{\mu_0 \pi a_1^2}{2 a_2}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** orientation, concentric-coils, perpendicular-planes
- **Source:** worked-example-3a

**Front:** What is the mutual inductance between two concentric circular coils of radii $a_1$ and $a_2$ ($a_1 \ll a_2$) when their planes are perpendicular to each other?

**Hint:** Draw the magnetic field vector of the outer coil and compare it with the area vector of the inner coil.

**Solution:**
**Answer:** $M = 0$. When current flows in the outer coil, its magnetic field at the center is perpendicular to its own plane, which means it lies entirely *in* the plane of the inner coil. Thus, no magnetic field lines pierce the inner coil ($\cos 90^\circ = 0$).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** orientation, tilted-coils, angle-theta
- **Source:** worked-example-3b

**Front:** Give the formula for the mutual inductance of two concentric circular coils ($a_1 \ll a_2$) when their planes make an arbitrary angle $\theta$ with each other.

**Hint:** Multiply the perpendicular-plane formula by $\cos\theta$.

**Solution:**
**Answer:** The mutual inductance is $M = \frac{\mu_0 \pi a_1^2 \cos\theta}{2 a_2}$. The $\cos\theta$ factor accounts for the component of the magnetic field perpendicular to the tilted plane of the smaller coil.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** concentric-coils, calculation, induced-emf
- **Source:** worked-example-5

**Front:** Two concentric coplanar coils have radii $a = 0.1\text{ m}$ and $b = 0.5\text{ m}$ ($a \ll b$). If a current $i = 3t^2$ flows in the inner coil, find the magnitude of the EMF induced in the outer coil.

**Hint:** First find $M = \frac{\mu_0 \pi a^2}{2b}$, then compute $\varepsilon = M \frac{di}{dt}$.

**Solution:**
**Answer:** 
1. $M = \frac{\mu_0 \pi a^2}{2b} = \frac{(4\pi \times 10^{-7})\pi (0.1)^2}{2(0.5)} = 2\pi^2 \times 10^{-8}\text{ H}$.
2. Rate of change of current: $\frac{di}{dt} = \frac{d}{dt}(3t^2) = 6t$.
3. Induced EMF: $\varepsilon = M \frac{di}{dt} = 1.2\pi^2 \times 10^{-7} t\text{ V}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** self-inductance, mutual-inductance, comparison
- **Source:** lesson-comparison

**Front:** Compare self-inductance ($L$) and mutual inductance ($M$) in terms of circuit count, flux linkage origin, and energy storage role.

**Hint:** One involves a single circuit reacting to its own current; the other involves two circuits interacting.

**Solution:**
**Answer:** 
1. **Circuits:** Self-inductance involves a single circuit ($\phi = LI$); mutual inductance involves two separate circuits ($\phi_2 = MI_1$).
2. **Origin:** Self-flux is produced by a circuit's own current; mutual flux is produced by the current in a neighboring circuit.
3. **Energy:** $L$ stores self magnetic energy ($U = \frac{1}{2}LI^2$), whereas $M$ stores interaction energy ($U = MI_1I_2$).

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, geometry, current-independence
- **Source:** lesson-traps

**Front:** **JEE Trap:** A student claims that doubling the current $I_1$ in primary coil 1 will double the mutual inductance $M$ between coil 1 and coil 2. Why is this incorrect?

**Hint:** Recall what physical parameters $M$ actually depends on.

**Solution:**
**Answer:** This is incorrect because mutual inductance $M$ is a purely geometric property determined by coil dimensions, turns, spacing, and orientation. Doubling $I_1$ doubles the flux $\phi_2$, but their ratio $M = \phi_2 / I_1$ remains strictly constant.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** visualization, flux-linkage, air-core
- **Source:** lesson-assets

**Front:** Describe how magnetic field lines couple two nearby air-core coils when a time-varying current flows through the primary coil.

**Hint:** Reference the primary current, surrounding magnetic field lines, and flux penetration through the secondary coil.

**Solution:**
**Answer:** 
1. Current in the primary coil creates a magnetic field pattern in the surrounding space.
2. A fraction of these magnetic field lines extend outward and pass through the cross-sectional area of the secondary coil.
3. As primary current varies, the flux linking the secondary coil changes, inducing a secondary EMF.

---

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** conceptual, test-prep, review
- **Source:** quiz-adaptation-1

**Front:** Which parameter among turns, orientation, current, and size has NO effect on the mutual inductance of two air-core coils?

**Hint:** Think about whether $M$ depends on dynamic electrical variables or static geometry.

**Solution:**
**Answer:** **The instantaneous current flowing through the coils.** Mutual inductance is strictly geometric and does not depend on the magnitude or rate of change of the currents.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** upper-bound, calculation, test-prep
- **Source:** quiz-adaptation-2

**Front:** If two coupled coils possess self-inductances $L_1 = 4\text{ H}$ and $L_2 = 9\text{ H}$, what is their theoretical maximum mutual inductance?

**Hint:** Use the inequality $M \le \sqrt{L_1 L_2}$.

**Solution:**
**Answer:** 
1. Apply the upper-bound formula: $M_{\max} = \sqrt{L_1 L_2}$.
2. Substitute $L_1 = 4$ and $L_2 = 9$: $M_{\max} = \sqrt{4 \times 9} = \sqrt{36} = 6\text{ H}$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** mutual-inductance, magnetic-energy, definitions
- **Source:** lesson-energy-intro

**Front:** What term represents the interaction energy stored between two coupled circuits carrying steady currents $I_1$ and $I_2$ in addition to their self-energies?

**Hint:** Look at the cross-term in the total magnetic energy expression.

**Solution:**
**Answer:** The interaction energy term is $M I_1 I_2$, which represents the work done against induced back-EMFs when establishing currents in both coupled circuits.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** rectangular-loops, coplanar, calculus
- **Source:** worked-example-4

**Front:** Outline the integration strategy used to find the mutual inductance between an infinite wire pair (separation $a$) and a coplanar square loop (side $b$, distance $c$ from closer wire).

**Hint:** Integrate the net differential magnetic field of the two opposing wires across strips of the square loop.

**Solution:**
**Answer:** 
1. Express the net magnetic field $B(x)$ at distance $x$ from the nearer wire as $B(x) = \frac{\mu_0 i}{2\pi x} - \frac{\mu_0 i}{2\pi(x+a)}$.
2. Consider a vertical strip of width $dx$ and height $b$ at distance $x$.
3. Integrate $d\phi = B(x) b \, dx$ from $x = c$ to $x = c + b$ and divide by $i$ to obtain $M$.

---

## Card 20
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** units, henry, dimensions
- **Source:** lesson-summary

**Front:** Summarize the two equivalent ways to express the SI unit of mutual inductance (the henry) using basic electrical and magnetic units.

**Hint:** Connect flux per unit current and volt-seconds per ampere.

**Solution:**
**Answer:** One henry ($\text{H}$) is equivalent to:
1. One weber per ampere ($\text{Wb A}^{-1}$), from $\phi = MI$.
2. One volt-second per ampere ($\text{V s A}^{-1}$), from $\varepsilon = M(dI/dt)$.
