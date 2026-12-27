---
deckId: "jee-physics-magnetic-effects-of-current-magnetic-force-on-conductors-and-parallel-wires-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-magnetic-force-on-conductors-and-parallel-wires"
title: "Magnetic Force on Conductors and Parallel Wires - Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Core concepts, microscopic drift derivation, uniform magnetic field force, and closed loop properties for current-carrying conductors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-force, current-element, fundamentals]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
What is the fundamental microscopic origin of the magnetic force experienced by a macroscopic current-carrying conductor in an external magnetic field?

**Hint:**
Think about what constitutes an electric current inside a metal wire and what force acts on individual moving charge carriers.

**Solution:**
**Answer:**
1. A current-carrying wire consists of free electrons drifting through the fixed atomic lattice with drift velocity $\vec{v}_d$.
2. Each drifting electron experiences an individual Lorentz magnetic force $\vec{F}_e = -e(\vec{v}_d \times \vec{B})$ in a magnetic field $\vec{B}$.
3. These microscopic magnetic pushes on the charge carriers are transmitted directly to the atomic lattice, causing the entire macroscopic conductor to experience a net magnetic force.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [current-element, vector-definition, fundamentals]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
What physical quantity and direction does the vector $i \, d\vec{l}$ represent in magnetic force calculations on conductors?

**Hint:**
Consider how elemental wire segments are parametrized in terms of steady current.

**Solution:**
**Answer:**
1. The quantity $i \, d\vec{l}$ is defined as a **current element**.
2. Its magnitude is the product of steady current $i$ and infinitesimal length $dl$.
3. Its direction points strictly along the flow of conventional current through the conductor.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [closed-loop, uniform-field, force-definition]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Why does any closed current loop of arbitrary shape experience zero net magnetic force when placed in a uniform magnetic field?

**Hint:**
Evaluate the vector displacement sum $\oint d\vec{l}$ around a closed boundary.

**Solution:**
**Answer:**
1. The resultant force on a closed loop in a uniform field is $\vec{F}_{res} = i (\oint d\vec{l} \times \vec{B})$.
2. For any closed loop, the starting point and ending point coincide, so the vector displacement sum $\oint d\vec{l} = \vec{0}$.
3. Therefore, the net magnetic force $\vec{F}_{res} = \vec{0}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnetic-force, current-element, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Write the vector formula for the magnetic force $d\vec{F}$ acting on a small current element $i \, d\vec{l}$ in an external magnetic field $\vec{B}$.

**Hint:**
Combine current $i = n e v_d A$ with the microscopic electron force.

**Solution:**
**Answer:**
1. Microscopic force on $n A \, dl$ electrons is $d\vec{F} = (n A \, dl)(-e \vec{v}_d \times \vec{B})$.
2. Using $-\vec{v}_d \, dl = v_d \, d\vec{l}$ and $i = n e v_d A$, we obtain the differential formula:
$$d\vec{F} = i (d\vec{l} \times \vec{B})$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [uniform-magnetic-field, resultant-force, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Write the formula for the resultant magnetic force $\vec{F}_{res}$ on a finite curved wire carrying steady current $i$ in a completely **uniform** magnetic field $\vec{B}$.

**Hint:**
Integrate $d\vec{F}$ from start point $P$ to end point $Q$ when $\vec{B}$ is constant.

**Solution:**
**Answer:**
1. Integrate the elemental force: $\vec{F}_{res} = \int_P^Q i (d\vec{l} \times \vec{B})$.
2. Pull uniform current $i$ and uniform magnetic field $\vec{B}$ outside the integral: $\vec{F}_{res} = i \left(\int_P^Q d\vec{l}\right) \times \vec{B}$.
3. Replace $\int_P^Q d\vec{l}$ with straight displacement vector $\vec{L}$ from $P$ to $Q$:
$$\vec{F}_{res} = i (\vec{L} \times \vec{B})$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, force-calculation, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Write the expression for the magnetic force magnitude $F$ on a single straight side of length $a$ carrying current $I$ in a uniform magnetic field $B$ directed perpendicularly into the plane of the loop.

**Hint:**
Use $F = I l B \sin\theta$ where $\theta$ is the angle between current vector and field.

**Solution:**
**Answer:**
1. The length of the side is $a$, current is $I$, and field $B$ is perpendicular ($\theta = 90^\circ$).
2. The sine of $90^\circ$ is $1$.
3. The magnitude of the magnetic force on the side is:
$$F = I a B$$

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [semicircular-wire, torque, endpoint-pivot, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Write the integral expression and final evaluated formula for the magnetic torque $\tau_P$ about one diameter endpoint $P$ of a semicircular wire of radius $R$ carrying current $I$ in a perpendicular uniform magnetic field $B$.

**Hint:**
Integrate $d\tau_P = dF \cdot (R \sin\theta)$ from $\theta = 0$ to $\pi$.

**Solution:**
**Answer:**
1. Elemental force on arc segment $dl = R \, d\theta$ is $dF = I B R \, d\theta$, with lever arm $R \sin\theta$ about endpoint $P$.
2. Integrating from $0$ to $\pi$:
$$\tau_P = \int_0^\pi I B R^2 \sin\theta \, d\theta = 2 I B R^2$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sliding-wire, static-friction, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Write the formula for the minimum coefficient of static friction $\mu_0$ required to prevent a sliding wire of mass $m$ and length $y$ carrying current $i$ from moving on horizontal rails in a vertically upward magnetic field $B$.

**Hint:**
Equate the horizontal magnetic force to maximum static friction $\mu_0 m g$.

**Solution:**
**Answer:**
1. The horizontal magnetic force is $F = i y B$.
2. Maximum static friction is $f_{max} = \mu_0 m g$.
3. Setting $F = f_{max}$ and solving for $\mu_0$ gives:
$$\mu_0 = \frac{i y B}{m g}$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [magnetic-force, drift-velocity, derivation]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Outline the step-by-step derivation of $d\vec{F} = i(d\vec{l} \times \vec{B})$ starting from individual electron drift velocity $\vec{v}_d$ in a conductor of cross-sectional area $A$.

**Hint:**
Express electron density $n$, volume $A \, dl$, and individual electron force $-e(\vec{v}_d \times \vec{B})$.

**Solution:**
**Answer:**
1. The number of free electrons in a wire segment of length $dl$ is $n A \, dl$.
2. The magnetic force on each electron is $-e(\vec{v}_d \times \vec{B})$, giving total elemental force $d\vec{F} = (n A \, dl)(-e \vec{v}_d \times \vec{B})$.
3. Using $i = n e v_d A$ and $-\vec{v}_d \, dl = v_d \, d\vec{l}$, we get:
$$d\vec{F} = i (d\vec{l} \times \vec{B})$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [semicircular-wire, resultant-force, derivation]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Derive the resultant magnetic force on a semicircular wire of radius $R$ carrying current $I$ placed in a uniform magnetic field $\vec{B}$ perpendicular to its plane using the endpoint displacement rule.

**Hint:**
Identify the straight chord vector connecting the diameter endpoints $P$ and $Q$.

**Solution:**
**Answer:**
1. The start and end points of the semicircular arc are diameter endpoints $P$ and $Q$.
2. The straight displacement vector $\vec{L}$ connecting $P$ to $Q$ has magnitude $2R$.
3. Applying $\vec{F}_{res} = I (\vec{L} \times \vec{B})$ where $\vec{L} \perp \vec{B}$ yields:
$$F_{res} = 2 I R B$$

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [uniform-magnetic-field, closed-loop, application]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
A rectangular current loop and a circular current loop of identical perimeter are placed in the same uniform magnetic field. Compare their net magnetic forces.

**Hint:**
Recall the net magnetic force formula for closed loops in uniform fields.

**Solution:**
**Answer:**
1. The net magnetic force on **any** closed current loop of arbitrary shape in a uniform magnetic field is identically zero ($\vec{F}_{res} = \vec{0}$).
2. Therefore, both the rectangular and circular loops experience exactly zero net magnetic force, regardless of their perimeter or shape.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, vector-addition, application]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
An equilateral triangle loop carrying current $I$ in a uniform perpendicular magnetic field $B$ experiences inward forces on each side. Why do these forces sum to zero despite each individual side experiencing a non-zero force?

**Hint:**
Consider the angular symmetry of three forces acting at $120^\circ$ intervals.

**Solution:**
**Answer:**
1. Each of the three sides experiences a force of magnitude $I a B$ directed perpendicularly inward toward the center.
2. Because the three inward normal vectors are oriented at $120^\circ$ to one another in a plane, their vector components cancel completely.
3. Thus, the vector sum of the three forces equals zero.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [sliding-wire, acceleration, rails, application]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
A sliding wire on horizontal rails has mass $m$, length $y$, and current $i$ in vertical field $B$. If the friction coefficient is $\mu = \frac{\mu_0}{2}$ (where $\mu_0 = \frac{i y B}{m g}$), what physical property determines its acceleration magnitude?

**Hint:**
Apply Newton's second law with magnetic driving force and kinetic friction opposing it.

**Solution:**
**Answer:**
1. The net force driving the wire is $F_{net} = i y B - \mu m g = \frac{i y B}{2}$.
2. The acceleration is $a = \frac{F_{net}}{m} = \frac{i y B}{2 m}$.
3. The acceleration is directly proportional to current $i$, rail separation $y$, and magnetic field $B$, and inversely proportional to mass $m$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, force-calculation, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Calculate the magnetic force magnitude on one side of an equilateral triangle of side $20\text{ cm}$ carrying $2.5\text{ A}$ in a $2.0\text{ T}$ uniform perpendicular magnetic field.

**Hint:**
Use $F = I a B$ with $a = 0.20\text{ m}$, $I = 2.5\text{ A}$, $B = 2.0\text{ T}$.

**Solution:**
**Answer:**
1. Substitute values: $F = (2.5\text{ A})(0.20\text{ m})(2.0\text{ T})$.
2. Multiply: $2.5 \times 0.20 = 0.50$.
3. $0.50 \times 2.0 = 1.0\text{ N}$.

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [semicircular-wire, torque-calculation, formula]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Calculate the magnetic torque $\tau_P$ about endpoint $P$ for a semicircular wire of radius $0.1\text{ m}$ carrying $4\text{ A}$ in a uniform perpendicular magnetic field of $1.5\text{ T}$.

**Hint:**
Use $\tau_P = 2 I B R^2$.

**Solution:**
**Answer:**
1. Given $I = 4\text{ A}$, $B = 1.5\text{ T}$, $R = 0.1\text{ m}$.
2. Substitute into $\tau_P = 2(4)(1.5)(0.1)^2$.
3. $\tau_P = 12 \times 0.01 = 0.12\text{ N}\cdot\text{m}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [uniform-non-uniform, resultant-force, comparison]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Compare how the resultant magnetic force on a curved wire is calculated when the external magnetic field is **uniform** versus when it is **non-uniform**.

**Hint:**
Check whether $\vec{B}$ can be factored out of the integral $\int i(d\vec{l} \times \vec{B})$.

**Solution:**
**Answer:**
1. **Uniform field:** $\vec{B}$ is constant, so it factors out, reducing the calculation to $\vec{F}_{res} = i(\vec{L} \times \vec{B})$ using endpoint displacement $\vec{L}$.
2. **Non-uniform field:** $\vec{B}$ varies with position along the wire, so direct integration $\int i(d\vec{l} \times \vec{B})$ or segmental summation must be performed using local field values.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [drift-velocity, conventional-current, comparison]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
Compare the direction of conventional current vector $i \, d\vec{l}$ with the direction of the electron drift velocity vector $\vec{v}_d$ inside a current-carrying conductor.

**Hint:**
Recall conventional current sign convention relative to electron flow.

**Solution:**
**Answer:**
1. Conventional current vector $d\vec{l}$ points in the direction of positive charge flow (conventional current).
2. Electron drift velocity $\vec{v}_d$ points in the direction of actual electron motion (negative charge flow).
3. Therefore, $d\vec{l}$ and $\vec{v}_d$ point in exactly opposite directions ($\vec{v}_d \uparrow\downarrow d\vec{l}$).

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [closed-loop, torque, misconception, trap]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
A student assumes that if a closed loop in a uniform magnetic field experiences zero net force, it will not experience any rotational tendency. Why is this a trap in JEE problems?

**Hint:**
Distinguish between resultant translational force and magnetic couple (torque).

**Solution:**
**Answer:**
1. Zero net force ($\vec{F}_{net} = \vec{0}$) guarantees translational equilibrium but says nothing about rotational equilibrium.
2. Individual segments of the loop experience non-zero local forces that can constitute a turning couple.
3. This magnetic couple produces a non-zero net torque that rotates the loop until its magnetic moment aligns with the field.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [endpoint-rule, non-uniform-field, trap]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.md

**Front:**
A student uses $\vec{F} = i(\vec{L} \times \vec{B})$ to find the magnetic force on a curved wire placed directly adjacent to a long straight current-carrying wire. Why is this calculation invalid?

**Hint:**
Check whether the magnetic field produced by a straight wire is uniform in space.

**Solution:**
**Answer:**
1. The magnetic field of a long straight wire varies with distance as $B \propto 1/d$, making it strictly **non-uniform** in space.
2. The formula $\vec{F} = i(\vec{L} \times \vec{B})$ requires a completely uniform magnetic field.
3. Using a single constant field value for $\vec{B}$ violates spatial variation rules and produces an incorrect result.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, practice, exam-standard]
- **Source:** public/openlearn/content/jee/physics/magnetic-effects-of-current/magnetic-force-on-conductors-and-parallel-wires.quiz.json

**Front:**
In the expression for magnetic force on a current element, $d\vec{F} = i(d\vec{l} \times \vec{B})$, what is the orientation of the vector $d\vec{l}$?

**Hint:**
Review how the negative sign of electron charge is absorbed in the derivation.

**Solution:**
**Answer:**
1. Electrons carry negative charge and drift opposite to conventional current.
2. Defining $d\vec{l}$ along conventional current absorbs the negative sign from electron drift velocity.
3. Thus, $d\vec{l}$ points along the direction of conventional current $i$ (Option A).
