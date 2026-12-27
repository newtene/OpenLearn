## Introduction

Every time you push open a door, lift a backpack, or watch an apple fall from a tree, you are observing forces at work. In physics, understanding **force** is the starting point for explaining why objects stay still, speed up, slow down, or change direction.

Think of a game of tug-of-war or sliding a heavy box across the floor. Whether it is a direct contact push or an invisible pull from Earth's gravity, every interaction in the universe from galaxies orbiting each other to protons bound inside an atomic nucleus boils down to just **four fundamental forces**.

Before starting this lesson, you only need basic familiarity with:
- Mass, length, and time as fundamental physical quantities
- The idea of a vector (a quantity with both magnitude and direction)

---

## What Is Force?

Before writing any equation, think about what it takes to move a stationary football or stop a rolling bicycle: you must either **pull** or **push** it.

- A **force** is a pull or push that changes, or tends to change, the state of rest, uniform motion, or direction of motion of any object.
- Force is an **interaction** between the object and the source providing the pull or push.
- Force is a **vector quantity**, meaning it has both magnitude and direction.

### Units of Force

Because force depends on mass, length, and time, its units are built from the base units of each measurement system:

| System | Unit Name | Equivalent Base Units |
|---|---|---|
| **MKS (SI)** | Newton ($\text{N}$) | $\text{kg}\cdot\text{m/s}^2$ |
| **CGS** | dyne | $\text{g}\cdot\text{cm/s}^2$ |

To see how the Newton and the dyne relate, convert $1\text{ kg}$ to grams and $1\text{ m}$ to centimeters:

$$
1\text{ N} = 1\text{ kg}\cdot\text{m/s}^2 = (10^3\text{ g}) \times (10^2\text{ cm})/\text{s}^2 = 10^5\text{ g}\cdot\text{cm/s}^2 = 10^5\text{ dyne}
$$

### Kilogram Force ($\text{kgf}$)

In everyday life, people often express force in terms of how heavy a $1\text{ kg}$ mass feels. **Kilogram force ($\text{kgf}$)** is defined as the force with which the Earth attracts a $1\text{ kg}$ body towards its centre:

$$
\text{kgf} = \frac{\text{Force in Newton}}{g} \quad (g = 9.8\text{ m/s}^2)
$$

Thus, a force of $9.8\text{ N}$ equals $1\text{ kgf}$.

### Dimensional Formula of Force

Using the base dimensions of mass ($M$), length ($L$), and time ($T$) from the MKS unit $\text{kg}\cdot\text{m/s}^2$, the **dimensional formula** of force is:

$$
[F] = [MLT^{-2}]
$$

---

## The Four Fundamental Forces

All forces observed in nature such as muscular force, tension, friction, elastic force, weight, electric, magnetic, and nuclear forces can be explained in terms of just **four basic interactions**.

### Gravitational Force

Any two particles in the universe attract each other simply because they have mass. The **gravitational force** between two particles of masses $m_1$ and $m_2$ is:

![Diagram showing two point masses attracting each other along the line joining them](assets/universal-gravitation.webp)
*Figure: Gravitational attraction between two masses acts along the line joining them, directed towards each other.*

$$
\vec{F} = -G \frac{m_1 m_2}{r^3} \vec{r}
$$

where:
- $\vec{r}$ is the position vector of the test particle $T$ (mass $m_2$) with respect to the source particle $S$ (mass $m_1$).
- $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$ is the **universal gravitational constant**.
- The negative sign shows that the force is directed opposite to $\vec{r}$ (pointing back towards the source particle $S$).

Key properties of gravitational force:
1. It is the **weakest** fundamental force and is **always attractive**.
2. It is a **long-range force**, acting between any two particles at any distance in the universe.
3. It is **independent of the nature of the medium** between the particles.

### Electromagnetic Force

When particles carry electric charge, they exert **electromagnetic force** on one another. Unlike gravity, electric charges can have opposite or identical signs, which gives this force a much richer behavior:

1. It can be **attractive or repulsive**.
2. It is a **long-range force**.
3. It **depends on the nature of the medium** between the charged particles.
4. **Origin of macroscopic contact forces:** All macroscopic forces (except gravity) that we experience as a push, pull, or contact such as tension in a rope, friction, normal reaction, muscular force, and the force in a deformed spring are **electromagnetic forces**. They are macroscopic manifestations of electromagnetic attractions and repulsions between atoms and molecules.

### Nuclear Force

Inside an atomic nucleus, positively charged protons are packed tightly together and repel each other strongly via the electromagnetic force. The **nuclear force** is what holds nucleons (neutrons and protons) together inside the nucleus despite that large electric repulsion:
- It is the **strongest** fundamental force.
- It acts only within the nucleus, over a **very small distance**.
- Radioactivity, nuclear fission, and nuclear fusion occur due to an unbalancing of nuclear forces.

### Weak Force

The **weak force** acts between any two elementary particles. Under its action, a neutron can change into a proton while emitting an electron and a particle called an antineutrino. Its range is **very small** much smaller than the size of a proton or a neutron.

### Relative Strength Comparison

For two protons separated by a distance of $1\text{ Fermi}$ ($10^{-15}\text{ m}$), the relative strengths of the four fundamental forces are:

$$
F_N : F_{EM} : F_W : F_G = 1 : 10^{-2} : 10^{-7} : 10^{-38}
$$

| Fundamental Force | Relative Strength (at $1\text{ Fermi}$) | Range | Nature | Medium Dependence |
|---|---|---|---|---|
| **Nuclear Force ($F_N$)** | $1$ | Very short (within nucleus) | Attractive (binds nucleons) | Short-range nuclear |
| **Electromagnetic Force ($F_{EM}$)** | $10^{-2}$ | Long range | Attractive or repulsive | Depends on medium |
| **Weak Force ($F_W$)** | $10^{-7}$ | Much smaller than proton/neutron | Acts between elementary particles | Short-range subatomic |
| **Gravitational Force ($F_G$)** | $10^{-38}$ | Long range | Always attractive | Independent of medium |

---

## Classification of Forces on the Basis of Contact

In mechanics, it is practical to group forces by whether two objects need to touch for the force to act:

```mermaid
flowchart TD
    A["Forces in Mechanics"] --> B["Field Forces (Act at a distance)"]
    A --> C["Contact Forces (Short-range atomic/molecular interactions)"]
    B --> B1["Gravitational Force"]
    B --> B2["Electromagnetic Force"]
    C --> C1["Normal Force (N)"]
    C --> C2["Frictional Force (f)"]
```

- **Field Force:** A force that acts on an object at a distance through the interaction of the object with the field produced by another object (e.g., gravitational force, electromagnetic force).
- **Contact Force:** Forces transmitted between bodies by short-range atomic and molecular interactions when two objects come into contact (e.g., normal force, frictional force).

---

## Standard Forces in Mechanics

### Weight ($mg$)

**Weight** is the force experienced by a body due to gravity. Near the Earth's surface, the gravitational pull on a body of mass $m$ is:

$$
F = \frac{G \times (\text{mass of the Earth}) \times m}{(\text{radius of the Earth})^2} = mg
$$

where $g = \frac{G M_e}{R_e^2}$ is the acceleration due to gravity near Earth's surface ($g \approx 9.81\text{ m/s}^2 \approx 10\text{ m/s}^2 \approx \pi^2\text{ m/s}^2 \approx 32\text{ ft/s}^2$). Weight always acts **towards the centre of the Earth**.

### Normal Force ($N$)

When one surface presses against another, electromagnetic repulsion between surface atoms resists interpenetration. The **normal force ($N$)** is the component of the contact force **perpendicular to the contact surface**:
- It measures how strongly the surfaces in contact are pressed against each other.
- It is an **electromagnetic force**.
- It is a **dependent force** it only comes into play when one surface presses the other.

![Diagram of a block on an inclined plane showing weight downward and normal force perpendicular to the surface](assets/normal-force-incline.webp)
*Figure: A block on an inclined plane experiences weight vertically downward and a normal force perpendicular to the inclined surface.*

---

## Worked Examples

### Example 1: Converting Units and Expressing Force in $\text{kgf}$

**Idea / Strategy:** Use $1\text{ N} = 10^5\text{ dyne}$ to convert between MKS and CGS units, and divide the force in Newtons by $g = 9.8\text{ m/s}^2$ to express it in $\text{kgf}$.

A force of $49\text{ N}$ acts on a block. Express this force in (a) dynes, and (b) kilogram force ($\text{kgf}$).

**Step 1: Convert Newtons to dynes.**
Since $1\text{ N} = 10^5\text{ dyne}$:

$$
F = 49\text{ N} = 49 \times 10^5\text{ dyne} = 4.9 \times 10^6\text{ dyne}
$$

**Step 2: Convert Newtons to $\text{kgf}$.**
Using $\text{kgf} = \frac{\text{Force in Newton}}{g}$ with $g = 9.8\text{ m/s}^2$:

$$
F = \frac{49}{9.8}\text{ kgf} = 5\text{ kgf}
$$

---

### Example 2: Gravitational Force on a Falling Apple Near Earth's Surface

**Idea / Strategy:** Start with the universal gravitational force between the Earth (mass $M_e$, radius $R_e$) and an apple of mass $m$ at height $h$ above the surface, then apply the approximation $h \ll R_e$.

**Step 1: Write the gravitational force at height $h$.**
The distance between the apple and the Earth's centre is $R_e + h$, so the force acting towards the Earth's centre is:

$$
F = \frac{G M_e m}{(R_e + h)^2}
$$

**Step 2: Factor out $\frac{G M_e}{R_e^2}$.**
Rearranging the denominator:

$$
F = m \frac{G M_e}{R_e^2} \left(\frac{R_e}{R_e + h}\right)^2
$$

Substituting $g = \frac{G M_e}{R_e^2}$:

$$
F = mg \left(\frac{R_e}{R_e + h}\right)^2
$$

**Step 3: Apply the near-surface condition ($h \ll R_e$).**
When $h$ is negligible compared to $R_e$, $\frac{R_e}{R_e + h} \approx 1$, which gives:

$$
F = mg
$$

---

### Example 3: Identifying Normal Forces in Everyday Contact Situations

**Idea / Strategy:** At every point where two surfaces press against each other, draw the normal force perpendicular to the contact surface.

1. **Table legs on the Earth:** A four-legged table rests on the ground. The table presses the Earth at all four legs, so four normal forces $N_1, N_2, N_3, N_4$ act perpendicular to the ground at each leg.
2. **Boy pushing a block:** A boy pushes a block resting on a frictionless surface. The force exerted by the boy's hands on the block arises from electromagnetic repulsion between charges on his fingers and the contact surface of the block this push is a **normal force $N$** perpendicular to the vertical face of the block.
3. **Block on an inclined plane:** A block rests on a plane inclined at angle $\theta$ to the horizontal. A component of the block's weight presses the inclined surface perpendicularly, so the **normal force $N$** acts perpendicular to the inclined surface (tilted at angle $\theta$ from the vertical).

---

### Example 4: Normal Forces on a Massive Rod at Two Contact Points

**Idea / Strategy:** Normal force always acts **perpendicular to the extended surface** at the point of contact. Identify which surface is flat/extended at each contact point.

A massive rod rests with its lower end on a horizontal floor (point $1$) and leans against the upper corner of a vertical wall (point $2$). Determine the directions of the normal forces $N_1$ and $N_2$ acting on the rod.

**Step 1: Analyze contact point $1$ (rod on horizontal floor).**
At point $1$, the extended surface in contact with the rod is the horizontal floor. Therefore, the normal force $N_1$ acts **perpendicular to the floor**, pointing **vertically upward**.

**Step 2: Analyze contact point $2$ (rod leaning on wall corner).**
At point $2$, the rod touches a sharp corner of the wall, so the extended surface at the point of contact is the **rod itself**. Therefore, the normal force $N_2$ acts **perpendicular to the rod**, pointing up and away from the rod's surface.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| **Unit Conversion** | $1\text{ N} = 10^5\text{ dyne}$ | MKS ($\text{kg}\cdot\text{m/s}^2$) to CGS ($\text{g}\cdot\text{cm/s}^2$) |
| **Kilogram Force** | $\text{kgf} = \frac{\text{Force in N}}{g}$ | Gravitational pull on $1\text{ kg}$ ($g = 9.8\text{ m/s}^2$) |
| **Dimensional Formula of Force** | $[MLT^{-2}]$ | Mass $\times$ Length $\times$ Time$^{-2}$ |
| **Gravitational Force (Vector)** | $\vec{F} = -G \frac{m_1 m_2}{r^3} \vec{r}$ | $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$; attractive |
| **Weight Near Earth's Surface** | $W = mg$ | $g = \frac{G M_e}{R_e^2} \approx 9.81\text{ m/s}^2$; towards Earth's centre |
| **Fundamental Force Ratio** | $F_N : F_{EM} : F_W : F_G = 1 : 10^{-2} : 10^{-7} : 10^{-38}$ | Relative strengths for two protons at $1\text{ Fermi}$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Concept (Right) |
|---|---|
| Thinking contact forces like normal reaction and friction are fundamentally different from electromagnetism. | All macroscopic contact forces (normal force, friction, tension, spring force) are **electromagnetic** in origin. |
| Drawing the normal force on an inclined plane or leaning rod vertically upward. | Normal force is always **perpendicular to the extended contact surface** (perpendicular to the incline, or perpendicular to the rod at a corner contact). |
| Assuming $1\text{ kgf} = 1\text{ N}$ or confusing mass ($\text{kg}$) with weight ($\text{kgf}$). | $1\text{ kgf} = 9.8\text{ N}$; $\text{kgf}$ is a unit of force, equal to $(\text{Force in N})/g$. |
| Thinking gravitational force depends on the medium between two masses (like air or water). | Gravitational force is **independent of the medium**; only electromagnetic force depends on the medium. |

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following is the correct ratio of the strengths of Nuclear ($F_N$), Electromagnetic ($F_{EM}$), Weak ($F_W$), and Gravitational ($F_G$) forces for two protons separated by $1\text{ Fermi}$?
- (A) $1 : 10^{-7} : 10^{-2} : 10^{-38}$
- (B) $1 : 10^{-2} : 10^{-7} : 10^{-38}$
- (C) $10^{38} : 10^{7} : 10^{2} : 1$
- (D) $1 : 10^{-2} : 10^{-38} : 10^{-7}$

<details>
<summary>Show Answer & Explanation</summary>

**Correct Answer:** (B) $1 : 10^{-2} : 10^{-7} : 10^{-38}$

Nuclear force is the strongest ($1$), followed by electromagnetic ($10^{-2}$), weak ($10^{-7}$), and gravitational ($10^{-38}$).

</details>

**Question 2:** A boy pushes a block horizontally on a frictionless floor with a force of $19.6\text{ N}$. What is this force in (a) dynes, and (b) $\text{kgf}$? (Take $g = 9.8\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Using $1\text{ N} = 10^5\text{ dyne}$:

$$
F = 19.6 \times 10^5\text{ dyne} = 1.96 \times 10^6\text{ dyne}
$$

Using $\text{kgf} = \frac{\text{Force in N}}{g}$:

$$
F = \frac{19.6}{9.8}\text{ kgf} = 2\text{ kgf}
$$

</details>

**Question 3:** A rod leans against the top corner of a vertical wall while its bottom end rests on a smooth horizontal floor. In what direction does the normal force from the wall corner act on the rod?

<details>
<summary>Show Answer & Explanation</summary>

It acts **perpendicular to the rod** at the point of contact, pointing up and away from the rod's surface. Because the wall touches the rod at a sharp corner, the extended surface at the contact point is the rod itself, not the vertical wall.

</details>

