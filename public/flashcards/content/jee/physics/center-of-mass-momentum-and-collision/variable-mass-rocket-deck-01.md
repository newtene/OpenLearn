---
deckId: "jee-physics-center-of-mass-momentum-and-collision-variable-mass-rocket-deck-01"
lessonId: "jee-physics-center-of-mass-momentum-and-collision-variable-mass-rocket"
title: "Variable Mass Systems and Rocket Propulsion Deck 1"
subject: "Physics"
chapter: "Center of Mass Momentum and Collision"
description: "Core definitions, thrust force derivations, flat car sand loading/leaking models, and rocket motion equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** variable-mass, thrust-force, momentum
- **Source:** lesson-notes

**Front:** What is a variable-mass system in mechanics, and why does standard Newton's second law ($F = ma$) require modification when applied to such systems?
**Hint:** Think about what happens to total momentum when mass enters or leaves a body during motion.
**Solution:**
**Answer:**
1. A variable-mass system is one where mass continuously enters or leaves the main body during motion (e.g., a burning rocket or a sand-loading cart).
2. Standard $F = ma$ assumes constant mass $m$.
3. When mass enters or leaves, it carries momentum across the system boundary.
4. Applying momentum conservation requires adding a reactive **thrust force** term $\vec{F}_t = \vec{v}_{\text{rel}}\left(\frac{dm}{dt}\right)$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** thrust-force, relative-velocity, formula
- **Source:** lesson-notes

**Front:** Write the vector formula for the thrust force $\vec{F}_t$ exerted on a body experiencing mass transfer at rate $\frac{dm}{dt}$ with relative velocity $\vec{v}_{\text{rel}}$, and define each term.
**Hint:** The product of relative velocity and mass change rate gives the force vector.
**Solution:**
**Answer:**
1. Formula: $\vec{F}_t = \vec{v}_{\text{rel}}\left(\frac{dm}{dt}\right)$
2. $\vec{v}_{\text{rel}}$: Velocity of the transferred mass element relative to the main body.
3. $\frac{dm}{dt}$: Rate of change of the main body's mass ($\text{kg/s}$).
4. $\vec{F}_t$: Effective thrust force vector acting on the main body in Newtons ($\text{N}$).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** sign-convention, thrust-force, direction
- **Source:** lesson-notes

**Front:** What is the directional rule for the thrust force $\vec{F}_t$ when mass is (a) increasing vs. (b) decreasing for the main body?
**Hint:** Compare the direction of $\vec{F}_t$ relative to the relative velocity vector $\vec{v}_{\text{rel}}$ in both cases.
**Solution:**
**Answer:**
1. When mass is **increasing** (e.g., rain or sand falling onto a cart), $\vec{F}_t$ points **along $\vec{v}_{\text{rel}}$**.
2. When mass is **decreasing** (e.g., rocket ejecting gas or a leaking cart), $\vec{F}_t$ points **along $-\vec{v}_{\text{rel}}$** (opposite to $\vec{v}_{\text{rel}}$).
3. This ensures the correct reactive push or drag on the main body.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** momentum-conservation, derivation, thrust-force
- **Source:** lesson-notes

**Front:** Starting from conservation of momentum for an isolated system over time interval $dt$, outline the derivation of the fundamental variable-mass equation $m\frac{d\vec{v}}{dt} = -\vec{v}_r\,dm$.
**Hint:** Equate total momentum at time $t$ to total momentum at time $t + dt$ for mass $m$ and ejected mass $dm$.
**Solution:**
**Answer:**
1. Initial momentum at time $t$: $\vec{P}_i = m\vec{v}$.
2. Final momentum at $t+dt$: $(m-dm)(\vec{v}+d\vec{v}) + dm(\vec{v}+\vec{v}_r)$.
3. Equating $\vec{P}_i = \vec{P}_f$, expanding, and dropping second-order infinitesimal $dm\,d\vec{v}$: $m\,d\vec{v} = -\vec{v}_r\,dm$.
4. Dividing by $dt$ yields $m\frac{d\vec{v}}{dt} = \vec{v}_r\left(-\frac{dm}{dt}\right)$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** four-step-method, problem-solving, variable-mass
- **Source:** lesson-notes

**Front:** State the four-step systematic procedure for solving any variable-mass mechanics problem correctly.
**Hint:** Think about external forces, thrust force direction, Newton's second law, and integration limits.
**Solution:**
**Answer:**
1. **Step 1:** List and apply all external forces acting on the main mass.
2. **Step 2:** Apply thrust force $\vec{F}_t$ with magnitude $\mu|\vec{v}_r|$, determining direction based on mass increase/decrease.
3. **Step 3:** Write Newton's second law for instantaneous mass: $\vec{F}_{\text{net}} = m(t)\frac{d\vec{v}}{dt}$.
4. **Step 4:** Integrate with proper initial and final limits to find velocity $v(t)$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** flat-car, sand-loading, velocity
- **Source:** lesson-notes

**Front:** A flat car of mass $m_0$ starts from rest under a constant horizontal force $F$ while sand falls vertically onto it at rate $\mu\text{ kg/s}$ from a stationary hopper. What is the velocity $v(t)$ of the flat car?
**Hint:** Integrate $(m_0 + \mu t)\frac{dv}{dt} = F - \mu v$ with $v(0) = 0$.
**Solution:**
**Answer:**
1. Instantaneous mass: $m = m_0 + \mu t$.
2. Net horizontal force: $F_{\text{net}} = F - \mu v$.
3. Differential equation: $(m_0 + \mu t)\frac{dv}{dt} = F - \mu v$.
4. Integrated velocity: $v = \frac{Ft}{m_0 + \mu t}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** flat-car, sand-loading, acceleration
- **Source:** lesson-notes

**Front:** For the flat car of mass $m_0$ collecting sand from a stationary hopper at rate $\mu$ under constant force $F$, what is the instantaneous acceleration $a(t)$?
**Hint:** Differentiate $v = \frac{Ft}{m_0 + \mu t}$ with respect to $t$, or use $a = \frac{F - \mu v}{m}$.
**Solution:**
**Answer:**
1. Net force divided by instantaneous mass: $a = \frac{F - \mu v}{m}$.
2. Substitute $v = \frac{Ft}{m_0 + \mu t}$ and $m = m_0 + \mu t$.
3. Simplify numerator: $F(m_0 + \mu t) - F\mu t = Fm_0$.
4. Resulting acceleration: $a = \frac{Fm_0}{(m_0 + \mu t)^2}$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** leaking-cart, thrust-force, zero-relative-velocity
- **Source:** lesson-notes

**Front:** A cart loaded with sand moves on a smooth floor under a constant horizontal force $F$. Sand leaks out vertically through a hole in the bottom at rate $\mu\text{ kg/s}$. What is the magnitude of the thrust force $F_t$ on the cart?
**Hint:** Consider the horizontal velocity of the leaking sand relative to the cart at the moment it drops.
**Solution:**
**Answer:**
1. Leaking sand falls vertically through the bottom.
2. Its horizontal velocity matches the cart's instantaneous velocity at that moment.
3. Therefore, horizontal relative velocity $v_r = 0$.
4. Thrust force: $F_t = v_r\frac{dm}{dt} = 0$.

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** leaking-cart, acceleration, velocity
- **Source:** lesson-notes

**Front:** For the leaking cart of initial mass $m_0$ moving under constant force $F$ with sand leaking out at rate $\mu$, what are the acceleration $a(t)$ and velocity $v(t)$ at time $t$?
**Hint:** Since $F_t = 0$, net force is simply $F$ and mass is $m_0 - \mu t$.
**Solution:**
**Answer:**
1. Instantaneous mass: $m = m_0 - \mu t$.
2. Equation of motion: $(m_0 - \mu t)\frac{dv}{dt} = F$.
3. Acceleration: $a = \frac{F}{m_0 - \mu t}$.
4. Integrated velocity: $v = \frac{F}{\mu}\ln\left(\frac{m_0}{m_0 - \mu t}\right)$.

## Card 10
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** hopper-cart, leaking-cart, comparison
- **Source:** lesson-notes

**Front:** Contrast the acceleration behavior of (a) a flat car collecting sand from a stationary hopper versus (b) a cart losing sand through a bottom hole, both under a constant pulling force $F$.
**Hint:** Look at how the denominator of the acceleration formula evolves over time in both cases.
**Solution:**
**Answer:**
1. **Sand-loading flat car:** $a = \frac{Fm_0}{(m_0 + \mu t)^2}$. As time increases, mass increases, so acceleration **decreases** monotonically to zero.
2. **Leaking cart:** $a = \frac{F}{m_0 - \mu t}$. As time increases, mass decreases, so acceleration **increases** as the cart gets lighter.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** rocket-propulsion, thrust-force, gravity
- **Source:** lesson-notes

**Front:** What are the two primary forces acting vertically on a rocket launching upward from a planet's surface?
**Hint:** One is generated by the engine, and the other is due to planetary attraction.
**Solution:**
**Answer:**
1. **Upward Thrust Force ($F_t$):** Generated by high-speed exhaust gas ejection: $F_t = v_r\left(-\frac{dm}{dt}\right)$.
2. **Downward Weight ($W$):** Gravitational force on the instantaneous rocket mass: $W = mg$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** rocket-equation, acceleration, motion
- **Source:** lesson-notes

**Front:** Write the differential equation for the upward vertical acceleration $\frac{dv}{dt}$ of a rocket operating in a uniform gravitational field $g$.
**Hint:** Net force equals upward thrust minus downward weight, divided by instantaneous mass $m$.
**Solution:**
**Answer:**
1. Net upward force: $F_{\text{net}} = v_r\left(-\frac{dm}{dt}\right) - mg$.
2. Divide by instantaneous mass $m$:
$$
\frac{dv}{dt} = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g
$$
3. Here $v_r$ is exhaust speed and $-\frac{dm}{dt}$ is the burn rate.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** rocket-equation, Tsiolkovsky, integration
- **Source:** lesson-notes

**Front:** Integrate the rocket equation of motion in a uniform gravitational field from initial state $(u, m_0, 0)$ to $(v, m, t)$ to derive Tsiolkovsky's rocket velocity equation.
**Hint:** Separate variables $dv$, $\frac{dm}{m}$, and $dt$, then integrate across respective limits.
**Solution:**
**Answer:**
1. Start with $dv = \frac{v_r}{m}(-dm) - g\,dt$.
2. Integrate across limits: $\int_u^v dv = -v_r \int_{m_0}^m \frac{dm}{m} - g\int_0^t dt$.
3. Evaluate integrals: $v - u = -v_r[\ln m]_{m_0}^m - gt$.
4. Result: $v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)$.

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** tsiolkovsky, gravity-free, space
- **Source:** lesson-notes

**Front:** What simplifies the Tsiolkovsky rocket equation when the rocket operates in gravity-free space ($g = 0$) and starts from rest ($u = 0$)?
**Hint:** Set $g = 0$ and $u = 0$ in the general rocket velocity formula.
**Solution:**
**Answer:**
1. General equation: $v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)$.
2. Setting $u = 0$ and $g = 0$:
$$
v = v_r\ln\left(\frac{m_0}{m}\right)
$$
3. This is the classic ideal Tsiolkovsky rocket equation.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, variable-mass, ground-frame
- **Source:** lesson-notes

**Front:** Why is it incorrect to write $F = \frac{d(mv)}{dt} = m\frac{dv}{dt} + v\frac{dm}{dt}$ in the ground reference frame for a rocket or leaking cart?
**Hint:** Think about what velocity $v$ is used for the ejected/leaking mass in the ground frame.
**Solution:**
**Answer:**
1. Expanding $\frac{d(mv)}{dt}$ assumes the ejected mass $dm$ leaves with zero velocity in the ground frame.
2. For a rocket, exhaust gases are ejected backward at speed $v_r$ relative to the rocket, not the ground.
3. For a leaking cart, leaking sand has the cart's velocity $v$ in the ground frame.
4. Always use relative velocity $\vec{v}_r$ with respect to the body: $\vec{F}_{\text{net}} = m\frac{d\vec{v}}{dt}$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, rocket-acceleration, instantaneous-mass
- **Source:** lesson-notes

**Front:** A student calculates a rocket's acceleration at time $t$ using $a = \frac{v_r}{m_0}\left(-\frac{dm}{dt}\right) - g$. What is the error in this expression?
**Hint:** Does the total mass of the rocket stay constant at $m_0$ as fuel burns?
**Solution:**
**Answer:**
1. The mass of the rocket decreases continuously as fuel burns.
2. Using initial mass $m_0$ instead of instantaneous mass $m(t)$ underestimates the acceleration.
3. Correct formula uses instantaneous mass $m$: $a = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g$.
4. Rocket acceleration increases as fuel burns and $m$ decreases.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** diagram, rocket-thrust, momentum-derivation
- **Source:** lesson-notes

**Front:** Describe the physical setup shown in standard variable-mass derivation schematics before and after time interval $dt$.
**Hint:** Consider mass and velocity components of the main body and ejected mass element.
**Solution:**
**Answer:**
1. **Before ($t$):** Main body has mass $m$ and velocity $\vec{v}$.
2. **After ($t+dt$):** Main body mass becomes $(m - dm)$ with velocity $(\vec{v} + d\vec{v})$.
3. **Ejected element:** Mass $dm$ ejected with relative velocity $\vec{v}_r$, giving ground velocity $(\vec{v} + \vec{v}_r)$.
4. Total momentum is conserved between these two states.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** rocket-burnout, natural-logarithm, mass-ratio
- **Source:** lesson-notes

**Front:** A rocket in gravity-free space starts from rest with exhaust speed $v_r = 2\text{ km/s}$. What mass ratio $\frac{m_0}{m}$ is required for the rocket to reach a final speed equal to the exhaust speed $v_r$?
**Hint:** Set $v = v_r$ in $v = v_r\ln\left(\frac{m_0}{m}\right)$.
**Solution:**
**Answer:**
1. Equation: $v = v_r\ln\left(\frac{m_0}{m}\right)$.
2. Set $v = v_r$: $v_r = v_r\ln\left(\frac{m_0}{m}\right) \implies \ln\left(\frac{m_0}{m}\right) = 1$.
3. Exponentiate: $\frac{m_0}{m} = e^1 = e \approx 2.718$.
4. The initial mass must be $e$ times the final mass.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** mass-increase, mass-decrease, thrust-comparison
- **Source:** lesson-notes

**Front:** Compare the physical effect of mass addition (e.g., sand falling onto a cart) versus mass ejection (e.g., rocket expelling gas) on the acceleration of the main body.
**Hint:** Think about whether mass addition acts as an effective resistive drag force or an accelerating thrust.
**Solution:**
**Answer:**
1. **Mass addition (hopper):** Incoming mass has lower velocity than the moving cart, requiring force to accelerate it; creates a backward thrust force $\mu v$ acting as a drag.
2. **Mass ejection (rocket):** Expelling mass at high speed creates a forward reaction thrust force $\left(-\frac{dm}{dt}\right)v_r$ pushing the body forward.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-question, numerical, flat-car
- **Source:** lesson-notes

**Front:** A flat car of mass $m_0 = 10\text{ kg}$ starts from rest under a constant horizontal force $F = 20\text{ N}$ while sand falls vertically onto it at $\mu = 2\text{ kg/s}$. What is its velocity at $t = 5\text{ s}$?
**Hint:** Use the flat car velocity formula $v = \frac{Ft}{m_0 + \mu t}$.
**Solution:**
**Answer:**
1. Formula: $v = \frac{Ft}{m_0 + \mu t}$.
2. Substitute values: $F = 20$, $t = 5$, $m_0 = 10$, $\mu = 2$.
3. Numerator: $20 \times 5 = 100$.
4. Denominator: $10 + 2 \times 5 = 20$.
5. Velocity: $v = \frac{100}{20} = 5\text{ m/s}$.
