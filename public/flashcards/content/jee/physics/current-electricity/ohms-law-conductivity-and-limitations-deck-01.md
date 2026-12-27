---
deckId: "jee-physics-current-electricity-ohms-law-conductivity-and-limitations-deck-01"
lessonId: "jee-physics-current-electricity-ohms-law-conductivity-and-limitations"
title: "Ohm's Law, Conductivity, and Limitations: Fundamentals & Microscopic Theory"
subject: "Physics"
chapter: "Current Electricity"
description: "Core concepts of drift velocity, microscopic current derivation, relaxation time, conductivity, and resistance formulation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [drift-velocity, thermal-motion, current-electricity]
- **Source:** Introduction & Microscopic Derivation

**Front:**
What distinguishes the thermal speed of free electrons in a metallic wire from their drift speed when an electric field is applied?

**Hint:**
Consider the magnitudes of these two speeds and whether random motion or net directed motion is involved.

**Solution:**
**Answer:**
1. Free electrons possess rapid random thermal speeds on the order of $10^6\text{ m/s}$ due to thermal agitation.
2. When an electric field is applied, the net directed flow results in a very slow drift speed $v_d$ on the order of $10^{-4}\text{ m/s}$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [current, drift-velocity, charge-carriers]
- **Source:** Step 1: Relating Current to Drift Velocity

**Front:**
What is the fundamental microscopic equation relating electric current $I$ to the free electron density $n$, cross-sectional area $A$, electronic charge $e$, and drift velocity $v_d$?

**Hint:**
Think about the total mobile charge contained in a thin cylindrical slice of thickness $dx$ over time $dt$.

**Solution:**
**Answer:**
1. Consider a volume element $A\,dx$ containing $n A\,dx$ free electrons with total charge $dQ = n e A\,dx$.
2. Dividing by $dt$ and noting $\frac{dx}{dt} = v_d$ yields $I = neAv_d$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [current-density, vector-fields, definition]
- **Source:** Step 2: Introducing Current Density ($J$)

**Front:**
How is current density $J$ defined in terms of electric current $I$ and normal cross-sectional area $A$, and what is its relation to drift velocity?

**Hint:**
Current density is current per unit cross-sectional area normal to the flow vector.

**Solution:**
**Answer:**
1. Current density is defined as current per unit normal area: $J = \frac{I}{A}$.
2. Substituting $I = neAv_d$ gives the microscopic relation $J = nev_d$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [acceleration, relaxation-time, electric-field, drift-velocity]
- **Source:** Step 3: Connecting Drift Velocity to the Electric Field

**Front:**
Starting with electrostatic force on an electron of mass $m$ and charge $e$ in a uniform electric field $E$, derive the expression for drift velocity $v_d$ in terms of average relaxation time $\tau$.

**Hint:**
Use Newton's second law for acceleration $\vec{a} = \frac{-e\vec{E}}{m}$ and multiply by the average time between lattice collisions.

**Solution:**
**Answer:**
1. Acceleration between collisions is $a = \frac{eE}{m}$.
2. Averaging over the relaxation time $\tau$ between collisions (since initial thermal velocities average to zero), the drift speed is $v_d = a\tau = \frac{eE\tau}{m}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [conductivity, microscopic-theory, relaxation-time]
- **Source:** Step 4: Conductivity and the Vector Form of Ohm's Law

**Front:**
What is the microscopic formula for electrical conductivity $\sigma$ of a metal in terms of carrier density $n$, electronic charge $e$, relaxation time $\tau$, and mass $m$?

**Hint:**
Substitute the expression for $v_d$ into $J = nev_d$ and group the material-dependent terms multiplying the electric field $E$.

**Solution:**
**Answer:**
1. Substituting $v_d = \frac{eE\tau}{m}$ into $J = nev_d$ gives $J = \left(\frac{ne^2\tau}{m}\right)E$.
2. The bracketed term coefficient defines conductivity: $\sigma = \frac{ne^2\tau}{m}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-form, ohms-law, current-density, electric-field]
- **Source:** Step 4: Conductivity and the Vector Form of Ohm's Law

**Front:**
How do we write the vector (microscopic) form of Ohm's Law relating current density $\vec{J}$, conductivity $\sigma$, and electric field $\vec{E}$?

**Hint:**
Both current density and electric field are vector quantities pointing in the same direction inside a conductor.

**Solution:**
**Answer:**
1. Scalar relation from microscopic derivation is $J = \sigma E$.
2. Since $\vec{J}$ and $\vec{E}$ share the same direction, the vector form is $\vec{J} = \sigma \vec{E}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [resistivity, conductivity, inverse-relation]
- **Source:** Step 4: Conductivity and the Vector Form of Ohm's Law

**Front:**
What is the mathematical relationship between electrical resistivity $\rho$ and conductivity $\sigma$, expressed in terms of microscopic parameters $m$, $n$, $e$, and $\tau$?

**Hint:**
Resistivity is the reciprocal of conductivity.

**Solution:**
**Answer:**
1. Resistivity is defined as the inverse of conductivity: $\rho = \frac{1}{\sigma}$.
2. Substituting $\sigma = \frac{ne^2\tau}{m}$ yields $\rho = \frac{m}{ne^2\tau}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [macroscopic, resistance, derivation, geometry]
- **Source:** Macroscopic Form of Ohm's Law ($V = IR$)

**Front:**
Starting from $J = \sigma E$, length $\ell$, area $A$, and potential difference $V$, derive the macroscopic resistance formula $R = \frac{m\ell}{ne^2\tau A}$.

**Hint:**
Substitute $J = \frac{I}{A}$, $E = \frac{V}{\ell}$, and $\sigma = \frac{ne^2\tau}{m}$, then solve for $V$ in terms of $I$.

**Solution:**
**Answer:**
1. Write $\frac{I}{A} = \left(\frac{ne^2\tau}{m}\right)\frac{V}{\ell}$.
2. Rearrange to isolate $V$: $V = \left(\frac{m\ell}{ne^2\tau A}\right)I$.
3. Identify the bracketed coefficient as resistance $R = \frac{m\ell}{ne^2\tau A} = \rho\frac{\ell}{A}$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [temperature-dependence, conductivity, resistivity, metals]
- **Source:** Dependence of Conductivity on Material and Temperature

**Front:**
When the temperature of a metallic conductor increases, how do the average relaxation time $\tau$, conductivity $\sigma$, and resistivity $\rho$ change? Explain briefly.

**Hint:**
Higher temperature increases thermal vibration of lattice ions, causing more frequent electron collisions.

**Solution:**
**Answer:**
1. Increased lattice vibrations increase collision frequency, causing relaxation time $\tau$ to decrease.
2. From $\sigma = \frac{ne^2\tau}{m}$, conductivity $\sigma$ decreases while resistivity $\rho = \frac{1}{\sigma}$ increases.

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, flowcharts, temperature, relaxation-time]
- **Source:** Dependence of Conductivity on Material and Temperature

**Asset:** assets/electron-drift-velocity.webp

**Front:**
Referring to the thermal-lattice interaction model and electron drift, trace the sequence of events when temperature $T$ rises in a metallic conductor.

**Hint:**
Follow the causal chain from thermal agitation to collision frequency, relaxation time, and final transport properties.

**Solution:**
**Answer:**
1. Temperature $T$ increases $\rightarrow$ lattice ions vibrate more vigorously.
2. Free-electron collision frequency increases $\rightarrow$ relaxation time $\tau$ decreases.
3. Reduced $\tau$ lowers drift velocity $v_d$, decreases conductivity $\sigma$, and increases resistivity $\rho$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [non-uniform-conductor, current-conservation, drift-velocity]
- **Source:** Worked Example 1: Non-Uniform Conductor ($A_1 > A_2$)

**Front:**
A steady current flows through a metallic conductor of non-uniform cross-section where $A_1 > A_2$. Compare the current $i$, current density $J$, and drift velocity $v_d$ at sections 1 and 2.

**Hint:**
Apply conservation of charge for steady current, then use $J = i/A$ and $v_d = J/(ne)$.

**Solution:**
**Answer:**
1. Current is conserved in steady state: $i_1 = i_2$.
2. Current density $J = \frac{i}{A}$ is larger in the narrower section: $J_1 < J_2$.
3. Drift velocity $v_d = \frac{J}{ne}$ is higher in the narrower section: $v_{d1} < v_{d2}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical, drift-speed, copper-wire, calculations]
- **Source:** Worked Example 2: Drift Speed in a Copper Wire

**Front:**
A copper wire of area $1.0\text{ mm}^2$ carries $1.34\text{ A}$. Given copper density $8990\text{ kg/m}^3$, atomic mass $63.5\text{ g/mol}$, and $n \approx 8.4 \times 10^{28}\text{ m}^{-3}$, calculate the free electron drift speed.

**Hint:**
Use the formula $v_d = \frac{I}{neA}$ with consistent SI units ($A = 10^{-6}\text{ m}^2$).

**Solution:**
**Answer:**
1. Identify given values: $I = 1.34\text{ A}$, $n = 8.4 \times 10^{28}\text{ m}^{-3}$, $e = 1.6 \times 10^{-19}\text{ C}$, $A = 10^{-6}\text{ m}^2$.
2. Compute $v_d = \frac{1.34}{(8.4 \times 10^{28})(1.6 \times 10^{-19})(10^{-6})} \approx 10^{-4}\text{ m/s}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometry, rectangular-block, resistance, dimensions]
- **Source:** Worked Example 3: Resistance of a Rectangular Conductor Along Different Faces

**Front:**
For a rectangular block of dimensions $a$, $b$, and $c$ and resistivity $\rho$, what is the resistance $R_{AB}$ when terminals are connected across opposite faces of area $ab$ separated by length $c$?

**Hint:**
Length $\ell$ is along the current flow direction, and $A$ is the face area perpendicular to the current.

**Solution:**
**Answer:**
1. Current travels length $\ell = c$ through cross-sectional area $A = ab$.
2. Applying $R = \rho \frac{\ell}{A}$ gives $R_{AB} = \rho \frac{c}{ab}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [geometry, anisotropy, resistance, rectangular-block]
- **Source:** Worked Example 3: Resistance of a Rectangular Conductor Along Different Faces

**Front:**
How do the resistances $R_{AB}$, $R_{CD}$ (length $b$, area $ac$), and $R_{EF}$ (length $a$, area $bc$) compare for a rectangular block of uniform resistivity $\rho$?

**Hint:**
Write out $R = \rho \frac{\ell}{A}$ for each pair of opposite terminal faces.

**Solution:**
**Answer:**
1. $R_{AB} = \rho \frac{c}{ab}$ (length $c$, area $ab$).
2. $R_{CD} = \rho \frac{b}{ac}$ (length $b$, area $ac$).
3. $R_{EF} = \rho \frac{a}{bc}$ (length $a$, area $bc$).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, thermal-speed, drift-speed, misconceptions]
- **Source:** Common Mistakes and JEE Traps #1

**Front:**
Why is it incorrect to state that free electrons travel through a current-carrying wire at $10^6\text{ m/s}$?

**Hint:**
Distinguish between chaotic random motion and net directed transport.

**Solution:**
**Answer:**
1. $10^6\text{ m/s}$ is the average random thermal speed of electrons in thermodynamic equilibrium.
2. The net directed drift speed $v_d$ responsible for electric current is only about $10^{-4}\text{ m/s}$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, non-uniform-wire, current-density]
- **Source:** Common Mistakes and JEE Traps #2

**Front:**
What is the common misconception regarding current in a non-uniform wire, and what is the correct physical principle?

**Hint:**
Think about charge conservation in a stationary metallic conductor.

**Solution:**
**Answer:**
1. *Wrong:* Assuming current is smaller in the narrower cross-section.
2. *Right:* In steady state, current is strictly conserved ($i_1 = i_2$). Current density and drift velocity increase in the narrower region, but total current remains constant.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, iv-graphs, slope, resistance]
- **Source:** Common Mistakes and JEE Traps #3

**Front:**
On an $I$-$V$ characteristic graph (with $I$ on the vertical axis and $V$ on the horizontal axis), does a steeper curve represent a larger or smaller resistance? Explain.

**Hint:**
Check whether the slope represents resistance $R$ or conductance $\frac{1}{R}$.

**Solution:**
**Answer:**
1. On an $I$-$V$ graph, $\text{slope} = \frac{dI}{dV} = \frac{1}{R}$ (conductance).
2. A steeper curve has a larger slope, which corresponds to a **smaller** resistance $R$.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [mobility, drift-speed, electric-field]
- **Source:** Quick Formula Summary

**Front:**
How is electrical mobility $\mu$ defined in terms of drift speed $v_d$ and electric field $E$, and what is its microscopic formula in terms of $e$, $\tau$, and $m$?

**Hint:**
Mobility measures how swiftly charge carriers move per unit electric field.

**Solution:**
**Answer:**
1. Mobility is magnitude of drift speed per unit electric field: $\mu = \frac{v_d}{E}$.
2. Substituting $v_d = \frac{eE\tau}{m}$ gives the microscopic expression $\mu = \frac{e\tau}{m}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, series-wires, drift-velocity, carrier-density]
- **Source:** Quick Check #1 (Adapted from lesson quiz)

**Front:**
Two wires of identical radius $r$ in series have carrier densities $n_1 : n_2 = 1 : 4$. What is the ratio of their drift velocities $v_{d1} : v_{d2}$?

**Hint:**
Use $I = neAv_d$ where current $I$ and cross-sectional area $A$ are identical for series-connected wires.

**Solution:**
**Answer:**
1. In series, current $I$ and area $A$ are equal for both wires.
2. From $I = neAv_d$, we have $v_d \propto \frac{1}{n}$.
3. Therefore, $\frac{v_{d1}}{v_{d2}} = \frac{n_2}{n_1} = \frac{4}{1}$ ($4:1$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, dynamic-resistance, iv-curve, slope]
- **Source:** Quick Check #2 / Quiz #6 (Adapted)

**Front:**
For a non-ohmic device, points $a$, $b$, and $c$ on an $I$-$V$ graph have slopes $\frac{dI}{dV}$ ordered such that slope is minimum at $a$ and maximum at $c$. At which point is dynamic resistance maximum?

**Hint:**
Dynamic resistance is $R_{\text{dynamic}} = \frac{dV}{dI} = \frac{1}{\text{slope of } I\text{-}V \text{ curve}}$.

**Solution:**
**Answer:**
1. Dynamic resistance is the reciprocal of the $I$-$V$ graph slope: $R_{\text{dynamic}} = \frac{1}{\text{slope}}$.
2. Since the slope is minimum at point $a$, the dynamic resistance is maximum at point $a$.
