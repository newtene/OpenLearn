## Introduction

When you push a heavy box across a floor, lift a backpack onto a desk, or stretch a rubber band, you are transferring energy by applying a force over a distance. In physics, this process of energy transfer is called **work**. Understanding work is essential because it connects the forces acting on an object to how much energy the object gains or loses, forming the foundation for the Work-Energy Theorem and conservation laws.

Think of **work** like pushing a stalled car: if you push as hard as you can against a locked brake and the car does not budge, you may feel tired, but in physics, **zero mechanical work** is done on the car because there is no displacement. Work only happens when a force acts on a body and the point of application of the force moves.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic vectors and the dot product ($\vec{A} \cdot \vec{B} = AB\cos\theta$)
- Newton's laws of motion ($\vec{F}_{\text{net}} = m\vec{a}$)
- Basic differentiation and definite integration ($\int x^n\,dx$)

---

## Definition, Units, and Dimensions of Work

Whenever a force is applied to an object, it is ready to do work, but work is done only if the object has a displacement in the direction of the force. In every work process, at least two bodies are involved: one that does work (whose energy decreases) and another on which work is done (whose energy increases).

Mathematically, the work done $W$ by a force $\vec{F}$ on an object is defined as the line integral of the dot product of the force and the infinitesimal displacement $d\vec{s}$ of the point of application of the force:

$$
W = \int \vec{F} \cdot d\vec{s}
$$

Because work is defined through a dot product, **work is a scalar quantity** it has magnitude and sign, but no direction. Also, for a particular displacement, the work done by a force is independent of the time taken (it is the same whether the displacement happens quickly or slowly) and independent of any other forces acting simultaneously.

### Units and Dimensions of Work

To measure work in different contexts from everyday mechanics to atomic physics and household electricity we use specific units derived from force multiplied by displacement.

| System / Context | Unit Name | Symbol | Definition & Conversion to Joules |
| :--- | :--- | :--- | :--- |
| **SI Unit** | Joule | $\text{J}$ | $1\text{ J} = 1\text{ N} \times 1\text{ m} = 1\text{ kg}\cdot\text{m}^2/\text{s}^2$ |
| **CGS Unit** | Erg | $\text{erg}$ | $1\text{ erg} = 1\text{ dyne} \times 1\text{ cm} = 1\text{ g}\cdot\text{cm}^2/\text{s}^2 = 10^{-7}\text{ J}$ |
| **SI–CGS Relation** |   |   | $1\text{ J} = 10^7\text{ erg}$ |
| **Atomic / Nuclear** | Electron-volt | $\text{eV}$ | $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$ (so $1\text{ J} = 6.25 \times 10^{18}\text{ eV}$) |
| **Nuclear Physics** | Mega electron-volt | $\text{MeV}$ | $1\text{ MeV} = 1.6 \times 10^{-13}\text{ J}$ (so $1\text{ J} = 6.25 \times 10^{12}\text{ MeV}$) |
| **Commercial / Electrical** | Kilowatt-hour | $\text{kWh}$ | $1\text{ kWh} = 3.6 \times 10^6\text{ J}$ |

**Dimensions of Work:** Since $[\text{Force}] = [MLT^{-2}]$ and $[\text{Displacement}] = [L]$, the dimensional formula of work is:

$$
[\text{Work}] = [MLT^{-2}][L] = [ML^2T^{-2}]
$$

---

## Work Done by a Constant Force

If both the magnitude and direction of a force $\vec{F}$ remain unchanged throughout the motion, the force is called a **constant force**. Because $\vec{F}$ is constant, we can pull it outside the integral:

$$
W = \int \vec{F} \cdot d\vec{s} = \vec{F} \cdot \int d\vec{s} = \vec{F} \cdot \vec{s}
$$

If $\theta$ is the angle between the force vector $\vec{F}$ and the net displacement vector $\vec{s}$, this dot product expands to:

$$
W = Fs\cos\theta = F s_F
$$

Here, $s_F = s\cos\theta$ is the component of the displacement $\vec{s}$ along the direction of the force $\vec{F}$ (equivalently, $F\cos\theta$ is the component of the force along the displacement).

### Work Done by Multiple Forces

Suppose several forces $\vec{F}_1, \vec{F}_2, \vec{F}_3, \dots$ act on a particle during a displacement $\vec{s}$. We can find the net work either by first finding the net force $\sum \vec{F}$ or by adding the individual work done by each force:

$$
W = \left(\sum \vec{F}\right) \cdot \vec{s} = \vec{F}_1 \cdot \vec{s} + \vec{F}_2 \cdot \vec{s} + \vec{F}_3 \cdot \vec{s} + \dots
$$

$$
W = W_1 + W_2 + W_3 + \dots
$$

Thus, the total work done on a particle is the algebraic sum of the work done by all individual forces acting on it.

### Sign of Work: Positive, Negative, and Zero

Because $W = Fs\cos\theta$, the sign of work depends entirely on the angle $\theta$ between $\vec{F}$ and $\vec{s}$:

| Type of Work | Angle Condition | Physical Meaning & Examples |
| :--- | :--- | :--- |
| **Positive Work** | $0^\circ \le \theta < 90^\circ$ ($\cos\theta > 0$) | Force assists the motion. Examples: gravity acting on a falling ball ($\theta = 0^\circ$); friction on a block accelerating forward due to static friction from a moving lower block ($\theta = 0^\circ$). |
| **Negative Work** | $90^\circ < \theta \le 180^\circ$ ($\cos\theta < 0$) | Force opposes the motion. Examples: kinetic friction opposing a sliding block ($\theta = 180^\circ$); gravity acting on a ball thrown upward during ascent ($\theta = 180^\circ$). |
| **Zero Work** | $\theta = 90^\circ$ ($\cos\theta = 0$) or $s = 0$ | Force is perpendicular to displacement or there is no displacement. Examples: normal reaction on a block sliding along a horizontal floor ($\theta = 90^\circ$); centripetal force on a particle moving in a circular path ($\theta = 90^\circ$). |

### Frame Dependency of Work

Displacement $\vec{s}$ is measured relative to an observer's reference frame. If two observers are moving relative to each other, they will measure different displacements for the same object over the same time interval. Consequently, **work done by a force depends on the choice of reference frame**.

---

## Work Done by a Variable Force

In many real-world situations, a force changes in magnitude, direction, or both as an object moves. In such cases, $W = \vec{F}\cdot\vec{s}$ cannot be used directly; we must integrate.

### Component Form in 3D

Expressing the variable force and infinitesimal displacement in Cartesian unit vectors:

$$
\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}, \qquad d\vec{r} = dx\,\hat{i} + dy\,\hat{j} + dz\,\hat{k}
$$

Taking the dot product and integrating from the initial position $(x_i, y_i, z_i)$ to the final position $(x_f, y_f, z_f)$ gives:

$$
W = \int \vec{F} \cdot d\vec{r} = \int_{x_i}^{x_f} F_x\,dx + \int_{y_i}^{y_f} F_y\,dy + \int_{z_i}^{z_f} F_z\,dz
$$

### Graphical Method: Area Under the Force-Displacement Curve

For one-dimensional motion along a straight line, consider plotting the force $F$ (or $F\cos\theta$ if the force is at an angle to the displacement) against position $r$. For a tiny displacement $dr$, the small work $dW = F\,dr$ equals the area of a thin vertical strip of height $F$ and width $dr$.

![Force versus distance curve with shaded area under the graph representing work done by a variable force](assets/force-distance-area.webp)
*Figure: Work done by a variable force equals the signed area under the force-displacement curve.*

Summing all such strips from $r_1$ to $r_2$ gives the total work:

$$
W = \int_{r_1}^{r_2} F\,dr = \text{Signed Area between the } F\text{-}r \text{ curve and the position axis}
$$

Areas **above** the position axis count as **positive work**, while areas **below** the position axis count as **negative work**.

### Work Done by a Spring Force

An ideal spring of natural (unstretched) length $l_0$ and spring constant $k$ exerts a restoring force that always pulls or pushes back toward its natural length. If $x$ is the deformation (elongation or compression) measured from the natural length position:

![Plot of Hooke's law showing linear restoring force versus displacement alongside relaxed, stretched, and compressed spring states](assets/hookes-law-spring.webp)
*Figure: Hooke's law: spring force varies linearly with displacement from the relaxed natural length.*

$$
F_s = -kx
$$

Suppose we compress a spring from its natural length ($x = 0$) to a compression $x_1$. Taking the outward direction as positive, the restoring spring force is $\vec{F}_s = kx\,\hat{i}$ while the infinitesimal compression displacement is $d\vec{s} = dx\,(-\hat{i})$. The work done by the spring force is:

$$
W_{\text{spring}} = \int_0^{x_1} (kx\,\hat{i}) \cdot (-dx\,\hat{i}) = -\int_0^{x_1} kx\,dx = -\frac{1}{2}kx_1^2
$$

More generally, when a spring moves from any initial deformation $x_i$ to any final deformation $x_f$ (whether stretched or compressed), the work done by the spring force is:

$$
W_{\text{spring}} = \frac{1}{2}k\left(x_i^2 - x_f^2\right)
$$

Notice that the spring force always does **negative work** when you stretch or compress it away from its natural length ($|x_f| > |x_i|$), and **positive work** when it relaxes back toward its natural length ($|x_f| < |x_i|$).

---

## Progressive Worked Examples

### Example 1: Force Vector and 3D Displacement

A force of $21\text{ N}$ acts along the vector $(2\hat{i} + 2\hat{j} + \hat{k})$. An object gets displaced from $(1, 2, 5)\text{ m}$ to $(2, 4, 2)\text{ m}$. Find the work done by this force.

**Idea / Strategy:** First construct the force vector $\vec{F}$ by multiplying its magnitude ($21\text{ N}$) by the unit vector along $(2\hat{i} + 2\hat{j} + \hat{k})$, find the displacement vector $\vec{s} = \vec{r}_f - \vec{r}_i$, and then compute $W = \vec{F}\cdot\vec{s}$.

1. Find the unit vector along $(2\hat{i} + 2\hat{j} + \hat{k})$:

$$
\hat{u} = \frac{2\hat{i} + 2\hat{j} + \hat{k}}{\sqrt{2^2 + 2^2 + 1^2}} = \frac{2\hat{i} + 2\hat{j} + \hat{k}}{\sqrt{9}} = \frac{2\hat{i} + 2\hat{j} + \hat{k}}{3}
$$

2. Write the force vector:

$$
\vec{F} = 21 \left(\frac{2\hat{i} + 2\hat{j} + \hat{k}}{3}\right) = 14\hat{i} + 14\hat{j} + 7\hat{k}\text{ N}
$$

3. Compute the displacement vector from $(1, 2, 5)$ to $(2, 4, 2)$:

$$
\vec{s} = (2 - 1)\hat{i} + (4 - 2)\hat{j} + (2 - 5)\hat{k} = \hat{i} + 2\hat{j} - 3\hat{k}\text{ m}
$$

4. Take the dot product:

$$
W = \vec{F} \cdot \vec{s} = (14)(1) + (14)(2) + (7)(-3) = 14 + 28 - 21 = 21\text{ J}
$$

---

### Example 2: Block Pushed on a Smooth Surface for a Given Time

A $10\text{ kg}$ block resting on a smooth horizontal surface ($u = 0$ at $t = 0$) is pushed horizontally by a constant force $F = 10\text{ N}$. Find the work done by the force $F$ in $2\text{ s}$.

**Idea / Strategy:** Since the block starts from rest under a constant net force, use Newton's second law to find the acceleration, kinematics to find the displacement in $2\text{ s}$, and then apply $W = Fs\cos\theta$.

1. Calculate the acceleration:

$$
a = \frac{F}{m} = \frac{10\text{ N}}{10\text{ kg}} = 1\text{ m/s}^2
$$

2. Calculate the displacement in $t = 2\text{ s}$ starting from rest ($u = 0$):

$$
s = ut + \frac{1}{2}at^2 = 0 + \frac{1}{2}(1)(2)^2 = 2\text{ m}
$$

3. Since the force and displacement are in the same direction ($\theta = 0^\circ$):

$$
W_F = Fs\cos 0^\circ = 10 \times 2 \times 1 = 20\text{ J}
$$

---

### Example 3: Work Done by Multiple Forces on a Block

A $100\text{ kg}$ block moves $2\text{ m}$ to the right along a smooth horizontal floor under two forces: $F_2 = 50\text{ N}$ pulling at $37^\circ$ above the horizontal to the right, and $F_1 = 10\text{ N}$ pulling horizontally to the left. Find the work done by each force acting on the block.

**Idea / Strategy:** Compute the work done by each force ($F_1$, $F_2$, gravity $mg$, and normal reaction $N$) independently using $W = Fs\cos\theta$ with the displacement $s = 2\text{ m}$ to the right.

1. Work done by $F_2 = 50\text{ N}$ (at $\theta = 37^\circ$, where $\cos 37^\circ = 4/5$):

$$
W_{F_2} = 50 \times 2 \times \cos 37^\circ = 100 \times \frac{4}{5} = 80\text{ J}
$$

2. Work done by $F_1 = 10\text{ N}$ (opposite to displacement, so $\theta = 180^\circ$):

$$
W_{F_1} = 10 \times 2 \times \cos 180^\circ = 20 \times (-1) = -20\text{ J}
$$

3. Work done by gravity ($mg$) and normal reaction ($N$): both act vertically, perpendicular to the horizontal displacement ($\theta = 90^\circ$):

$$
W_g = 0, \qquad W_N = 0
$$

4. Net work done on the block:

$$
W_{\text{net}} = W_{F_2} + W_{F_1} + W_g + W_N = 80 - 20 + 0 + 0 = 60\text{ J}
$$

---

### Example 4: Block Pulled at Angle $\theta$ with Friction at Uniform Velocity

A block of mass $M$ is pulled along a horizontal surface by applying a force $F$ at an angle $\theta$ above the horizontal. The coefficient of friction between the block and the surface is $\mu$. If the block travels with uniform velocity, find the work done by each force acting on the block during a displacement $d$.

**Idea / Strategy:** Uniform velocity means zero acceleration and zero net force. Use horizontal and vertical equilibrium equations to solve for $F$ and $N$, then compute the work done by each force over displacement $d$.

1. Set up the equilibrium equations:
   - Horizontal balance: $F\cos\theta = \mu N$
   - Vertical balance: $F\sin\theta + N = Mg \implies N = Mg - F\sin\theta$

2. Substitute $N$ into the horizontal equation to solve for $F$:

$$
F\cos\theta = \mu(Mg - F\sin\theta) \implies F(\cos\theta + \mu\sin\theta) = \mu Mg
$$

$$
F = \frac{\mu Mg}{\cos\theta + \mu\sin\theta}
$$

3. Work done by the applied force $F$ during displacement $d$:

$$
W_F = Fd\cos\theta = \frac{\mu Mgd\cos\theta}{\cos\theta + \mu\sin\theta}
$$

4. Work done by friction $f = \mu N$ (acting at $180^\circ$ to displacement): since $\mu N = F\cos\theta$,

$$
W_f = -(\mu N)d = -Fd\cos\theta = -\frac{\mu Mgd\cos\theta}{\cos\theta + \mu\sin\theta}
$$

5. Work done by normal reaction $N$ and weight $Mg$: both are perpendicular to the horizontal displacement, so $W_N = 0$ and $W_{Mg} = 0$. (Notice that $W_{\text{net}} = W_F + W_f + W_N + W_{Mg} = 0$, consistent with uniform velocity.)

---

### Example 5: Work Done by Gravity on an Incline

A block slides down an inclined plane of length $\ell$ and vertical height $h$, where the incline makes an angle $\theta$ with the vertical. Find the work done by gravity ($W_g$).

**Idea / Strategy:** Gravity ($mg$) acts vertically downward. Find the component of the displacement $\ell$ along the vertical direction ($s_F = \ell\cos\theta = h$) and multiply by $mg$.

1. The angle between the downward gravitational force $mg$ and the displacement $\ell$ down the incline is $\theta$.
2. Therefore, the vertical displacement in the direction of gravity is $\ell\cos\theta = h$:

$$
W_g = mg(\ell\cos\theta) = mgh
$$

3. Because $mgh$ depends only on the vertical height difference $h$ between the initial and final levels, gravity does the exact same work $W_g = mgh$ along any path connecting those two horizontal levels.

---

### Example 6: Frame Dependency of Work in a Moving Lift

A lift is moving upward with a constant velocity $u$. A block of mass $m$ rests on the floor of the lift. Calculate the work done by the normal force $N$ on the block in time $t$ from: (1) the ground reference frame, and (2) the lift reference frame.

**Idea / Strategy:** First find $N$ using force balance (since velocity is constant, $a = 0$). Then evaluate $W_N = \vec{N}\cdot\vec{s}$ using the displacement $\vec{s}$ observed in each reference frame.

1. Since the lift moves at constant velocity, the net force on the block is zero:

$$
N - mg = 0 \implies N = mg
$$

2. **In the ground frame (Reference Frame 1):** In time $t$, the block moves upward by a distance $s = ut$ in the same direction as $N$:

$$
W_N = N \cdot ut = mgut
$$

3. **In the lift frame (Reference Frame 2):** The block is at rest relative to the lift, so its displacement is $s = 0$:

$$
W_N = N \cdot 0 = 0
$$

This clearly demonstrates that work depends on the chosen reference frame.

---

### Example 7: Net Work from Position-Time Equation

A particle of mass $2\text{ kg}$ moves along the $x$-axis under 3 forces such that its $x$-coordinate is given by $x = (3t^2 + 2)\text{ m}$. Find the net work $W_{\text{net}}$ from $t = 0$ to $t = 1\text{ s}$.

**Idea / Strategy:** Differentiate $x(t)$ twice to find the constant acceleration $a$, get the net force $F_{\text{net}} = ma$, compute the displacement $s = x(1) - x(0)$, and multiply.

1. Differentiate $x = 3t^2 + 2$ to get velocity and acceleration:

$$
v = \frac{dx}{dt} = 6t\text{ m/s}, \qquad a = \frac{dv}{dt} = 6\text{ m/s}^2
$$

2. Find the net force:

$$
F_{\text{net}} = ma = 2 \times 6 = 12\text{ N}
$$

3. Find the displacement from $t = 0$ to $t = 1\text{ s}$:
   - At $t = 0$: $x_i = 3(0)^2 + 2 = 2\text{ m}$
   - At $t = 1\text{ s}$: $x_f = 3(1)^2 + 2 = 5\text{ m}$
   - Displacement: $s = x_f - x_i = 5 - 2 = 3\text{ m}$

4. Calculate the net work (force and displacement are both along $+x$, so $\theta = 0^\circ$):

$$
W_{\text{net}} = 12 \times 3 \times \cos 0^\circ = 36\text{ J}
$$

---

### Example 8: Integration of a 3D Variable Force

A variable force $\vec{F} = 2\hat{i} + 2y\hat{j} + 3z^2\hat{k}\text{ N}$ acts on a particle as it moves from $(1, 2, 1)\text{ m}$ to $(2, 3, 0)\text{ m}$. Find the net work done.

**Idea / Strategy:** Integrate each force component separately with respect to its corresponding coordinate from the initial limit to the final limit.

1. Write the component-wise work integral:

$$
W = \int_{1}^{2} 2\,dx + \int_{2}^{3} 2y\,dy + \int_{1}^{0} 3z^2\,dz
$$

2. Evaluate each definite integral:

$$
W = \Big[2x\Big]_1^2 + \Big[y^2\Big]_2^3 + \Big[z^3\Big]_1^0
$$

3. Substitute the limits:

$$
W = (2\times 2 - 2\times 1) + (3^2 - 2^2) + (0^3 - 1^3) = 2 + 5 - 1 = 6\text{ J}
$$

---

### Example 9: Step-Function Force-Displacement Graph (CGS Units)

A force $F$ (in dyne) varies with position $x$ (in cm) as a step function:
- For $1\text{ cm} \le x \le 2\text{ cm}$: $F = +10\text{ dyne}$
- For $2\text{ cm} \le x \le 3\text{ cm}$: $F = +20\text{ dyne}$
- For $3\text{ cm} \le x \le 4\text{ cm}$: $F = -20\text{ dyne}$
- For $4\text{ cm} \le x \le 5\text{ cm}$: $F = +10\text{ dyne}$

Calculate the work done by the force in displacing the body from $x = 1\text{ cm}$ to $x = 5\text{ cm}$.

**Idea / Strategy:** Find the signed area of each rectangular step between the curve and the $x$-axis, keeping in mind that $\text{dyne}\times\text{cm} = \text{erg}$.

1. Compute the area of each $1\text{ cm}$ interval:
   - $x = 1$ to $2\text{ cm}$: $W_1 = (+10\text{ dyne}) \times (1\text{ cm}) = +10\text{ erg}$
   - $x = 2$ to $3\text{ cm}$: $W_2 = (+20\text{ dyne}) \times (1\text{ cm}) = +20\text{ erg}$
   - $x = 3$ to $4\text{ cm}$: $W_3 = (-20\text{ dyne}) \times (1\text{ cm}) = -20\text{ erg}$
   - $x = 4$ to $5\text{ cm}$: $W_4 = (+10\text{ dyne}) \times (1\text{ cm}) = +10\text{ erg}$

2. Sum the signed areas:

$$
W = 10 + 20 - 20 + 10 = 20\text{ erg}
$$

---

### Example 10: Trapezium and Triangle $F$-$x$ Graph

A horizontal force $F$ pulls a box along a floor. From $x = 0$ to $x = 5\text{ m}$, $F$ is constant at $10\text{ N}$ (segment $AB$). From $x = 5\text{ m}$ to $x = 15\text{ m}$, $F$ decreases linearly, crossing $F = 0$ at $x = 10\text{ m}$ (point $C$) and reaching $D$ at $x = 15\text{ m}$ (with $E$ at $x = 15\text{ m}$ on the $x$-axis). Calculate the work done from: (1) $x = 0$ to $10\text{ m}$, (2) $x = 10\text{ m}$ to $15\text{ m}$, and (3) $x = 0$ to $15\text{ m}$.

**Idea / Strategy:** Use the signed area under the $F$-$x$ graph. From $0$ to $10\text{ m}$ the shape is a trapezium $OABC$ above the axis; from $10$ to $15\text{ m}$ the shape is a triangle $CDE$ below the axis.

1. **From $x = 0$ to $x = 10\text{ m}$:** The region is trapezium $OABC$ with parallel sides $AB = 5\text{ m}$ and $OC = 10\text{ m}$, and height $OA = 10\text{ N}$:

$$
W_{0 \to 10} = \text{Area of trapezium } OABC = \frac{1}{2}(5 + 10) \times 10 = 75\text{ J}
$$

2. **From $x = 10\text{ m}$ to $x = 15\text{ m}$:** By the constant slope of line $BCD$ (dropping $10\text{ N}$ over $5\text{ m}$), at $x = 15\text{ m}$ the force is $F = -10\text{ N}$. The region is triangle $CDE$ below the $x$-axis with base $CE = 5\text{ m}$ and height $DE = 10\text{ N}$:

$$
W_{10 \to 15} = -\text{Area of triangle } CDE = -\frac{1}{2} \times 5 \times 10 = -25\text{ J}
$$

3. **From $x = 0$ to $x = 15\text{ m}$:** Add the two signed areas:

$$
W_{0 \to 15} = 75 + (-25) = 50\text{ J}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **General Work** | $W = \int \vec{F}\cdot d\vec{s}$ | Scalar; SI unit: Joule ($\text{J}$), CGS: $\text{erg}$ |
| **Constant Force Work** | $W = \vec{F}\cdot\vec{s} = Fs\cos\theta = Fs_F$ | $\theta$: angle between $\vec{F}$ and $\vec{s}$; $s_F$: displacement along $\vec{F}$ |
| **Multiple Forces** | $W = W_1 + W_2 + W_3 + \dots$ | Algebraic sum of work by each individual force |
| **3D Variable Force** | $W = \int_{x_i}^{x_f} F_x\,dx + \int_{y_i}^{y_f} F_y\,dy + \int_{z_i}^{z_f} F_z\,dz$ | Integrate each component along its coordinate |
| **Graphical Work** | $W = \int F\,dr = \text{Signed Area}$ | Area above $r$-axis is positive; below is negative |
| **Spring Force & Work** | $F_s = -kx$, $W_{\text{spring}} = \frac{1}{2}k(x_i^2 - x_f^2)$ | $x_i, x_f$: initial and final deformations from natural length |

---

## Common Mistakes and JEE Traps

1. **Using $W = Fs\cos\theta$ for a variable force:**
   - **Wrong:** Multiplying the final spring force $kx$ by displacement $x$ to get $W_{\text{spring}} = -kx^2$.
   - **Right:** Spring force varies linearly with $x$, so you must integrate: $W_{\text{spring}} = -\frac{1}{2}kx^2$.

2. **Forgetting the sign of areas below the $x$-axis in $F$-$x$ graphs:**
   - **Wrong:** Adding the area of triangle $CDE$ ($25\text{ J}$) to the trapezium ($75\text{ J}$) to get $100\text{ J}$.
   - **Right:** Force below the $x$-axis is negative, so its area represents negative work ($-25\text{ J}$), giving $75 - 25 = 50\text{ J}$.

3. **Assuming work is frame-independent:**
   - **Wrong:** Claiming that a normal force on a person standing in a moving elevator always does zero work.
   - **Right:** In the elevator frame $W_N = 0$, but in the ground frame the person moves upward by $ut$, so $W_N = mgut$.

4. **Using total distance instead of vertical height for gravity, or forgetting $\cos\theta$:**
   - **Wrong:** Writing $W_g = mg\ell$ for a block sliding down an incline of length $\ell$.
   - **Right:** Only the vertical component of displacement matters: $W_g = mg(\ell\cos\theta) = mgh$ (where $\theta$ is the angle with the vertical).

---

## Quick Check (Try It Yourself)

1. A force $\vec{F} = (4\hat{i} + 3\hat{j})\text{ N}$ displaces a particle from $(0, 0)$ to $(2, -1)\text{ m}$. Find the work done by the force.

<details>
<summary>Show Answer & Explanation</summary>

The displacement vector is $\vec{s} = (2 - 0)\hat{i} + (-1 - 0)\hat{j} = 2\hat{i} - \hat{j}\text{ m}$.

$$W = \vec{F}\cdot\vec{s} = (4)(2) + (3)(-1) = 8 - 3 = 5\text{ J}$$

</details>

2. A spring of force constant $k = 200\text{ N/m}$ is stretched from an initial elongation of $0.1\text{ m}$ to a final elongation of $0.2\text{ m}$. What is the work done by the spring force?

<details>
<summary>Show Answer & Explanation</summary>

Using $W_{\text{spring}} = \frac{1}{2}k(x_i^2 - x_f^2)$ with $x_i = 0.1\text{ m}$ and $x_f = 0.2\text{ m}$:

$$W_{\text{spring}} = \frac{1}{2}(200)\left((0.1)^2 - (0.2)^2\right) = 100(0.01 - 0.04) = -3\text{ J}$$

</details>

3. A force $F_x = (4x - 2)\text{ N}$ acts on a particle moving along the $x$-axis from $x = 0$ to $x = 2\text{ m}$. Calculate the work done by this force.

<details>
<summary>Show Answer & Explanation</summary>

Integrate $F_x$ from $x = 0$ to $x = 2$:

$$W = \int_0^2 (4x - 2)\,dx = \Big[2x^2 - 2x\Big]_0^2 = (2(4) - 2(2)) - 0 = 8 - 4 = 4\text{ J}$$

</details>

