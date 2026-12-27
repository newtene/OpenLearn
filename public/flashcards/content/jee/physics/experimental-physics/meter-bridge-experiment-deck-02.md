---
deckId: "jee-physics-experimental-physics-meter-bridge-experiment-deck-02"
lessonId: "jee-physics-experimental-physics-meter-bridge-experiment"
title: "Meter Bridge Experiment: Specific Resistance, Error Analysis & Precautions"
subject: "Physics"
chapter: "Experimental Physics"
description: "Advanced flashcards covering resistivity calculations, screw gauge measurements, error propagation, fractional error minimization, and experimental precautions."
cardCount: 20
---

## Card 1
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [resistivity, specific-resistance, formula]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Write the formula for the specific resistance (resistivity $\rho$) of a test wire of length $L$, radius $r$, and resistance $X$.
**Hint:** Connect resistance $X = \rho \frac{L}{A}$ where cross-sectional area $A = \pi r^2$.
**Solution:**
**Answer:** 
1. Starting from resistance definition $X = \rho \frac{L}{\pi r^2}$.
2. Rearranging for resistivity $\rho$:
$$ \rho = \frac{X(\pi r^2)}{L} $$
3. Units are $\Omega\text{-m}$ when $X$ is in ohms, $r$ and $L$ in meters.

## Card 2
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [screw-gauge, micrometer, diagram]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

## Asset: assets/micrometer-parts.webp
- **Asset:** assets/micrometer-parts.webp
**Front:** Identify the main functional components of a micrometer screw gauge shown in assets/micrometer-parts.webp used for measuring test wire diameter.
**Hint:** Name the frame, anvil, spindle, sleeve (pitch scale), thimble (head scale), and ratchet stop.
**Solution:**
**Answer:** 
1. **U-shaped frame:** Holds anvil and movable spindle rigidly.
2. **Sleeve / Pitch scale:** Bears the linear main scale markings.
3. **Thimble / Circular scale:** Rotates around the sleeve with circular divisions.
4. **Ratchet stop:** Ensures uniform clamping pressure without crushing the wire.

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [error-analysis, error-propagation, resistivity]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Derive the maximum fractional error formula $\frac{\delta \rho}{\rho}$ for specific resistance in terms of the fractional errors in resistance $X$, length $L$, and radius $r$.
**Hint:** Take natural logarithms or relative differentials of $\rho = \frac{X \pi r^2}{L}$.
**Solution:**
**Answer:** 
1. Taking $\ln \rho = \ln X + 2\ln r - \ln L + \ln \pi$.
2. Differentiating and taking maximum absolute errors:
$$ \frac{\delta \rho}{\rho} = \frac{\delta X}{X} + \frac{2\delta r}{r} + \frac{\delta L}{L} $$
3. Replacing $\frac{\delta X}{X}$ with $\frac{\delta P}{P}$ gives the operational error relation.

## Card 4
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [error-analysis, radius-error, common-mistakes]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why does the fractional error in radius $\frac{\delta r}{r}$ carry a multiplier of $2$ in the specific resistance error equation $\frac{\delta \rho}{\rho} = \frac{2\delta r}{r} + \frac{\delta L}{L} + \frac{\delta P}{P}$?
**Hint:** How does cross-sectional area $A$ depend on radius $r$?
**Solution:**
**Answer:** 
1. The cross-sectional area of the wire is $A = \pi r^2$.
2. When taking differentials or fractional errors of powers, $\frac{\delta A}{A} = 2\frac{\delta r}{r}$.
3. Because resistivity depends directly on $A$ (and thus $r^2$), any fractional uncertainty in radius is doubled in the resulting specific resistance uncertainty.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [experimental-procedure, wire-measurement, diameter]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why must the diameter of cord/wire be measured in **two mutually perpendicular directions** at multiple points using a screw gauge?
**Hint:** Consider manufacturing imperfections in drawn wires (non-circular cross-section).
**Solution:**
**Answer:** 
1. Drawn metal wires are rarely perfectly cylindrical; their cross-section can be slightly elliptical.
2. Measuring in two mutually perpendicular directions at the same spot and taking their average accounts for this ellipticity.
3. This ensures an accurate mean radius $r$ for the $\pi r^2$ area calculation.

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [least-count, meter-scale, errors]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** What is the typical least count of the meter scale fixed alongside the meter bridge wire, and how does it limit length measurement?
**Hint:** Smallest division on standard laboratory meter scales is $1\text{ mm} = 0.1\text{ cm}$.
**Solution:**
**Answer:** 
1. The least count of a standard meter scale is $1\text{ mm} = 0.1\text{ cm}$.
2. This dictates the maximum precision $\delta l = 0.1\text{ cm}$ for balancing length readings, directly influencing fractional length error $\frac{\delta l}{l}$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [error-minimization, balancing-length, midpoint]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Prove mathematically why the fractional error in measured resistance $\frac{\delta P}{P}$ is minimized when the balance point is at the midpoint ($50\text{ cm}$).
**Hint:** Minimize $f(l_1') = \frac{\delta l}{l_1'} + \frac{\delta l}{100 - l_1'}$ with respect to $l_1'$.
**Solution:**
**Answer:** 
1. Fractional error $\frac{\delta P}{P} = \frac{\delta l}{l_1'} + \frac{\delta l}{100 - l_1'}$ (assuming $\delta l_1' = \delta l_2' = \delta l$).
2. Differentiating with respect to $l_1'$ and setting equal to zero:
$$ -\frac{\delta l}{(l_1')^2} + \frac{\delta l}{(100 - l_1')^2} = 0 $$
3. This implies $(l_1')^2 = (100 - l_1')^2$, leading to $l_1' = 50\text{ cm}$. Second derivative confirms a local minimum.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bridge-design, null-point, range]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why do laboratory instructions recommend keeping the meter bridge balance point specifically between **$30\text{ cm}$ and $70\text{ cm}$** rather than strictly demanding exactly $50.0\text{ cm}$?
**Hint:** Achieving exact $50.0\text{ cm}$ with fixed resistance box steps is practically difficult.
**Solution:**
**Answer:** 
1. Resistance boxes provide discrete resistance steps (e.g., $1\ \Omega, 2\ \Omega$), making it hard to hit an exact $50.0\text{ cm}$ null point.
2. The error function $\frac{1}{l} + \frac{1}{100-l}$ is very flat and nearly minimal across the $30\text{ cm}$ to $70\text{ cm}$ range.
3. Operating within this range keeps fractional errors very close to the theoretical minimum without requiring fractional resistance boxes.

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [backlash-error, screw-gauge, precautions]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** What is **backlash error** in a screw gauge, and how can an experimenter avoid it when measuring wire diameter?
**Hint:** Play in the screw threads when reversing direction of rotation.
**Solution:**
**Answer:** 
1. Backlash error occurs due to wear in screw threads, causing the thimble to move without advancing the spindle if rotation direction is reversed.
2. It is avoided by **always rotating the thimble in the same direction** (using the ratchet) while clamping the wire.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-example, resistance-calculation, numerical]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** In a meter bridge experiment, $R = 6\ \Omega$ is in the left gap and unknown $X$ is in the right gap. The null point is at $l = 40\text{ cm}$. Calculate $X$.
**Hint:** Use $X = R\left(\frac{100 - l}{l}\right)$.
**Solution:**
**Answer:** 
1. Given $R = 6\ \Omega$, left length $l = 40\text{ cm}$, right length $100 - 40 = 60\text{ cm}$.
2. Substituting into the formula:
$$ X = 6 \times \left(\frac{60}{40}\right) = 6 \times 1.5 = 9\ \Omega $$
3. The unknown resistance is $9\ \Omega$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, resistivity, numerical]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** A wire of length $L = 1.0\text{ m}$ and radius $r = 0.50\text{ mm}$ gives $X = 6\ \Omega$. Calculate its specific resistance $\rho$.
**Hint:** Convert $r$ to meters before computing $\rho = \frac{X \pi r^2}{L}$.
**Solution:**
**Answer:** 
1. Radius $r = 0.50\text{ mm} = 5.0 \times 10^{-4}\text{ m}$.
2. Substituting values into $\rho = \frac{X \pi r^2}{L}$:
$$ \rho = \frac{6 \times 3.1416 \times (5.0 \times 10^{-4})^2}{1.0} $$
3. Evaluating gives $\rho \approx 4.71 \times 10^{-6}\ \Omega\text{-m}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-example, end-corrections, numerical]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** With $P_1 = 2\ \Omega$ (left) and $Q_1 = 8\ \Omega$ (right), null point is $l_1 = 19\text{ cm}$. When interchanged, null point is $l_2 = 79\text{ cm}$. Find end correction $\alpha$.
**Hint:** Set up $\frac{2}{8} = \frac{19 + \alpha}{81 + \beta}$ and $\frac{8}{2} = \frac{79 + \alpha}{21 + \beta}$.
**Solution:**
**Answer:** 
1. First equation: $81 + \beta = 4(19 + \alpha) \implies 4\alpha - \beta = 5$.
2. Second equation: $21 + \beta = \frac{1}{4}(79 + \alpha) \implies \alpha - 4\beta = -5$.
3. Solving the linear system yields $\alpha = \frac{5}{3}\text{ cm} \approx 1.67\text{ cm}$.

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [systematic-errors, thermal-effect, meter-bridge]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** List three major systematic errors that affect meter bridge resistance measurements.
**Hint:** Think about heating effects, end/stray contact resistances, and wire non-uniformity.
**Solution:**
**Answer:** 
1. **Heating effect:** Joule heating of the wire altering its resistance during prolonged current flow.
2. **End corrections & stray resistances:** Unaccounted contact resistance at copper strip joints and zero-error of the meter scale ends.
3. **Wire non-uniformity:** Minor spatial variations in cross-sectional area along the $1\text{ m}$ constantan wire.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [precautions, electrical-connections, meter-bridge]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why is it necessary to clean the ends of connecting wires and copper strip terminals with sandpaper before making circuit connections?
**Hint:** Oxide films on metal surfaces act as high-resistance barriers.
**Solution:**
**Answer:** 
1. Metal terminals and copper wires form thin insulating oxide or tarnish layers when exposed to air.
2. These oxide layers introduce variable contact resistance.
3. Rubbing with sandpaper removes tarnish, ensuring clean, low-resistance metallic contact.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [galvanometer, protection, precautions]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why is a high resistance or protective shunt sometimes recommended initially in series with the galvanometer when exploring for the null point?
**Hint:** Protecting sensitive galvanometer movements from massive initial current surges.
**Solution:**
**Answer:** 
1. When the bridge is far from balanced, large currents can surge through the galvanometer, bending the pointer or burning out the coil.
2. A protective high resistance limits initial current during rough searching, and is bypassed once the approximate null region is located.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [sensitivity, bridge-arms, comparison]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** How does the sensitivity of a meter bridge differ when the balance point is near the ends ($10\text{ cm}$) versus near the center ($50\text{ cm}$)?
**Hint:** Consider resistance ratio changes per unit cm displacement of the jockey.
**Solution:**
**Answer:** 
1. Near the ends ($10\text{ cm}$), a $1\text{ cm}$ shift represents a large fractional change in length ratio ($1/9$ vs $2/8$), causing large galvanometer deflections but higher percentage measurement error.
2. Near the center ($50\text{ cm}$), the ratio is $1:1$, providing balanced arm currents and optimal measurement precision with minimal random error propagation.

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [units, resistivity, dimensions]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** What are the SI units and dimensional formula of specific resistance (resistivity $\rho$)?
**Hint:** Derived from $\rho = \frac{RA}{L}$.
**Solution:**
**Answer:** 
1. **SI Unit:** Ohm-meter ($\Omega\text{-m}$).
2. **Dimensional Formula:** $[M^1 L^3 T^{-3} A^{-2}]$, derived from $[\Omega] \cdot [\text{m}] = ([M L^2 T^{-3} A^{-2}]) \cdot [\text{m}]$.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [temperature-coefficient, constantan, alloy-properties]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Why would using a pure metal wire like copper instead of constantan ruin the precision of a meter bridge experiment?
**Hint:** High temperature coefficient of resistance in pure metals.
**Solution:**
**Answer:** 
1. Pure copper has a high positive temperature coefficient of resistance ($\alpha \approx 4 \times 10^{-3}\ \text{K}^{-1}$).
2. Even slight current heating rapidly shifts its resistance, making the balance point drift continuously across the scale and rendering readings unstable.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [meter-bridge, post-office-box, comparison]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.md

**Front:** Under what laboratory circumstances is a Post Office Box preferred over a Meter Bridge for measuring resistance?
**Hint:** High-precision industrial or multi-decade resistance measurements without slide-wire wear.
**Solution:**
**Answer:** 
1. A Post Office Box is compact, portable, and less prone to slide-wire wear or calibration errors due to physical scratches.
2. It is preferred for precise resistance measurements in professional or advanced laboratories where robust decade plug boxes are advantageous.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-card, self-test, review]
- **Source:** public/openlearn/content/jee/physics/experimental-physics/meter-bridge-experiment.quiz.json

**Front:** Known resistances $P_1 = 2\ \Omega$ and $Q_1 = 6\ \Omega$ are placed in left and right gaps, giving null at $l_1 = 24\text{ cm}$. When interchanged, null is at $l_2 = 76\text{ cm}$. What are end corrections $\alpha$ and $\beta$? (Rephrased from quiz question mbr-5)
**Hint:** Set up $\frac{2}{6} = \frac{24 + \alpha}{100 - 24 + \beta}$ and $\frac{6}{2} = \frac{76 + \alpha}{100 - 76 + \beta}$.
**Solution:**
**Answer:** 
1. First equation: $\frac{1}{3} = \frac{24 + \alpha}{76 + \beta} \implies 76 + \beta = 72 + 3\alpha \implies 3\alpha - \beta = 4$.
2. Second equation: $3 = \frac{76 + \alpha}{24 + \beta} \implies 72 + 3\beta = 76 + \alpha \implies \alpha - 3\beta = -4$.
3. Solving gives $\alpha = 2\text{ cm}$ and $\beta = 2\text{ cm}$.
