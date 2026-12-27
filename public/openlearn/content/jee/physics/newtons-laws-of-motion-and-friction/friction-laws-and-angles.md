## Introduction

Imagine trying to push a heavy wooden almirah across a tiled floor, or walking briskly on a wet pavement after rain. In the first case, you have to push quite hard just to get the almirah moving and once it starts sliding, keeping it moving feels slightly easier. In the second case, you instinctively take smaller steps because your shoes might slip. Both everyday experiences are governed by **friction**, one of the most important contact forces in mechanics.

Understanding friction matters because real-world surfaces are never perfectly smooth. Whether you are designing car brakes that stop safely on a highway, calculating whether a crate will slide off the back of an accelerating truck, or finding the steepest ramp angle on which a box can rest without slipping, friction is the deciding force.

**Prerequisites:** Before starting this lesson, you should be comfortable with Newton's laws of motion, drawing Free Body Diagrams (FBDs), resolving vectors into perpendicular components ($\sin\theta$ and $\cos\theta$), and basic kinematics ($v^2 = u^2 + 2as$ and $s = ut + \frac{1}{2}at^2$).

---

## Contact Force and Its Components

When two bodies are kept in contact, short-range electromagnetic forces act between the charged particles (molecules) at their surfaces. Each body exerts a **contact force** on the other. Because these forces are an interaction between two bodies, their magnitudes are equal and their directions are opposite, obeying Newton's third law.

Crucially, the total contact force $R$ acting on a body does not have to point straight out of the surface. Think of pushing a book diagonally across a table: the table pushes up to support the book's weight *and* pushes sideways to resist your push. We resolve this single contact force $R$ into two mutually perpendicular components:

1. **Normal force ($N$):** The component perpendicular to the contact surface. It measures how strongly the two surfaces are pressed against each other.
2. **Friction force ($f$):** The component parallel to the contact surface, which opposes relative slipping or the tendency of relative slipping.

Because $N$ and $f$ are perpendicular to each other, the magnitude of the total contact force $R$ is given by the Pythagorean theorem:

$$
R = \sqrt{f^2 + N^2}
$$

---

## Why Does Friction Exist?

Scientists have explained the microscopic origin of friction in two ways:

| View | Explanation of Origin |
| :--- | :--- |
| **Old View** | Microscopic irregularities (extended parts) on one surface physically interlock into the irregularities of the other surface. |
| **Modern View** | Electromagnetic bonding (adhesion) occurs between the molecules of the two surfaces or objects in contact. |

---

## Static Friction and Limiting Friction

Suppose a heavy bed sits inside a room and you gently push it with one finger. The bed does not move. Why? Your push creates a **tendency** for the bed to slip relative to the floor, and the floor responds with a **static friction force** ($f_s$) of equal magnitude in the opposite direction.

Static friction acts only when there is a *tendency* of relative slipping between two surfaces in contact (with no actual slipping). It is a **variable, self-adjusting force**: its magnitude automatically matches whatever is needed to prevent slipping, up to a maximum ceiling called **limiting friction**, written as $(f_s)_{\max}$.

### Laws of Static Friction

Experimental observations give two laws for static friction:

1. **First Law (Independence of Area):** The static friction force acting between two surfaces in contact does not depend on the apparent area of contact.
2. **Second Law (Proportionality to Normal Force):** The maximum value of static friction the limiting friction $(f_s)_{\max}$ is directly proportional to the normal force $N$ acting between the two surfaces:

$$
(f_s)_{\max} \propto N
$$

$$
(f_s)_{\max} = \mu_s N
$$

Here, $\mu_s$ is the **coefficient of static friction**, a dimensionless quantity that depends on the nature of the pair of surfaces in contact. Thus, as long as there is no slipping, static friction satisfies:

$$
0 \le f_s \le \mu_s N
$$

If the external force trying to cause slipping exceeds $(f_s)_{\max}$, slipping begins and static friction gives way to kinetic friction.

### 4-Step Method to Find the Direction of Static Friction

Static friction on an object always acts **opposite to its impending motion relative to the contact surface**. When multiple forces act or when the surface itself is accelerating guessing the direction can be tricky. Follow these four steps:

```mermaid
flowchart TD
    A["Step 1: Draw FBD of object<br>with respect to the surface it rests on"] --> B["Step 2: Include pseudo force<br>if the contact surface is accelerating"]
    B --> C["Step 3: Find the resultant force and its<br>component parallel to the contact surface"]
    C --> D["Step 4: Static friction acts opposite<br>to this parallel component"]
```

1. Draw the Free Body Diagram (FBD) of the object with respect to the other object on which it is kept.
2. Include a pseudo force ($m a_{\text{surface}}$ opposite to the surface's acceleration) if the contact surface is accelerating.
3. Find the resultant force and take its component parallel to the contact surface.
4. The direction of static friction is opposite to that parallel component.

---

## Kinetic Friction

Once an object overcomes limiting friction and starts sliding over another surface, **kinetic friction** ($f_k$) takes over. Unlike static friction, kinetic friction:

- Comes into play only when **actual relative slipping** occurs.
- Always acts in the direction **opposite to the relative velocity** of the object with respect to the surface (regardless of which way an external force is pushing).
- Has a **constant** magnitude during sliding.

### Laws of Kinetic Friction

1. **First Law (Independence of Area):** Kinetic friction acting between two surfaces in contact does not depend on the area of contact.
2. **Second Law (Proportionality to Normal Force):** The magnitude of kinetic friction is directly proportional to the normal force $N$ between the two surfaces:

$$
f_k \propto N
$$

$$
f_k = \mu_k N
$$

Here, $\mu_k$ is the **coefficient of kinetic friction**.

### Key Rules for Coefficients of Friction

1. Experimental observation shows that $\mu_k$ is always slightly less than $\mu_s$ ($\mu_k < \mu_s$).
2. If a problem specifies only a single coefficient of friction $\mu$ without distinguishing static and kinetic, take $\mu_s = \mu_k = \mu$.
3. Both $\mu_s$ and $\mu_k$ are independent of the surface area of contact; they depend only on the properties of the two surfaces.
4. $\mu_k$ is independent of the relative speed between the surfaces.
5. $\mu_s$ and $\mu_k$ are properties of a *pair* of surfaces (for example, wood on wood has a different $\mu$ than wood on iron).

---

## Graph of Friction vs. Applied Force

Imagine gradually increasing a horizontal pull $F_{\text{ext}}$ on a block resting on a rough table. At first, the block stays at rest and $f_s = F_{\text{ext}}$, producing a $45^\circ$ straight line from the origin. The moment $F_{\text{ext}}$ reaches $(f_s)_{\max} = \mu_s N$, the block is on the verge of slipping. Once $F_{\text{ext}} > (f_s)_{\max}$, the block slips and friction drops slightly to the constant value $f_k = \mu_k N$, forming a flat horizontal line.

![Graph showing static friction rising linearly with applied force up to a peak and dropping to constant kinetic friction](assets/friction-vs-applied-force.webp)
*Figure: Variation of friction force with applied force, showing the linear static region, the limiting friction peak, and the lower constant kinetic friction plateau.*

| Regime | Condition | Friction Force | State of Motion |
| :--- | :--- | :--- | :--- |
| **Static (below limit)** | $F_{\text{ext}} < (f_s)_{\max}$ | $f_s = F_{\text{ext}}$ | Rest |
| **Limiting** | $F_{\text{ext}} = (f_s)_{\max}$ | $(f_s)_{\max} = \mu_s N$ | Just about to slip |
| **Kinetic** | $F_{\text{ext}} > (f_s)_{\max}$ | $f_k = \mu_k N$ (constant) | Slipping |

---

## Practical Effects of Friction: Helpful and Harmful

Friction is a double-edged sword in engineering and everyday life:

| Negative Effects (Where We Reduce Friction) | Positive Effects (Where Friction Is Essential) |
| :--- | :--- |
| Causes **loss of energy**, primarily dissipated as heat. | Enables us to **walk and run** (friction between our feet and the Earth's surface). |
| Causes **wear and tear** of moving machine parts. | Essential for **traction and braking** of wheeled vehicles. |
| Reduced in bearings, between pistons and IC engine cylinder walls, fluid flow in pipes, and aircraft/missile propulsion through air. | Maximized in shoe soles, tires, and brake pads. |

---

## Angle of Friction ($\alpha$)

Remember that the normal force $N$ and friction $f$ are really two perpendicular components of one contact force $R$. The **angle of friction** ($\alpha$) is defined as the angle made by the resultant contact force $R$ with the normal reaction $N$.

![Diagram illustrating the normal force, friction force, and the resultant contact force making the friction angle](assets/angle-of-friction.webp)
*Figure: Geometric relationship between normal force, friction force, total contact force, and the angle of friction.*

From the right triangle formed by $N$, $f$, and $R$:

$$
\tan\alpha = \frac{f}{N}
$$

As the applied force increases, $f$ increases, so $\alpha$ increases. When friction reaches its maximum value $(f_s)_{\max} = \mu_s N$, the angle of friction reaches its maximum value $\alpha_{\max}$:

$$
\tan\alpha_{\max} = \frac{(f_s)_{\max}}{N} = \frac{\mu_s N}{N} = \mu_s
$$

$$
\alpha_{\max} = \tan^{-1}(\mu_s)
$$

---

## Angle of Repose ($\theta$)

Suppose you place a wooden block on a flat plank and slowly tilt one end of the plank upward. At small angles, the block stays put. At one specific tilt angle, the block is just on the verge of sliding down.

![Free-body diagram of a block resting on a rough inclined plane showing weight, normal reaction, and friction](content/jee/physics/rotational-motion/assets/incline-fbd.webp)
*Figure: Free-body diagram of a block on a rough inclined plane, showing weight, normal reaction, and static friction opposing downward sliding.*

The **angle of repose** ($\theta$) is the minimum angle made by an inclined plane with the horizontal such that an object placed on the inclined surface just begins to slide.

### Step-by-Step Derivation on an Inclined Plane

Consider a block of mass $m$ resting on an incline of angle $\theta$. Resolve its weight $mg$ into two components: $mg\cos\theta$ perpendicular to the incline, and $mg\sin\theta$ parallel to the incline (downward).

Perpendicular to the incline, there is no motion, so the normal force balances $mg\cos\theta$:

$$
N = mg\cos\theta
$$

The maximum available static friction acting up the incline is:

$$
(f_s)_{\max} = \mu_s N = \mu_s mg\cos\theta
$$

When the block is just about to slide down the incline, the downward component of weight balances the limiting friction:

$$
(f_s)_{\max} = mg\sin\theta
$$

$$
\mu_s mg\cos\theta = mg\sin\theta
$$

Dividing both sides by $mg\cos\theta$ gives:

$$
\tan\theta = \mu_s
$$

$$
\theta = \tan^{-1}(\mu_s)
$$

Notice that the angle of repose $\theta$ equals the maximum angle of friction $\alpha_{\max}$ both equal $\tan^{-1}(\mu_s)$!

---

## Worked Examples

### Example 1: Direction of Kinetic Friction on Block and Ground

A $1\text{ kg}$ block moves to the right on rough ground with velocity $v = 5\text{ m/s}$ while a force $F = 1\text{ N}$ pulls it to the left. Find the direction of the kinetic friction force (a) on the block exerted by the ground, and (b) on the ground exerted by the block.

**Idea / Strategy:** Kinetic friction always opposes **relative velocity** between the two surfaces in contact, and its direction has nothing to do with the applied force $F$.

**(a) Friction on the block ($f_1$):**
With respect to the ground, the block is moving to the **right** at $5\text{ m/s}$. Therefore, the kinetic friction $f_1$ exerted by the ground on the block acts to the **left** (opposite to the block's velocity).

**(b) Friction on the ground ($f_2$):**
With respect to the block, the ground is moving to the **left** at $5\text{ m/s}$. Therefore, the kinetic friction $f_2$ exerted by the block on the ground acts to the **right** (which also matches Newton's third law, as an equal and opposite reaction to $f_1$).

---

### Example 2: Stopping Distance on a Rough Horizontal Surface

A $10\text{ kg}$ block is sliding on a rough horizontal surface with an initial speed $u = 10\text{ m/s}$. The coefficient of kinetic friction is $\mu_k = 0.5$. Find the distance $S$ travelled by the block before it stops. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Find the normal force $N$, compute the constant kinetic friction $f_k = \mu_k N$ to get the deceleration $a$, and then apply $v^2 = u^2 + 2as$.

**Step 1: Find the normal force $N$.**
Along the vertical direction, there is no acceleration:

$$
N - 10g = 0 \implies N = 10 \times 10 = 100\text{ N}
$$

**Step 2: Find kinetic friction $f_k$ and deceleration $a$.**

$$
f_k = \mu_k N = 0.5 \times 100 = 50\text{ N}
$$

Since $f_k$ is the only horizontal force (opposing motion), by Newton's second law:

$$
F_x = ma \implies 50 = 10a \implies a = 5\text{ m/s}^2\text{ (opposite to velocity)}
$$

**Step 3: Find the stopping distance $S$.**
Using $v^2 = u^2 + 2as$ with $v = 0$, $u = 10\text{ m/s}$, and $a = -5\text{ m/s}^2$:

$$
0^2 = 10^2 + 2(-5)S
$$

$$
10S = 100 \implies S = 10\text{ m}
$$

---

### Example 3: Holding a Book Against a Vertical Wall

A book of mass $M = 1\text{ kg}$ is held against a vertical wall by applying a perpendicular horizontal force $F$. If $\mu_s = 0.2$, what is the minimum value of $F$ needed to keep the book from falling? (Take $g = 9.8\text{ m/s}^2$.)

**Idea / Strategy:** Gravity pulls the book down, so static friction must point upward to hold it. Since the applied force $F$ presses the book into the wall, $F$ directly determines the normal force $N$.

**Step 1: Set up equilibrium conditions.**
- Horizontally: The wall pushes back on the book with normal force $N = F$.
- Vertically: For the book to remain at rest, upward static friction must balance its weight:

$$
f_s = Mg
$$

**Step 2: Apply the limiting friction condition.**
At the minimum holding force $F$, static friction reaches its maximum possible value $(f_s)_{\max} = \mu_s N = \mu_s F$:

$$
Mg = \mu_s F
$$

$$
F = \frac{Mg}{\mu_s} = \frac{1 \times 9.8}{0.2} = 49\text{ N}
$$

---

### Example 4: Block Pressed Against a Vertical Wall by an Angled Force

A $2\text{ kg}$ block rests against a rough vertical wall ($\mu = 0.5$). A force $F$ is applied at an angle of $53^\circ$ below the horizontal (pushing the block upward and into the wall, so the force makes $37^\circ$ with the upward vertical). Find the acceleration and friction force when (i) $F = 20\text{ N}$, (ii) $F = 100\text{ N}$, and (iii) $F = 10\text{ N}$. (Take $g = 10\text{ m/s}^2$, $\sin 37^\circ = \frac{3}{5}$, $\cos 37^\circ = \frac{4}{5}$.)

**Idea / Strategy:** Always start by **assuming no relative slipping** ($a = 0$). Calculate the normal force $N = F\sin 37^\circ$, find $(f_s)_{\max} = \mu N$, and solve for the required static friction $f$ to maintain equilibrium. If $|f| \le (f_s)_{\max}$, the assumption is correct; if $|f| > (f_s)_{\max}$, the block slips and kinetic friction $f_k = \mu N$ acts opposite to the direction of motion.

**(i) Case $F = 20\text{ N}$:**

$$
N = F\sin 37^\circ = 20 \times \frac{3}{5} = 12\text{ N}
$$

$$
(f_s)_{\max} = \mu N = 0.5 \times 12 = 6\text{ N}
$$

Assuming no slipping and taking upward friction $f$:

$$
f + F\cos 37^\circ = 2g \implies f + 20 \times \frac{4}{5} = 20 \implies f + 16 = 20 \implies f = 4\text{ N}
$$

Since $f = 4\text{ N} < (f_s)_{\max} = 6\text{ N}$, our assumption is **correct**. Thus, $a = 0$ and $f = 4\text{ N}$ (upward).

**(ii) Case $F = 100\text{ N}$:**

$$
N = F\sin 37^\circ = 100 \times \frac{3}{5} = 60\text{ N}
$$

$$
(f_s)_{\max} = 0.5 \times 60 = 30\text{ N}
$$

Assuming no slipping:

$$
f + F\cos 37^\circ = 20 \implies f + 100 \times \frac{4}{5} = 20 \implies f + 80 = 20 \implies f = -60\text{ N}
$$

The negative sign means $60\text{ N}$ of downward static friction is required. Since $60\text{ N} > (f_s)_{\max} = 30\text{ N}$, our assumption is **wrong**. Because the upward component $80\text{ N}$ exceeds the downward weight $20\text{ N}$, the block moves **upward**, and kinetic friction $f_k = 0.5 \times 60 = 30\text{ N}$ acts **downward**:

$$
80 - 30 - 20 = 2a \implies 30 = 2a \implies a = 15\text{ m/s}^2\text{ (upward)}
$$

**(iii) Case $F = 10\text{ N}$:**

$$
N = 10 \times \frac{3}{5} = 6\text{ N}
$$

$$
(f_s)_{\max} = 0.5 \times 6 = 3\text{ N}
$$

Assuming no slipping:

$$
f + 10 \times \frac{4}{5} = 20 \implies f + 8 = 20 \implies f = 12\text{ N}
$$

Since $12\text{ N} > (f_s)_{\max} = 3\text{ N}$, our assumption is **wrong**. Because the downward weight $20\text{ N}$ exceeds the upward component $8\text{ N}$, the block moves **downward**, and kinetic friction $f_k = 0.5 \times 6 = 3\text{ N}$ acts **upward**:

$$
20 - 3 - 8 = 2a \implies 9 = 2a \implies a = 4.5\text{ m/s}^2\text{ (downward)}
$$

---

### Example 5: Block on an Accelerating Bus

A $2\text{ kg}$ block rests on the floor of a bus where the coefficient of friction is $\mu = 0.4$. (Take $g = 10\text{ m/s}^2$.)
(a) Find the maximum acceleration $a_{\max}$ of the bus such that the block does not slip with respect to the bus.
(b) If the bus accelerates at $a = 5\text{ m/s}^2$ and the block is initially $8\text{ m}$ ahead of the rear wall $A$, find the time after which the block hits surface $A$.

**Idea / Strategy:** Analyze the block in the **non-inertial frame of the bus** by applying a backward pseudo force $ma$. Compare the required friction with $(f_s)_{\max} = \mu mg$.

**(a) Maximum acceleration without slipping:**
In the bus frame, the backward pseudo force $2a$ is balanced by forward static friction $f$:

$$
f - 2a = 0 \implies f = 2a
$$

At maximum acceleration, $f$ reaches $(f_s)_{\max} = \mu N = \mu (2g)$:

$$
\mu (2g) = 2a_{\max} \implies a_{\max} = \mu g = 0.4 \times 10 = 4\text{ m/s}^2
$$

**(b) Slip time when $a = 5\text{ m/s}^2$:**
Here, $N = 2g = 20\text{ N}$, so $(f_s)_{\max} = 0.4 \times 20 = 8\text{ N}$.
The backward pseudo force is:

$$
f_{\text{req}} = 2a = 2 \times 5 = 10\text{ N}
$$

Since $10\text{ N} > 8\text{ N}$, the block slips backward relative to the bus, and forward kinetic friction $f_k = 8\text{ N}$ acts on it. Its relative acceleration backward is:

$$
a_{\text{rel}} = \frac{10 - 8}{2} = 1\text{ m/s}^2
$$

Starting from rest relative to the bus, the time $t$ to cover $s = 8\text{ m}$ is:

$$
s = \frac{1}{2} a_{\text{rel}} t^2 \implies 8 = \frac{1}{2}(1)t^2 \implies t^2 = 16 \implies t = 4\text{ s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Total Contact Force** | $R = \sqrt{f^2 + N^2}$ | Resultant of normal force $N$ and friction $f$ ($\text{N}$) |
| **Limiting Static Friction** | $(f_s)_{\max} = \mu_s N$ | Maximum static friction before slipping begins ($\text{N}$) |
| **Static Friction Range** | $0 \le f_s \le \mu_s N$ | Self-adjusting force while surfaces are at rest ($\text{N}$) |
| **Kinetic Friction** | $f_k = \mu_k N$ | Constant friction during relative slipping ($\text{N}$); $\mu_k < \mu_s$ |
| **Angle of Friction** | $\tan\alpha = \frac{f}{N}$, $\tan\alpha_{\max} = \mu_s$ | Angle between contact force $R$ and normal $N$ ($\text{rad}$ or $^\circ$) |
| **Angle of Repose** | $\theta = \tan^{-1}(\mu_s)$ | Minimum incline angle for a block to just start sliding ($\text{rad}$ or $^\circ$) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Automatically plugging $f = \mu_s N$ for every static friction problem.
   **Right:** $\mu_s N$ is only the *maximum* (limiting) value. Actual static friction equals whatever force is required to prevent slipping, as long as $f_{\text{req}} \le \mu_s N$ (as seen in Example 4(i), where $(f_s)_{\max} = 6\text{ N}$ but $f_s = 4\text{ N}$).

2. **Wrong:** Assuming friction always opposes the *applied force* or always opposes *motion*.
   **Right:** Kinetic friction opposes **relative velocity** (independent of applied force), and static friction opposes **impending relative motion**. On an accelerating bus (Example 5), friction actually pushes the block *forward*!

3. **Wrong:** Thinking a larger contact area increases friction.
   **Right:** By the first laws of both static and kinetic friction, friction is **independent of the apparent area of contact** and depends only on $N$ and the surface pair ($\mu$).

4. **Wrong:** Confusing $\mu_s$ and $\mu_k$ once slipping starts.
   **Right:** Once $F_{\text{ext}} > \mu_s N$, the block slips and friction drops to $f_k = \mu_k N$ (unless only one $\mu$ is given, in which case $\mu_s = \mu_k = \mu$).

---

## Quick Check (Try It Yourself)

1. A $4\text{ kg}$ block rests on a rough horizontal floor with $\mu_s = 0.5$ and $\mu_k = 0.4$. If a horizontal force of $15\text{ N}$ is applied to the block, what is the friction force acting on it? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

First, find the normal force and limiting friction:

$$N = mg = 4 \times 10 = 40\text{ N}$$

$$(f_s)_{\max} = \mu_s N = 0.5 \times 40 = 20\text{ N}$$

Since the applied force $15\text{ N}$ is less than $(f_s)_{\max} = 20\text{ N}$, the block does not slip. Static friction adjusts to match the applied force, so $f_s = 15\text{ N}$.

</details>

2. A block placed on an inclined plane just begins to slide when the inclination reaches $37^\circ$. What is the coefficient of static friction $\mu_s$ between the block and the plane, and what is the maximum angle of friction $\alpha_{\max}$? (Use $\tan 37^\circ = \frac{3}{4}$.)

<details>
<summary>Show Answer & Explanation</summary>

The angle at which the block just begins to slide is the angle of repose, $\theta = 37^\circ$. Using $\tan\theta = \mu_s$:

$$\mu_s = \tan 37^\circ = \frac{3}{4} = 0.75$$

Since $\tan\alpha_{\max} = \mu_s$, the maximum angle of friction is also $\alpha_{\max} = 37^\circ$.

</details>

3. A $5\text{ kg}$ block is held against a rough vertical wall ($\mu_s = 0.25$) by a perpendicular horizontal force $F$. What minimum force $F$ is required to keep the block from slipping down? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Here, $N = F$, and for the block to stay at rest, $(f_s)_{\max} = Mg$:

$$\mu_s F = Mg \implies F = \frac{Mg}{\mu_s} = \frac{5 \times 10}{0.25} = 200\text{ N}$$

</details>

