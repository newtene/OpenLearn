# Newtons Laws of Motion and Free Body Diagrams

## Introduction

Why do you lurch forward when a bus brakes suddenly, or feel pressed into your seat when a car accelerates? Understanding how forces govern motion is the foundation of classical mechanics. Whether you are analyzing a rocket launch, a bridge holding up traffic, or blocks connected by strings in a physics problem, everything comes back to Newton's three laws of motion and a systematic tool called the **Free Body Diagram (FBD)**.

![Diagram illustrating everyday examples of Newton's first, second, and third laws of motion](assets/newtons-three-laws.webp)
*Figure: Everyday examples of Newton's three laws of motion in action.*

Think of an everyday tug-of-war or pushing a heavy box across a smooth floor: you only need a push or pull to *change* how fast something moves or which way it goes not to keep it moving once it is already gliding smoothly.

Before diving in, make sure you are comfortable with basic **vectors** (adding forces in different directions and resolving them into components) and basic **calculus** (derivatives like $\frac{dp}{dt}$ and $\frac{dv}{dt}$).

---

## What Is a Force?

Intuitively, a **force** is a push or a pull. In physics, a force is an interaction between an object and a source (providing the push or pull) that changes or tends to change the object's state of rest, uniform motion, or direction of motion. Because a push or pull always has both a size and a direction, **force is a vector quantity**.

### Units of Force

In the MKS (SI) system, force is measured in **Newtons ($\text{N}$)**, where $1\text{ N} = 1\text{ kg m/s}^2$. In the CGS system, force is measured in **dynes**, where $1\text{ dyne} = 1\text{ g cm/s}^2$. The two are related by:

$$
1\text{ N} = 10^5\text{ dyne}
$$

Another practical unit is **kilogram force ($\text{kgf}$)**, defined as the force with which the Earth attracts a $1\text{ kg}$ body toward its centre.

### Common Contact Forces: Normal Force and Tension

Before applying Newton's laws, you will frequently encounter two everyday forces that arise from electromagnetic interactions between surface molecules:

1. **Normal Force ($N$):** The component of contact force acting **perpendicular** to the surface at the point of contact. It measures how strongly two surfaces in contact are pressed against each other (for example, the four legs of a table pressing against the ground).
2. **Tension ($T$):** An electromagnetic pulling force that arises in a string when it is pulled. If a massless string is not pulled, the tension in it is zero. For an ideal (massless, inextensible) string, a massless, frictionless pulley only changes the direction of tension without changing its magnitude.

---

## Newton's First Law of Motion (Law of Inertia)

Imagine a puck sliding on an infinitely long, perfectly smooth sheet of ice. Without any external push or friction to slow it down, it will keep gliding in a straight line at the same speed forever.

**Statement:** Every object will remain at rest or in uniform motion in a straight line unless compelled to change its state by the action of an external force.

There are two unaccelerated states of motion for a body:
- **State of rest:** $v = 0$, $a = 0$
- **State of uniform motion:** $v \neq 0$, $a = 0$

In vector form, if the vector sum of all external forces acting on a particle is zero, then and only then does the particle remain unaccelerated (at rest or moving with constant velocity):

$$
\vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0} \implies \vec{a} = \vec{0}
$$

### Inertia and Its Three Types

Newton's First Law is also called the **law of inertia**. **Inertia** is the resistance of a particle to any change in its state of rest or of uniform motion along a straight line. It appears in three forms:

| Type of Inertia | What It Resists |
| :--- | :--- |
| **Inertia of rest** | Resistance of a stationary object to start moving on its own |
| **Inertia of motion** | Resistance of a moving object to speed up or slow down on its own |
| **Inertia of direction** | Resistance of a moving object to change its direction of motion on its own |

### Key Conceptual Notes

**Force causes a change in motion, not motion itself.** We can have motion in the absence of any net force (uniform straight-line motion), as stated by Newton's First Law. Force is specifically the cause of a *change* in motion, measured by acceleration.

**$ma$ is not a force.** When we write $\vec{F}_{\text{net}} = m\vec{a}$, the product $m\vec{a}$ is not an extra force acting on the body. All real external forces on the object are added vectorially on the left-hand side to find the net force, and this net force is equated to the product of the object's mass and the resulting acceleration.

---

## Newton's Second Law of Motion

If a net external force *does* act on an object, how fast does its motion change? Intuitively, pushing an empty shopping cart accelerates it much more than pushing a loaded one with the same effort. Newton's Second Law makes this exact.

**Statement:** The rate of change of linear momentum ($\vec{p} = m\vec{v}$) of a body is equal to the net external force acting on the body:

$$
\vec{F} = \frac{d\vec{p}}{dt} = \frac{d}{dt}(m\vec{v})
$$

When the mass $m$ of the body is constant, $m$ comes out of the derivative:

$$
\vec{F} = m\frac{d\vec{v}}{dt} = m\vec{a}
$$

Crucially, this law holds in an **inertial frame of reference** (such as the ground). In an inertial frame, the acceleration of a particle is the vector sum of all external forces acting on it divided by its mass:

$$
\vec{a} = \frac{\sum \vec{F}_{\text{ext}}}{m}
$$

---

## Newton's Third Law of Motion

Have you noticed that when you push against a wall while wearing roller skates, you roll backward? Forces never exist in isolation they always come in pairs.

![Two ice skaters pushing off each other to demonstrate equal and opposite action-reaction forces](assets/newtons-third-law-skaters.webp)
*Figure: Action-reaction forces act on two different bodies simultaneously with equal magnitude and opposite direction.*

**Statement:** If a body $A$ exerts a force $\vec{F}$ on another body $B$, then body $B$ exerts a force $-\vec{F}$ on body $A$, with the two forces acting along the line joining the bodies:

$$
\vec{F}_{AB} = -\vec{F}_{BA}
$$

Here, $\vec{F}_{AB}$ is the force on $A$ due to $B$, and $\vec{F}_{BA}$ is the force on $B$ due to $A$. This pair of forces is known as an **Action-Reaction pair**.

### Properties and Conditions of Action-Reaction Pairs

For any two forces to form a true Newton's Third Law action-reaction pair, all five of the following conditions must hold:

| Property / Condition | Meaning |
| :--- | :--- |
| **Occur simultaneously** | Action and reaction act at the exact same instant; there is no cause-effect time lag, and either force can be called action or reaction |
| **Act on different objects** | One force acts on $A$ and the other on $B$ never on the same body |
| **Equal magnitude and same nature** | Both forces have the exact same magnitude and are of the same physical nature (both normal forces, both gravitational, etc.) |
| **Opposite direction** | If $\vec{F}_{BA}$ points in one direction, $\vec{F}_{AB}$ points in the exact opposite direction |
| **Act along the same line** | Both forces lie along the line joining the interacting bodies |

Because action and reaction act on *different* objects, you must **never** add them together when analyzing a single object's motion. However, if you treat both bodies $(A + B)$ together as a single **system**, $\vec{F}_{AB}$ and $\vec{F}_{BA}$ become **internal forces** of the system and cancel out in pairs ($\vec{F}_{AB} + \vec{F}_{BA} = \vec{0}$).

---

## Free Body Diagrams (FBD)

When multiple blocks, strings, and surfaces interact, tracking every force at once gets messy. A **Free Body Diagram (FBD)** solves this by isolating one body at a time.

![Free body diagrams of two carts connected by a string pulled by an external force, distinguishing real forces from ma](assets/fbd-two-carts-string.webp)
*Figure: Free body diagrams of two connected carts showing external forces and emphasizing that ma is not a force.*

A **system** is any group of objects we decide to study together. An **internal force** is one whose action-reaction pair lies completely inside the chosen system; any force from outside the system is an **external force**.

A **Free Body Diagram (FBD)** is a diagrammatic representation of a body isolated from its surroundings, showing **only the external forces** acting *on* that body.

### Steps for Drawing a Free Body Diagram

```mermaid
flowchart LR
    A["1. Isolate the free body"] --> B["2. Draw all external forces acting ON it"]
    B --> C["3. Choose perpendicular axes and resolve forces"]
    C --> D["4. Apply F_net = ma along each axis"]
```

![Free body diagram of a mass on an inclined plane showing weight, normal force, and friction](assets/fbd-inclined-plane.webp)
*Figure: Isolating a single block on an inclined plane to show all external forces acting on it.*

1. **Isolate the free body:** Choose the object (or system) you want to analyze and mentally separate it from all ropes, surfaces, and other blocks.
2. **Draw the external forces:** Sketch arrows for every external force acting *on* the isolated body (weight $mg$ downward, normal force $N$ perpendicular to each contact surface, tension $T$ pulling along each attached string, and any applied pushes or pulls). Never draw forces that the body exerts *on other objects*, and never draw $ma$ as a force.
3. **Choose the axes and resolve the forces:** Pick convenient perpendicular axes (usually one along the direction of acceleration and one perpendicular to it) and apply $\sum F_x = ma_x$ and $\sum F_y = ma_y$.

---

## Worked Examples

### Example 1: Three Blocks Connected by Strings

Three blocks of masses $3\text{ kg}$, $2\text{ kg}$, and $5\text{ kg}$ are connected by massless strings on a smooth horizontal surface and pulled to the right by a horizontal force of $30\text{ N}$ applied to the $5\text{ kg}$ block. Draw the free body diagrams, and find the acceleration of the system, the tension in each string ($T_1$ between $3\text{ kg}$ and $2\text{ kg}$, and $T_2$ between $2\text{ kg}$ and $5\text{ kg}$), and the normal force on each block. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Since all three blocks are connected by inextensible strings, they move together with the same horizontal acceleration $a$. First treat all three blocks as a single $10\text{ kg}$ system to find $a$ (internal tensions $T_1$ and $T_2$ cancel out), then isolate each block with its own FBD to find $T_1$, $T_2$, and the normal forces.

**Step 1: Find the acceleration of the combined system.**

Total mass of the system:

$$
M = 3\text{ kg} + 2\text{ kg} + 5\text{ kg} = 10\text{ kg}
$$

Net horizontal pulling force on the system is $F = 30\text{ N}$:

$$
a = \frac{\text{Net pulling force}}{\text{Total mass to be pulled}} = \frac{30}{10} = 3\text{ m/s}^2
$$

**Step 2: FBD of the $3\text{ kg}$ block.**

External forces on the $3\text{ kg}$ block:
- Vertical: weight $3g$ downward, normal force $N_3$ upward.
- Horizontal: tension $T_1$ to the right.

Applying Newton's Second Law vertically ($a_y = 0$) and horizontally ($a_x = a = 3\text{ m/s}^2$):

$$
N_3 - 3g = 3 \times 0 \implies N_3 = 3(10) = 30\text{ N}
$$

$$
T_1 = 3a = 3 \times 3 = 9\text{ N}
$$

**Step 3: FBD of the $2\text{ kg}$ block.**

External forces on the $2\text{ kg}$ block:
- Vertical: weight $2g$ downward, normal force $N_2$ upward.
- Horizontal: tension $T_2$ to the right, tension $T_1$ to the left.

Applying Newton's Second Law:

$$
N_2 - 2g = 2 \times 0 \implies N_2 = 2(10) = 20\text{ N}
$$

$$
T_2 - T_1 = 2a \implies T_2 - 9 = 2 \times 3 \implies T_2 = 15\text{ N}
$$

**Step 4: FBD of the $5\text{ kg}$ block (and verification).**

External forces on the $5\text{ kg}$ block:
- Vertical: weight $5g$ downward, normal force $N_5$ upward.
- Horizontal: applied force $30\text{ N}$ to the right, tension $T_2$ to the left.

Applying Newton's Second Law:

$$
N_5 - 5g = 5 \times 0 \implies N_5 = 5(10) = 50\text{ N}
$$

$$
30 - T_2 = 5a \implies 30 - 15 = 15 = 5 \times 3
$$

Both sides match, confirming $a = 3\text{ m/s}^2$, $T_1 = 9\text{ N}$, and $T_2 = 15\text{ N}$.

---

### Example 2: Stacked Blocks on Smooth Surfaces

A block $B$ of mass $50\text{ kg}$ is kept on top of another block $A$ of mass $1\text{ kg}$, which rests on a horizontal floor. A horizontal force of $10\text{ N}$ is applied to the $1\text{ kg}$ block $A$. All surfaces are smooth. Taking $g = 10\text{ m/s}^2$, find: (1) the acceleration of block $A$ and block $B$, and (2) the force exerted by $B$ on $A$.

**Idea / Strategy:** Isolate block $B$ ($50\text{ kg}$) and block $A$ ($1\text{ kg}$) separately. Because the contact surface between $A$ and $B$ is smooth (frictionless), there is no horizontal force acting on the top block $B$ only vertical gravity and the normal force $N_2$ from $A$. By Newton's Third Law, $B$ exerts an equal and opposite normal force $N_2$ downward on $A$.

**Step 1: FBD of the $50\text{ kg}$ block ($B$).**

External forces on $B$:
- Vertical: weight $50g$ downward, normal force $N_2$ (exerted by $A$ on $B$) upward.
- Horizontal: no horizontal force (smooth surface).

Applying Newton's Second Law vertically ($a_y = 0$) and horizontally:

$$
N_2 = 50g = 50 \times 10 = 500\text{ N}
$$

$$
a_B = 0\text{ m/s}^2
$$

Because no horizontal force acts on $B$, it remains horizontally unaccelerated ($a_B = 0$) while $A$ slides out from underneath it.

**Step 2: FBD of the $1\text{ kg}$ block ($A$).**

External forces on $A$:
- Vertical: weight $1g$ downward, normal force $N_2$ (exerted by $B$ on $A$) downward, and normal force $N_1$ (exerted by the ground on $A$) upward.
- Horizontal: applied force $10\text{ N}$ to the right.

Applying Newton's Second Law horizontally:

$$
10 = 1 \cdot a_A \implies a_A = 10\text{ m/s}^2
$$

Applying Newton's Second Law vertically ($a_y = 0$):

$$
N_1 = N_2 + 1g = 500 + 10 = 510\text{ N}
$$

**Answer:**
1. Acceleration of block $A$ is $a_A = 10\text{ m/s}^2$, and acceleration of block $B$ is $a_B = 0\text{ m/s}^2$.
2. Force exerted by $B$ on $A$ is $N_2 = 500\text{ N}$ vertically downward (forming an action-reaction pair with the $500\text{ N}$ upward normal force exerted by $A$ on $B$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Newton's First Law** | $\sum \vec{F}_{\text{ext}} = \vec{0} \implies \vec{a} = \vec{0}$ | Zero net external force means rest ($v = 0$) or uniform straight-line motion ($v \neq 0$) |
| **Newton's Second Law (General)** | $\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt} = \frac{d}{dt}(m\vec{v})$ | Net external force equals rate of change of linear momentum ($\text{N}$ or $\text{kg m/s}^2$) |
| **Newton's Second Law (Constant Mass)** | $\vec{F}_{\text{net}} = m\vec{a}$ | Valid in an inertial frame (ground); $1\text{ N} = 10^5\text{ dyne}$ |
| **Newton's Third Law** | $\vec{F}_{AB} = -\vec{F}_{BA}$ | Action-reaction pair along the line joining $A$ and $B$ ($\text{N}$) |
| **System Acceleration** | $a = \frac{F_{\text{net, ext}}}{M_{\text{total}}}$ | Acceleration of connected bodies moving together ($\text{m/s}^2$) |

---

## Common Mistakes and JEE Traps

1. **Treating $ma$ as a force on the FBD:**
   - **Wrong:** Drawing an arrow labeled "$ma$" on the free body diagram alongside gravity, normal force, and tension.
   - **Right:** Only draw real external forces ($mg$, $N$, $T$, $F_{\text{applied}}$) on the FBD, then equate their vector sum to $m\vec{a}$.
2. **Thinking a force is needed to maintain motion:**
   - **Wrong:** Assuming that an object moving at constant velocity must have a net forward force acting on it.
   - **Right:** By Newton's First Law, uniform motion ($v \neq 0, a = 0$) requires **zero** net force; force is only needed to *change* velocity.
3. **Cancelling action-reaction forces on a single body:**
   - **Wrong:** Saying a book on a table stays at rest because its weight $mg$ and normal force $N$ are an action-reaction pair that cancel each other out.
   - **Right:** Weight ($mg$, Earth on book) and normal force ($N$, table on book) both act on the *same* body (the book), so they are **not** an action-reaction pair. The reaction to $N$ (table on book) is $N$ (book on table).
4. **Assuming stacked smooth blocks move together:**
   - **Wrong:** Computing $a = \frac{10}{50 + 1}$ for the $50\text{ kg}$ block on top of the $1\text{ kg}$ block when all surfaces are smooth.
   - **Right:** With zero friction between the blocks, the $10\text{ N}$ pull on the bottom block cannot transmit any horizontal force to the top block, so $a_B = 0$ and $a_A = 10\text{ m/s}^2$.

---

## Quick Check (Try It Yourself)

### Question 1
A block of mass $4\text{ kg}$ moves in a straight line at a constant velocity of $6\text{ m/s}$ on a smooth horizontal surface. What is the net horizontal force acting on the block?

<details>
<summary>Show Answer & Explanation</summary>

Since the block moves with constant velocity in a straight line, its acceleration is $a = 0$. By Newton's First Law (and Second Law, $F_{\text{net}} = ma$), the net horizontal force acting on the block is:

$$
F_{\text{net}} = 4 \times 0 = 0\text{ N}
$$

</details>

### Question 2
In Example 1 ($3\text{ kg}$, $2\text{ kg}$, and $5\text{ kg}$ blocks pulled by $30\text{ N}$), suppose the $30\text{ N}$ force is instead applied to the $3\text{ kg}$ block pulling it to the left (with the $5\text{ kg}$ block now at the trailing end). What is the new tension $T_1$ in the string between the $3\text{ kg}$ and $2\text{ kg}$ blocks?

<details>
<summary>Show Answer & Explanation</summary>

The total mass is still $M = 10\text{ kg}$, so the system acceleration is still:

$$
a = \frac{30}{10} = 3\text{ m/s}^2
$$

Now, the string between the $3\text{ kg}$ and $2\text{ kg}$ blocks must pull both the $2\text{ kg}$ and $5\text{ kg}$ blocks behind it (total trailing mass $2 + 5 = 7\text{ kg}$):

$$
T_1 = (2 + 5)a = 7 \times 3 = 21\text{ N}
$$

</details>

### Question 3
A person stands on a weighing scale inside an elevator. Does the downward gravitational force $mg$ exerted by the Earth on the person form an action-reaction pair with the upward normal force $N$ exerted by the scale on the person? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

**No.** Both $mg$ and $N$ act on the **same object** (the person), whereas an action-reaction pair must always act on **two different objects** and have the **same physical nature**. The reaction to the gravitational force $mg$ (Earth on person) is the gravitational pull of the person on the Earth; the reaction to the normal force $N$ (scale on person) is the downward normal force exerted by the person on the scale.

</details>

