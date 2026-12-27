---
deckId: "jee-physics-capacitance-capacitance-isolated-conductor-deck-01"
lessonId: "jee-physics-capacitance-capacitance-isolated-conductor"
title: "Capacitance and Isolated Conductors"
subject: "Physics"
chapter: "Capacitance"
description: "Master definitions, formulas, derivations, applications, traps, and problem-solving techniques for capacitance and isolated conductors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [capacitance, isolated-conductor, electrostatics]
- **Source:** lesson notes / Introduction & Definition
- **Asset:** content/jee/physics/electrostatics/assets/spherical-shell-gaussian-surface.webp

**Front:**
What physical property does electric capacitance represent for an isolated conductor, and what hydraulic analogy helps illustrate it?

**Hint:**
Think about how pouring water into a narrow versus a wide tank compares charge and potential.

**Solution:**
**Answer:**
1. Capacitance measures a conductor's ability to store electric charge per unit rise in electric potential ($C = \frac{Q}{V}$).
2. In the hydraulic analogy, charge $Q$ corresponds to the volume of water poured in, potential $V$ corresponds to the water level height, and capacitance $C$ corresponds to the cross-sectional area (capacity) of the tank.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [capacitance, definition, units]
- **Source:** lesson notes / Units and SI Definition

**Front:**
What is the SI unit of capacitance, and how is $1\text{ farad}$ defined in terms of fundamental electrical units?

**Hint:**
Look at the formula $C = \frac{Q}{V}$ where $Q$ is in coulombs and $V$ is in volts.

**Solution:**
**Answer:**
1. The SI unit of capacitance is the farad ($\text{F}$).
2. One farad is defined as the capacitance of a conductor whose electric potential increases by $1\text{ volt}$ when a charge of $1\text{ coulomb}$ is supplied ($1\text{ F} = 1\text{ C/V}$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [capacitance, submultiples, unit-conversion]
- **Source:** lesson notes / Practical Units

**Front:**
Why are practical submultiples like $\mu\text{F}$, $\text{nF}$, and $\text{pF}$ used instead of farads in everyday circuits, and what are their numerical values?

**Hint:**
Recall the calculated capacitance of the Earth ($711\ \mu\text{F}$) to gauge how large $1\text{ F}$ is.

**Solution:**
**Answer:**
1. $1\text{ farad}$ is an extremely large unit for ordinary conductors (e.g., the Earth's capacitance is only about $711\ \mu\text{F}$).
2. Practical submultiples are: microfarad ($\mu\text{F} = 10^{-6}\text{ F}$), nanofarad ($\text{nF} = 10^{-9}\text{ F}$), and picofarad ($\text{pF} = 10^{-12}\text{ F}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [capacitance, fundamental-formula, proportionalities]
- **Source:** lesson notes / Capacitance of an Isolated Conductor

**Front:**
State the fundamental relation between charge $Q$, potential $V$, and capacitance $C$ for an isolated conductor, and explain whether $C$ depends on $Q$ or $V$.

**Hint:**
Check what happens to potential when charge is doubled in $Q = CV$.

**Solution:**
**Answer:**
1. The fundamental relation is $Q = CV$, or $C = \frac{Q}{V}$.
2. Capacitance $C$ does **not** depend on $Q$ or $V$; if $Q$ doubles, $V$ also doubles, keeping their ratio $C$ constant.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [capacitance, spherical-conductor, formula]
- **Source:** lesson notes / Capacitance of an Isolated Spherical Conductor
- **Asset:** content/jee/physics/electrostatics/assets/spherical-shell-gaussian-surface.webp

**Front:**
What is the formula for the capacitance of an isolated spherical conductor (solid or hollow) of radius $R$ when placed in vacuum or air?

**Hint:**
Express the surface potential of a charged sphere as $V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$ and substitute into $C = \frac{Q}{V}$.

**Solution:**
**Answer:**
1. Surface potential $V = \frac{1}{4\pi\varepsilon_0} \frac{Q}{R}$.
2. Using $C = \frac{Q}{V}$, substituting $V$ yields $C = 4\pi\varepsilon_0 R$.
3. The capacitance depends directly on the radius $R$ and permittivity $\varepsilon_0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [capacitance, dielectric-medium, formula]
- **Source:** lesson notes / Sphere in Dielectric Medium
- **Asset:** assets/dielectric-polarization-model.webp

**Front:**
How does the capacitance of an isolated spherical conductor change when the surrounding space from its surface to infinity is filled with a uniform dielectric medium of dielectric constant $K$?

**Hint:**
Permittivity $\varepsilon_0$ in the vacuum formula is replaced by $K\varepsilon_0$.

**Solution:**
**Answer:**
1. In a dielectric medium of constant $K$, the capacitance becomes $C_{\text{medium}} = 4\pi\varepsilon_0 K R$.
2. This is equal to $K$ times the vacuum capacitance: $C_{\text{medium}} = K C_{\text{air}}$.
3. The dielectric constant can thus be expressed as $K = \frac{C_{\text{medium}}}{C_{\text{air}}}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [capacitance, dimensional-analysis, dimensions]
- **Source:** lesson notes / Dimensional Formula

**Front:**
Derive the dimensional formula of electrical capacitance $C$ starting from $C = \frac{Q}{W/Q}$ or $Q = CV$.

**Hint:**
Express charge $Q$ in terms of current and time ($[I T]$) and work $W$ in terms of mechanics ($[M L^2 T^{-2}]$).

**Solution:**
**Answer:**
1. Start with $C = \frac{Q}{V} = \frac{Q^2}{W}$ (since potential $V = W/Q$).
2. Substitute dimensions: charge $[Q] = [I T]$, work $[W] = [M L^2 T^{-2}]$.
3. Combine: $[C] = \frac{[I T]^2}{[M L^2 T^{-2}]} = [M^{-1} L^{-2} I^2 T^4]$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [capacitance, spherical-conductor, derivation]
- **Source:** lesson notes / Derivation for Spherical Conductor
- **Asset:** content/jee/physics/electrostatics/assets/spherical-shell-gaussian-surface.webp

**Front:**
Step-by-step, derive the capacitance formula $C = 4\pi\varepsilon_0 R$ for an isolated conducting sphere of radius $R$ in air.

**Hint:**
Consider a charge $Q$ distributed uniformly on the sphere's surface and write its electric potential relative to infinity.

**Solution:**
**Answer:**
1. Assume charge $Q$ on a sphere of radius $R$; potential at the surface is $V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$.
2. Apply the definition $C = \frac{Q}{V}$.
3. Substitute $V$: $C = \frac{Q}{\frac{1}{4\pi\varepsilon_0}\frac{Q}{R}}$.
4. Cancel $Q$ to get $C = 4\pi\varepsilon_0 R$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [capacitance, numerical, earth-capacitance]
- **Source:** lesson notes / Example 3 (Capacitance of the Earth)

**Front:**
Calculate the approximate capacitance of the Earth, treating it as an isolated conducting sphere of radius $6400\text{ km}$ ($\frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$).

**Hint:**
Convert $6400\text{ km}$ to meters and use $C = \frac{R}{1/(4\pi\varepsilon_0)}$.

**Solution:**
**Answer:**
1. Convert radius: $R = 6400\text{ km} = 6.4 \times 10^6\text{ m}$.
2. Apply formula: $C = 4\pi\varepsilon_0 R = \frac{6.4 \times 10^6}{9 \times 10^9}$.
3. Calculate: $C \approx 7.11 \times 10^{-4}\text{ F} = 711\ \mu\text{F}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [capacitance, numerical, charge-potential]
- **Source:** lesson notes / Example 1

**Front:**
An isolated conductor has a capacitance of $5\ \mu\text{F}$. What charge must be supplied to raise its potential by $6\text{ V}$?

**Hint:**
Use $Q = CV$ directly with consistent micro-units.

**Solution:**
**Answer:**
1. Given $C = 5\ \mu\text{F}$ and $V = 6\text{ V}$.
2. Substitute into $Q = CV$: $Q = (5\ \mu\text{F}) \times (6\text{ V}) = 30\ \mu\text{C}$.
3. The required charge is $30\ \mu\text{C}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [capacitance, electron-transfer, numerical]
- **Source:** lesson notes / Example 2

**Front:**
Transferring $6.25 \times 10^{15}$ electrons between two insulated conductors produces a potential difference of $100\text{ V}$. Find the capacitance of the system.

**Hint:**
First find total charge transferred $Q = ne$, where $e = 1.6 \times 10^{-19}\text{ C}$, then compute $C = \frac{Q}{V}$.

**Solution:**
**Answer:**
1. Calculate charge: $Q = ne = (6.25 \times 10^{15}) \times (1.6 \times 10^{-19}) = 10^{-3}\text{ C}$.
2. Calculate capacitance: $C = \frac{Q}{V} = \frac{10^{-3}\text{ C}}{100\text{ V}} = 10^{-5}\text{ F} = 10\ \mu\text{F}$.
3. The system capacitance is $10\ \mu\text{F}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [capacitance, factors-affecting, geometry]
- **Source:** lesson notes / Factors Affecting Capacitance

**Front:**
List the three primary physical factors that affect the capacitance of a conductor, and state how each factor influences $C$.

**Hint:**
Think about conductor dimensions, surrounding dielectric, and nearby bodies.

**Solution:**
**Answer:**
1. **Shape and size:** Larger dimensions increase capacitance because charge spreads wider, lowering potential for the same $Q$.
2. **Surrounding medium:** Higher dielectric constant $K$ increases capacitance.
3. **Presence of nearby conductors:** Placing a neutral conductor nearby lowers the potential of the charged conductor, thereby increasing its capacitance.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [capacitance, solid-vs-hollow, spherical-conductor]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 3)

**Front:**
Compare the capacitance of a solid conducting sphere and a hollow conducting sphere of identical outer radius $R$ placed in vacuum. Which one has greater capacitance?

**Hint:**
Remember where electrostatic charge resides on a conductor in equilibrium.

**Solution:**
**Answer:**
1. Charge resides entirely on the outer surface of a conductor in electrostatic equilibrium.
2. Therefore, both solid and hollow spheres of radius $R$ experience identical surface potential distributions for a given charge $Q$.
3. Their capacitances are **equal** ($C = 4\pi\varepsilon_0 R$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [capacitance, dependence, charge-vs-capacitance]
- **Source:** lesson notes / What Capacitance Depends On

**Front:**
Contrast the effect of changing the charge $Q$ on a conductor versus changing its physical size on its capacitance $C$.

**Hint:**
One changes both $Q$ and $V$ proportionally; the other alters the geometry.

**Solution:**
**Answer:**
1. **Changing charge $Q$:** Does not change $C$; $V$ changes proportionally so that $\frac{Q}{V}$ remains constant.
2. **Changing physical size:** Alters the geometry, changing the electric field configuration and potential $V$ for a given $Q$, which directly changes $C$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [capacitance, common-mistakes, conceptual-trap]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 1)

**Front:**
*JEE Trap:* A student claims that doubling the charge $Q$ on an isolated conductor doubles its capacitance because $C = \\frac{Q}{V}$. Explain why this reasoning is incorrect.

**Hint:**
What happens to the potential $V$ when you double $Q$?

**Solution:**
**Answer:**
1. The reasoning is incorrect because potential $V$ is directly proportional to charge $Q$ ($V \propto Q$).
2. When $Q$ is doubled, $V$ also doubles to $2V$.
3. Consequently, the ratio $\frac{2Q}{2V}$ equals $\frac{Q}{V}$, so capacitance $C$ remains unchanged.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [capacitance, unit-conversion, trap]
- **Source:** lesson notes / Common Mistakes and JEE Traps (Trap 2)

**Front:**
*JEE Trap:* When calculating the capacitance of an Earth-sized sphere using $C = 4\pi\varepsilon_0 R$, what frequent unit conversion error do students make with the radius $R = 6400\text{ km}$?

**Hint:**
Check whether $\text{km}$ needs to be converted before dividing by $9 \times 10^9$.

**Solution:**
**Answer:**
1. Students often plug $6400$ directly into $\frac{R}{9 \times 10^9}$ without converting kilometers to meters.
2. The correct radius is $6400\text{ km} = 6.4 \times 10^6\text{ m}$. Failing to convert results in an error of a factor of $10^3$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [capacitance, flowchart, factors]
- **Source:** lesson notes / Factors Affecting Capacitance Flowchart
- **Asset:** assets/charged-neutral-conducting-spheres.webp

**Front:**
According to the conceptual flowchart for isolated conductor capacitance, what are the factors that $C$ *depends on* versus what it is *independent of*?

**Hint:**
Review geometry and medium versus charge and potential.

**Solution:**
**Answer:**
1. **Depends on:** Shape and size, surrounding medium dielectric constant ($K$), and presence of other nearby conductors.
2. **Independent of:** Charge ($Q$) on the conductor and potential ($V$) of the conductor.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [capacitance, field-lines, spherical-geometry]
- **Source:** lesson notes / Isolated Spherical Conductor Field Lines
- **Asset:** content/jee/physics/electrostatics/assets/spherical-shell-gaussian-surface.webp

**Front:**
Describe the electric field lines and charge distribution for an isolated charged conducting sphere in vacuum, and explain how this justifies using $V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$.

**Hint:**
Treat the sphere's charge as concentrated at its center for points outside or on the surface.

**Solution:**
**Answer:**
1. Charge distributes uniformly over the outer surface of the conducting sphere.
2. The electric field lines are strictly radial, identical to those of a point charge of magnitude $Q$ located at the center.
3. By integration of the electric field from infinity to the surface $R$, the potential at the surface evaluates to $V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [capacitance, quiz-adaptation, dielectric]
- **Source:** lesson notes / Quick Check & Quiz Adaptation

**Front:**
An isolated conducting sphere has a capacitance of $15\text{ pF}$ in air. When surrounded entirely by a dielectric medium, its capacitance becomes $75\text{ pF}$. What is the dielectric constant $K$ of the medium?

**Hint:**
Use the relation $C_{\text{medium}} = K C_{\text{air}}$.

**Solution:**
**Answer:**
1. Recall that $C_{\text{medium}} = K C_{\text{air}}$.
2. Rearrange for $K$: $K = \frac{C_{\text{medium}}}{C_{\text{air}}} = \frac{75\text{ pF}}{15\text{ pF}}$.
3. Calculate: $K = 5$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [capacitance, quiz-adaptation, comparative-spheres]
- **Source:** lesson notes / Quiz Question 6 Adaptation

**Front:**
A solid sphere of radius $R$ in air has capacitance $C_1$. A hollow conducting sphere of radius $2R$ is completely surrounded by a dielectric medium with $K = 3$ and has capacitance $C_2$. Find the ratio $\frac{C_2}{C_1}$.

**Hint:**
Compute $C_1 = 4\pi\varepsilon_0 R$ and $C_2 = 4\pi\varepsilon_0 K (2R)$ independently, then take their ratio.

**Solution:**
**Answer:**
1. Solid sphere in air: $C_1 = 4\pi\varepsilon_0 R$.
2. Hollow sphere in medium ($K=3$): $C_2 = 4\pi\varepsilon_0 (3)(2R) = 6(4\pi\varepsilon_0 R)$.
3. Take the ratio: $\frac{C_2}{C_1} = \frac{6(4\pi\varepsilon_0 R)}{4\pi\varepsilon_0 R} = 6 : 1$.
