---
deckId: "jee-physics-motion-in-one-dimension-graph-interconversion-and-mixed-problems-deck-01"
lessonId: "jee-physics-motion-in-one-dimension-graph-interconversion-and-mixed-problems"
title: "Graph Interconversion and Mixed 1D Problems Deck 1"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Covers non-standard graph accelerations, graph calculus, scalar-vector conversions, and mixed 1D kinematics problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [graphs, kinematics, velocity-position]
- **Source:** lesson-notes

**Front:**
What physical quantity does the slope of a velocity versus position ($v$-$x$) graph represent directly?

**Hint:**
Think about the mathematical derivative plotted on the axes, $\frac{dv}{dx}$, and how it relates to acceleration via the chain rule.

**Solution:**
**Answer:** The slope of a $v$-$x$ graph represents $\frac{dv}{dx}$, which is the rate of change of velocity with respect to position (not acceleration directly).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [graphs, acceleration, chain-rule]
- **Source:** lesson-notes

**Front:**
State the formula for instantaneous acceleration $a$ in terms of velocity $v$ and the slope $\tan\theta$ of a $v$-$x$ graph.

**Hint:**
Use the chain rule: $a = \frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt}$, and substitute $\frac{dx}{dt} = v$.

**Solution:**
**Answer:** 
$$a = v \frac{dv}{dx} = v \tan\theta$$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [graphs, derivation, chain-rule]
- **Source:** lesson-notes

**Front:**
Derive the expression $a = v \frac{dv}{dx}$ starting from the fundamental definition of instantaneous acceleration $a = \frac{dv}{dt}$.

**Hint:**
Multiply and divide the right-hand side by the position differential $dx$, then group $\frac{dx}{dt}$ as velocity $v$.

**Solution:**
**Answer:** 
1. Start with $a = \frac{dv}{dt}$.
2. Introduce $dx$ via the chain rule: $a = \frac{dv}{dx} \cdot \frac{dx}{dt}$.
3. Substitute velocity $v = \frac{dx}{dt}$ to obtain $a = v \frac{dv}{dx}$.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [graphs, numerical, acceleration]
- **Source:** lesson-notes

**Front:**
A particle's $v$-$x$ graph is a straight line passing through $(1\text{ m}, 5\text{ m/s})$ and $(2\text{ m}, 10\text{ m/s})$. Find its acceleration at $x = 1\text{ m}$.

**Hint:**
First find slope $\frac{dv}{dx} = \tan\theta$, then evaluate $a = v \tan\theta$ at $x = 1\text{ m}$.

**Solution:**
**Answer:** 
1. Slope $\frac{dv}{dx} = \frac{10 - 5}{2 - 1} = 5\text{ s}^{-1}$.
2. At $x = 1\text{ m}$, velocity $v = 5\text{ m/s}$.
3. Acceleration $a = v \frac{dv}{dx} = 5 \times 5 = 25\text{ m/s}^2$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [graphs, v-squared-t, acceleration]
- **Source:** lesson-notes

**Front:**
What does the slope of a squared velocity versus time ($v^2$-$t$) graph represent?

**Hint:**
Differentiate $v^2$ with respect to time $t$ using the chain rule $\frac{d(v^2)}{dt} = 2v \frac{dv}{dt}$.

**Solution:**
**Answer:** The slope of a $v^2$-$t$ graph represents $\frac{d(v^2)}{dt} = 2va$, which is twice the product of instantaneous velocity and acceleration.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [graphs, v-squared-t, formula]
- **Source:** lesson-notes

**Front:**
Write the formula connecting the slope $\tan\theta$ of a $v^2$-$t$ graph, instantaneous velocity $v$, and acceleration $a$.

**Hint:**
Equate the graph slope $\frac{d(v^2)}{dt} = \tan\theta$ to $2va$ and solve for $a$.

**Solution:**
**Answer:** 
$$a = \frac{\tan\theta}{2v}$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [graphs, derivation, v-squared-t]
- **Source:** lesson-notes

**Front:**
Derive the relation $a = \frac{\tan\theta}{2v}$ for a $v^2$-$t$ graph starting from $\frac{d(v^2)}{dt} = \tan\theta$.

**Hint:**
Apply the chain rule on $\frac{d(v^2)}{dt}$ with respect to $v$, recognizing that $\frac{dv}{dt} = a$.

**Solution:**
**Answer:** 
1. Given slope $\tan\theta = \frac{d(v^2)}{dt}$.
2. Chain rule: $\frac{d(v^2)}{dt} = \frac{d(v^2)}{dv} \cdot \frac{dv}{dt} = 2v \cdot a$.
3. Therefore, $2va = \tan\theta \implies a = \frac{\tan\theta}{2v}$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [graphs, numerical, v-squared-t]
- **Source:** lesson-notes

**Front:**
A $v^2$-$t$ graph has a constant slope of $12\text{ m}^2/\text{s}^3$. At an instant where $v^2 = 9\text{ m}^2/\text{s}^2$ ($v > 0$), what is the acceleration $a$?

**Hint:**
Find $v = \sqrt{9} = 3\text{ m/s}$ and apply $a = \frac{\text{slope}}{2v}$.

**Solution:**
**Answer:** 
1. Slope $\tan\theta = 12\text{ m}^2/\text{s}^3$.
2. Velocity $v = \sqrt{9} = 3\text{ m/s}$.
3. Acceleration $a = \frac{12}{2(3)} = 2\text{ m/s}^2$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [graphs, interconversion, calculus]
- **Source:** lesson-notes

**Front:**
How do the polynomial degrees of position ($x$), velocity ($v$), and acceleration ($a$) change as you move down from $x$-$t$ to $v$-$t$ to $a$-$t$ graphs for uniformly accelerated motion?

**Hint:**
Remember that velocity is the first derivative of position, and acceleration is the first derivative of velocity.

**Solution:**
**Answer:** Each step down reduces the polynomial degree by $1$ (e.g., parabolic $x$-$t$ [degree 2] becomes linear $v$-$t$ [degree 1] and constant horizontal $a$-$t$ [degree 0]).

---

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, asset, interconversion]
- **Asset:** assets/uniform-acceleration.webp
- **Source:** lesson-notes

**Front:**
Describe the shape of the position-time ($x$-$t$), velocity-time ($v$-$t$), and acceleration-time ($a$-$t$) graphs for uniform acceleration as shown in the asset.

**Hint:**
Recall kinematic equations: $x = ut + \frac{1}{2}at^2$, $v = u + at$, and $a = \text{constant}$.

**Solution:**
**Answer:** 
1. $x$-$t$ graph is a parabola (quadratic in $t$).
2. $v$-$t$ graph is a slanted straight line with constant positive slope.
3. $a$-$t$ graph is a horizontal straight line parallel to the time axis.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [scalar, vector, distance, displacement]
- **Source:** lesson-notes

**Front:**
Why can a distance-time graph never have a negative slope or decrease over time, unlike a displacement-time graph?

**Hint:**
Consider the fundamental physical definition of distance as cumulative path length.

**Solution:**
**Answer:** Distance is a scalar quantity representing total cumulative path length covered, which can never decrease or become negative, whereas displacement is a signed vector.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [graphs, distance-time, transformation]
- **Source:** lesson-notes

**Front:**
What is the graphical transformation rule when converting a position-time ($x$-$t$) graph into a distance-time graph whenever position decreases?

**Hint:**
Think about reflecting the decreasing segment so the cumulative path length continues to rise.

**Solution:**
**Answer:** Whenever position decreases (negative slope on $x$-$t$), take the mirror image of that segment upward so cumulative path length (distance) always increases.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [graphs, speed-time, transformation]
- **Source:** lesson-notes

**Front:**
What is the graphical transformation rule when converting a velocity-time ($v$-$t$) graph into a speed-time graph when velocity becomes negative?

**Hint:**
Speed is the magnitude of velocity and can never be negative.

**Solution:**
**Answer:** Take the mirror image of any portion of the $v$-$t$ graph below the time axis ($v < 0$) across the time axis into the positive region.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [average-speed, distance fractions, formula]
- **Source:** lesson-notes

**Front:**
A particle covers $\frac{3}{4}$ of its total distance at speed $v_1$ and the remaining $\frac{1}{4}$ at speed $v_2$. Write the formula for its average speed $\langle v \rangle$.

**Hint:**
Write total time $t = \frac{3s}{4v_1} + \frac{s}{4v_2}$ and divide total distance $s$ by total time.

**Solution:**
**Answer:** 
$$\langle v \rangle = \frac{4v_1 v_2}{v_1 + 3v_2}$$

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [average-speed, numerical, fractions]
- **Source:** lesson-notes

**Front:**
A particle covers $\frac{3}{4}$ of its distance at $40\text{ km/h}$ and $\frac{1}{4}$ at $20\text{ km/h}$. Calculate its average speed.

**Hint:**
Substitute $v_1 = 40$ and $v_2 = 20$ into $\langle v \rangle = \frac{4v_1 v_2}{v_1 + 3v_2}$.

**Solution:**
**Answer:** 
1. Formula: $\langle v \rangle = \frac{4(40)(20)}{40 + 3(20)}$.
2. Numerator: $4 \times 800 = 3200$.
3. Denominator: $40 + 60 = 100$.
4. Average speed: $\frac{3200}{100} = 32\text{ km/h}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [kinematics, mixed-problem, relative]
- **Source:** lesson-notes

**Front:**
A car at $60\text{ km/h}$ and a bird at $90\text{ km/h}$ move toward a tree $240\text{ m}$ ($0.24\text{ km}$) ahead of the car. Find the bird's travel distance when the car reaches the tree.

**Hint:**
Both travel for the exact same time $t = \frac{\text{Distance}}{\text{Speed of car}}$.

**Solution:**
**Answer:** 
1. Time $t = \frac{0.24\text{ km}}{60\text{ km/h}} = 0.004\text{ hr}$.
2. Bird distance = $90\text{ km/h} \times 0.004\text{ hr} = 0.36\text{ km} = 360\text{ m}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [train-problem, acceleration, kinematics]
- **Source:** lesson-notes

**Front:**
A $150\text{ m}$ train accelerates from rest. Its front passes a worker $50\text{ m}$ away at $25\text{ m/s}$. Find the speed of the back part as it passes the worker.

**Hint:**
Find acceleration $a$ from the front's motion ($v^2 = 2as$), then apply $v^2 = u^2 + 2as$ for the back part over length $l = 150\text{ m}$.

**Solution:**
**Answer:** 
1. Front acceleration: $25^2 = 0 + 2a(50) \implies a = \frac{625}{100} = \frac{25}{4}\text{ m/s}^2$.
2. Back end travels $l = 150\text{ m}$ further to reach worker at speed $v = 25\text{ m/s}$: $(v')^2 = 25^2 + 2\left(\frac{25}{4}\right)(150) = 625 + 1875 = 2500$.
3. $v' = \sqrt{2500} = 50\text{ m/s}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, graphs, acceleration]
- **Source:** lesson-notes

**Front:**
What is the common trap when finding acceleration from a velocity-position ($v$-$x$) graph, and how do you avoid it?

**Hint:**
Do not mistake the geometric slope $\frac{dv}{dx}$ for acceleration itself.

**Solution:**
**Answer:** 
- **Trap:** Assuming acceleration $a = \frac{dv}{dx}$.
- **Correction:** Remember the chain rule factor $v$: $a = v \frac{dv}{dx} = v \tan\theta$.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, average-speed, fractions]
- **Source:** lesson-notes

**Front:**
Why is it incorrect to calculate the average speed of a journey by taking the arithmetic mean $\frac{v_1 + v_2}{2}$ when unequal *distances* are covered at speeds $v_1$ and $v_2$?

**Hint:**
Arithmetic mean assumes equal *time* intervals, whereas distance fractions involve unequal time intervals.

**Solution:**
**Answer:** 
- **Trap:** Using $\frac{v_1 + v_2}{2}$ for unequal distance fractions.
- **Correction:** Average speed is defined as $\frac{\text{Total Distance}}{\text{Total Time}}$; time spent at each speed must be weighted correctly.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, interconversion, graphs]
- **Source:** quiz-json

**Front:**
On a velocity-position ($v$-$x$) graph, if the slope $\tan\theta = 4\text{ s}^{-1}$ at a point where $v = 6\text{ m/s}$, what is the instantaneous acceleration?

**Hint:**
Use the chain rule relation $a = v \frac{dv}{dx}$.

**Solution:**
**Answer:** 
1. Apply formula: $a = v \cdot \tan\theta$.
2. Substitute values: $a = 6\text{ m/s} \times 4\text{ s}^{-1} = 24\text{ m/s}^2$.
