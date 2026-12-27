---
deckId: "jee-physics-motion-in-two-dimensions-river-boat-and-wind-aeroplane-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-river-boat-and-wind-aeroplane"
title: "River Boat and Wind Aeroplane Problems Deck 1"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Core concepts, relative velocity vector models, river crossing time, shortest path, drift formulas, and wind-aeroplane round trips."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [relative-motion, river-boat, frames]
- **Source:** Notes Section: The 2D River-Boat Model

**Front:** What physical motion is observed by a raft observer floating freely with the river current in a river-boat problem?

**Hint:** Think about the raft observer's velocity relative to the river water itself.

**Solution:**
**Answer:**
1. The raft observer moves along with the river current at velocity $\vec{v}_R$.
2. Therefore, the raft observer is at rest relative to the river water.
3. Any motion observed from the raft is precisely the boat's velocity relative to the river ($\vec{v}_{MR}$).

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [relative-motion, vector-addition, river-boat]
- **Source:** Notes Section: The 2D River-Boat Model

**Front:** Write the vector relation connecting the boat's ground velocity $\vec{v}_M$, its velocity relative to the river $\vec{v}_{MR}$, and the river current velocity $\vec{v}_R$.

**Hint:** Use standard relative velocity addition between frames.

**Solution:**
**Answer:**
1. The ground velocity is the vector sum of relative velocity and current velocity.
2. $\vec{v}_M = \vec{v}_{MR} + \vec{v}_R$.
3. In component form with downstream $+x$ and cross-river $+y$, $\vec{v}_M = (v_{MR}\cos\theta + v_R)\hat{i} + v_{MR}\sin\theta\hat{j}$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [river-boat, crossing-time, kinematics]
- **Source:** Notes Section: Crossing Time, Resultant Speed, and Drift

**Front:** Derive the formula for the time $t$ taken by a boat of speed $v_{MR}$ in still water to cross a river of width $d$ when aimed at angle $\theta$ to the river flow.

**Hint:** Consider only the component of velocity perpendicular to the river banks.

**Solution:**
**Answer:**
1. The cross-river component of velocity is $v_y = v_{MR}\sin\theta$.
2. The river current does not affect cross-river motion because it acts purely along $x$.
3. Dividing river width $d$ by perpendicular velocity gives $t = \frac{d}{v_{MR}\sin\theta}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [river-boat, drift, kinematics]
- **Source:** Notes Section: Crossing Time, Resultant Speed, and Drift

**Front:** Write the general formula for the downstream drift $x$ of a boat crossing a river of width $d$ with speed $v_{MR}$ at angle $\theta$ against a current $v_R$.

**Hint:** Drift is the product of along-stream ground velocity and crossing time.

**Solution:**
**Answer:**
1. Along-stream ground velocity is $v_x = v_{MR}\cos\theta + v_R$.
2. Crossing time is $t = \frac{d}{v_{MR}\sin\theta}$.
3. Drift $x = v_x t = (v_R + v_{MR}\cos\theta)\frac{d}{v_{MR}\sin\theta}$.

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [river-boat, shortest-time, optimization]
- **Source:** Notes Section: Case 1: Crossing in the Shortest Time

**Front:** At what heading angle $\theta$ relative to the downstream current must a boat aim to cross a river in the shortest possible time, and what is $t_{\min}$?

**Hint:** Maximize the cross-river velocity component $\sin\theta$.

**Solution:**
**Answer:**
1. Crossing time $t = \frac{d}{v_{MR}\sin\theta}$ is minimized when $\sin\theta$ is maximized.
2. Setting $\theta = 90^\circ$ gives $\sin(90^\circ) = 1$.
3. The shortest time is $t_{\min} = \frac{d}{v_{MR}}$, with downstream drift $x = \frac{v_R d}{v_{MR}}$.

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [river-boat, shortest-path, drift]
- **Source:** Notes Section: Case 2: Crossing Along the Shortest Path (Zero Drift)

**Front:** What physical condition defines crossing a river along the "shortest path", and what is the net downstream drift?

**Hint:** Think about the shortest geometric distance between parallel straight banks.

**Solution:**
**Answer:**
1. The shortest path is the straight perpendicular line across the river width $d$.
2. This corresponds to zero downstream drift ($x = 0$).
3. The boat lands directly opposite the starting point on the other bank.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [river-boat, shortest-path, angle]
- **Source:** Notes Section: Case 2: Crossing Along the Shortest Path (Zero Drift)

**Front:** Write the condition for zero drift in terms of the angle $\phi$ made with the normal (perpendicular) to the bank or angle $\theta$ with the downstream flow.

**Hint:** Set the total horizontal ground velocity $v_x$ equal to zero.

**Solution:**
**Answer:**
1. Setting $v_x = v_{MR}\cos\theta + v_R = 0$ gives $\cos\theta = -\frac{v_R}{v_{MR}}$.
2. In terms of upstream angle $\phi$ from the normal ($\theta = 90^\circ + \phi$), $\sin\phi = \frac{v_R}{v_{MR}}$.
3. Valid only when boat speed $v_{MR} \ge v_R$.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [river-boat, time, path]
- **Source:** Notes Section: Case 1 vs Case 2

**Front:** Compare the crossing time $t$ for shortest time ($\theta = 90^\circ$) versus shortest path (zero drift) for a boat with $v_{MR} > v_R$.

**Hint:** Compare $d/v$ with $d/\sqrt{v^2 - u^2}$.

**Solution:**
**Answer:**
1. Shortest time crossing takes $t_{\min} = \frac{d}{v_{MR}}$.
2. Shortest path crossing takes $t = \frac{d}{\sqrt{v_{MR}^2 - v_R^2}}$ because $v_y = v_{MR}\cos\phi < v_{MR}$.
3. Shortest time is always strictly less than shortest path time when $v_R > 0$.

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [river-boat, velocity-condition, misconception]
- **Source:** Notes Section: Case 3: Minimizing Drift When River Is Faster

**Front:** A boat's still-water speed is $v = 3\text{ m/s}$ and the river current is $u = 5\text{ m/s}$. Can the boat cross with zero drift? Explain the mathematical trap.

**Hint:** Evaluate the ratio $u/v$ in the zero drift cosine formula.

**Solution:**
**Answer:**
1. Zero drift requires $\cos\theta = -\frac{u}{v} = -\frac{5}{3} \approx -1.67$.
2. Since $|\cos\theta| \le 1$, no real angle can satisfy this equation.
3. Trap: Students blindly apply $\sin\phi = u/v$ without checking $v \ge u$, leading to impossible inverse sines.

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [river-boat, minimum-drift, calculus]
- **Source:** Notes Section: Case 3: Minimizing Drift When River Is Faster

**Front:** When $v < u$, write the formula for the angle $\alpha$ upstream from the normal that minimizes the non-zero drift $x$.

**Hint:** Set derivative of drift $dx/d\alpha = 0$ using $v_x = u - v\sin\alpha$ and $v_y = v\cos\alpha$.

**Solution:**
**Answer:**
1. Drift is $x = \left(\frac{u}{v}\sec\alpha - \tan\alpha\right)d$.
2. Differentiating and setting to zero yields $\frac{u}{v}\sin\alpha = 1$.
3. Thus, minimum drift occurs when $\sin\alpha = \frac{v}{u}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [wind-aeroplane, relative-motion, air-frame]
- **Source:** Notes Section: Wind-Aeroplane Problems

**Front:** In wind-aeroplane relative velocity problems, what does the airspeed vector $\vec{v}_{aw}$ represent?

**Hint:** Think about the motion of the aircraft relative to the moving air mass.

**Solution:**
**Answer:**
1. $\vec{v}_{aw}$ is the velocity of the aeroplane relative to the wind (or air mass).
2. It is determined by the engine thrust and aerodynamic heading of the plane.
3. It acts independently of how the air mass itself is moving over the ground.

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [wind-aeroplane, vector-triangle, ground-speed]
- **Source:** Notes Section: Wind-Aeroplane Problems

**Front:** Write the vector relation connecting ground velocity $\vec{v}_a$, airspeed $\vec{v}_{aw}$, and wind velocity $\vec{v}_w$.

**Hint:** Use vector addition of air and wind velocities.

**Solution:**
**Answer:**
1. The ground velocity vector is $\vec{v}_a = \vec{v}_{aw} + \vec{v}_w$.
2. The wind vector $\vec{v}_w$ acts as the moving current vector.
3. This is identical in vector structure to the river-boat equation $\vec{v}_M = \vec{v}_{MR} + \vec{v}_R$.

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wind-aeroplane, round-trip, flight-time]
- **Source:** Notes Section: Round-Trip Flight Along a Straight Line

**Front:** Write the formula for the total round-trip time $T$ for an aeroplane flying a distance $\ell$ out and back along a straight line at angle $\theta$ to a wind $u$ ($u < v$).

**Hint:** Add outbound time $t_{AB}$ and return time $t_{BA}$ using effective ground speeds.

**Solution:**
**Answer:**
1. Outbound and return effective ground speeds account for wind component $u\cos\theta$ and heading angle $\sin\alpha = \frac{u\sin\theta}{v}$.
2. Total time $T = \frac{2v\ell\sqrt{1 - \frac{u^2\sin^2\theta}{v^2}}}{v^2 - u^2}$.
3. When wind is parallel to the flight line ($\theta = 0$), $T = \frac{2\ell v}{v^2 - u^2}$.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [wind-aeroplane, square-path, kinematics]
- **Source:** Notes Section: Flying Around a Square Path

**Front:** Write the total flight time $T$ for an aeroplane of airspeed $v$ flying around a square of side $a$ with a steady wind $u$ ($u < v$) blowing parallel to one side.

**Hint:** Sum the four leg times: with wind, crosswind, against wind, and crosswind.

**Solution:**
**Answer:**
1. Leg times are $\frac{a}{v+u}$, $\frac{a}{v-u}$, and two crosswind legs of $\frac{a}{\sqrt{v^2-u^2}}$.
2. Total time $T = \frac{a}{v+u} + \frac{a}{v-u} + \frac{2a}{\sqrt{v^2-u^2}}$.
3. Simplifying gives $T = \frac{2a\left(v + \sqrt{v^2 - u^2}\right)}{v^2 - u^2}$.

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [wind-aeroplane, vector-triangle, geometry]
- **Source:** Notes Section: Wind-Aeroplane Problems

**Front:** In the wind triangle for an aircraft maintaining a straight track across a crosswind, what geometric property governs the aircraft's heading angle $\alpha$?

**Hint:** The component of airspeed perpendicular to the desired track must cancel the wind component.

**Asset:** assets/wind-triangle.webp

**Solution:**
**Answer:**
1. The sine rule or component cancellation requires $v\sin\alpha = u\sin\theta$.
2. This ensures the resultant ground track lies precisely along the desired straight line.
3. The wind triangle closes the vector addition $\vec{v}_a = \vec{v}_{aw} + \vec{v}_w$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [river-boat, calculation, numerical]
- **Source:** Notes Section: Worked Example 1

**Front:** A $400\text{ m}$ wide river flows at $2.0\text{ m/s}$. A boat with still-water speed $10\text{ m/s}$ aims perpendicular to the flow. What is its crossing time and downstream drift?

**Hint:** Use $t = d/v_y$ and $x = u t$.

**Solution:**
**Answer:**
1. Perpendicular speed $v_y = 10\text{ m/s}$, so crossing time $t = \frac{400}{10} = 40\text{ s}$.
2. Downstream drift $x = u t = (2.0\text{ m/s})(40\text{ s}) = 80\text{ m}$.
3. The boat reaches the opposite bank $80\text{ m}$ downstream in $40\text{ s}$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [river-boat, shortest-path, calculation]
- **Source:** Notes Section: Worked Example 2

**Front:** A swimmer with $v = 5\text{ km/h}$ crosses a $1\text{ km}$ wide river flowing at $u = 3\text{ km/h}$ to reach the directly opposite point. What is the crossing time?

**Hint:** Find the effective cross-river velocity using Pythagoras: $\sqrt{v^2 - u^2}$.

**Solution:**
**Answer:**
1. Effective cross-river speed is $\sqrt{5^2 - 3^2} = 4\text{ km/h}$.
2. Crossing time $t = \frac{d}{v_{\text{eff}}} = \frac{1\text{ km}}{4\text{ km/h}} = \frac{1}{4}\text{ h} = 15\text{ min}$.
3. The swimmer aims upstream at angle $\sin\phi = 3/5 = 37^\circ$ to the normal.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [wind-aeroplane, square-path, misconception]
- **Source:** Notes Section: Common Mistakes and JEE Traps

**Front:** Why is the ground speed of an aeroplane on a perpendicular leg of a square path equal to $\sqrt{v^2 - u^2}$ rather than just $v$?

**Hint:** Think about what the plane must do to prevent the wind from blowing it sideways off the square side.

**Solution:**
**Answer:**
1. The plane must angle into the wind to cancel the crosswind component $u$.
2. By Pythagoras on the velocity vector triangle, $v^2 = v_{\text{ground}}^2 + u^2$.
3. Thus $v_{\text{ground}} = \sqrt{v^2 - u^2}$. Assuming ground speed is $v$ is a common error.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [river-boat, wind-aeroplane, analogy]
- **Source:** Notes Section: Wind-Aeroplane Problems

**Front:** Compare the physical roles of the river current $v_R$ in a river-boat problem and the wind velocity $v_w$ in an aeroplane problem.

**Hint:** Look at the vector equations for both physical systems.

**Solution:**
**Answer:**
1. Both act as vector moving media that add linearly to the object's relative velocity.
2. $\vec{v}_R$ adds to $\vec{v}_{MR}$ for boats; $\vec{v}_w$ adds to $\vec{v}_{aw}$ for aircraft.
3. The mathematical equations, coordinate transformations, and optimization techniques are identical.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [river-boat, relative-motion, practice]
- **Source:** Notes Section: Quick Check & Quiz

**Front:** A river of width $300\text{ m}$ flows at $4\text{ m/s}$. A boat with still-water speed $3\text{ m/s}$ heads perpendicular to the bank. What is its downstream drift?

**Hint:** Multiply the river current speed by the total crossing time $d / v_y$.

**Solution:**
**Answer:**
1. Crossing time $t = \frac{300}{3} = 100\text{ s}$.
2. Downstream drift $x = u t = (4\text{ m/s})(100\text{ s}) = 400\text{ m}$.
3. The boat lands $400\text{ m}$ downstream.
