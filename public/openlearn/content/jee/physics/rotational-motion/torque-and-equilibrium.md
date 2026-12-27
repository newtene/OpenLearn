## Introduction

Have you ever wondered why a door handle is placed as far away from the hinges as possible, or why a tall, narrow bookshelf tips over easily when pushed near the top while a wide, low coffee table simply slides across the floor? Pushing an object does not just move it in a straight line it can also make it twist, spin, or tip over.

In translational mechanics, **force** is the agent that changes linear velocity. In rotational mechanics, the turning effect of a force is measured by **torque**. When two equal and opposite forces act along parallel lines like your hands turning a steering wheel they form a **force couple** that produces pure rotation without shifting the object's center of mass. Balancing both forces and torques gives us **mechanical equilibrium**, the foundation for designing stable bridges, ladders, and buildings, and for predicting whether an object will **slide** or **topple** under a push.

Before diving in, make sure you are comfortable with:
- Vector cross products ($\vec{A} \times \vec{B}$) and resolving vectors into perpendicular components
- Free-body diagrams, normal reaction, and static friction ($f_s \le \mu N$)

---

## Definition of Torque

A force $\vec{F}$ applied to a rigid body does two things: it tries to accelerate the body linearly, and it tries to rotate the body about a chosen point or axis. **Torque** (also called the moment of force) quantifies this rotational turning effect.

![Diagram showing a force vector, its line of action, position vector r, angle theta, and the perpendicular moment arm r sin theta](assets/moment-arm.webp)
*Figure: Geometry of torque: the perpendicular distance from the pivot to the line of action of the force is the moment arm.*

Consider a rigid body with a force $\vec{F}$ acting at point $P$. Suppose we want to measure the turning effect of $\vec{F}$ about a reference point $Q$. Let $\vec{r} = \overrightarrow{QP}$ be the position vector of the point of application $P$ with respect to $Q$. The torque $\vec{\tau}$ of force $\vec{F}$ about point $Q$ is defined as:

$$
\vec{\tau} = \vec{r} \times \vec{F}
$$

The magnitude of torque is:

$$
|\vec{\tau}| = r F \sin\theta = r_{\perp} F = r F_{\perp}
$$

Here:
- $\theta$ is the angle between the position vector $\vec{r}$ and the force $\vec{F}$.
- $r_{\perp} = r \sin\theta$ is the perpendicular distance from the reference point $Q$ to the **line of action** of the force. This distance is called the **lever arm** (or **force arm** / **moment arm**).
- $F_{\perp} = F \sin\theta$ is the component of $\vec{F}$ perpendicular to $\vec{r}$.

The SI unit of torque is the newton-meter ($\text{N m}$). Torque is a vector quantity whose direction is given by the **right-hand thumb rule** (curl the fingers of your right hand from $\vec{r}$ toward $\vec{F}$; your thumb points along $\vec{\tau}$), and it is always perpendicular to the plane containing $\vec{r}$ and $\vec{F}$.

### Torque About an Axis

In many physical systems such as a door rotating on hinges or a wheel spinning on an axle the body is constrained to rotate about a fixed line called the **axis of rotation** $AB$.

The **torque of a force $\vec{F}$ about an axis $AB$** is defined as the component of the torque $\vec{\tau}_O = \vec{r} \times \vec{F}$ (calculated about any point $O$ on the axis $AB$) along the direction of the axis $AB$. Depending on how the line of action of $\vec{F}$ is oriented relative to the axis $AB$ in three dimensions, there are four distinct cases:

| Case | Geometric Relationship Between $\vec{F}$ and Axis $AB$ | Torque About Axis $AB$ ($\tau_{AB}$) | Reason |
| :--- | :--- | :--- | :--- |
| **Case I** | $\vec{F}$ is parallel to $AB$ ($\vec{F} \parallel AB$) | $0$ | $\vec{r} \times \vec{F}$ is perpendicular to $\vec{F}$ and hence perpendicular to $AB$, so its component along $AB$ is zero. |
| **Case II** | Line of action of $\vec{F}$ intersects $AB$ | $0$ | Choosing $O$ at the intersection point makes $\vec{r}$ and $\vec{F}$ collinear, so $\vec{r} \times \vec{F} = 0$. |
| **Case III** | $\vec{F} \perp AB$, but $\vec{F}$ and $AB$ do not intersect (skew lines) | $F \cdot OS$ | $OS$ is the length of the common perpendicular between the force line and the axis $AB$. |
| **Case IV** | $\vec{F}$ and $AB$ are skew and not perpendicular | $F_{\perp} \cdot OS$ | Resolve $\vec{F}$ into a component parallel to $AB$ (zero torque) and a component $F_{\perp}$ perpendicular to $AB$ (use Case III). |

Let us look closely at **Case III**, where two non-parallel and non-intersecting lines are called **skew lines**. Imagine a plane passing through the point of application $P$ that is perpendicular to the axis $AB$, intersecting the axis at point $O$. Because $\vec{F} \perp AB$, the force $\vec{F}$ lies entirely in this plane. Taking the origin at $O$:

$$
\vec{\tau} = \overrightarrow{OP} \times \vec{F}
$$

Its magnitude is:

$$
\tau = r F \sin\theta = F (OS)
$$

Here $OS$ is the perpendicular dropped from $O$ onto the line of action of $\vec{F}$. Because $OS$ lies in the plane perpendicular to $AB$, it is also perpendicular to $AB$ itself. Thus, $OS$ is the **common perpendicular** to both the force and the axis of rotation (the **lever arm** or **moment arm**). Since $\overrightarrow{AB} \perp \overrightarrow{OP}$ and $\overrightarrow{AB} \perp \vec{F}$, the vector $\vec{\tau} = \overrightarrow{OP} \times \vec{F}$ points directly along the axis $AB$, giving $\tau_{AB} = F \cdot OS$.

---

## Force Couple

Suppose you turn a steering wheel with both hands, pushing up with one hand and pulling down equally with the other. Neither hand shifts the center of the wheel sideways, yet the wheel spins. This special pair of forces is called a **force couple**.

![Two equal and opposite parallel forces separated by perpendicular distance d](assets/force-couple.webp)
*Figure: A force couple consisting of two equal, opposite, parallel forces separated by perpendicular distance d.*

A **force couple** consists of two forces of **equal magnitude** $F$, acting in **opposite directions** along **parallel, non-collinear lines of action** separated by a perpendicular distance $d$.

1. **Net force is zero:** Because the two forces are equal and opposite, $\vec{F}_{\text{net}} = \vec{F} + (-\vec{F}) = 0$. A couple exerts **no net force** on an object, so it cannot accelerate the center of mass it produces pure rotational tendency.
2. **Torque of a couple:** The magnitude of torque due to a force couple is the product of the magnitude of one force and the perpendicular distance between their lines of action:

$$
\tau = F d
$$

(If the perpendicular distance between the two forces is written as $2d$, then $\tau = 2Fd$.)

### Independence of Reference Point

A remarkable property of a force couple is that **its net torque is the same about every reference point**.

To see why, imagine a rigid body acted upon by two parallel, opposite forces of magnitude $F$ separated by distance $d$:
- **About a point $A$ between the two lines of action**, at perpendicular distances $x_1$ and $x_2$ from the two forces (so $x_1 + x_2 = d$), both forces tend to rotate the body in the same sense:

$$
\tau_A = x_1 F + x_2 F = F(x_1 + x_2) = Fd
$$

- **About a point $B$ outside both lines of action**, at perpendicular distances $y_1$ and $y_2$ from the two forces (so $y_1 - y_2 = d$), the two forces produce torques in opposite senses:

$$
\tau_B = y_1 F - y_2 F = F(y_1 - y_2) = Fd
$$

In both cases, the net torque has the exact same magnitude $Fd$ and the same rotational sense.

### General Proof When Net Force Is Zero

This result generalizes to **any** system of forces $\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n$ whose vector sum is zero ($\vec{F}_{\text{net}} = \sum \vec{F}_i = 0$).

Let $O$ and $O'$ be any two reference points, and let $\vec{R} = \overrightarrow{OO'}$ be the vector from $O$ to $O'$. If $\vec{r}_i$ is the position vector of the $i$-th force's point of application from $O$, and $\vec{r}'_i$ is its position vector from $O'$, then $\vec{r}_i = \vec{R} + \vec{r}'_i$. The net torque about $O$ is:

$$
\vec{\tau}_O = \sum \vec{r}_i \times \vec{F}_i = \sum (\vec{R} + \vec{r}'_i) \times \vec{F}_i = \vec{R} \times \left(\sum \vec{F}_i\right) + \sum \vec{r}'_i \times \vec{F}_i
$$

Since $\vec{F}_{\text{net}} = \sum \vec{F}_i = 0$, the first term vanishes, leaving:

$$
\vec{\tau}_O = \sum \vec{r}'_i \times \vec{F}_i = \vec{\tau}_{O'}
$$

Therefore, **if $\vec{F}_{\text{net}} = 0$, the net torque is identical about every point**. As an immediate consequence, **if $\vec{F}_{\text{net}} = 0$ and $\vec{\tau}_{\text{net}} = 0$ about one point, then $\vec{\tau}_{\text{net}} = 0$ about any point**.

---

## Conditions for Translational and Rotational Equilibrium

A rigid body is in **mechanical equilibrium** when it is in both **translational equilibrium** (its center of mass has zero linear acceleration) and **rotational equilibrium** (it has zero angular acceleration).

Using the result we just proved, the **necessary and sufficient conditions** for mechanical equilibrium are:

1. **Translational Equilibrium:** The vector sum of all external forces acting on the body is zero:

$$
\vec{F}_{\text{net}} = \sum \vec{F}_{\text{ext}} = 0 \quad \left(\sum F_x = 0, \sum F_y = 0, \sum F_z = 0\right)
$$

2. **Rotational Equilibrium:** The vector sum of all external torques about **any one** convenient reference point $P$ is zero:

$$
\vec{\tau}_{\text{net}, P} = \sum \vec{\tau}_P = 0
$$

Because $\vec{F}_{\text{net}} = 0$, guaranteeing $\vec{\tau}_{\text{net}} = 0$ about one point automatically guarantees $\vec{\tau}_{\text{net}} = 0$ about every other point! In problem-solving, you should always choose the reference point where the most unknown forces (such as hinge reactions or friction) pass through, because their torques about that point are zero.

---

## Toppling and Overturning vs. Sliding

When you push a box resting on a rough floor, two things can happen as you push harder: the box can start **sliding**, or it can **topple** (tip over) about its front edge before sliding begins. Which one happens first?

### Shift of the Normal Reaction

Consider a uniform rectangular block of mass $m$, base width $a$, and height $b$ resting on a horizontal surface:
- **No horizontal force:** The pressure across the bottom face is uniform, so the resultant normal reaction $N$ acts upward through the center of the base, collinear with the weight $mg$.
- **Horizontal force $F$ applied at the center of mass (COM):** Static friction $f_r$ acts backward at the base to oppose motion. Now $f_r$ creates a clockwise torque about the COM. To maintain rotational equilibrium, the pressure distribution at the base becomes non-uniform (higher near the front edge), and the line of action of $N$ **shifts forward** toward the right edge so that the counterclockwise torque of $N$ balances the clockwise torque of $f_r$.

### Block Pulled at the Center of Mass

Suppose the surface is sufficiently rough so that the block does not slide as $F$ is gradually increased. The normal reaction $N$ keeps shifting right until it reaches the rightmost edge $D$ this is the limiting threshold just before toppling.

At this threshold ($F = F_{\max}$):
- Horizontal force balance: $F_{\max} = f_r$
- Vertical force balance: $N = mg$
- Torque balance about the COM:

$$
f_r \left(\frac{b}{2}\right) = N \left(\frac{a}{2}\right)
$$

Solving for $f_r$ and $F_{\max}$:

$$
f_r = N \frac{a}{b} = mg \frac{a}{b} \implies F_{\max} = mg \frac{a}{b}
$$

Now compare this toppling threshold $F_{\max}$ with the limiting static friction $f_{\text{limiting}} = \mu mg$:

```mermaid
flowchart TD
    A["Horizontal force F applied at COM of block (width a, height b)"] --> B{"Compare mu with a/b"}
    B -->|"mu < a/b"| C["F_max > mu*mg: Sliding starts first!"]
    C --> D["Once sliding, friction stays constant at mu*mg: NO toppling at any F"]
    B -->|"mu >= a/b"| E["Toppling threshold reached before sliding"]
    E --> F{"Is F > mg*(a/b)?"}
    F -->|"Yes"| G["Block topples about right edge"]
    F -->|"No"| H["Block remains in static equilibrium"]
```

- **Slides before toppling:** If $F_{\max} > f_{\text{limiting}}$, then $mg \frac{a}{b} > \mu mg$, which gives:

$$
\mu < \frac{a}{b}
$$

Once the block starts sliding, friction remains constant and cannot provide the torque needed to topple the block at any value of $F$ applied at the COM. (In particular, on a smooth horizontal surface where $\mu = 0$, a horizontal force applied at the COM can **never** topple the block.)
- **Topples before sliding:** If $\mu \ge \frac{a}{b}$, the block stays put until $F$ exceeds $mg \frac{a}{b}$, at which point it topples about the rightmost edge:

$$
\mu \ge \frac{a}{b} \quad \text{and} \quad F > mg \frac{a}{b}
$$

### Block Pulled at the Top Edge

What if a horizontal force $F$ is applied at the **top right corner** of a block of mass $M$, width $a$, and height $b$ instead of at its COM?

At the instant of toppling, the normal reaction $N$ and friction act at the bottom-right edge $O$. Taking torque about $O$ eliminates both $N$ and friction:
- Overturning torque due to $F$ (lever arm $b$): $F b$
- Restoring torque due to weight $Mg$ (lever arm $a/2$): $Mg \left(\frac{a}{2}\right)$

Setting them equal gives the minimum force $F_{\min}$ required to topple the block about edge $O$:

$$
F b = Mg \left(\frac{a}{2}\right) \implies F_{\min} = \frac{Mga}{2b}
$$

Notice that $F_{\min}$ at the top edge is **half** the force $Mg \frac{a}{b}$ needed when pulling at the COM which is why pushing near the top gives a much greater chance of toppling!

### Cylinder on a Rough Inclined Plane

Consider a uniform cylinder of mass $m$, height $h$, and radius $r$ resting with its circular face on a rough inclined plane of coefficient of friction $\mu$. The inclination $\theta$ of the plane is gradually increased.

![Free-body diagram of a body on a rough inclined plane showing weight, normal reaction, and friction](assets/incline-fbd.webp)
*Figure: Free-body diagram on a rough inclined plane showing weight, normal reaction, and static friction.*

The forces acting on the cylinder are:
- Weight component down the incline: $mg \sin\theta$ (acting at the COM, at height $h/2$ above the plane)
- Weight component perpendicular to the incline: $mg \cos\theta$ (acting at the COM, at distance $r$ from the lower edge)
- Normal reaction $N = mg \cos\theta$ and friction $f$ up the incline

Let us compare the two failure modes as $\theta$ increases:

1. **Condition to slide:** Sliding begins when the down-slope component of weight exceeds the maximum static friction:

$$
mg \sin\theta > \mu mg \cos\theta \implies \tan\theta > \mu
$$

2. **Condition to topple:** At the verge of toppling, the normal reaction $N$ shifts to the lower edge of the circular base. Taking torques about this lower edge, toppling occurs when the overturning torque of $mg \sin\theta$ exceeds the restoring torque of $mg \cos\theta$:

$$
(mg \sin\theta)\left(\frac{h}{2}\right) > (mg \cos\theta) r \implies \tan\theta > \frac{2r}{h}
$$

Comparing the two critical angles:
- **Slides before toppling** if the sliding angle is reached first:

$$
\mu < \frac{2r}{h}
$$

- **Topples before sliding** if the toppling angle is reached first:

$$
\mu > \frac{2r}{h}
$$

---

## Worked Examples

### Example 1: Torque of a Force About Different Reference Points

A force $\vec{F} = 10\hat{i}\text{ N}$ acts at the point $P(3, 5)$ (coordinates in meters). Find the torque of $\vec{F}$ about points $A(0, 5)$, $B(3, 0)$, and the origin $O(0, 0)$.

**Idea / Strategy:** Find the position vector $\vec{r} = \vec{r}_P - \vec{r}_{\text{ref}}$ from each reference point to $P$, and compute $\vec{\tau} = \vec{r} \times \vec{F}$.

**Step 1: Torque about point $A(0, 5)$**
The position vector of $P(3, 5)$ with respect to $A(0, 5)$ is $\vec{r}_A = 3\hat{i}\text{ m}$.

$$
\vec{\tau}_A = \vec{r}_A \times \vec{F} = (3\hat{i}) \times (10\hat{i}) = 0
$$

*(Intuition check: Point $A(0, 5)$ lies directly on the horizontal line of action $y = 5$ of the force, so the lever arm is zero.)*

**Step 2: Torque about point $B(3, 0)$**
The position vector of $P(3, 5)$ with respect to $B(3, 0)$ is $\vec{r}_B = 5\hat{j}\text{ m}$.

$$
\vec{\tau}_B = \vec{r}_B \times \vec{F} = (5\hat{j}) \times (10\hat{i}) = -50\hat{k}\text{ N m}
$$

**Step 3: Torque about the origin $O(0, 0)$**
The position vector of $P(3, 5)$ with respect to $O(0, 0)$ is $\vec{r}_O = (3\hat{i} + 5\hat{j})\text{ m}$.

$$
\vec{\tau}_O = \vec{r}_O \times \vec{F} = (3\hat{i} + 5\hat{j}) \times (10\hat{i}) = 0 - 50\hat{k} = -50\hat{k}\text{ N m}
$$

Notice that $\vec{\tau}_B = \vec{\tau}_O$ because both $B$ and $O$ are at the same perpendicular distance ($5\text{ m}$) from the line of action of $\vec{F}$.

---

### Example 2: Uniform Rod Hung from Two Strings

A uniform rod of length $\ell$ and mass $m$ is hung horizontally from a ceiling by two vertical strings of equal length attached at point $A$ (one end of the rod) and point $B$ (at a distance $3\ell/4$ from $A$). Determine the tensions $T_A$ and $T_B$ in the strings.

**Idea / Strategy:** Apply both conditions of mechanical equilibrium ($\sum F_y = 0$ and $\sum \tau_A = 0$). Taking torque about $A$ eliminates $T_A$ directly.

**Step 1: Translational equilibrium**
The upward tensions $T_A$ and $T_B$ balance the downward weight $mg$ acting at the midpoint ($\ell/2$ from $A$):

$$
T_A + T_B = mg
$$

**Step 2: Rotational equilibrium about point $A$**
Setting the net torque about $A$ to zero (counterclockwise torque of $T_B$ equals clockwise torque of $mg$):

$$
T_B \left(\frac{3\ell}{4}\right) = mg \left(\frac{\ell}{2}\right)
$$

$$
T_B = \frac{2}{3}mg
$$

**Step 3: Solve for $T_A$**
Substitute $T_B$ into the force balance equation:

$$
T_A = mg - \frac{2}{3}mg = \frac{1}{3}mg
$$

---

### Example 3: Ladder Leaning Against a Smooth Wall

A uniform ladder of mass $10\text{ kg}$ rests against a smooth vertical wall and a rough horizontal floor, making an angle of $53^\circ$ with the vertical wall. Find the normal force exerted by the wall, the normal force exerted by the floor, and the frictional force exerted by the floor. (Use $g = 9.8\text{ m/s}^2$, $\sin 53^\circ = 4/5$, $\cos 53^\circ = 3/5$.)

**Idea / Strategy:** Identify all four forces on the ladder, write horizontal and vertical force balance equations, and take torque about the bottom contact point $B$ to eliminate both the floor's normal force and friction.

**Step 1: Identify forces and apply translational equilibrium**
The forces are: weight $W = mg$ acting downward at the midpoint, normal force $N_1$ horizontally away from the smooth wall at the top $A$, normal force $N_2$ upward from the floor at $B$, and friction $f$ horizontally toward the wall at $B$.

$$
N_1 = f \quad \text{and} \quad N_2 = W = mg
$$

Using $m = 10\text{ kg}$ and $g = 9.8\text{ m/s}^2$:

$$
N_2 = (10\text{ kg})(9.8\text{ m/s}^2) = 98\text{ N}
$$

**Step 2: Rotational equilibrium about the floor contact $B$**
Let the length of the ladder be $AB$. The perpendicular distance from $B$ to the line of action of $N_1$ is $AB \cos 53^\circ$, and to the line of action of $W$ is $(AB/2) \sin 53^\circ$. Balancing torques about $B$:

$$
N_1 (AB \cos 53^\circ) = W \left(\frac{AB}{2}\right) \sin 53^\circ
$$

Cancel $AB$ and substitute $\cos 53^\circ = 3/5$ and $\sin 53^\circ = 4/5$:

$$
N_1 \left(\frac{3}{5}\right) = \frac{W}{2} \left(\frac{4}{5}\right) \implies N_1 = \frac{2}{3} W
$$

**Step 3: Compute numerical values**

$$
N_1 = \frac{2}{3}(98\text{ N}) \approx 65.3\text{ N}
$$

$$
f = N_1 \approx 65.3\text{ N}
$$

---

### Example 4: Braking Truck and Toppling Threshold

A truck moving at speed $v$ carries a uniform rectangular block of mass $m$, height $h$, and base length $b$ on a sufficiently rough truck bed. Find the minimum stopping distance $\ell$ so that the truck can stop before a dead end without toppling the block.

**Idea / Strategy:** Analyze the block in the decelerating frame of the truck. A forward pseudo force $ma$ acts at the block's COM (height $h/2$ above the bed), which tries to topple the block about its front edge.

**Step 1: Maximum safe deceleration $a$ before toppling**
At the verge of toppling about the front edge, the normal reaction shifts to the front edge. Balancing torques about the front edge:

$$
ma \left(\frac{h}{2}\right) \le mg \left(\frac{b}{2}\right) \implies a \le \frac{b}{h} g
$$

So the maximum allowable deceleration is $a_{\max} = \frac{b}{h} g$.

**Step 2: Minimum stopping distance $\ell$**
Using the kinematic equation $v_{\text{final}}^2 = v^2 - 2 a_{\max} \ell$ with $v_{\text{final}} = 0$:

$$
0 = v^2 - 2 \left(\frac{b}{h} g\right) \ell
$$

$$
\ell = \frac{h v^2}{2 b g}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Torque vector | $\vec{\tau} = \vec{r} \times \vec{F}$ | Turning effect of force $\vec{F}$ about a point; SI unit: $\text{N m}$ |
| Torque magnitude | $\tau = r F \sin\theta = r_{\perp} F = F \cdot OS$ | $r_{\perp} = OS$ is the lever arm / common perpendicular ($\text{m}$) |
| Torque of a force couple | $\tau = F d$ | $F$ is magnitude of each force, $d$ is perpendicular separation ($\text{N m}$) |
| Mechanical equilibrium | $\vec{F}_{\text{net}} = 0, \quad \vec{\tau}_{\text{net}} = 0$ | Translational and rotational equilibrium (about any one point) |
| Toppling threshold (pulled at COM) | $F_{\max} = mg \frac{a}{b}$ | Block of width $a$, height $b$; slides first if $\mu < a/b$ |
| Toppling threshold (pulled at top edge) | $F_{\min} = \frac{Mga}{2b}$ | Block of mass $M$, width $a$, height $b$ |
| Cylinder on rough incline | $\tan\theta > \mu \text{ (slide)}, \quad \tan\theta > \frac{2r}{h} \text{ (topple)}$ | Slides before toppling if $\mu < 2r/h$; topples first if $\mu > 2r/h$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming normal reaction $N$ always passes through the center of the base when a horizontal force is applied.
   **Right:** Under a horizontal push or pull, the pressure on the base becomes non-uniform and $N$ shifts toward the leading edge to balance the torque of friction; at the instant of toppling, $N$ passes directly through the tipping edge.

2. **Wrong:** Thinking a block can topple on a smooth surface ($\mu = 0$) if you push hard enough at its center of mass.
   **Right:** Without friction ($f_r = 0$), there is no horizontal force at the base to create an overturning torque about the COM, so a force applied at the COM on a smooth horizontal surface can never topple the block.

3. **Wrong:** Checking $\vec{\tau}_{\text{net}} = 0$ about multiple points when $\vec{F}_{\text{net}} \ne 0$ and assuming one point is enough.
   **Right:** Torque is independent of the reference point **only when $\vec{F}_{\text{net}} = 0$**. If $\vec{F}_{\text{net}} \ne 0$, zero torque about one point does not mean zero torque about another point.

4. **Wrong:** Mixing up $a$ and $b$ (or $2r$ and $h$) in toppling conditions.
   **Right:** Always derive the torque balance about the tipping edge or COM from a quick sketch: the horizontal force acts with vertical lever arm ($b/2$ at COM, $b$ at top edge, $h/2$ for cylinder COM), while gravity acts with horizontal lever arm ($a/2$ for block, $r$ for cylinder).

---

## Quick Check (Try It Yourself)

1. A force $\vec{F} = (5\sqrt{3}\hat{i} + 5\hat{j})\text{ N}$ acts at the point $(1, 1)\text{ m}$. Find the torque about the point $A(1, 0)\text{ m}$.

<details>
<summary>Show Answer & Explanation</summary>

The position vector of $(1, 1)$ with respect to $A(1, 0)$ is $\vec{r}_a = \hat{j}\text{ m}$. Taking the cross product:

$$
\vec{\tau}_A = \vec{r}_a \times \vec{F} = \hat{j} \times (5\sqrt{3}\hat{i} + 5\hat{j}) = -5\sqrt{3}\hat{k}\text{ N m}
$$

</details>

2. A uniform cube of side $a$ rests on a rough horizontal floor with coefficient of friction $\mu = 0.8$. A horizontal force $F$ is gradually applied at its center of mass. Will the cube slide first or topple first?

<details>
<summary>Show Answer & Explanation</summary>

For a cube, width equals height ($b = a$), so $\frac{a}{b} = 1$. Since $\mu = 0.8 < 1$, we have $\mu < \frac{a}{b}$. Therefore, the cube will **slide before toppling** (at $F = \mu mg = 0.8 mg$).

</details>

3. A uniform solid cylinder of radius $r = 10\text{ cm}$ and height $h = 40\text{ cm}$ is placed on a rough inclined plane with $\mu = 0.6$. As the angle of inclination $\theta$ is slowly increased, will the cylinder slide first or topple first?

<details>
<summary>Show Answer & Explanation</summary>

Calculate the geometric ratio $\frac{2r}{h}$:

$$
\frac{2r}{h} = \frac{2(10\text{ cm})}{40\text{ cm}} = 0.5
$$

Since $\mu = 0.6 > 0.5$, the toppling angle ($\tan\theta = 0.5$) is reached before the sliding angle ($\tan\theta = 0.6$). Thus, the cylinder will **topple before sliding**.

</details>

