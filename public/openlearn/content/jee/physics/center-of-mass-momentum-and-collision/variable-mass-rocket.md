# Variable Mass Systems and Rocket Propulsion

## Introduction

In basic mechanics, we almost always assume that an object's mass stays constant while it moves. A block sliding down a ramp or a ball flying through the air does not gain or lose material along the way. However, many real-world systems break this rule: a rocket burns fuel and blasts hot gases out of its nozzle, a freight car collects rain or falling sand as it rolls, and a leaking tank loses water while accelerating. Whenever mass enters or leaves a body during motion, Newton's second law in its simple $F = ma$ form is not enough on its own we must account for the momentum carried in or out by that changing mass.

Think of standing on a smooth skateboard while holding a heavy backpack. If you throw the backpack forward, you roll backward; if someone standing next to you drops a heavy bag straight down into your arms while you are coasting, you slow down because your body now has to accelerate the newly added mass up to your speed. In both cases, the transfer of mass creates an effective push or drag on the main body, known as a **thrust force**.

Before diving into this lesson, make sure you are comfortable with:
- Linear momentum ($\vec{P} = m\vec{v}$) and the conservation of linear momentum ($\vec{P}_i = \vec{P}_f$ when net external force is zero)
- Relative velocity ($\vec{v}_{\text{rel}}$)
- Basic differential and integral calculus (specifically integrating $\frac{1}{a + bx}$)

---

## Thrust Force and Its Derivation

### Intuition First

When mass leaves a system at some velocity relative to the system, it carries momentum away. By conservation of momentum, the main body must experience an equal and opposite change in momentum. Similarly, when external mass lands on a moving body and sticks to it, the main body must exert a force to bring that new mass up to its own velocity, and by Newton's third law, the incoming mass exerts an equal and opposite reaction force on the main body. This reaction force due to mass addition or ejection is called the **thrust force** ($\vec{F}_t$).

If mass is added to or ejected from a system at a rate $\mu\text{ kg/s}$ (where $\mu = \left|\frac{dm}{dt}\right|$) with a relative velocity $\vec{v}_{\text{rel}}$ with respect to the system, the magnitude of the thrust force exerted on the system is:

$$
|\vec{F}_t| = \mu|\vec{v}_{\text{rel}}|
$$

In vector form, the thrust force is written as:

$$
\vec{F}_t = \vec{v}_{\text{rel}}\left(\frac{dm}{dt}\right)
$$

### Step-by-Step Derivation from Momentum Conservation

Consider a body of mass $m$ moving with velocity $\vec{v}$ at instant $t$, with no external forces acting on the system.

![Diagram of a variable-mass rocket system before and after ejecting a small exhaust mass](assets/variable-mass-momentum-derivation.webp)
*Figure: Schematic of a variable-mass body at two successive instants, showing the main mass and velocity before and after ejecting a small mass element at relative exhaust velocity.*

### Step 1: Identify the System Before and After $dt$

At time $t$, the total mass is $m$ moving at $\vec{v}$. After a small time interval $dt$ (at time $t + dt$), a small mass $dm$ is ejected from the body with relative velocity $\vec{v}_r$ with respect to the body. The remaining mass of the body becomes $(m - dm)$ and its velocity becomes $(\vec{v} + d\vec{v})$.

Because the ejected mass $dm$ has velocity $\vec{v}_r$ relative to the body, its absolute velocity (with respect to the ground) is $(\vec{v} + \vec{v}_r)$.

### Step 2: Apply Conservation of Linear Momentum

Since no external forces act on the combined system, total linear momentum is conserved:

$$
\vec{P}_i = \vec{P}_f
$$

$$
m\vec{v} = (m - dm)(\vec{v} + d\vec{v}) + dm(\vec{v} + \vec{v}_r)
$$

### Step 3: Expand and Simplify

Expanding the right-hand side gives:

$$
m\vec{v} = m\vec{v} + m\,d\vec{v} - (dm)\vec{v} - (dm)(d\vec{v}) + (dm)\vec{v} + \vec{v}_r\,dm
$$

Notice that $m\vec{v}$ cancels on both sides, and $-(dm)\vec{v} + (dm)\vec{v} = 0$. The product $(dm)(d\vec{v})$ is a second-order infinitesimal (the product of two tiny quantities) and can be neglected. This leaves:

$$
m\,d\vec{v} = -\vec{v}_r\,dm
$$

Dividing both sides by $dt$:

$$
m\frac{d\vec{v}}{dt} = \vec{v}_r\left(-\frac{dm}{dt}\right)
$$

Here, $\left(-\frac{dm}{dt}\right)$ is the rate at which mass is being ejected from the body, and the right-hand side $\vec{v}_r\left(-\frac{dm}{dt}\right)$ represents the thrust force $\vec{F}_t$ acting on the main body. If $dm_{\text{sys}}$ denotes the change in mass of the system itself (so $dm_{\text{sys}} = -dm$ when mass is ejected), this becomes:

$$
\vec{F}_t = \vec{v}_r\left(\frac{dm}{dt}\right)
$$

---

## The Four-Step Method for Variable Mass Problems

To solve any variable mass problem cleanly without getting tripped up by signs, follow this four-step procedure:

```mermaid
flowchart TD
    A["Step 1: List and apply all external forces acting on the main mass"] --> B["Step 2: Apply thrust force F_t with magnitude |v_r * (dm/dt)|"]
    B --> C{"Is mass increasing or decreasing?"}
    C -- "Mass increasing" --> D["Direction of F_t is along v_r"]
    C -- "Mass decreasing" --> E["Direction of F_t is along -v_r"]
    D --> F["Step 3: Set F_net = m * (dv/dt), where m is instantaneous mass"]
    E --> F
    F --> G["Step 4: Integrate with proper limits to find velocity v(t)"]
```

### Breakdown of the Four Steps

1. **List all external forces:** Identify every external force acting on the main mass (such as gravity, normal reaction, tension, or an applied pull $F$) and apply them to the main mass.
2. **Apply the thrust force $\vec{F}_t$:** Add the thrust force with magnitude $\left|\vec{v}_r\left(\pm\frac{dm}{dt}\right)\right| = \mu|\vec{v}_r|$. Determine its direction using a simple rule:
   - If the mass of the main body is **increasing**, $\vec{F}_t$ points **along $\vec{v}_r$**.
   - If the mass of the main body is **decreasing**, $\vec{F}_t$ points **along $-\vec{v}_r$** (opposite to $\vec{v}_r$).
3. **Write Newton's second law for the instantaneous mass:** Set the net force equal to $m\frac{d\vec{v}}{dt}$, where $m$ is the mass of the body at that particular instant $t$:

$$
\vec{F}_{\text{net}} = m\frac{d\vec{v}}{dt}
$$

4. **Integrate with proper limits:** Separate variables and integrate from the initial state ($t = 0$, $v = v_0$, $m = m_0$) to the state at time $t$ to obtain the velocity.

For one-dimensional motion, you can handle all vectors simply by assigning positive and negative signs along the chosen axis.

---

## Progressive Worked Examples

### Example 1: Flat Car Collecting Sand from a Stationary Hopper

A flat car of mass $m_0$ starts moving to the right from rest due to a constant horizontal force $F$. Sand spills onto the flat car from a stationary hopper at a constant rate $\mu\text{ kg/s}$. Friction is negligibly small. Find the time dependence of the velocity $v$ and the acceleration $a$ of the flat car during loading.

**Idea / Strategy:** Because the sand falls from a stationary hopper, its horizontal velocity relative to the ground is zero. Relative to the car moving right at speed $v$, the incoming sand moves backward at speed $v$. Since the car's mass is increasing, the thrust force acts along $\vec{v}_r$ (backward, opposing $F$).

**Step 1: Set up the instantaneous mass and external forces**

At $t = 0$, the car has velocity $v = 0$ and mass $m = m_0$. At any time $t$, the mass of the car plus accumulated sand is:

$$
m = m_0 + \mu t
$$

The only horizontal external force on the car is the constant pulling force $F$ to the right.

**Step 2: Find the thrust force $\vec{F}_t$**

Since the sand has zero horizontal velocity before landing on the car, its horizontal velocity relative to the car is:

$$
v_r = v \text{ (backwards, to the left)}
$$

The rate at which mass is added is $\frac{dm}{dt} = \mu$. Because the mass is increasing, the thrust force acts in the direction of $\vec{v}_r$ (backwards):

$$
F_t = v_r\frac{dm}{dt} = \mu v \text{ (backwards)}
$$

**Step 3: Apply $\vec{F}_{\text{net}} = m\frac{d\vec{v}}{dt}$**

Taking the rightward direction as positive, the net horizontal force on the car at time $t$ is $F_{\text{net}} = F - F_t = F - \mu v$. Thus:

$$
m\frac{dv}{dt} = F - \mu v
$$

Substituting $m = m_0 + \mu t$:

$$
(m_0 + \mu t)\frac{dv}{dt} = F - \mu v
$$

**Step 4: Integrate with proper limits**

Separating the variables $v$ and $t$, and integrating from $v = 0$ at $t = 0$ to $v = v$ at $t = t$:

$$
\int_0^v \frac{dv}{F - \mu v} = \int_0^t \frac{dt}{m_0 + \mu t}
$$

$$
-\frac{1}{\mu}\left[\ln(F - \mu v)\right]_0^v = \frac{1}{\mu}\left[\ln(m_0 + \mu t)\right]_0^t
$$

$$
\ln\left(\frac{F}{F - \mu v}\right) = \ln\left(\frac{m_0 + \mu t}{m_0}\right)
$$

Exponentiating both sides:

$$
\frac{F}{F - \mu v} = \frac{m_0 + \mu t}{m_0}
$$

Solving for $v$:

$$
F m_0 = (F - \mu v)(m_0 + \mu t) \implies \mu v(m_0 + \mu t) = F\mu t
$$

$$
v = \frac{Ft}{m_0 + \mu t}
$$

**Step 5: Find the acceleration $a$**

From Step 3, the acceleration at time $t$ is $a = \frac{dv}{dt} = \frac{F - \mu v}{m}$. Substituting our expression for $v$ and $m = m_0 + \mu t$:

$$
a = \frac{F - \mu\left(\frac{Ft}{m_0 + \mu t}\right)}{m_0 + \mu t} = \frac{F(m_0 + \mu t) - F\mu t}{(m_0 + \mu t)^2}
$$

$$
a = \frac{Fm_0}{(m_0 + \mu t)^2}
$$

---

### Example 2: Cart with Sand Leaking Out Through the Bottom

A cart loaded with sand moves along a horizontal frictionless floor due to a constant force $F$ coinciding in direction with the cart's velocity vector. Sand spills through a hole in the bottom at a constant rate $\mu\text{ kg/s}$. At $t = 0$, the cart with loaded sand has mass $m_0$ and velocity $v = 0$. Find the acceleration and velocity of the cart at time $t$.

**Idea / Strategy:** When sand leaks straight down through a hole in the bottom of the cart, it leaves with the exact same horizontal velocity as the cart at that instant. Therefore, its horizontal relative velocity $v_r$ with respect to the cart is zero, which makes the thrust force zero.

**Step 1: List external forces and instantaneous mass**

At time $t$, the remaining mass of the cart and sand is:

$$
m = m_0 - \mu t
$$

The horizontal external force is $F$ in the direction of motion.

**Step 2: Evaluate the thrust force**

Because the leaking sand retains the cart's horizontal velocity at the moment it drops out, its horizontal velocity relative to the cart is:

$$
v_r = 0
$$

Hence, the thrust force is:

$$
F_t = v_r\frac{dm}{dt} = 0
$$

**Step 3: Apply $F_{\text{net}} = m\frac{dv}{dt}$**

With $F_t = 0$, the net horizontal force is simply $F_{\text{net}} = F$:

$$
m\frac{dv}{dt} = F
$$

$$
(m_0 - \mu t)\frac{dv}{dt} = F
$$

Therefore, the acceleration of the cart at time $t$ is:

$$
a = \frac{dv}{dt} = \frac{F}{m_0 - \mu t}
$$

**Step 4: Integrate to find velocity**

Separating variables and integrating from $v = 0$ at $t = 0$ to $v = v$ at $t = t$:

$$
\int_0^v dv = \int_0^t \frac{F\,dt}{m_0 - \mu t}
$$

$$
v = -\frac{F}{\mu}\left[\ln(m_0 - \mu t)\right]_0^t = -\frac{F}{\mu}\ln\left(\frac{m_0 - \mu t}{m_0}\right)
$$

$$
v = \frac{F}{\mu}\ln\left(\frac{m_0}{m_0 - \mu t}\right)
$$

---

## Rocket Propulsion

![Force diagram illustrating rocket thrust from high-speed exhaust gas ejection](assets/rocket-thrust-force-diagram.webp)
*Figure: Force diagram of rocket propulsion showing high-velocity exhaust gases ejected in one direction and the resulting reaction thrust force pushing the rocket in the opposite direction.*

### Intuition First

A rocket pushes itself forward without anything outside to push against. By burning fuel and ejecting hot gases downward at a high exhaust speed $v_r$ relative to the rocket, the rocket's mass decreases continuously. Since mass is decreasing, the thrust force acts in the direction of $-\vec{v}_r$ which is **upward**. Meanwhile, if the rocket is launching from a planet, Earth's gravity pulls it downward with weight $W = mg$.

### Equations of Motion for a Rocket

Let $m_0$ be the mass of the rocket at $t = 0$ and $u$ be its initial upward velocity. At any time $t$, let $m$ be its instantaneous mass and $v$ be its upward velocity. Let $\left(-\frac{dm}{dt}\right)$ be the rate at which gas is ejected (mass per unit time) and $v_r$ be the exhaust speed of the gases relative to the rocket (directed downward). Usually, $\left(-\frac{dm}{dt}\right)$ and $v_r$ are kept constant during the burn.

At time $t$, following our four-step method:

### Step 1: Thrust Force on the Rocket

Since the exhaust velocity $\vec{v}_r$ is downward and the rocket's mass is decreasing, the thrust force acts upward (along $-\vec{v}_r$):

$$
F_t = v_r\left(-\frac{dm}{dt}\right) \text{ (upwards)}
$$

### Step 2: Weight of the Rocket

Gravity acts downward on the instantaneous mass $m$:

$$
W = mg \text{ (downwards)}
$$

### Step 3: Net Force and Acceleration

Taking the upward direction as positive, the net upward force on the rocket is:

$$
F_{\text{net}} = F_t - W = v_r\left(-\frac{dm}{dt}\right) - mg
$$

Setting $F_{\text{net}} = m\frac{dv}{dt}$ gives the instantaneous upward acceleration $a = \frac{F_{\text{net}}}{m}$:

$$
\frac{dv}{dt} = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g
$$

### Step 4: Integrated Velocity

Multiplying through by $dt$:

$$
dv = \frac{v_r}{m}(-dm) - g\,dt
$$

Integrating from the initial state ($v = u$, $m = m_0$, $t = 0$) to the state at time $t$ ($v = v$, $m = m$, $t = t$):

$$
\int_u^v dv = v_r \int_{m_0}^m \frac{-dm}{m} - g\int_0^t dt
$$

$$
v - u = -v_r\left[\ln m\right]_{m_0}^m - gt = v_r\ln\left(\frac{m_0}{m}\right) - gt
$$

$$
v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)
$$

### Special Case: Gravity-Free Space Starting from Rest

If gravity is ignored ($g = 0$) and the rocket starts from rest ($u = 0$), the velocity equation simplifies to:

![Graph of the Tsiolkovsky rocket equation plotting normalized velocity change against mass ratio](assets/tsiolkovsky-rocket-equation-graph.webp)
*Figure: Plot of the Tsiolkovsky rocket equation showing the logarithmic growth of the rocket speed-to-exhaust-speed ratio as the initial-to-final mass ratio increases.*

$$
v = v_r\ln\left(\frac{m_0}{m}\right)
$$

### Example 3: Rocket Launch Acceleration and Burnout Speed

A rocket of initial mass $m_0 = 2000\text{ kg}$ is launched vertically upward from rest ($u = 0$). It ejects exhaust gases at a constant rate of $20\text{ kg/s}$ with a relative exhaust speed $v_r = 2500\text{ m/s}$. Taking $g = 10\text{ m/s}^2$, find (a) its initial upward acceleration and (b) its upward speed after $t = 20\text{ s}$.

**Idea / Strategy:** Use the instantaneous acceleration formula $\frac{dv}{dt} = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g$ at $t = 0$, and then apply the integrated rocket velocity equation $v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)$ at $t = 20\text{ s}$.

**Step 1: Find the initial upward acceleration**

At $t = 0$, $m = m_0 = 2000\text{ kg}$ and $-\frac{dm}{dt} = 20\text{ kg/s}$.

$$
a_0 = \frac{v_r}{m_0}\left(-\frac{dm}{dt}\right) - g = \frac{2500}{2000}(20) - 10 = 25 - 10 = 15\text{ m/s}^2
$$

**Step 2: Find the mass at $t = 20\text{ s}$**

Since gas is ejected at $20\text{ kg/s}$, the mass remaining at $t = 20\text{ s}$ is:

$$
m = m_0 - (20\text{ kg/s})(20\text{ s}) = 2000 - 400 = 1600\text{ kg}
$$

**Step 3: Compute the velocity at $t = 20\text{ s}$**

Using $v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)$ with $u = 0$:

$$
v = 0 - (10)(20) + 2500\ln\left(\frac{2000}{1600}\right) = -200 + 2500\ln(1.25)\text{ m/s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Thrust Force (vector) | $\vec{F}_t = \vec{v}_{\text{rel}}\left(\frac{dm}{dt}\right)$ | Force on main mass due to mass transfer; $\text{N}$ |
| Thrust Force (magnitude) | $|\vec{F}_t| = \mu|\vec{v}_{\text{rel}}|$ | $\mu = \left|\frac{dm}{dt}\right|$ in $\text{kg/s}$, $|\vec{v}_{\text{rel}}|$ in $\text{m/s}$; $\text{N}$ |
| Variable Mass Equation of Motion | $\vec{F}_{\text{net}} = m\frac{d\vec{v}}{dt}$ | $\vec{F}_{\text{net}}$ includes external forces and $\vec{F}_t$; $m$ is instantaneous mass ($\text{kg}$) |
| Flat Car + Falling Sand ($v$) | $v = \frac{Ft}{m_0 + \mu t}$ | Velocity when sand falls vertically onto car from rest; $\text{m/s}$ |
| Flat Car + Falling Sand ($a$) | $a = \frac{Fm_0}{(m_0 + \mu t)^2}$ | Acceleration of car collecting sand at rate $\mu$; $\text{m/s}^2$ |
| Leaking Cart ($a$) | $a = \frac{F}{m_0 - \mu t}$ | Acceleration when sand leaks out with $v_r = 0$; $\text{m/s}^2$ |
| Leaking Cart ($v$) | $v = \frac{F}{\mu}\ln\left(\frac{m_0}{m_0 - \mu t}\right)$ | Velocity of leaking cart starting from rest; $\text{m/s}$ |
| Rocket Net Force | $F_{\text{net}} = v_r\left(-\frac{dm}{dt}\right) - mg$ | Upward thrust minus downward weight; $\text{N}$ |
| Rocket Acceleration | $\frac{dv}{dt} = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g$ | Instantaneous upward acceleration; $\text{m/s}^2$ |
| Rocket Velocity (with gravity) | $v = u - gt + v_r\ln\left(\frac{m_0}{m}\right)$ | Upward speed at mass $m$ and time $t$; $\text{m/s}$ |
| Rocket Velocity (gravity-free, $u = 0$) | $v = v_r\ln\left(\frac{m_0}{m}\right)$ | Ideal rocket speed without gravity from rest; $\text{m/s}$ |

---

## Common Mistakes and JEE Traps

1. **Using $F = \frac{d(mv)}{dt} = m\frac{dv}{dt} + v\frac{dm}{dt}$ blindly in the ground frame**
   - **Wrong:** Writing $F = m\frac{dv}{dt} + v\frac{dm}{dt}$ for every variable-mass problem, which implicitly assumes the incoming or outgoing mass has zero velocity in the ground frame. For a leaking cart or a rocket, the ejected mass does not have zero ground-frame velocity!
   - **Right:** Always use the relative velocity $\vec{v}_r$ of the added/ejected mass with respect to the main body: $\vec{F}_{\text{net}} = m\frac{d\vec{v}}{dt}$ where $\vec{F}_{\text{net}}$ includes $\vec{F}_t = \vec{v}_r\left(\frac{dm}{dt}\right)$.

2. **Getting the direction of thrust force $\vec{F}_t$ backward**
   - **Wrong:** Assuming $\vec{F}_t$ always points opposite to $\vec{v}_r$.
   - **Right:** Check whether mass is increasing or decreasing. When mass **increases** (like rain or sand falling onto a moving cart), $\vec{F}_t$ points **along $\vec{v}_r$**. When mass **decreases** (like a rocket ejecting gas), $\vec{F}_t$ points **along $-\vec{v}_r$**.

3. **Assuming a leaking cart gets a forward thrust push**
   - **Wrong:** Thinking that because sand leaks out at rate $\mu$, the cart gets a thrust force $\mu v$ pushing it forward.
   - **Right:** Sand leaking through a hole in the bottom of a cart leaves with the same horizontal velocity as the cart, so its relative horizontal velocity is $v_r = 0$. Therefore, $F_t = 0$, and only the external force $F$ acts horizontally: $a = \frac{F}{m_0 - \mu t}$.

4. **Using initial mass $m_0$ instead of instantaneous mass $m$ in rocket acceleration**
   - **Wrong:** Computing rocket acceleration at any time $t$ as $\frac{v_r}{m_0}\left(-\frac{dm}{dt}\right) - g$.
   - **Right:** As fuel burns, $m$ decreases, so the instantaneous acceleration is $\frac{dv}{dt} = \frac{v_r}{m}\left(-\frac{dm}{dt}\right) - g$, which increases as the rocket gets lighter.

---

## Quick Check (Try It Yourself)

1. A flat car of mass $m_0 = 10\text{ kg}$ starts from rest under a constant horizontal force $F = 20\text{ N}$ on a frictionless track while sand falls vertically from a stationary hopper onto it at $\mu = 2\text{ kg/s}$. Find the velocity and acceleration of the car at $t = 5\text{ s}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the flat car formulas for loading from a stationary hopper:

$$v = \frac{Ft}{m_0 + \mu t} = \frac{20 \times 5}{10 + 2 \times 5} = \frac{100}{20} = 5\text{ m/s}$$

$$a = \frac{Fm_0}{(m_0 + \mu t)^2} = \frac{20 \times 10}{(10 + 2 \times 5)^2} = \frac{200}{400} = 0.5\text{ m/s}^2$$

</details>

2. A cart of initial mass $50\text{ kg}$ is pulled along a smooth horizontal floor by a constant force $F = 100\text{ N}$ while sand leaks out through a hole in its bottom at $\mu = 2\text{ kg/s}$. What is the acceleration of the cart at $t = 5\text{ s}$?

<details>
<summary>Show Answer & Explanation</summary>

Since the sand leaks out vertically through the bottom, its horizontal relative velocity with respect to the cart is $v_r = 0$, so $F_t = 0$. Using $a = \frac{F}{m_0 - \mu t}$:

$$a = \frac{100}{50 - 2 \times 5} = \frac{100}{40} = 2.5\text{ m/s}^2$$

</details>

3. A rocket in gravity-free space starts from rest ($u = 0$) with exhaust speed $v_r = 2\text{ km/s}$. What is its speed when its mass has dropped to $\frac{m_0}{e}$?

<details>
<summary>Show Answer & Explanation</summary>

In gravity-free space with $u = 0$, the rocket velocity is $v = v_r\ln\left(\frac{m_0}{m}\right)$. Substituting $m = \frac{m_0}{e}$:

$$v = 2\ln\left(\frac{m_0}{m_0 / e}\right) = 2\ln(e) = 2\text{ km/s}$$

</details>

