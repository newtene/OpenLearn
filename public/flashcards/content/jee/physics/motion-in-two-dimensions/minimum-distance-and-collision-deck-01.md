---
deckId: "jee-physics-motion-in-two-dimensions-minimum-distance-and-collision-deck-01"
lessonId: "jee-physics-motion-in-two-dimensions-minimum-distance-and-collision"
title: "Shortest Distance of Approach (Geometric Method)"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Use relative velocity frames and perpendicular geometry to find the shortest distance and time of closest approach for bodies moving with constant velocities."
cardCount: 20
---

# Shortest Distance of Approach (Geometric Method)

Use relative velocity frames and perpendicular geometry to find the shortest distance and time of closest approach for bodies moving with constant velocities.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** relative-velocity, reference-frame, closest-approach
- **Source:** Geometric Method for Shortest Distance Between Two Moving Bodies

**Front:**
In the geometric method for shortest distance, what does it mean to "fix body $B$ at rest", and what velocity does body $A$ then have?

**Hint:**
Think about how the description of motion changes when you observe the two bodies from the viewpoint of one of them.

**Solution:**
**Answer:** Applying $-\vec{v}_B$ to both bodies brings $B$ to rest at the origin; $A$ then moves with the relative velocity $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$.

- Adding $-\vec{v}_B$ to both velocities gives $\vec{v}_{BB}=\vec{v}_B-\vec{v}_B=\vec{0}$.
- Body $A$'s new velocity is $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$.
- Since $\vec{v}_A$ and $\vec{v}_B$ are constant, $\vec{v}_{AB}$ is also constant.
- Trap: fixing $B$ at rest requires subtracting $\vec{v}_B$, not adding it.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** closest-approach, perpendicular-distance, geometry
- **Source:** Dropping a Perpendicular to the Relative Velocity Vector

**Front:**
Why is the shortest distance in the relative frame found by dropping a perpendicular from the fixed observer onto the relative trajectory?

**Hint:**
Think of the classic geometry problem of measuring the distance from a point to a straight line.

**Solution:**
**Answer:** Once one body is fixed at a point, the other moves along a straight line; the shortest distance from a point to a straight line is the perpendicular distance to that line.

- In $B$'s frame, $B$ is fixed and $A$ moves along a straight line in the direction of $\vec{v}_{AB}$.
- The shortest separation occurs where the line from $B$ to $A$'s path is perpendicular to the path.
- That perpendicular length is $d_{\min}$.
- Trap: the closest point is generally not where the two ground paths cross.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** closest-approach, perpendicular-foot, relative-path
- **Source:** Dropping a Perpendicular to the Relative Velocity Vector

**Front:**
In the closest-approach construction, what is the point $D$, and what does the segment $AD$ represent?

**Hint:**
Identify the point on the relative path that is nearest to the fixed observer and trace the path traveled up to it.

**Solution:**
**Answer:** $D$ is the foot of the perpendicular dropped from the fixed body $B$ onto $A$'s relative path; $AD$ is the distance $A$ travels along that path from its initial position to $D$, so the time to closest approach is $t=AD/|\vec{v}_{AB}|$.

- Fix $B$ at the origin and draw $A$'s straight relative path along $\vec{v}_{AB}$.
- The perpendicular from $B$ meets this path at $D$, and $BD=d_{\min}$.
- $A$ covers the segment $AD$ at constant relative speed $|\vec{v}_{AB}|$.
- Trap: time is set by $AD$, not by the distance to some arbitrary crossing point on the path.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** relative-velocity, vector-subtraction, units
- **Source:** Quick Formula Summary

**Front:**
Write the relative velocity of $A$ with respect to $B$ in terms of their constant velocities, and give its units.

**Hint:**
Focus on viewing the motion from $B$'s reference frame rather than from the ground.

**Solution:**
**Answer:** $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$, with units $\text{m/s}$ or $\text{km h}^{-1}$ (same as the individual velocities).

- In $B$'s frame, apply $-\vec{v}_B$ to both bodies: $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$.
- In components, subtract componentwise: $v_{AB,x}=v_{Ax}-v_{Bx}$ and $v_{AB,y}=v_{Ay}-v_{By}$.
- The formula applies when the velocities are constant; units match the given velocities.
- Trap: adding $\vec{v}_A+\vec{v}_B$ is a common error and reverses the relative-path geometry.

## Card 5

- **Type:** formula
- **Difficulty:** medium
- **Tags:** relative-velocity, magnitude, direction
- **Source:** Example 1: Two Ships on Perpendicular Courses

**Front:**
A relative velocity is $\vec{v}_{AB}=v_{AB,x}\hat{i}+v_{AB,y}\hat{j}$. State the formulas for its magnitude and for the angle $\theta$ it makes with the $y$-axis.

**Hint:**
Use the Pythagorean theorem for the size and inspect the component ratio for the angle.

**Solution:**
**Answer:** $|\vec{v}_{AB}|=\sqrt{v_{AB,x}^2+v_{AB,y}^2}$ and, for the angle with the $y$-axis, $\tan\theta=\dfrac{|v_{AB,x}|}{|v_{AB,y}|}$.

- First obtain the relative velocity by subtracting components: $\vec{v}_{AB}=(v_{Ax}-v_{Bx})\hat{i}+(v_{Ay}-v_{By})\hat{j}$.
- Magnitude: $|\vec{v}_{AB}|=\sqrt{v_{AB,x}^2+v_{AB,y}^2}$.
- For the angle with the $y$-axis, the opposite component is the $x$-component and the adjacent component is the $y$-component.
- Trap: match the trig ratio to the axis named in the question; angle with the $y$-axis uses $x/y$, not $y/x$.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** closest-approach, time-of-approach, relative-speed
- **Source:** Quick Formula Summary

**Front:**
State the formula for the time to reach the position of closest approach, defining every symbol.

**Hint:**
Connect the path length along the relative trajectory, the relative speed, and the time up to the special point of nearest approach.

**Solution:**
**Answer:** $t=\dfrac{AD}{|\vec{v}_{AB}|}$, where $AD$ is the distance along $A$'s relative path from its initial position to the foot $D$ of the perpendicular from fixed $B$.

- With $B$ fixed at rest, $A$ travels straight along $\vec{v}_{AB}$.
- Closest approach happens at $D$, the foot of the perpendicular from $B$ onto that path.
- At constant relative speed, time = path length / speed: $t=AD/|\vec{v}_{AB}|$.
- Units: path in $\text{m}$ or $\text{km}$, speed in $\text{m/s}$ or $\text{km h}^{-1}$, giving time in $\text{s}$ or $\text{h}$.
- Trap: do not replace $AD$ by the distance from $A$'s start only to the point where the relative path crosses another road.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** perpendicular-velocities, relative-speed, worked-example
- **Source:** Example 2: Two Cars Approaching a Right-Angle Intersection

**Front:**
If $\vec{v}_A$ and $\vec{v}_B$ are perpendicular, write $|\vec{v}_{AB}|$ in terms of their magnitudes, and evaluate it for the lesson's cars ($v_A=20\text{ m/s}$, $v_B=15\text{ m/s}$).

**Hint:**
Sketch the relative-velocity triangle when the two velocity vectors are at right angles.

**Solution:**
**Answer:** $|\vec{v}_{AB}|=\sqrt{v_A^2+v_B^2}=\sqrt{20^2+15^2}=25\text{ m/s}$.

- For perpendicular velocities, the relative velocity is the hypotenuse of a right triangle with legs $v_A$ and $v_B$.
- $|\vec{v}_{AB}|=\sqrt{v_A^2+v_B^2}$.
- Substitute: $\sqrt{400+225}=\sqrt{625}=25\text{ m/s}$.
- Trap: this square-root form applies only when the two ground velocities are perpendicular.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** right-angle-intersection, perpendicular-distance, geometry
- **Source:** Example 2: Two Cars Approaching a Right-Angle Intersection

**Front:**
In the right-angle intersection method, the relative path from $P$ makes angle $\theta$ below road $PO$ and meets road $OQ$ at $C$ (with $OP$ along $x$ and $OQ$ along $y$). Give formulas for $OC$, $QC$, and $d_{\min}$ in terms of $OP$, $OQ$, and $\theta$.

**Hint:**
Build similar right triangles from the intersection using the angle of the relative path.

**Solution:**
**Answer:** $OC=OP\tan\theta$, $QC=OQ-OC$, and $d_{\min}=QC\cos\theta$.

- In right triangle $POC$, $OC=OP\tan\theta$ locates where the relative path crosses road $OQ$.
- The leftover distance along $OQ$ is $QC=OQ-OC$.
- Dropping perpendicular $QD$ onto the relative line in right triangle $QDC$ gives $d_{\min}=QD=QC\cos\theta$.
- Trap: using $\sin\theta$ or using $QC$ directly instead of tracing the angle at $Q$ gives the wrong distance.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** reference-frame, relative-velocity, straight-line-path
- **Source:** Fixing One Observer at Rest

**Front:**
Explain why fixing $B$ at rest reduces the two-body motion to a single straight-line motion problem for $A$.

**Hint:**
Check what happens to both velocities when the same vector is subtracted from each.

**Solution:**
**Answer:** Applying $-\vec{v}_B$ to both bodies makes $B$ stationary and leaves $A$ with the constant relative velocity $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$, so $A$ moves along a straight line in $B$'s frame.

- Both bodies have constant velocities in the ground frame.
- Subtract $\vec{v}_B$ from both: $\vec{v}_{BB}=\vec{0}$ and $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$.
- Constant velocity means constant direction and speed, so $A$'s relative path is a straight line along $\vec{v}_{AB}$.
- This is a frame shift; it changes the description, not the physical motion.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** closest-approach, time-of-approach, constant-speed
- **Source:** Dropping a Perpendicular to the Relative Velocity Vector

**Front:**
Derive why the time to closest approach is $t=AD/|\vec{v}_{AB}|$.

**Hint:**
Use the definition of constant speed along the relative path up to the perpendicular foot.

**Solution:**
**Answer:** In $B$'s frame, $A$ moves with constant speed $|\vec{v}_{AB}|$ and reaches closest approach at $D$; covering segment $AD$ takes $t=AD/|\vec{v}_{AB}|$.

- Closest approach is at $D$, the foot of the perpendicular from fixed $B$ to $A$'s straight path.
- From the initial position of $A$ to $D$, the distance traveled along the path is $AD$.
- For constant speed, $AD=|\vec{v}_{AB}|\,t$.
- Rearranging gives $t=AD/|\vec{v}_{AB}|$, with consistent units for length and speed.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** ships, closest-approach, relative-velocity
- **Source:** Example 1: Two Ships on Perpendicular Courses

**Front:**
Two ships $A$ and $B$ are $10\text{ km}$ apart on a north-south line, with $B$ farther north. Ship $B$ steams west at $20\text{ km h}^{-1}$ and ship $A$ steams north at $20\text{ km h}^{-1}$. Find their distance of closest approach.

**Hint:**
Fix one ship at rest, find the direction of the relative path, then drop a perpendicular from the fixed ship.

**Solution:**
**Answer:** $d_{sh}=5\sqrt{2}\text{ km}\approx 7.07\text{ km}$.

- Take east as $+x$ and north as $+y$: $\vec{v}_B=-20\hat{i}\text{ km h}^{-1}$, $\vec{v}_A=20\hat{j}\text{ km h}^{-1}$.
- Relative velocity: $\vec{v}_{AB}=20\hat{i}+20\hat{j}\text{ km h}^{-1}$, with $|\vec{v}_{AB}|=20\sqrt{2}\text{ km h}^{-1}$ at $\theta=45^\circ$ to the north-south line.
- Fix $B$ at the origin; $A$ is initially $10\text{ km}$ south of $B$ and moves along this relative line.
- The right triangle with hypotenuse $AB=10\text{ km}$ gives $d_{sh}=10\sin45^\circ=5\sqrt{2}\text{ km}$.
- Trap: $d_{sh}$ is the perpendicular from $B$ to the relative path, not the component along the path.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** ships, time-of-approach, relative-speed
- **Source:** Example 1: Two Ships on Perpendicular Courses

**Front:**
For the ship setup in Example 1 ($AB=10\text{ km}$ and $\vec{v}_{AB}=20\hat{i}+20\hat{j}\text{ km h}^{-1}$), how long does it take to reach the distance of closest approach?

**Hint:**
Use the portion of the relative path from $A$'s initial position up to the perpendicular foot, not the entire initial separation.

**Solution:**
**Answer:** $t=\dfrac{1}{4}\text{ h}=0.25\text{ h}$ (15 minutes).

- Distance along the relative path from $A$'s initial position to the foot $D$: $AD=10\cos45^\circ=5\sqrt{2}\text{ km}$.
- Relative speed: $|\vec{v}_{AB}|=20\sqrt{2}\text{ km h}^{-1}$.
- $t=\dfrac{AD}{|\vec{v}_{AB}|}=\dfrac{5\sqrt{2}}{20\sqrt{2}}=\dfrac{1}{4}\text{ h}$.
- Trap: dividing the full hypotenuse $10\text{ km}$ by the relative speed gives a different, incorrect time.

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** cars, right-angle-intersection, closest-approach
- **Source:** Example 2: Two Cars Approaching a Right-Angle Intersection

**Front:**
Two roads intersect at right angles at $O$. Car $A$ is $500\text{ m}$ from $O$ moving toward $O$ at $20\text{ m/s}$; car $B$ is $400\text{ m}$ from $O$ on the other road moving toward $O$ at $15\text{ m/s}$. Find the minimum distance between the cars.

**Hint:**
Fix $B$ at rest, trace $A$'s straight relative path until it crosses $B$'s road, then drop a perpendicular from $B$'s position.

**Solution:**
**Answer:** $d_{\min}=20\text{ m}$.

- With $PO$ along $+x$ and $QO$ along $+y$, the relative speed is $|\vec{v}_{AB}|=\sqrt{20^2+15^2}=25\text{ m/s}$.
- The relative path makes angle $\theta$ with $PO$ where $\tan\theta=15/20=3/4$, so $\cos\theta=4/5$ and $\sin\theta=3/5$.
- The relative path from $P$ crosses $OQ$ at $C$: $OC=OP\tan\theta=500\times\frac{3}{4}=375\text{ m}$, so $QC=400-375=25\text{ m}$.
- Drop perpendicular $QD$ from $Q$ onto $PC$: $d_{\min}=QC\cos\theta=25\times\frac{4}{5}=20\text{ m}$.
- Trap: $QC=25\text{ m}$ is the hypotenuse of triangle $QDC$, not the minimum distance itself.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** cars, time-of-approach, right-angle-intersection
- **Source:** Example 2: Two Cars Approaching a Right-Angle Intersection

**Front:**
In the car setup of Example 2 ($OP=500\text{ m}$, $OQ=400\text{ m}$, $OC=375\text{ m}$, $QC=25\text{ m}$, $\cos\theta=4/5$, $\sin\theta=3/5$, and $|\vec{v}_{AB}|=25\text{ m/s}$), find the time taken to reach minimum separation.

**Hint:**
Closest approach occurs beyond the road crossing; account for that extra segment before dividing by relative speed.

**Solution:**
**Answer:** $t=25.6\text{ s}$.

- Along the relative path, $PC=\dfrac{OP}{\cos\theta}=500\times\dfrac{5}{4}=625\text{ m}$.
- The additional segment to the perpendicular foot is $CD=QC\sin\theta=25\times\dfrac{3}{5}=15\text{ m}$.
- Total path from $P$ to the foot $D$: $PD=PC+CD=625+15=640\text{ m}$.
- Time: $t=\dfrac{PD}{|\vec{v}_{AB}|}=\dfrac{640}{25}=25.6\text{ s}$.
- Trap: $PC/|\vec{v}_{AB}|=25\text{ s}$ corresponds to reaching the crossing $C$, not the closest approach $D$.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** reference-frame, ground-frame, relative-motion
- **Source:** Introduction

**Front:**
Compare the ground-frame description of two bodies moving with constant velocities with their description in a frame fixed to one body.

**Hint:**
Think of watching another train from the window of a moving train.

**Solution:**
**Answer:** In the ground frame there are two separate trajectories; in one body's frame, that body is at rest and the other moves along a single straight line with the relative velocity.

- Ground frame: both bodies move along their own paths, so two motions must be tracked simultaneously.
- Frame of one body: subtracting its velocity from both freezes it at rest.
- The other body then moves with constant $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$, giving a straight-line path.
- This reduction turns complex closest-approach problems into simple perpendicular geometry.
## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** geometric-method, calculus-approach, problem-strategy
- **Source:** Geometric Method for Shortest Distance Between Two Moving Bodies

**Front:**
Compare the calculus approach and the geometric relative-velocity approach to finding the closest distance between two moving bodies.

**Hint:**
Compare what each method treats as the central construction: a function of time or a perpendicular to a straight path.

**Solution:**
**Answer:** The calculus approach writes separation as a function of time and minimizes it; the geometric approach fixes one body at rest, makes the other's relative path a straight line, and obtains $d_{\min}$ as the perpendicular distance from the fixed body to that line.

- Calculus route: express distance as $D(t)$ and minimize it over time.
- Geometric route: shift to one body's frame; the other moves along a straight line with constant $\vec{v}_{AB}$.
- The shortest distance from the fixed point to that line is the perpendicular $d_{\min}$.
- Time to closest approach is then $t=AD/|\vec{v}_{AB}|$, found from right-triangle geometry.
- Trap: the geometric method does not require finding where the two ground trajectories intersect.

## Card 17

- **Type:** trap
- **Difficulty:** easy
- **Tags:** common-mistake, relative-velocity, sign-convention
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student fixes $B$ at rest and writes $\vec{v}_{AB}=\vec{v}_A+\vec{v}_B$. What is wrong, and what should the expression be?

**Hint:**
Check the sign convention for the velocity applied to both bodies when bringing $B$ to rest.

**Solution:**
**Answer:** Fixing $B$ at rest applies $-\vec{v}_B$ to both bodies, so the correct expression is $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$.

- To bring $B$ to rest, add $-\vec{v}_B$ to both bodies.
- For $B$: $\vec{v}_B-\vec{v}_B=\vec{0}$. For $A$: $\vec{v}_A-\vec{v}_B$.
- Relative velocity is always a vector subtraction, not an addition.
- Trap: sign errors reverse the direction of the relative path and produce wrong geometry.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, closest-approach, time-of-approach
- **Source:** Common Mistakes and JEE Traps

**Front:**
In the Example 2 intersection geometry, why is $t=PC/|\vec{v}_{AB}|$ incorrect for the time of closest approach?

**Hint:**
Ask which point on the relative line is actually nearest to the fixed observer.

**Solution:**
**Answer:** $C$ is only the point where the relative path crosses road $OQ$; closest approach is at the perpendicular foot $D$, so the time uses $PD=PC+CD$: $t=PD/|\vec{v}_{AB}|$.

- In $B$'s frame, $A$ travels along the straight relative line through $P$ and $C$.
- The minimum distance from $Q$ to that line occurs at $D$, the perpendicular foot.
- $PD=PC+CD=625+15=640\text{ m}$, so $t=640/25=25.6\text{ s}$.
- Trap: $PC/|\vec{v}_{AB}|=25\text{ s}$ stops at the road crossing $C$, which is not the closest approach.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** diagram, closest-approach, perpendicular-foot
- **Source:** Dropping a Perpendicular to the Relative Velocity Vector
- **Asset:** assets/closest-approach.webp

**Front:**
In the closest-approach diagram, a fixed point $B$ lies off a straight relative path. Which segment represents $d_{\min}$, and which segment corresponds to the distance traveled in time $t$?

**Hint:**
Identify the perpendicular dropped from the fixed observer onto the straight-line trajectory.

**Solution:**
**Answer:** $d_{\min}$ is the perpendicular segment from fixed $B$ to the relative path, ending at foot $D$; the distance traveled in time $t$ is the segment along the relative path from $A$'s initial position to $D$.

- The straight line is $A$'s relative trajectory, directed along $\vec{v}_{AB}$.
- The shortest distance from $B$ to that line is the perpendicular $BD=d_{\min}$.
- The foot $D$ marks the instant of closest approach; $A$ covers the path segment from its initial position to $D$ at speed $|\vec{v}_{AB}|$.
- Trap: the perpendicular foot is not generally located where the relative path crosses another road or line.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quick-check, closest-approach, north-south-motion
- **Source:** Quick Check (Try It Yourself)

**Front:**
In a marine closest-approach check, two vessels start $10\text{ km}$ apart on a north-south line, with the northern vessel heading west at $20\text{ km h}^{-1}$. If the southern vessel instead heads north at $20\sqrt{3}\text{ km h}^{-1}$, find the angle of $\vec{v}_{AB}$ with the north-south line and the new distance of closest approach.

**Hint:**
Use the same perpendicular geometry as the worked ship example with the new relative velocity ratio.

**Solution:**
**Answer:** The relative path makes $\theta=30^\circ$ with the north-south line, and the new closest-approach distance is $d_{sh}=5\text{ km}$.

- With the northern vessel moving west and the southern moving north, $\vec{v}_{AB}=20\hat{i}+20\sqrt{3}\hat{j}\text{ km h}^{-1}$.
- Angle with the north-south line: $\tan\theta=\dfrac{20}{20\sqrt{3}}=\dfrac{1}{\sqrt{3}}$, so $\theta=30^\circ$.
- Dropping a perpendicular from the fixed northern vessel onto the relative path gives $d_{sh}=10\sin30^\circ=5\text{ km}$.
- Trap: when the angle is measured from the north-south ($y$) axis, use the $x$-component over the $y$-component in the tangent.
