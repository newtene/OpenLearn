---
deckId: "jee-physics-work-power-energy-potential-energy-curves-and-equilibrium-deck-01"
lessonId: "jee-physics-work-power-energy-potential-energy-curves-and-equilibrium"
title: "Potential Energy Curves and Equilibrium Fundamentals"
subject: "Physics"
chapter: "Work Power Energy"
description: "Core concepts of conservative force as the negative slope of potential energy, equilibrium conditions, and stability analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [potential-energy, conservative-forces, mechanics]
- **Source:** lesson-introduction

**Front:**
What is the physical significance of a potential energy curve $U(x)$ in one-dimensional mechanics?

**Hint:**
Think about how height or elevation on a hill correlates with position and how it helps predict motion without solving differential equations directly.

**Solution:**
**Answer:**
1. A potential energy curve $U(x)$ graphs potential energy versus position for a particle under conservative forces.
2. It allows us to determine force direction, equilibrium points, turning points, and allowed regions of motion visually.
3. It simplifies predicting particle dynamics without solving complex equations of motion from scratch.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conservative-force, calculus, force-slope]
- **Source:** conservative-force-and-potential-energy-curves

**Front:**
Write the mathematical relation expressing conservative force $F_x$ in terms of the potential energy function $U(x)$ in one dimension.

**Hint:**
Recall the differential relationship between work done by a conservative force and potential energy change.

**Solution:**
**Answer:**
1. The change in potential energy is related to conservative work by $dU = -F_x \, dx$.
2. Rearranging gives the force equation:
$$F_x = -\frac{dU}{dx}$$
3. Force equals the negative derivative (negative slope) of the potential energy function with respect to position.

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [force-direction, slope, potential-energy]
- **Source:** conservative-force-and-potential-energy-curves

**Front:**
If the potential energy curve $U(x)$ has a negative slope ($\frac{dU}{dx} < 0$) at a given point, what is the sign and direction of the conservative force $F_x$?

**Hint:**
Use the relation $F_x = -\frac{dU}{dx}$ and substitute $\frac{dU}{dx} < 0$.

**Solution:**
**Answer:**
1. Given $\frac{dU}{dx} < 0$, apply $F_x = -\frac{dU}{dx}$.
2. A negative multiplied by a negative yields a positive force: $F_x > 0$.
3. The conservative force acts in the positive $x$-direction, pushing the particle toward lower potential energy.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium, net-force, stability]
- **Source:** equilibrium-condition-and-classification

**Front:**
What is the fundamental condition for a particle to be in mechanical equilibrium under a conservative force?

**Hint:**
Consider Newton's first law or the net force acting on a particle at rest or moving with constant velocity.

**Solution:**
**Answer:**
1. A particle is in mechanical equilibrium when the net force acting on it is zero ($F_{\text{net}} = 0$).
2. Since $F = -\frac{dU}{dx}$, this requires the slope of the potential energy curve to vanish:
$$\frac{dU}{dx} = 0$$
3. Equilibrium occurs at local minima, local maxima, or flat constant regions of $U(x)$.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [stable-equilibrium, potential-well, restoring-force]
- **Source:** stable-equilibrium

**Front:**
What characterizes stable equilibrium in terms of potential energy $U(x)$ and the particle's behavior when slightly displaced?

**Hint:**
Think of a marble at the bottom of a smooth bowl.

**Solution:**
**Answer:**
1. Stable equilibrium occurs at a local minimum of $U(x)$ ($U = U_{\min}$), where $\frac{dU}{dx} = 0$ and $\frac{d^2U}{dx^2} > 0$.
2. A small displacement generates a restoring force directed back toward the equilibrium position.
3. The particle oscillates about the stable equilibrium point if disturbed.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [unstable-equilibrium, potential-maximum, force]
- **Source:** unstable-equilibrium

**Front:**
How does unstable equilibrium differ from stable equilibrium on a potential energy curve $U(x)$?

**Hint:**
Consider a ball balanced perfectly on top of a round dome.

**Solution:**
**Answer:**
1. Unstable equilibrium occurs at a local maximum of $U(x)$ ($U = U_{\max}$), where $\frac{dU}{dx} = 0$ and $\frac{d^2U}{dx^2} < 0$.
2. When slightly displaced, the force pushes the particle further away from equilibrium rather than restoring it.
3. The particle accelerates away from the equilibrium position.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [neutral-equilibrium, constant-potential, force]
- **Source:** neutral-equilibrium

**Front:**
Define neutral equilibrium and state its conditions regarding the potential energy function $U(x)$ and its derivatives.

**Hint:**
Think of a sphere resting on a flat, horizontal tabletop.

**Solution:**
**Answer:**
1. Neutral equilibrium occurs when a particle displaced slightly from equilibrium experiences zero force and stays at its new position.
2. It requires $U(x)$ to be constant over a region.
3. Mathematically:
$$\frac{dU}{dx} = 0, \quad \frac{d^2U}{dx^2} = 0, \quad \frac{dF}{dx} = 0$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [second-derivative, curvature, stability-test]
- **Source:** stable-equilibrium

**Front:**
Express the second derivative test for stable equilibrium in terms of curvature $\frac{d^2U}{dx^2}$ and force slope $\frac{dF}{dx}$.

**Hint:**
Relate $\frac{d^2U}{dx^2}$ to $F = -\frac{dU}{dx}$ and examine the sign required for a restoring force gradient.

**Solution:**
**Answer:**
1. Since $F = -\frac{dU}{dx}$, differentiating with respect to $x$ gives $\frac{dF}{dx} = -\frac{d^2U}{dx^2}$.
2. For stable equilibrium (potential minimum), curvature must be positive:
$$\frac{d^2U}{dx^2} > 0$$
3. Equivalently, the force gradient must be negative: $\frac{dF}{dx} < 0$.

---

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [equilibrium-types, mechanical-analogy, potential-wells]
- **Source:** types-of-equilibrium
- **Asset:** assets/types-of-equilibrium.webp

**Front:**
Using the mechanical analogy shown in the diagram, explain how the shape of the surface determines stable versus unstable equilibrium.

**Hint:**
Examine the shape of valleys versus peaks in `assets/types-of-equilibrium.webp`.

**Solution:**
**Answer:**
1. In a valley (stable equilibrium), gravity pulls a displaced ball back to the lowest point.
2. On a peak (unstable equilibrium), gravity pulls a displaced ball downward away from the apex.
3. On a flat surface (neutral equilibrium), the ball remains at rest wherever placed.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [polynomial-equilibrium, second-derivative-test, calculus]
- **Source:** worked-example-1

**Front:**
For a particle with potential energy $U(x) = \frac{x^3}{3} - \frac{5x^2}{2} + 6x + 8$, derive its equilibrium positions and identify their stability.

**Hint:**
Find $\frac{dU}{dx}$, set it to zero to get $x$ roots, then evaluate $\frac{d^2U}{dx^2}$ at each root.

**Solution:**
**Answer:**
1. First derivative: $\frac{dU}{dx} = x^2 - 5x + 6 = 0 \implies (x-2)(x-3) = 0$, so $x = 2, 3$.
2. Second derivative: $\frac{d^2U}{dx^2} = 2x - 5$.
3. At $x = 2$: $\frac{d^2U}{dx^2} = 2(2)-5 = -1 < 0$ (unstable equilibrium).
4. At $x = 3$: $\frac{d^2U}{dx^2} = 2(3)-5 = +1 > 0$ (stable equilibrium).

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, minus-sign, force-slope]
- **Source:** common-mistakes-and-jee-traps

**Front:**
Explain the common beginner mistake regarding the sign in $F_x = -\frac{dU}{dx}$ when analyzing potential energy curves.

**Hint:**
What does a positive slope of $U(x)$ imply about the force direction?

**Solution:**
**Answer:**
1. Beginners often forget the negative sign, incorrectly assuming a positive slope ($\frac{dU}{dx} > 0$) means a positive force pushing right.
2. Because $F_x = -\frac{dU}{dx}$, a positive slope yields a negative force ($F_x < 0$).
3. The force always pushes toward decreasing $U$, opposing uphill directions.

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [curvature-test, force-gradient, trap]
- **Source:** common-mistakes-and-jee-traps

**Front:**
Why is it incorrect to state that $\frac{dF}{dx} > 0$ corresponds to stable equilibrium? Clarify using $\frac{d^2U}{dx^2}$.

**Hint:**
Remember the minus sign connecting force and potential energy derivative: $F = -\frac{dU}{dx}$.

**Solution:**
**Answer:**
1. Force gradient is $\frac{dF}{dx} = -\frac{d^2U}{dx^2}$.
2. Stable equilibrium requires a potential minimum ($\frac{d^2U}{dx^2} > 0$).
3. Therefore, stable equilibrium requires a *negative* force gradient ($\frac{dF}{dx} < 0$), not positive. Positive $\frac{dF}{dx}$ indicates unstable equilibrium.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [graphical-analysis, kinetic-energy, energy-conservation]
- **Source:** worked-example-2

**Front:**
A particle moves in a conservative field with total mechanical energy $E$. Where on the potential energy curve $U(x)$ is its kinetic energy maximum?

**Hint:**
Use conservation of mechanical energy: $E = U(x) + \text{KE}(x)$.

**Solution:**
**Answer:**
1. Total mechanical energy is constant: $\text{KE}(x) = E - U(x)$.
2. To maximize $\text{KE}(x)$, the potential energy $U(x)$ must be at its minimum ($U_{\min}$).
3. Thus, maximum kinetic energy occurs at the bottom of the potential well (stable equilibrium position).

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [turning-points, total-energy, potential-energy]
- **Source:** potential-energy-and-mechanical-energy-conservation

**Front:**
What condition defines the **turning points** of motion for a particle moving in a conservative potential $U(x)$ with total mechanical energy $E$?

**Hint:**
At a turning point, the particle momentarily comes to rest before reversing direction.

**Solution:**
**Answer:**
1. At a turning point, the particle's velocity and kinetic energy are zero ($\text{KE} = 0$).
2. By energy conservation ($E = U + \text{KE}$), the potential energy equals total mechanical energy:
$$U(x) = E$$
3. The particle cannot enter regions where $U(x) > E$ because kinetic energy cannot be negative.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [force-curve, potential-curve, zero-crossing]
- **Source:** comparative-ur-and-fr-graphs

**Front:**
How do the turning points and equilibrium points on a $U(r)$ curve correspond to features on the companion force $F(r)$ curve?

**Hint:**
Relate $F(r) = -\frac{dU}{dr}$ to the intercepts and slopes of $F(r)$.

**Solution:**
**Answer:**
1. Equilibrium points ($\frac{dU}{dr} = 0$) correspond to where the force curve crosses the axis ($F(r) = 0$).
2. Stable equilibrium ($U$ minimum) corresponds to $F = 0$ with a negative slope ($\frac{dF}{dr} < 0$).
3. Unstable equilibrium ($U$ maximum) corresponds to $F = 0$ with a positive slope ($\frac{dF}{dr} > 0$).

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [lennard-jones, interatomic-force, equilibrium-separation]
- **Source:** worked-example-3

**Front:**
Derive the expression for the interatomic force $F(r)$ from the 12-6 Lennard-Jones potential $U(r) = U_0 \left[\left(\frac{a}{r}\right)^{12} - \left(\frac{a}{r}\right)^6\right]$.

**Hint:**
Differentiate $U(r)$ with respect to $r$ using power rule and apply $F(r) = -\frac{dU}{dr}$.

**Solution:**
**Answer:**
1. Write $U(r) = U_0(a^{12}r^{-12} - a^6r^{-6})$.
2. Differentiate: $\frac{dU}{dr} = U_0(-12a^{12}r^{-13} + 6a^6r^{-7})$.
3. Apply $F = -\frac{dU}{dr}$:
$$F(r) = \frac{6U_0}{a} \left[2\left(\frac{a}{r}\right)^{13} - \left(\frac{a}{r}\right)^7\right]$$

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [lennard-jones, equilibrium-distance, molecular-physics]
- **Source:** worked-example-3

**Front:**
Using the Lennard-Jones force expression, find the equilibrium interatomic separation $r_0$ for a diatomic molecule.

**Hint:**
Set the force $F(r_0) = 0$ and solve for $r_0$.

**Solution:**
**Answer:**
1. Set $F(r_0) = 0$: $\frac{6U_0}{a} \left[2\left(\frac{a}{r_0}\right)^{13} - \left(\frac{a}{r_0}\right)^7\right] = 0$.
2. Simplify by factoring: $2\left(\frac{a}{r_0}\right)^6 = 1 \implies \left(\frac{r_0}{a}\right)^6 = 2$.
3. Taking the sixth root gives the equilibrium separation:
$$r_0 = 2^{1/6}a$$

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [potential-reference, equilibrium-zero, trap]
- **Source:** common-mistakes-and-jee-traps

**Front:**
Why is it a mistake to search for equilibrium positions by setting the potential energy $U(x) = 0$?

**Hint:**
Does potential energy have an absolute zero level?

**Solution:**
**Answer:**
1. Potential energy is defined relative to an arbitrary reference point where $U = 0$.
2. Adding a constant to $U(x)$ shifts the entire curve vertically without altering forces or equilibrium positions.
3. Equilibrium depends exclusively on where the *slope* $\frac{dU}{dx} = 0$, not where the value of $U(x)$ is zero.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [oscillations, small-displacement, effective-spring-constant]
- **Source:** stable-equilibrium

**Front:**
When a particle of mass $m$ is displaced slightly by $x$ from a stable equilibrium point $x_0$, what effective spring constant $k_{\text{eff}}$ governs its small oscillations?

**Hint:**
Expand $U(x)$ in a Taylor series about $x_0$ keeping terms up to second order.

**Solution:**
**Answer:**
1. Near a stable minimum $x_0$, $U(x) \approx U(x_0) + \frac{1}{2}\left.\frac{d^2U}{dx^2}\right|_{x_0}(x - x_0)^2$.
2. The restoring force is $F \approx -\left.\frac{d^2U}{dx^2}\right|_{x_0}(x - x_0)$, which mirrors Hooke's law $F = -k_{\text{eff}}x$.
3. The effective spring constant is $k_{\text{eff}} = \left.\frac{d^2U}{dx^2}\right|_{x_0}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz, potential-energy, stability-analysis]
- **Source:** quick-check-and-quiz

**Front:**
A particle moves along the $x$-axis with potential energy $U(x) = 2x^3 - 9x^2 + 12x$. Determine the number of equilibrium points and classify each as stable or unstable.

**Hint:**
Compute $\frac{dU}{dx}$, find its roots, and test each root with $\frac{d^2U}{dx^2}$.

**Solution:**
**Answer:**
1. Differentiate: $\frac{dU}{dx} = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x-1)(x-2) = 0$.
2. Equilibrium points are at $x = 1$ and $x = 2$.
3. Second derivative: $\frac{d^2U}{dx^2} = 12x - 18$.
4. At $x = 1$: $\frac{d^2U}{dx^2} = 12(1)-18 = -6 < 0$ (unstable). At $x = 2$: $\frac{d^2U}{dx^2} = 12(2)-18 = +6 > 0$ (stable). There are 2 equilibrium points: $x=1$ (unstable) and $x=2$ (stable).
