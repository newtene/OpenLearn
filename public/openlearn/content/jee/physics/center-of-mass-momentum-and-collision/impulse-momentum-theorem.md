## Introduction

Have you ever wondered why a cricketer pulls their hands backward while catching a fast-moving ball, or why a car has airbags that inflate during a crash? In both situations, the momentum of a moving object changes dramatically in a very short span of time. Simply knowing the force at one instant is not enough what really determines the change in motion is the combined effect of **force** and **the time for which it acts**.

Think of pushing a stalled bicycle: a gentle push sustained for several seconds can get it moving just as fast as a sharp, brief shove. That combined "push over time" is what physicists call **impulse**.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Linear momentum ($\vec{P} = m\vec{v}$) and Newton's Second Law ($\vec{F} = \frac{d\vec{P}}{dt}$)
- Basic vector addition and subtraction
- Definite integration as the area under a curve

---

## Definition of Impulse

When a force acts on an object, it changes the object's velocity and therefore its momentum. To measure the total effect of a force acting over a specific time interval, we define **impulse**.

![Diagram showing a ball striking a wall and rebounding with a change in momentum vector](assets/wall-momentum-change.webp)
*Figure: Vector representation of a ball rebounding off a wall, illustrating how the impulse equals the vector difference between the final and initial momentum.*

The impulse $\vec{I}$ of a force $\vec{F}$ acting on a body for the time interval from $t = t_1$ to $t = t_2$ is defined as:

$$
\vec{I} = \int_{t_1}^{t_2} \vec{F} \, dt
$$

Using Newton's Second Law for a body of constant mass $m$, where $\vec{F} = m\frac{d\vec{v}}{dt}$, we can substitute into the integral:

$$
\vec{I} = \int_{t_1}^{t_2} m \frac{d\vec{v}}{dt} \, dt = \int_{\vec{v}_1}^{\vec{v}_2} m \, d\vec{v}
$$

Evaluating this integral gives:

$$
\vec{I} = m(\vec{v}_2 - \vec{v}_1) = \vec{P}_f - \vec{P}_i = \Delta \vec{P}
$$

Here, $\vec{v}_1$ and $\vec{v}_2$ are the velocities at times $t_1$ and $t_2$, and $\Delta \vec{P}$ is the change in linear momentum due to the force.

### The Impulse-Momentum Theorem

If multiple forces act on a body simultaneously, we consider the resultant (net) force $\vec{F}_{\text{Res}}$. Integrating the resultant force over the time interval gives the **Impulse-Momentum Theorem**:

$$
\vec{I}_{\text{Res}} = \int_{t_1}^{t_2} \vec{F}_{\text{Res}} \, dt = \Delta \vec{P}_{\text{Res}}
$$

In words: **the net impulse delivered to a body during any time interval equals the net change in its linear momentum during that interval.**

---

## Properties of Impulse and the Force-Time Graph

Because impulse connects force, time, and momentum, it has several key properties that you will use repeatedly when solving mechanics problems:

![Force versus time graphs comparing a pulsed collision force with an equivalent constant average force](assets/average-force-and-impulse.webp)
*Figure: Force versus time plots comparing the impulse from a brief, varying impact force (top) with an equivalent constant average force over the same duration (bottom).*

1. **Vector Quantity:** Impulse has both magnitude and direction.
2. **Dimensions:** Since impulse equals change in momentum ($mv$), its dimensions are $[M L T^{-1}]$.
3. **SI Unit:** $\text{kg m/s}$ (also written as $\text{N s}$).
4. **Direction:** Always points along the direction of the **change in momentum** ($\Delta \vec{P}$), not necessarily along the initial or final velocity.
5. **Area Under the $F\text{-}t$ Graph:** Just as the integral $\int_{t_1}^{t_2} F \, dt$ represents a geometric area, the magnitude of impulse applied to an object in a time interval from $t_1$ to $t_2$ equals the **area under the force-time ($F\text{-}t$) graph** in that same interval:

$$
\text{Area under } F\text{-}t \text{ graph} = P_{t_2} - P_{t_1}
$$

6. **Average Force Relation:** Often, a force varies rapidly during an interaction. We can replace the varying force with an equivalent constant **average force** $\vec{F}_{\text{av}}$ that produces the same impulse over the same duration $\Delta t = t_2 - t_1$:

$$
\vec{I} = \int_{t_1}^{t_2} \vec{F} \, dt = \vec{F}_{\text{av}} \int_{t_1}^{t_2} dt = \vec{F}_{\text{av}} \Delta t
$$

7. **Not an Intrinsic Property:** Impulse is **not** a property of a particle itself; rather, it is a measure of the degree to which an external force changes the momentum of the particle.

| Property | Description |
| :--- | :--- |
| Nature | Vector quantity |
| Dimensions | $[M L T^{-1}]$ |
| SI Unit | $\text{kg m/s}$ |
| Direction | Along $\Delta \vec{P}$ |
| Graphical Meaning | Area under $F\text{-}t$ curve ($P_{t_2} - P_{t_1}$) |
| Average Force Link | $\vec{I} = \vec{F}_{\text{av}} \Delta t$ |

---

## Instantaneous Impulse

There are many physical situations where a force acts for such an extraordinarily short time that the effect is practically **instantaneous** for example, a bat striking a cricket ball. During that brief contact, the force rises and falls rapidly, and neither the exact instantaneous force $\vec{F}(t)$ nor the exact contact duration $\Delta t$ is easy to measure.

However, we can still determine their product the impulse exactly by measuring the initial and final momenta of the object:

$$
\vec{I} = \int \vec{F} \, dt = \Delta \vec{P} = \vec{P}_f - \vec{P}_i
$$

Because the application time is very small, **very little motion (displacement) of the particle takes place during the impulse**. This allows us to treat the object's position as essentially unchanged just before and just after the impact.

---

## Impulsive vs. Non-Impulsive Forces

When analyzing a sudden event like a collision or a string jerking taut, we must decide which forces actually change the momentum during that tiny time interval and which ones can be safely ignored.

An **impulsive force** is a force of relatively higher magnitude acting for a relatively shorter time. It can change the momentum of a body by a finite amount in a very short time interval. Usually, **colliding forces are impulsive in nature**.

> **Important:** "Impulsive force" is a **relative term**. There is no sharp, universal boundary between an impulsive force and a non-impulsive force it depends on the magnitude of the force compared to other forces and the duration of the interaction.

### Rules for Classifying Forces

When solving collision and jerk problems, apply these classification rules:

```mermaid
flowchart TD
    A["Force acting during a short-duration event"] --> B{"Is it Gravity or a Spring Force?"}
    B -- "Yes" --> C["Always Non-Impulsive (ignore during collision)"]
    B -- "No (Normal, Tension, Friction)" --> D["Case-Dependent"]
    D --> E["Normal: Impulsive at colliding surfaces"]
    D --> F["Friction: Impulsive ONLY if the corresponding Normal is impulsive"]
    D --> G["Tension: Impulsive in taut string/rod jerks; always impulsive in a rod; always non-impulsive in a spring"]
```

Let us examine each rule in detail:

1. **Always Non-Impulsive:** **Gravitational force** and **spring force** are always non-impulsive. Because their magnitudes are finite (not extremely large), their impulse $\int F \, dt = F \Delta t$ approaches zero as $\Delta t \to 0$.
2. **Case-Dependent Forces:** **Normal force**, **tension**, and **friction** can be either impulsive or non-impulsive depending on the geometry and constraints of the system.
3. **Balancing Rule:** **An impulsive force can only be balanced by another impulsive force.** A finite non-impulsive force like $mg$ can never balance a huge impulsive normal or tension force.

### Case 1: Impulsive Normal

In a collision, the normal forces at the **surface of collision** are always impulsive.

![Diagram of two colliding rigid bodies with equal and opposite impulse vectors at the contact point](assets/line-of-impact-impulse.webp)
*Figure: Impulsive contact reaction between two colliding rigid bodies, showing equal and opposite normal impulse vectors acting at the point of collision.*

- If a small sphere falls vertically onto a larger sphere resting on a horizontal floor, the normal force $N_1$ between the two spheres is impulsive. Because $N_1$ has a vertical component pushing the larger sphere downward into the floor, the floor's normal reaction $N_2$ must also become **impulsive** to prevent the larger sphere from penetrating the floor.
- By contrast, if a ball collides horizontally or obliquely with a block resting on a smooth floor, the normal force at the collision surface is impulsive, while the vertical normal reaction from a surface may be impulsive or non-impulsive depending on whether an impulsive force pushes the body into that surface.

### Case 2: Impulsive Friction

If the normal force between two objects is **impulsive**, then the friction between the two surfaces will **also be impulsive** (since $f_{\text{max}} = \mu N$). Conversely, if a normal force is non-impulsive, the friction associated with it is also non-impulsive.

### Case 3: Impulsive Tensions

When a string jerks taut, equal and opposite tensions act suddenly at each end. Consequently, equal and opposite impulses act on the bodies attached to the string along the direction of the string.

- **One end fixed:** The impulse acting at the fixed end cannot change the momentum of the fixed support. However, the object at the free end undergoes a change in momentum along the direction of the string. Perpendicular to the string, no impulsive force acts, so the momentum in that perpendicular direction remains unchanged.
- **Both ends attached to movable objects:** Equal and opposite impulses act on the two objects, producing equal and opposite changes in momentum along the string. Therefore, the **total momentum of the two-body system remains constant**, even though each individual object's momentum changes along the string. Perpendicular to the string, no impulse acts and each particle's momentum remains unchanged.

> **Rod vs. Spring:** In the case of a **rod**, tension is always impulsive. In the case of a **spring**, tension is always non-impulsive.

---

## Progressive Worked Examples

### Example 1: Machine Gun Firing Bullets (Average Force)

**Problem:** The hero of a stunt film fires $50\text{ g}$ bullets from a machine gun, each at a speed of $1.0\text{ km/s}$. If he fires $20$ bullets in $4\text{ seconds}$, what average force does he exert against the machine gun during this period?

**Idea / Strategy:** Each bullet leaves with a fixed momentum, imparting an equal and opposite impulse to the gun. The average force needed to hold the gun steady equals the total change in momentum divided by the total time interval.

**Step 1: Convert all given values to SI units.**
- Mass of each bullet, $m = 50\text{ g} = 0.050\text{ kg}$
- Speed of each bullet, $u = 1.0\text{ km/s} = 1000\text{ m/s}$
- Number of bullets fired, $n = 20$
- Time interval, $\Delta t = 4\text{ s}$

**Step 2: Calculate the momentum of a single bullet.**

$$
P_{\text{bullet}} = m u = (0.050\text{ kg})(1000\text{ m/s}) = 50\text{ kg m/s}
$$

**Step 3: Find the rate of change of momentum of the gun.**
Each bullet imparts $50\text{ kg m/s}$ of momentum to the gun. For $n = 20$ bullets fired in time $t = 4\text{ s}$, the average force is:

$$
F_{\text{av}} = \frac{n m u}{t} = \frac{20 \times 0.050 \times 1000}{4} = 250\text{ N}
$$

**Answer:** In order to hold the gun, the hero must exert an average force of **$250\text{ N}$** against the gun.

---

### Example 2: Particle Striking a Pan Connected to a Block via Pulley

**Problem:** A block of mass $m$ and a pan of equal mass $m$ are connected by a string going over a smooth light pulley. Initially the system is at rest when a particle of mass $m$ falls on the pan and sticks to it. If the particle strikes the pan with a speed $v$, find the speed $V$ with which the system moves just after the collision.

![Schematic diagram of two masses suspended on opposite sides of a fixed pulley](assets/atwood-pulley-system.webp)
*Figure: Schematic of an Atwood pulley setup with two masses connected by an inextensible string over a smooth pulley, illustrating the coupled vertical motion.*

**Idea / Strategy:** During the short collision, gravity is non-impulsive and can be neglected. Both the normal impulse between the particle and pan ($J_1$) and the string tension impulse ($J_2$) are impulsive. Write the impulse-momentum equation ($\text{Impulse} = \Delta P$) separately for the particle, the pan, and the block.

**Step 1: Define the impulses and common final speed.**
Let:
- $V =$ speed of the particle, pan, and block just after the collision (pan and particle move downward, block moves upward).
- $J_1 =$ impulsive normal reaction between the particle and the pan.
- $J_2 =$ impulse imparted to the block and the pan by the string tension.

**Step 2: Apply Impulse = Change in Momentum to each body.**

For the **particle** (moving downward with initial speed $v$ and final speed $V$; upward impulse $J_1$ slows it down):

$$
J_1 = mv - mV \quad \text{--- (i)}
$$

For the **pan** (initially at rest, moves downward with speed $V$; pushed down by $J_1$ and pulled up by $J_2$):

$$
J_1 - J_2 = mV \quad \text{--- (ii)}
$$

For the **block** (initially at rest, moves upward with speed $V$; pulled up by $J_2$):

$$
J_2 = mV \quad \text{--- (iii)}
$$

**Step 3: Solve equations (i), (ii), and (iii).**
Substitute $J_2 = mV$ from (iii) into (ii):

$$
J_1 - mV = mV \implies J_1 = 2mV
$$

Now substitute $J_1 = 2mV$ into (i):

$$
2mV = mv - mV \implies 3mV = mv \implies V = \frac{v}{3}
$$

**Alternative Method (Conservation of Linear Momentum Along the String):**
Considering the particle, pan, and block as a single system along the string, the internal normal and tension impulses cancel out:

$$
mv = (m + m + m)V = 3mV \implies V = \frac{v}{3}
$$

**Answer:** The system moves with speed **$V = \frac{v}{3}$** just after the collision.

---

### Example 3: Bullet Embedding into One of Two Connected Blocks

**Problem:** Two identical blocks $A$ and $B$ (each of mass $m$), connected by a massless string, are placed on a frictionless horizontal plane. A bullet $C$ having the same mass $m$, moving with speed $u$, strikes block $B$ from behind and gets embedded into block $B$. Find:
(a) The velocity of $A$, $B$, and $C$ after collision.
(b) The impulse on $A$ due to tension in the string.
(c) The impulse on $C$ due to the normal force of collision.
(d) The impulse on $B$ due to the normal force of collision.

**Idea / Strategy:** Because the string is taut and inextensible, all three masses ($A$, $B$, and bullet $C$) move together with the same common velocity $v$ right after the impact. Use conservation of linear momentum for the whole system to find $v$, then apply the impulse-momentum theorem to each individual object to isolate the tension and normal impulses.

**Step 1: Find the common velocity $v$ after collision.**
Since there is no external horizontal force on the system ($A + B + C$), total linear momentum is conserved:

$$
m u = (m + m + m) v \implies v = \frac{u}{3}
$$

Thus, blocks $A$, $B$, and bullet $C$ all move with velocity **$v = \frac{u}{3}$**.

**Step 2: Find the impulse on $A$ due to tension in the string.**
Block $A$ starts from rest and reaches velocity $v = \frac{u}{3}$ solely due to the string tension $T$:

$$
\int T \, dt = \Delta P_A = m\left(\frac{u}{3} - 0\right) = \frac{mu}{3}
$$

**Step 3: Find the impulse on $C$ due to the normal force of collision.**
Bullet $C$ enters with velocity $u$ and slows down to $\frac{u}{3}$ due to the normal force $N$ exerted by block $B$:

$$
\int N \, dt = \Delta P_C = m\left(\frac{u}{3} - u\right) = -\frac{2mu}{3}
$$

(The negative sign indicates that the normal force on bullet $C$ acts opposite to its initial direction of motion.)

**Step 4: Find the impulse on $B$ due to the normal force of collision.**
Block $B$ starts from rest and reaches velocity $\frac{u}{3}$ under the forward normal force $N$ from $C$ and the backward tension $T$ from the string:

$$
\int (N - T) \, dt = \Delta P_B = m\left(\frac{u}{3} - 0\right) = \frac{mu}{3}
$$

Splitting the integral and substituting $\int T \, dt = \frac{mu}{3}$:

$$
\int N \, dt - \int T \, dt = \frac{mu}{3} \implies \int N \, dt = \frac{mu}{3} + \frac{mu}{3} = \frac{2mu}{3}
$$

Notice that the normal impulse on $B$ ($+\frac{2mu}{3}$) is equal in magnitude and opposite in direction to the normal impulse on $C$ ($-\frac{2mu}{3}$), as required by Newton's Third Law.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Impulse | $\vec{I} = \int_{t_1}^{t_2} \vec{F} \, dt = m(\vec{v}_2 - \vec{v}_1) = \Delta \vec{P}$ | Total effect of force over time; $\text{kg m/s}$ |
| Impulse-Momentum Theorem | $\vec{I}_{\text{Res}} = \int_{t_1}^{t_2} \vec{F}_{\text{Res}} \, dt = \Delta \vec{P}_{\text{Res}}$ | Net impulse equals net momentum change; $\text{kg m/s}$ |
| Average Force | $\vec{F}_{\text{av}} = \frac{\vec{I}}{\Delta t} = \frac{\Delta \vec{P}}{\Delta t}$ | Equivalent constant force over $\Delta t$; $\text{N}$ |
| Graphical Impulse | $\text{Area under } F\text{-}t \text{ graph} = P_{t_2} - P_{t_1}$ | Magnitude of impulse from $t_1$ to $t_2$; $\text{N s}$ |
| Machine Gun / Stream Force | $F_{\text{av}} = \frac{n m u}{t}$ | Average force for $n$ bullets of mass $m$, speed $u$ in time $t$; $\text{N}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Including gravity ($mg \Delta t$) in the impulse-momentum equation during a collision.
   **Right:** Gravitational force is always non-impulsive. Over the tiny collision interval $\Delta t \to 0$, its impulse $mg \Delta t \to 0$, so it must be ignored when balancing impulsive forces.

2. **Wrong:** Assuming the tension in a spring changes instantaneously during a collision, just like a string.
   **Right:** Spring force is always non-impulsive (a spring cannot change its length instantaneously, so $kx$ stays constant during the collision). Only a taut inextensible string or a rigid rod can exert an impulsive tension.

3. **Wrong:** Forgetting to subtract the string tension impulse when finding the normal collision impulse on an intermediate block (as in Example 3).
   **Right:** Always draw the free-body impulse diagram for the specific body: block $B$ experiences both the forward normal impulse $\int N \, dt$ and the backward tension impulse $\int T \, dt$, so $\int N \, dt - \int T \, dt = \Delta P_B$.

4. **Wrong:** Using scalar speeds instead of signed velocities when computing $\Delta \vec{P} = m(\vec{v}_2 - \vec{v}_1)$ during a rebound.
   **Right:** Impulse is a vector! If an object reverses direction, one velocity must carry a negative sign, making the change in momentum $m(v_2 - (-v_1)) = m(v_2 + v_1)$.

---

## Quick Check (Try It Yourself)

**Question 1:** A ball of mass $0.2\text{ kg}$ moving at $15\text{ m/s}$ is hit by a bat so that it reverses direction and moves at $25\text{ m/s}$. What is the magnitude of the impulse imparted by the bat?

<details>
<summary>Show Answer & Explanation</summary>

Taking the initial direction of motion as negative ($v_1 = -15\text{ m/s}$) and the final direction as positive ($v_2 = +25\text{ m/s}$):

$$
I = m(v_2 - v_1) = 0.2 \times (25 - (-15)) = 0.2 \times 40 = 8\text{ kg m/s}
$$

The magnitude of the impulse is **$8\text{ kg m/s}$** (or $8\text{ N s}$).

</details>

**Question 2:** During a collision between two spheres resting on a rough horizontal floor, which of the following forces is always non-impulsive?
(a) Normal force between the colliding spheres
(b) Gravitational force acting on the spheres
(c) Friction between the spheres if their normal force is impulsive

<details>
<summary>Show Answer & Explanation</summary>

The correct answer is **(b) Gravitational force acting on the spheres**. Gravitational force (and spring force) is always non-impulsive. At the colliding surfaces, the normal force is impulsive, and whenever the normal force between two objects is impulsive, the friction between them is also impulsive.

</details>

**Question 3:** In Example 2 (block of mass $m$ and pan of mass $m$ connected by a light string over a smooth pulley), suppose the block has mass $2m$ instead of $m$, while the pan and falling particle still have mass $m$ each. What is the speed $V$ of the system just after the particle (speed $v$) sticks to the pan?

<details>
<summary>Show Answer & Explanation</summary>

Applying $\text{Impulse} = \Delta P$ to each body:
- Particle: $J_1 = mv - mV$
- Pan: $J_1 - J_2 = mV$
- Block (mass $2m$): $J_2 = 2mV$

Adding the pan and block equations gives $J_1 = 3mV$. Substituting into the particle equation:

$$
3mV = mv - mV \implies 4mV = mv \implies V = \frac{v}{4}
$$

</details>

