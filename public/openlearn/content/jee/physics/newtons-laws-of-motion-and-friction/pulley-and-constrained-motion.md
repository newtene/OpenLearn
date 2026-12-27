## Introduction

Imagine hoisting a heavy bucket of water out of a well. Pulling straight up is exhausting, so you loop a rope over a wheel at the top and pull downward instead using your own body weight to help lift the load. That simple wheel is a **pulley**, and the way the rope links your pull to the bucket's upward rise is **constrained motion**.

Understanding pulley systems and constraints is essential in classical mechanics because real-world machines from elevators and cranes to gym cable equipment rarely involve isolated blocks moving in straight lines. Instead, objects are coupled by ropes, rods, or sliding surfaces so that the motion of one body strictly dictates the motion of another.

Before diving in, make sure you are comfortable with:
- Drawing **Free Body Diagrams (FBDs)** for individual objects
- **Newton's Second Law** ($\vec{F}_{\text{net}} = m\vec{a}$) and **Newton's Third Law** (action–reaction pairs)
- Resolving forces and vectors into perpendicular components (such as $mg\sin\theta$ and $mg\cos\theta$ on an incline)

---

## Ideal Pulley and Ideal String Assumptions

Before writing equations for any pulley problem, we need to know what makes a pulley and a string "ideal." In introductory mechanics, two standard simplifications let us focus on the core dynamics without getting bogged down by rotational inertia or stretching.

An **ideal pulley** is assumed to be **weightless** (massless) and **frictionless** at its axle. Because it has no friction to retard rotation and no mass, its only function is to change the direction of the cord that joins two blocks. Crucially, an ideal pulley changes the *direction* of the force in the string, **not the tension** the tension remains the same on both sides of the pulley.

An **ideal string** is assumed to be **massless** and **inextensible** (it cannot stretch). Because the string is massless, tension everywhere along a single continuous string remains the same and equals the applied pulling force. (By contrast, if a string has mass, tension varies along its length being maximum at the end where force is applied and minimum at the end connected to the load.) Every real string also has a finite **breaking strength**, which is the maximum tension it can bear without snapping.

---

## Standard Pulley Cases

Almost every textbook and exam pulley problem is built from six fundamental configurations. Instead of memorizing formulas blindly, notice the unifying intuition behind all of them:

$$
\text{Acceleration } (a) = \frac{\text{Net pulling force}}{\text{Total mass to be pulled}}
$$

Let us derive each of the six standard cases step by step using FBDs.

### Case I: Equal Masses ($m_1 = m_2 = m$)

When two equal masses $m$ hang from opposite ends of an ideal string passing over an ideal pulley, gravity pulls both sides down with the exact same force $mg$. Neither side can overpower the other, so the system remains at rest or moves with zero acceleration.

- **Acceleration:** Since the net pulling force is $mg - mg = 0$,

$$
a = 0
$$

- **Tension:** Balancing vertical forces on either mass gives

$$
T = mg
$$

- **Reaction at the pulley suspension:** Two downward tensions $T$ pull on the pulley (one on each side), so the support holding the pulley must pull upward with reaction force

$$
R = 2T = 2mg
$$

### Case II: Atwood Machine ($m_1 > m_2$)

When one hanging mass is heavier than the other ($m_1 > m_2$), the heavier mass $m_1$ accelerates downward with acceleration $a$, while the lighter mass $m_2$ accelerates upward with the same magnitude $a$.

![Atwood machine with two unequal masses connected by a string over a single fixed pulley](assets/atwood-machine.webp)
*Figure: An Atwood machine: two masses suspended from an ideal string over a single fixed pulley.*

Let us draw the FBD for each mass:
- For mass $m_1$ (accelerating downward):

$$
m_1 g - T = m_1 a \quad \text{--- (i)}
$$

- For mass $m_2$ (accelerating upward):

$$
T - m_2 g = m_2 a \quad \text{--- (ii)}
$$

Adding equations (i) and (ii) eliminates $T$:

$$
(m_1 - m_2)g = (m_1 + m_2)a \implies a = \frac{m_1 - m_2}{m_1 + m_2}g
$$

Notice that this matches our intuition: the net pulling force is $(m_1 - m_2)g$, and the total mass being accelerated is $(m_1 + m_2)$. Substituting $a$ back into equation (ii) gives the tension:

$$
T = \frac{2m_1 m_2}{m_1 + m_2}g
$$

Finally, the upward reaction force at the suspension of the pulley balances both downward string segments:

$$
R = 2T = \frac{4m_1 m_2}{m_1 + m_2}g
$$

### Case III: Horizontal Table and Hanging Mass

Here, mass $m_1$ rests on a smooth (frictionless) horizontal table and is connected by an ideal string over a pulley at the table's edge to a hanging mass $m_2$. Gravity pulls $m_2$ downward, while $m_1$'s weight is balanced vertically by the table's normal force so only $m_2 g$ drives the motion!

- For mass $m_1$ (accelerating horizontally):

$$
T = m_1 a
$$

- For mass $m_2$ (accelerating downward):

$$
m_2 g - T = m_2 a
$$

Adding the two equations eliminates $T$:

$$
a = \frac{m_2 g}{m_1 + m_2}
$$

Substituting $a$ into $T = m_1 a$ gives the tension:

$$
T = \frac{m_1 m_2}{m_1 + m_2}g
$$

### Case IV: Two Hanging Masses with a Middle Block on a Table ($m_1 > m_2$)

Now place a third block of mass $M$ on the smooth horizontal table, attached to two hanging masses $m_1$ and $m_2$ over pulleys at opposite edges of the table. Because there are two separate strings (one on the left, one on the right), their tensions $T_1$ and $T_2$ are different.

Assuming $m_1 > m_2$, the system accelerates toward the $m_1$ side with common acceleration $a$:
- For hanging mass $m_1$ (downward):

$$
m_1 g - T_1 = m_1 a \quad \text{--- (i)}
$$

- For hanging mass $m_2$ (upward):

$$
T_2 - m_2 g = m_2 a \quad \text{--- (ii)}
$$

- For middle block $M$ (horizontally toward $m_1$):

$$
T_1 - T_2 = Ma \quad \text{--- (iii)}
$$

Adding equations (i), (ii), and (iii) cancels both $T_1$ and $T_2$:

$$
(m_1 - m_2)g = (m_1 + m_2 + M)a \implies a = \frac{m_1 - m_2}{m_1 + m_2 + M}g
$$

### Case V: Mass on an Inclined Plane and Hanging Mass

Suppose mass $m_2$ sits on a smooth inclined plane of angle $\theta$ and is connected over a pulley at the top to a vertically hanging mass $m_1$. Along the incline, only the component $m_2 g \sin\theta$ pulls $m_2$ down the slope (while $m_2 g \cos\theta$ is balanced by the normal force $N$).

![Mass resting on an inclined plane showing gravitational and normal force components](assets/mass-on-inclined-plane.webp)
*Figure: A block on an inclined plane of angle theta, illustrating the force geometry used in inclined pulley systems.*

Assuming $m_1$ moves downward and $m_2$ moves up the incline with acceleration $a$:
- For hanging mass $m_1$:

$$
m_1 g - T = m_1 a
$$

- For inclined mass $m_2$:

$$
T - m_2 g \sin\theta = m_2 a
$$

Adding the two equations gives:

$$
a = \frac{m_1 - m_2 \sin\theta}{m_1 + m_2}g
$$

Substituting $a$ back into either equation yields the tension:

$$
T = \frac{m_1 m_2 (1 + \sin\theta)}{m_1 + m_2}g
$$

### Case VI: Two Masses on a Double Inclined Plane

Consider a double-sided wedge with smooth inclines at angles $\alpha$ (left) and $\beta$ (right), with mass $m_1$ on the $\alpha$ side and $m_2$ on the $\beta$ side connected over a pulley at the apex. Each block experiences a downhill gravitational component: $m_1 g \sin\alpha$ on the left and $m_2 g \sin\beta$ on the right.

Assuming $m_1 \sin\alpha > m_2 \sin\beta$, mass $m_1$ accelerates down the $\alpha$-incline while $m_2$ accelerates up the $\beta$-incline:
- For $m_1$:

$$
m_1 g \sin\alpha - T = m_1 a
$$

- For $m_2$:

$$
T - m_2 g \sin\beta = m_2 a
$$

Adding these gives the acceleration and tension:

$$
a = \frac{m_1 \sin\alpha - m_2 \sin\beta}{m_1 + m_2}g
$$

$$
T = \frac{m_1 m_2 (\sin\alpha + \sin\beta)}{m_1 + m_2}g
$$

---

## Newton's Law on a System

So far we wrote Newton's Second Law for each block individually and added the equations to eliminate internal tensions. We can formalize this shortcut as **Newton's law on a system**.

Consider a system of objects with masses $m_1, m_2, m_3, \dots$ having accelerations $\vec{a}_1, \vec{a}_2, \vec{a}_3, \dots$ respectively. Writing the external force balance for each individual body:

$$
\left(\sum \vec{F}_{\text{ext}}\right)_1 = m_1 \vec{a}_1
$$

$$
\left(\sum \vec{F}_{\text{ext}}\right)_2 = m_2 \vec{a}_2
$$

$$
\left(\sum \vec{F}_{\text{ext}}\right)_3 = m_3 \vec{a}_3
$$

When we add all these equations together, internal action–reaction forces (such as tension between blocks in the system) cancel away in pairs by Newton's Third Law, leaving:

$$
\left(\sum \vec{F}_{\text{ext}}\right)_{\text{sys}} = m_1 \vec{a}_1 + m_2 \vec{a}_2 + m_3 \vec{a}_3 + \dots
$$

This lets us treat an entire group of connected masses as a single system whenever we want to find acceleration directly without solving for internal forces first.

---

## Worked Examples: Pulley Dynamics

### Example 1: Comparing Three Pulley-Mass Configurations

Three setups (A, B, and C) each have a block of mass $m$ hanging on the left side of an ideal pulley, with accelerations $a_1$, $a_2$, and $a_3$ respectively:
- **Setup A:** The right end of the string is pulled downward by an external force $F_1 = 2mg$ (no block attached on the right).
- **Setup B:** A block of mass $2m$ hangs on the right side.
- **Setup C:** A block of mass $m$ hangs on the right side, and an additional downward external force $F_2 = mg$ is applied to it.

Find $a_1$, $a_2$, and $a_3$, and compare their magnitudes.

**Idea / Strategy:** Use $\text{Acceleration} = \frac{\text{Net pulling force}}{\text{Total mass to be pulled}}$. Notice the key difference between pulling with a massless force $2mg$ versus hanging a real mass $2m$ that must also be accelerated!

**Step 1 (Setup A):** The downward pull on the right is $F_1 = 2mg$, and the downward pull on the left is $mg$. The only mass being accelerated is the single block $m$.

$$
a_1 = \frac{2mg - mg}{m} = g
$$

**Step 2 (Setup B):** The downward pull on the right is $2mg$, and on the left is $mg$. However, the total mass being accelerated is $2m + m = 3m$.

$$
a_2 = \frac{2m - m}{2m + m}g = \frac{g}{3}
$$

**Step 3 (Setup C):** The downward pull on the right is $mg + F_2 = mg + mg = 2mg$, and on the left is $mg$. The total mass being accelerated is $m + m = 2m$.

$$
a_3 = \frac{mg + mg - mg}{2m} = \frac{g}{2}
$$

**Step 4 (Comparison):** Comparing $g$, $\frac{g}{2}$, and $\frac{g}{3}$:

$$
a_1 > a_3 > a_2
$$

---

### Example 2: Monkey Climbing a Rope Attached to Bananas

A $12\text{ kg}$ monkey climbs a light rope that passes over a pulley and is attached to a $16\text{ kg}$ bunch of bananas resting on the ground. Mass and friction in the pulley are negligible so that the pulley's only effect is to reverse the direction of the rope. What is the maximum upward acceleration the monkey can have without lifting the bananas? (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** As the monkey accelerates upward, it pulls down on the rope, increasing the tension $T$. The bananas stay on the ground as long as the normal reaction $N \ge 0$. At the threshold of lifting off, $N = 0$.

**Step 1 (FBD of the bananas):** The weight of the bananas is $m_2 g = 16 \times 10 = 160\text{ N}$ downward, while tension $T$ and normal force $N$ act upward. Since the bananas remain at rest:

$$
160 - T = N
$$

At the condition for just losing contact with the ground, set $N = 0$:

$$
160 - T = 0 \implies T = 160\text{ N}
$$

**Step 2 (FBD of the monkey):** The monkey's weight is $m_1 g = 12 \times 10 = 120\text{ N}$ downward, and tension $T$ pulls upward. For upward acceleration $a$:

$$
T - 120 = 12a
$$

**Step 3 (Solve for $a$):** Substitute $T = 160\text{ N}$:

$$
160 - 120 = 12a \implies 40 = 12a \implies a = \frac{40}{12} \approx 3.33\text{ m/s}^2
$$

---

## Constrained Motion

**Constrained motion** occurs when an object is forced to move in a restricted way for example, a block forced to slide along a tilted wedge or two blocks linked by a taut rope. The force responsible for keeping a body under a constraint (such as tension in a string or normal force from a surface) is called a **constraint force**.

There are two primary types of constraints:
1. **String / Rod constraints**
2. **Wedge constraints**

### String and Rod Constraints

When objects are connected through an ideal string:
- The length of the string remains constant (it is **inextensible**).
- The string always remains **tight** and does not go slack.

![Multi-pulley configurations illustrating mechanical advantage and tension multiplication](assets/four-pulleys.webp)
*Figure: Multi-pulley arrangements showing how additional pulleys multiply tension and constrain rope displacement.*

If two blocks $A$ and $B$ are directly connected by a single taut string, whenever block $A$ moves a distance $x_A$ along the string, block $B$ must move the exact same distance $x_B$:

$$
x_A = x_B
$$

More generally, in a system with multiple pulleys and ideal strings, the internal tension forces do zero net virtual work on the system. For a system involving ideal pulleys and ideal strings, we can write:

$$
\sum \vec{T} \cdot \vec{S} = 0 \quad \text{and} \quad \sum \vec{T} \cdot \vec{v} = 0
$$

And if the acceleration of the blocks is collinear with their velocity, then:

$$
\sum \vec{T} \cdot \vec{a} = 0
$$

### Example 3: Multi-Pulley Equilibrium ($4T / 2T / T$ System)

A block of mass $m$ on the left and a $1\text{ kg}$ block on the right are connected through a system of three ideal pulleys (one fixed to the ceiling, and two movable pulleys hanging below it). Three upward string segments attach directly to mass $m$, carrying tensions $4T$, $2T$, and $T$ respectively, while the single free end with tension $T$ attaches to the $1\text{ kg}$ block. Find $m$ for the system to be at rest, and find the tension in each string. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Trace tension from the $1\text{ kg}$ block upward through each massless pulley. Every massless pulley must have zero net force on it, so the upward tension on its axle equals twice the tension of the string wrapped around it.

**Step 1 (Find $T$ from the $1\text{ kg}$ block):** Since the $1\text{ kg}$ block is at rest:

$$
T - 1g = 0 \implies T = 1 \times 10 = 10\text{ N}
$$

**Step 2 (Trace tensions through the pulleys):**
- The lowest movable pulley has two upward segments of tension $T$, so the string attached to its axle (and pulling up on $m$) has tension $2T = 20\text{ N}$.
- The middle movable pulley has two upward segments of tension $2T$, so the string attached to its axle (and pulling up on $m$) has tension $4T = 40\text{ N}$.

**Step 3 (FBD of mass $m$):** Three upward string segments pull on mass $m$: $4T$, $2T$, and $T$. The total upward tension is $4T + 2T + T = 7T$. Since mass $m$ is at rest:

$$
7T - mg = 0
$$

Substitute $T = 10\text{ N}$ and $g = 10\text{ m/s}^2$:

$$
7 \times 10 = 10m \implies m = 7\text{ kg}
$$

### Wedge Constraints

When a rigid body moves over a rigid wedge, it follows a **wedge constraint**. Under two conditions (1) there is **regular contact** between the two objects, and (2) the objects are **rigid** (no deformation) the components of velocity and acceleration **perpendicular to the contact surface (interface)** of the two objects are always equal.

Equivalently, the relative velocity perpendicular to the contact plane between two rigid objects in regular contact is always zero.

For instance, if a wedge of angle $\theta$ moves horizontally to the right with speed $V_1$, and a block rests on its inclined face, the component of the wedge's velocity perpendicular to the incline is $V_1 \sin\theta$. For the block to stay in contact, its velocity component $V_3$ perpendicular to the incline must match:

$$
V_3 = V_1 \sin\theta
$$

### Example 4: Vertical Block in Contact with a Moving Wedge

A block $A$ is constrained to move vertically downward with speed $v$, while remaining in regular contact with a wedge $B$ (inclined at $37^\circ$) that moves horizontally to the right at $2\text{ m/s}$. Find $v$.

**Idea / Strategy:** Equate the velocity components of $A$ and $B$ along the direction perpendicular to their contact plane.

**Step 1 (Apply wedge constraint):** Projecting both velocities onto the normal to the $37^\circ$ contact surface gives:

$$
v \sin 37^\circ = 2
$$

**Step 2 (Solve for $v$):** Using $\sin 37^\circ = \frac{3}{5}$:

$$
v \left(\frac{3}{5}\right) = 2 \implies v = \frac{10}{3}\text{ m/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| General system acceleration | $a = \frac{\text{Net pulling force}}{\text{Total mass to be pulled}}$ | Common acceleration in $\text{m/s}^2$ |
| Case I: Equal masses ($m_1 = m_2 = m$) | $a = 0,\; T = mg,\; R = 2mg$ | Static/uniform pulley tension and reaction ($\text{N}$) |
| Case II: Atwood machine ($m_1 > m_2$) | $a = \frac{m_1 - m_2}{m_1 + m_2}g,\; T = \frac{2m_1 m_2}{m_1 + m_2}g,\; R = 2T$ | Acceleration ($\text{m/s}^2$), tension ($\text{N}$), suspension reaction ($\text{N}$) |
| Case III: Table ($m_1$) + hanging ($m_2$) | $a = \frac{m_2 g}{m_1 + m_2},\; T = \frac{m_1 m_2}{m_1 + m_2}g$ | Smooth horizontal table system ($\text{m/s}^2$, $\text{N}$) |
| Case IV: Middle block $M$ + $m_1 > m_2$ | $a = \frac{m_1 - m_2}{m_1 + m_2 + M}g$ | Double-hanging block system ($\text{m/s}^2$) |
| Case V: Incline ($m_2, \theta$) + hanging ($m_1$) | $a = \frac{m_1 - m_2 \sin\theta}{m_1 + m_2}g,\; T = \frac{m_1 m_2 (1 + \sin\theta)}{m_1 + m_2}g$ | Smooth incline + hanging mass ($\text{m/s}^2$, $\text{N}$) |
| Case VI: Double incline ($\alpha, \beta$) | $a = \frac{m_1 \sin\alpha - m_2 \sin\beta}{m_1 + m_2}g,\; T = \frac{m_1 m_2 (\sin\alpha + \sin\beta)}{m_1 + m_2}g$ | Two blocks on smooth double wedge ($\text{m/s}^2$, $\text{N}$) |
| Newton's law on a system | $\left(\sum \vec{F}_{\text{ext}}\right)_{\text{sys}} = m_1 \vec{a}_1 + m_2 \vec{a}_2 + \dots$ | System-level force balance ($\text{N}$) |
| Virtual work / String constraint | $\sum \vec{T} \cdot \vec{S} = 0,\; \sum \vec{T} \cdot \vec{v} = 0,\; \sum \vec{T} \cdot \vec{a} = 0$ | Links displacements, velocities, and accelerations |
| Wedge constraint | $v_{1\perp} = v_{2\perp},\; a_{1\perp} = a_{2\perp}$ | Equal components perpendicular to contact interface |

---

## Common Mistakes and JEE Traps

- **Confusing a hanging mass $2m$ with an applied force $2mg$:**
  - *Wrong:* Assuming Setup A (force $2mg$) and Setup B (hanging mass $2m$) have the same acceleration because both pull down with $2mg$.
  - *Right:* A real mass $2m$ adds inertia to the denominator ($m + 2m = 3m$), reducing acceleration from $g$ to $\frac{g}{3}$.

- **Using the same tension $T$ across multiple pulleys or blocks:**
  - *Wrong:* Assuming $T_1 = T_2$ in Case IV (where a middle block $M$ separates the two strings) or across a movable pulley.
  - *Right:* Tension is uniform only along a *single continuous massless string* passing over ideal pulleys. Different string segments (or segments on opposite sides of a block or movable pulley axle) have different tensions.

- **Forgetting that the pulley suspension reaction is $R = 2T$:**
  - *Wrong:* Writing $R = (m_1 + m_2)g$ when the Atwood machine is accelerating.
  - *Right:* When $m_1 \neq m_2$, the system accelerates, so $R = 2T = \frac{4m_1 m_2}{m_1 + m_2}g$, which is strictly less than $(m_1 + m_2)g$.

- **Equating total velocities instead of perpendicular components in wedge constraints:**
  - *Wrong:* Setting $v_{\text{block}} = v_{\text{wedge}}$ when a block slides on a moving wedge.
  - *Right:* The block can slide *parallel* to the wedge surface, so only the velocity and acceleration components **perpendicular to the contact surface** must be equal.

---

## Quick Check (Try It Yourself)

1. Two masses $m_1 = 6\text{ kg}$ and $m_2 = 4\text{ kg}$ are connected by an ideal string over an ideal pulley. Taking $g = 10\text{ m/s}^2$, find the acceleration $a$, string tension $T$, and reaction $R$ at the pulley suspension.

<details>
<summary>Show Answer & Explanation</summary>

Using Case II (Atwood machine) with $m_1 = 6\text{ kg}$, $m_2 = 4\text{ kg}$, and $g = 10\text{ m/s}^2$:

$$a = \frac{m_1 - m_2}{m_1 + m_2}g = \frac{6 - 4}{6 + 4}(10) = 2\text{ m/s}^2$$

$$T = \frac{2 m_1 m_2}{m_1 + m_2}g = \frac{2 \times 6 \times 4}{6 + 4}(10) = 48\text{ N}$$

$$R = 2T = 2 \times 48 = 96\text{ N}$$

</details>

2. In Case IV, two hanging masses $m_1 = 5\text{ kg}$ and $m_2 = 3\text{ kg}$ are attached to a middle block $M = 2\text{ kg}$ on a smooth horizontal table. Find the acceleration of the system (take $g = 10\text{ m/s}^2$).

<details>
<summary>Show Answer & Explanation</summary>

Using Case IV:

$$a = \frac{m_1 - m_2}{m_1 + m_2 + M}g = \frac{5 - 3}{5 + 3 + 2}(10) = \frac{2}{10}(10) = 2\text{ m/s}^2$$

</details>

3. A rigid wedge of angle $\theta = 30^\circ$ moves horizontally to the right with speed $V_1 = 10\text{ m/s}$. What is the velocity component $V_3$ of a block on the wedge perpendicular to the inclined surface?

<details>
<summary>Show Answer & Explanation</summary>

By the wedge constraint, the velocity components perpendicular to the contact surface must be equal:

$$V_3 = V_1 \sin\theta = 10 \sin 30^\circ = 10 \times 0.5 = 5\text{ m/s}$$

</details>

