---
deckId: "jee-physics-mechanical-properties-of-fluids-viscosity-stokes-law-and-poiseuille-flow-deck-01"
lessonId: "jee-physics-mechanical-properties-of-fluids-viscosity-stokes-law-and-poiseuille-flow"
title: "Viscosity Stokes Law and Poiseuille Flow Deck 1"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Covers fluid viscosity, Newton's law of viscosity, velocity gradients, units, dimensional analysis, laminar vs non-Newtonian flow, and introductory worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** viscosity, fluid-friction, internal-friction
- **Source:** lesson-intro

**Front:** What physical property of fluids is defined as internal fluid friction that opposes the relative motion between adjacent fluid layers?

**Hint:** Think of stirring honey versus stirring water.

**Solution:**
**Answer:** Viscosity is the property of a fluid by virtue of which it opposes the relative motion between its adjacent layers, acting as internal fluid friction.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** newtons-law-of-viscosity, shear-stress, velocity-gradient
- **Source:** newtons-law-of-viscosity

**Front:** State the mathematical formula for Newton's law of viscosity relating the tangential viscous force $F_{\text{vis}}$ to contact area $A$ and velocity gradient $\frac{du}{dy}$.

**Hint:** The force is proportional to area and spatial velocity derivative.

**Solution:**
**Answer:** The viscous force is given by $F_{\text{vis}} = \eta A \frac{du}{dy}$, where $\eta$ is the coefficient of viscosity.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** velocity-gradient, shear-rate, laminar-flow
- **Source:** newtons-law-of-viscosity

**Front:** What is the physical meaning and SI unit of the velocity gradient term $\frac{du}{dy}$ in fluid dynamics?

**Hint:** It represents the rate of change of fluid velocity perpendicular to flow.

**Solution:**
**Answer:** The velocity gradient $\frac{du}{dy}$ represents the rate of change of fluid velocity with respect to perpendicular distance; its SI unit is $\text{s}^{-1}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** dimensions, viscosity, units
- **Source:** units-and-dimensions-of-viscosity

**Front:** What is the dimensional formula of the coefficient of viscosity $\eta$ derived from Newton's law of viscosity?

**Hint:** Use $\eta = \frac{F / A}{du / dy}$ and substitute dimensions of force, area, and velocity gradient.

**Solution:**
**Answer:**
1. Substitute dimensions: $[F] = [M L T^{-2}]$, $[A] = [L^2]$, $[du/dy] = [T^{-1}]$.
2. Compute: $\eta = \frac{[M L T^{-2}]/[L^2]}{[T^{-1}]} = [M^1 L^{-1} T^{-1}]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** unit-conversion, poise, decapoise
- **Source:** units-and-dimensions-of-viscosity

**Front:** What is the numerical conversion relationship between the CGS unit of viscosity (poise) and the SI unit (decapoise or $\text{N}\cdot\text{s}/\text{m}^2$)?

**Hint:** Recall powers of $10$ when converting grams to kilograms and centimeters to meters.

**Solution:**
**Answer:**
1. $1\text{ poise} = 1\text{ dyne}\cdot\text{s}/\text{cm}^2 = 10^{-1}\text{ N}\cdot\text{s}/\text{m}^2$.
2. Therefore, $1\text{ decapoise} = 10\text{ poise}$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** newtonian-fluids, non-newtonian-fluids, velocity-profile
- **Source:** newtonian-vs-non-newtonian-fluids

**Front:** How do the velocity profile and velocity gradient $\frac{du}{dy}$ differ between Newtonian and non-Newtonian fluids in parallel plate flow?

**Hint:** One has a constant gradient and linear profile; the other does not.

**Solution:**
**Answer:**
1. Newtonian fluids maintain a constant velocity gradient $\frac{du}{dy}$ across depth, resulting in a linear velocity profile.
2. Non-Newtonian fluids have variable velocity gradients, yielding a curved (non-linear) velocity profile.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** plate-motion, viscous-force, constant-velocity
- **Source:** example-1

**Front:** A plate of area $A$ moves at constant speed $v$ over a liquid layer of thickness $l$ and viscosity $\eta$. Derive the expression for the required horizontal force $F$ assuming a stationary bottom layer.

**Hint:** Equate external applied force to the internal viscous drag at constant velocity ($a = 0$).

**Solution:**
**Answer:**
1. Since the plate moves at constant velocity ($a = 0$), applied force $F = F_{\text{vis}}$.
2. The linear velocity gradient is $\frac{\Delta v}{\Delta y} = \frac{v - 0}{l - 0} = \frac{v}{l}$.
3. Substituting into Newton's law yields $F = \eta A \frac{v}{l}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** boat-rowing, fluid-drag, constant-velocity
- **Source:** example-2

**Front:** A boat with contact area $A$ is rowed at constant velocity $v_0$ in a river of depth $D$ and viscosity $\eta$. Express the required rowing force.

**Hint:** The velocity profile extends from $0$ at the riverbed to $v_0$ at the surface.

**Solution:**
**Answer:**
1. Velocity gradient across depth $D$ is $\frac{dv}{dz} = \frac{v_0}{D}$.
2. The backward viscous drag equals the rowing force $F$ at constant speed.
3. Therefore, $F = \eta A \frac{v_0}{D}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** inclined-plane, cubical-block, lubrication
- **Source:** example-3

**Front:** A cubical block of mass $m$ and side length $a$ slides down a $\theta$-inclined plane on an oil film of thickness $h$ at constant velocity $v$. Write the equation to solve for thickness $h$.

**Hint:** Balance the component of gravity down the incline with the viscous drag up the incline.

**Solution:**
**Answer:**
1. Driving force down incline: $mg \sin\theta$.
2. Viscous drag force opposing motion: $\eta a^2 \frac{v}{h}$ (using contact area $A = a^2$).
3. Equating them gives $mg \sin\theta = \eta a^2 \frac{v}{h} \implies h = \frac{\eta a^2 v}{mg \sin\theta}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** rotational-viscosity, coaxial-cylinders, torque
- **Source:** example-4

**Front:** An inner solid cylinder of radius $R_1$ rotates inside a fixed hollow cylinder of radius $R_2$ with annular gap liquid viscosity $\eta$. Write the expression for the retarding viscous torque $\tau$ per unit length acting on the inner cylinder at angular velocity $\omega$.

**Hint:** Tangential speed at radius $R_1$ is $\omega R_1$, velocity gradient across gap $R_2 - R_1$ is uniform.

**Solution:**
**Answer:**
1. Velocity gradient in annular gap: $\frac{dv}{dz} = \frac{\omega R_1}{R_2 - R_1}$.
2. Viscous force per unit length: $F = \eta (2\pi R_1) \frac{\omega R_1}{R_2 - R_1}$.
3. Viscous torque per unit length: $\tau = F R_1 = \frac{2\pi \eta R_1^3 \omega}{R_2 - R_1}$.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** unit-trap, poise, decapoise, common-mistakes
- **Source:** common-mistakes

**Front:** Why does plugging $\eta = 0.01\text{ poise}$ directly into SI formula calculations yield an incorrect force?

**Hint:** Poise is a CGS unit, whereas force and area are usually in SI units.

**Solution:**
**Answer:**
1. Poise is a CGS unit of viscosity, whereas SI requires $\text{N}\cdot\text{s}/\text{m}^2$ (decapoise).
2. $1\text{ poise} = 0.1\text{ N}\cdot\text{s}/\text{m}^2$; failure to convert introduces a factor of $10$ error.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** laminar-flow, boundary-conditions, no-slip
- **Source:** what-is-viscosity

**Front:** What is the **no-slip condition** assumed at solid-fluid boundaries in laminar flow?

**Hint:** What is the relative velocity between the fluid touching a stationary wall and the wall itself?

**Solution:**
**Answer:** The no-slip condition states that fluid in direct contact with a solid surface has the exact same velocity as that surface (zero relative velocity at the boundary).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** shear-stress, viscosity, velocity-gradient
- **Source:** newtons-law-of-viscosity

**Front:** Express shear stress $\tau_{\text{shear}}$ in terms of the coefficient of viscosity $\eta$ and velocity gradient $\frac{du}{dy}$.

**Hint:** Shear stress is tangential viscous force per unit area ($\frac{F_{\text{vis}}}{A}$).

**Solution:**
**Answer:**
1. By definition, shear stress is $\tau_{\text{shear}} = \frac{F_{\text{vis}}}{A}$.
2. From Newton's law of viscosity, $\frac{F_{\text{vis}}}{A} = \eta \frac{du}{dy}$.
3. Thus, $\tau_{\text{shear}} = \eta \frac{du}{dy}$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** laminar-flow, velocity-gradient, shear-deformation
- **Source:** newtons-law-of-viscosity

**Front:** Describe how a rectangular vertical fluid element deforms under laminar shear flow between parallel plates.

**Hint:** The top plate moves faster than the bottom plate.

**Solution:**
**Answer:**
1. The bottom fluid layer remains stationary while upper layers travel faster.
2. A vertical fluid element shears into a tilted shape as the top shifts forward relative to the bottom over time $\Delta t$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** lubrication, machinery, friction-reduction
- **Source:** introduction

**Front:** What is the primary engineering purpose of introducing a lubricating oil film between moving metal machine parts?

**Hint:** Solid-on-solid friction causes wear and heat; fluid lubrication replaces solid friction with fluid shear.

**Solution:**
**Answer:** Lubricating oil separates sliding metal surfaces with a fluid film, replacing high solid-solid friction with much lower fluid viscous drag, thereby reducing wear and heat generation.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** solid-friction, fluid-viscosity, comparison
- **Source:** introduction

**Front:** How does fluid viscosity differ fundamentally from dry solid-on-solid friction regarding dependence on contact area and relative sliding velocity?

**Hint:** Solid friction is independent of area and velocity; does viscosity depend on them?

**Solution:**
**Answer:**
1. Solid friction is independent of contact area and sliding speed.
2. Fluid viscous force depends directly on contact area ($A$) and velocity gradient ($\frac{du}{dy}$).

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** temperature-dependence, liquids, gases, viscosity
- **Source:** introduction

**Front:** How does temperature affect the coefficient of viscosity $\eta$ differently for liquids versus gases?

**Hint:** In liquids, intermolecular bonds weaken with heat; in gases, molecular thermal agitation increases momentum transfer.

**Solution:**
**Answer:**
1. For liquids, viscosity decreases with increasing temperature due to weakened cohesive intermolecular forces.
2. For gases, viscosity increases with temperature due to enhanced molecular thermal collision rate and momentum exchange.

---

## Card 18
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** shear-strain, velocity-gradient, rate-of-change
- **Source:** newtons-law-of-viscosity

**Front:** Show how the rate of change of shear strain $\frac{d}{dt}\left(\frac{\Delta x}{l}\right)$ equals the velocity gradient $\frac{v}{l}$ for fluid between plates separated by distance $l$.

**Hint:** Displacement $\Delta x = v \Delta t$.

**Solution:**
**Answer:**
1. Shear strain is $\gamma = \frac{\Delta x}{l}$.
2. Since displacement per time interval is $\Delta x = v \Delta t$, strain is $\frac{v \Delta t}{l}$.
3. Differentiating with respect to time gives $\frac{d\gamma}{dt} = \frac{v}{l} = \frac{du}{dy}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** tangential-force, viscous-drag, shear
- **Source:** what-is-viscosity

**Front:** What direction does the viscous force act on a fluid layer relative to the motion of the faster adjacent layer above it?

**Hint:** Friction always opposes relative motion.

**Solution:**
**Answer:** The viscous force on a fluid layer acts in the direction opposite to the motion of the faster adjacent layer above it (retarding its relative speed).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** mcq-practice, viscosity-units, dimensions
- **Source:** units-and-dimensions-of-viscosity

**Front:** [Quiz Question Anchor] A liquid layer has viscosity $0.05\text{ decapoise}$. In CGS units (poise), what is its numerical value, and what are its dimensions?

**Hint:** Recall that $1\text{ decapoise} = 10\text{ poise}$.

**Solution:**
**Answer:**
1. Convert to poise: $0.05\text{ decapoise} \times 10 = 0.5\text{ poise}$.
2. Dimensions of viscosity are $[M^1 L^{-1} T^{-1}]$.
3. Correct option corresponds to $0.5\text{ poise}$ and $[M^1 L^{-1} T^{-1}]$.

---
