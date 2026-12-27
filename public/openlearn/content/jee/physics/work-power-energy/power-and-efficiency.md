## Introduction

Imagine two cars of the exact same mass climbing the same hill from the bottom to the top. Both cars gain the same gravitational potential energy, and the total work done against gravity is identical for both. Yet a sports car reaches the top in 15 seconds, while a heavily loaded truck takes 2 minutes. The difference between them is not the total work done, but **how fast** that work is done and that is what **power** measures.

In everyday life, whether you are comparing the horsepower of car engines, checking the wattage of a household water pump, or sizing a motor for an elevator, knowing the total energy required is only half the story. You also need to know the rate at which energy is transferred or converted, as well as how much of the supplied energy is actually turned into useful work (**efficiency**).

**Prerequisites:** Before starting this lesson, you should be comfortable with the definition of work ($W = \vec{F} \cdot \vec{s}$), the work-kinetic energy theorem, basic vectors (dot product), and introductory calculus (derivatives and integrals).

---

## Defining Power: Average vs. Instantaneous

### Average Power

When we want to know how fast work is performed over a finite time interval, we use **average power**. Intuitively, if a machine does a large amount of work in a very short time, its average power is high.

If an amount of work $\Delta W$ is done in a time interval $\Delta t = t_2 - t_1$, the average power $P_{\text{av}}$ (also written $\bar{P}$) is defined as the total work done divided by the total time taken:

$$
P_{\text{av}} = \frac{\Delta W}{\Delta t} = \frac{W_2 - W_1}{t_2 - t_1}
$$

The definition of power applies not only to mechanical work, but to all forms of energy transfer, including electrical and thermal energy.

### Instantaneous Power and the Dot Product

Average power tells us the overall rate over an interval, much like average speed tells us about a whole trip. To know how fast work is being done at a *specific moment*, we take the limit as $\Delta t \to 0$, which gives the **instantaneous power** $P$:

![Vector projection diagram illustrating the scalar dot product](assets/dot-product-projection.webp)
*Figure: Geometric interpretation of the dot product: only the component of one vector projected along the other contributes to instantaneous power P = F v cos(theta).*

$$
P = \frac{dW}{dt}
$$

Since an infinitesimal amount of work done by a force $\vec{F}$ over an infinitesimal displacement $d\vec{r}$ (or $d\vec{s}$) is $dW = \vec{F} \cdot d\vec{r}$, we can rewrite instantaneous power as:

$$
P = \frac{dW}{dt} = \frac{\vec{F} \cdot d\vec{r}}{dt} = \vec{F} \cdot \vec{v}
$$

Here, $\vec{v} = \frac{d\vec{r}}{dt}$ is the instantaneous velocity of the particle, and $\theta$ is the angle between $\vec{F}$ and $\vec{v}$. Expanding the dot product gives:

$$
P = F v \cos\theta
$$

Why does the dot product appear here? Because only the component of force acting *along* the direction of instantaneous velocity contributes to changing the particle's kinetic energy and doing work at that instant. We can interpret $P = F v \cos\theta$ in two equivalent ways:

- $P = F (v \cos\theta) = F v_F$, where $v_F$ is the component of $\vec{v}$ along $\vec{F}$.
- $P = (F \cos\theta) v = F_v v$, where $F_v$ is the component of $\vec{F}$ along $\vec{v}$.

### Sign of Instantaneous Power

Because $P = F v \cos\theta$, the sign of the power delivered by a force $F$ depends directly on the angle $\theta$ between the force $\vec{F}$ and the velocity $\vec{v}$:

| Angle $\theta$ | $\cos\theta$ | Sign of $P_F$ | Physical Meaning |
| :--- | :--- | :--- | :--- |
| $0^\circ \le \theta < 90^\circ$ (acute) | Positive | $P_F > 0$ | Force assists motion and adds energy |
| $\theta = 90^\circ$ (perpendicular) | Zero | $P_F = 0$ | Force does no work at that instant (e.g., centripetal force) |
| $90^\circ < \theta \le 180^\circ$ (obtuse) | Negative | $P_F < 0$ | Force opposes motion and removes energy (e.g., friction) |

---

## Units and Dimensions of Power

Power is a **scalar quantity** (since it is the dot product of two vectors, $\vec{F}$ and $\vec{v}$). To find its dimensions, we divide the dimensions of work by time:

$$
[P] = \frac{[W]}{[t]} = \frac{[M^1 L^2 T^{-2}]}{[T^1]} = [M^1 L^2 T^{-3}]
$$

In the SI system, when work is measured in joules ($\text{J}$) and time in seconds ($\text{s}$), power is measured in **joules per second** ($\text{J/s}$), which is named the **watt** ($\text{W}$). For motors and engines, power is also commonly expressed in **horsepower** ($\text{hp}$):

$$
1\text{ W} = 1\text{ J/s}
$$

$$
1\text{ hp} = 746\text{ W} = 550\text{ ft-lb/s}
$$

---

## Power for Varying-Mass Systems

In many real-world systems such as a rocket expelling exhaust, sand falling onto a moving conveyor belt, or a pump pushing water through a pipe the mass of the object or stream changes with time. In these cases, Newton's second law must be written in its general momentum form:

$$
F = \frac{d}{dt}(mv) = m\frac{dv}{dt} + v\frac{dm}{dt}
$$

If the system moves at a **constant velocity** $v$ (so $\frac{dv}{dt} = 0$), the required force simplifies to:

$$
F = v\frac{dm}{dt}
$$

Multiplying this force by the velocity $v$ gives the instantaneous power required to maintain that constant velocity:

$$
P = \vec{F} \cdot \vec{v} = v^2 \frac{dm}{dt}
$$

---

## Graphical Analysis of Power and Work

Graphs of power versus time ($P$-$t$) and work versus time ($W$-$t$) allow us to visualize how energy is delivered over time.

- **Area under a $P$-$t$ graph:** Since $P = \frac{dW}{dt}$, rearranging gives $dW = P\,dt$. Integrating both sides over a time interval gives the total work done as the area under the power-time curve:

$$
W = \int P\,dt
$$

- **Slope of a tangent on a $W$-$t$ graph:** At any instant $t$, the slope $\tan\theta$ of the tangent to the work-time curve equals the instantaneous power:

$$
P = \frac{dW}{dt} = \tan\theta
$$

- **Slope of a secant on a $W$-$t$ graph:** The slope of the straight line (secant) joining two points $(t_1, W_1)$ and $(t_2, W_2)$ on the work-time curve gives the average power over that time interval:

$$
\bar{P} = P_{\text{av}} = \frac{W_2 - W_1}{t_2 - t_1} = \frac{\Delta W}{\Delta t}
$$

---

## Efficiency of a Machine

Machines are built to convert supplied energy into useful mechanical work. However, in any real machine, friction and other dissipative forces convert some of the input energy into unwanted heat or sound. As a result, the useful work performed by a machine is always less than the energy supplied to it.

We measure how well a machine converts input energy into useful work using its **efficiency** $\eta$:

$$
\eta = \frac{\text{Work done}}{\text{Energy input}}
$$

Dividing both numerator and denominator by the time interval $\Delta t$ gives the equivalent power form, which is often expressed as a percentage:

$$
\eta = \frac{\text{Output power}}{\text{Input power}}
$$

---

## Progressive Worked Examples

### Example 1: Power of Net Force from Position-Time Relation

A particle of mass $m = 2\text{ kg}$ moves along the $x$-axis such that its position is given by $x = t^2 + \frac{t^3}{3}$ (where $x$ is in meters and $t$ is in seconds). Find the power delivered by the net force at $t = 2\text{ s}$.

**Idea / Strategy:** Differentiate $x(t)$ once to get velocity $v(t)$, and a second time to get acceleration $a(t)$. Evaluate both at $t = 2\text{ s}$, find the net force $F_{\text{net}} = ma$, and compute $P = F_{\text{net}} v$.

**Step 1: Find velocity as a function of time.**

$$
v = \frac{dx}{dt} = \frac{d}{dt}\left(t^2 + \frac{t^3}{3}\right) = 2t + t^2
$$

At $t = 2\text{ s}$:

$$
v_2 = 2(2) + (2)^2 = 4 + 4 = 8\text{ m/s}
$$

**Step 2: Find acceleration as a function of time.**

$$
a = \frac{dv}{dt} = \frac{d}{dt}(2t + t^2) = 2 + 2t
$$

At $t = 2\text{ s}$:

$$
a_2 = 2 + 2(2) = 6\text{ m/s}^2
$$

**Step 3: Compute net force and instantaneous power.**

$$
F_{\text{net}} = m a_2 = 2 \times 6 = 12\text{ N}
$$

$$
P = F_{\text{net}} v_2 = 12 \times 8 = 96\text{ W}
$$

---

### Example 2: Truck on Level and Inclined Roads

A truck pulls a mass of $1200\text{ kg}$ at a constant speed of $10\text{ m/s}$ on a level road, and the tension in the coupling is $1000\text{ N}$. What is the power spent on the mass? Also, find the tension in the coupling when the truck moves up a road with an inclination of $1\text{ in }6$ at the same constant speed (take $g = 9.8\text{ m/s}^2$).

![Free body diagram of a mass on an inclined plane showing weight components and normal force](assets/inclined-plane-forces.webp)
*Figure: Forces acting on a body on an inclined plane, showing how gravity resolves into components parallel and perpendicular to the slope.*

**Idea / Strategy:** On the level road, the coupling tension balances the resistive force $f = 1000\text{ N}$, so $P = fv$. On the incline, the coupling must overcome both the resistive force $f$ and the downhill component of gravity $Mg\sin\theta$, where "1 in 6" means $\sin\theta = \frac{1}{6}$.

**Step 1: Power on the level road.**

Since the speed is constant ($v = 10\text{ m/s}$), the resistive force equals the tension $f = 1000\text{ N}$. The power spent in pulling the mass is:

$$
P = f v = 1000 \times 10 = 10^4\text{ W} = 10\text{ kW}
$$

**Step 2: Tension on the inclined road.**

For an inclination of $1\text{ in }6$, we have $\sin\theta = \frac{1}{6}$. Moving up at constant speed requires zero net force along the incline, so the required pulling force $F$ is:

$$
F = f + Mg\sin\theta
$$

$$
F = 1000\text{ N} + 1200 \times 9.8 \times \frac{1}{6} = 1000 + 1960 = 2960\text{ N}
$$

---

### Example 3: Motion Under Constant Power

A constant power $P$ is applied to a body of mass $m$ (starting from rest) by a variable force acting in the same direction as the displacement. Find expressions for (a) velocity $v$ as a function of time $t$, and (b) displacement $x$ as a function of time $t$.

**Idea / Strategy:** Since $\theta = 0^\circ$, $P = Fv = m\left(\frac{dv}{dt}\right)v$. Separate variables and integrate to find $v(t)$, then integrate $v = \frac{dx}{dt}$ to find $x(t)$.

**Step 1: Find velocity with respect to time.**

$$
P = F v \cos 0^\circ = F v = m a v = m \frac{dv}{dt} v
$$

Separating variables and integrating from $t = 0$ ($v = 0$) to time $t$ (speed $v$):

$$
\int_0^v v\,dv = \frac{P}{m} \int_0^t dt
$$

$$
\frac{v^2}{2} = \frac{Pt}{m} \implies v = \sqrt{\frac{2Pt}{m}}
$$

**Step 2: Find displacement with respect to time.**

Substitute $v = \frac{dx}{dt}$ and integrate from $t = 0$ ($x = 0$) to time $t$:

$$
\frac{dx}{dt} = \sqrt{\frac{2P}{m}}\,t^{1/2}
$$

$$
\int_0^x dx = \sqrt{\frac{2P}{m}} \int_0^t t^{1/2}\,dt
$$

$$
x = \frac{2}{3}\sqrt{\frac{2P}{m}}\,t^{3/2}
$$

---

### Example 4: Uniform Acceleration from Rest

A body of mass $m$ accelerates uniformly from rest to a speed $v_1$ in time $t_1$. Find the instantaneous power delivered to the body as a function of time $t$.

**Idea / Strategy:** With uniform acceleration $a = \frac{v_1}{t_1}$, both the force $F = ma$ and the velocity $v = at$ are straightforward functions of $t_1$, $v_1$, and $t$. Multiply them to get $P(t)$.

**Step 1: Express acceleration and instantaneous velocity.**

Since the body starts from rest ($u = 0$) and reaches $v_1$ in time $t_1$ with uniform acceleration:

$$
a = \frac{v_1}{t_1}
$$

At any time $t$, the instantaneous velocity is:

$$
v = a t = \left(\frac{v_1}{t_1}\right) t
$$

**Step 2: Compute instantaneous power.**

$$
P = F v = m a v = m \left(\frac{v_1}{t_1}\right) \left(\frac{v_1}{t_1} t\right) = \frac{m v_1^2 t}{t_1^2}
$$

Notice that for uniform acceleration from rest, power grows linearly with time ($P \propto t$).

---

### Example 5: Engine Pumping Water Through a Hose Pipe

An engine pumps water of density $\rho$ through a hose pipe of cross-sectional area $A$. Water leaves the hose pipe with a constant velocity $v$. Find (a) the rate at which kinetic energy is imparted to the water, and (b) the power of the engine.

**Idea / Strategy:** Water is continuously accelerated from rest to speed $v$, so the mass rate of flow is $\frac{dm}{dt} = \rho A v$. Use the kinetic energy rate $\frac{dE_k}{dt}$ for part (a) and the varying-mass power formula $P = v^2 \frac{dm}{dt}$ for part (b).

**Step 1: Find the rate of change of kinetic energy.**

In a short displacement $dx$ along the pipe, the mass of water is $dm = \rho A\,dx$, so $\frac{dm}{dt} = \rho A \frac{dx}{dt} = \rho A v$. Since $v$ is constant:

$$
\frac{dE_k}{dt} = \frac{d}{dt}\left(\frac{1}{2} m v^2\right) = \frac{1}{2} v^2 \frac{dm}{dt} = \frac{1}{2} v^2 \frac{d}{dt}(\rho A x) = \frac{1}{2} \rho A v^2 \frac{dx}{dt} = \frac{1}{2} \rho A v^3
$$

**Step 2: Find the power of the engine.**

For a varying-mass system moving at constant velocity $v$, the force exerted is $F = v\frac{dm}{dt}$. Therefore, the power of the engine is:

$$
P = F v = \left(v \frac{dm}{dt}\right) v = v^2 \frac{dm}{dt} = v^2 (\rho A v) = \rho A v^3
$$

---

### Example 6: Curvilinear Motion with Speed Varying as $\sqrt{s}$

A vehicle of mass $m$ starts moving along a curved path such that its speed $v$ varies with distance travelled $s$ according to the law $v = k\sqrt{s}$, where $k$ is a positive constant. Deduce a relation for the instantaneous power delivered by its engine.

**Idea / Strategy:** On a curvilinear path, the net force $\vec{F}$ splits into a tangential component $\vec{F}_T$ (along $\vec{v}$) and a normal component $\vec{F}_N$ (perpendicular to $\vec{v}$). Only $\vec{F}_T$ contributes to power, and we can find $a_T$ using $a_T = v\frac{dv}{ds}$.

**Step 1: Relate instantaneous power to tangential force.**

$$
P = \vec{F} \cdot \vec{v} = (\vec{F}_T + \vec{F}_N) \cdot \vec{v} = F_T v = m a_T v
$$

(Here $\vec{F}_N \cdot \vec{v} = 0$ because the normal force is always perpendicular to the velocity.)

**Step 2: Compute the tangential acceleration $a_T$.**

Given $v = k\sqrt{s}$, differentiate with respect to $s$:

$$
\frac{dv}{ds} = \frac{k}{2\sqrt{s}}
$$

Therefore:

$$
a_T = v \frac{dv}{ds} = (k\sqrt{s}) \left(\frac{k}{2\sqrt{s}}\right) = \frac{k^2}{2}
$$

**Step 3: Substitute $a_T$ and $v$ into the power expression.**

$$
P = m a_T v = m \left(\frac{k^2}{2}\right)(k\sqrt{s}) = \frac{1}{2} m k^3 \sqrt{s}
$$

---

### Example 7: Instantaneous and Average Power of Kinetic Friction

A body of mass $m$ starts moving on a rough horizontal surface with initial speed $v_0$. If the coefficient of kinetic friction between the surface and the block is $\mu_k$, find (a) the instantaneous power developed by the friction force, and (b) the average power developed by the friction force over the whole time of motion.

**Idea / Strategy:** Kinetic friction $f_k = \mu_k mg$ opposes velocity ($\theta = 180^\circ$), giving a constant deceleration $\mu_k g$. Find $v(t)$ for instantaneous power, and divide total work done by total stopping time $t_0$ for average power.

**Step 1: Instantaneous power of kinetic friction.**

The magnitude of kinetic friction is $f_k = \mu_k m g$, which produces a constant retardation $a = -\mu_k g$. Thus, at time $t$:

$$
v(t) = v_0 - \mu_k g t
$$

Since friction acts opposite to velocity:

$$
P = \vec{F} \cdot \vec{v} = -f_k v = -\mu_k m g (v_0 - \mu_k g t)
$$

**Step 2: Average power over the entire motion.**

The body stops when $v = 0$, which happens at time:

$$
t_0 = \frac{v_0}{\mu_k g}
$$

By the work-energy theorem, the total work done by friction is the change in kinetic energy:

$$
W_{\text{total}} = 0 - \frac{1}{2} m v_0^2 = -\frac{1}{2} m v_0^2
$$

Dividing total work by total time $t_0$ (equivalently, $\frac{1}{t_0}\int_0^{t_0} P\,dt$) gives the average power:

$$
P_{\text{av}} = \frac{W_{\text{total}}}{t_0} = \frac{-\frac{1}{2} m v_0^2}{v_0 / (\mu_k g)} = -\frac{1}{2} m v_0 \mu_k g
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Average Power | $P_{\text{av}} = \frac{\Delta W}{\Delta t} = \frac{W_2 - W_1}{t_2 - t_1}$ | Rate of work over finite interval; Watt ($\text{W} = \text{J/s}$) |
| Instantaneous Power | $P = \frac{dW}{dt} = \vec{F} \cdot \vec{v} = F v \cos\theta$ | Scalar; dimensions $[M^1 L^2 T^{-3}]$; $1\text{ hp} = 746\text{ W} = 550\text{ ft-lb/s}$ |
| Varying-Mass Force | $F = m\frac{dv}{dt} + v\frac{dm}{dt}$ | General momentum rate; $\text{N}$ |
| Varying-Mass Power (const. $v$) | $P = v^2 \frac{dm}{dt}$ | Power when velocity is constant; $\text{W}$ |
| Work from $P$-$t$ Graph | $W = \int P\,dt$ | Area under the power-time curve; $\text{J}$ |
| Power from $W$-$t$ Graph | $P_{\text{inst}} = \tan\theta$ (tangent), $P_{\text{av}} = \frac{\Delta W}{\Delta t}$ (secant) | Slope of tangent vs. slope of secant |
| Efficiency | $\eta = \frac{\text{Work done}}{\text{Energy input}} = \frac{\text{Output power}}{\text{Input power}}$ | Dimensionless ratio ($0 \le \eta \le 1$) |

---

## Common Mistakes and JEE Traps

1. **Confusing $P_{\text{av}}$ with $P_{\text{inst}}$:**
   - *Wrong:* Assuming $P_{\text{av}} = \vec{F} \cdot \vec{v}_{\text{final}}$ when velocity is changing.
   - *Right:* $P_{\text{av}} = \frac{\Delta W}{\Delta t}$ requires total work divided by total time (or the slope of the secant on a $W$-$t$ graph), whereas $P = \vec{F} \cdot \vec{v}$ gives instantaneous power at one specific instant.

2. **Forgetting $\cos\theta$ in $P = \vec{F} \cdot \vec{v}$:**
   - *Wrong:* Writing $P = Fv$ even when the force is at an angle to the velocity (such as normal force or gravity on a curved path).
   - *Right:* Always use $P = Fv\cos\theta$. If $\vec{F} \perp \vec{v}$ (like centripetal or normal force on a stationary track), $P = 0$.

3. **Inverting the Efficiency Formula:**
   - *Wrong:* Writing $\text{Input power} = \eta \times \text{Output power}$ for a pump or motor.
   - *Right:* Since $\eta = \frac{\text{Output power}}{\text{Input power}} < 1$, you always need *more* input power than output power: $\text{Input power} = \frac{\text{Output power}}{\eta}$.

4. **Missing the $n^3$ Scaling in Pipe Flow:**
   - *Wrong:* Assuming that doubling the water flow rate through the same pipe requires only twice the motor power.
   - *Right:* Since $\frac{dm}{dt} = \rho A v$ and $P = v^2 \frac{dm}{dt} = \rho A v^3$, increasing the flow rate by a factor of $n$ increases velocity by $n$ and power by $n^3$.

---

## Quick Check (Try It Yourself)

1. A pump lifts $7200\text{ kg}$ of water per hour from a $100\text{ m}$ deep well. If the pump's efficiency is $50\%$, what is its required input power? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

First, find the useful output power needed to lift the water:

$$
P_{\text{out}} = \frac{mgh}{t} = \frac{7200 \times 10 \times 100}{3600} = 2000\text{ W}
$$

Using the efficiency relation $\eta = \frac{P_{\text{out}}}{P_{\text{in}}}$ with $\eta = 0.50$:

$$
P_{\text{in}} = \frac{P_{\text{out}}}{\eta} = \frac{2000}{0.50} = 4000\text{ W} = 4\text{ kW}
$$

</details>

2. A pump delivers water at a certain rate from a given pipe. To obtain $n$ times as much water from the same pipe in the same time, by what factor must the power of the motor be increased?

<details>
<summary>Show Answer & Explanation</summary>

The mass flow rate is $\frac{dm}{dt} = \rho A v$. To get $n$ times the water in the same time, the new velocity must be $v' = n v$. Since $P = v^2 \frac{dm}{dt}$:

$$
\frac{P'}{P} = \frac{(v')^2 (dm/dt)'}{v^2 (dm/dt)} = \frac{(nv)^2 (n\,dm/dt)}{v^2 (dm/dt)} = n^3
$$

The power of the motor must be increased by a factor of $n^3$.

</details>

3. A body moves in a circular path under the action of a centripetal force $\vec{F}_c$. What is the instantaneous power delivered by $\vec{F}_c$?

<details>
<summary>Show Answer & Explanation</summary>

The centripetal force $\vec{F}_c$ is always directed radially inward, while the instantaneous velocity $\vec{v}$ is directed tangentially. Thus, the angle between $\vec{F}_c$ and $\vec{v}$ is $\theta = 90^\circ$, giving:

$$
P = F_c v \cos 90^\circ = 0
$$

</details>

