---
deckId: "jee-physics-thermal-properties-of-matter-pendulums-scales-and-thermal-stress-deck-01"
lessonId: "jee-physics-thermal-properties-of-matter-pendulums-scales-and-thermal-stress"
title: "Pendulum Clocks, Metallic Scales, Thermal Stress, and Bimetallic Strips"
subject: "Physics"
chapter: "Thermal Properties of Matter"
description: "Flashcard deck covering pendulum clock time drift, thermal expansion of metallic scales, thermal stress in constrained rods, and bimetallic strip curvature for JEE Physics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** pendulum-clocks, time-period, seconds-pendulum
- **Source:** Pendulum Clocks and Thermal Expansion

**Front:** What defines a seconds pendulum in mechanical clockwork systems?
**Hint:** Consider the duration of a complete oscillation and how it relates to the second hand.
**Solution:**
**Answer:** A seconds pendulum is a simple pendulum whose time period for one complete oscillation is exactly $2\text{ seconds}$ (each single swing takes $1\text{ s}$).

## Card 2
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** simple-pendulum, oscillation, length-temperature
- **Source:** Pendulum Clocks and Thermal Expansion
- **Asset:** assets/simple-pendulum.webp

**Front:** What physical parameter of a simple pendulum directly changes with temperature to alter its time period?
**Hint:** Look at the pivot, the bob, and the connecting medium between them in the diagram.
**Solution:**
**Answer:** The effective length $L$ of the pendulum rod changes due to thermal expansion or contraction when the ambient temperature varies.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** pendulum-clocks, time-period, thermal-expansion
- **Source:** Pendulum Clocks and Thermal Expansion

**Front:** Write the formula relating the new time period $T'$ of a pendulum at temperature $\theta$ to its original time period $T$ at calibration temperature $\theta_0$.
**Hint:** Express length $L'$ in terms of $\alpha$ and substitute into the time period square root expression.
**Solution:**
**Answer:** $T' = T \sqrt{1 + \alpha \Delta\theta} \approx T \left(1 + \frac{1}{2}\alpha \Delta\theta\right)$, where $\Delta\theta = \theta - \theta_0$ and $\alpha$ is the linear expansion coefficient.

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** pendulum-clocks, time-drift, binomial-approximation
- **Source:** Pendulum Clocks and Thermal Expansion

**Front:** Derive the fractional change in time period $\frac{T' - T}{T}$ of a pendulum rod when subjected to a small temperature change $\Delta\theta$.
**Hint:** Start from $T' = 2\pi\sqrt{L'/g}$, divide by $T = 2\pi\sqrt{L/g}$, and apply the binomial theorem $(1+x)^{1/2} \approx 1 + \frac{1}{2}x$.
**Solution:**
**Answer:** 
1. Ratio of periods: $\frac{T'}{T} = \sqrt{\frac{L'}{L}} = \sqrt{1 + \alpha \Delta\theta} = (1 + \alpha \Delta\theta)^{1/2}$.
2. Using binomial expansion for small $\alpha \Delta\theta$: $\frac{T'}	{T} \approx 1 + \frac{1}{2}\alpha \Delta\theta$.
3. Subtracting $1$ yields the fractional change: $\frac{T' - T}{T} = \frac{1}{2}\alpha \Delta\theta$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** pendulum-clocks, time-loss, temperature-rise
- **Source:** Pendulum Clocks and Thermal Expansion

**Front:** If a pendulum clock is calibrated at $20^\circ\text{C}$ and the temperature rises to $40^\circ\text{C}$, does the clock run fast or slow, and why?
**Hint:** Consider whether the rod expands or contracts, and how that affects the time taken per tick.
**Solution:**
**Answer:** 
1. When temperature rises, the metal rod expands ($L$ increases).
2. A longer rod increases the time period $T$, making each oscillation take longer than $2\text{ s}$.
3. Consequently, fewer oscillations are completed per hour, so the clock goes slow and loses time.

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** metallic-scales, calibration-temperature, length-measurement
- **Source:** Measurement of Length by a Metallic Scale

**Front:** What does the calibration temperature $\theta_1$ of a metallic scale signify regarding its markings?
**Hint:** Think about when the scale markings are precisely accurate for absolute distance measurement.
**Solution:**
**Answer:** The calibration temperature $\theta_1$ is the temperature at which the distance between the scale markings matches true standard units (e.g., exact centimeters or millimeters).

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** metallic-scales, true-length, scale-expansion
- **Source:** Measurement of Length by a Metallic Scale

**Front:** Write the formula for the true length of an object measured with a metallic scale (calibrated at $\theta_0$) when the scale is at operating temperature $\theta$.
**Hint:** Account for the thermal expansion of the scale intervals between markings.
**Solution:**
**Answer:** $\text{True measurement} = \text{Scale reading} \times [1 + \alpha_s(\theta - \theta_0)]$, where $\alpha_s$ is the coefficient of linear expansion of the scale.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** metallic-scales, thermal-expansion, measured-value
- **Source:** Measurement of Length by a Metallic Scale

**Front:** Compare how the measured value $MV$ behaves when both an object and a metallic scale expand, depending on whether $\alpha_0 > \alpha_s$ or $\alpha_0 < \alpha_s$.
**Hint:** Consider which expands more: the physical object being measured or the grading intervals on the ruler.
**Solution:**
**Answer:** 
1. If $\alpha_0 > \alpha_s$, the object expands more than the scale, so the measured value exceeds the true baseline length $\ell_1$.
2. If $\alpha_0 < \alpha_s$, the scale expands more than the object, so the measured value is less than $\ell_1$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** metallic-scales, glass-rod, zinc-scale
- **Source:** Measurement of Length by a Metallic Scale

**Front:** A glass rod measured with a zinc scale at $30^\circ\text{C}$ reads $100\text{ cm}$. If the scale is accurate at $0^\circ\text{C}$, what is the expanded scale spacing at $30^\circ\text{C}$? ($\alpha_{\text{zinc}} = 26 \times 10^{-6}\ ^\circ\text{C}^{-1}$)
**Hint:** Apply the linear expansion formula directly to the $100\text{ cm}$ scale length.
**Solution:**
**Answer:** 
1. Identify scale reading $\ell_{\text{read}} = 100\text{ cm}$, $\Delta\theta = 30^\circ\text{C}$, $\alpha_s = 26 \times 10^{-6}\ ^\circ\text{C}^{-1}$.
2. Compute true length: $L_{\text{true}} = 100 \times (1 + 26 \times 10^{-6} \times 30)$.
3. Evaluate: $L_{\text{true}} = 100 \times (1 + 0.00078) = 100.078\text{ cm}$.

## Card 10
- **Type:** trap
- **Difficulty:** medium
- **Tags:** metallic-scales, common-mistakes, scale-reading
- **Source:** Measurement of Length by a Metallic Scale

**Front:** Why is it a mistake to assume that a metal ruler expands on a hot day and therefore gives a reading larger than the actual length of an object?
**Hint:** Think about what happens to the distance between consecutive tick marks on a ruler when heated.
**Solution:**
**Answer:** 
1. When a metal ruler is heated, the tick marks spread farther apart.
2. Because each unit division is physically longer, fewer divisions span the object.
3. Thus, the scale reading is actually **smaller** than the true length, not larger.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** thermal-stress, constrained-rods, mechanical-strains
- **Source:** Thermal Stress and Strain in Constrained Rods

**Front:** Under what physical condition does a metal rod experience thermal stress and thermal strain when its temperature changes?
**Hint:** Contrast a rod resting freely on a bench with one wedged tightly between immovable barriers.
**Solution:**
**Answer:** Thermal stress and strain arise only when the rod is **constrained** (prevented from freely expanding or contracting) by rigid boundaries or external clamps.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** thermal-stress, youngs-modulus, force
- **Source:** Thermal Stress and Strain in Constrained Rods

**Front:** Write the formulas for thermal stress and the compressive force $F$ exerted on rigid walls by a constrained rod of cross-sectional area $A$ and Young's modulus $Y$ heated by $\Delta T$.
**Hint:** Combine thermal strain $\alpha \Delta T$ with Hooke's law $Y = \frac{\text{Stress}}{\text{Strain}}$.
**Solution:**
**Answer:** 
1. Thermal stress = $Y \alpha \Delta T$.
2. Compressive force $F = Y A \alpha \Delta T$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** thermal-stress, strain-derivation, constrained-rod
- **Source:** Thermal Stress and Strain in Constrained Rods

**Front:** Derive the thermal strain magnitude for a rod of length $\ell_0$ fixed between rigid walls when its temperature is increased by $\Delta T$.
**Hint:** Compare the actual constrained length $\ell_0$ with the natural unconstrained length $\ell_0(1 + \alpha \Delta T)$ using the strain definition.
**Solution:**
**Answer:** 
1. Natural length at new temperature: $L_{\text{nat}} = \ell_0(1 + \alpha \Delta T)$. Actual constrained length: $L_{\text{act}} = \ell_0$.
2. Strain definition: $\text{Strain} = \frac{L_{\text{act}} - L_{\text{nat}}}{L_{\text{nat}}} = \frac{\ell_0 - \ell_0(1 + \alpha \Delta T)}{\ell_0(1 + \alpha \Delta T)}$.
3. For $\alpha \Delta T \ll 1$, denominator $\approx 1$, yielding magnitude $\text{Strain} = \alpha \Delta T$ (compressive).

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** composite-rods, interface-shift, thermal-stress
- **Source:** Thermal Stress and Strain in Constrained Rods

**Front:** Write the formula for the interface shift $x$ of two rods (parameters $Y_1, \alpha_1, L_1$ and $Y_2, \alpha_2, L_2$, equal area $A$) joined end-to-end between rigid walls when heated by $\Delta T$.
**Hint:** Equate the compressive forces $F_1 = F_2$ at the moving interface.
**Solution:**
**Answer:** 
$$x = \frac{(Y_1 \alpha_1 - Y_2 \alpha_2)\Delta T}{\frac{Y_1}{L_1} + \frac{Y_2}{L_2}}$$

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** thermal-stress, free-expansion, common-mistakes
- **Source:** Thermal Stress and Strain in Constrained Rods

**Front:** Why is it incorrect to calculate thermal stress using $Y \alpha \Delta T$ for a metal rod that is firmly clamped at only one end while the other end is completely free?
**Hint:** Consider whether any restoring force or boundary reaction develops at the free end.
**Solution:**
**Answer:** 
1. A rod with one free end expands unimpeded to its natural length.
2. Since no external constraint resists the expansion, internal thermal stress and thermal strain remain exactly zero.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** bimetallic-strips, differential-expansion, thermostat
- **Source:** The Bimetallic Strip
- **Asset:** assets/bimetallic-strip.webp

**Front:** How does a bimetallic strip utilize differential thermal expansion to function as a temperature switch in electric irons?
**Hint:** Examine how two metals with different expansion coefficients respond to heating in the diagram.
**Solution:**
**Answer:** 
1. The strip consists of two bonded metals (e.g., brass and steel) with unequal expansion coefficients.
2. When heated, the strip bends toward the metal with the smaller $\alpha$.
3. This mechanical bending movement opens or closes electrical contact points to regulate temperature automatically.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** bimetallic-strips, brass-steel, thermal-expansion-coefficients
- **Source:** The Bimetallic Strip

**Front:** Compare the behavior of brass ($\alpha_1 = 19 \times 10^{-6}\ ^\circ\text{C}^{-1}$) versus steel ($\alpha_2 = 12 \times 10^{-6}\ ^\circ\text{C}^{-1}$) when a bimetallic strip is heated.
**Hint:** Determine which metal expands more and where it must be positioned in the bending arc.
**Solution:**
**Answer:** 
1. Brass has a higher linear expansion coefficient than steel, so it expands more for the exact same temperature rise.
2. Consequently, upon heating, brass forms the outer side of the curved arc (larger radius), while steel forms the inner side.

## Card 18
- **Type:** formula
- **Difficulty:** hard
- **Tags:** bimetallic-strips, radius-of-curvature, formula
- **Source:** The Bimetallic Strip

**Front:** Write the approximate formula for the mean radius of curvature $R$ of a bimetallic strip of thickness/separation $d$ heated by $\Delta\theta$.
**Hint:** Equate the expanded arc lengths of the outer and inner metallic layers.
**Solution:**
**Answer:** 
$$R \approx \frac{d}{(\alpha_1 - \alpha_2)\Delta\theta}$$

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** bimetallic-strips, cooling-behaviour, bending-direction
- **Source:** The Bimetallic Strip

**Front:** In which direction does a bimetallic strip bend when it is **cooled** below its reference temperature, and which metal ends up on the outer side?
**Hint:** Think about contraction rates during cooling compared to expansion rates during heating.
**Solution:**
**Answer:** 
1. On cooling, both metals contract, but the metal with the larger $\alpha$ (brass) contracts more than steel.
2. Therefore, brass shrinks more and moves to the inner side of the arc, leaving **steel** on the outer side.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** chapter-review, thermal-expansion, comprehensive-check
- **Source:** Chapter Review and Summary

**Front:** A pendulum clock with an iron rod keeps correct time at $20^\circ\text{C}$. If the temperature increases to $40^\circ\text{C}$, does the clock gain or lose time, and approximately what factor determines the fractional change per second?
**Hint:** Recall the time period temperature derivative and the sign of $\Delta\theta$.
**Solution:**
**Answer:** 
1. The clock **loses time** (goes slow) because the rod expands ($T'$ increases).
2. The fractional change per second is determined by the factor $\frac{1}{2}\alpha \Delta\theta$.
