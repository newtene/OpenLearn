---
deckId: "jee-mathematics-hyperbola-auxiliary-circle-and-parametric-chords-deck-01"
lessonId: "jee-mathematics-hyperbola-auxiliary-circle-and-parametric-chords"
title: "Auxiliary Circle, Parametric Coordinates, and Chords - Deck 1"
subject: "Mathematics"
chapter: "Hyperbola"
description: "Core flashcards covering auxiliary circle definitions, parametric coordinates, branch mapping, chord equations, and focal chord relations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, auxiliary-circle, geometry]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md
- **Asset:** assets/hyperbola-asymptotes.webp

**Front:** What is the auxiliary circle of the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, and what is its equation and radius?

**Hint:** Think about which axis of the hyperbola is taken as the diameter of this companion circle centered at the origin.

**Solution:**
**Answer:** 
1. The auxiliary circle is the circle described on the transverse axis of the hyperbola as its diameter.
2. Its centre is $(0, 0)$ and its radius is $a$ (since vertices are $(\pm a, 0)$).
3. The equation of the auxiliary circle is $x^2 + y^2 = a^2$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [hyperbola, parametric-coordinates, eccentric-angle]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** How is the eccentric angle $\theta$ defined geometrically for a point $P$ on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$?

**Hint:** Consider dropping a perpendicular from $P$ to the transverse axis, then drawing a tangent from that foot to the auxiliary circle.

**Solution:**
**Answer:** 
1. Drop a perpendicular from $P$ to the transverse axis ($x$-axis) meeting it at $N$.
2. Draw a tangent from $N$ to the auxiliary circle $x^2 + y^2 = a^2$, touching the circle at $Q$.
3. The eccentric angle $\theta$ is $\angle QON$, where $O$ is the origin. ($\theta$ is the angle to the auxiliary circle point $Q$, not to $P$).

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, parametric-coordinates]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** State the parametric coordinates of any point $P$ on the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ in terms of its eccentric angle $\theta$.

**Hint:** Use the radius $ON = a\sec\theta$ from the auxiliary circle tangent construction and substitute into the hyperbola equation.

**Solution:**
**Answer:** 
1. $x = a\sec\theta$
2. $y = b\tan\theta$
3. Valid for $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [hyperbola, shifted-hyperbola, parametric-coordinates]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** What are the parametric coordinates of a shifted hyperbola given by $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$?

**Hint:** Translate the standard parametric formulas by the centre coordinates $(\alpha, \beta)$.

**Solution:**
**Answer:** 
1. Centre is $(\alpha, \beta)$.
2. $x = \alpha + a\sec\theta$
3. $y = \beta + b\tan\theta$ where $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [hyperbola, parametric-coordinates, derivation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** Outline the derivation showing why $x = a\sec\theta$ for a point $P$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ using the auxiliary circle.

**Hint:** Look at right-angled triangle $OQN$ where $OQ = a$, $NQ$ is tangent, and $ON$ is the projection on the $x$-axis.

**Solution:**
**Answer:** 
1. Point $Q(a\cos\theta, a\sin\theta)$ lies on auxiliary circle $x^2 + y^2 = a^2$, so $OQ = a$ and $\angle QON = \theta$.
2. In right-angled triangle $OQN$ (right-angled at $Q$), $\frac{ON}{OQ} = \sec\theta$.
3. Thus $ON = OQ \sec\theta = a\sec\theta$, and since $PN \perp x\text{-axis}$, the $x$-coordinate of $P$ is $x = ON = a\sec\theta$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, auxiliary-circle, comparison]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** How do the parametric coordinates of an ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($x = a\cos\theta, y = b\sin\theta$) differ fundamentally from those of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ ($x = a\sec\theta, y = b\tan\theta$)?

**Hint:** Consider the domain of trigonometric functions and whether the curve is bounded or unbounded.

**Solution:**
**Answer:** 
1. Ellipse is bounded ($|x| \le a, |y| \le b$), using trigonometric functions $\cos\theta$ and $\sin\theta$ whose ranges are $[-1, 1]$.
2. Hyperbola is unbounded ($|x| \ge a$), using secant and tangent functions ($\sec\theta$, $\tan\theta$) whose ranges cover $(-\infty, -a] \cup [a, \infty)$ and $(-\infty, \infty)$ respectively.
3. Eccentric angle $\theta$ for an ellipse is the angle of the radius vector to the auxiliary circle itself, whereas for a hyperbola it comes from the tangent from the foot of the ordinate to the auxiliary circle.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, branch-mapping, eccentric-angle]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** If the eccentric angle $\theta$ of a point $P$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ lies in the interval $\left(\pi, \frac{3\pi}{2}\right)$, which branch and Cartesian quadrant does $P$ lie on?

**Hint:** Check the signs of $x = a\sec\theta$ and $y = b\tan\theta$ when $\theta \in \left(\pi, \frac{3\pi}{2}\right)$.

**Solution:**
**Answer:** 
1. For $\theta \in \left(\pi, \frac{3\pi}{2}\right)$, $\sec\theta < 0$ and $\tan\theta > 0$.
2. Therefore $x = a\sec\theta < 0$ (left branch) and $y = b\tan\theta > 0$ (upper half).
3. $P$ lies on the **left upper branch** (which is in the second Cartesian quadrant).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, distance, parametric-coordinates]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** Set up the equation to find the eccentric angles of points on $\frac{x^2}{16} - \frac{y^2}{25} = 1$ whose distance from the centre $(0, 0)$ is $\sqrt{139}$.

**Hint:** Write down the parametric point $P(4\sec\theta, 5\tan\theta)$ and use the distance formula squared equal to $139$.

**Solution:**
**Answer:** 
1. Parameterize $P(4\sec\theta, 5\tan\theta)$.
2. Distance squared from $(0,0)$ is $(4\sec\theta)^2 + (5\tan\theta)^2 = 139$.
3. Equation: $16\sec^2\theta + 25\tan^2\theta = 139$ (which simplifies using $\sec^2\theta = 1 + \tan^2\theta$ to $41\tan^2\theta = 123 \implies \tan^2\theta = 3$).

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hyperbola, chords, parametric-form]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** State the equation of the chord joining two parametric points $P(\alpha) \equiv (a\sec\alpha, b\tan\alpha)$ and $Q(\beta) \equiv (a\sec\beta, b\tan\beta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Hint:** Notice the half-angle combinations $\frac{\alpha - \beta}{2}$ and $\frac{\alpha + \beta}{2}$, and watch out for the sign of the $y$-term.

**Solution:**
**Answer:** 
$$\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hyperbola, chords, derivation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** What key trigonometric identity transformation is used to eliminate $\beta$ from the denominator factor $\cos\beta - \cos\alpha$ when deriving the hyperbola chord equation?

**Hint:** Use the difference-to-product formula for cosine: $\cos\beta - \cos\alpha = 2\sin\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\alpha - \beta}{2}\right)$.

**Solution:**
**Answer:** 
1. Start with slope of chord: $m = \frac{b(\tan\alpha - \tan\beta)}{a(\sec\alpha - \sec\beta)} = \frac{b}{a}\frac{\sin(\alpha-\beta)}{\cos\beta - \cos\alpha}$.
2. Apply sum/difference formulas: $\sin(\alpha-\beta) = 2\sin\left(\frac{\alpha-\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right)$ and $\cos\beta - \cos\alpha = 2\sin\left(\frac{\alpha+\beta}{2}\right)\sin\left(\frac{\alpha-\beta}{2}\right)$.
3. Cancel $\sin\left(\frac{\alpha-\beta}{2}\right)$ to get slope $\frac{b}{a}\frac{\cos\left(\frac{\alpha-\beta}{2}\right)}{\sin\left(\frac{\alpha+\beta}{2}\right)}$.

---

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [hyperbola, chords, transverse-axis-intercept]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** If the chord joining $P(\alpha)$ and $Q(\beta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ passes through the point $(d, 0)$ on the transverse axis, what is the product $\tan\frac{\alpha}{2}\tan\frac{\beta}{2}$?

**Hint:** Substitute $(d, 0)$ into the chord equation and use half-angle tangent expansions for $\cos\left(\frac{\alpha \pm \beta}{2}\right)$.

**Solution:**
**Answer:** 
$$\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{a - d}{a + d}$$

---

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [hyperbola, focal-chord, eccentric-angle]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** State the value of $\tan\frac{\theta}{2}\tan\frac{\phi}{2}$ when the chord joining $P(\theta)$ and $Q(\phi)$ is a focal chord passing through the right focus $S(ae, 0)$ of the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Hint:** Substitute $d = ae$ into the transverse axis intercept chord relation $\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{a - d}{a + d}$.

**Solution:**
**Answer:** 
$$\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 - e}{1 + e}$$
(Where $e = \sqrt{1 + \frac{b^2}{a^2}}$ is the eccentricity.)

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, chords, calculation]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** Find the equation of the chord of $\frac{x^2}{36} - \frac{y^2}{25} = 1$ joining the points where $\alpha = \frac{\pi}{3}$ and $\beta = \frac{2\pi}{3}$.

**Hint:** Compute $\frac{\alpha-\beta}{2} = -\frac{\pi}{6}$ and $\frac{\alpha+\beta}{2} = \frac{\pi}{2}$, then substitute into the chord formula.

**Solution:**
**Answer:** 
1. $\frac{\alpha - \beta}{2} = -\frac{\pi}{6} \implies \cos(-\frac{\pi}{6}) = \frac{\sqrt{3}}{2}$.
2. $\frac{\alpha + \beta}{2} = \frac{\pi}{2} \implies \sin(\frac{\pi}{2}) = 1, \; \cos(\frac{\pi}{2}) = 0$.
3. Chord equation: $\frac{x}{6}\left(\frac{\sqrt{3}}{2}\right) - \frac{y}{5}(1) = 0 \implies 5\sqrt{3}x - 12y = 0$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hyperbola, ellipse, chord-equation, comparison]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** Compare the chord equation joining $P(\alpha)$ and $Q(\beta)$ for an ellipse ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$) versus a hyperbola ($\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$).

**Hint:** Recall the sign difference between standard ellipse and hyperbola Cartesian equations.

**Solution:**
**Answer:** 
1. Ellipse chord: $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$ (plus sign for $y$).
2. Hyperbola chord: $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$ (minus sign for $y$).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hyperbola, traps, eccentric-angle, geometry]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** **JEE Trap:** A student assumes that for a point $P(a\sec\theta, b\tan\theta)$ on a hyperbola, the eccentric angle $\theta$ is simply the angle $\angle PON$ that the radius vector $OP$ makes with the positive $x$-axis. Why is this incorrect?

**Hint:** Check $\tan\angle PON$ by taking $\frac{y}{x}$ of the parametric coordinates and compare it with $\tan\theta$.

**Solution:**
**Answer:** 
1. The angle of the radius vector $OP$ is given by $\tan\angle PON = \frac{y}{x} = \frac{b\tan\theta}{a\sec\theta} = \frac{b}{a}\sin\theta$.
2. This is generally not equal to $\theta$ (unless $a=b$ and $\sin\theta = \tan\theta$, which only happens at $0$).
3. $\theta$ is strictly $\angle QON$, the angle of the radius vector to the *auxiliary circle* corresponding point $Q$, not point $P$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [hyperbola, traps, branch-mapping]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** **JEE Trap:** A student states that if $\theta \in \left(\frac{\pi}{2}, \pi\right)$, the point $P(a\sec\theta, b\tan\theta)$ lies in the second Cartesian quadrant (left upper branch). Explain why this is false.

**Hint:** Evaluate the signs of $\sec\theta$ and $\tan\theta$ in the second quadrant of the auxiliary circle ($\frac{\pi}{2} < \theta < \pi$).

**Solution:**
**Answer:** 
1. In $\left(\frac{\pi}{2}, \pi\right)$, $\cos\theta < 0 \implies \sec\theta < 0$, and $\sin\theta > 0, \cos\theta < 0 \implies \tan\theta < 0$.
2. Thus $x = a\sec\theta < 0$ and $y = b\tan\theta < 0$.
3. Both coordinates are negative, meaning $P$ lies in the **third Cartesian quadrant** (left lower branch), unlike ellipses where quadrant mapping matches directly.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hyperbola, traps, focal-chord]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** **JEE Trap:** When solving for focal chord properties, a student uses $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1-e}{1+e}$ for *any* focal chord of a hyperbola without checking which focus the chord passes through. What is the flaw?

**Hint:** Remember that a hyperbola has two distinct foci, $S(ae, 0)$ and $S'(-ae, 0)$.

**Solution:**
**Answer:** 
1. A hyperbola has two foci: right focus $(ae, 0)$ and left focus $(-ae, 0)$.
2. For a chord passing through the right focus $(ae, 0)$, $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1-e}{1+e}$.
3. For a chord passing through the left focus $(-ae, 0)$ (substituting $d = -ae$), the product is $\frac{1+e}{1-e}$. Failing to distinguish the focus leads to sign and value errors.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [hyperbola, auxiliary-circle, geometry, diagram]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md
- **Asset:** assets/hyperbola-asymptotes.webp

**Front:** In the standard hyperbola diagram (`assets/hyperbola-asymptotes.webp`), what geometric entities intersect the hyperbola branches at the vertices $(\pm a, 0)$, and what is the relation of the auxiliary circle to these vertices?

**Hint:** Look at where the transverse axis meets the hyperbola curves and the auxiliary circle.

**Solution:**
**Answer:** 
1. The transverse axis of length $2a$ meets the hyperbola branches at the vertices $(\pm a, 0)$.
2. The auxiliary circle $x^2 + y^2 = a^2$ is constructed using this transverse axis segment (from $-a$ to $a$ along the $x$-axis) as its diameter.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hyperbola, shifted-hyperbola, parameters]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.md

**Front:** Identify the centre $(\alpha, \beta)$ and semi-axes $a, b$ for the shifted hyperbola $\frac{(x - 5)^2}{36} - \frac{(y + 3)^2}{25} = 1$, and write its parametric equations.

**Hint:** Match with $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$ and take square roots of denominators.

**Solution:**
**Answer:** 
1. Centre $(\alpha, \beta) = (5, -3)$.
2. $a = \sqrt{36} = 6, \; b = \sqrt{25} = 5$.
3. Parametric equations: $x = 5 + 6\sec\theta, \; y = -3 + 5\tan\theta$ (for $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [hyperbola, quiz, focal-chord]
- **Source:** public/openlearn/content/jee/mathematics/hyperbola/auxiliary-circle-and-parametric-chords.quiz.json

**Front:** If $(3\sec\theta, 4\tan\theta)$ and $(3\sec\phi, 4\tan\phi)$ are the endpoints of a focal chord of $\frac{x^2}{9} - \frac{y^2}{16} = 1$ passing through the right focus $(ae, 0)$, what is the numerical value of $\tan\frac{\theta}{2}\tan\frac{\phi}{2}$?

**Hint:** First compute eccentricity $e = \sqrt{1 + \frac{16}{9}} = \frac{5}{3}$, then apply the focal chord formula $\frac{1-e}{1+e}$.

**Solution:**
**Answer:** 
1. Here $a = 3, b = 4$, so $e = \sqrt{1 + \frac{16}{9}} = \frac{5}{3}$.
2. For a focal chord through $(ae, 0)$, $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 - e}{1 + e} = \frac{1 - 5/3}{1 + 5/3} = \frac{-2/3}{8/3} = -\frac{1}{4}$.
3. **Answer:** $-\frac{1}{4}$
