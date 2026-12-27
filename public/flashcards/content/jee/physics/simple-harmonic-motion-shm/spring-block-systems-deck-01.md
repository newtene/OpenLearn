---
deckId: "jee-physics-simple-harmonic-motion-shm-spring-block-systems-deck-01"
lessonId: "jee-physics-simple-harmonic-motion-shm-spring-block-systems"
title: "Spring Block Systems Deck 1"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Covers fundamentals of horizontal and vertical spring-mass systems, equilibrium shifts, collisions, and spring cutting."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [spring-block, shm, fundamentals]
- **Source:** lesson notes

**Front:** What physical property defines the stiffness of an ideal spring, and what law relates its restoring force to displacement?

**Hint:** Think about Hooke's proportionality constant and the linear relationship between force and stretch.

**Solution:**
**Answer:** The stiffness is defined by the spring constant $k$ (measured in $\text{N/m}$). Hooke's law states that the restoring force is $F = -kx$, where $x$ is the displacement from the natural length position.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [shm, time-period, angular-frequency]
- **Source:** lesson notes

**Front:** What are the expressions for the angular frequency $\omega$ and time period $T$ of a block of mass $m$ attached to a single spring of constant $k$?

**Hint:** Derive from $a = -\frac{k}{m}x$ and compare with $a = -\omega^2 x$.

**Solution:**
**Answer:** 
1. Angular frequency: $\omega = \sqrt{\frac{k}{m}}$
2. Time period: $T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vertical-spring, equilibrium, gravity]
- **Source:** lesson notes

**Front:** In a vertical spring-mass system, how is the equilibrium extension $x_0$ related to mass $m$, gravity $g$, and spring constant $k$?

**Hint:** Balance downward gravitational force with upward spring force at mean position.

**Solution:**
**Answer:** 
1. At equilibrium, upward spring force balances weight: $kx_0 = mg$.
2. Solving for extension: $x_0 = \frac{mg}{k}$.
3. Net force for displacement $x$ from equilibrium gives $F_{\text{net}} = -kx$, proving SHM with the same $T$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [gravity-independence, vertical-spring]
- **Source:** lesson notes

**Front:** Why is the time period of a vertical spring-mass system independent of the acceleration due to gravity $g$?

**Hint:** Examine how constant gravitational terms behave when taking second derivatives or net force from equilibrium.

**Solution:**
**Answer:** 
1. Gravity only creates a constant downward force $mg$.
2. This constant force shifts the equilibrium position by $\frac{mg}{k}$ but cancels out when computing net restoring force from the new mean position.
3. Thus $T = 2\pi\sqrt{\frac{m}{k}}$ contains no $g$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [horizontal-vs-vertical, shm]
- **Source:** lesson notes

**Front:** How do the maximum velocity and maximum acceleration formulas differ between a horizontal and a vertical spring-mass system of identical $m$ and $k$?

**Hint:** Check whether equilibrium position coordinates affect velocity and acceleration amplitudes.

**Solution:**
**Answer:** 
1. They do not differ in formula form. Both have $v_{\max} = A\omega$ and $a_{\max} = A\omega^2$.
2. The only difference is that for the vertical system, displacement $x$ is measured from the stretched equilibrium position $\frac{mg}{k}$, not the natural length.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [gravity-effect, time-period, misconceptions]
- **Source:** lesson notes

**Front:** What is the common student mistake regarding the time period of a vertical spring-mass system on different planets, and what is the correct principle?

**Hint:** Do not confuse equilibrium position shift with frequency modification.

**Solution:**
**Answer:** 
1. **Trap:** Assuming a stronger gravitational field $g$ changes the oscillation period $T$.
2. **Correct Principle:** $T = 2\pi\sqrt{\frac{m}{k}}$ is independent of $g$. Only the equilibrium stretch $x_0 = \frac{mg}{k}$ changes with $g$.

---

## Card 7
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [horizontal-mass-spring, asset-reference]
- **Source:** lesson notes
- **Asset:** content/jee/physics/thermodynamics/assets/mass-on-spring-shm.webp

**Front:** What does the standard horizontal spring-mass system diagram illustrate regarding the natural length position (NLP)?

**Hint:** Look at the reference point where the spring is neither stretched nor compressed.

**Solution:**
**Answer:** 
1. The asset `content/jee/physics/thermodynamics/assets/mass-on-spring-shm.webp` illustrates a block of mass $m$ attached to a spring $k$ on a frictionless horizontal table.
2. The NLP marks zero displacement, from which elongation $x$ and restoring force $-kx$ are measured.

---

## Card 8
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [natural-length-position, equilibrium]
- **Source:** lesson notes

**Front:** What is the fundamental difference between the natural length position (NLP) and the mean (equilibrium) position in a vertical spring system?

**Hint:** Consider whether the spring is unstretched or supporting weight at that position.

**Solution:**
**Answer:** 
1. **NLP:** The position where the spring has zero extension ($x = 0$).
2. **Mean Position:** The static equilibrium point where upward spring force balances weight ($x_0 = \frac{mg}{k}$), which lies below the NLP.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [constant-force, equilibrium-shift]
- **Source:** lesson notes

**Front:** If a constant external force $F_0$ is applied horizontally to a spring-block system, by how much does the mean equilibrium position shift?

**Hint:** Set the spring restoring force equal to the applied constant force at equilibrium.

**Solution:**
**Answer:** 
1. Balance spring force with constant force: $kx_0 = F_0$.
2. Equilibrium shift: $x_0 = \frac{F_0}{k}$.
3. The time period $T = 2\pi\sqrt{\frac{m}{k}}$ remains entirely unchanged.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inclined-plane, spring-block]
- **Source:** lesson notes

**Front:** A block on a smooth inclined plane at angle $\theta$ is attached to an upper spring. What is its equilibrium extension down the incline?

**Hint:** Equate the component of gravity down the incline with the spring restoring force.

**Solution:**
**Answer:** 
1. Downward force along incline is $mg\sin\theta$.
2. Spring restoring force at equilibrium stretch $x_0$ is $kx_0$.
3. Setting them equal gives $x_0 = \frac{mg\sin\theta}{k}$, with $T = 2\pi\sqrt{\frac{m}{k}}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [accelerating-car, pseudo-force, shm]
- **Source:** lesson notes

**Front:** How does mounting a horizontal spring-mass system inside a car accelerating forward at $a$ affect its mean position and time period?

**Hint:** Consider the inertial frame vs. the non-inertial car frame and the pseudo-force $ma$.

**Solution:**
**Answer:** 
1. In the car's frame, a pseudo-force $ma$ acts backward.
2. The equilibrium position shifts backward by $x_0 = \frac{ma}{k}$.
3. The oscillation time period remains $T = 2\pi\sqrt{\frac{m}{k}}$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [velocity-doubled, amplitude-change]
- **Source:** lesson notes

**Front:** If a block oscillating in SHM with amplitude $A$ has its speed doubled by an impulse at displacement $X_0$, how is the new amplitude $A_{\text{new}}$ derived?

**Hint:** Use energy/velocity equation $v = \omega\sqrt{A^2 - x^2}$ before and after velocity doubling.

**Solution:**
**Answer:** 
1. Initial speed at $X_0$ is $V_0 = \omega\sqrt{A^2 - X_0^2}$.
2. New speed is $2V_0 = \omega\sqrt{A_{\text{new}}^2 - X_0^2}$.
3. Squaring and dividing equations yields $4(A^2 - X_0^2) = A_{\text{new}}^2 - X_0^2$, so $A_{\text{new}} = \sqrt{4A^2 - 3X_0^2}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [velocity-amplitude-relation]
- **Source:** lesson notes

**Front:** What formula gives the new amplitude $A_{\text{new}}$ when an oscillating block's speed is multiplied by a factor $n$ at displacement $X_0$?

**Hint:** Generalize the squaring technique from the velocity doubling derivation.

**Solution:**
**Answer:** 
1. Setting $nV_0 = \omega\sqrt{A_{\text{new}}^2 - X_0^2}$ and $V_0 = \omega\sqrt{A^2 - X_0^2}$.
2. Squaring ratio gives $n^2 = \frac{A_{\text{new}}^2 - X_0^2}{A^2 - X_0^2}$.
3. Solving for $A_{\text{new}}$: $A_{\text{new}} = \sqrt{n^2 A^2 - (n^2 - 1)X_0^2}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [collision-scenarios, momentum-conservation]
- **Source:** lesson notes

**Front:** Why is linear momentum conserved during an inelastic collision of a moving block with another block attached to a spring, whereas mechanical energy is not?

**Hint:** Consider the duration of the impact force vs. spring force impulse.

**Solution:**
**Answer:** 
1. The collision happens instantaneously, so external/spring forces provide negligible impulse compared to internal collision forces during contact.
2. Mechanical energy is not conserved because the inelastic collision converts kinetic energy into thermal energy and permanent deformation.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inelastic-collision, energy-loss]
- **Source:** lesson notes

**Front:** What is the common trap when computing the post-collision amplitude of a block that sticks to an identical block at maximum displacement vs. at the mean position?

**Hint:** Check whether spring potential energy is zero or non-zero at the instant of collision.

**Solution:**
**Answer:** 
1. **Trap:** Assuming total energy is conserved across the collision.
2. **Correct Approach:** Momentum is conserved during impact. At mean position, spring potential energy is zero so $E = \frac{1}{2}(2m)v_{\text{after}}^2$. At extreme displacement $X_0$, spring potential energy $\frac{1}{2}kX_0^2$ must be added to kinetic energy.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [friction, two-block-system, max-amplitude]
- **Source:** lesson notes

**Front:** For a two-block system (masses $M$ and $m$ on top with static friction $\mu$), what condition determines the maximum SHM amplitude $A_{\max}$ before slipping?

**Hint:** Equate the required acceleration force on the top block to maximum static friction $\mu mg$.

**Solution:**
**Answer:** 
1. Maximum acceleration of the combined system is $a_{\max} = \frac{kA_{\max}}{M + m}$.
2. Friction required on upper block is $f = m a_{\max} = \frac{mkA_{\max}}{M + m}$.
3. Setting $f = \mu mg$ yields $A_{\max} = \frac{\mu(M + m)g}{k}$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [free-fall, elevator, shm-amplitude]
- **Source:** lesson notes

**Front:** When a vertical spring-block system in an elevator undergoes free fall due to cable breakage, what is the new amplitude and mean position in the elevator's frame?

**Hint:** Consider the upward pseudo-force balancing gravity and the starting position from rest.

**Solution:**
**Answer:** 
1. Upward pseudo-force $mg$ cancels downward gravity $mg$.
2. The unstretched natural length position (NLP) becomes the new mean equilibrium position.
3. Since the block starts from rest at static stretch $\frac{mg}{k}$ from NLP, the new amplitude is $A = \frac{mg}{k}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [spring-cutting, length-dependence]
- **Source:** lesson notes

**Front:** How does the spring constant $k$ scale with natural length $l$ when a uniform spring is cut into pieces?

**Hint:** Think of coils sharing force; fewer coils mean a stiffer or softer spring?

**Solution:**
**Answer:** 
1. Spring constant is inversely proportional to natural length: $k \propto \frac{1}{l}$, or $kl = \text{constant}$.
2. Shorter springs have fewer coils sharing an applied stretch, making them stiffer (larger $k$).

---

## Card 19
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cutting-springs, stiffness]
- **Source:** lesson notes

**Front:** If a spring of force constant $k$ is cut into $n$ equal pieces, what is the spring constant of each individual piece?

**Hint:** Use $k_1 l_1 = k_2 l_2$ with $l_2 = l/n$.

**Solution:**
**Answer:** 
1. Since each piece has length $\frac{l}{n}$, inverse proportionality gives $k_{\text{piece}} = nk$.
2. For example, cutting into $4$ equal pieces multiplies the spring constant of each piece by $4$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, frequency-calculation]
- **Source:** lesson quiz

**Front:** A block of mass $200\text{ g}$ executes SHM attached to a horizontal spring of constant $80\text{ N/m}$. What is its oscillation time period?

**Hint:** Substitute $m = 0.2\text{ kg}$ and $k = 80\text{ N/m}$ into $T = 2\pi\sqrt{\frac{m}{k}}$.

**Solution:**
**Answer:** 
1. Substitute values: $T = 2\pi\sqrt{\frac{0.2}{80}} = 2\pi\sqrt{\frac{1}{400}}$.
2. Simplify square root: $2\pi \times 0.05 = 0.1\pi\text{ s}$.
3. **Answer:** $0.1\pi\text{ s}$.
