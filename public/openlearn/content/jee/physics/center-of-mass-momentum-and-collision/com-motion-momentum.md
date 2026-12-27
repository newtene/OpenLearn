# Motion of Center of Mass and Linear Momentum Conservation

## Introduction

Have you ever wondered why a spinning wrench tossed across a room looks like it is wobbling chaotically, yet somehow follows a smooth, predictable arc? Or why a small rowboat drifts backward the moment you step forward onto the dock? Both of these everyday moments are governed by one of the cleanest ideas in mechanics: the **motion of the center of mass (COM)** and the **conservation of linear momentum**.

Instead of tracking every single atom or rotating part of a complex object, physics lets us summarize the entire system's translational motion with a single representative point its center of mass. Even when parts of a system push, pull, collide, or explode, the center of mass obeys Newton's laws as if the whole mass of the system were concentrated there and only external forces acted on it.

**Prerequisites:** Before diving in, you should be comfortable with basic vectors, Newton's second and third laws of motion, projectile motion, kinetic energy ($\frac{1}{2}mv^2$), and the work-energy theorem ($W_{\text{all}} = \Delta KE$).

---

## Displacement of the Center of Mass

Imagine two friends standing on a flat, frictionless sheet of ice. If one friend takes a step to the right and the other steps to the left, how much does the "average position" of the two-person system shift? Because the center of mass is a mass-weighted average of particle positions, any shift in individual positions produces a mass-weighted shift in the center of mass.

For a system of particles with masses $m_1, m_2, \dots, m_n$ at position vectors $\vec{r}_1, \vec{r}_2, \dots, \vec{r}_n$, the position vector of the center of mass is:

$$
\vec{r}_{\text{cm}} = \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2 + \dots}{m_1 + m_2 + \dots}
$$

If each particle undergoes a small displacement $d\vec{r}_1, d\vec{r}_2, \dots$, we take the differential of both sides:

$$
d\vec{r}_{\text{cm}} = \frac{m_1 d\vec{r}_1 + m_2 d\vec{r}_2 + \dots}{m_1 + m_2 + \dots}
$$

Summing these small displacements over any finite interval gives the **displacement of the center of mass** due to the displacements $\Delta \vec{r}_1, \Delta \vec{r}_2, \dots$ of the individual particles:

$$
\Delta \vec{r}_{\text{cm}} = \frac{m_1 \Delta \vec{r}_1 + m_2 \Delta \vec{r}_2 + \dots}{m_1 + m_2 + \dots}
$$

Notice how powerful this is: if the center of mass does not move ($\Delta \vec{r}_{\text{cm}} = \vec{0}$), then the numerator must be zero, meaning $m_1 \Delta \vec{r}_1 + m_2 \Delta \vec{r}_2 + \dots = \vec{0}$.

---

## Velocity of Center of Mass and Total Linear Momentum

To see how fast the center of mass moves, we track how its position changes with time. Differentiating the position equation with respect to time $t$ connects the velocity of the center of mass directly to the velocities of all particles in the system.

Let $M = m_1 + m_2 + \dots + m_n$ be the total mass of the system. Multiplying $\vec{r}_{\text{cm}}$ by $M$ and differentiating with respect to $t$:

$$
M \vec{v}_{\text{cm}} = m_1 \frac{d\vec{r}_1}{dt} + m_2 \frac{d\vec{r}_2}{dt} + m_3 \frac{d\vec{r}_3}{dt} + \dots + m_n \frac{d\vec{r}_n}{dt}
$$

Since $\frac{d\vec{r}_i}{dt} = \vec{v}_i$ is the velocity of the $i$-th particle, this becomes:

$$
M \vec{v}_{\text{cm}} = m_1 \vec{v}_1 + m_2 \vec{v}_2 + m_3 \vec{v}_3 + \dots + m_n \vec{v}_n = \sum m_i \vec{v}_i
$$

The right-hand side is simply the sum of the linear momenta of all individual particles the **total momentum of the system**, $\vec{P}_{\text{system}}$:

$$
\vec{P}_{\text{system}} = M \vec{v}_{\text{cm}}
$$

In words, the velocity of the center of mass is the ratio of the total momentum of the system to the total mass of the system.

---

## Acceleration of Center of Mass: Internal vs. External Forces

Now, what causes the center of mass to speed up, slow down, or change direction? Differentiating the velocity relation with respect to time $t$ gives the acceleration of the center of mass:

$$
M \vec{a}_{\text{cm}} = m_1 \frac{d\vec{v}_1}{dt} + m_2 \frac{d\vec{v}_2}{dt} + m_3 \frac{d\vec{v}_3}{dt} + \dots + m_n \frac{d\vec{v}_n}{dt} = m_1 \vec{a}_1 + m_2 \vec{a}_2 + \dots + m_n \vec{a}_n
$$

By Newton's second law, $m_i \vec{a}_i$ is the net force acting on the $i$-th particle. Summing over all particles gives the net force on the entire system:

$$
\vec{a}_{\text{cm}} = \frac{\text{Net force on system}}{M} = \frac{\text{Net External Force} + \text{Net Internal Force}}{M}
$$

Here is the key insight: for any **internal force** (such as friction between a person's shoes and a boat, tension in a spring connecting two blocks, or the explosive force inside a shell), both the action and the reaction act on particles *inside* the system. By Newton's third law, these action-reaction pairs are equal in magnitude and opposite in direction, so their vector sum is strictly zero:

$$
\vec{F}_{\text{internal, net}} = \vec{0}
$$

Therefore, internal forces play **no role** in the motion of the center of mass, leaving:

$$
\vec{F}_{\text{ext}} = M \vec{a}_{\text{cm}}
$$

where $\vec{F}_{\text{ext}}$ is the vector sum of all external forces acting on the system.

---

## Principle of Conservation of Linear Momentum

If no net external force acts on a system of particles, the equation $\vec{F}_{\text{ext}} = M \vec{a}_{\text{cm}}$ immediately tells us what happens:

1. Since $\vec{F}_{\text{ext}} = \vec{0}$, the acceleration of the center of mass is zero ($\vec{a}_{\text{cm}} = \vec{0}$).
2. Zero acceleration means the velocity of the center of mass must remain constant ($\vec{v}_{\text{cm}} = \text{constant}$).
3. Since $\vec{P}_{\text{system}} = M \vec{v}_{\text{cm}}$, the total linear momentum of the system must also remain constant.

$$
\vec{F}_{\text{ext}} = \vec{0} \implies \vec{a}_{\text{cm}} = \vec{0} \implies \vec{v}_{\text{cm}} = \text{constant} \implies \vec{P}_{\text{system}} = \text{constant}
$$

**Principle of Conservation of Linear Momentum:** *If the resultant external force on a system is zero, then the net linear momentum of the system must remain constant.*

This gives rise to two important zero-external-force cases, plus a third case when external forces are present:

```mermaid
flowchart TD
    A["Analyze Net External Force (F_ext) on System"] --> B{"Is F_ext = 0?"}
    B -- "Yes" --> C["a_cm = 0 and P_system = constant"]
    C --> D{"Was COM initially at rest (v_cm = 0)?"}
    D -- "Yes" --> E["COM stays at rest: delta_r_cm = 0"]
    D -- "No" --> F["COM moves with constant v_cm"]
    B -- "No" --> G["M * a_cm = F_ext (Internal forces still cannot alter COM path)"]
```

### Case 1: COM at Rest ($\vec{F}_{\text{ext}} = \vec{0}$ and $\vec{v}_{\text{cm}} = \vec{0}$)

When the system starts from rest with no net external force, the COM stays at its original position ($\Delta \vec{r}_{\text{cm}} = \vec{0}$). Individual parts may move due to internal forces, but their momenta always add up to zero:
- A bomb at rest explodes into fragments flying in different directions; the COM remains at the explosion point.
- Two people standing on a frictionless platform push each other; their net momentum remains zero.
- A person walks on a boat floating in still water; the boat shifts oppositely so the COM stays fixed.
- Two blocks on a smooth horizontal surface are pushed apart by a compressed light spring; their velocities are in opposite directions with zero net momentum.

![Skaters action reaction com](content/jee/physics/newtons-laws-of-motion-and-friction/assets/newtons-third-law-skaters.webp)
*Figure: Skaters action reaction com*

### Case 2: COM Moving with Uniform Velocity ($\vec{F}_{\text{ext}} = \vec{0}$ and $\vec{v}_{\text{cm}} \neq \vec{0}$)

If the system is already moving and no net external force acts, the COM keeps moving at its initial constant velocity $\vec{v}_{\text{cm}}$:
- A moving bomb explodes mid-air (ignoring gravity during the brief explosion, or looking at horizontal motion); the COM continues along the original path.
- A child jumps off a moving flatcar on a frictionless track; the horizontal momentum of the child-car system is conserved.
- Two moving blocks connected by a light spring on a smooth horizontal surface interact only via the spring force; the COM moves at constant velocity.

---

## Accelerated Motion of the Center of Mass ($\vec{F}_{\text{ext}} \neq \vec{0}$)

When an external force *does* act on the system, the center of mass moves as if the entire mass of the system were concentrated at the COM and the external force were applied directly to it completely unaffected by internal forces.

### Rotating Axe in Projectile Motion

Suppose an axe is thrown into the air at an angle $\theta$ with the horizontal. While in flight, the axe tumbles and rotates in a complicated way. Yet the only external force acting on it is gravity (acting downward). Because gravity acts on the system as a whole, the **center of mass** of the rotating axe follows a clean, simple **parabolic trajectory** just like a point-mass projectile.

![Strobe diagram of a tossed spoon rotating around its center of mass along a parabolic trajectory](assets/thrown-spoon-com-parabola.webp)
*Figure: Equal-time strobe snapshots of a tossed rigid body show it rotating around its center of mass while the center of mass itself traces a smooth parabolic trajectory under gravity.*

### Mid-Air Explosion of a Projectile

Similarly, if a shell or projectile is launched into the air and explodes mid-flight due to internal chemical forces, those explosive forces are purely **internal** to the system of fragments. They cannot change the motion of the center of mass. As long as no fragment has hit the ground yet, the center of mass continues along the exact same parabolic trajectory and lands at the exact range where the original unbroken projectile would have landed.

---

## Progressive Worked Examples

### Example 1: Mid-Air Explosion of a Projectile

A projectile is fired at a speed of $100\text{ m/s}$ at an angle of $37^\circ$ above the horizontal. At the highest point, the projectile breaks into two parts of mass ratio $1 : 3$, the lighter piece coming to rest. Find the distance from the launching point to the point where the heavier piece lands. (Take $g = 10\text{ m/s}^2$, $\sin 37^\circ = \frac{3}{5}$, $\cos 37^\circ = \frac{4}{5}$.)

![Parabolic trajectory diagram of a projectile launched at angle theta with initial speed u](content/jee/physics/motion-in-two-dimensions/assets/projectile-motion.webp)
*Figure: Parabolic projectile trajectory labeled with initial speed u, launch angle theta, maximum height y, and horizontal range x, representing the undisturbed path followed by the system's center of mass.*

**Idea / Strategy:** Because the breaking is caused by internal forces, the center of mass continues along the original parabolic trajectory and lands at the original horizontal range $x_{\text{COM}}$. Once we know where the lighter piece lands, we can use the COM position formula to find where the heavier piece lands.

**Step 1: Find the landing position of the center of mass.**
The range of the original projectile is:

$$
x_{\text{COM}} = \frac{2 u^2 \sin\theta \cos\theta}{g} = \frac{2 \times 10^4 \times \frac{3}{5} \times \frac{4}{5}}{10}\text{ m} = 960\text{ m}
$$

**Step 2: Find the landing position of the lighter fragment.**
At the highest point (which is horizontally at half the range, $\frac{960}{2} = 480\text{ m}$), the lighter fragment of mass $m$ comes to rest. It therefore falls straight down vertically and lands at:

$$
x_1 = 480\text{ m}
$$

**Step 3: Use the COM position formula to find $x_2$.**
Let the masses be $m$ and $3m$, and let the heavier fragment land at $x_2$. At the instant both fragments reach the ground:

$$
x_{\text{COM}} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}
$$

$$
960 = \frac{(m)(480) + (3m)(x_2)}{m + 3m}
$$

Cancel $m$ and multiply both sides by $4$:

$$
3840 = 480 + 3 x_2 \implies 3 x_2 = 3360 \implies x_2 = 1120\text{ m}
$$

The heavier piece lands **$1120\text{ m}$** from the launching point.

---

### Example 2: Man Walking on a Plank on a Smooth Surface

A man of mass $m_1$ stands at one end $A$ of a plank of mass $m_2$ and length $l$, resting on a smooth (frictionless) horizontal surface. The surface between the man and the plank is rough so he can walk. If the man walks from $A$ to the other end $B$, find the displacement of the plank.

**Idea / Strategy:** The friction between the man and the plank is an internal force for the man-plank system, and the ground is frictionless. With zero net horizontal external force and the system starting from rest, the horizontal position of the COM cannot change ($\Delta \vec{s}_{\text{cm}} = \vec{0}$).

**Step 1: Set up the displacements.**
Since $\vec{P}_{\text{sys}} = \vec{0}$ and $\vec{F}_{\text{ext, }x} = 0$, we have $\vec{v}_{\text{cm}} = \vec{0}$ and $\Delta \vec{s}_{\text{cm}} = \vec{0}$.
Suppose the man walks toward the right (from $A$ to $B$ along the plank) and the plank recoils toward the left by a distance $x$.
Because the plank moved left by $x$ while the man walked a distance $l$ relative to the plank toward the right, the man's net displacement relative to the ground is $(l - x)$ toward the right.

**Step 2: Apply $\Delta x_{\text{cm}} = 0$.**

$$
m_1 (l - x) - m_2 x = 0
$$

$$
m_1 l - m_1 x - m_2 x = 0 \implies m_1 l = (m_1 + m_2)x
$$

$$
x = \frac{m_1 l}{m_1 + m_2} \text{ (to the left)}
$$

Writing the plank's displacement as a signed quantity $S_2$ (taking the man's walking direction as positive):

$$
S_2 = -\frac{m_1 l}{m_1 + m_2}
$$

---

### Example 3: Child Jumping from a Moving Car

A flat car of mass $M$ with a child of mass $m$ is moving with a velocity $v_1$ on a frictionless horizontal surface. The child jumps in the direction of motion of the car with a velocity $u$ with respect to the car. Find the final velocities of the car and the child after the jump.

**Idea / Strategy:** There is no external horizontal force acting on the car-child system, so horizontal linear momentum is conserved. Be careful to express the child's velocity in the ground frame using the car's *final* velocity!

**Step 1: Express the final velocities in the ground frame.**
Let the car attain a final velocity $v_2$ in the original direction of motion (less than $v_1$, because the child pushes backward on the car to jump forward).
Since the child jumps with velocity $u$ *with respect to the car* in the direction of motion, the child's velocity with respect to the ground is:

$$
v_{\text{child}} = u + v_2
$$

**Step 2: Apply conservation of linear momentum.**

$$
P_{\text{initial}} = P_{\text{final}}
$$

$$
(M + m) v_1 = M v_2 + m (u + v_2)
$$

$$
(M + m) v_1 = (M + m) v_2 + m u
$$

**Step 3: Solve for $v_2$ and $u + v_2$.**
Velocity of the car after the jump:

$$
v_2 = \frac{(M + m)v_1 - m u}{M + m}
$$

Velocity of the child after the jump:

$$
u + v_2 = u + \frac{(M + m)v_1 - m u}{M + m} = \frac{(M + m)v_1 + M u}{M + m}
$$

---

### Example 4: Man Jumping from a Boat (Momentum Conservation + Work-Energy Theorem)

A man of mass $2\text{ kg}$ is standing on a boat of mass $1\text{ kg}$, both initially at rest on still water (ignore water resistance). The man jumps horizontally at $6\text{ m/s}$ with respect to the final velocity of the boat. Find the work done by the man, $W_{\text{man}}$.

**Idea / Strategy:** No external horizontal force acts on the man-boat system, so momentum is conserved. After finding the final speeds of both the man and the boat, we apply the work-energy theorem: the work done by internal muscular forces of the man equals the change in kinetic energy of the system ($W_{\text{man}} = KE_f - KE_i$).

**Step 1: Set up momentum conservation and relative velocity.**
Let the man jump to the right with speed $v_M$ and the boat recoil to the left with speed $v_B$.
By conservation of linear momentum (taking right as positive):

$$
m_M v_M - m_B v_B = 0 \implies 2 v_M = 1 v_B \implies v_B = 2 v_M
$$

The speed of the man relative to the final velocity of the boat is $6\text{ m/s}$:

$$
v_M - (-v_B) = 6 \implies v_M + v_B = 6
$$

**Step 2: Solve for $v_M$ and $v_B$.**
Substituting $v_B = 2 v_M$:

$$
v_M + 2 v_M = 6 \implies 3 v_M = 6 \implies v_M = 2\text{ m/s}
$$

$$
v_B = 4\text{ m/s}
$$

**Step 3: Apply the work-energy theorem.**
Initially both are at rest, so $KE_i = 0$. After the jump:

$$
KE_f = \frac{1}{2} m_B v_B^2 + \frac{1}{2} m_M v_M^2 = \frac{1}{2}(1)(4)^2 + \frac{1}{2}(2)(2)^2 = 8 + 4 = 12\text{ J}
$$

Therefore, the work done by the man is:

$$
W_{\text{man}} = KE_f - KE_i = 12\text{ J} - 0 = 12\text{ J}
$$

---

### Example 5: Block Sliding Up a Movable Wedge

A block of mass $m$ is kept at the base (edge) of a smooth movable wedge of mass $M$ resting on a smooth horizontal floor. If a horizontal velocity $V_s$ is given to the block toward the wedge, find the maximum height $h_{\max}$ reached by the block on the wedge.

**Idea / Strategy:** Because all surfaces are smooth, there is no external horizontal force on the block-wedge system, so horizontal momentum is conserved. At the maximum height, the block stops sliding relative to the wedge ($v_y = 0$), meaning both move horizontally with the same velocity $v_x$. We then use the work-energy theorem to relate the loss in kinetic energy to the gravitational work done.

**Step 1: Apply horizontal momentum conservation.**

$$
P_i = P_f
$$

$$
m V_s + 0 = m v_x + M v_x
$$

$$
v_x = \frac{m V_s}{M + m}
$$

**Step 2: Apply the work-energy theorem ($W_{\text{all}} = \Delta KE$).**
The normal force between the block and wedge is internal to the system and does zero net work. Only gravity does work ($W_g = -m g h_{\max}$):

$$
-m g h_{\max} = \frac{1}{2} m v_x^2 + \frac{1}{2} M v_x^2 - \frac{1}{2} m V_s^2
$$

$$
-m g h_{\max} = \frac{1}{2}(m + M) v_x^2 - \frac{1}{2} m V_s^2
$$

**Step 3: Substitute $v_x$ and solve for $h_{\max}$.**

$$
-m g h_{\max} = \frac{1}{2}(m + M)\left(\frac{m V_s}{M + m}\right)^2 - \frac{1}{2} m V_s^2 = \frac{m^2 V_s^2}{2(M + m)} - \frac{1}{2} m V_s^2
$$

Divide through by $-mg$:

$$
h_{\max} = \frac{V_s^2}{2g} - \frac{m V_s^2}{2(M + m)g} = \frac{M V_s^2}{2(M + m)g}
$$

---

### Example 6: Two Blocks Connected by a Light Spring on a Smooth Surface

Two blocks, each of mass $1\text{ kg}$, lie on a frictionless horizontal surface. The rear block moves with a speed of $2\text{ m/s}$ toward the front block, which is initially at rest. A light spring of spring constant $k = 50\text{ N/m}$ is attached to the front block. Find the maximum compression of the spring.

![Diagram of two rectangular blocks connected by a coiled spring](assets/two-blocks-spring-system.webp)
*Figure: Two blocks connected by a light spring interact purely through internal spring forces, conserving total horizontal momentum while converting kinetic energy into elastic potential energy at maximum compression.*

**Idea / Strategy:** Maximum compression occurs at the instant the two blocks stop approaching each other meaning both blocks move with a common velocity $V$. Since there is no external horizontal force, linear momentum is conserved. The drop in kinetic energy between the initial state and the maximum-compression state is stored entirely as elastic potential energy in the spring.

**Step 1: Find the common speed $V$ at maximum compression.**
By conservation of linear momentum:

$$
(1\text{ kg})(2\text{ m/s}) = (1\text{ kg})V + (1\text{ kg})V
$$

$$
2 = 2V \implies V = 1\text{ m/s}
$$

**Step 2: Calculate initial and final kinetic energies.**

$$
KE_i = \frac{1}{2}(1\text{ kg})(2\text{ m/s})^2 = 2\text{ J}
$$

$$
KE_f = \frac{1}{2}(1\text{ kg})(1\text{ m/s})^2 + \frac{1}{2}(1\text{ kg})(1\text{ m/s})^2 = 1\text{ J}
$$

**Step 3: Equate the lost kinetic energy to the elastic potential energy of the spring.**

$$
\frac{1}{2} k x^2 = KE_i - KE_f
$$

$$
\frac{1}{2}(50\text{ N/m}) x^2 = 2\text{ J} - 1\text{ J} = 1\text{ J}
$$

$$
25 x^2 = 1 \implies x^2 = \frac{1}{25} \implies x = 0.2\text{ m}
$$

The maximum compression of the spring is **$0.2\text{ m}$**.

---

## Quick Formula Summary

Before tackling practice problems, keep these core equations in one place. Each one follows directly from taking the mass-weighted average of particle motion.

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| COM Displacement | $\Delta \vec{r}_{\text{cm}} = \frac{m_1 \Delta \vec{r}_1 + m_2 \Delta \vec{r}_2 + \dots}{m_1 + m_2 + \dots}$ | Shift of COM due to particle displacements ($\text{m}$) |
| COM Velocity & Momentum | $M \vec{v}_{\text{cm}} = \sum m_i \vec{v}_i = \vec{P}_{\text{system}}$ | Total linear momentum of system ($\text{kg}\cdot\text{m/s}$ or $\text{N}\cdot\text{s}$) |
| COM Acceleration | $M \vec{a}_{\text{cm}} = \sum m_i \vec{a}_i = \vec{F}_{\text{ext}}$ | Net external force equals total mass times COM acceleration ($\text{N}$) |
| Momentum Conservation | $\vec{F}_{\text{ext}} = \vec{0} \implies \vec{P}_{\text{system}} = \text{const.}$ | Holds when net external force is zero ($\vec{a}_{\text{cm}} = \vec{0}$, $\vec{v}_{\text{cm}} = \text{const.}$) |
| Plank Displacement ($\Delta x_{\text{cm}} = 0$) | $S_2 = -\frac{m_1 l}{m_1 + m_2}$ | Recoil displacement of plank of mass $m_2$ when $m_1$ walks $l$ ($\text{m}$) |
| Work by Internal Forces | $W_{\text{int}} = KE_f - KE_i$ | Change in system kinetic energy when external work is zero ($\text{J}$) |

---

## Common Mistakes and JEE Traps

1. **Trap: Thinking internal forces can change the COM trajectory.**
   - **Wrong:** "When a shell explodes mid-air, the explosion pushes the center of mass off its parabolic path."
   - **Right:** Explosive forces are internal and cancel in action-reaction pairs ($\vec{F}_{\text{int, net}} = \vec{0}$). As long as no fragment has hit the ground, the COM continues along the exact original parabolic trajectory.

2. **Trap: Mixing up relative velocity and ground-frame velocity in jump/recoil problems.**
   - **Wrong:** Writing $(M + m)v_1 = M v_2 + m u$ when the child jumps with velocity $u$ *relative to the car*.
   - **Right:** Momentum conservation must use velocities in a single inertial (ground) frame: $(M + m)v_1 = M v_2 + m(u + v_2)$, because the child's ground velocity is $u + v_2$.

3. **Trap: Assuming kinetic energy is conserved whenever momentum is conserved.**
   - **Wrong:** Assuming $KE_f = KE_i$ when a man jumps from a boat or when two blocks compress a spring.
   - **Right:** In a jump, internal muscular work *increases* kinetic energy ($W_{\text{man}} = KE_f - KE_i > 0$). In a spring compression, kinetic energy is temporarily *stored* as elastic potential energy ($\frac{1}{2}kx^2 = KE_i - KE_f$).

4. **Trap: Forgetting that the block and movable wedge share a common velocity at maximum height.**
   - **Wrong:** Setting the block's total kinetic energy to zero at $h_{\max}$ and writing $mgh_{\max} = \frac{1}{2}mV_s^2$.
   - **Right:** Only the vertical velocity $v_y$ is zero at $h_{\max}$; both the block and the wedge still move horizontally with common speed $v_x = \frac{mV_s}{M + m}$, so $h_{\max} = \frac{M V_s^2}{2(M + m)g} < \frac{V_s^2}{2g}$.

---

## Quick Check (Try It Yourself)

### Question 1
A block of mass $M$ is placed on the top of a bigger wedge-shaped block of mass $10M$ resting on a frictionless horizontal surface, as in a frictionless release-from-rest setup where the base length of the bigger block is $2.2\text{ m}$. All surfaces are frictionless, and the system is released from rest. How far does the bigger block move by the instant the smaller block reaches the ground?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $0.2\text{ m}$

There is no external horizontal force on the two-block system, and it starts from rest, so the horizontal position of the center of mass remains unchanged ($\Delta x_{\text{cm}} = 0$).

If the bigger block moves toward the right by a distance $X$, the smaller block moves toward the left by a distance $(2.2 - X)$ relative to the ground. Setting the mass-weighted horizontal displacement to zero:

$$
M(2.2 - X) = 10M X
$$

$$
2.2 - X = 10X \implies 11X = 2.2 \implies X = 0.2\text{ m}
$$

</details>

### Question 2
A shell is fired from a cannon with a speed of $100\text{ m/s}$ at an angle of $60^\circ$ with the horizontal (positive $x$-direction). At the highest point of its trajectory, the shell explodes into two equal fragments. One fragment moves along the negative $x$-direction with a speed of $50\text{ m/s}$. What is the speed of the other fragment immediately after the explosion?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $150\text{ m/s}$ along the positive $x$-direction

At the highest point of the trajectory, the shell's velocity is purely horizontal:

$$
v_M = u \cos 60^\circ = 100 \times \frac{1}{2} = 50\text{ m/s}
$$

Because the explosion is an internal process, horizontal linear momentum is conserved. Let the total mass be $m$, so each fragment has mass $\frac{m}{2}$:

$$
m v_M = -\frac{m}{2} v_1 + \frac{m}{2} v_2
$$

$$
2 v_M = v_2 - v_1 \implies v_2 = 2 v_M + v_1 = 2(50) + 50 = 150\text{ m/s}
$$

</details>

### Question 3
A man of mass $m$ is standing on a platform of mass $M$ kept on smooth ice. If the man starts moving on the platform with a speed $v$ relative to the platform, with what speed relative to the ice does the platform recoil?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\frac{m v}{M + m}$

Taking the man and platform as the system, there is no external horizontal force, and the system starts from rest. Suppose the man moves at speed $w$ to the right and the platform recoils at speed $V$ to the left, both relative to the ice.

The speed of the man relative to the platform is:

$$V + w = v \implies w = v - V$$

By conservation of linear momentum:

$$0 = M V - m w \implies M V = m(v - V)$$

$$V(M + m) = m v \implies V = \frac{m v}{M + m}$$

</details>

