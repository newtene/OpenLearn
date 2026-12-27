---
deckId: "jee-physics-center-of-mass-momentum-and-collision-impulse-momentum-theorem-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-impulse-momentum-theorem"
title: "Impulse and Impulse-Momentum Theorem Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Core definitions, integral expressions, graphical interpretations, and average force applications of impulse and momentum theorem."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [impulse, momentum, kinematics]
- **Source:** lesson notes section 2

**Front:** What physical quantity does the time integral of a net force $\int_{t_1}^{t_2} \vec{F} \, dt$ represent?
**Hint:** Think about the combined effect of force acting over a duration of time.
**Solution:**
**Answer:**
1. The integral defines the **impulse** ($\vec{I}$) delivered by the force over the time interval.
2. It measures the total accumulated push or pull over time.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [impulse, momentum, vector-calculus]
- **Source:** lesson notes section 2

**Front:** Write the mathematical relation linking impulse $\vec{I}$ to linear momentum using Newton's second law.
**Hint:** Substitute $\vec{F} = m \frac{d\vec{v}}{dt}$ into the time integral definition.
**Solution:**
**Answer:**
1. Start with $\vec{I} = \int_{t_1}^{t_2} m \frac{d\vec{v}}{dt} dt$.
2. Integrate with respect to velocity to obtain $\vec{I} = m(\vec{v}_2 - \vec{v}_1) = \Delta \vec{P}$.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dimensions, units, impulse]
- **Source:** lesson notes section 3

**Front:** What are the SI unit and dimensional formula of impulse?
**Hint:** Impulse has the same units and dimensions as linear momentum ($mv$).
**Solution:**
**Answer:**
1. SI Unit: $\text{kg m/s}$ (or $\text{N s}$).
2. Dimensional formula: $[M L T^{-1}]$.

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vector-properties, impulse, momentum]
- **Source:** lesson notes section 3

**Front:** In what direction does the impulse vector $\vec{I}$ always point relative to initial and final velocities?
**Hint:** Impulse equals change in momentum ($\Delta \vec{P}$).
**Solution:**
**Answer:**
1. Impulse points strictly along the direction of the **change in momentum** ($\Delta \vec{P} = \vec{P}_f - \vec{P}_i$).
2. It does not necessarily point along $\vec{v}_i$ or $\vec{v}_f$.

## Card 5
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphical-analysis, force-time-graph, impulse]
- **Source:** lesson notes section 3
- **Asset:** assets/average-force-and-impulse.webp

**Front:** What geometrical feature of a force versus time ($F\text{-}t$) graph represents the magnitude of impulse delivered?
**Hint:** Consider definite integration $\int F \, dt$ graphically.
**Solution:**
**Answer:**
1. The magnitude of impulse equals the **area under the force-time ($F\text{-}t$) graph** between the given time limits.
2. $\text{Area} = \int_{t_1}^{t_2} F \, dt = P_{t_2} - P_{t_1}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [average-force, impulse, time-interval]
- **Source:** lesson notes section 3

**Front:** How is the equivalent constant average force $\vec{F}_{\text{av}}$ related to impulse $\vec{I}$ and time interval $\Delta t$?
**Hint:** Replace the varying force with a constant average over $\Delta t = t_2 - t_1$.
**Solution:**
**Answer:**
1. $\vec{I} = \int_{t_1}^{t_2} \vec{F} \, dt = \vec{F}_{\text{av}} \int_{t_1}^{t_2} dt$.
2. Therefore, $\vec{F}_{\text{av}} = \frac{\vec{I}}{\Delta t} = \frac{\Delta \vec{P}}{\Delta t}$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [machine-gun, force, momentum]
- **Source:** lesson notes Example 1

**Front:** A machine gun fires $n$ bullets per second, each of mass $m$ and speed $u$. What is the average recoil force exerted on the gun?
**Hint:** Multiply the momentum change per bullet by the number of bullets per second.
**Solution:**
**Answer:**
1. Momentum of each bullet is $mu$.
2. Rate of change of momentum for $n$ bullets per second is $F_{\text{av}} = \frac{\Delta P}{\Delta t} = nmu$.

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [conceptual-trap, properties, impulse]
- **Source:** lesson notes section 3

**Front:** True or False: Impulse is an intrinsic physical property stored within a particle, similar to its mass or kinetic energy.
**Hint:** Check whether impulse depends on the interaction with external forces.
**Solution:**
**Answer:**
1. **False.**
2. Impulse is **not** an intrinsic property of a particle; it is a measure of the action of an external force changing the particle's momentum.

## Card 9
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [instantaneous-impulse, brief-contact, collisions]
- **Source:** lesson notes section 4

**Front:** Why can we treat position as essentially unchanged during an instantaneous impact or collision?
**Hint:** Consider the duration $\Delta t \to 0$ and displacement $v \Delta t$.
**Solution:**
**Answer:**
1. Because the contact time $\Delta t$ is extremely small, the displacement $\Delta x = v \Delta t$ during the collision is negligible.
2. The particle's position remains virtually unchanged immediately before and after impact.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, impulse-momentum, newton-laws]
- **Source:** lesson notes section 2

**Front:** Derive the impulse-momentum theorem starting from the time integral of force $\vec{F} = \frac{d\vec{P}}{dt}$.
**Hint:** Substitute rate of momentum into $\int \vec{F} \, dt$ and evaluate the definite integral.
**Solution:**
**Answer:**
1. Write $\vec{I} = \int_{t_1}^{t_2} \frac{d\vec{P}}{dt} dt$.
2. Change variables to momentum: $\vec{I} = \int_{\vec{P}_i}^{\vec{P}_f} d\vec{P}$.
3. Evaluate to get $\vec{I} = \vec{P}_f - \vec{P}_i = \Delta \vec{P}$.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [variable-force, area, integration]
- **Source:** lesson notes section 3

**Front:** If a force varies as $F(t) = 3t^2 + 2t$ from $t = 0$ to $t = 2\text{ s}$, express the formula for the delivered impulse.
**Hint:** Evaluate the definite integral $\int_{0}^{2} (3t^2 + 2t) dt$.
**Solution:**
**Answer:**
1. $I = \int_{0}^{2} (3t^2 + 2t) dt$.
2. Antiderivative is $\left[ t^3 + t^2 \right]_0^2$.
3. $I = (2^3 + 2^2) - (0) = 8 + 4 = 12\text{ N s}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cricket, safety, time-interval]
- **Source:** lesson notes section 1

**Front:** Why does a fielder pull their hands backward while catching a fast cricket ball?
**Hint:** Relate average force to contact time interval $\Delta t$ for a fixed momentum change $\Delta P$.
**Solution:**
**Answer:**
1. The required momentum change $\Delta P$ is fixed.
2. Pulling hands back increases the impact time $\Delta t$, thereby reducing the average force $\vec{F}_{\text{av}} = \frac{\Delta P}{\Delta t}$ on the hands.

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [units, dimensions, impulse-momentum]
- **Source:** lesson notes section 3

**Front:** Compare the SI units of impulse and work. Are they dimensionally equivalent?
**Hint:** Check dimensions $[M L T^{-1}]$ versus $[M L^2 T^{-2}]$.
**Solution:**
**Answer:**
1. Impulse unit: $\text{kg m/s}$ ($[M L T^{-1}]$).
2. Work unit: Joule or $\text{kg m}^2/\text{s}^2$ ($[M L^2 T^{-2}]$). They are **not** dimensionally equivalent.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, vector-direction, momentum-change]
- **Source:** lesson notes section 3

**Front:** A ball of mass $m$ hits a rigid wall perpendicularly with speed $u$ and rebounds with the same speed $u$. What is the magnitude of the impulse delivered by the wall?
**Hint:** Careful with vector subtraction: $\vec{I} = \vec{P}_f - \vec{P}_i$.
**Solution:**
**Answer:**
1. Take incoming velocity as $+u$ and outgoing as $-u$.
2. $\Delta P = m(-u) - m(u) = -2mu$.
3. Magnitude of impulse is $|\vec{I}| = 2mu$.

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, average-force, variable-force]
- **Source:** lesson notes section 3

**Front:** Prove that the average force over a time interval $\Delta t$ satisfies $\vec{F}_{\text{av}} \Delta t = \int_{t_1}^{t_2} \vec{F} \, dt$.
**Hint:** Use the Mean Value Theorem for integrals.
**Solution:**
**Answer:**
1. By definition of average value of a function over $\Delta t$, $\vec{F}_{\text{av}} = \frac{1}{\Delta t} \int_{t_1}^{t_2} \vec{F} \, dt$.
2. Multiplying both sides by $\Delta t$ yields $\vec{F}_{\text{av}} \Delta t = \int_{t_1}^{t_2} \vec{F} \, dt$.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [impulse-theorem, multi-force, resultant]
- **Source:** lesson notes section 2

**Front:** In a multi-force system, what specific force must be integrated over time to find the net change in momentum?
**Hint:** Think about vector superposition of forces.
**Solution:**
**Answer:**
1. The **resultant (net) force** $\vec{F}_{\text{Res}}$ acting on the body.
2. $\int \vec{F}_{\text{Res}} dt = \Delta \vec{P}$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [automotive, safety, air-bags]
- **Source:** lesson notes section 1

**Front:** How do automobile airbags protect passengers during a head-on collision based on the impulse-momentum theorem?
**Hint:** Consider collision duration and peak force experienced by the occupant.
**Solution:**
**Answer:**
1. The airbag increases the stopping time $\Delta t$ for the passenger's momentum to reach zero.
2. A larger $\Delta t$ drastically decreases the peak average impact force on the occupant, preventing severe injury.

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, numerical, force-time]
- **Source:** corresponding quiz question imp-4

**Front:** A net force acts on a $2\text{ kg}$ block initially at rest from $t = 0$ to $t = 4\text{ s}$. If the area under the $F\text{-}t$ graph is $24\text{ N s}$, find its final speed.
**Hint:** Equate area to impulse $I = \Delta P = m(v - 0)$.
**Solution:**
**Answer:**
1. $I = 24\text{ N s} = m v = 2 v$.
2. Solving for $v$ gives $v = \frac{24}{2} = 12\text{ m/s}$.

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derivative, units, dimensions]
- **Source:** corresponding quiz question imp-1

**Front:** What are the correct dimensions and SI unit for impulse derived from $\int \vec{F} dt$?
**Hint:** Force dimensions are $[M L T^{-2}]$ multiplied by time $[T]$.
**Solution:**
**Answer:**
1. $[M L T^{-2}] \times [T] = [M L T^{-1}]$.
2. SI unit is $\text{kg m/s}$ (Option A).

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [water-jet, surface, force]
- **Source:** lesson notes section 3

**Front:** A water jet of cross-sectional area $A$ and density $\rho$ strikes a wall normally with speed $v$ and stops dead. What average force is exerted on the wall?
**Hint:** Find mass striking per second $\frac{dm}{dt} = \rho A v$ and momentum change per second.
**Solution:**
**Answer:**
1. Mass per second hitting the wall is $\frac{dm}{dt} = \rho A v$.
2. Force $F = v \frac{dm}{dt} = \rho A v^2$.
