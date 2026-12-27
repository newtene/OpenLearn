---
deckId: "jee-physics-waves-and-sound-velocity-of-transverse-waves-on-a-stretched-string-deck-01"
lessonId: "jee-physics-waves-and-sound-velocity-of-transverse-waves-on-a-stretched-string"
title: "Velocity of Transverse Waves on a Stretched String Deck 1"
subject: "Physics"
chapter: "Waves and Sound"
description: "Comprehensive flashcards covering definition of transverse waves, tension, linear mass density, derivation of wave speed formula, pulley and incline mechanics, submerged hanging weights, and hanging rope travel times."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [transverse-waves, string-waves, fundamentals]
- **Source:** lesson-notes

**Front:** What physical condition is absolutely required for a transverse mechanical wave to propagate along a string or wire, and what happens if this condition is violated?

**Hint:** Think about what force pulls displaced particles back toward their straight equilibrium line.

**Solution:**
**Answer:** The string must be under **tension** ($T$). If tension drops to zero ($T = 0$), there is no restoring force to pull displaced segments back to equilibrium, so the wave speed drops to zero and no transverse wave can propagate.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-mass-density, inertia, string-properties]
- **Source:** lesson-notes

**Front:** Define linear mass density ($\mu$) of a string, state its standard SI unit, and explain qualitatively how it affects transverse wave speed.

**Hint:** Think about mass per unit length and how inertia resists rapid acceleration.

**Solution:**
**Answer:** 
1. Linear mass density is defined as mass per unit length: $\mu = \frac{M}{L}$, measured in $\text{kg/m}$.
2. It measures the inertia of the string. A higher $\mu$ (heavier string) increases resistance to acceleration, slowing down the transverse wave.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, wave-speed, tension, mass-density]
- **Source:** lesson-notes

**Front:** State the fundamental formula for the speed $v$ of a transverse wave on a stretched string, and identify every symbol along with its SI unit.

**Hint:** Combine the restoring effect of tension and the inertial effect of linear mass density in a square root.

**Solution:**
**Answer:**
The wave speed formula is:
$$v = \sqrt{\frac{T}{\mu}}$$
- $v$: transverse wave speed ($\text{m/s}$)
- $T$: tension in the string ($\text{N}$ or $\text{kg}\cdot\text{m/s}^2$)
- $\mu$: linear mass density ($\text{kg/m}$)

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, pulse-frame, centripetal-force, small-angle-approximation]
- **Source:** lesson-notes

**Front:** In deriving $v = \sqrt{\frac{T}{\mu}}$ by moving alongside the pulse, what happens to the horizontal components of tension at the two ends of a small arc element?

**Hint:** Resolve the tangential tension forces $T$ at both ends of the curved arc segment into components.

**Solution:**
**Answer:**
1. At the left end, tension pulls downward and to the left at angle $\Delta\theta$; at the right end, it pulls downward and to the right at angle $\Delta\theta$.
2. The horizontal components are $T\cos(\Delta\theta)$ to the left and $T\cos(\Delta\theta)$ to the right.
3. Because they point in opposite directions, **they cancel each other out completely**.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, radial-force, arc-segment, newtons-second-law]
- **Source:** lesson-notes

**Front:** How do the radial (inward) components of tension combine on a small circular arc element of angle $2\Delta\theta$ in the pulse frame, and what net force do they produce?

**Hint:** Sum the vertical components of tension pointing toward the center of curvature.

**Solution:**
**Answer:**
1. Each end contributes an inward radial component of magnitude $T\sin(\Delta\theta)$.
2. Adding both ends gives the net restoring force directed toward the center of curvature: $F = 2T\sin(\Delta\theta)$.
3. Using the small-angle approximation $\sin(\Delta\theta) \approx \Delta\theta$ and arc length relation $\Delta l = 2R\Delta\theta$, we get $F \approx \frac{T\Delta l}{R}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, wave-speed-formula, centripetal-acceleration]
- **Source:** lesson-notes

**Front:** Complete the final step of the pulse-frame derivation by equating the net radial restoring force on the arc element to its centripetal force. Show how $\Delta l$ and $R$ cancel out.

**Hint:** Apply Newton's second law $F = (\Delta m) a_c$ where $\Delta m = \mu\Delta l$ and $a_c = \frac{v^2}{R}$.

**Solution:**
**Answer:**
1. Radial force: $\frac{T\Delta l}{R} = (\mu\Delta l)\frac{v^2}{R}$.
2. Canceling $\Delta l$ and $R$ from both sides yields $\frac{T}{\mu} = v^2$.
3. Taking the square root gives $v = \sqrt{\frac{T}{\mu}}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tension-scaling, wave-speed, proportionality]
- **Source:** lesson-notes

**Front:** If the tension in a stretched string is quadrupled while its linear mass density is kept constant, by what factor does the transverse wave speed change?

**Hint:** Use the proportionality $v \propto \sqrt{T}$.

**Solution:**
**Answer:**
1. The wave speed formula is $v = \sqrt{\frac{T}{\mu}}$.
2. If $T$ becomes $4T$ and $\mu$ is constant, $v_{\text{new}} = \sqrt{\frac{4T}{\mu}} = 2\sqrt{\frac{T}{\mu}} = 2v$.
3. The wave speed **doubles** (increases by a factor of $2$).

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mass-density-scaling, wave-speed, inverse-proportionality]
- **Source:** lesson-notes

**Front:** A string's linear mass density is decreased to one-fourth of its original value while maintaining the exact same tension. How does the transverse wave speed change?

**Hint:** Use $v \propto \frac{1}{\sqrt{\mu}}$.

**Solution:**
**Answer:**
1. The wave speed formula is $v = \sqrt{\frac{T}{\mu}}$.
2. Replacing $\mu$ with $\frac{\mu}{4}$ gives $v_{\text{new}} = \sqrt{\frac{T}{\mu/4}} = \sqrt{\frac{4T}{\mu}} = 2v$.
3. The wave speed **doubles** (increases by a factor of $2$).

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [scaling, combined-changes, tension-and-mass]
- **Source:** lesson-notes

**Front:** If the tension in a stretched string is doubled and its linear mass density is simultaneously halved, what is the net factor by which the transverse wave speed changes?

**Hint:** Substitute $2T$ and $\frac{\mu}{2}$ into $v = \sqrt{\frac{T}{\mu}}$.

**Solution:**
**Answer:**
1. Wave speed expression: $v' = \sqrt{\frac{2T}{\mu/2}}$.
2. Simplify the fraction inside the square root: $\frac{2T}{\mu/2} = \frac{4T}{\mu}$.
3. Taking the square root gives $v' = 2\sqrt{\frac{T}{\mu}} = 2v$. The speed **doubles**.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [submerged-weight, buoyant-force, tension-reduction]
- **Source:** lesson-notes

**Front:** A wire fixed at both ends carries a hanging weight of density $\rho$. When the weight is submerged in a liquid of density $\sigma = \frac{5}{9}\rho$, how does the fundamental frequency change, assuming string length and mass density remain unchanged?

**Hint:** Use effective gravity $g' = g\left(1 - \frac{\sigma}{\rho}\right)$ and note $f \propto \sqrt{T}$.

**Solution:**
**Answer:**
1. Submerging reduces tension by the buoyant factor: $T' = Mg\left(1 - \frac{5}{9}\right) = \frac{4}{9}Mg$.
2. Since $f \propto v \propto \sqrt{T}$, the new frequency is $f' = f\sqrt{\frac{4}{9}} = \frac{2}{3}f$.
3. If initial $f = 750\text{ Hz}$, the new frequency is $\frac{2}{3} \times 750 = 500\text{ Hz}$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inclined-plane, pulley, tension-calculation]
- **Source:** lesson-notes

**Front:** A wire of linear mass density $9.8 \times 10^{-3}\text{ kg/m}$ passes over a frictionless pulley at the top of a $30^\circ$ incline. Mass $M_1$ rests on the incline and mass $M_2$ hangs vertically in equilibrium. If the wave speed is $100\text{ m/s}$, calculate the tension $T$ in the wire. ($g = 9.8\text{ m/s}^2$)

**Hint:** Use $T = v^2\mu$.

**Solution:**
**Answer:**
1. Formula relating tension to wave speed: $T = v^2\mu$.
2. Substitute $v = 100\text{ m/s}$ and $\mu = 9.8 \times 10^{-3}\text{ kg/m}$:
$$T = (100)^2 \times (9.8 \times 10^{-3}) = 10000 \times 9.8 \times 10^{-3} = 98\text{ N}$$
3. The tension in the wire is $98\text{ N}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inclined-plane, pulley, mass-calculation]
- **Source:** lesson-notes

**Front:** Continuing from Card 11 ($T = 98\text{ N}$, $30^\circ$ frictionless incline, $g = 9.8\text{ m/s}^2$), determine the values of hanging mass $M_2$ and inclined mass $M_1$.

**Hint:** Use vertical equilibrium for $M_2$ ($M_2 g = T$) and incline equilibrium for $M_1$ ($M_1 g \sin 30^\circ = T$).

**Solution:**
**Answer:**
1. Hanging mass: $M_2 = \frac{T}{g} = \frac{98}{9.8} = 10\text{ kg}$.
2. Incline mass: $M_1 g \sin 30^\circ = T \implies M_1 = \frac{98}{9.8 \times 0.5} = 20\text{ kg}$.
3. Thus, $M_1 = 20\text{ kg}$ and $M_2 = 10\text{ kg}$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [hanging-rope, variable-tension, wave-speed-profile]
- **Source:** lesson-notes

**Front:** Explain why the transverse wave speed is not constant along a heavy hanging rope fixed at the ceiling, and derive the expression for wave speed $v(x)$ at a distance $x$ from the lower free end.

**Hint:** Tension at distance $x$ supports only the weight of the rope segment below $x$.

**Solution:**
**Answer:**
1. Tension varies along the rope because each point supports the weight of the rope hanging beneath it.
2. For a rope of mass $M$ and length $L$, linear mass density is $\mu = \frac{M}{L}$.
3. Tension at height $x$ from the bottom: $T(x) = \left(\frac{M}{L}x\right)g$.
4. Wave speed: $v(x) = \sqrt{\frac{T(x)}{\mu}} = \sqrt{\frac{(M/L)xg}{M/L}} = \sqrt{gx}$.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [hanging-rope, travel-time, integration]
- **Source:** lesson-notes

**Front:** Derive the formula for the total time $t$ taken by a transverse wave to travel from the bottom to the top of a uniform hanging rope of length $L$.

**Hint:** Set $v(x) = \frac{dx}{dt} = \sqrt{gx}$ and integrate $dt = \frac{dx}{\sqrt{gx}}$ from $x = 0$ to $x = L$.

**Solution:**
**Answer:**
1. Differential time equation: $dt = \frac{dx}{\sqrt{gx}}$.
2. Integrate from $x = 0$ to $x = L$:
$$t = \frac{1}{\sqrt{g}} \int_0^L x^{-1/2} dx = \frac{1}{\sqrt{g}} \left[ 2x^{1/2} \right]_0^L = 2\sqrt{\frac{L}{g}}$$
3. Final result: $t = 2\sqrt{\frac{L}{g}}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hanging-rope, travel-time-calculation]
- **Source:** lesson-notes

**Front:** A uniform rope of length $2.45\text{ m}$ hangs vertically from a ceiling. Calculate the time taken by a transverse wave to travel the full length of the rope. ($g = 9.8\text{ m/s}^2$)

**Hint:** Use the formula $t = 2\sqrt{\frac{L}{g}}$.

**Solution:**
**Answer:**
1. Formula: $t = 2\sqrt{\frac{L}{g}}$.
2. Substitute $L = 2.45\text{ m}$ and $g = 9.8\text{ m/s}^2$:
$$t = 2\sqrt{\frac{2.45}{9.8}} = 2\sqrt{0.25} = 2 \times 0.5 = 1.0\text{ s}$$
3. The travel time is $1.0\text{ s}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [wave-speed, uniform-string-vs-hanging-rope]
- **Source:** lesson-notes

**Front:** Contrast how transverse wave speed behaves along a uniformly stretched horizontal string versus a heavy vertical hanging rope.

**Hint:** Consider whether tension depends on position along the string in each case.

**Solution:**
**Answer:**
1. **Horizontal uniform string:** Tension $T$ and linear mass density $\mu$ are uniform everywhere, so wave speed $v = \sqrt{\frac{T}{\mu}}$ is **constant** across the entire string.
2. **Hanging vertical rope:** Tension increases linearly from zero at the bottom to $Mg$ at the top ($T(x) = \mu gx$), so wave speed increases with height as $v(x) = \sqrt{gx}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, mass-vs-density, units]
- **Source:** lesson-notes

**Front:** Why is it incorrect to plug the total mass $M$ of a uniform string directly into the denominator of $v = \sqrt{\frac{T}{M}}$, and what is the correct procedure?

**Hint:** Check the dimensional units of $\frac{T}{M}$ versus $\frac{T}{\mu}$.

**Solution:**
**Answer:**
1. Tension $T$ has units of $\text{N}$ ($\text{kg}\cdot\text{m/s}^2$). Total mass $M$ has units of $\text{kg}$. Thus $\frac{T}{M}$ has units of $\text{m/s}^2$ (acceleration), whereas $v^2$ requires $\text{m}^2/\text{s}^2$.
2. **Correct procedure:** Always divide mass by length first to obtain linear mass density $\mu = \frac{M}{L}$ ($\text{kg/m}$) so that $\frac{T}{\mu}$ yields $\text{m}^2/\text{s}^2$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistake, hanging-rope, coordinate-system]
- **Source:** lesson-notes

**Front:** A student measures distance $x$ downward from the ceiling for a hanging rope and writes $T(x) = \frac{M}{L}xg$. Explain why this formula is incorrect and state the correct reference point.

**Hint:** What does tension at any point in a hanging rope physically support?

**Solution:**
**Answer:**
1. Tension at any point in a hanging rope supports the weight of the rope **suspended beneath it**, not above it.
2. Measuring downward from the ceiling gives the weight of the rope above point $x$, which corresponds to the tension near the ceiling, not at depth $x$.
3. **Correct procedure:** Measure $x$ upward from the **lower free end**, giving $T(x) = \left(\frac{M}{L}x\right)g$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [standing-waves, fundamental-mode, wavelength]
- **Source:** lesson-notes

**Front:** For a stretched string of length $L$ fixed firmly at both ends, what is the wavelength $\lambda$ of the transverse wave when vibrating in its fundamental (lowest frequency) standing wave mode?

**Hint:** Sketch the fundamental loop between two fixed nodes.

**Solution:**
**Answer:**
1. In the fundamental mode, the string forms a single loop of length $L$ between two fixed nodes at the ends.
2. The distance between adjacent nodes is half a wavelength: $\frac{\lambda}{2} = L$.
3. Therefore, the fundamental wavelength is **$\lambda = 2L$**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, wave-speed, tension-and-density]
- **Source:** lesson-notes

**Front:** A uniform wire of length $L$ and mass $M$ is stretched under a tension $T$. If both the tension and the mass density are doubled, what happens to the transverse wave speed $v$?

**Hint:** Substitute $2T$ and $2\mu$ into $v = \sqrt{\frac{T}{\mu}}$.

**Solution:**
**Answer:**
**Answer:** The transverse wave speed **remains unchanged** ($v' = v$).
1. Initial speed: $v = \sqrt{\frac{T}{\mu}}$.
2. When both tension and linear mass density are doubled: $v' = \sqrt{\frac{2T}{2\mu}} = \sqrt{\frac{T}{\mu}} = v$.
3. The multiplying factors cancel out completely.

---
