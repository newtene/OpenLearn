---
deckId: "jee-physics-work-power-energy-conservative-and-non-conservative-forces-deck-01"
lessonId: "jee-physics-work-power-energy-conservative-and-non-conservative-forces"
title: "Conservative and Non Conservative Forces - Deck 1"
subject: "Physics"
chapter: "Work Power Energy"
description: "Core definitions, central forces, path independence, closed-loop work properties, and fundamental curl tests."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conservative-forces, work, path-independence]
- **Source:** lesson notes section "Conservative Forces and Path Independence"

**Front:** What is the defining characteristic of work done by a conservative force between two points $1$ and $2$?

**Hint:** Think about whether the choice of trajectory affects the scalar work value.

**Solution:**
**Answer:**
1. The work done by a conservative force is completely independent of the path taken between the initial and final positions.
2. It depends only on the spatial coordinates of points $1$ and $2$.
3. Mathematically: $W_{1 \to 2, A} = W_{1 \to 2, B} = W_{1 \to 2, C}$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conservative-forces, closed-loop, line-integral]
- **Source:** lesson notes section "Zero Work in a Closed Path"

**Front:** What is the mathematical condition for the work done by a conservative force around any closed loop?

**Hint:** Consider starting at point $1$, going to point $2$ along path $A$, and returning to $1$ along path $D$.

**Solution:**
**Answer:**
1. The work done in a round trip along any closed path is zero.
2. Represented using closed-loop line integral notation: $\oint \vec{F} \cdot d\vec{r} = 0$.
3. This is a necessary and sufficient condition for force conservation in static fields.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [central-forces, radial-forces, inverse-square]
- **Source:** lesson notes section "Central Forces"

**Front:** What defines a central force field in vector mechanics?

**Hint:** Examine how the force vector aligns with the position vector and what spatial variable it depends on.

**Solution:**
**Answer:**
1. A force is central if it is always directed along the straight line connecting two interacting particles.
2. Its magnitude depends only on the separation distance $r$ between the particles.
3. Expressed vectorially as $\vec{F} = F(r)\hat{r}$.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [central-forces, gravity, coulomb]
- **Source:** lesson notes section "Central Forces"

**Front:** Why are Newton's gravitational force and Coulomb's electrostatic force classified as conservative forces?

**Hint:** Connect inverse-square central forces to their radial symmetry and path independence.

**Solution:**
**Answer:**
1. Both gravitational and Coulomb forces follow the inverse-square law $\vec{F} = \frac{k}{r^2}\hat{r}$.
2. Because they are central forces depending solely on distance $r$ and directed radially, their work depends only on initial and final radii.
3. Consequently, every central force is conservative.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [curl-condition, differential-test, conservative-forces]
- **Source:** lesson notes section "Mathematical Curl Condition for Conservative Forces"

**Front:** What differential vector operator must vanish identically for a position-dependent force field $\vec{F}$ to be conservative?

**Hint:** Think about the rotational derivative test used in vector calculus.

**Solution:**
**Answer:**
1. The curl of the force field must be zero everywhere: $\vec{\nabla} \times \vec{F} = \vec{0}$.
2. In component form, this expands to three scalar differential equations equating cross partial derivatives.
3. The force must also depend strictly on position, not on velocity or time.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [curl-components, partial-derivatives, 3d-forces]
- **Source:** lesson notes section "Mathematical Curl Condition for Conservative Forces"

**Front:** What are the three component equations that must be satisfied for a 3D force $\vec{F} = F_x\hat{i} + F_y\hat{j} + F_z\hat{k}$ to be conservative?

**Hint:** Set each component of the curl determinant expansion equal to zero.

**Solution:**
**Answer:**
1. $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$
2. $\frac{\partial F_y}{\partial z} = \frac{\partial F_z}{\partial y}$
3. $\frac{\partial F_z}{\partial x} = \frac{\partial F_x}{\partial z}$

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [curl-condition, 2d-forces, partial-derivatives]
- **Source:** lesson notes section "Mathematical Curl Condition for Conservative Forces"

**Front:** Derive the single scalar condition required for a 2D force field $\vec{F} = F_x(x,y)\hat{i} + F_y(x,y)\hat{j}$ to be conservative.

**Hint:** Put $F_z = 0$ and apply the curl condition for the $z$-component.

**Solution:**
**Answer:**
1. For motion restricted to the $xy$-plane, $F_z = 0$ and derivatives with respect to $z$ vanish.
2. The $z$-component of the curl expansion $\vec{\nabla} \times \vec{F}$ is $\frac{\partial F_y}{\partial x} - \frac{\partial F_x}{\partial y}$.
3. Setting this equal to zero yields the 2D conservative check: $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [conservative-examples, spring-force, uniform-gravity]
- **Source:** lesson notes section "Examples of Conservative Forces"

**Front:** State three primary physical examples of conservative forces commonly encountered in introductory mechanics.

**Hint:** Consider constant gravitational fields, radial laws, and elastic media.

**Solution:**
**Answer:**
1. Uniform gravitational force near the Earth's surface ($\vec{F} = -mg\hat{j}$).
2. Central inverse-square forces (Newtonian gravity and Coulomb electrostatic force).
3. Elastic spring restoring force ($\vec{F} = -kx\hat{i}$).

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-conservative-forces, path-dependence, friction]
- **Source:** lesson notes section "Non-Conservative Forces"

**Front:** What defines a non-conservative force in terms of work and path dependence?

**Hint:** Contrast how work is performed when taking a direct route versus a circuitous route against friction.

**Solution:**
**Answer:**
1. The work done by or against a non-conservative force depends on the specific path followed between endpoints.
2. The net work done in moving around a closed loop is non-zero: $\oint \vec{F} \cdot d\vec{r} \neq 0$.
3. Mechanical energy is typically dissipated into non-mechanical forms like thermal energy.

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [friction, air-resistance, non-conservative-examples]
- **Source:** lesson notes section "Non-Conservative Forces"

**Front:** Why are kinetic friction and viscous air drag classified as non-conservative forces?

**Hint:** Think about velocity dependence and energy dissipation in retarding forces.

**Solution:**
**Answer:**
1. Kinetic friction always opposes instantaneous sliding direction, accumulating work proportional to total path length.
2. Viscous drag depends explicitly on velocity magnitude and direction ($\vec{F} = -b\vec{v}$).
3. Neither force permits a recoverable potential energy function, and both violate closed-loop zero work.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison-table, conservative, non-conservative]
- **Source:** lesson notes section "Comparison: Conservative vs. Non-Conservative Forces"

**Front:** How do conservative and non-conservative forces differ regarding mechanical energy conservation?

**Hint:** Consider whether mechanical energy remains constant or transforms into heat.

**Solution:**
**Answer:**
1. Under conservative forces, mechanical energy ($K + U$) remains strictly conserved and fully recoverable.
2. Under non-conservative forces, mechanical energy is not conserved; work done typically dissipates as thermal energy.
3. Potential energy can be defined only for conservative force fields.

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [path-independence, gravity, asset-reference]
- **Asset:** assets/path-independence-gravity.webp
- **Source:** lesson notes section "Conservative Forces and Path Independence"

**Front:** Referring to the gravitational path-independence diagram (`assets/path-independence-gravity.webp`), what does the equality of work across paths $A$, $B$, and $C$ imply about potential energy?

**Hint:** Link path independence to the definition of a scalar potential energy difference $\Delta U = -W_{1 \to 2}$.

**Solution:**
**Answer:**
1. Path independence guarantees that work depends solely on initial and final heights.
2. This allows a unique scalar potential energy $U(y) = mgy$ to be defined at every point in space.
3. The work done by gravity equals the negative change in potential energy: $W_{1 \to 2} = -(U_2 - U_1)$.

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [closed-loop, conservative-vs-nonconservative, asset-reference]
- **Asset:** assets/conservative-vs-nonconservative.webp
- **Source:** lesson notes section "Non-Conservative Forces"

**Front:** Based on the closed-loop comparison diagram (`assets/conservative-vs-nonconservative.webp`), why is $\oint \vec{F} \cdot d\vec{r} = 0$ for conservative forces but $\oint \vec{F} \cdot d\vec{r} \neq 0$ for friction?

**Hint:** Consider sign reversal on return paths versus continuous opposition by friction.

**Solution:**
**Answer:**
1. For a conservative force, reversing motion reverses the dot product sign perfectly, yielding zero net work around a closed loop.
2. For kinetic friction, the retarding force always opposes motion regardless of direction.
3. Consequently, friction work accumulates negatively in both forward and return legs, making closed-loop work non-zero.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, position-dependence, non-conservative]
- **Source:** lesson notes section "Common Mistakes and JEE Traps"

**Front:** Trap Alert: A force depends only on position coordinates $(x, y)$ and has no explicit time or velocity dependence. Does this guarantee the force is conservative? Explain.

**Hint:** Review Example 2 where $\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$ depended only on position.

**Solution:**
**Answer:**
1. No, depending only on position is necessary but not sufficient.
2. A position-only force can still fail the curl condition $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$.
3. For instance, $\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$ depends only on position yet yields path-dependent work.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, closed-loop, symmetry-trap]
- **Source:** lesson notes section "Common Mistakes and JEE Traps"

**Front:** Trap Alert: You calculate $\oint \vec{F} \cdot d\vec{r} = 0$ around a specific symmetric square loop for a complex force. Does this prove the force is conservative?

**Hint:** Can a non-conservative force yield zero work on a single specialized contour?

**Solution:**
**Answer:**
1. No, calculating zero work around one specific loop does not prove a force is conservative.
2. A non-conservative force can accidentally evaluate to zero work on certain symmetric or closed geometric paths.
3. Conservativity requires $\oint \vec{F} \cdot d\vec{r} = 0$ for *every* arbitrary closed loop, which is why the curl test $\vec{\nabla} \times \vec{F} = \vec{0}$ everywhere is required.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, normal-force, zero-work]
- **Source:** lesson notes section "Common Mistakes and JEE Traps"

**Front:** Trap Alert: The normal force does zero work on a block sliding across a static horizontal table. Does this mean the normal force is a conservative force?

**Hint:** Distinguish between perpendicular displacement ($W = 0$) and true force field conservative properties.

**Solution:**
**Answer:**
1. No, the normal force is not conservative.
2. Zero work occurred because the normal force was perpendicular to the displacement for that specific straight trajectory.
3. In general curved or lifting motion, normal force work is non-zero and path-dependent, and it has no associated potential energy function.

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [worked-example, curl-test, conservative-check]
- **Source:** lesson notes section "Progressive Worked Examples" (Example 1)

**Front:** Show step-by-step whether the 2D force field $\vec{F} = y\hat{i} + x\hat{j}$ is conservative.

**Hint:** Identify $F_x$ and $F_y$, then compute their respective cross partial derivatives.

**Solution:**
**Answer:**
1. Identify components: $F_x = y$ and $F_y = x$.
2. Compute partial derivative of $F_x$ with respect to $y$: $\frac{\partial F_x}{\partial y} = \frac{\partial}{\partial y}(y) = 1$.
3. Compute partial derivative of $F_y$ with respect to $x$: $\frac{\partial F_y}{\partial x} = \frac{\partial}{\partial x}(x) = 1$.
4. Since $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x} = 1$, the curl is zero and the force is conservative.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [worked-example, path-integral, non-conservative]
- **Source:** lesson notes section "Progressive Worked Examples" (Example 2)

**Front:** For $\vec{F} = x^2 y\hat{i} + x y^2\hat{j}$, calculate the work along path $OAC$ from $(0,0)$ to $(\ell, \ell/2)$ via $A(\ell, 0)$.

**Hint:** Integrate $F_x\,dx$ along $OA ($y=0)$ and $F_y\,dy$ along $AC ($x=\ell)$.

**Solution:**
**Answer:**
1. Along segment $OA$ ($y=0$), $dy=0$ and $F_x = 0$, so $W_{OA} = 0$.
2. Along segment $AC$ ($x=\ell$), $dx=0$ and $y$ goes from $0$ to $\ell/2$, giving $W_{AC} = \int_0^{\ell/2} \ell y^2\,dy$.
3. Evaluating the integral: $\ell \left[\frac{y^3}{3}\right]_0^{\ell/2} = \ell \cdot \frac{\ell^3}{24} = \frac{\ell^4}{24}$.
4. Total work $W_{OAC} = 0 + \frac{\ell^4}{24} = \frac{\ell^4}{24}$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [viscous-drag, potential-energy, velocity-dependence]
- **Source:** lesson notes section "Quick Check" (Question 3)

**Front:** Why is it impossible to define a potential energy function for a viscous drag force $\vec{F} = -b\vec{v}$?

**Hint:** Recall the mathematical prerequisite relating conservative forces and position-only dependence.

**Solution:**
**Answer:**
1. Potential energy functions require a conservative force field that depends solely on spatial position.
2. Viscous drag depends explicitly on velocity $\vec{v}$.
3. Because velocity changes along different trajectories and time histories, no single scalar position potential $U(x,y,z)$ can represent $\vec{F} = -b\vec{v}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, curl-test, parameter-solving]
- **Source:** lesson notes section "Quick Formula Summary" and quiz database

**Front:** For what value of constant $\alpha$ is the force field $\vec{F} = (3x^2 + \alpha y)\hat{i} + (4x + 2y)\hat{j}$ conservative?

**Hint:** Apply the 2D curl condition $\frac{\partial F_x}{\partial y} = \frac{\partial F_y}{\partial x}$.

**Solution:**
**Answer:**
1. Identify $F_x = 3x^2 + \alpha y$ and $F_y = 4x + 2y$.
2. Compute $\frac{\partial F_x}{\partial y} = \alpha$.
3. Compute $\frac{\partial F_y}{\partial x} = 4$.
4. Equate them for conservative fields: $\alpha = 4$.
