---
deckId: "jee-physics-work-power-energy-power-and-efficiency-deck-01"
lessonId: "jee-physics-work-power-energy-power-and-efficiency"
title: "Power and Efficiency: Fundamentals, Rates, and Units"
subject: "Physics"
chapter: "Work Power Energy"
description: "Core definitions, average vs instantaneous power, scalar nature, units, dimensions, and graphical interpretations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [power, definitions, fundamentals]
- **Source:** lesson notes ("Defining Power: Average vs. Instantaneous")

**Front:**
What physical quantity does **power** measure in mechanics, and how does it differ fundamentally from work done?

**Hint:**
Think about a light car and a heavy truck climbing the same hill and doing the same amount of work against gravity.

**Solution:**
**Answer:**
1. Power measures the **rate** at which work is done or energy is transferred/converted per unit time.
2. While work ($W$) measures the total cumulative energy transferred over a displacement, power ($P$) measures how fast that energy transfer occurs.
3. Two systems can perform the exact same total work, but the one with higher power completes it in less time.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [power, average-power, kinematics]
- **Source:** lesson notes ("Average Power")

**Front:**
How is **average power** ($P_{\text{av}}$) defined mathematically over a finite time interval $\Delta t = t_2 - t_1$?

**Hint:**
It is the ratio of total macroscopic work done to the corresponding elapsed time interval.

**Solution:**
**Answer:**
1. Average power is defined as the total work done $\Delta W$ divided by the time interval $\Delta t$ in which it is done:
$$P_{\text{av}} = \frac{\Delta W}{\Delta t} = \frac{W_2 - W_1}{t_2 - t_1}$$
2. It applies to any macroscopic energy transfer process, whether mechanical, electrical, or thermal.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [power, instantaneous-power, vectors]
- **Source:** lesson notes ("Instantaneous Power and the Dot Product")

**Front:**
Write the formula for **instantaneous power** in terms of force $\vec{F}$ and instantaneous velocity $\vec{v}$, and state whether power is scalar or vector.

**Hint:**
It involves a vector dot product between force and velocity.

**Solution:**
**Answer:**
1. Instantaneous power is defined as the scalar dot product of force and velocity:
$$P = \frac{dW}{dt} = \vec{F} \cdot \vec{v} = F v \cos\theta$$
where $\theta$ is the angle between $\vec{F}$ and $\vec{v}$.
2. Power is a **scalar quantity** because it is the dot product of two vectors.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power, work, calculus, derivation]
- **Source:** lesson notes ("Instantaneous Power and the Dot Product")

**Front:**
Derive the relation $P = \vec{F} \cdot \vec{v}$ starting from the fundamental definition of instantaneous power $P = \frac{dW}{dt}$ and infinitesimal work $dW = \vec{F} \cdot d\vec{r}$.

**Hint:**
Substitute $dW$ into $P = \frac{dW}{dt}$ and recognize the derivative of displacement with respect to time.

**Solution:**
**Answer:**
1. Start with the definition: $P = \frac{dW}{dt}$.
2. Substitute the work done over an infinitesimal displacement $d\vec{r}$: $dW = \vec{F} \cdot d\vec{r}$.
3. Factor out the time derivative:
$$P = \frac{\vec{F} \cdot d\vec{r}}{dt} = \vec{F} \cdot \left(\frac{d\vec{r}}{dt}\right)$$
4. Since instantaneous velocity is $\vec{v} = \frac{d\vec{r}}{dt}$, we get $P = \vec{F} \cdot \vec{v}$.

---

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [power, dot-product, force-components]
- **Source:** lesson notes ("Sign of Instantaneous Power")

**Front:**
What is the instantaneous power delivered by a force $\vec{F}$ that is **perpendicular** ($\theta = 90^\circ$) to the velocity $\vec{v}$ of a particle at that instant? Give a classic physical example.

**Hint:**
Evaluate $\cos(90^\circ)$ in the formula $P = F v \cos\theta$.

**Solution:**
**Answer:**
1. The instantaneous power is zero ($P = F v \cos 90^\circ = 0$).
2. **Physical example:** Centripetal force acting on a particle in uniform circular motion is always perpendicular to its tangential velocity, so centripetal force does zero work and delivers zero power.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [power, sign-convention, work-energy]
- **Source:** lesson notes ("Sign of Instantaneous Power")

**Front:**
Under what condition on the angle $\theta$ between force $\vec{F}$ and velocity $\vec{v}$ is the instantaneous power **positive**, and what does this signify physically?

**Hint:**
Consider acute angles where the force assists motion.

**Solution:**
**Answer:**
1. The power is positive when $0^\circ \le \theta < 90^\circ$ (acute angle), because $\cos\theta > 0$.
2. **Physical significance:** The force has a component in the direction of motion, assisting the particle and increasing its kinetic energy (energy is supplied to the system).

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [power, sign-convention, friction]
- **Source:** lesson notes ("Sign of Instantaneous Power")

**Front:**
What is the sign of instantaneous power delivered by kinetic friction or air drag acting on a moving object, and why?

**Hint:**
Friction opposes the direction of motion.

**Solution:**
**Answer:**
1. The instantaneous power is **negative** ($P < 0$).
2. **Reason:** The friction force opposes the velocity vector, so the angle $\theta = 180^\circ$. Since $\cos(180^\circ) = -1$, the force removes mechanical energy from the system (dissipating it as heat).

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [units, dimensions, power]
- **Source:** lesson notes ("Units and Dimensions of Power")

**Front:**
What are the **dimensional formula** and SI unit of power? Express the SI unit in fundamental base units.

**Hint:**
Work divided by time, where work is force times displacement.

**Solution:**
**Answer:**
1. **Dimensions:** $[P] = \frac{[M^1 L^2 T^{-2}]}{[T]} = [M^1 L^2 T^{-3}]$.
2. **SI Unit:** Watt ($\text{W}$), defined as $1\text{ J/s}$ or $\text{kg} \cdot \text{m}^2 \cdot \text{s}^{-3}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [units, horsepower, conversion]
- **Source:** lesson notes ("Units and Dimensions of Power")

**Front:**
How is mechanical horsepower ($\text{hp}$) defined in terms of Watts, and what is its exact numerical conversion value?

**Hint:**
Often used for car engines and industrial motors; roughly 746 Watts.

**Solution:**
**Answer:**
1. $1\text{ mechanical horsepower} = 746\text{ W}$.
2. In engineering units, it is also equivalent to $550\text{ ft}\cdot\text{lb/s}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [power, average-vs-instantaneous, kinematics]
- **Source:** lesson notes ("Defining Power: Average vs. Instantaneous")

**Front:**
Compare **average power** and **instantaneous power** in terms of mathematical formulation and physical utility. When are they equal?

**Hint:**
One is a ratio over a time interval $\Delta t$, the other is a time derivative at $t$.

**Solution:**
**Answer:**
1. **Average Power:** $P_{\text{av}} = \frac{\Delta W}{\Delta t}$; measures overall rate over an extended time interval.
2. **Instantaneous Power:** $P = \frac{dW}{dt} = \vec{F} \cdot \vec{v}$; measures exact rate of energy transfer at a specific moment.
3. They are equal when the rate of doing work is constant throughout the time interval $\Delta t$.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [power, traps, dot-product, vector-angles]
- **Source:** lesson notes ("Instantaneous Power and the Dot Product")

**Front:**
**JEE Trap:** A student calculates instantaneous power using $P = F v$ whenever they know the magnitude of force and speed, regardless of the angle. When does this formula yield an incorrect answer?

**Hint:**
Check the full expansion of the dot product $\vec{F} \cdot \vec{v}$.

**Solution:**
**Answer:**
1. $P = F v$ is only valid when $\vec{F}$ and $\vec{v}$ are strictly parallel ($\theta = 0^\circ$, so $\cos 0^\circ = 1$).
2. If $\vec{F}$ and $\vec{v}$ make an angle $\theta$, the correct formula is $P = F v \cos\theta$. Ignoring $\cos\theta$ leads to errors on inclined planes or curvilinear paths.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [power, variable-mass, conveyor-belt, rocket]
- **Source:** lesson notes ("Power for Varying-Mass Systems")

**Front:**
Derive the expression for the power required to maintain a varying-mass system (like a rocket or conveyor belt) at a **constant velocity** $v$ when mass changes at rate $\frac{dm}{dt}$.

**Hint:**
Use Newton's second law in momentum form $F = \frac{d}{dt}(mv)$ with $\frac{dv}{dt} = 0$.

**Solution:**
**Answer:**
1. General Newton's second law: $F = \frac{d}{dt}(mv) = m\frac{dv}{dt} + v\frac{dm}{dt}$.
2. For constant velocity ($v = \text{constant}$), $\frac{dv}{dt} = 0$, so the required force is $F = v\frac{dm}{dt}$.
3. Power required at constant velocity $v$ is $P = F v = \left(v\frac{dm}{dt}\right)v = v^2 \frac{dm}{dt}$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [power, graphs, work-time, p-t-graph]
- **Source:** lesson notes ("Graphical Analysis of Power and Work")

**Front:**
In a **Power versus time ($P$-$t$)** graph, what geometrical property represents the total work done $W$ between time $t_1$ and $t_2$?

**Hint:**
Integration of power with respect to time ($W = \int P \, dt$).

**Solution:**
**Answer:**
- **Asset:** assets/dot-product-projection.webp
1. The total work done is given by the **area under the $P$-$t$ curve** between $t_1$ and $t_2$:
$$W = \int_{t_1}^{t_2} P \, dt$$
2. (Note: The diagram illustrates force-velocity dot product geometry; graphically, time integration of power yields accumulated work).

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [power, graphs, work-time-graph, slope]
- **Source:** lesson notes ("Graphical Analysis of Power and Work")

**Front:**
On a **Work versus time ($W$-$t$)** graph, what does the slope of the tangent at any point represent, and what does the slope of the secant line between two points represent?

**Hint:**
First derivative $\frac{dW}{dt}$ vs average ratio $\frac{\Delta W}{\Delta t}$.

**Solution:**
**Answer:**
1. **Slope of the tangent** ($\frac{dW}{dt} = \tan\theta$) at any instant represents the **instantaneous power** at that time.
2. **Slope of the secant line** ($\frac{\Delta W}{\Delta t}$) between two points represents the **average power** over that time interval.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [efficiency, machines, energy-conversion]
- **Source:** lesson notes ("Efficiency of a Machine")

**Front:**
Define the **efficiency** ($\eta$) of a machine in terms of energy and power. Can efficiency ever be $100\%$ ($1.0$) in a real machine?

**Hint:**
Ratio of useful output to total input. Think about friction and heat losses.

**Solution:**
**Answer:**
1. Efficiency is defined as the ratio of useful work done (or output power) to total energy input (or input power):
$$\eta = \frac{\text{Work done}}{\text{Energy input}} = \frac{\text{Output power}}{\text{Input power}}$$
2. **No**, real machines always experience friction and dissipative losses, so efficiency is always strictly less than $100\%$ ($\eta < 1$).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [power, efficiency, input-output, traps]
- **Source:** lesson notes ("Efficiency of a Machine")

**Front:**
**JEE Trap:** A student mixes up input power and output power when calculating efficiency, writing $\eta = \frac{\text{Input}}{\text{Output}}$. Why is this physically impossible for any real motor or pump?

**Hint:**
Can a machine produce more useful work than the energy supplied to it?

**Solution:**
**Answer:**
1. Writing $\eta = \frac{\text{Input}}{\text{Output}}$ would yield efficiencies greater than $100\%$ ($\eta > 1$) for real machines where output is less than input.
2. This violates conservation of energy (creating energy from nothing). Correct efficiency is always $\eta = \frac{\text{Output}}{\text{Input}} \le 1$.

---

## Card 17
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [power, scalar, properties]
- **Source:** lesson notes ("Units and Dimensions of Power")

**Front:**
Is power a vector or a scalar? Explain why based on its mathematical definition.

**Hint:**
Dot product of two vectors.

**Solution:**
**Answer:**
1. Power is a **scalar quantity**.
2. It is defined as the scalar dot product of two vectors (force $\vec{F}$ and velocity $\vec{v}$). The dot product of two vectors always yields a scalar (a real number with units, having magnitude but no direction).

---

## Card 18
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power, kinematics, work-energy]
- **Source:** lesson notes ("Progressive Worked Examples")

**Front:**
For a constant force $F$ accelerating a body of mass $m$ from rest along a straight line, how does the instantaneous power delivered by $F$ vary with time $t$?

**Hint:**
Use $v = at$ and $P = Fv$.

**Solution:**
**Answer:**
1. Velocity as a function of time from rest under constant acceleration $a = \frac{F}{m}$ is $v = at$.
2. Instantaneous power is $P = F v = F(at) = (Fa)t$.
3. Therefore, power increases **linearly with time** ($P \propto t$) when acceleration is constant.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [power, variable-force, position-time, calculus]
- **Source:** lesson notes ("Progressive Worked Examples")

**Front:**
A particle of mass $m$ moves such that its position $x$ is given by $x = t^3$. Find the instantaneous power delivered by the net force as a function of time $t$.

**Hint:**
Find velocity $v = \frac{dx}{dt}$, acceleration $a = \frac{dv}{dt}$, net force $F = ma$, and power $P = Fv$.

**Solution:**
**Answer:**
1. Velocity $v = \frac{dx}{dt} = 3t^2$.
2. Acceleration $a = \frac{dv}{dt} = 6t$.
3. Net force $F = ma = m(6t) = 6mt$.
4. Instantaneous power $P = Fv = (6mt)(3t^2) = 18 m t^3$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [power, quiz, review]
- **Source:** lesson notes and quiz pool

**Front:**
**Self-Test Quiz Question:** A water pump with $50\%$ efficiency delivers water at an output power of $2000\text{ W}$. What is the input power supplied to the pump?

**Hint:**
Use $\eta = \frac{P_{\text{out}}}{P_{\text{in}}}$ with $\eta = 0.50$.

**Solution:**
**Answer:**
1. Given $\eta = 0.50$ and $P_{\text{out}} = 2000\text{ W}$.
2. Formula: $\eta = \frac{P_{\text{out}}}{P_{\text{in}}} \implies P_{\text{in}} = \frac{P_{\text{out}}}{\eta}$.
3. Calculation: $P_{\text{in}} = \frac{2000}{0.50} = 4000\text{ W} = 4\text{ kW}$.
4. **Correct Option:** $4\text{ kW}$ (Option C in quiz).
