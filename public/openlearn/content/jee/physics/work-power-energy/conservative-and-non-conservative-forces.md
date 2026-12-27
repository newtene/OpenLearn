## Introduction

Imagine carrying a heavy backpack from the ground floor of a building up to the third floor. Whether you walk straight up the stairs or take a long, winding ramp around the building, gravity pulls you down by the exact same vertical height, so the work done against gravity is identical in both cases. Now imagine dragging a heavy wooden crate across a rough floor from one corner of a room to the opposite corner. Taking a longer, zig-zag path means friction acts over a greater distance, so you end up doing far more work against friction than if you pushed the crate in a straight line.

Understanding this difference between forces whose work depends only on your starting and ending positions and forces whose work depends on the entire journey is one of the most important ideas in mechanics. It determines when mechanical energy is conserved, when potential energy can even be defined, and how to test any given force field mathematically. Before diving in, make sure you are comfortable with the definition of work as a line integral $W = \int \vec{F} \cdot d\vec{r}$, basic unit vectors ($\hat{i}, \hat{j}, \hat{k}$), and elementary partial differentiation.

## Central Forces

Before classifying forces as conservative or non-conservative, it helps to recognize an important family of forces in nature called **central forces**.

A force is called a **central force** if it depends only on the distance $r$ between two interacting particles and is always directed along the straight line connecting them. Mathematically, we write a central force in vector form as:

$$
\vec{F} = F(r)\hat{r}
$$

Here, $F(r)$ is a scalar function of the distance $r$ alone, and $\hat{r}$ is the unit vector pointing radially along the line joining the two particles.

All forces that follow an **inverse square law** are central forces:

$$
\vec{F} = \frac{k}{r^2}\hat{r}
$$

where $k$ is a constant. Two classic examples of inverse-square central forces are:

- **Gravitational force** between two masses.
- **Coulomb (electrostatic) force** between two point charges.

Because a central force depends only on position $r$ (and not on velocity or time), every central force is automatically a **conservative force**.

## Conservative Forces and Path Independence

Consider a particle moving from an initial position $1$ to a final position $2$ under the action of a force $\vec{F}$. Suppose there are three different paths connecting position $1$ to position $2$: path $A$, path $B$, and path $C$.

![Diagram illustrating path independence of work in a gravitational field](assets/path-independence-gravity.webp)
*Figure: Work done by a conservative force like gravity depends only on the initial and final positions, not on the path taken between them.*

A force is defined as a **conservative force** if the finite, non-zero work $W_{1 \to 2}$ done by it in moving a particle from position $1$ to position $2$ is completely independent of the path followed. In other words, the work depends only on the initial and final positions:

$$
W_{1 \to 2, A} = W_{1 \to 2, B} = W_{1 \to 2, C}
$$

### Zero Work in a Closed Path

What happens if the particle moves from position $1$ to position $2$ along path $A$ (or $B$, or $C$) and then returns from position $2$ back to position $1$ along another path $D$?

If the work done in going from $1$ to $2$ is positive, then reversing the displacement along return path $D$ reverses the sign of the dot product $\vec{F} \cdot d\vec{r}$ at every step. Therefore, the return work $W_{2 \to 1, D}$ has the exact same magnitude as the forward work, but with a negative sign:

$$
W_{1 \to 2, A} = W_{1 \to 2, B} = W_{1 \to 2, C} = -W_{2 \to 1, D}
$$

Adding $W_{2 \to 1, D}$ to both sides gives the total work around any closed loop:

$$
W_{1 \to 2, A} + W_{2 \to 1, D} = W_{1 \to 2, B} + W_{2 \to 1, D} = W_{1 \to 2, C} + W_{2 \to 1, D} = 0
$$

Using the closed-loop integral notation $\oint \vec{F} \cdot d\vec{r}$ to represent integration over a closed path, we obtain the **fundamental property of a conservative force**:

$$
\oint \vec{F} \cdot d\vec{r} = 0
$$

A force is conservative if and only if the work done by it along **any closed path (loop)** is **zero**.

### Examples of Conservative Forces

Common conservative forces you will encounter throughout mechanics and electromagnetism include:

- **Constant forces** (such as uniform gravity $\vec{F} = -mg\hat{j}$ near the Earth's surface).
- **Central forces** (such as Newton's gravitational force and Coulomb's electrostatic force).
- **Elastic / spring restoring force** ($\vec{F} = -kx\hat{i}$).

Whenever only conservative forces do work on a system, the **mechanical energy** (the sum of kinetic energy and potential energy) remains constant, and the work done is completely recoverable. Furthermore, potential energy $U$ is defined *only* for conservative forces.

## Mathematical Curl Condition for Conservative Forces

Checking whether $\oint \vec{F} \cdot d\vec{r} = 0$ for *every* possible closed loop is not practical by trial and error. Fortunately, vector calculus gives us a direct differential test using the **curl** of the force field.

A conservative force must be a function **only of position** $(x, y, z)$, and not of velocity or time. If $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$ is a conservative force, then its curl must be zero everywhere:

$$
\vec{\nabla} \times \vec{F} = \vec{0}
$$

Writing this cross product in determinant form gives:

$$
\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ F_x & F_y & F_z \end{vmatrix} = \vec{0}
$$

Expanding the determinant along the top row yields:

$$
\left(\frac{\partial F_z}{\partial y} - \frac{\partial F_y}{\partial z}\right)\hat{i} + \left(\frac{\partial F_x}{\partial z} - \frac{\partial F_z}{\partial x}\right)\hat{j} + \left(\frac{\partial F_y}{\partial x} - \frac{\partial F_x}{\partial y}\right)\hat{k} = \vec{0}
$$

For this vector to be $\vec{0}$, each component must vanish independently. Thus, a force $\vec{F}$ is conservative when:

$$
\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}, \quad \frac{\partial F_y}{\partial z} = \frac{\partial F_z}{\partial y}, \quad \frac{\partial F_z}{\partial x} = \frac{\partial F_x}{\partial z}
$$

For two-dimensional forces in the $xy$-plane (where $F_z = 0$ and $F_x, F_y$ depend only on $x$ and $y$), this reduces to a single quick check:

$$
\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}
$$

```mermaid
flowchart TD
    A["Given force F(x, y, z)"] --> B{"Does F depend on velocity or time?"}
    B -- "Yes" --> C["Non-conservative force"]
    B -- "No (position only)" --> D["Compute curl: del x F"]
    D --> E{"Is del x F = 0 everywhere?"}
    E -- "Yes" --> F["Conservative force"]
    E -- "No" --> C
```

## Non-Conservative Forces

A force is said to be **non-conservative** if the work done by or against the force in moving a body depends upon the **path** followed between the initial and final positions. Consequently, the work done by a non-conservative force around a closed path is **not zero**:

![Comparison of work done by conservative and non-conservative forces](assets/conservative-vs-nonconservative.webp)
*Figure: Comparison of net work in a closed path for conservative versus non-conservative forces.*

$$
\oint \vec{F} \cdot d\vec{r} \neq 0
$$

All forces whose magnitude or direction depends on velocity are non-conservative. Common examples include:

- **Kinetic (sliding) friction**: Always acts opposite to the direction of motion, so the work done against friction depends on the total path length traveled, not just the endpoints.
- **Air resistance and viscous drag**: Depend on the magnitude and direction of velocity and act opposite to velocity.

When work is done against a non-conservative force, that mechanical energy is typically dissipated (for example, as heat energy) and is not completely recoverable.

### Comparison: Conservative vs. Non-Conservative Forces

| Property | Conservative Forces | Non-Conservative Forces |
| :--- | :--- | :--- |
| **Path dependence** | Work done does not depend upon the path | Work done depends upon the path |
| **Closed-loop work** | Work done in a round trip is zero | Work done in a round trip is not zero |
| **Typical nature** | Central forces, constant forces, spring restoring force | Velocity-dependent and retarding forces (friction, viscous drag) |
| **Mechanical energy** | Kinetic and potential energy may change, but their sum remains constant | Mechanical energy is not conserved; work may dissipate as heat |
| **Recoverability** | Work done is completely recoverable | Work done is not completely recoverable |

## Progressive Worked Examples

### Example 1: Checking Whether a Force Field Is Conservative

Check whether the force $\vec{F} = y\hat{i} + x\hat{j}$ is conservative.

**Idea / Strategy:** Because $\vec{F}$ is a two-dimensional force depending only on position $(x, y)$, we can apply the curl condition $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$ directly.

First, identify the $x$- and $y$-components of the force:

$$
F_x = y, \quad F_y = x
$$

Next, compute the required partial derivatives:

$$
\frac{\partial F_x}{\partial y} = \frac{\partial (y)}{\partial y} = 1
$$

$$
\frac{\partial F_y}{\partial x} = \frac{\partial (x)}{\partial x} = 1
$$

Comparing the two results:

$$
\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x} = 1
$$

Since $F_z = 0$ and $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$, the curl $\vec{\nabla} \times \vec{F} = \vec{0}$. Therefore, $\vec{F} = y\hat{i} + x\hat{j}$ is **conservative**.

### Example 2: Proving a Force Is Non-Conservative Using Different Paths

Check whether the force $\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$ is conservative by calculating the work done from the origin $O(0, 0)$ to point $C(\ell, \ell/2)$ along two different rectangular paths: $OAC$ (via $A(\ell, 0)$) and $OBC$ (via $B(0, \ell/2)$).

**Idea / Strategy:** Compute the line integral $W = \int F_x\,dx + \int F_y\,dy$ along path $OAC$ and along path $OBC$. If $W_{OAC} \neq W_{OBC}$, the work depends on the path, proving the force is non-conservative.

The general work integral in two dimensions is:

$$
W = \int F_x\,dx + \int F_y\,dy = \int x^2 y\,dx + \int x y^2\,dy
$$

First, evaluate the work along path **$OAC$**:

- Along segment $OA$: $y = 0$, so $dy = 0$ and $F_x = x^2(0) = 0$. Therefore:

$$
W_{OA} = 0
$$

- Along segment $AC$: $x = \ell$ is constant, so $dx = 0$, and $y$ varies from $0$ to $\ell/2$. Substituting $x = \ell$ into $F_y$:

$$
W_{AC} = \int_0^{\ell/2} \ell y^2\,dy = \ell \left[\frac{y^3}{3}\right]_0^{\ell/2} = \ell \cdot \frac{(\ell/2)^3}{3} = \frac{\ell^4}{24}
$$

Adding the two segments gives the total work along path $OAC$:

$$
W_{OAC} = W_{OA} + W_{AC} = 0 + \frac{\ell^4}{24} = \frac{\ell^4}{24}
$$

Next, evaluate the work along path **$OBC$**:

- Along segment $OB$: $x = 0$, so $dx = 0$ and $F_y = (0)y^2 = 0$. Therefore:

$$
W_{OB} = 0
$$

- Along segment $BC$: $y = \ell/2$ is constant, so $dy = 0$, and $x$ varies from $0$ to $\ell$. Substituting $y = \ell/2$ into $F_x$:

$$
W_{BC} = \int_0^{\ell} x^2 \left(\frac{\ell}{2}\right)\,dx = \frac{\ell}{2}\left[\frac{x^3}{3}\right]_0^{\ell} = \frac{\ell^4}{6}
$$

Adding the two segments gives the total work along path $OBC$:

$$
W_{OBC} = W_{OB} + W_{BC} = 0 + \frac{\ell^4}{6} = \frac{\ell^4}{6}
$$

Comparing the two paths:

$$
W_{OAC} = \frac{\ell^4}{24} \neq \frac{\ell^4}{6} = W_{OBC}
$$

Because the work done between the same two endpoints $O$ and $C$ depends on the path taken, the force $\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$ is **non-conservative**. (We can also confirm this using the curl test: $\frac{\partial F_x}{\partial y} = x^2$ while $\frac{\partial F_y}{\partial x} = y^2$, which are not equal.)

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Central force** | $\vec{F} = F(r)\hat{r}$ | Force directed along the line joining two particles; depends only on distance $r$ ($\text{N}$) |
| **Inverse square central force** | $\vec{F} = \frac{k}{r^2}\hat{r}$ | Form followed by gravitational and Coulomb forces ($\text{N}$) |
| **Path independence** | $W_{1 \to 2, A} = W_{1 \to 2, B} = W_{1 \to 2, C}$ | Work done by a conservative force depends only on initial and final positions ($\text{J}$) |
| **Closed-loop work** | $\oint \vec{F} \cdot d\vec{r} = 0$ | Fundamental property of any conservative force ($\text{J}$) |
| **Curl condition** | $\vec{\nabla} \times \vec{F} = \vec{0}$ | Differential condition for a conservative force ($\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$, etc.) |

## Common Mistakes and JEE Traps

1. **Assuming every position-dependent force is conservative**
   - **Wrong:** "If $\vec{F}$ depends only on $x$ and $y$ (not on $v$ or $t$), it must be conservative."
   - **Right:** Depending only on position is *necessary*, not sufficient. As Example 2 ($\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$) shows, a position-only force can still fail $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$ and be non-conservative.

2. **Thinking zero work in one specific loop proves a force is conservative**
   - **Wrong:** "I calculated $\oint \vec{F} \cdot d\vec{r} = 0$ around a unit square, so $\vec{F}$ is conservative."
   - **Right:** A non-conservative force can accidentally give zero work around one particular symmetric loop. To be conservative, the closed-loop work must be zero for *all* closed paths, which is why the curl test ($\vec{\nabla} \times \vec{F} = \vec{0}$ everywhere) is the reliable check.

3. **Confusing "zero work" with "conservative force"**
   - **Wrong:** "The normal force does zero work on a block sliding on a flat table, so normal force is conservative."
   - **Right:** A force being perpendicular to a specific displacement only means $W = 0$ for that motion. Always test path independence across arbitrary paths or apply the curl condition.

4. **Mixing up partial derivatives in the 2D curl test**
   - **Wrong:** Checking $\frac{\partial F_x}{\partial x} = \frac{\partial F_y}{\partial y}$.
   - **Right:** You must differentiate $F_x$ with respect to $y$ and $F_y$ with respect to $x$: $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$.

## Quick Check (Try It Yourself)

1. A force $\vec{F} = 2xy\hat{i} + x^2\hat{j}$ acts on a particle. Is this force conservative?

<details>
<summary>Show Answer & Explanation</summary>

Yes, the force is **conservative**.

Here $F_x = 2xy$ and $F_y = x^2$. Taking the partial derivatives:

$$
\frac{\partial F_x}{\partial y} = 2x, \quad \frac{\partial F_y}{\partial x} = 2x
$$

Since $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$ everywhere (and $F_z = 0$), $\vec{\nabla} \times \vec{F} = \vec{0}$, so $\vec{F}$ is conservative.

</details>

2. A block is pushed along a rough horizontal table in a complete circle of radius $R$ and returns to its starting point. If the magnitude of kinetic friction is $f_k$, what is the work done by friction in this round trip, and what does this tell you about friction?

<details>
<summary>Show Answer & Explanation</summary>

The work done by friction is $-2\pi R f_k \neq 0$, which shows that kinetic friction is **non-conservative**.

Kinetic friction always opposes the instantaneous displacement $d\vec{r}$ around the entire circumference $2\pi R$. Thus:

$$
W = \oint \vec{f}_k \cdot d\vec{r} = -f_k (2\pi R) \neq 0
$$

Because the closed-loop work is non-zero, friction is a non-conservative force.

</details>

3. Can potential energy be defined for a viscous drag force $\vec{F} = -b\vec{v}$? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

No, potential energy **cannot** be defined for $\vec{F} = -b\vec{v}$.

Potential energy is defined only for conservative forces, which must depend solely on position. Because $\vec{F} = -b\vec{v}$ depends on velocity $\vec{v}$ and always opposes motion, it is non-conservative.

</details>

