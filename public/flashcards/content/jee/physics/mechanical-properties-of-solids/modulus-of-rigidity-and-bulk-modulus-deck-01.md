---
deckId: "jee-physics-mechanical-properties-of-solids-modulus-of-rigidity-and-bulk-modulus-deck-01"
lessonId: "jee-physics-mechanical-properties-of-solids-modulus-of-rigidity-and-bulk-modulus"
title: "Modulus of Rigidity and Bulk Modulus"
subject: "Physics"
chapter: "Mechanical Properties of Solids"
description: "Shear modulus, bulk modulus, compressibility, and isothermal and adiabatic bulk moduli of gases with JEE-style traps and worked examples."
cardCount: 20
---

# Modulus of Rigidity and Bulk Modulus

Shear modulus, bulk modulus, compressibility, and isothermal and adiabatic bulk moduli of gases with JEE-style traps and worked examples.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** modulus-of-rigidity, shear-modulus, elasticity
- **Source:** Shearing Stress, Shearing Strain, and Modulus of Rigidity

**Front:**
What is the modulus of rigidity (shear modulus) of a solid, and what type of deformation does it measure?

**Hint:**
Think about the elastic constant that resists a change of shape rather than a change of volume.

**Solution:**
**Answer:** The modulus of rigidity $\eta$ is the ratio of shearing stress to shearing strain within the elastic limit; it measures a solid's resistance to a change of shape (shear deformation) at constant volume.

- When a tangential force acts on a surface while the opposite face is fixed, the body changes shape without changing volume.
- By Hooke's law for shear: $\eta = \dfrac{\text{Shearing stress}}{\text{Shearing strain}} = \dfrac{F_{\text{tangential}}}{A\phi}$.
- It depends only on the nature of the material, not on the body's dimensions; SI unit is $\text{N m}^{-2}$ or $\text{Pa}$.
- Trap: Shear changes shape, not volume; volume change is governed by bulk modulus, and fluids possess no modulus of rigidity.

## Card 2

- **Type:** formula
- **Difficulty:** easy
- **Tags:** shearing-stress, stress-formula, units
- **Source:** Shearing Stress, Shearing Strain, and Modulus of Rigidity

**Front:**
Write the expression for shearing stress on a solid block, state its SI unit, and identify how the force acts relative to the surface.

**Hint:**
Focus on the force component running parallel to the face of area $A$.

**Solution:**
**Answer:** $\text{Shearing stress} = \dfrac{F_{\text{tangential}}}{A}$, with SI unit $\text{N m}^{-2}$ or $\text{Pa}$; the force acts tangentially (parallel) to the surface.

- $F_{\text{tangential}}$ is the tangential restoring force acting along the face.
- $A$ is the area of the face on which this tangential force acts; for a rectangular top face of sides $b$ and $c$, $A = bc$.
- Trap: Normal force per unit area is pressure (volume stress), not shearing stress; using the side-face area instead of the face parallel to the force also gives the wrong result.

## Card 3

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** shearing-strain, small-angle-approximation, geometry
- **Source:** Shearing Stress, Shearing Strain, and Modulus of Rigidity

**Front:**
Starting from the geometry of a sheared block (top face shifted laterally by $x$ over height $\ell$), show that the shearing strain is $\phi \approx x/\ell$ for small deformations.

**Hint:**
Sketch the tilted vertical edge of the block and use the small-angle approximation for the tangent.

**Solution:**
**Answer:** $\tan\phi = x/\ell$, and for small elastic deformations $\tan\phi \approx \phi$ (in radians), so shearing strain $= \phi \approx x/\ell$.

- The bottom face is fixed and the top face slides laterally by $x$ relative to it over height $\ell$.
- A vertical edge originally perpendicular to the fixed face tilts through angle $\phi$, forming a right triangle with opposite side $x$ and adjacent side $\ell$: $\tan\phi = x/\ell$.
- For small $\phi$ measured in radians, $\tan\phi \approx \phi$, giving the dimensionless shearing strain $\phi \approx x/\ell$.
- Trap: $\phi$ must be in radians for $\tan\phi \approx \phi$; degrees cannot be substituted directly.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** modulus-of-rigidity, shear-modulus, formula
- **Source:** Shearing Stress, Shearing Strain, and Modulus of Rigidity

**Front:**
Write the modulus of rigidity $\eta$ in terms of the tangential force $F$, the sheared face area $A$, and the angle of shear $\phi$. Also give its form for a rectangular top face of dimensions $b$ and $c$.

**Hint:**
Start from the ratio defining the modulus and express the shearing strain as the small tilt angle.

**Solution:**
**Answer:** $\eta = \dfrac{F_{\text{tangential}}}{A\phi} = \dfrac{F}{bc\phi}$, with $\phi$ in radians; SI unit $\text{N m}^{-2}$ or $\text{Pa}$.

- $\eta = \dfrac{\text{Shearing stress}}{\text{Shearing strain}} = \dfrac{F_{\text{tangential}}/A}{\phi} = \dfrac{F_{\text{tangential}}}{A\phi}$.
- For a rectangular top face of sides $b$ and $c$, $A = bc$, so $\eta = \dfrac{F}{bc\phi}$.
- Valid within the elastic limit; $\phi$ is dimensionless in radians, so $\eta$ is independent of the body's dimensions.
- Trap: Using $\phi$ in degrees makes the result off by a factor of $\pi/180$; always convert to radians first.

## Card 5

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** pure-shear, shear-strain, diagram
- **Source:** Shearing Stress, Shearing Strain, and Modulus of Rigidity
- **Asset:** assets/shear-strain-unit-cell-svg.webp

**Front:**
In the pure-shear diagram, the bottom face is fixed and the top face is displaced laterally by $x$ over a height $\ell$, tilting the vertical edge through angle $\phi$. What deformation is shown, and what does $\phi$ represent?

**Hint:**
Examine the geometry of the tilted vertical edge in the figure and relate it to the definitions of shear strain.

**Solution:**
**Answer:** The figure shows pure shear—a change of shape (the block tilts into a parallelogram) with no volume change—and $\phi$ is the angle of shear, equal to the shearing strain ($\tan\phi = x/\ell$).

- The fixed bottom face and laterally shifted top face represent deformation under a tangential force.
- For small elastic tilts, $\tan\phi \approx \phi$ in radians, so shearing strain $= \phi \approx x/\ell$.
- The corresponding shearing stress is $F_{\text{tangential}}/A$, related to $\phi$ by $\eta = F/(A\phi)$.
- Trap: $\phi$ is a dimensionless angle in radians, not a length, and shear does not change volume.

## Card 6

- **Type:** application
- **Difficulty:** medium
- **Tags:** shear-modulus, worked-example, numerical
- **Source:** Example 1: Shearing a Rubber Cube

**Front:**
A rubber cube of side $5\text{ cm}$ has one face fixed and a tangential force of $1800\text{ N}$ applied to the opposite face. If $\eta = 2.4 \times 10^6\text{ N/m}^2$, find (a) the shearing strain and (b) the lateral displacement of the strained face.

**Hint:**
Convert the side to metres to find the face area, then relate stress, strain, and modulus of rigidity before converting strain to displacement.

**Solution:**
**Answer:** Shearing strain $= 0.3\text{ rad}$; lateral displacement $= 1.5\text{ cm}$.

- $L = 5\text{ cm} = 5 \times 10^{-2}\text{ m}$, so $A = L^2 = 25 \times 10^{-4}\text{ m}^2$.
- $\phi = \dfrac{F}{A\eta} = \dfrac{1800}{(25 \times 10^{-4})(2.4 \times 10^6)} = \dfrac{1800}{6000} = 0.3\text{ rad}$.
- $x = L\phi = (5 \times 10^{-2}\text{ m})(0.3) = 1.5 \times 10^{-2}\text{ m} = 1.5\text{ cm}$.
- Trap: Convert lengths to metres before substitution and keep $\phi$ in radians; mixing cm and m or using degrees gives wrong values.

## Card 7

- **Type:** trap
- **Difficulty:** easy
- **Tags:** radians, degrees, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student plugs a shear angle measured in degrees directly into $\eta = \frac{F}{A\phi}$. Why is the result wrong, and by what factor is it off from the correct value?

**Hint:**
Compare how the same angle is expressed numerically in degrees versus radians.

**Solution:**
**Answer:** $\phi$ must always be in radians; using degrees makes the computed $\eta$ too small by a factor of $\pi/180$.

- Shearing strain $\phi \approx x/\ell$ is a dimensionless ratio whose natural unit is the radian.
- One degree equals $\pi/180\text{ rad}$, so a degree value is $180/\pi$ times larger numerically than the radian value.
- Since $\eta = F/(A\phi)$, a larger numerical denominator makes $\eta$ smaller by the factor $\pi/180$.
- Trap: Multiply a degree-based result by $180/\pi$ to recover the correct $\eta$; better, convert the angle to radians first.

## Card 8

- **Type:** definition
- **Difficulty:** easy
- **Tags:** fluids, shear-modulus, classification
- **Source:** Modulus of Rigidity (Shear Modulus)

**Front:**
Why do liquids and gases possess no modulus of rigidity?

**Hint:**
Think about whether a fluid can maintain a definite shape or sustain a restoring force parallel to its surface.

**Solution:**
**Answer:** Fluids have no definite shape of their own and cannot sustain a tangential restoring force, so they possess no modulus of rigidity.

- A modulus of rigidity requires resistance to a tangential (shear) deformation, which only solids provide.
- Fluid particles rearrange freely, so liquids and gases cannot sustain a tangential restoring force.
- Trap: "No modulus of rigidity" does not mean "no elasticity"—fluids still possess volume elasticity described by bulk modulus.

## Card 9

- **Type:** definition
- **Difficulty:** easy
- **Tags:** volume-elasticity, states-of-matter, bulk-modulus
- **Source:** Bulk Modulus and Compressibility

**Front:**
Which states of matter possess volume elasticity, and why?

**Hint:**
Consider whether uniform pressure applied from all sides can change the volume of each state.

**Solution:**
**Answer:** All states of matter—solids, liquids, and gases—possess volume elasticity, because uniform inward pressure from all sides can change the volume of any substance.

- Volume stress is the uniform normal pressure $p = F/A$; volumetric strain is the fractional change $\Delta V/V$.
- Bulk modulus $B = -pV/\Delta V$ measures resistance to volume change within the elastic limit.
- Trap: Liquids and gases lack shape (shear) elasticity, not volume elasticity; all three states can be compressed to some degree.

## Card 10

- **Type:** formula
- **Difficulty:** medium
- **Tags:** bulk-modulus, volumetric-strain, negative-sign
- **Source:** Volume Stress, Volumetric Strain, and Bulk Modulus

**Front:**
Write the bulk modulus $B$ in terms of pressure $p$ and volume $V$, both in ratio form and differential form, and explain the negative sign.

**Hint:**
Divide volume stress by volumetric strain while accounting for the direction of volume change under increased pressure.

**Solution:**
**Answer:** $B = -\dfrac{pV}{\Delta V} = -V\dfrac{dP}{dV}$, with SI unit $\text{N m}^{-2}$ or $\text{Pa}$; the negative sign keeps $B$ positive because increased pressure decreases volume ($\Delta V < 0$).

- Volume stress $= \dfrac{F}{A} = p$; volumetric strain $= \dfrac{\Delta V}{V}$.
- $B = \dfrac{\text{Volume stress}}{\text{Volumetric strain}} = \dfrac{p}{-\Delta V/V} = -\dfrac{pV}{\Delta V} = -V\dfrac{dP}{dV}$.
- Since $\Delta P > 0$ produces $\Delta V < 0$, the minus sign ensures $B > 0$.
- Trap: Omitting the minus sign when $\Delta V$ is negative falsely yields a negative bulk modulus.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** bulk-modulus, piston, worked-example
- **Source:** Example 2: Compressing a Fluid with a Piston

**Front:**
A fluid of volume $V$ and bulk modulus $B$ is enclosed in a cylinder fitted with a frictionless piston of cross-sectional area $A$ and mass $M$. Find the fractional decrease in volume $\frac{\Delta V}{V}$ caused by the weight of the piston.

**Hint:**
First find the excess pressure the piston's weight imposes on the fluid, then connect it to the bulk modulus definition.

**Solution:**
**Answer:** $\dfrac{\Delta V}{V} = \dfrac{Mg}{AB}$, where $\Delta V$ here is the magnitude of the volume decrease.

- The piston's weight $Mg$ acts over area $A$, giving excess pressure $\Delta P = \dfrac{Mg}{A}$.
- Using the magnitude of the bulk modulus relation $B = \dfrac{\Delta P}{\Delta V/V}$.
- $\dfrac{\Delta V}{V} = \dfrac{\Delta P}{B} = \dfrac{Mg}{AB}$; the initial volume $V$ cancels out.
- Trap: Do not use the weight $Mg$ directly as a pressure—it must be divided by $A$; the answer is dimensionless.

## Card 12

- **Type:** formula
- **Difficulty:** easy
- **Tags:** isothermal, bulk-modulus, ideal-gas
- **Source:** Isothermal Bulk Modulus

**Front:**
For an ideal gas at pressure $P$ compressed isothermally, what is its isothermal bulk modulus? State the gas relation that defines the process and the SI unit.

**Hint:**
Temperature is constant in an isothermal process—start from the ideal-gas relation between $P$ and $V$ for that condition.

**Solution:**
**Answer:** $B_{\text{isothermal}} = P$ (in $\text{Pa}$), because in an isothermal process $PV = \text{constant}$.

- Isothermal process: temperature stays constant, so $PV = \text{constant}$.
- Differentiating: $P\,dV + V\,dP = 0 \implies -V\dfrac{dP}{dV} = P$.
- By definition $B = -V\dfrac{dP}{dV}$, so $B_{\text{isothermal}} = P$; SI unit is $\text{Pa}$ (same as pressure).
- Trap: This equals $P$ only for an isothermal process; an adiabatic process gives $\gamma P$.

## Card 13

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** adiabatic, bulk-modulus, gamma, derivation
- **Source:** Adiabatic Bulk Modulus

**Front:**
Derive the adiabatic bulk modulus of a gas, starting from $PV^{\gamma} = \text{constant}$.

**Hint:**
Differentiate the adiabatic relation with respect to volume and rearrange to match the differential definition of bulk modulus.

**Solution:**
**Answer:** $B_{\text{adiabatic}} = \gamma P$, where $\gamma = \dfrac{C_p}{C_v}$.

- Adiabatic process: no heat enters or leaves the gas, so $PV^{\gamma} = \text{constant}$.
- Differentiate: $\gamma P V^{\gamma - 1}\,dV + V^{\gamma}\,dP = 0$.
- Rearranging: $-V\dfrac{dP}{dV} = \gamma P$. By definition $B = -V\dfrac{dP}{dV}$, hence $B_{\text{adiabatic}} = \gamma P$.
- Trap: Using $PV = \text{constant}$ (exponent 1) gives the isothermal result $P$ instead of $\gamma P$.

## Card 14

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** isothermal, adiabatic, comparison
- **Source:** Thermodynamic Bulk Moduli of Gases

**Front:**
At the same pressure $P$, how do a gas's isothermal and adiabatic bulk moduli compare, and why?

**Hint:**
Compare the two gas laws: one uses exponent $1$, the other uses $\gamma = C_p/C_v$.

**Solution:**
**Answer:** $B_{\text{adiabatic}} = \gamma P > B_{\text{isothermal}} = P$ because $\gamma > 1$ for gases; the gas is stiffer when compressed rapidly without heat loss.

- Isothermal bulk modulus: $B_{\text{isothermal}} = P$.
- Adiabatic bulk modulus: $B_{\text{adiabatic}} = \gamma P$, with $\gamma = \dfrac{C_p}{C_v} > 1$.
- Hence $B_{\text{adiabatic}} > B_{\text{isothermal}}$: preventing heat flow during compression makes the gas resist volume change more strongly.
- Trap: They would be equal only if $\gamma = 1$, which does not hold for real gases.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** bulk-modulus, states-of-matter, compressibility
- **Source:** Comparing Solids, Liquids, and Gases

**Front:**
Rank the bulk moduli of solids, liquids, and gases, and state the approximate order-of-magnitude ratios given in the lesson. What does this imply for compressibility?

**Hint:**
Recall which state is hardest to squeeze and the order-of-magnitude factors given in the lesson.

**Solution:**
**Answer:** $B_{\text{solids}} > B_{\text{liquids}} > B_{\text{gases}}$, with $B_{\text{solids}} \approx 50\,B_{\text{liquids}}$ and $B_{\text{gases}} \approx 10^{-8}\,B_{\text{solids}}$; compressibility $= 1/B$ follows the reverse order (gases highest, solids lowest).

- Solids are tightly packed and resist volume change most strongly; gases are easiest to compress.
- Since compressibility $= 1/B$, ranking bulk moduli in descending order ranks compressibility in ascending order.
- Trap: A larger bulk modulus means lower compressibility, not higher.

## Card 16

- **Type:** formula
- **Difficulty:** easy
- **Tags:** compressibility, units, inverse-relation
- **Source:** Compressibility

**Front:**
Write the formula for compressibility and give its SI unit. How does it relate to the bulk modulus?

**Hint:**
It measures how easily a substance can be squeezed, in terms of $B$.

**Solution:**
**Answer:** $\text{Compressibility} = \dfrac{1}{B}$; its SI unit is $\text{N}^{-1}\text{ m}^2$ or $\text{Pa}^{-1}$; large $B$ means low compressibility.

- Compressibility is defined as the reciprocal of bulk modulus $B$.
- SI unit: $\text{N}^{-1}\text{ m}^2$ or $\text{Pa}^{-1}$.
- Large bulk modulus → low compressibility (hard to squeeze); small bulk modulus → high compressibility (easy to squeeze).
- Trap: Compressibility is not volumetric strain $\Delta V/V$; it is $1/B$.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** shear-stress, area, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
A tangential force acts on the top face of a block of dimensions $b \times c \times \ell$. A student uses a side-face area $c\ell$ instead of the top-face area $bc$ in $\eta = \frac{F}{A\phi}$. What is the mistake, and what should $A$ be?

**Hint:**
Look at which surface the tangential force directly acts over.

**Solution:**
**Answer:** $A$ must be the area of the face over which the tangential force acts—the top face, $bc$—not a side face $c\ell$; using the side face gives the wrong shearing stress and modulus of rigidity.

- Shearing stress $= F_{\text{tangential}}/A$, where $A$ is the area of the surface parallel to and acted on by the tangential force.
- For a rectangular top face of sides $b$ and $c$, $A = bc$, giving $\eta = \dfrac{F}{bc\phi}$.
- The side face belongs to the perpendicular direction of the block and is not the face being sheared.
- Trap: In $\eta = F/(A\phi)$, always identify the face area that carries the tangential force before substituting.

## Card 18

- **Type:** application
- **Difficulty:** medium
- **Tags:** shear-modulus, quick-check, numerical
- **Source:** Quick Check (Try It Yourself)

**Front:**
A solid block of height $10\text{ cm}$ and top face area $0.02\text{ m}^2$ has its bottom fixed. A tangential force of $400\text{ N}$ shifts the top face laterally by $0.2\text{ cm}$. Find the shearing strain and the modulus of rigidity of the block.

**Hint:**
Form the strain from the lateral shift-to-height ratio, then divide the stress by that strain.

**Solution:**
**Answer:** Shearing strain $= 0.02\text{ rad}$; modulus of rigidity $= 1.0 \times 10^6\text{ N/m}^2$.

- $\phi = \dfrac{x}{L} = \dfrac{0.2\text{ cm}}{10\text{ cm}} = 0.02\text{ rad}$.
- Shearing stress $= \dfrac{F}{A} = \dfrac{400\text{ N}}{0.02\text{ m}^2} = 2.0 \times 10^4\text{ N/m}^2$.
- $\eta = \dfrac{\text{Shearing stress}}{\phi} = \dfrac{2.0 \times 10^4}{0.02} = 1.0 \times 10^6\text{ N/m}^2$.
- Trap: Use the same length unit for $x$ and $L$ in the strain ratio; the area $A$ is already in $\text{m}^2$.

## Card 19

- **Type:** application
- **Difficulty:** medium
- **Tags:** bulk-modulus, compressibility, quick-check
- **Source:** Quick Check (Try It Yourself)

**Front:**
A liquid has bulk modulus $B = 2.0 \times 10^9\text{ Pa}$. Find its compressibility and the fractional decrease in volume when the pressure is increased by $4.0 \times 10^6\text{ Pa}$.

**Hint:**
Use the reciprocal relationship between compressibility and bulk modulus, then apply the bulk modulus definition for the volume change.

**Solution:**
**Answer:** Compressibility $= 5.0 \times 10^{-10}\text{ Pa}^{-1}$; fractional decrease $-\Delta V/V = 2.0 \times 10^{-3}$.

- Compressibility $= \dfrac{1}{B} = \dfrac{1}{2.0 \times 10^9\text{ Pa}} = 5.0 \times 10^{-10}\text{ Pa}^{-1}$.
- From $B = \dfrac{\Delta P}{-\Delta V/V}$: $-\dfrac{\Delta V}{V} = \dfrac{\Delta P}{B} = \dfrac{4.0 \times 10^6\text{ Pa}}{2.0 \times 10^9\text{ Pa}} = 2.0 \times 10^{-3}$.
- The fractional decrease is dimensionless, equivalent to $0.2\%$.
- Trap: Compressibility is $1/B$, while the volumetric strain is $\Delta P/B$; do not interchange the two.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** adiabatic, isothermal, gamma, quick-check
- **Source:** Thermodynamic Bulk Moduli of Gases

**Front:**
A gas at pressure $P = 2.0 \times 10^5\text{ Pa}$ has an adiabatic bulk modulus of $2.8 \times 10^5\text{ Pa}$. Find its isothermal bulk modulus and the ratio of specific heats $\gamma = C_p/C_v$.

**Hint:**
One of the two gas bulk moduli depends only on pressure; use the other relation to extract $\gamma$.

**Solution:**
**Answer:** $B_{\text{isothermal}} = 2.0 \times 10^5\text{ Pa}$ and $\gamma = 1.4$.

- For an isothermal process, the bulk modulus of a gas equals its pressure: $B_{\text{isothermal}} = P = 2.0 \times 10^5\text{ Pa}$.
- For an adiabatic process, $B_{\text{adiabatic}} = \gamma P$.
- $\gamma = \dfrac{B_{\text{adiabatic}}}{P} = \dfrac{2.8 \times 10^5\text{ Pa}}{2.0 \times 10^5\text{ Pa}} = 1.4$.
- Trap: Do not set the adiabatic bulk modulus equal to $P$; that relation belongs only to the isothermal case.
