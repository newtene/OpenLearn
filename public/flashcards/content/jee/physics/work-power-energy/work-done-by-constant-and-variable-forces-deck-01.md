---
deckId: "jee-physics-work-power-energy-work-done-by-constant-and-variable-forces-deck-01"
lessonId: "jee-physics-work-power-energy-work-done-by-constant-and-variable-forces"
title: "Work Done by Constant and Variable Forces - Deck 1"
subject: "Physics"
chapter: "Work Power Energy"
description: "Core definitions, scalar nature, constant force dot products, sign conventions, units, and multiple forces in mechanics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [work, definition, scalar-quantity]
- **Source:** lesson-intro

**Front:** What physical phenomenon does the mechanical term "work" represent in physics, and what are the necessary conditions for non-zero work to be done on a body?

**Hint:** Think about pushing against a stationary immovable wall versus pushing a rolling cart.

**Solution:**
**Answer:** Work represents the transfer of energy to or from an object via the application of a force over a distance.
1. Two conditions are strictly required for work to be done: a force must act on the body, and the point of application of that force must undergo a non-zero displacement ($\vec{s} \neq 0$).
2. If either the force is zero or the displacement of the point of application is zero, no mechanical work is done.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [work, scalar-nature, dimensions]
- **Source:** lesson-intro

**Front:** Why is work classified as a scalar quantity despite being defined through vectors ($\vec{F}$ and $d\vec{s}$), and what is its dimensional formula?

**Hint:** Consider the mathematical operation used to combine force and infinitesimal displacement vectors in the definition $W = \int \vec{F} \cdot d\vec{s}$.

**Solution:**
**Answer:** Work is a scalar quantity because it is defined by the dot product of two vectors, which yields a scalar value possessing magnitude and sign (positive, negative, or zero) but no spatial direction.
1. Force has dimensions $[MLT^{-2}]$ and displacement has dimensions $[L]$.
2. Multiplying them gives the dimensional formula of work: $[\text{Work}] = [ML^2T^{-2}]$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [work, constant-force, dot-product]
- **Source:** lesson-constant-force

**Front:** Write the general formula for the work done by a strictly constant force $\vec{F}$ undergoing a finite displacement $\vec{s}$, and explain how it simplifies from the integral definition.

**Hint:** When a vector is constant, it can be pulled outside of any linear integration operator.

**Solution:**
**Answer:** $W = \vec{F} \cdot \vec{s} = Fs\cos\theta$
1. The general definition is $W = \int \vec{F} \cdot d\vec{s}$.
2. Since $\vec{F}$ is constant in both magnitude and direction, it factors out of the integral: $W = \vec{F} \cdot \int d\vec{s} = \vec{F} \cdot \vec{s}$.
3. Expanding the dot product yields $Fs\cos\theta$, where $\theta$ is the angle between $\vec{F}$ and $\vec{s}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [work, angle-components, projection]
- **Source:** lesson-constant-force

**Front:** In the scalar product formula $W = Fs\cos\theta$, what are the two alternative physical interpretations of the terms $F\cos\theta$ and $s\cos\theta$?

**Hint:** Think of either projecting the force vector along the displacement vector or projecting the displacement vector along the force vector.

**Solution:**
**Answer:** Work can be interpreted as either the magnitude of displacement multiplied by the component of force parallel to the displacement, or force multiplied by the component of displacement parallel to the force.
1. Interpretation 1: $W = (F\cos\theta)s$, where $F\cos\theta$ is the component of force along the displacement vector.
2. Interpretation 2: $W = F(s\cos\theta) = F s_F$, where $s_F = s\cos\theta$ is the component of displacement along the line of action of the force.

---

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [work, sign-convention, angle-conditions]
- **Source:** lesson-sign-of-work

**Front:** How do the angle conditions between force ($\vec{F}$) and displacement ($\vec{s}$) determine whether work is positive, negative, or zero, and what is a classic physical example for each?

**Hint:** Examine the sign of $\cos\theta$ across different angular intervals from $0^\circ$ to $180^\circ$.

**Solution:**
**Answer:** Positive work occurs when $0^\circ \le \theta < 90^\circ$ (force assists motion, e.g., gravity on a falling ball); negative work occurs when $90^\circ < \theta \le 180^\circ$ (force opposes motion, e.g., kinetic friction); zero work occurs when $\theta = 90^\circ$ or $s = 0$ (force is perpendicular, e.g., centripetal force).
1. $\cos\theta > 0$ for acute angles ($\to$ positive work).
2. $\cos\theta < 0$ for obtuse angles ($\to$ negative work).
3. $\cos\theta = 0$ for right angles ($\to$ zero work).

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work, multiple-forces, superposition]
- **Source:** lesson-multiple-forces

**Front:** When multiple forces $\vec{F}_1, \vec{F}_2, \dots$ act simultaneously on a single particle during a common displacement $\vec{s}$, how is the net work done on the particle computed?

**Hint:** You can either sum the forces first or calculate individual works and add them algebraically.

**Solution:**
**Answer:** The net work done on a particle is equal to the algebraic sum of the work done by each individual force acting on it.
1. Method 1: $W_{\text{net}} = \left(\sum \vec{F}\right) \cdot \vec{s}$.
2. Method 2: $W_{\text{net}} = W_1 + W_2 + W_3 + \dots = \vec{F}_1\cdot\vec{s} + \vec{F}_2\cdot\vec{s} + \dots$.
3. This superposition principle holds because work is a scalar quantity.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [work, frame-dependency, reference-frames]
- **Source:** lesson-frame-dependency

**Front:** Does the work done by a given force on an object depend on the choice of inertial or non-inertial reference frame? Explain briefly with reference to displacement.

**Hint:** Consider how different observers measure the displacement $\vec{s}$ of a moving body over time.

**Solution:**
**Answer:** Yes, work done by a force depends entirely on the choice of reference frame because displacement $\vec{s}$ is measured relative to an observer's frame.
1. Different observers in relative motion measure different displacements ($\vec{s} \neq \vec{s}'$) for the same object over the same time interval.
2. For example, the normal force in a moving elevator does non-zero work in the ground frame but zero work in the lift frame.

---

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [work, graphical-method, force-displacement]
- **Source:** lesson-graphical-method
- **Asset:** assets/force-distance-area.webp

**Front:** How is the work done by a variable one-dimensional force evaluated graphically from a force versus position ($F$-$r$) curve, and how are signed areas treated?

**Hint:** Think about integration as accumulating infinitesimal rectangular strips of height $F$ and width $dr$.

**Solution:**
**Answer:** The work done by a variable force equals the signed area between the $F$-$r$ curve and the position axis.
1. For an infinitesimal displacement $dr$, the work is $dW = F\,dr$, representing the area of a thin strip.
2. Integrating from $r_1$ to $r_2$ sums these strips.
3. Areas above the position axis count as positive work, while areas below the position axis count as negative work.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [work, variable-force, integration]
- **Source:** lesson-component-form

**Front:** Starting from the line integral definition $W = \int \vec{F} \cdot d\vec{r}$, derive the component-wise formula for work done by a 3D variable force $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$.

**Hint:** Expand both the force vector and the infinitesimal displacement vector $d\vec{r} = dx\,\hat{i} + dy\,\hat{j} + dz\,\hat{k}$ in Cartesian coordinates.

**Solution:**
**Answer:** $W = \int_{x_i}^{x_f} F_x\,dx + \int_{y_i}^{y_f} F_y\,dy + \int_{z_i}^{z_f} F_z\,dz$
1. Write the dot product: $\vec{F} \cdot d\vec{r} = (F_x\hat{i} + F_y\hat{j} + F_z\hat{k}) \cdot (dx\,\hat{i} + dy\,\hat{j} + dz\,\hat{k})$.
2. Using orthogonal unit vector dot products ($\hat{i}\cdot\hat{i} = 1$, $\hat{i}\cdot\hat{j} = 0$), this simplifies to $F_x\,dx + F_y\,dy + F_z\,dz$.
3. Integrating each term between initial and final coordinates yields the component-wise sum.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [work, hookes-law, spring-force]
- **Source:** lesson-spring-force
- **Asset:** assets/hookes-law-spring.webp

**Front:** State Hooke's law for an ideal spring and write the general formula for the work done by the spring force when deformation changes from $x_i$ to $x_f$.

**Hint:** The spring restoring force is proportional to displacement ($F_s = -kx$) and acts opposite to the deformation.

**Solution:**
**Answer:** $F_s = -kx$ and $W_{\text{spring}} = \frac{1}{2}k\left(x_i^2 - x_f^2\right)$
1. Hooke's law states $F_s = -kx$, where $k$ is the spring constant and $x$ is the deformation from natural length.
2. Integrating the spring force from initial deformation $x_i$ to final $x_f$ gives $W_{\text{spring}} = -\int_{x_i}^{x_f} kx\,dx = \frac{1}{2}k(x_i^2 - x_f^2)$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [work, friction, uniform-velocity]
- **Source:** worked-example-4

**Front:** A block of mass $M$ is pulled along a rough horizontal surface ($\mu$) at uniform velocity by force $F$ at angle $\theta$ above horizontal. What is the work done by $F$ over displacement $d$?

**Hint:** Uniform velocity means zero acceleration ($a = 0$). Set up horizontal and vertical equilibrium equations to solve for $F$.

**Solution:**
**Answer:** $W_F = \frac{\mu Mgd\cos\theta}{\cos\theta + \mu\sin\theta}$
1. Horizontal equilibrium: $F\cos\theta = \mu N$. Vertical equilibrium: $N + F\sin\theta = Mg \implies N = Mg - F\sin\theta$.
2. Substituting $N$ yields $F(\cos\theta + \mu\sin\theta) = \mu Mg \implies F = \frac{\mu Mg}{\cos\theta + \mu\sin\theta}$.
3. Multiplying by displacement $d$ and $\cos\theta$ gives the work done by $F$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [work, gravity, inclined-plane]
- **Source:** worked-example-5

**Front:** Derive the work done by gravity ($W_g$) on a block of mass $m$ sliding down an inclined plane of length $\ell$ and vertical height $h$, where the incline makes angle $\theta$ with the vertical.

**Hint:** Gravity acts vertically downward. What component of the displacement vector $\ell$ lies along the vertical direction?

**Solution:**
**Answer:** $W_g = mgh$
1. The gravitational force vector is $\vec{F}_g = mg\hat{j}$ (downward).
2. The displacement vector $\vec{\ell}$ down the incline has a vertical component of magnitude $\ell\cos\theta = h$ in the direction of gravity.
3. Taking the dot product gives $W_g = mg(\ell\cos\theta) = mgh$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [units, joule, erg, electron-volt]
- **Source:** lesson-units

**Front:** What are the conversion factors relating 1 Joule ($\text{J}$) to ergs, electron-volts ($\text{eV}$), and kilowatt-hours ($\text{kWh}$)?

**Hint:** Recall SI to CGS base units ($1\text{ N} = 10^5\text{ dynes}$, $1\text{ m} = 10^2\text{ cm}$) and elementary charge values.

**Solution:**
**Answer:** $1\text{ J} = 10^7\text{ erg}$, $1\text{ J} = 6.25 \times 10^{18}\text{ eV}$, and $1\text{ kWh} = 3.6 \times 10^6\text{ J}$.
1. CGS relation: $1\text{ J} = 1\text{ N}\cdot\text{m} = (10^5\text{ dyn})(10^2\text{ cm}) = 10^7\text{ erg}$.
2. Atomic relation: $1\text{ eV} = 1.6 \times 10^{-19}\text{ J} \implies 1\text{ J} = \frac{1}{1.6\times 10^{-19}}\text{ eV} = 6.25 \times 10^{18}\text{ eV}$.
3. Commercial relation: $1\text{ kWh} = 10^3\text{ W} \times 3600\text{ s} = 3.6 \times 10^6\text{ J}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [work, spring-work, integration-trap]
- **Source:** common-mistakes

**Front:** Why is it incorrect to calculate the work done in stretching a spring by simply multiplying the final spring force ($kx$) by the total displacement ($x$), and what is the correct approach?

**Hint:** Force varies continuously from zero to $kx$ as the spring is stretched. What geometric shape does the force-displacement graph form?

**Solution:**
**Answer:** Multiplying final force by displacement ignores the fact that force increases linearly from zero during stretching; integration over the variable force is required.
1. Incorrect: Assuming $W = F_{\text{final}} \times x = (kx)(x) = kx^2$.
2. Correct: Since force increases from $0$ to $kx$, the average force is $\frac{1}{2}kx$, or by integration: $W = \int_0^x kx\,dx = \frac{1}{2}kx^2$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work, 3d-vectors, dot-product]
- **Source:** worked-example-1

**Front:** A force of magnitude $21\text{ N}$ acts along the direction $(2\hat{i} + 2\hat{j} + \hat{k})$. If a particle moves from $(1, 2, 5)\text{ m}$ to $(2, 4, 2)\text{ m}$, what is the work done?

**Hint:** First find the unit vector along $(2\hat{i} + 2\hat{j} + \hat{k})$ to construct $\vec{F}$, then find displacement $\vec{s}$.

**Solution:**
**Answer:** $21\text{ J}$
1. Force vector: $\vec{F} = 21 \cdot \frac{2\hat{i} + 2\hat{j} + \hat{k}}{\sqrt{4+4+1}} = 14\hat{i} + 14\hat{j} + 7\hat{k}\text{ N}$.
2. Displacement vector: $\vec{s} = (2-1)\hat{i} + (4-2)\hat{j} + (2-5)\hat{k} = \hat{i} + 2\hat{j} - 3\hat{k}\text{ m}$.
3. Dot product: $W = (14)(1) + (14)(2) + (7)(-3) = 14 + 28 - 21 = 21\text{ J}$.

---

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, mcq, 3d-variable-force]
- **Source:** quiz-work-4

**Front:** A variable force $\vec{F} = 2\hat{i} + 2y\hat{j} + 3z^2\hat{k}\text{ N}$ acts on a particle moving from $(1, 2, 1)\text{ m}$ to $(2, 3, 0)\text{ m}$. What is the total work done?

**Hint:** Integrate each component separately with respect to its respective coordinate variable between the given limits.

**Solution:**
**Answer:** $6\text{ J}$
1. $W_x = \int_1^2 2\,dx = [2x]_1^2 = 2\text{ J}$.
2. $W_y = \int_2^3 2y\,dy = [y^2]_2^3 = 9 - 4 = 5\text{ J}$.
3. $W_z = \int_1^0 3z^2\,dz = [z^3]_1^0 = 0 - 1 = -1\text{ J}$.
4. Total work $W = 2 + 5 - 1 = 6\text{ J}$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [work, step-function, graphical-integration]
- **Source:** worked-example-9

**Front:** A force $F$ in dynes varies with position $x$ in cm as: $+10$ from $1$ to $2\text{ cm}$, $+20$ from $2$ to $3\text{ cm}$, $-20$ from $3$ to $4\text{ cm}$, and $+10$ from $4$ to $5\text{ cm}$. Find total work from $x = 1$ to $5\text{ cm}$.

**Hint:** Sum the signed rectangular areas for each $1\text{ cm}$ interval (note that $1\text{ dyne}\cdot\text{cm} = 1\text{ erg}$).

**Solution:**
**Answer:** $20\text{ erg}$
1. Interval 1 ($1\to 2\text{ cm}$): $W_1 = (+10)(1) = +10\text{ erg}$.
2. Interval 2 ($2\to 3\text{ cm}$): $W_2 = (+20)(1) = +20\text{ erg}$.
3. Interval 3 ($3\to 4\text{ cm}$): $W_3 = (-20)(1) = -20\text{ erg}$.
4. Interval 4 ($4\to 5\text{ cm}$): $W_4 = (+10)(1) = +10\text{ erg}$.
5. Total $W = 10 + 20 - 20 + 10 = 20\text{ erg}$.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [work, conservative-force-preview, line-integral]
- **Source:** lesson-definition

**Front:** Why is the general mathematical definition of work expressed as a line integral ($W = \int \vec{F} \cdot d\vec{s}$) rather than a simple algebraic product?

**Hint:** Consider what happens when the path of motion is curved or when the force changes continuously along the trajectory.

**Solution:**
**Answer:** A line integral is required because along a curved path or under a variable force, both the magnitude and direction of $\vec{F}$ and the tangent to the path ($d\vec{s}$) change continuously from point to point.
1. The path is broken into infinitesimal displacement vectors $d\vec{s}$.
2. The dot product $\vec{F} \cdot d\vec{s}$ is evaluated locally at each point.
3. Integration accumulates these infinitesimal work contributions over the entire trajectory.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [work, graph-area, signed-area]
- **Source:** common-mistakes

**Front:** What critical error must be avoided when calculating work from a force-displacement graph where the curve dips below the horizontal position axis?

**Hint:** Recall the physical meaning of negative work when force opposes displacement.

**Solution:**
**Answer:** You must not treat all enclosed geometric areas as positive magnitudes; areas below the axis represent negative work and must be subtracted.
1. When the force coordinate is negative ($F < 0$), the dot product $F\,dr$ is negative.
2. Ignoring the axis crossing and adding absolute areas leads to an incorrect total work sum.
3. The correct work is the net algebraic sum of areas above and below the axis.

---

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [work, kinematics, position-time-equation]
- **Source:** worked-example-7

**Front:** A particle of mass $2\text{ kg}$ moves along the $x$-axis with position given by $x = 3t^2 + 2\text{ m}$. Find the net work done on the particle from $t = 0$ to $t = 1\text{ s}$.

**Hint:** Differentiate $x(t)$ twice to find acceleration and net force ($F = ma$), then find displacement $s = x(1) - x(0)$.

**Solution:**
**Answer:** $36\text{ J}$
1. Velocity $v = \frac{dx}{dt} = 6t$, acceleration $a = \frac{dv}{dt} = 6\text{ m/s}^2$. Net force $F_{\text{net}} = ma = 2 \times 6 = 12\text{ N}$.
2. Initial position at $t=0$: $x_i = 2\text{ m}$; final position at $t=1\text{ s}$: $x_f = 5\text{ m}$. Displacement $s = 5 - 2 = 3\text{ m}$.
3. Net work $W_{\text{net}} = F_{\text{net}} \cdot s = 12 \times 3 = 36\text{ J}$.

---
