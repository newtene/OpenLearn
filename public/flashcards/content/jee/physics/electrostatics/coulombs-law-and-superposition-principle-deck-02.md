---
deckId: "jee-physics-electrostatics-coulombs-law-and-superposition-principle-deck-02"
lessonId: "jee-physics-electrostatics-coulombs-law-and-superposition-principle"
title: "Coulomb's Law and Superposition Principle - Deck 2"
subject: "Physics"
chapter: "Electrostatics"
description: "Superposition principle, vector addition of forces, equilibrium of charges, geometric configurations, and optimization problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** superposition-principle, multi-charge, vectors
- **Source:** lesson notes (Principle of Superposition)

**Front:** State the principle of superposition for the electrostatic force acting on a point charge in a system of multiple charges.

**Hint:** Think about how individual pairwise forces combine.

**Solution:**
**Answer:**
1. The principle of superposition states that the net electrostatic force on any given point charge due to a system of surrounding point charges is the vector sum of all individual forces exerted on it by each charge acting independently.
2. Mathematically, \(\vec{F}_{\text{net}} = \vec{F}_1 + \vec{F}_2 + \vec{F}_3 + \dots\).

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** superposition, two-forces, angle
- **Source:** lesson notes (Worked Example 4 / Triangle Geometry)

**Front:** If two electrostatic forces \(\vec{F}_1\) and \(\vec{F}_2\) act on a charge at an angle \(\theta\) to each other, write the formula for the magnitude of their resultant force.

**Hint:** Use the parallelogram law of vector addition.

**Solution:**
**Answer:**
1. The magnitude of the resultant force is given by \(F_{\text{net}} = \sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \cos\theta}\).
2. If the two forces are perpendicular (\(\theta = 90^\circ\)), this simplifies to \(F_{\text{net}} = \sqrt{F_1^2 + F_2^2}\).

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** optimization, max-force, calculus
- **Source:** lesson notes (Worked Example 2 / Perpendicular Bisector)

**Front:** In the problem of two equal charges \(Q\) separated by \(d\), what is the condition for finding the distance \(x\) on the perpendicular bisector where the force on test charge \(q\) is maximum?

**Hint:** Set the derivative of \(F_{\text{net}}(x)\) with respect to \(x\) equal to zero.

**Solution:**
**Answer:**
1. The net force along the axis is \(F_{\text{net}} = \frac{2 Q q x}{4\pi\varepsilon_0 (x^2 + d^2/4)^{3/2}}\).
2. To find the maximum, differentiate with respect to \(x\) and set \(\frac{dF_{\text{net}}}{dx} = 0\).
3. This yields \((x^2 + \frac{d^2}{4}) - 3x^2 = 0\), leading to \(x = \pm \frac{d}{2\sqrt{2}}\).

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** geometry, right-triangle, forces
- **Source:** lesson notes (Worked Example on Right Triangle ABC)

**Front:** Three charges are placed at vertices of a right-angled triangle \(ABC\) (\(\angle B = 90^\circ\)). How do you determine the net force on the charge at vertex \(B\)?

**Hint:** Calculate forces due to \(A\) and \(C\) separately and find their vector sum.

**Solution:**
**Answer:**
1. Calculate the magnitude of force from charge at \(A\) on \(B\) along side \(AB\), and from charge at \(C\) on \(B\) along side \(CB\).
2. Since \(\angle B = 90^\circ\), these two forces are perpendicular to each other.
3. Compute the resultant magnitude as the square root of the sum of their squared magnitudes.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** two-body-interaction, independence, superposition
- **Source:** lesson notes (Principle of Superposition)

**Front:** Why does the presence of a third charge \(q_3\) not alter the electrostatic force exerted between charges \(q_1\) and \(q_2\)?

**Hint:** Recall that electrostatic force is a two-body interaction.

**Solution:**
**Answer:**
1. The electrostatic force between any two point charges depends solely on those two charges and their relative separation.
2. It is independent of the presence or absence of any other charges in the vicinity, which allows the superposition principle to work cleanly via vector addition.

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** equilibrium, stable-unstable, charges
- **Source:** lesson notes (Equilibrium of Charges)

**Front:** If a third charge is placed midway between two equal positive charges, is its equilibrium stable or unstable along the line joining the charges?

**Hint:** Displace the test charge slightly toward one of the fixed charges and examine the net restoring force.

**Solution:**
**Answer:**
1. The equilibrium is **stable** for transverse displacements (perpendicular to the line joining the charges) but **unstable** for longitudinal displacements (along the line joining the charges).
2. If displaced closer to one charge, the repulsive force from that closer charge increases drastically, pushing it further away from the midpoint.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** equilibrium, net-force, zero-force
- **Source:** lesson notes (Neutral Point / Equilibrium)

**Front:** What condition must be satisfied for a point charge placed between two like charges to be in net mechanical equilibrium?

**Hint:** The forces from the two surrounding charges must balance each other out.

**Solution:**
**Answer:**
1. The net electrostatic force on the charge must be zero (\(\vec{F}_{\text{net}} = \vec{0}\)).
2. This requires the magnitudes of the opposing forces to be equal and their directions to be exactly opposite.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** equilibrium-position, like-charges, ratio
- **Source:** lesson notes (Equilibrium Position Derivation)

**Front:** Two point charges \(q_1\) and \(q_2\) are separated by distance \(r\). At what distance \(x\) from \(q_1\) should a third charge \(q_3\) be placed so it experiences zero net force?

**Hint:** Equate the magnitude of force from \(q_1\) to the magnitude of force from \(q_2\).

**Solution:**
**Answer:**
1. Equate forces: \(\frac{k q_1 q_3}{x^2} = \frac{k q_2 q_3}{(r - x)^2}\).
2. Taking square roots (for like charges): \(\frac{\sqrt{q_1}}{x} = \frac{\sqrt{q_2}}{r - x}\).
3. Solving for \(x\) gives \(x = \frac{r}{1 + \sqrt{q_2 / q_1}}\).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** square-symmetry, net-force, corners
- **Source:** lesson notes (Worked Example 6 / Square Symmetry)

**Front:** Four equal charges \(Q\) are placed at the four corners of a square of side \(a\). What is the geometric direction of the net force on any one corner charge due to the other three?

**Hint:** Use symmetry along the diagonal passing through that corner.

**Solution:**
**Answer:**
1. By symmetry, the resultant force on a corner charge lies entirely along the diagonal pointing outward from the center of the square.
2. The forces from the two adjacent adjacent side-corners combine symmetrically at \(45^\circ\) to the sides, while the opposite diagonal corner exerts a force directly along the diagonal.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** square-symmetry, force-magnitude, superposition
- **Source:** lesson notes (Worked Example 6 Solution)

**Front:** Derive the magnitude of the net electrostatic force on a corner charge \(Q\) in a square of side \(a\) with charges \(Q\) at all four corners.

**Hint:** Combine perpendicular adjacent forces and add the diagonal force vector.

**Solution:**
**Answer:**
1. Adjacent charges at distance \(a\) exert forces of magnitude \(F = \frac{Q^2}{4\pi\varepsilon_0 a^2}\) at \(90^\circ\), giving resultant diagonal component \(\sqrt{2}F\).
2. The opposite charge at distance \(a\sqrt{2}\) exerts force \(F' = \frac{Q^2}{4\pi\varepsilon_0 (2a^2)} = \frac{F}{2}\) along the same diagonal.
3. Total net force: \(F_{\text{net}} = \left(\sqrt{2} + \frac{1}{2}\right) F = \left(\frac{1 + 2\sqrt{2}}{2}\right) \frac{Q^2}{4\pi\varepsilon_0 a^2}\).

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** visual, three-charges, superposition-diagram
- **Source:** lesson notes (Figure: Three-Charge Superposition)

**Front:** In a three-charge system diagram showing superposition on a target charge, how do you visually construct the resultant force vector?

**Hint:** Use the parallelogram or polygon law of vector addition on the individual pairwise force arrows.

**Solution:**
**Answer:**
1. Draw individual force arrows originating from the target charge, pointing away for repulsion and toward for attraction.
2. Complete the parallelogram using any two force vectors to find their intermediate resultant.
3. Add any remaining force vectors sequentially to obtain the final net force vector \(\vec{F}_{\text{net}}\).

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, vector-addition, scalars
- **Source:** lesson notes (Superposition Common Mistakes)

**Front:** A student calculates the net force of three charges by simply adding their scalar magnitudes (\(F_{\text{net}} = F_1 + F_2 + F_3\)). Under what condition is this student's method correct?

**Hint:** When are vectors collinear and pointing in the exact same direction?

**Solution:**
**Answer:**
1. Scalar addition is only valid if all the individual force vectors act along the exact same straight line in the exact same direction (\(\theta = 0^\circ\)).
2. In general 2D or 3D arrangements, forces have different directions, so vector (component-wise) addition must be used.

---

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-derived, right-triangle, forces
- **Source:** quiz question clb-4

**Front:** [Quiz Check] Three charges \(+15\text{ esu}\), \(+12\text{ esu}\), and \(-20\text{ esu}\) are placed at vertices \(A\), \(B\), and \(C\) of a right triangle (\(AB=3\text{ cm}\), \(BC=4\text{ cm}\)). What is the net force on \(B\)?

**Hint:** Compute \(F_A = \frac{15 \times 12}{3^2}\) and \(F_C = \frac{12 \times 20}{4^2}\), then combine orthogonally.

**Solution:**
**Answer:**
1. \(F_A = \frac{180}{9} = 20\text{ dyne}\) and \(F_C = \frac{240}{16} = 15\text{ dyne}\).
2. Since \(\angle B = 90^\circ\), \(F_{\text{net}} = \sqrt{20^2 + 15^2} = \sqrt{625} = 25\text{ dyne}\).

---

## Card 14
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-derived, optimization, bisector
- **Source:** quiz question clb-5

**Front:** [Quiz Check] For two equal charges \(Q\) separated by \(d\), at what distance \(x\) on the perpendicular bisector is the force on test charge \(q\) maximum?

**Hint:** Recall the result from calculus differentiation: \(x = \pm \frac{d}{k}\) where \(k = 2\sqrt{2}\).

**Solution:**
**Answer:**
1. Differentiating the net force expression and setting \(\frac{dF}{dx} = 0\) yields \(2x^2 = \frac{d^2}{4}\).
2. Solving gives \(x = \pm \frac{d}{2\sqrt{2}}\).

---

## Card 15
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-derived, square, net-force
- **Source:** quiz question clb-6

**Front:** [Quiz Check] What is the magnitude of the net electrostatic force on a corner charge \(Q\) in a square of side \(a\) with equal charges \(Q\) at all four corners?

**Hint:** Sum the contributions from the two adjacent side corners and the opposite diagonal corner.

**Solution:**
**Answer:**
1. Adjacent corners give \(\sqrt{2}\frac{Q^2}{4\pi\varepsilon_0 a^2}\); opposite diagonal corner gives \(\frac{1}{2}\frac{Q^2}{4\pi\varepsilon_0 a^2}\).
2. Total sum: \(F_{\text{net}} = \left(\frac{1 + 2\sqrt{2}}{2}\right)\frac{Q^2}{4\pi\varepsilon_0 a^2}\).

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** equilibrium, free-charges, nature
- **Source:** lesson notes (System Equilibrium)

**Front:** If three free point charges are placed along a line and the entire system is in mechanical equilibrium, what must be the sign of the middle charge relative to the two outer charges?

**Hint:** Consider how the outer charges push or pull on the central charge.

**Solution:**
**Answer:**
1. The middle charge must have the **opposite sign** to the two outer charges.
2. If all three had the same sign, repulsive forces from both sides would prevent any of them from being in net force equilibrium.

---

## Card 17
- **Type:** formula
- **Difficulty:** hard
- **Tags:** equilibrium, magnitude, outer-charges
- **Source:** lesson notes (System Equilibrium Magnitudes)

**Front:** For three charges in a line (\(q_1\) at origin, \(q_3\) at \(x\), \(q_2\) at \(r\)) to be in complete equilibrium, what must be the ratio of the magnitude of \(q_3\) to \(q_1\)?

**Hint:** Set net force on both \(q_3\) and one of the outer charges to zero.

**Solution:**
**Answer:**
1. Balancing forces on \(q_3\) at distance \(x = r/2\) (for symmetric outer charges of equal magnitude \(Q\)):
2. The outer charges must be of equal magnitude and opposite sign to the middle charge, with magnitude related by \(q_3 = \frac{Q}{4}\).

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** symmetry, equilateral-triangle, center-charge
- **Source:** lesson notes (Equilateral Triangle System)

**Front:** Three equal charges \(Q\) are placed at the vertices of an equilateral triangle of side \(a\). What charge \(q\) placed at the centroid will make the entire 4-charge system experience zero net force?

**Hint:** Calculate the net repulsive force on one vertex charge due to the other two vertices and equate it to the attractive force from the centroid charge \(q\).

**Solution:**
**Answer:**
1. Resultant repulsive force on one vertex from the other two vertices is \(\sqrt{3} \frac{Q^2}{4\pi\varepsilon_0 a^2}\).
2. Distance from vertex to centroid is \(\frac{a}{\sqrt{3}}\). Equating forces gives \(q = -\frac{Q}{\sqrt{3}}\).

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** Earnshaws-theorem, electrostatic-equilibrium, stability
- **Source:** lesson notes (Earnshaw's Theorem)

**Front:** Can a collection of stationary point charges achieve stable equilibrium under pure electrostatic forces alone? Explain briefly.

**Hint:** Think about electric field divergence and stable potential energy minima in free space.

**Solution:**
**Answer:**
1. According to **Earnshaw's Theorem**, a charge cannot be held in stable static equilibrium in free space by electrostatic forces alone.
2. Any electrostatic potential in charge-free space has no local minima (by Laplace's equation \(\nabla^2 V = 0\)), so any test charge displaced slightly will experience a restoring force in some directions but a destabilizing force in others.

---

## Card 20
- **Type:** definition
- **Difficulty:** medium
- **Tags:** component-resolution, 2d-vectors, steps
- **Source:** lesson notes (Superposition Problem-Solving Strategy)

**Front:** What are the systematic steps to solve a 2D electrostatic superposition problem involving multiple point charges?

**Hint:** Think coordinate axes, individual forces, components, and vector addition.

**Solution:**
**Answer:**
1. Set up a coordinate system (\(xy\)-plane) centered on the target test charge.
2. Draw individual force vectors and find their magnitudes using Coulomb's law and angles using geometry.
3. Resolve each force vector into its \(x\) and \(y\) components (\(F_{ix} = F_i \cos\theta_i\), \(F_{iy} = F_i \sin\theta_i\)).
4. Sum components (\(F_{\text{net},x} = \sum F_{ix}\), \(F_{\text{net},y} = \sum F_{iy}\)) and compute magnitude \(F_{\text{net}} = \sqrt{F_{\text{net},x}^2 + F_{\text{net},y}^2}\).
