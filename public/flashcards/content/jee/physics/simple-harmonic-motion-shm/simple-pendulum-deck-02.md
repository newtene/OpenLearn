---
deckId: "jee-physics-simple-harmonic-motion-shm-simple-pendulum-deck-02"
lessonId: "jee-physics-simple-harmonic-motion-shm-simple-pendulum"
title: "Pendulums in Non-Inertial Frames and Thermal Effects Deck 2"
subject: "Physics"
chapter: "Simple Harmonic Motion (SHM)"
description: "Covers pendulums in accelerating lifts, horizontal trucks, circular tracks, thermal expansion, and advanced problem types."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [non-inertial-frame, effective-gravity, pseudo-force]
- **Source:** lesson notes

**Front:** What is effective gravity ($g_{\text{eff}}$) when a simple pendulum is placed inside an accelerating non-inertial reference frame?

**Hint:** Combine true gravitational acceleration with the acceleration vector produced by pseudo forces.

**Solution:**
**Answer:** 
1. Effective gravity $g_{\text{eff}}$ is the vector sum of true acceleration due to gravity $g$ and the negative acceleration of the accelerating reference frame (-$\vec{a}$).
2. It determines the net restoring acceleration per unit displacement: $T = 2\pi\sqrt{l/g_{\text{eff}}}$.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [thermal-expansion, linear-coefficient, temperature]
- **Source:** lesson notes

**Front:** What physical parameter represents the fractional change in length per degree temperature change for a metallic pendulum suspension wire?

**Hint:** Symbolized by $\alpha$, related to thermal expansion.

**Solution:**
**Answer:** 
1. It is the **coefficient of linear expansion** $\alpha$.
2. It dictates how length expands with temperature change $d\theta$ via $l' = l(1 + \alpha\,d\theta)$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [pseudo-force, non-inertial, mechanics]
- **Source:** lesson notes

**Front:** In what direction does the inertial pseudo force act on a pendulum bob when its supporting vehicle accelerates forward?

**Hint:** Newton's laws in accelerating frames require an opposing inertial force.

**Solution:**
**Answer:** 
1. The pseudo force acts in the direction **opposite** to the vehicle's acceleration (i.e., horizontally backward).
2. Its magnitude is $ma$, where $a$ is the vehicle's acceleration.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [accelerating-lift, upward-lift, effective-gravity]
- **Source:** lesson notes

**Front:** What is the time period formula for a simple pendulum suspended in a lift accelerating **upward** with acceleration $a$?

**Hint:** Upward acceleration adds to effective downward pull.

**Solution:**
**Answer:** 
1. Effective gravity is $g_{\text{eff}} = g + a$.
2. The time period is $T = 2\pi\sqrt{\frac{l}{g + a}}$, which is smaller than in a stationary lift.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [accelerating-lift, downward-lift, effective-gravity]
- **Source:** lesson notes

**Front:** What is the time period formula for a simple pendulum in a lift accelerating **downward** with acceleration $a$ ($a < g$)?

**Hint:** Downward acceleration opposes gravity, reducing net effective pull.

**Solution:**
**Answer:** 
1. Effective gravity is $g_{\text{eff}} = g - a$.
2. The time period is $T = 2\pi\sqrt{\frac{l}{g - a}}$, which is larger than in a stationary lift.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [horizontal-acceleration, truck-pendulum, effective-gravity]
- **Source:** lesson notes

**Front:** What is the time period formula for a pendulum inside a truck moving with horizontal forward acceleration $a$?

**Hint:** Gravity acts downward ($g$) and pseudo acceleration acts horizontally backward ($a$). Combine them vectorially.

**Solution:**
**Answer:** 
1. Effective gravity is $g_{\text{eff}} = \sqrt{g^2 + a^2}$.
2. The time period is $T = 2\pi\sqrt{\frac{l}{\sqrt{g^2 + a^2}}}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [circular-track, car-pendulum, centrifugal-force]
- **Source:** lesson notes

**Front:** What is the time period of a pendulum in a car moving at uniform speed $v$ on a circular track of radius $R$?

**Hint:** Centrifugal acceleration acts radially outward as $v^2/R$.

**Solution:**
**Answer:** 
1. Radial centrifugal acceleration is $a_c = v^2/R$, acting perpendicular to vertical gravity $g$.
2. Effective gravity is $g_{\text{eff}} = \sqrt{g^2 + \frac{v^4}{R^2}}$, giving $T = 2\pi\sqrt{\frac{l}{\sqrt{g^2 + \frac{v^4}{R^2}}}}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [thermal-expansion, percentage-change, time-period]
- **Source:** lesson notes

**Front:** What is the formula for the percentage increase in the time period of a metallic pendulum due to a temperature rise $d\theta$ with linear expansion coefficient $\alpha$?

**Hint:** Use the binomial approximation $(1 + x)^{1/2} \approx 1 + x/2$.

**Solution:**
**Answer:** 
1. Fractional change is $\frac{\Delta T}{T} = \frac{1}{2}\alpha\,d\theta$.
2. Percentage increase in time period is $50\alpha\,d\theta\%$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [horizontal-acceleration, truck, vector-sum]
- **Source:** lesson notes

**Front:** Derive the effective gravity $g_{\text{eff}}$ for a pendulum in a truck with horizontal forward acceleration $a$.

**Hint:** Add vertical vector $g$ and horizontal vector $a$ at right angles.

**Solution:**
**Answer:** 
1. Vertical downward acceleration is $g$; horizontal backward pseudo acceleration is $a$.
2. Since they are perpendicular, $g_{\text{eff}} = \sqrt{(g)^2 + (-a)^2} = \sqrt{g^2 + a^2}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [thermal-expansion, binomial-approximation, derivation]
- **Source:** lesson notes

**Front:** Derive the relation $\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta l}{l}$ from the simple pendulum time period formula.

**Hint:** Take natural logarithms or binomial expansion of $T = 2\pi\sqrt{l/g}$.

**Solution:**
**Answer:** 
1. Given $T \propto l^{1/2}$, taking differential gives $\frac{dT}{T} = \frac{1}{2}\frac{dl}{l}$.
2. For small changes, fractional change in time period is half the fractional change in length.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [freely-falling-lift, weightlessness, time-period]
- **Source:** lesson notes

**Front:** What happens to the time period of a simple pendulum if the lift in which it is suspended falls freely under gravity?

**Hint:** Substitute $a = g$ into the downward accelerating lift formula.

**Solution:**
**Answer:** 
1. Effective gravity is $g_{\text{eff}} = g - g = 0$.
2. Time period becomes $T = 2\pi\sqrt{l/0} = \infty$ (the pendulum does not oscillate).

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [constant-velocity-lift, inertial-frame]
- **Source:** lesson notes

**Front:** How does the time period of a simple pendulum change if the lift moves upward or downward with a constant (uniform) velocity?

**Hint:** Check whether constant velocity produces any inertial pseudo force.

**Solution:**
**Answer:** 
1. Since velocity is constant, acceleration $a = 0$ and no pseudo force acts.
2. The time period remains exactly standard: $T = 2\pi\sqrt{\frac{l}{g}}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [small-percentage-change, length-variation]
- **Source:** lesson notes

**Front:** If the length of a simple pendulum is increased by $2\%$, what is the percentage change in its time period?

**Hint:** Apply $\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta l}{l}$ for small changes.

**Solution:**
**Answer:** 
1. $\frac{\Delta T}{T} \times 100 = \frac{1}{2} \times (2\%) = 1\%$.
2. The time period increases by **$1\%$**.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [large-percentage-change, exact-ratio]
- **Source:** lesson notes

**Front:** If the length of a simple pendulum is increased by $21\%$, what is the exact percentage increase in its time period?

**Hint:** Do not use the differential approximation for $21\%$; use the exact ratio $\sqrt{l_2/l_1}$.

**Solution:**
**Answer:** 
1. New length is $l_2 = 1.21\,l_1$.
2. $\frac{T_2}{T_1} = \sqrt{1.21} = 1.1 \implies T_2 = 1.1\,T_1$, representing a **$10\%$** increase.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [lift-acceleration, upward-vs-downward]
- **Source:** lesson notes

**Front:** Compare how upward acceleration versus downward acceleration of a lift affects the frequency of a suspended pendulum.

**Hint:** Upward increases $g_{\text{eff}}$ while downward decreases $g_{\text{eff}}$.

**Solution:**
**Answer:** 
1. Upward acceleration increases $g_{\text{eff}} = g + a$, increasing frequency (oscillates faster).
2. Downward acceleration decreases $g_{\text{eff}} = g - a$, decreasing frequency (oscillates slower).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [approximation-vs-exact, length-change]
- **Source:** lesson notes

**Front:** Why must you use the exact square root ratio rather than the differential approximation $\frac{1}{2}\frac{\Delta l}{l}$ when length changes by $21\%$?

**Hint:** Check the validity threshold of binomial/differential linear approximations.

**Solution:**
**Answer:** 
1. Linear differential approximations are accurate only for very small fractional changes (typically $\le 5\%$).
2. For large changes like $21\%$, higher-order terms become significant, causing the linear approximation ($10.5\\%$) to overestimate the true value ($10\\%$).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [horizontal-acceleration, vector-addition, misconceptions]
- **Source:** lesson notes

**Front:** A student calculates $g_{\text{eff}} = g + a$ for a truck accelerating forward horizontally. Why is this incorrect?

**Hint:** Check the relative orientation of vertical gravity and horizontal acceleration vectors.

**Solution:**
**Answer:** 
1. **Incorrect.** Gravity acts vertically downward and horizontal acceleration acts perpendicular to it.
2. They cannot be algebraically added; they must be combined geometrically as vector components: $g_{\text{eff}} = \sqrt{g^2 + a^2}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [large-change-trap, binomial-approximation]
- **Source:** lesson notes

**Front:** A student applies $\Delta T / T = \frac{1}{2} \times 21\% = 10.5\%$ for a $21\%$ increase in length. What conceptual error did they make?

**Hint:** Check if $21\%$ qualifies as a small differential increment.

**Solution:**
**Answer:** 
1. The student applied the small-change differential formula to a large finite change.
2. For large changes, finite ratio $\sqrt{1.21} = 1.1$ must be used instead of linear approximation.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [free-body-diagram, forces, resolution]
- **Source:** lesson notes
- **Asset:** assets/pendulum-forces.webp

**Front:** In the free-body diagram of a simple pendulum bob, how is the weight $mg$ resolved relative to the string direction?

**Hint:** Look at radial tension components and tangential restoring components.

**Solution:**
**Answer:** 
1. Resolved into $mg\cos\theta$ along the string (balanced by tension).
2. Resolved into $mg\sin\theta$ perpendicular to the string (acting tangentially as the restoring force toward equilibrium).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, accelerating-lift, time-period]
- **Source:** quiz question 5

**Front:** A simple pendulum has time period $T$ in a stationary lift. What upward acceleration must the lift possess for the time period to become $T/3$?

**Hint:** Set up the ratio $T' / T = \sqrt{g / (g + a)} = 1/3$ and solve for $a$.

**Solution:**
**Answer:** 
1. $\frac{T}{3} = 2\pi\sqrt{\frac{l}{g + a}} \implies \frac{1}{3} = \sqrt{\frac{g}{g + a}}$.
2. Squaring both sides gives $\frac{1}{9} = \frac{g}{g + a} \implies g + a = 9g \implies a = 8g$.

