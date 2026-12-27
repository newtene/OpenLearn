## Introduction

Imagine trying to swim straight across a flowing river. Even if you point your body directly toward the opposite bank and swim as hard as you can, the current quietly carries you downstream. By the time you touch the other side, you are nowhere near the point directly across from where you started. The same physics governs a pilot flying a small plane through a crosswind: to travel due north, the pilot cannot simply point the nose due north they must angle into the wind so the combined motion stays on course.

In physics, both situations are classic applications of **relative motion in two dimensions**. You will need a basic comfort with splitting a 2D vector into horizontal ($\hat{i}$) and vertical ($\hat{j}$) components using $\cos \theta$ and $\sin \theta$, as well as adding vectors using the triangle or parallelogram law.

## The 2D River-Boat Model: Two Observers, One Motion

To see how a river carries a swimmer or boat, it helps to view the exact same crossing from two different vantage points:

![Vector addition diagram showing boat velocity in still water, river current velocity, and resultant velocity relative to the shore](assets/river-boat-vectors.webp)
*Figure: Compound motion of a boat crossing a river: adding the boat's velocity relative to still water and the river's velocity gives the resultant velocity relative to the shore.*

1. **Observer I (Ground Observer):** Standing still on the riverbank, watching the swimmer's true path over the riverbed.
2. **Observer II (Raft Observer):** Sitting on a raft that floats freely with the river current at velocity $\vec{v}_R$.

Because the raft drifts along with the water, Observer II is at rest relative to the river. Therefore, any motion that Observer II sees is the **motion of the swimmer relative to the river**, $\vec{v}_{MR}$. If the swimmer aims at an angle $\theta$ with the direction of river flow (measured from the downstream $+x$-axis), Observer II sees the swimmer move in a straight line at that exact angle $\theta$.

Observer I on the ground, however, sees both the swimmer's effort through the water and the river's downstream push combined. Using relative velocity, the swimmer's velocity with respect to the ground ($\vec{v}_M$) is the vector sum of their velocity relative to the river ($\vec{v}_{MR}$) and the river's velocity relative to the ground ($\vec{v}_R$):

$$
\vec{v}_M = \vec{v}_{MR} + \vec{v}_R
$$

Let us set up a coordinate system where the $+x$-axis points **downstream along the river flow** and the $+y$-axis points **perpendicularly across the river** toward the opposite bank. Writing each vector in component form:

$$
\vec{v}_{MR} = v_{MR} \cos \theta\,\hat{i} + v_{MR} \sin \theta\,\hat{j}
$$

$$
\vec{v}_R = v_R\,\hat{i}
$$

Adding them together gives the ground velocity of the swimmer or boat:

$$
\vec{v}_M = (v_{MR} \cos \theta + v_R)\,\hat{i} + v_{MR} \sin \theta\,\hat{j}
$$

Notice what this equation tells us: the river's flow **only** affects the $x$-component (parallel to the banks). The $y$-component ($v_{MR} \sin \theta$), which is responsible for getting across the river, depends solely on the swimmer!

## Crossing Time, Resultant Speed, and Drift

Let the river have width $d$, river flow speed $v_R = u$, and swimmer/boat speed in still water $v_{MR} = v$, aimed at an angle $\theta$ with the downstream direction. Because the $x$-motion and $y$-motion are independent, we can find every key quantity directly from the components of $\vec{v}_M$.

### Resultant Speed and Direction

The magnitude of the resultant velocity $\vec{v}_M$ seen from the ground is obtained by applying the parallelogram law (or Pythagoras' theorem to the $x$ and $y$ components):

$$
v_M = \sqrt{(v \cos \theta + u)^2 + (v \sin \theta)^2} = \sqrt{u^2 + v^2 + 2 u v \cos \theta}
$$

The actual angle $\phi$ that the swimmer's ground path makes with the downstream direction ($+x$-axis) is the ratio of the cross-river component to the along-river component:

$$
\tan \phi = \frac{v_y}{v_x} = \frac{v \sin \theta}{u + v \cos \theta}
$$

### Crossing Time

Only the $y$-component $v_y = v \sin \theta$ moves the swimmer across the width $d$ of the river. Dividing the perpendicular distance $d$ by the perpendicular velocity gives the crossing time $t$:

$$
t = \frac{d}{v_y} = \frac{d}{v \sin \theta}
$$

### Downstream Drift

While the swimmer spends time $t$ crossing the river, the horizontal velocity $v_x = u + v \cos \theta$ carries them downstream. This downstream displacement along the bank, measured from the point directly opposite the starting point, is called the **drift** ($x$):

$$
x = v_x t = (u + v \cos \theta) \frac{d}{v \sin \theta}
$$

## Three Classic River-Crossing Scenarios

Depending on whether you want to cross as fast as possible or land as close to the opposite point as possible, you choose a different heading angle $\theta$. The flowchart below summarizes how to pick the right strategy.

```mermaid
flowchart TD
    A[Goal for Crossing the River] --> B{Shortest Time?}
    B -->|Yes| C[Aim perpendicular to bank: theta = 90 deg]
    C --> D[t_min = d / v]
    B -->|No: Minimum Drift| E{Is boat speed v >= river speed u?}
    E -->|Yes: v >= u| F[Zero drift possible: cos theta = -u / v]
    F --> G[Crosses directly opposite in t = d / sqrt v^2 - u^2]
    E -->|No: v < u| H[Zero drift impossible]
    H --> I[Minimum drift at sin alpha = v / u upstream of normal]
```

### Case 1: Crossing in the Shortest Time

From the crossing time formula $t = \frac{d}{v_{MR} \sin \theta}$, the river width $d$ and the swimmer's speed $v_{MR}$ are fixed. To make $t$ as small as possible, we must make $\sin \theta$ as large as possible. The maximum value of $\sin \theta$ is $1$, which occurs at $\theta = 90^\circ$.

Thus, to cross in the **shortest possible time**, the swimmer must aim **perpendicular to the river flow**:

$$
t_{\min} = \frac{d}{v_{MR}}
$$

During this fastest crossing, the swimmer does not fight the current at all, so they are carried downstream by a drift of $x = v_R t_{\min} = \frac{v_R d}{v_{MR}}$.

### Case 2: Crossing Along the Shortest Path (Zero Drift)

The shortest distance between two parallel banks is the perpendicular width $d$, which means **zero drift** ($x = 0$). For the swimmer to travel straight across as seen from the ground, the downstream component of their ground velocity must vanish:

$$
v_{MR} \cos \theta + v_R = 0 \implies \cos \theta = -\frac{v_R}{v_{MR}}
$$

Because $\cos \theta$ is negative, $\theta > 90^\circ$. That means the swimmer must aim **upstream** at an angle $\phi$ with the perpendicular (normal) line across the river, where $\theta = 90^\circ + \phi$ and:

$$
\sin \phi = \frac{v_R}{v_{MR}}
$$

Since $|\cos \theta| \le 1$, zero drift is possible **if and only if** the swimmer's speed in still water is at least as great as the river's speed ($v_{MR} \ge v_R$). When this condition holds, the cross-river velocity component is $v_{MR} \sin \theta = v_{MR} \cos \phi = \sqrt{v_{MR}^2 - v_R^2}$, so the time taken along the shortest path is:

$$
t = \frac{d}{v_{MR} \sin \theta} = \frac{d}{\sqrt{v_{MR}^2 - v_R^2}}
$$

### Case 3: Minimizing Drift When the River Is Faster ($v < u$)

What if the river flows faster than the boat can move ($v < u$)? Then $\frac{u}{v} > 1$, so no angle can satisfy $\cos \theta = -\frac{u}{v}$ the boat is **always** swept downstream, and zero drift is impossible. However, we can still find the heading that makes the drift $x$ as small as possible.

Suppose the boat heads upstream at an angle $\alpha$ from the **normal** (perpendicular) direction across the river. Then its velocity components are:

$$
v_x = u - v \sin \alpha, \qquad v_y = v \cos \alpha
$$

The crossing time is $t = \frac{d}{v \cos \alpha}$, and the downstream drift is:

$$
x = (u - v \sin \alpha) \frac{d}{v \cos \alpha} = \frac{u d}{v} \sec \alpha - d \tan \alpha
$$

To minimize $x$, we set $\frac{dx}{d\alpha} = 0$:

$$
\frac{u d}{v} \sec \alpha \tan \alpha - d \sec^2 \alpha = 0
$$

Dividing through by $d \sec^2 \alpha$ (since $\cos \alpha \ne 0$) gives:

$$
\frac{u}{v} \sin \alpha - 1 = 0 \implies \sin \alpha = \frac{v}{u}
$$

Notice the neat symmetry with Case 2: when $v > u$, zero drift requires $\sin \phi = \frac{u}{v}$ from the normal; when $v < u$, minimum drift requires $\sin \alpha = \frac{v}{u}$ from the normal (which corresponds to $\cos \theta = -\frac{v}{u}$ from the downstream direction).

## Wind-Aeroplane Problems

An aeroplane flying through moving air obeys the exact same vector addition as a boat crossing a river. Simply replace the **boat** with the **aeroplane** and the **river current** with the **wind**:

![Vector diagram of the wind triangle showing air vector, wind vector, and resultant ground vector](assets/wind-triangle.webp)
*Figure: The wind triangle: the aircraft's velocity relative to the ground is the vector sum of its velocity relative to the air and the wind velocity.*

$$
\vec{v}_{aw} = \vec{v}_a - \vec{v}_w \implies \vec{v}_a = \vec{v}_{aw} + \vec{v}_w
$$

Here, $\vec{v}_a$ is the velocity of the aeroplane with respect to the ground, $\vec{v}_w$ is the velocity of the wind, and $\vec{v}_{aw}$ is the velocity of the aeroplane with respect to the wind (its airspeed and heading).

### Round-Trip Flight Along a Straight Line

Suppose an aeroplane flies along a straight line from town $A$ to town $B$ (distance $\ell$) and then returns back to $A$. The plane maintains a constant speed $v$ relative to the wind, while a steady wind blows with speed $u$ ($u < v$) at an angle $\theta$ with the line $AB$.

To stay on the straight line $AB$ without drifting sideways, the plane must orient itself at an angle $\alpha$ to $AB$ so that the perpendicular components cancel:

$$
v \sin \alpha = u \sin \theta \implies \sin \alpha = \frac{u \sin \theta}{v}
$$

From $A$ to $B$, the wind opposes the plane along $AB$ with component $u \cos \theta$, so the ground speed along $AB$ is $v \cos \alpha - u \cos \theta$ and the outbound time is:

$$
t_{AB} = \frac{\ell}{v \cos \alpha - u \cos \theta}
$$

On the return trip from $B$ to $A$, the plane again angles by $\alpha' = \alpha$ to cancel the sideways wind ($v \sin \alpha' = u \sin \theta$), but now the wind component $u \cos \theta$ helps push it along $BA$:

$$
t_{BA} = \frac{\ell}{v \cos \alpha + u \cos \theta}
$$

Adding the two leg times gives the total round-trip flight time $T$:

$$
T = t_{AB} + t_{BA} = \frac{\ell}{v \cos \alpha - u \cos \theta} + \frac{\ell}{v \cos \alpha + u \cos \theta} = \frac{2 v \ell \cos \alpha}{v^2 \cos^2 \alpha - u^2 \cos^2 \theta}
$$

Using $\cos^2 \alpha = 1 - \sin^2 \alpha = 1 - \frac{u^2 \sin^2 \theta}{v^2}$ in both the numerator and denominator, the denominator simplifies to $v^2 - u^2(\sin^2 \theta + \cos^2 \theta) = v^2 - u^2$:

$$
T = \frac{2 v \ell \sqrt{1 - \frac{u^2 \sin^2 \theta}{v^2}}}{v^2 - u^2}
$$

### Flying Around a Square Path

Now suppose an aeroplane with airspeed $v$ flies around a square $ABCD$ of side $a$, while a steady wind blows with speed $u$ ($u < v$) parallel to side $AB$. Let us find the time for each of the four sides:

1. **Along $AB$ (with the wind):** The ground speed is $v + u$, so $t_{AB} = \frac{a}{v + u}$.
2. **Along $BC$ (perpendicular to the wind):** To cancel the sideways wind $u$, the plane's resultant speed along $BC$ is $\sqrt{v^2 - u^2}$, so $t_{BC} = \frac{a}{\sqrt{v^2 - u^2}}$.
3. **Along $CD$ (against the wind):** The ground speed is $v - u$, so $t_{CD} = \frac{a}{v - u}$.
4. **Along $DA$ (perpendicular to the wind):** Just like $BC$, the ground speed along $DA$ is $\sqrt{v^2 - u^2}$, so $t_{DA} = \frac{a}{\sqrt{v^2 - u^2}}$.

Summing all four leg times gives the total flight time around the square:

$$
T = \frac{a}{v + u} + \frac{a}{v - u} + \frac{2a}{\sqrt{v^2 - u^2}} = \frac{2av}{v^2 - u^2} + \frac{2a\sqrt{v^2 - u^2}}{v^2 - u^2} = \frac{2a\left(v + \sqrt{v^2 - u^2}\right)}{v^2 - u^2}
$$

## Worked Examples

### Example 1: Crossing Perpendicular to the River Flow

A $400\text{ m}$ wide river flows at $2.0\text{ m/s}$. A boat sails with a velocity of $10\text{ m/s}$ with respect to the water, aimed perpendicular to the river flow. Find (1) the time taken to reach the opposite bank, (2) the downstream drift, and (3) the actual direction of motion with respect to the river flow.

**Idea / Strategy:** Because the boat aims perpendicular to the river ($\theta = 90^\circ$), its entire still-water speed goes into crossing the width $d$, while the river's speed alone causes the downstream drift.

1. **Crossing time:** With $d = 400\text{ m}$ and $v_y = 10\text{ m/s}$:

$$
t = \frac{d}{v_y} = \frac{400\text{ m}}{10\text{ m/s}} = 40\text{ s}
$$

2. **Downstream drift:** The horizontal velocity is $v_x = u = 2.0\text{ m/s}$, so in $40\text{ s}$ the boat drifts:

$$
x = v_x t = (2.0\text{ m/s})(40\text{ s}) = 80\text{ m}
$$

3. **Actual direction:** The angle $\phi$ of the resultant ground velocity with the downstream river flow satisfies:

$$
\tan \phi = \frac{v_y}{v_x} = \frac{10}{2.0} = 5 \implies \phi = \tan^{-1}(5)
$$

The boat crosses in $40\text{ s}$, lands $80\text{ m}$ downstream, and moves at an angle $\tan^{-1}(5)$ with the river flow.

### Example 2: Reaching the Directly Opposite Bank

A man can swim at $5\text{ km/h}$ in still water. A $1\text{ km}$ wide river flows at $3\text{ km/h}$. He wishes to swim across the river to the point directly opposite his starting point. Find (1) the direction in which he must swim, (2) his resultant velocity, and (3) the time taken to cross.

**Idea / Strategy:** Since the swimmer's speed ($5\text{ km/h}$) is greater than the river's speed ($3\text{ km/h}$), zero drift is possible. He must angle upstream so that his upstream component cancels the river current.

1. **Direction of swim:** For zero drift, $\sin \phi = \frac{v_R}{v_{MR}} = \frac{3}{5}$, which gives $\phi = 37^\circ$ upstream from the perpendicular. Measured from the downstream river flow, the angle is:

$$
\theta = 90^\circ + \sin^{-1}\left(\frac{3}{5}\right) = 90^\circ + 37^\circ = 127^\circ
$$

2. **Resultant velocity:** His ground velocity points directly across the river (perpendicular to the flow) with magnitude:

$$
v_m = \sqrt{v_{MR}^2 - v_R^2} = \sqrt{5^2 - 3^2} = \sqrt{16} = 4\text{ km/h}
$$

3. **Time to cross:** Covering $d = 1\text{ km}$ at $4\text{ km/h}$ takes:

$$
t = \frac{d}{\sqrt{v_{MR}^2 - v_R^2}} = \frac{1\text{ km}}{4\text{ km/h}} = \frac{1}{4}\text{ h} = 15\text{ min}
$$

### Example 3: Minimizing Drift When $v = u/n$

A boat moves relative to water with a speed $v = \frac{u}{n}$ (with $n > 1$), where $u$ is the river flow velocity. At what angle to the stream direction (or normal direction) must the boat move to minimize drifting?

**Idea / Strategy:** Since $v < u$, the boat cannot reach the point directly opposite ($x > 0$ always). We write the drift $x$ as a function of the upstream angle $\alpha$ from the normal and set $\frac{dx}{d\alpha} = 0$.

Let the boat head at an angle $\alpha$ upstream from the normal (perpendicular) direction. Then $v_x = u - v \sin \alpha$ and $v_y = v \cos \alpha$, giving crossing time $t = \frac{d}{v \cos \alpha}$ and drift:

$$
x = (u - v \sin \alpha)\frac{d}{v \cos \alpha} = \frac{u d}{v} \sec \alpha - d \tan \alpha
$$

Differentiating with respect to $\alpha$ and setting to zero:

$$
\frac{dx}{d\alpha} = \frac{u d}{v} \sec \alpha \tan \alpha - d \sec^2 \alpha = 0 \implies \frac{u}{v} \sin \alpha = 1
$$

Substituting $v = \frac{u}{n}$ gives:

$$
\sin \alpha = \frac{v}{u} = \frac{1}{n} \implies \alpha = \sin^{-1}\left(\frac{1}{n}\right)
$$

Thus, the boat must head at an angle $\sin^{-1}\left(\frac{1}{n}\right)$ upstream from the normal direction (which is $90^\circ + \sin^{-1}\left(\frac{1}{n}\right)$ with the downstream river flow).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Ground velocity vector | $\vec{v}_M = (v \cos \theta + u)\,\hat{i} + v \sin \theta\,\hat{j}$ | Velocity of boat/swimmer relative to ground ($\text{m/s}$) |
| Resultant speed | $v_M = \sqrt{u^2 + v^2 + 2 u v \cos \theta}$ | Speed seen by ground observer ($\text{m/s}$) |
| Ground path angle | $\tan \phi = \frac{v \sin \theta}{u + v \cos \theta}$ | Angle $\phi$ of actual path with downstream flow |
| Crossing time | $t = \frac{d}{v \sin \theta}$ | Time to cross river of width $d$ ($\text{s}$) |
| Downstream drift | $x = (u + v \cos \theta)\frac{d}{v \sin \theta}$ | Downstream displacement along bank ($\text{m}$) |
| Shortest crossing time | $t_{\min} = \frac{d}{v}$ | Occurs at $\theta = 90^\circ$ ($\text{s}$) |
| Zero drift condition | $\cos \theta = -\frac{u}{v}$ or $\sin \phi = \frac{u}{v}$ | Valid only when $v \ge u$; crossing time $t = \frac{d}{\sqrt{v^2 - u^2}}$ |
| Minimum drift ($v < u$) | $\sin \alpha = \frac{v}{u}$ | Angle $\alpha$ upstream from the normal |
| Aeroplane round-trip time | $T = \frac{2 v \ell \sqrt{1 - \frac{u^2 \sin^2 \theta}{v^2}}}{v^2 - u^2}$ | Straight-line round trip of length $\ell$ ($\text{s}$) |
| Aeroplane square-path time | $T = \frac{2a\left(v + \sqrt{v^2 - u^2}\right)}{v^2 - u^2}$ | Closed square of side $a$ with wind $u$ along one side ($\text{s}$) |

## Common Mistakes and JEE Traps

1. **Confusing shortest time with shortest path:** Students often assume that aiming straight across ($\theta = 90^\circ$) gives the shortest path. In reality, $\theta = 90^\circ$ gives the **shortest time** ($t_{\min} = \frac{d}{v}$), during which the river sweeps you downstream. The **shortest path** (zero drift) requires aiming **upstream** at $\sin \phi = \frac{u}{v}$ and actually takes longer ($t = \frac{d}{\sqrt{v^2 - u^2}}$).
2. **Forgetting to check $v \ge u$ before applying zero-drift formulas:** If $v < u$, writing $\sin \phi = \frac{u}{v} > 1$ is mathematically impossible. Always check $v \ge u$ first; if $v < u$, use $\sin \alpha = \frac{v}{u}$ for minimum non-zero drift instead.
3. **Mixing up the reference line for angles:** Some problems measure the heading angle $\theta$ from the **downstream river flow**, while others measure $\phi$ or $\alpha$ from the **normal (perpendicular) to the bank**. Always draw the axes first and check whether $\sin$ or $\cos$ gives the cross-river component.
4. **Adding or subtracting wind speeds on perpendicular legs:** On a square path where wind blows along side $AB$, the ground speed on the perpendicular sides $BC$ and $DA$ is **not** $v$, nor is it $v \pm u$ it is $\sqrt{v^2 - u^2}$ because the plane must angle into the wind to avoid drifting off course.

## Quick Check (Try It Yourself)

1. A $300\text{ m}$ wide river flows at $4\text{ m/s}$. A boat with a speed of $3\text{ m/s}$ in still water heads perpendicular to the river bank. How long does it take to cross, and what is its downstream drift?

<details>
<summary>Show Answer & Explanation</summary>

Since the boat heads perpendicular to the bank ($\theta = 90^\circ$), its cross-river velocity is $v_y = 3\text{ m/s}$.

$$
t = \frac{d}{v_y} = \frac{300\text{ m}}{3\text{ m/s}} = 100\text{ s}
$$

During this time, the river carries the boat downstream at $v_x = 4\text{ m/s}$:

$$
x = v_x t = (4\text{ m/s})(100\text{ s}) = 400\text{ m}
$$

</details>

2. Can the boat in Question 1 ($v = 3\text{ m/s}$, $u = 4\text{ m/s}$) cross the river with zero drift? If not, at what angle upstream from the normal should it head to minimize its drift?

<details>
<summary>Show Answer & Explanation</summary>

No, zero drift is not possible because the boat's speed in still water ($v = 3\text{ m/s}$) is less than the river's speed ($u = 4\text{ m/s}$).

To minimize the non-zero drift, the boat must head at an angle $\alpha$ upstream from the normal given by:

$$
\sin \alpha = \frac{v}{u} = \frac{3}{4} \implies \alpha = \sin^{-1}\left(\frac{3}{4}\right)
$$

</details>

3. An aeroplane with an airspeed of $200\text{ m/s}$ flies around a square of side $a = 1000\text{ m}$ while a steady wind blows at $100\text{ m/s}$ parallel to one side. What is the ground speed of the aeroplane along the two sides perpendicular to the wind?

<details>
<summary>Show Answer & Explanation</summary>

On the two sides perpendicular to the wind, the plane must angle into the wind so that its component parallel to the wind cancels $u = 100\text{ m/s}$. Therefore, its resultant ground speed along those perpendicular sides is:

$$
v_a = \sqrt{v^2 - u^2} = \sqrt{200^2 - 100^2} = \sqrt{30000} = 100\sqrt{3}\text{ m/s}
$$

</details>

