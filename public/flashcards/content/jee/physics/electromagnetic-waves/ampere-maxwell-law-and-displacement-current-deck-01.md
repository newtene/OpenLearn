---
deckId: "jee-physics-electromagnetic-waves-ampere-maxwell-law-and-displacement-current-deck-01"
lessonId: "jee-physics-electromagnetic-waves-ampere-maxwell-law-and-displacement-current"
title: "Ampere-Maxwell Law and Displacement Current - Deck 1"
subject: "Physics"
chapter: "Electromagnetic Waves"
description: "Comprehensive 20-card deck covering displacement current, Ampere-Maxwell law, capacitor continuity, and flux rate calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [displacement-current, electric-flux, basics]
- **Source:** lesson

**Front:** What is displacement current ($I_d$), and how does it differ fundamentally from conduction current?

**Hint:** Think about whether physical charges are moving or whether an electric field is changing.

**Solution:**
**Answer:** Displacement current is an effective current produced by a time-varying electric flux, whereas conduction current is the actual physical flow of free electric charges through a conductor.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [displacement-current, formula]
- **Source:** lesson

**Front:** State the exact formula for displacement current $I_d$ in terms of electric flux $\Phi_E$ and fundamental constants.

**Hint:** It involves permittivity of free space $\varepsilon_0$ and the time derivative of flux.

**Solution:**
**Answer:** $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$, where $\varepsilon_0$ is the permittivity of free space and $\frac{d\Phi_E}{dt}$ is the rate of change of electric flux.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [capacitor, displacement-current, derivation]
- **Source:** lesson

**Front:** Derive how the displacement current $I_d$ inside the gap of a charging parallel-plate capacitor equals the conduction current $I$ in the connecting wire.

**Hint:** Use $E = \frac{q}{\varepsilon_0 A}$, $\Phi_E = EA$, and take the time derivative.

**Solution:**
**Answer:** 
1. Electric field between plates: $E = \frac{q}{\varepsilon_0 A}$.
2. Electric flux: $\Phi_E = EA = \frac{q}{\varepsilon_0}$.
3. Differentiate with respect to time: $\frac{d\Phi_E}{dt} = \frac{1}{\varepsilon_0} \frac{dq}{dt}$.
4. Multiply by $\varepsilon_0$: $I_d = \varepsilon_0 \frac{d\Phi_E}{dt} = \frac{dq}{dt} = I$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [flux-calculation, numerical]
- **Source:** example-1

**Front:** The electric flux through a surface varies as $\Phi_E(t) = (5t^2 + 2t) \times 10^9\text{ N}\cdot\text{m}^2/\text{C}$. Find the displacement current at $t = 1\text{ s}$. ($\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2/\text{N}\cdot\text{m}^2$)

**Hint:** Differentiate $\Phi_E(t)$ to find $\frac{d\Phi_E}{dt}$, evaluate at $t = 1$, then multiply by $\varepsilon_0$.

**Solution:**
**Answer:**
1. Differentiate: $\frac{d\Phi_E}{dt} = (10t + 2) \times 10^9$.
2. At $t = 1\text{ s}$: $\frac{d\Phi_E}{dt} = 12 \times 10^9\text{ N}\cdot\text{m}^2/(\text{C}\cdot\text{s})$.
3. Compute $I_d = (8.85 \times 10^{-12})(12 \times 10^9) = 0.1062\text{ A}$ ($106.2\text{ mA}$).

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [conduction-current, displacement-current, comparison]
- **Source:** lesson

**Front:** Compare conduction current ($I$) and displacement current ($I_d$) regarding medium requirements and physical source.

**Hint:** Does displacement current need free charges or can it exist in a vacuum?

**Solution:**
**Answer:**
1. Conduction current requires a conducting medium with moving charges ($I = dq/dt$).
2. Displacement current arises from a time-varying electric flux ($\varepsilon_0 d\Phi_E/dt$) and can exist perfectly well in a vacuum (e.g., capacitor gap).

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ampere-maxwell-law, magnetic-field, consistency]
- **Source:** lesson

**Front:** What fundamental contradiction in original Ampere's circuital law led Maxwell to introduce displacement current?

**Hint:** Consider choosing a flat surface $S_1$ cutting a wire versus a bulging surface $S_2$ passing between capacitor plates.

**Solution:**
**Answer:** Original Ampere's law ($\oint \vec{B} \cdot d\vec{l} = \mu_0 I$) gave conflicting magnetic circulations for the same Amperian loop depending on whether a flat surface ($S_1$, $I \neq 0$) or bulging surface ($S_2$, $I = 0$) was chosen.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [ampere-maxwell-law, formula]
- **Source:** lesson

**Front:** State the complete Ampere-Maxwell law equation and define each term.

**Hint:** It combines conduction current and displacement current inside $\mu_0$.

**Solution:**
**Answer:** $\oint \vec{B} \cdot d\vec{l} = \mu_0(I + I_d) = \mu_0\left(I + \varepsilon_0 \frac{d\Phi_E}{dt}\right)$, where $I$ is conduction current and $I_d$ is displacement current.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [magnetic-field, capacitor, radius]
- **Source:** example-2

**Front:** For a charging circular parallel-plate capacitor of radius $R$ carrying steady current $I$, what is the magnetic field $B$ at a radial distance $r < R$ from the axis?

**Hint:** Use an Amperian loop of radius $r < R$ and scale the enclosed displacement current by $\frac{r^2}{R^2}$.

**Solution:**
**Answer:**
1. Enclosed displacement current: $I_{d,\text{enc}} = I \frac{r^2}{R^2}$.
2. Apply Ampere-Maxwell law: $B(2\pi r) = \mu_0 I \frac{r^2}{R^2}$.
3. Solve for $B$: $B = \frac{\mu_0 I r}{2\pi R^2}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [ac-source, displacement-current, derivation]
- **Source:** example-3

**Front:** Derive the maximum displacement current $I_{d,\max}$ for a parallel-plate capacitor of area $A$ connected to an AC voltage source where $E(t) = E_0 \sin(\omega t)$.

**Hint:** Write $\Phi_E(t) = E_0 A \sin(\omega t)$, differentiate with respect to time, and find the peak amplitude.

**Solution:**
**Answer:**
1. Flux: $\Phi_E(t) = E(t)A = E_0 A \sin(\omega t)$.
2. Displacement current: $I_d(t) = \varepsilon_0 \frac{d\Phi_E}{dt} = \varepsilon_0 E_0 A \omega \cos(\omega t)$.
3. Maximum value (when $\cos = 1$): $I_{d,\max} = \varepsilon_0 E_0 A \omega$.

---

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, conceptual-trap]
- **Source:** lesson

**Front:** **JEE Trap:** A student claims that a very large, constant electric field $E = 10^6\text{ V/m}$ inside a capacitor produces a massive displacement current. Explain why this is incorrect.

**Hint:** Look at whether displacement current depends on the magnitude of the field or its time derivative.

**Solution:**
**Answer:** Incorrect. Displacement current depends on the **time derivative** $\frac{d\Phi_E}{dt}$, not the field magnitude. For a constant electric field, $\frac{d\Phi_E}{dt} = 0$, so $I_d = 0$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [surfaces, Amperian-loop, capacitor]
- **Source:** lesson
- **Asset:** assets/displacement-current-surfaces.webp

**Front:** Referring to the charging capacitor setup with surfaces $S_1$ and $S_2$, explain how surface $S_2$ resolves the Ampere's law paradox.

**Hint:** Surface $S_2$ lies between the plates where $I = 0$ but electric flux changes with time.

**Solution:**
**Answer:** Surface $S_2$ has zero conduction current ($I = 0$) but experiences a changing electric flux ($\frac{d\Phi_E}{dt} \neq 0$). Adding the displacement current term $\varepsilon_0 \frac{d\Phi_E}{dt}$ ensures the calculated magnetic circulation matches surface $S_1$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [numerical, flux-rate]
- **Source:** quick-check-3

**Front:** The electric flux through a surface increases uniformly at $2.0 \times 10^{11}\text{ N}\cdot\text{m}^2/(\text{C}\cdot\text{s})$. Calculate the displacement current $I_d$. ($\varepsilon_0 = 8.85 \times 10^{-12}\text{ C}^2/\text{N}\cdot\text{m}^2$)

**Hint:** Directly multiply $\varepsilon_0$ by $\frac{d\Phi_E}{dt}$.

**Solution:**
**Answer:**
1. Formula: $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$.
2. Substitute values: $I_d = (8.85 \times 10^{-12}\text{ C}^2/\text{N}\cdot\text{m}^2) \times (2.0 \times 10^{11}\text{ N}\cdot\text{m}^2/\text{C}\cdot\text{s})$.
3. Result: $I_d = 1.77\text{ A}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [JEE-trap, radius-scaling, magnetic-field]
- **Source:** lesson

**Front:** **JEE Trap:** When calculating the magnetic field *inside* a circular capacitor ($r < R$), a student uses $B(2\pi r) = \mu_0 I$ with the total wire current $I$. Why is this wrong?

**Hint:** Consider how much electric flux passes through an Amperian loop of radius $r$ compared to the total plate radius $R$.

**Solution:**
**Answer:** Wrong. The Amperian loop of radius $r < R$ only encloses a fraction of the total displacement current, specifically $\frac{r^2}{R^2} I$. The correct equation is $B(2\pi r) = \mu_0 I \frac{r^2}{R^2}$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [MCQ-style, formula-check]
- **Source:** quiz-1

**Front:** Which of the following expressions correctly defines displacement current in terms of electric flux?
(A) $\varepsilon_0 \frac{d\Phi_E}{dt}$
(B) $\mu_0 \frac{d\Phi_E}{dt}$
(C) $\frac{1}{\varepsilon_0} \frac{d\Phi_E}{dt}$
(D) $\varepsilon_0 \Phi_E$

**Hint:** Recall the constant $\varepsilon_0$ and the rate of change of flux.

**Solution:**
**Answer:** (A) $\varepsilon_0 \frac{d\Phi_E}{dt}$. The displacement current is directly proportional to the time rate of change of electric flux scaled by $\varepsilon_0$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [voltage-source, AC, displacement-current]
- **Source:** example-6-quiz

**Front:** A parallel-plate capacitor (area $A$, separation $d$) has voltage $V(t) = V_0 \sin(\omega t)$. What is the displacement current $I_d(t)$?

**Hint:** Find $E(t) = \frac{V(t)}{d}$, flux $\Phi_E = E(t)A$, then differentiate with respect to time.

**Solution:**
**Answer:**
1. Electric field: $E(t) = \frac{V_0}{d} \sin(\omega t)$.
2. Flux: $\Phi_E(t) = \frac{A V_0}{d} \sin(\omega t)$.
3. Displacement current: $I_d(t) = \varepsilon_0 \frac{d\Phi_E}{dt} = \frac{\varepsilon_0 A V_0 \omega}{d} \cos(\omega t)$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [magnetic-production, currents]
- **Source:** lesson

**Front:** Do conduction current and displacement current both produce magnetic fields according to Maxwell's equations? Explain.

**Hint:** Look at the right-hand side of the Ampere-Maxwell law.

**Solution:**
**Answer:** Yes, both act as sources of the magnetic field. In the Ampere-Maxwell law ($\oint \vec{B} \cdot d\vec{l} = \mu_0(I + I_d)$), both $I$ and $I_d$ appear additively inside the parentheses.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [steady-electric-flux, quick-check]
- **Source:** quick-check-1

**Front:** What is the displacement current across a fixed surface where a uniform electric field of $10^5\text{ V/m}$ passes through an area of $0.5\text{ m}^2$ without changing in time?

**Hint:** Check whether $\frac{d\Phi_E}{dt}$ is non-zero.

**Solution:**
**Answer:** $0\text{ A}$. Since the electric field and area are constant in time, $\frac{d\Phi_E}{dt} = 0$, yielding zero displacement current.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [maxwell-equations, symmetry]
- **Source:** lesson

**Front:** How does the introduction of displacement current complete the symmetry between electricity and magnetism in Maxwell's equations?

**Hint:** Faraday's law showed changing magnetic flux creates an electric field; what does Ampere-Maxwell law show?

**Solution:**
**Answer:** Faraday's law showed a changing magnetic flux induces an electric field ($\oint \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt}$); the Ampere-Maxwell law completes the symmetry by showing a changing electric flux induces a magnetic field.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [continuity, capacitor-plates]
- **Source:** lesson
- **Asset:** assets/current-continuity-capacitor.webp

**Front:** Explain how current continuity is maintained across a charging capacitor circuit using conduction and displacement currents.

**Hint:** Conduction current flows in the wires, while displacement current bridges the gap between plates.

**Solution:**
**Answer:** Conduction current $I$ flows through the connecting wires up to the capacitor plates, and exactly equals the displacement current $I_d = \varepsilon_0 \frac{d\Phi_E}{dt}$ bridging the gap between the plates.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [advanced-MCQ, calculation]
- **Source:** example-5-quiz

**Front:** For a circular parallel-plate capacitor of radius $R$ charged by steady current $I$, what is the magnitude of magnetic field $B$ at $r = R/2$?
(A) $\frac{\mu_0 I}{\pi R}$
(B) $\frac{\mu_0 I}{2\pi R}$
(C) $\frac{\mu_0 I}{4\pi R}$
(D) $\frac{\mu_0 I}{8\pi R}$

**Hint:** Use $B(2\pi r) = \mu_0 I \frac{r^2}{R^2}$ and substitute $r = R/2$.

**Solution:**
**Answer:** (C) $\frac{\mu_0 I}{4\pi R}$. Enclosed current is $I(R/2)^2/R^2 = I/4$. Then $B(2\pi(R/2)) = \mu_0 I/4 \implies B = \frac{\mu_0 I}{4\pi R}$.
