# Energy and the Work-Kinetic Energy Theorem

## Introduction

Why does a moving cricket ball hurt your hand if you hold your palm rigid, yet feel gentle when you pull your hand backward while catching it? And why can a heavy truck rolling at a modest speed do just as much damage as a light sports car racing down a highway? Both questions point directly to **energy** and the **Work-Kinetic Energy Theorem** one of the most powerful problem-solving tools in mechanics.

Instead of tracking acceleration and time at every instant using Newton's laws, the Work-Kinetic Energy Theorem connects the **net work** done by all forces acting on an object directly to the **change in its speed** (via kinetic energy). Whether a force is constant like gravity, variable like a spring, or dissipative like air resistance and friction, this single scalar equation lets you jump straight from the initial state to the final state.

**Prerequisites:** Before diving into this lesson, you should be comfortable with Newton's second law ($\Sigma \vec{F} = m\vec{a}$), drawing Free-Body Diagrams (FBDs), calculating work done by constant and variable forces ($W = \int \vec{F} \cdot d\vec{s}$), and basic single-variable calculus.

---

## What Is Energy?

Before we connect work to motion, we need a clear picture of what **energy** is. In everyday life, we say someone has "a lot of energy" when they can run, lift, or get things done. Physics uses that exact same intuition.

![Diagram showing energy types, units in joules, and potential and kinetic energy relationships](assets/energy-diagram.webp)
*Figure: Overview of energy, its measurement in joules, and the relationship between kinetic and potential energy.*

The **energy** of a body is defined as its **capacity of doing work**.

Because energy measures the capacity to do work, it shares the exact same nature, units, and dimensions as work:

- **Quantity type:** Energy is a **scalar quantity** (it has magnitude only, no direction).
- **SI / MKS units:** $\text{joule}$ ($\text{J}$) or $\text{watt-second}$ ($\text{W}\cdot\text{s}$   written as watt second).
- **CGS unit:** $\text{erg}$, where $10^7\text{ erg} = 1\text{ joule}$.
- **Other common units:**
  - $1\text{ eV} = 1.6 \times 10^{-19}\text{ joule}$ (used in atomic and nuclear physics)
  - $1\text{ kWh} = 3.6 \times 10^6\text{ joule}$ (used for electrical energy)
- **Dimensions:** $[M^1 L^2 T^{-2}]$ (often written as $[ML^2T^{-2}]$).

### Forms of Energy and Conservation

Energy appears in many different forms in nature:
1. **Mechanical energy**
2. **Chemical energy**
3. **Electrical energy**
4. **Sound energy**
5. **Light energy**
6. **Magnetic energy**
7. **Nuclear energy**

A fundamental law governs all of these forms: the **energy of an isolated system always remains constant**. It can neither be created nor destroyed; however, it may be converted from one form to another.

### Energy Conversion Devices

Everyday machines and laboratory devices are essentially energy converters. The table below summarizes common devices and the energy transformations they perform.

| Device | Initial Form of Energy | Converted Form of Energy |
| :--- | :--- | :--- |
| **Motor** | Electrical energy | Mechanical energy |
| **Generator** | Mechanical energy | Electrical energy |
| **Photocell** | Light energy | Electrical energy |
| **Heater** | Electrical energy | Heat energy |
| **Radio / Speaker** | Electrical energy | Sound energy |
| **Nuclear Reactor** | Nuclear energy | Electrical energy |
| **Cell** | Chemical energy | Electrical energy |
| **Secondary Cell (Chargeable)** | Electrical energy | Chemical energy |

### Einstein's Mass-Energy Equivalence

For centuries, mass and energy were thought to be completely separate. According to **Einstein's mass-energy equivalence principle**, mass and energy are interconvertible they can be changed into each other. The energy equivalent of a mass $m$ is given by:

$$
E = mc^2
$$

where:
- $m$ is the mass of the particle,
- $c$ is the velocity of light, and
- $E$ is the equivalent energy corresponding to mass $m$.

In mechanics, we focus specifically on **mechanical energy**, which comes in two types: **kinetic energy** and **potential energy**.

---

## Kinetic Energy

Any object in motion can push, dent, or move another object meaning it has the capacity to do work simply because it is moving.

The energy possessed by a body by virtue of its motion is called **kinetic energy** ($KE$).

If a body of mass $m$ is moving with velocity $v$, its kinetic energy is:

$$
KE = \frac{1}{2}mv^2
$$

Since mass $m$ is always positive and $v^2 \ge 0$ for any real speed, **kinetic energy is always positive** (or zero when the body is at rest).

We can also express kinetic energy in terms of linear momentum $p = mv$ for translatory motion. Multiplying and dividing $\frac{1}{2}mv^2$ by $m$ gives:

$$
KE = \frac{p^2}{2m} = \frac{1}{2}mv^2
$$

### Two Ways to Think About Kinetic Energy

1. **Work needed to start motion:** The kinetic energy of a body equals the amount of work done in imparting its present velocity to the body from a state of rest.
2. **Work done while stopping:** The kinetic energy of a body also equals the total work that the body can do in the process of being brought to rest.

### Why Do You Pull Your Hand Back When Catching a Ball?

When a fast-moving ball hits your hand, it must be brought to rest. As it stops, the ball does an amount of work (force times distance) on your hand equal to the ball's initial kinetic energy:

$$
W_{\text{ball on hand}} = F_{\text{avg}} \times d = \frac{1}{2}mv_i^2
$$

By pulling your hand and arm backward as you catch the ball, you **maximize the distance** $d$ over which the stopping force acts. Since the product $F_{\text{avg}} \times d$ is fixed by the ball's initial kinetic energy, maximizing $d$ **minimizes the force** $F_{\text{avg}}$ on your hand, preventing pain or injury.

---

## The Work-Kinetic Energy Theorem

Now let us formalize the exact relationship between work and kinetic energy.

**Statement:** The work done by all the forces (conservative or non-conservative) acting on a particle or an object is equal to the change in its kinetic energy.

$$
W_{\text{net}} = \Sigma W = \Delta KE = K_f - K_i = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2
$$

### Calculus Derivation from $\Sigma \vec{F} = m\vec{a}$

Let us derive this theorem step by step from Newton's second law for a particle of mass $m$:

$$
\Sigma \vec{F} = m\vec{a}
$$

Take the dot product of both sides with an infinitesimal displacement vector $d\vec{s}$ along the particle's path:

$$
\Sigma \vec{F} \cdot d\vec{s} = m\vec{a} \cdot d\vec{s} = m \frac{d\vec{v}}{dt} \cdot d\vec{s}
$$

Along the path, only the tangential component of acceleration $a_t$ lies along $d\vec{s}$ (of magnitude $ds$), and $a_t = \frac{dv}{dt}$, where $v$ is the speed. Using $\frac{ds}{dt} = v$:

$$
\Sigma \vec{F} \cdot d\vec{s} = m a_t ds = m \frac{dv}{dt} ds = m v \, dv
$$

Integrating from the initial velocity $v_i$ to the final velocity $v_f$:

$$
\text{Work done by resultant force} = \int \left(\Sigma \vec{F}\right) \cdot d\vec{s} = m \int_{v_i}^{v_f} v \, dv
$$

Evaluating the integral on the right-hand side:

$$
m \left[ \frac{v^2}{2} \right]_{v_i}^{v_f} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2
$$

Since the integral of the sum of forces equals the sum of the integrals of individual forces, we obtain:

$$
\Sigma \left( \int \vec{F} \cdot d\vec{s} \right) = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2
$$

$$
\Sigma W = K_f - K_i
$$

---

## Applying the Work-Kinetic Energy Theorem

The Work-Kinetic Energy Theorem was derived above for a single body moving relative to an inertial frame. To avoid missing forces or making sign errors, follow this three-step procedure every time:

```mermaid
flowchart TD
    A["Step 1: Identify Position 1 (initial) and Position 2 (final). Write K1 and K2."] --> B["Step 2: Draw the FBD at an intermediate stage between 1 and 2. Compute work by each force and sum to get W(1->2)."]
    B --> C["Step 3: Apply W(1->2) = K2 - K1 and solve for the unknown."]
```

### Step-by-Step Procedure

1. **Identify positions and kinetic energies:** Label the initial and final positions as **Position 1** and **Position 2**, and write expressions for the kinetic energies $K_1$ and $K_2$ (whether known or unknown).
2. **Draw the FBD and compute total work:** Draw the Free-Body Diagram (FBD) of the body at any intermediate stage between Position 1 and Position 2. Use the FBD to identify every force acting on the body, calculate the work done by each force, and add them to obtain the total work $W_{1 \to 2}$.
3. **Equate work to change in kinetic energy:** Substitute $W_{1 \to 2}$, $K_1$, and $K_2$ into:

$$
W_{1 \to 2} = K_2 - K_1
$$

---

## Progressive Worked Examples (Inertial Frames)

Let us apply this 3-step method to progressively richer problems. (Unless stated otherwise, take $g = 10\text{ m/s}^2$.)

### Example 1: Falling Ball with Air Resistance

A $5\text{ kg}$ ball falls through a height of $20\text{ m}$ and acquires a speed of $10\text{ m/s}$. Find the work done by air resistance.

**Idea / Strategy:** Gravity does positive work downward, while air resistance $R$ (whose exact formula is unknown) opposes the motion. Using the Work-Kinetic Energy Theorem lets us find $W_R$ directly without knowing how $R$ varies with speed or height.

**Step 1:** Identify kinetic energies at Position 1 (top, at rest) and Position 2 ($20\text{ m}$ below, $v = 10\text{ m/s}$):

$$
K_1 = 0\text{ J}
$$

$$
K_2 = \frac{1}{2}mv^2 = \frac{1}{2}(5)(10)^2 = 250\text{ J}
$$

**Step 2:** At an intermediate position, two forces act on the ball: gravitational force $mg$ downward and air resistance $R$ upward.
- Work done by gravity:

$$
W_{g, 1 \to 2} = mgh = 5 \times 10 \times 20 = 1000\text{ J}
$$

- Denote the work done by air resistance as $W_{R, 1 \to 2}$.

**Step 3:** Apply $W_{1 \to 2} = K_2 - K_1$:

$$
W_{g, 1 \to 2} + W_{R, 1 \to 2} = K_2 - K_1
$$

$$
1000 + W_{R, 1 \to 2} = 250 - 0 \implies W_{R, 1 \to 2} = -750\text{ J}
$$

The negative sign confirms that air resistance removes $750\text{ J}$ of kinetic energy from the ball.

---

### Example 2: Box Projected Up a Rough Inclined Plane

A box of mass $m = 10\text{ kg}$ is projected up an inclined plane of angle $37^\circ$ from its foot with a speed of $20\text{ m/s}$. The coefficient of friction $\mu$ between the box and the plane is $0.5$. Find the distance travelled by the box on the plane before it stops for the first time.

![Free body diagram of a block on an inclined plane showing weight, normal reaction, and friction](content/jee/physics/mathematics-in-physics/assets/inclined-plane-fbd.webp)
*Figure: Free-body diagram of a block on a rough inclined plane showing gravity, normal reaction, and friction.*

**Idea / Strategy:** Three forces act on the box along the incline: gravity, normal reaction, and kinetic friction. Normal reaction is perpendicular to the displacement, so it does zero work. Both gravity and friction oppose the upward motion and do negative work.

**Step 1:** Position 1 is at the foot ($v_1 = 20\text{ m/s}$) and Position 2 is where the box stops ($v_2 = 0$) after travelling distance $x$ up the plane:

$$
K_1 = \frac{1}{2}mv_1^2 = \frac{1}{2}(10)(20)^2 = 2000\text{ J}
$$

$$
K_2 = 0\text{ J}
$$

**Step 2:** Calculate work done by each force over displacement $x$ up the incline (using $\sin 37^\circ = \frac{3}{5}$ and $\cos 37^\circ = \frac{4}{5}$):
- Normal reaction: $N = mg\cos 37^\circ = 10 \times 10 \times \frac{4}{5} = 80\text{ N}$, and $W_N = 0\text{ J}$ (since $N \perp \vec{s}$).
- Gravity: component down the incline is $mg\sin 37^\circ = 10 \times 10 \times \frac{3}{5} = 60\text{ N}$, opposite to motion:

$$
W_{g, 1 \to 2} = -60x\text{ J}
$$

- Friction: $f_k = \mu N = 0.5 \times 80 = 40\text{ N}$, opposite to motion:

$$
W_{f, 1 \to 2} = -40x\text{ J}
$$

Total work:

$$
W_{1 \to 2} = W_{g, 1 \to 2} + W_{f, 1 \to 2} = -60x - 40x = -100x\text{ J}
$$

**Step 3:** Apply $W_{1 \to 2} = K_2 - K_1$:

$$
-100x = 0 - 2000 \implies x = 20\text{ m}
$$

---

### Example 3: Tennis Ball Thrown Vertically Upward

A $60\text{ g}$ tennis ball thrown vertically upward at $24\text{ m/s}$ rises to a maximum height of $26\text{ m}$. What was the work done by resistive forces?

**Idea / Strategy:** Gravity does negative work $-mgh$ during the upward climb, and resistive forces also do negative work $W_{\text{res}}$. At maximum height, final kinetic energy is zero.

**Step 1:** Convert mass to kilograms: $m = \frac{60}{1000}\text{ kg} = 0.06\text{ kg}$.
- $K_1 = \frac{1}{2}mu^2 = \frac{1}{2}\left(\frac{60}{1000}\right)(24)^2 = 17.28\text{ J}$
- $K_2 = 0\text{ J}$

**Step 2 & 3:** Apply $W_g + W_{\text{res}} = K_2 - K_1$:

$$
-mgh + W_{\text{res}} = 0 - \frac{1}{2}mu^2
$$

$$
W_{\text{res}} = mgh - \frac{1}{2}mu^2 = \left(\frac{60}{1000} \times 10 \times 26\right) - \left(\frac{1}{2} \times \frac{60}{1000} \times (24)^2\right)
$$

$$
W_{\text{res}} = 15.6 - 17.28 = -1.68\text{ J}
$$

---

### Example 4: Vertical Spring-Block System (Sudden Release)

A block of mass $m$ is attached to the lower end of a vertical spring of stiffness $k$ (whose upper end is fixed). Initially, the spring is unstretched ($x = 0$) and the block is held at rest by an external upward force. If the applied force is removed **suddenly**, find the maximum downward displacement $x_m$ of the block before it comes to rest momentarily.

**Idea / Strategy:** Unlike a gradual release (where the block stops at the equilibrium extension $x_0 = \frac{mg}{k}$), a sudden release causes the block to accelerate downward until $x = x_0$, gain maximum speed there, and overshoot until the upward spring force decelerates it back to rest at $x = x_m$. Both initial and final kinetic energies are zero!

**Step 1:** Position 1 is at $x = 0$ ($v_1 = 0$) and Position 2 is at $x = x_m$ ($v_2 = 0$):

$$
K_1 = 0, \quad K_2 = 0
$$

**Step 2:** Between Position 1 and Position 2, two forces act on the block: gravity $mg$ downward and the spring force $kx$ upward.
- Work done by gravity: $W_{g, 1 \to 2} = +mgx_m$
- Work done by spring force (starting from natural length $x = 0$): $W_{\text{spring}, 1 \to 2} = -\frac{1}{2}kx_m^2$

$$
W_{1 \to 2} = mgx_m - \frac{1}{2}kx_m^2
$$

**Step 3:** Apply $W_{1 \to 2} = K_2 - K_1$:

$$
mgx_m - \frac{1}{2}kx_m^2 = 0 \implies x_m = \frac{2mg}{k}
$$

Notice that the maximum extension $x_m = \frac{2mg}{k}$ is **twice** the static equilibrium extension $x_0 = \frac{mg}{k}$.

---

### Example 5: Equilibrium Spring When a Mass Falls Away

Two blocks of masses $m$ and $4m$ hang together from a vertical spring of spring constant $k$ and are at rest in equilibrium. Find how much the block of mass $m$ will rise if the $4m$ block suddenly falls away.

**Idea / Strategy:** Initially, the spring supports a total weight of $5mg$, so its initial extension below the natural length is $\frac{5mg}{k}$. Once $4m$ falls away, apply the Work-Kinetic Energy Theorem to block $m$ alone from its initial rest position to its highest point (also at rest).

**Step 1:** Both initial and final states of block $m$ are at rest:

$$
K_i = 0, \quad K_f = 0
$$

**Step 2:** Let the final position of block $m$ be a distance $x$ **above** the natural length of the spring (so the spring is compressed by $x$ at the top).
- Total upward displacement of block $m$ from its initial position is $\left(\frac{5mg}{k} + x\right)$.
- Work done by gravity:

$$
W_g = -mg\left(\frac{5mg}{k} + x\right)
$$

- Work done by the spring force (from initial extension $x_i = \frac{5mg}{k}$ to final compression $x_f = x$):

$$
W_{\text{sp}} = \frac{1}{2}kx_i^2 - \frac{1}{2}kx_f^2 = \frac{1}{2}k\left(\frac{25m^2g^2}{k^2}\right) - \frac{1}{2}kx^2
$$

**Step 3:** Apply $W_g + W_{\text{sp}} = K_f - K_i$:

$$
-mg\left(\frac{5mg}{k} + x\right) + \frac{1}{2}k\left(\frac{25m^2g^2}{k^2}\right) - \frac{1}{2}kx^2 = 0
$$

Simplifying the terms:

$$
\frac{1}{2}kx^2 + mgx - \frac{15m^2g^2}{2k} = 0
$$

Multiplying through by $\frac{2}{k}$:

$$
x^2 + \frac{2mg}{k}x - \frac{15m^2g^2}{k^2} = 0 \implies \left(x + \frac{5mg}{k}\right)\left(x - \frac{3mg}{k}\right) = 0
$$

Taking the positive root, $x = \frac{3mg}{k}$ above the natural length. Therefore, the total upward displacement (rise) of block $m$ from its initial position is:

$$
\text{Total rise} = \frac{5mg}{k} + \frac{3mg}{k} = \frac{8mg}{k}
$$

---

### Example 6: Work Done from a Time-Dependent Displacement

The displacement $x$ of a body of mass $1\text{ kg}$ on a smooth horizontal surface as a function of time $t$ is given by $x = \frac{t^3}{3}$. Find the work done by the external agent for the first one second.

**Idea / Strategy:** Differentiate $x(t)$ to find the velocity $v(t)$, evaluate $v$ at $t = 0$ and $t = 1\text{ s}$, and use $W = \Delta KE$ directly no integration of force required.

**Step 1:** Find velocity as a function of time:

$$
v = \frac{dx}{dt} = \frac{d}{dt}\left(\frac{t^3}{3}\right) = t^2
$$

- At $t = 0$: $u = 0\text{ m/s}$
- At $t = 1\text{ s}$: $v = (1)^2 = 1\text{ m/s}$

**Step 2 & 3:** Since the surface is smooth, only the external agent does work in the horizontal direction. Using the Work-Kinetic Energy Theorem:

$$
W = \frac{1}{2}mv^2 - \frac{1}{2}mu^2 = \frac{1}{2}(1)(1)^2 - 0 = 0.5\text{ J}
$$

---

### Example 7: Connected Pulley-Block System

In a pulley-block system where block $m_1$ is attached to a movable pulley (supported by two string segments carrying tension $T$) and block $m_2$ is attached to the free end of the string (carrying tension $T$), the system is released from rest. When block $m_2$ descends by a height $h$ and acquires speed $v$, find $v$ in terms of $m_1$, $m_2$, $g$, and $h$.

**Idea / Strategy:** Apply the Work-Kinetic Energy Theorem to the **entire system** of $m_1$ and $m_2$. Because the string is inextensible, the net work done by internal tension $T$ on the whole system is zero. First use the virtual work / tension constraint to relate the displacements and speeds of $m_1$ and $m_2$.

**Step 1: String constraint:** If $m_2$ moves down by $h$, let $m_1$ move up by $x$. Since work done by tension on the system is zero:

$$
T(h)(-1) + 2T(x)(1) = 0 \implies x = \frac{h}{2}
$$

Differentiating with respect to time gives the speed of $m_1$: when $m_2$ has speed $v$, $m_1$ has speed $\frac{v}{2}$.

**Step 2: Work and Kinetic Energy for the system:**
- Initial kinetic energy: $(KE)_i = 0$
- Final kinetic energy:

$$
(KE)_{\text{sys}} = \frac{1}{2}m_2 v^2 + \frac{1}{2}m_1 \left(\frac{v}{2}\right)^2 = \left(\frac{4m_2 + m_1}{8}\right)v^2
$$

- Net work done by gravity on the system ($m_2$ moves down $h$, $m_1$ moves up $h/2$):

$$
(W_g)_{\text{sys}} = m_2 gh - m_1 g\left(\frac{h}{2}\right) = (2m_2 - m_1)\frac{gh}{2}
$$

**Step 3:** Equate $(W_g)_{\text{sys}} = (KE)_{\text{sys}}$:

$$
(2m_2 - m_1)\frac{gh}{2} = \left(\frac{4m_2 + m_1}{8}\right)v^2
$$

Solving for $v$:

$$
v^2 = \frac{4(2m_2 - m_1)}{4m_2 + m_1}gh \implies v = \sqrt{\frac{8m_2 - 4m_1}{4m_2 + m_1}gh}
$$

---

## Reference Frames, Pseudo Forces, and Internal Forces

### Frame Dependency of Work and Kinetic Energy

Both **work** and **kinetic energy** depend on the choice of reference frame, because displacement and velocity are frame-dependent quantities.

- The Work-Kinetic Energy Theorem ($W_{\text{real}} = \Delta K$) is strictly valid in **inertial frames**.
- However, we can still use the Work-Kinetic Energy Theorem in a **non-inertial (accelerating) frame** simply by including the work done by the **pseudo force**:

$$
W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{frame}}
$$

### Work Done by Internal Forces

While work done by an individual force depends on the reference frame, the **total work done by an internal force on a system is independent of the reference frame**.

Moreover, if the distance between particles in a system along the line of the internal force remains unchanged always (for example, normal reaction between two rigid bodies in contact, or tension in an inextensible string), then the **work done by that internal force on the system is zero**.

---

## Progressive Worked Examples (Frames & Internal Forces)

### Example 8: Same Block Observed from Three Reference Frames

A block of mass $2\text{ kg}$ is dragged by a constant force of $20\text{ N}$ on a smooth horizontal surface. It is observed from three reference frames: the **ground**, observer **$A$** (moving with constant velocity $10\text{ m/s}$ in the direction of the force), and observer **$B$** (moving with constant acceleration $10\text{ m/s}^2$ in the direction of the force). Both observer $B$ and the block start simultaneously from rest at $t = 0$. Match the statements in Column I with Column II for the first $1\text{ s}$:

| Column I | Column II |
| :--- | :--- |
| (A) Work-energy theorem is applicable in | (P) $100\text{ J}$ |
| (B) Work done on block in $1\text{ s}$ as observed by ground is | (Q) $-100\text{ J}$ |
| (C) Work done on block in $1\text{ s}$ as observed by observer $A$ is | (R) Zero |
| (D) Work done on block in $1\text{ s}$ as observed by observer $B$ is | (S) Only ground and $A$ |
| | (T) All frames: ground, $A$, and $B$ |

**Idea / Strategy:** Find the block's acceleration in the ground frame ($a = \frac{20}{2} = 10\text{ m/s}^2$), then compute the initial and final velocities of the block as seen by each observer at $t = 0$ and $t = 1\text{ s}$. Use $W = \Delta K$ in each frame.

**Solution:**
- **For (A):** The Work-Kinetic Energy Theorem is applicable in **all reference frames** (inertial frames using real forces, and non-inertial frames when pseudo forces are included). Thus, **(A $\to$ T)**.
- **For (B)   Ground frame:** At $t = 0$, $u = 0$. At $t = 1\text{ s}$, $v = at = \left(\frac{20}{2}\right)(1) = 10\text{ m/s}$.

$$
W_{\text{ground}} = \Delta K = \frac{1}{2}(2)(10)^2 - \frac{1}{2}(2)(0)^2 = 100\text{ J}
$$

Thus, **(B $\to$ P)**.
- **For (C)   Observer $A$ ($v_A = 10\text{ m/s}$ constant):**
  - Initial relative velocity at $t = 0$: $u_{\text{rel}} = 0 - 10 = -10\text{ m/s}$
  - Final relative velocity at $t = 1\text{ s}$: $v_{\text{rel}} = 10 - 10 = 0\text{ m/s}$

$$
W_A = \frac{1}{2}(2)(0)^2 - \frac{1}{2}(2)(-10)^2 = -100\text{ J}
$$

Thus, **(C $\to$ Q)**.
- **For (D)   Observer $B$ ($a_B = 10\text{ m/s}^2$):**
  - Initial relative velocity at $t = 0$: $u_{\text{rel}} = 0 - 0 = 0\text{ m/s}$
  - Final relative velocity at $t = 1\text{ s}$: $v_{\text{rel}} = 10 - 10 = 0\text{ m/s}$ (observer $B$ accelerates at the exact same rate as the block, so the block remains at rest relative to $B$, and the pseudo force $-ma_B = -20\text{ N}$ cancels the $20\text{ N}$ applied force).

$$
W_B = 0\text{ J}
$$

Thus, **(D $\to$ R)**.

**Answer:** (A $\to$ T), (B $\to$ P), (C $\to$ Q), (D $\to$ R).

---

### Example 9: Pendulum in a Horizontally Accelerating Trolley

A simple pendulum of length $\ell$ and bob mass $m$ hangs vertically at rest inside a trolley. The trolley is suddenly accelerated horizontally with a constant acceleration $a_0$. Find the maximum angular displacement $\theta_m$ of the pendulum.

**Idea / Strategy:** Analyze the pendulum in the **non-inertial frame of the trolley** (observer $A$ inside the trolley). In this frame, the bob starts at rest ($\theta = 0$) and reaches maximum angle $\theta_m$ where it comes to rest momentarily ($\Delta K = 0$). Include the horizontal pseudo force $ma_0$ directed opposite to the trolley's acceleration.

**Step 1:** In the trolley frame, initial and final kinetic energies are both zero: $\Delta K = 0$.

**Step 2:** As the bob swings out by angle $\theta_m$:
- Vertical height gained: $h = \ell(1 - \cos\theta_m)$, so work done by gravity is $W_g = -mg\ell(1 - \cos\theta_m)$.
- Horizontal displacement along the pseudo force $ma_0$: $S = \ell\sin\theta_m$, so work done by the pseudo force is $W_{\text{pseudo}} = +ma_0\ell\sin\theta_m$.
- Tension is always perpendicular to the bob's path in the trolley frame, so $W_T = 0$.

**Step 3:** Apply $W_g + W_{\text{pseudo}} = \Delta K$:

$$-mg\ell(1 - \cos\theta_m) + ma_0\ell\sin\theta_m = 0$$

$$g(1 - \cos\theta_m) = a_0\sin\theta_m$$

Using the half-angle identities $1 - \cos\theta_m = 2\sin^2\frac{\theta_m}{2}$ and $\sin\theta_m = 2\sin\frac{\theta_m}{2}\cos\frac{\theta_m}{2}$:

$$g\left(2\sin^2\frac{\theta_m}{2}\right) = a_0\left(2\sin\frac{\theta_m}{2}\cos\frac{\theta_m}{2}\right)$$

Since $\theta_m \neq 0$, divide both sides by $2\sin\frac{\theta_m}{2}\cos\frac{\theta_m}{2}$:

$$\tan\frac{\theta_m}{2} = \frac{a_0}{g} \implies \theta_m = 2\tan^{-1}\left(\frac{a_0}{g}\right)$$

---

### Example 10: Wedge-Block System (Work Done by Normal Reaction)

A block of mass $m$ lies on a wedge of mass $M$, which in turn lies on a smooth horizontal surface. Friction is absent everywhere, and the wedge-block system is released from rest. All quantities in Column I are to be estimated during the time the block undergoes a vertical displacement $h$ starting from rest (assume the block remains on the wedge).

| Column I | Column II |
| :--- | :--- |
| (A) Work done by normal reaction acting on the block is | (P) Positive |
| (B) Work done by normal reaction (exerted by block) acting on wedge is | (Q) Negative |
| (C) Sum of work done by normal reaction on block and on wedge is | (R) Zero |
| (D) Net work done by all forces on block is | (S) Less than $mgh$ in magnitude |

**Idea / Strategy:** Because the horizontal surface is smooth, there is no external horizontal force on the (block + wedge) system. As the block slides down and to the right, momentum conservation pushes the wedge to the left. The normal reaction pushes the wedge in the direction of its motion, doing positive work on the wedge.

**Solution:**
Let $v_x$ be the horizontal velocity component of the block relative to the wedge. By conservation of horizontal momentum, the wedge acquires a speed $V = \frac{mv_x}{M + m}$ in the negative $x$-direction, giving the wedge a kinetic energy of $\frac{1}{2}MV^2 = \frac{1}{2}M\left(\frac{mv_x}{M + m}\right)^2$.

- **For (B)   Work done by normal reaction on wedge:** The only force doing work on the wedge is the normal reaction exerted by the block (gravity and the ground normal are vertical, perpendicular to the wedge's horizontal motion). By the Work-Kinetic Energy Theorem on the wedge:

$$W_{N \text{ on wedge}} = \Delta K_{\text{wedge}} = \frac{1}{2}M\left(\frac{mv_x}{M + m}\right)^2 > 0$$

Since total mechanical energy lost by gravity is $mgh$ and is shared between the block's kinetic energy and the wedge's kinetic energy, $\Delta K_{\text{wedge}} < mgh$. Thus, **(B $\to$ P, S)**.

- **For (C)   Sum of work done by normal reaction on block and wedge:** Normal reaction is an internal force between the block and the wedge, and the distance between them along the normal remains zero (they stay in contact). Therefore, the net work done by the normal reaction pair on the system is zero:

$$W_{N \text{ on block}} + W_{N \text{ on wedge}} = 0$$

Thus, **(C $\to$ R)**.

- **For (A)   Work done by normal reaction on block:** From (C), $W_{N \text{ on block}} = -W_{N \text{ on wedge}} = -\frac{1}{2}M\left(\frac{mv_x}{M + m}\right)^2 < 0$. Its magnitude equals $\Delta K_{\text{wedge}}$, which is less than $mgh$. Thus, **(A $\to$ Q, S)**.

- **For (D)   Net work done by all forces on block:** By the Work-Kinetic Energy Theorem on the block, $W_{\text{net on block}} = \Delta K_{\text{block}} > 0$ (since it starts from rest and speeds up). Because $W_{\text{net on block}} = W_g + W_{N \text{ on block}} = mgh + W_{N \text{ on block}}$ and $W_{N \text{ on block}} < 0$, the net work is strictly less than $mgh$. Thus, **(D $\to$ P, S)**.

**Answer:** (A $\to$ Q, S), (B $\to$ P, S), (C $\to$ R), (D $\to$ P, S).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Energy** | Capacity of doing work | Scalar; SI: $\text{J}$, CGS: $\text{erg}$ ($10^7\text{ erg} = 1\text{ J}$); $[ML^2T^{-2}]$ |
| **Unit Conversions** | $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$, $1\text{ kWh} = 3.6 \times 10^6\text{ J}$ | Atomic and electrical energy units |
| **Mass-Energy Equivalence** | $E = mc^2$ | $m$: mass, $c$: speed of light, $E$: equivalent energy |
| **Kinetic Energy** | $KE = \frac{1}{2}mv^2 = \frac{p^2}{2m}$ | Always $\ge 0$; $p = mv$ is linear momentum |
| **Work-Kinetic Energy Theorem** | $W_{\text{net}} = \Sigma W = K_f - K_i = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$ | Sum of work by all forces equals change in $KE$ |
| **Non-Inertial Frame WKE** | $W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{frame}}$ | Valid in accelerating frames when pseudo force work is included |

---

## Common Mistakes and JEE Traps

1. **Forgetting the work done by the pseudo force in non-inertial frames**
   - *Wrong:* Applying $W_{\text{real}} = \Delta K$ inside an accelerating elevator or trolley.
   - *Right:* Either stay in an inertial frame (ground) or include $W_{\text{pseudo}}$ in the accelerating frame ($W_{\text{real}} + W_{\text{pseudo}} = \Delta K_{\text{frame}}$).

2. **Assuming normal reaction always does zero work**
   - *Wrong:* Thinking $W_N = 0$ even when the surface itself moves (such as a movable wedge).
   - *Right:* Normal reaction does zero work only when the surface is stationary or the displacement is perpendicular to $N$. On a movable wedge, $W_N$ on the wedge is positive and $W_N$ on the block is negative, while their **sum** is zero.

3. **Confusing sudden release with gradual equilibrium in vertical springs**
   - *Wrong:* Saying a mass released suddenly from an unstretched vertical spring stops at $x_0 = \frac{mg}{k}$.
   - *Right:* At $x_0 = \frac{mg}{k}$, the block has its **maximum speed**; it overshoots and stops momentarily at $x_m = \frac{2mg}{k}$.

4. **Assuming work done by all forces is frame-independent**
   - *Wrong:* Using the same value of $W_{\text{ext}}$ calculated in the ground frame for an observer moving at constant velocity.
   - *Right:* Work and kinetic energy are frame-dependent (Example 8). Only the **total work done by internal forces** on a system is independent of the reference frame.

---

## Quick Check (Try It Yourself)

1. A body of mass $2\text{ kg}$ has a linear momentum of $10\text{ kg}\cdot\text{m/s}$ (magnitude $10\text{ SI units}$). What is its kinetic energy?

<details>
<summary>Show Answer & Explanation</summary>

Using the momentum form of kinetic energy:

$$KE = \frac{p^2}{2m} = \frac{(10)^2}{2 \times 2} = \frac{100}{4} = 25\text{ J}$$

</details>

2. A $4\text{ kg}$ block initially at rest is acted upon by a net force that gives it a speed of $5\text{ m/s}$ after moving $2\text{ m}$. Find the total work done by all forces on the block.

<details>
<summary>Show Answer & Explanation</summary>

By the Work-Kinetic Energy Theorem:

$$W_{\text{net}} = K_f - K_i = \frac{1}{2}mv_f^2 - 0 = \frac{1}{2}(4)(5)^2 = 50\text{ J}$$

</details>

3. A pendulum hangs from the ceiling of a trolley accelerating horizontally at $a_0 = g$. Starting from the vertical position, what is the maximum angle $\theta_m$ it swings to?

<details>
<summary>Show Answer & Explanation</summary>

From the trolley-frame result $\theta_m = 2\tan^{-1}\left(\frac{a_0}{g}\right)$:

$$\theta_m = 2\tan^{-1}\left(\frac{g}{g}\right) = 2\tan^{-1}(1) = 2(45^\circ) = 90^\circ$$

</details>

