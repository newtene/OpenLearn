---
deckId: "jee-mathematics-probability-geometrical-probability-deck-01"
lessonId: "jee-mathematics-probability-geometrical-probability"
title: "Geometrical Probability Deck 1"
subject: "Mathematics"
chapter: "Probability"
description: "Core concepts, 1D/2D/3D measure ratios, circular sectors, and broken stick probabilities."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometrical-probability, sample-space, measure-theory]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** What fundamental shift in calculating probability occurs when moving from classical discrete probability to geometrical probability?
**Hint:** Think about countable vs uncountable sample spaces and what mathematical operation replaces counting.
**Solution:**
**Answer:**
1. Classical probability counts discrete, finite outcomes using $P(A) = \frac{n(A)}{n(S)}$.
2. Geometrical probability deals with infinite sample spaces where outcomes correspond to continuous points.
3. Counting is replaced by measuring continuous dimensions (length in 1D, area in 2D, volume in 3D).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [geometrical-probability, 1d-probability, length-ratio]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/concentric-circles.webp
**Front:** State the general formula for one-dimensional geometrical probability when choosing a point uniformly at random on a line segment of total length $L$.
**Hint:** It is the ratio of the favourable measure to the total sample space measure.
**Solution:**
**Answer:**
1. Let the total line segment have length $L$.
2. Let a favourable sub-segment lying entirely within it have length $l$.
3. The probability is given by $P(A) = \frac{\text{favourable length}}{\text{total length}} = \frac{l}{L}$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [geometrical-probability, 1d-probability, boundary-conditions]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** Derive why the probability of selecting a single exact point (zero length) on a line segment of length $L$ is zero.
**Hint:** Substitute $l = 0$ into the 1D geometrical probability formula and evaluate the limit or ratio.
**Solution:**
**Answer:**
1. The 1D geometrical probability formula is $P = \frac{l}{L}$, where $l$ is the length of the favourable sub-segment.
2. A single point has zero length ($l = 0$).
3. Substituting gives $P = \frac{0}{L} = 0$, reflecting that continuous random variables have zero probability for individual exact points.

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [geometrical-probability, 1d-probability, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** A point is chosen uniformly at random on a rope of length $10\text{ m}$. What is the probability that it lies within a central marked section of length $2\text{ m}$?
**Hint:** Use the 1D probability ratio of the marked section length to the total rope length.
**Solution:**
**Answer:**
1. Total sample space length $L = 10\text{ m}$.
2. Favourable length $l = 2\text{ m}$.
3. Probability $P = \frac{l}{L} = \frac{2}{10} = \frac{1}{5}$.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [classical-probability, geometrical-probability, sample-space]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** Compare the sample space cardinality and probability evaluation method between rolling a fair die and choosing a random real number in $[0, 6]$.
**Hint:** One is discrete and countable; the other is continuous and uncountably infinite.
**Solution:**
**Answer:**
1. Die rolling has a finite sample space $S = \{1, 2, 3, 4, 5, 6\}$ evaluated by counting outcomes.
2. Choosing a real number in $[0, 6]$ has an uncountably infinite sample space evaluated by measuring intervals (lengths).
3. Discrete probabilities sum point masses; continuous probabilities integrate probability density or use measure ratios.

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [geometrical-probability, common-mistakes, 1d-probability]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/concentric-circles.webp
**Front:** A student calculates the probability of picking a point in a sub-segment by subtracting the endpoint coordinates rather than taking the absolute length. Why is this a trap when intervals are defined with variables?
**Hint:** Length must always be a non-negative measure regardless of coordinate orientation.
**Solution:**
**Answer:**
1. Length represents a physical measure and must be strictly non-negative ($l \ge 0$).
2. Subtracting coordinates without absolute value ($b - a$ where $a > b$) yields a negative length, breaking probability bounds.
3. Always ensure the favourable measure is computed as $|b - a|$ or upper minus lower bound.

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometrical-probability, 2d-probability, area-ratio]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** What is the defining formula for two-dimensional geometrical probability when selecting a point uniformly at random inside a bounded planar region?
**Hint:** Analogous to length ratios in 1D, but using 2D Lebesgue measure (area).
**Solution:**
**Answer:**
1. Let the total planar region have finite area $A > 0$.
2. Let the favourable subregion have area $a$ where $0 \le a \le A$.
3. The probability is given by $P(A) = \frac{\text{favourable area}}{\text{total area}} = \frac{a}{A}$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometrical-probability, circular-sector, trigonometry]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/equilateral-triangle.webp
**Front:** State the formula for the area of a circular sector of radius $r$ subtending a central angle $\theta$ measured in radians, and explain its role in geometrical probability.
**Hint:** Fraction of the full circle area $2\pi$ radians.
**Solution:**
**Answer:**
1. The area of a circular sector is given by $A_{\text{sector}} = \frac{1}{2} r^2 \theta$ (with $\theta$ in radians).
2. It arises when calculating favourable or excluded regions bounded by circular arcs or corners in 2D problems.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [geometrical-probability, 2d-probability, circle-distance]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/concentric-circles.webp
**Front:** Derive the probability that a random point inside a circle of radius $r$ is closer to the centre than to the circumference.
**Hint:** Set distance $d$ from centre less than the distance $r - d$ to the circumference.
**Solution:**
**Answer:**
1. Distance to centre is $d$; distance to circumference is $r - d$. Condition: $d < r - d \implies 2d < r \implies d < \frac{r}{2}$.
2. Favourable area is a concentric circle of radius $\frac{r}{2}$, so $a = \pi \left(\frac{r}{2}\right)^2 = \frac{\pi r^2}{4}$.
3. Total area is $A = \pi r^2$, giving $P = \frac{\pi r^2 / 4}{\pi r^2} = \frac{1}{4}$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [geometrical-probability, equilateral-triangle, sector-area]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/equilateral-triangle.webp
**Front:** A point is chosen inside an equilateral triangle of side $3$. If the distance from every corner must be greater than $1$, what is the total area of the excluded corner sectors?
**Hint:** Each corner has an interior angle of $60^\circ$ ($\frac{\pi}{3}$ radians) and radius $1$.
**Solution:**
**Answer:**
1. Interior angle of an equilateral triangle is $\frac{\pi}{3}$.
2. Area of one corner sector of radius $1$ is $\frac{1}{2}(1)^2\left(\frac{\pi}{3}\right) = \frac{\pi}{6}$.
3. With 3 identical corners, total excluded area is $3 \times \frac{\pi}{6} = \frac{\pi}{2}$.

## Card 11
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [geometrical-probability, 1d-vs-2d, scaling]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/concentric-circles.webp
**Front:** Compare scaling a 1D linear sub-segment by a factor $k$ versus scaling a 2D circular subregion radius by $k$ inside a fixed sample space. How does the probability scale?
**Hint:** Length scales linearly ($k$), whereas area scales quadratically ($k^2$).
**Solution:**
**Answer:**
1. In 1D, scaling the favourable length by $k$ scales the probability linearly by $k$.
2. In 2D, scaling the radius of a circular subregion by $k$ scales its area (and thus the probability) by $k^2$.
3. Geometrical probability is homogeneous of degree zero in measure scaling, but depends on the dimension's power law when scaling linear dimensions.

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [geometrical-probability, common-mistakes, area-vs-radius]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/concentric-circles.webp
**Front:** Why is it a common JEE trap to compute the probability of a point being within distance $r/2$ of a circle's centre as $\frac{r/2}{r} = \frac{1}{2}$?
**Hint:** Confusing linear radius ratio with quadratic area ratio.
**Solution:**
**Answer:**
1. A point is chosen in a 2D area, not along a 1D radius line.
2. The ratio of radii ($\frac{r/2}{r}$) measures 1D proportion, not 2D area proportion.
3. Correct calculation requires comparing areas: $\frac{\pi(r/2)^2}{\pi r^2} = \frac{1}{4}$.

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometrical-probability, broken-stick, triangular-region]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** Describe how the sample space for breaking a stick of length $l$ into two parts of lengths $x$ and $y$ is represented geometrically in the $xy$-plane.
**Hint:** Constraints $x > 0$, $y > 0$, and $x + y < l$ form a right-angled triangle.
**Solution:**
**Answer:**
1. The lengths $x$ and $y$ must be positive ($x > 0, y > 0$).
2. The third part $z = l - (x + y)$ must also be positive, giving $x + y < l$.
3. In the $xy$-plane, these inequalities bound a right-angled isosceles triangle with vertices $(0,0)$, $(l,0)$, and $(0,l)$, having area $\frac{l^2}{2}$.

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [geometrical-probability, broken-stick, triangle-inequality]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** Set up the three triangle inequalities in terms of $x$ and $y$ when a stick of length $l$ is broken into parts $x$, $y$, and $l - (x + y)$.
**Hint:** Sum of any two parts must exceed the third part.
**Solution:**
**Answer:**
1. $x + y > l - (x + y) \implies 2(x + y) > l \implies x + y > \frac{l}{2}$.
2. $x + [l - (x + y)] > y \implies l > 2y \implies y < \frac{l}{2}$.
3. $y + [l - (x + y)] > x \implies l > 2x \implies x < \frac{l}{2}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [geometrical-probability, broken-stick, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** Calculate the probability that three broken segments of a stick of length $l$ form a triangle by taking the ratio of the favourable area to the sample space area.
**Hint:** Favourable area is $\frac{l^2}{8}$ and sample space area is $\frac{l^2}{2}$.
**Solution:**
**Answer:**
1. Sample space area $A = \frac{1}{2} \cdot l \cdot l = \frac{l^2}{2}$.
2. Favourable region formed by $x < \frac{l}{2}$, $y < \frac{l}{2}$, $x + y > \frac{l}{2}$ is a triangle of base $\frac{l}{2}$ and height $\frac{l}{2}$, with area $a = \frac{1}{2} \left(\frac{l}{2}\right)^2 = \frac{l^2}{8}$.
3. Probability $P = \frac{l^2/8}{l^2/2} = \frac{1}{4}$.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [geometrical-probability, 3d-probability, volume-ratio]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/cube-diagonals.webp
**Front:** State the general formula for three-dimensional geometrical probability when selecting a point uniformly at random inside a solid of total volume $V$.
**Hint:** Analogous to length and area ratios, using 3D Lebesgue measure (volume).
**Solution:**
**Answer:**
1. Let the total 3D solid have finite volume $V > 0$.
2. Let the favourable solid subregion have volume $v$ where $0 \le v \le V$.
3. The probability is given by $P(A) = \frac{\text{favourable volume}}{\text{total volume}} = \frac{v}{V}$.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [geometrical-probability, cube-in-sphere, space-diagonal]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/cube-diagonals.webp
**Front:** What geometric relationship connects the side length $a$ of a cube and the radius $r$ of its circumscribed sphere?
**Hint:** The space diagonal of the cube equals the diameter of the sphere.
**Solution:**
**Answer:**
1. The space diagonal of a cube of side $a$ is $a\sqrt{3}$.
2. When circumscribed by a sphere of radius $r$, the space diagonal equals the sphere's diameter $2r$.
3. Therefore, $a\sqrt{3} = 2r \implies a = \frac{2r}{\sqrt{3}}$.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [geometrical-probability, cube-in-sphere, volume-calculation]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/cube-diagonals.webp
**Front:** Derive the probability that a random point inside a sphere of radius $r$ lies outside a circumscribed cube inscribed within it.
**Hint:** Compute volume of sphere $V = \frac{4}{3}\pi r^3$ and cube $V_{\text{cube}} = \left(\frac{2r}{\sqrt{3}}\right)^3$, then take $\frac{V - V_{\text{cube}}}{V}$.
**Solution:**
**Answer:**
1. Sphere volume $V = \frac{4}{3}\pi r^3$. Cube side $a = \frac{2r}{\sqrt{3}}$, so cube volume is $V_{\text{cube}} = \frac{8r^3}{3\sqrt{3}}$.
2. Favourable volume $v = V - V_{\text{cube}} = \frac{4}{3}\pi r^3 - \frac{8r^3}{3\sqrt{3}}$.
3. Probability $P = \frac{v}{V} = 1 - \frac{8r^3 / (3\sqrt{3})}{(4/3)\pi r^3} = 1 - \frac{2}{\sqrt{3}\pi}$.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [geometrical-probability, common-mistakes, cube-diagonals]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

## **Asset:** assets/cube-diagonals.webp
**Front:** Why is using the face diagonal $a\sqrt{2} = 2r$ instead of the space diagonal $a\sqrt{3} = 2r$ an incorrect approach when finding the volume of a cube inscribed in a sphere?
**Hint:** Face diagonals lie on a single 2D face, whereas the sphere encloses the 3D body vertices.
**Solution:**
**Answer:**
1. A face diagonal only connects opposite corners of a single 2D square face, leaving the 3D corner vertices outside the sphere.
2. All 8 vertices of a circumscribed cube must touch the sphere's inner surface.
3. Only the space diagonal passing through the cube's centre equals the sphere's diameter ($a\sqrt{3} = 2r$).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [geometrical-probability, practice-mcq, assessment]
- **Source:** public/openlearn/content/jee/mathematics/probability/geometrical-probability.md

**Front:** A point is chosen at random inside a circle of radius $5$. What is the probability that its distance from the centre is less than $3$?
**Hint:** Find the ratio of the area of the concentric circle of radius $3$ to the total circle of radius $5$.
**Solution:**
**Answer:**
1. Total area of circle of radius $5$ is $A = \pi(5)^2 = 25\pi$.
2. Favourable area of concentric circle of radius $3$ is $a = \pi(3)^2 = 9\pi$.
3. Probability $P = \frac{9\pi}{25\pi} = \frac{9}{25}$.
