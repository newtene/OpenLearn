---
deckId: "jee-physics-electromagnetic-induction-rotational-emf-and-ac-generator-principle-deck-01"
lessonId: "jee-physics-electromagnetic-induction-rotational-emf-and-ac-generator-principle"
title: "Rotational EMF and AC Generator Principle Deck 1"
subject: "Physics"
chapter: "Electromagnetic Induction"
description: "Covers rotational EMF fundamentals, rotating rods, discs, and sinusoidal AC generator principles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rotational-emf, magnetic-flux, definitions]
- **Source:** lesson-intro
- **Front:** What is the physical origin of motional EMF in a conducting rod rotating about one end in a uniform magnetic field?
- **Hint:** Think about how linear speeds vary along the length of a rotating rod compared to translational motion.
- **Solution:** **Answer:** Different points along the rotating rod move with varying linear speeds ($v = r\omega$), experiencing different magnetic Lorentz forces that set up a continuous potential difference between the pivoted end and the free tip.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-generator, alternating-current, definitions]
- **Source:** lesson-intro
- **Front:** What is the fundamental operating principle of an AC generator in terms of magnetic flux?
- **Hint:** Consider what happens to the orientation of a rotating loop in a constant magnetic field.
- **Solution:** **Answer:** Continuous mechanical rotation of a closed coil changes the angle between its area vector and a uniform magnetic field, causing the enclosed magnetic flux to oscillate sinusoidally, which induces an alternating electromotive force.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [faradays-law, magnetic-flux, definitions]
- **Source:** lesson-intro
- **Front:** State the physical significance of the negative sign in Faraday's law of electromagnetic induction ($e = -\frac{d\phi}{dt}$).
- **Hint:** Relate the direction of induced EMF to the change causing it (Lenz's law).
- **Solution:** **Answer:** The negative sign embodies Lenz's law, indicating that the induced electromotive force always opposes the change in magnetic flux that produced it.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rotational-emf, rotating-rod, formulas]
- **Source:** induced-emf-due-to-rotation-of-a-conducting-rod
- **Front:** Write the formula for the induced EMF across a conducting rod of length $l$ rotating with angular velocity $\omega$ about one end in a perpendicular uniform magnetic field $B$.
- **Hint:** Remember the factor of one-half that arises from integrating linear velocity along the rod.
- **Solution:** **Answer:** The induced EMF is given by $E = \frac{1}{2} B \omega l^2$, where $B$ is the magnetic field, $\omega$ is the angular velocity, and $l$ is the length of the rod.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rotating-disc, faraday-disc, formulas]
- **Source:** emf-induced-in-a-rotating-conducting-disc
- **Front:** What is the expression for the EMF induced between the centre and the rim of a solid conducting disc of radius $r$ rotating at angular speed $\omega$ in a perpendicular magnetic field $B$?
- **Hint:** Visualize the disc as an infinite bundle of parallel radial conducting rods.
- **Solution:** **Answer:** The induced EMF is $E = \frac{1}{2} B \omega r^2$, which has the identical mathematical form as a rotating rod of length $r$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ac-generator, peak-emf, formulas]
- **Source:** emf-induced-due-to-rotation-of-a-coil-principle-of-ac-generator
- **Front:** Write the expression for the instantaneous induced EMF $e$ in a coil of $N$ turns and area $A$ rotating at angular speed $\omega$ in a uniform magnetic field $B$.
- **Hint:** Differentiate $\Phi = N B A \cos(\omega t)$ with respect to time.
- **Solution:** **Answer:** The instantaneous EMF is $e = N B A \omega \sin(\omega t) = e_m \sin(\omega t)$, where $e_m = N B A \omega$ is the peak EMF amplitude.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ac-generator, induced-current, formulas]
- **Source:** emf-induced-due-to-rotation-of-a-coil-principle-of-ac-generator
- **Front:** If a rotating AC generator coil with peak EMF $e_m$ has a total circuit resistance $R$, write the formula for the instantaneous alternating current $i(t)$.
- **Hint:** Use Ohm's law applied to the instantaneous induced voltage.
- **Solution:** **Answer:** The instantaneous current is $i(t) = \frac{e_m}{R} \sin(\omega t) = i_m \sin(\omega t)$, where the peak current is $i_m = \frac{N B A \omega}{R}$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rotating-rod, flux-swept, formulas]
- **Source:** induced-emf-due-to-rotation-of-a-conducting-rod
- **Front:** In Method 2 of deriving rotating rod EMF, what is the area $dA$ swept by a rod of length $l$ in a tiny time interval $dt$ corresponding to angular displacement $d\theta$?
- **Hint:** Think of the area of a circular sector of radius $l$ and angle $d\theta$.
- **Solution:** **Answer:** The swept area is $dA = \frac{1}{2} l^2 \, d\theta = \frac{1}{2} l^2 \omega \, dt$, leading to the flux rate $\frac{d\Phi}{dt} = \frac{1}{2} B \omega l^2$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rotating-rod, integration, derivations]
- **Source:** induced-emf-due-to-rotation-of-a-conducting-rod
- **Front:** Outline the integration steps to find the induced EMF of a rod rotating about one end.
- **Hint:** Integrate elemental motional EMF $d\varepsilon = v B \, dr$ where $v = r\omega$ from $0$ to $l$.
- **Solution:** **Answer:** First, consider segment $dr$ at distance $r$ with speed $v = r\omega$. Second, write elemental EMF as $d\varepsilon = B v \, dr = B \omega r \, dr$. Third, integrate from $0$ to $l$ to obtain $\varepsilon = \frac{1}{2} B \omega l^2$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ac-generator, faradays-law, derivations]
- **Source:** emf-induced-due-to-rotation-of-a-coil-principle-of-ac-generator
- **Front:** Derive the sinusoidal time dependence of EMF for a rotating loop using Faraday's law.
- **Hint:** Express flux as $\phi(t) = B A \cos(\omega t)$ and take $-\frac{d\phi}{dt}$.
- **Solution:** **Answer:** First, write flux at angle $\theta = \omega t$ as $\phi = B A \cos(\omega t)$. Second, apply Faraday's law $e = -\frac{d}{dt}[B A \cos(\omega t)]$. Third, differentiate using the chain rule to get $e = B A \omega \sin(\omega t)$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotating-rod, segmented-rod, applications]
- **Source:** worked-examples
- **Front:** A rod $PQ$ of length $2l$ rotates about pivot $P$ with EMF $100\text{ V}$. What is the EMF induced across its inner half segment $PM$?
- **Hint:** Remember that EMF scales with the square of the distance from the pivot.
- **Solution:** **Answer:** First, write total EMF $E_{PQ} = \frac{1}{2} B \omega (2l)^2 = 2 B \omega l^2 = 100\text{ V}$, giving $B \omega l^2 = 50\text{ V}$. Second, the inner half segment $PM$ has length $l$, so its EMF is $E_{PM} = \frac{1}{2} B \omega l^2 = 25\text{ V}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotating-rod, segmented-rod, applications]
- **Source:** worked-examples
- **Front:** Continuing from Card 11, what is the EMF induced between midpoint $M$ and tip $Q$?
- **Hint:** Use the additive property of EMF segments along a continuous rod: $E_{MQ} = E_{PQ} - E_{PM}$.
- **Solution:** **Answer:** First, use segment additivity $E_{PQ} = E_{PM} + E_{MQ}$. Second, subtract $E_{PM}$ from $E_{PQ}$ to find $E_{MQ} = 100\text{ V} - 25\text{ V} = 75\text{ V}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [circuit-analysis, rotating-rod, applications]
- **Source:** worked-examples
- **Front:** A rod of length $l$ and resistance $r$ rotates about $O$ touching a rim-connected resistor $R$. What is the current in $R$?
- **Hint:** Replace the rod with a battery of EMF $\frac{1}{2} B \omega l^2$ and internal resistance $r$ in series with $R$.
- **Solution:** **Answer:** First, identify the equivalent EMF as $\varepsilon = \frac{1}{2} B \omega l^2$ with internal resistance $r$. Second, note that total series resistance is $R + r$. Third, calculate current as $i = \frac{\varepsilon}{R + r} = \frac{B \omega l^2}{2(R + r)}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [figure-eight, electromagnetic-induction, applications]
- **Source:** worked-examples
- **Front:** A figure-eight frame of squares $a$ and $b$ ($b > a$) in field $B = \beta t$ has wire resistance per unit length $\lambda$. What is the net induced current?
- **Hint:** The two loops produce opposing anticlockwise EMFs along the single continuous wire path.
- **Solution:** **Answer:** First, find individual loop EMFs $\beta a^2$ and $\beta b^2$ and resistances $4\lambda a$ and $4\lambda b$. Second, compute net driving EMF $\beta(b^2 - a^2)$ and total resistance $4\lambda(a + b)$. Third, divide to get $i = \frac{\beta(b - a)}{4\lambda}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [magnetic-flux, rotating-ring, comparisons]
- **Source:** worked-examples
- **Front:** Compare the induced EMF in a conducting ring rotating about an axis parallel to a constant magnetic field versus an axis in its own plane perpendicular to the field.
- **Hint:** Check whether the magnetic flux $\phi = \vec{B} \cdot \vec{A}$ changes with time in each case.
- **Solution:** **Answer:** First, for a parallel axis, flux $\phi = BA$ remains constant ($\theta = 0^\circ$), yielding zero induced EMF. Second, for an in-plane axis, flux $\phi = BA \cos(\omega t)$ oscillates continuously, inducing a sinusoidal AC EMF $e = BA\omega \sin(\omega t)$.

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [motional-emf, rotational-emf, comparisons]
- **Source:** lesson-intro
- **Front:** Contrast translational motional EMF ($E = Bvl$) with rotational rod EMF ($E = \frac{1}{2}B\omega l^2$).
- **Hint:** Look at how velocity is distributed across the conductor in both cases.
- **Solution:** **Answer:** First, in translational motion every point has uniform velocity $v$, giving linear $E = Bvl$. Second, in rotational motion velocity varies linearly from $0$ to $\omega l$, introducing an average velocity factor of $\frac{1}{2}$ to yield $E = \frac{1}{2}B\omega l^2$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, rotational-emf, traps]
- **Source:** common-mistakes-and-jee-traps
- **Front:** Why is it incorrect to assume that the outer half of a rotating rod generates the same EMF as the inner half?
- **Hint:** Remember that EMF depends quadratically on distance from the pivot ($E \propto r^2$).
- **Solution:** **Answer:** First, linear speed increases linearly with distance from the pivot, so outer segments move faster and sweep flux more rapidly. Second, this quadratic dependence ($E \propto r^2$) means the outer half generates three times more EMF than the inner half ($75\text{ V}$ versus $25\text{ V}$).

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, ac-generator, traps]
- **Source:** common-mistakes-and-jee-traps
- **Front:** A student claims that when magnetic flux through a rotating coil is at its maximum positive value, the induced EMF is also at its maximum. Why is this false?
- **Hint:** Recall Faraday's law: induced EMF depends on the rate of change of flux ($-\frac{d\phi}{dt}$).
- **Solution:** **Answer:** First, when flux is at a maximum ($\phi = \pm BA$), its time derivative (slope) is momentarily zero as the curve turns around. Second, Faraday's law dictates that induced EMF is zero at maximum flux, whereas peak EMF occurs when flux passes through zero.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [ac-generator, waveform, diagrams]
- **Source:** emf-induced-due-to-rotation-of-a-coil-principle-of-ac-generator
- **Front:** Describe the orientation of a rotating AC generator coil when the induced EMF is zero versus when it reaches its positive peak.
- **Hint:** Relate coil orientation to angle $\theta$ between $\vec{B}$ and area vector $\vec{A}$.
- **Solution:** **Answer:** First, induced EMF is zero when the plane of the coil is perpendicular to the magnetic field ($\theta = 0^\circ$), where flux is maximum and its rate of change is zero. Second, EMF reaches its positive peak when the coil plane is parallel to the field ($\theta = 90^\circ$), where flux is zero and its rate of change is maximum.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [rotational-emf, practice-quiz, assessment]
- **Source:** worked-examples
- **Front:** A conducting disc of radius $0.2\text{ m}$ rotates at $\omega = 10\text{ rad/s}$ in a uniform perpendicular magnetic field $B = 0.5\text{ T}$. Calculate the EMF between centre and rim.
- **Hint:** Apply the formula $E = \frac{1}{2} B \omega r^2$.
- **Solution:** **Answer:** First, write the rotating disc formula $E = \frac{1}{2} B \omega r^2$. Second, substitute the given values: $E = \frac{1}{2} (0.5)(10)(0.2)^2 = 0.25 \times 10 \times 0.04 = 0.1\text{ V}$.
