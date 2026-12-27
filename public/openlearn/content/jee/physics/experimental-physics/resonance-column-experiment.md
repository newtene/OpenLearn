## Introduction

Have you ever blown across the top of a half-empty glass bottle and heard a clear, pure musical note? As you pour more water into the bottle, the pitch of that note rises. You are hearing **acoustic resonance**: the air column trapped inside the bottle naturally amplifies sound waves whose wavelength fits neatly inside its length.

In the physics laboratory, the **resonance column experiment** turns this everyday phenomenon into a precision instrument for measuring the **speed of sound in air** at room temperature. Instead of timing an echo over hundreds of metres, you trap a column of air above water in a vertical tube, excite it with a vibrating tuning fork of known frequency, and listen for the exact air-column lengths where the sound swells to maximum loudness. By comparing two consecutive resonance lengths, you can cancel out tricky boundary effects at the open mouth of the tube and calculate both the wavelength and the speed of sound.

**Prerequisites:** Before diving in, you should be comfortable with the basic wave relation $v = n\lambda$ (wave speed equals frequency times wavelength), the idea of standing waves with nodes (zero displacement) and antinodes (maximum displacement), and basic random-error propagation for differences.

---

## Speed of Sound: Golden Key Points

Before building the apparatus, let us establish what physically determines how fast sound travels through a medium. Sound is a mechanical longitudinal wave, so its speed depends on two competing properties of the medium: its **elasticity** (how strongly it resists deformation and springs back) and its **inertia** (its density).

Greater stiffness (elasticity) pushes particles back faster and increases speed, whereas greater density makes particles more sluggish and decreases speed. This physical balance gives rise to the core speed-of-sound formulas:

### Speed of Sound in Solids and Fluids

In a solid rod, the relevant elastic stiffness is Young's modulus $Y$, so the speed of sound is:

$$
v = \sqrt{\frac{Y}{\rho}}
$$

Here, $Y$ is Young's modulus of elasticity and $\rho$ is the density of the solid.

In a fluid (liquid or gas), which resists volume compression rather than stretching, Young's modulus is replaced by the bulk modulus of elasticity $B$:

$$
v = \sqrt{\frac{B}{\rho}}
$$

Here, $B$ is the bulk modulus of elasticity and $\rho$ is the density of the fluid.

### Newton's Isothermal Formula vs. Laplace's Adiabatic Formula

To apply $v = \sqrt{\frac{B}{\rho}}$ to air, we need the bulk modulus $B$ of a gas.

Newton assumed that compressions and rarefactions in a sound wave happen slowly enough for heat to flow and keep the temperature constant (**isothermal** conditions, $PV = \text{constant}$). Under isothermal conditions, $B = P$, which gives **Newton's formula**:

$$
v = \sqrt{\frac{P}{\rho}}
$$

However, sound oscillations in air are actually too rapid for heat to escape, so the process occurs without heat exchange (**adiabatic** conditions, $PV^{\gamma} = \text{constant}$). Laplace corrected Newton's assumption by using the adiabatic bulk modulus $B = \gamma P$, where $\gamma$ is the adiabatic index ($C_P / C_V$). This gives **Laplace's formula**:

$$
v = \sqrt{\frac{\gamma P}{\rho}}
$$

### Effect of Pressure, Density, and Temperature

At a constant temperature, the ratio $\frac{P}{\rho}$ for an ideal gas remains constant (by Boyle's law, if pressure doubles at constant temperature, density also doubles). Therefore, **at constant temperature, the speed of sound is independent of pressure and density**.

When temperature changes, however, the speed of sound changes significantly because $\frac{P}{\rho}$ is proportional to the absolute temperature $T$ (in Kelvin):

$$
v \propto \sqrt{T}
$$

For small temperature changes around $0^\circ\text{C}$, this square-root relation can be linearized into a convenient laboratory formula:

$$
v_t = v_0 + 0.61 t
$$

where $v_t$ is the speed of sound at $t^\circ\text{C}$ and $v_0$ is the speed of sound at $0^\circ\text{C}$ (in $\text{m s}^{-1}$). Every $1^\circ\text{C}$ rise in air temperature increases the speed of sound by approximately $0.61\text{ m s}^{-1}$.

---

## Resonance Tube Construction

To observe standing sound waves in air, we need a tube whose air-column length can be varied smoothly and measured accurately. The **resonance tube apparatus** achieves this using a column of water as a movable closed bottom.

| Component | Specification / Function |
| :--- | :--- |
| Resonance tube $AB$ | $100\text{ cm}$ long glass or brass tube with about $2.5\text{ cm}$ internal diameter |
| Metre scale | Fixed on a vertical board alongside tube $AB$, marked in millimetres; zero coincides with the upper open end $A$ |
| Water reservoir $R$ | Connected to the drawn-out lower end of tube $AB$ via flexible rubber tubing |
| Adjustable clamp screw | Attached to reservoir $R$ for clamping and coarse adjustment of the water level in tube $AB$ |
| Pinch cock | Attached to the rubber tubing for fine adjustments of the water level in tube $AB$ |
| Levelling screws $SS$ | Provided at the heavy base of the frame to make tube $AB$ strictly vertical |

Because the zero of the metre scale is aligned with the upper open end $A$ of the tube, reading the water meniscus directly gives the length $\ell$ of the air column from the open mouth down to the water surface.

---

## End Correction

When a standing sound wave forms inside a tube that is open at the top ($A$) and closed at the water surface, the water surface acts as a rigid boundary, forcing a **displacement node** ($N$) right at the water level. At the open top, air molecules are free to vibrate, forming a **displacement antinode** ($A$).

Intuitively, you might expect the antinode to sit *exactly* at the geometric rim of the open end. In reality, air molecules just outside the mouth also participate in the vibration, so the **antinode occurs slightly above the open end** of the resonance tube.

Because the effective vibrating air column extends slightly beyond the physical tube by a small distance $x$, we must add this **end correction** $x$ to the measured length $\ell$ of the air column. Theoretically, **Lord Rayleigh** showed that the end correction depends on the tube's internal width:

$$
x = 0.3 D = 0.6 R
$$

where $D$ is the internal diameter and $R$ is the internal radius of the tube.

---

## Theory and Resonance Formulas

### Standing Waves in a Closed-Open Pipe

A pipe closed at one end (the water surface) and open at the other (end $A$) resonates whenever the effective air-column length fits an odd number of quarter-wavelengths, placing a node at the water surface and an antinode just above end $A$.

![Standing wave harmonics in a closed-open pipe showing a node at the closed end and an antinode at the open end](assets/overtones-closed-pipe.webp)
*Figure: Standing wave resonance modes in a pipe closed at one end, showing the relationship between pipe length and wavelength for the fundamental ($\lambda/4$) and first overtone ($3\lambda/4$).*

- **First resonance position** (fundamental mode, length $\ell_1$): one-quarter of a wavelength fits between the water surface and the antinode above end $A$:

$$
\ell_1 + x = \frac{\lambda}{4}
$$

- **Second resonance position** (first overtone, length $\ell_2$): three-quarters of a wavelength fits between the water surface and the antinode above end $A$:

$$
\ell_2 + x = \frac{3\lambda}{4}
$$

### Eliminating End Correction to Find Wavelength and Speed

Instead of relying on a theoretical estimate of $x$, taking two resonance positions with the same tuning fork lets us eliminate $x$ completely! Subtracting the first equation from the second:

$$
(\ell_2 + x) - (\ell_1 + x) = \frac{3\lambda}{4} - \frac{\lambda}{4}
$$

$$
\ell_2 - \ell_1 = \frac{\lambda}{2}
$$

$$
\lambda = 2(\ell_2 - \ell_1)
$$

Using the wave speed relation $v = n\lambda$, where $n$ is the frequency of the tuning fork, we obtain the working formula for the speed of sound at room temperature:

$$
v = 2n(\ell_2 - \ell_1)
$$

### Finding Speed at $0^\circ\text{C}$ and Experimental End Correction

Once we measure $v_t$ at room temperature $t^\circ\text{C}$, we can convert it to the speed of sound at $0^\circ\text{C}$ using:

$$
v_0 = v_t - 0.61 t
$$

where $v_0$ and $v_t$ are in $\text{m s}^{-1}$.

We can also eliminate $\lambda$ between the two resonance equations to find the experimental end correction $x$ directly from $\ell_1$ and $\ell_2$. Since $\lambda = 4(\ell_1 + x)$ and $\lambda = \frac{4}{3}(\ell_2 + x)$:

$$
\ell_2 + x = 3(\ell_1 + x) = 3\ell_1 + 3x
$$

$$
2x = \ell_2 - 3\ell_1
$$

$$
x = \frac{\ell_2 - 3\ell_1}{2}
$$

Notice why $\ell_2$ is always slightly *less* than $3\ell_1$: because $x > 0$, we have $\ell_2 = 3\ell_1 + 2x$? Wait let us check that sign carefully! Rearranging $2x = \ell_2 - 3\ell_1$ gives $\ell_2 = 3\ell_1 + 2x$, so $\ell_2$ is actually slightly *greater* than $3\ell_1$! Remembering $x = \frac{\ell_2 - 3\ell_1}{2} > 0$ prevents sign errors in exams.

---

## Experimental Procedure

**Objective:** To find the speed of sound in air at room temperature using a resonance tube by two resonance positions.

**Apparatus Required:** Resonance tube apparatus, tuning forks of different frequencies, a rubber pad, a thermometer, a set square, a spirit level, and a plumb line.

The following flowchart summarizes the laboratory workflow from setup to data collection:

```mermaid
flowchart TD
    A["Level tube AB vertically with plumb line & levelling screws SS"] --> B["Suspend thermometer beside tube; note room temperature t"]
    B --> C["Fill water near top end A; close pinch cock & lower reservoir R"]
    C --> D["Strike tuning fork gently on rubber pad; hold prongs in vertical plane above A"]
    D --> E["Open pinch cock to let water fall slowly; locate max loudness (l1)"]
    E --> F["Read meniscus with set square; confirm l1 (2 falling, 2 rising readings)"]
    F --> G["Lower water to ~3 * l1; repeat to find second resonance (l2)"]
    G --> H["Compute v = 2n(l2 - l1) and v0 = vt - 0.61t"]
```

Let us walk through each step in detail:

1. **Vertical alignment and temperature:** Using a plumb line (and spirit level) together with the levelling screws $SS$ at the base, set the resonance tube $AB$ strictly vertical. Fill water in reservoir $R$ and part of the resonance tube. Suspend the thermometer by the side of the resonance tube to note the room temperature $t$ (ensuring its bulb does not touch the water or the tube walls).
2. **Initial water level:** Release the pinch cock and adjust the water level in tube $AB$ near the upper end $A$ by raising reservoir $R$. Then close the pinch cock and lower reservoir $R$.
3. **Exciting the air column:** Strike the tuning fork gently on the rubber pad and hold it just above the upper end $A$ so that its prongs vibrate in a **vertical plane** (this directs sound waves straight down into the tube). Open the pinch cock and let the water level fall slowly. At a particular level, you will hear a sound of noticeably increasing loudness.
4. **Recording the first resonance ($\ell_1$):** Repeat the adjustment to pinpoint the exact water level for maximum sound intensity. Read the water level using a **set square**: keep one perpendicular edge tangential to the water meniscus and the other edge parallel to the graduations on the metre scale. Confirm $\ell_1$ by taking **four readings** two while the water level is falling and two while the water level is rising.
5. **Recording the second resonance ($\ell_2$):** Lower the water level so that the air column length is about three times $\ell_1$. Repeat the procedure with the **same** tuning fork to locate and record the second resonance length $\ell_2$.

---

## Error Analysis, Precautions, and Sources of Error

### Systematic and Random Errors

- **Systematic errors:** The major systematic errors in this experiment arise from **end effects** (the end correction $x$, which is eliminated when taking the difference $\ell_2 - \ell_1$) and **excessive humidity** in the air column (which alters the speed of sound).
- **Random error:** Because the speed of sound $C$ (or $v$) is proportional to the difference $(\ell_2 - \ell_1)$, and absolute errors add when subtracting two measured quantities, the fractional random error in the speed of sound is:

$$
\frac{\delta C}{C} = \frac{\delta(\ell_2 - \ell_1)}{\ell_2 - \ell_1} = \frac{\delta \ell_2 + \delta \ell_1}{\ell_2 - \ell_1}
$$

where $\delta \ell_1$ and $\delta \ell_2$ are the uncertainties (typically the least count, $0.1\text{ cm}$ or $1\text{ mm}$) in measuring $\ell_1$ and $\ell_2$.

### Precautions

1. The resonance tube should be set strictly vertical using the levelling screws.
2. The tuning fork should be vibrated gently on a rubber pad (never struck on a hard surface, which can damage the fork or produce overtones).
3. The prongs of the tuning fork should vibrate in a vertical plane just above the mouth (open end) of the resonance tube.
4. Readings should be taken for both water level rising and water level falling in the tube to minimize judgment lag.
5. While measuring air temperature, the thermometer bulb should not touch the water or the sides of the resonance tube.

### Sources of Error

1. The actual frequency of the tuning fork may differ slightly from its stamped/prescribed value.
2. The resonance tube may not be perfectly vertical.
3. The thermometer may have faulty calibration.
4. Humidity in the air column above the water surface can affect the velocity of sound.
5. The metre scale attached to the resonance tube may have faulty calibrations.

---

## Progressive Worked Examples

### Example 1: Speed of Sound and End Correction from Resonance Lengths

In a resonance column experiment using a tuning fork of frequency $n = 512\text{ Hz}$, the first resonance occurs at $\ell_1 = 16.0\text{ cm}$ and the second resonance occurs at $\ell_2 = 50.0\text{ cm}$. Find (a) the wavelength of sound, (b) the speed of sound in air at room temperature, and (c) the end correction $x$.

**Idea / Strategy:** Use $\lambda = 2(\ell_2 - \ell_1)$ to eliminate the end correction first, then apply $v = n\lambda$, and finally substitute back into $x = \frac{\ell_2 - 3\ell_1}{2}$.

**Step 1: Find the wavelength $\lambda$.**

$$
\lambda = 2(\ell_2 - \ell_1) = 2(50.0 - 16.0)\text{ cm} = 2(34.0)\text{ cm} = 68.0\text{ cm} = 0.680\text{ m}
$$

**Step 2: Find the speed of sound $v$.**

$$
v = n\lambda = 512\text{ Hz} \times 0.680\text{ m} = 348.16\text{ m s}^{-1}
$$

**Step 3: Find the end correction $x$.**

$$
x = \frac{\ell_2 - 3\ell_1}{2} = \frac{50.0 - 3(16.0)}{2}\text{ cm} = \frac{50.0 - 48.0}{2}\text{ cm} = 1.0\text{ cm}
$$

---

### Example 2: Temperature Correction and Rayleigh's Theoretical End Correction

Suppose the room temperature during Example 1 was $t = 25^\circ\text{C}$, and the internal diameter of the resonance tube is $D = 3.2\text{ cm}$. Find (a) the speed of sound at $0^\circ\text{C}$ ($v_0$), and (b) compare the experimental end correction ($1.0\text{ cm}$) with Lord Rayleigh's theoretical value.

**Idea / Strategy:** Apply $v_0 = v_t - 0.61 t$ for the $0^\circ\text{C}$ reduction, and compute $x_{\text{Rayleigh}} = 0.3D$.

**Step 1: Calculate the speed of sound at $0^\circ\text{C}$.**

$$
v_0 = v_t - 0.61 t = 348.16 - (0.61 \times 25)\text{ m s}^{-1}
$$

$$
v_0 = 348.16 - 15.25 = 332.91\text{ m s}^{-1}
$$

**Step 2: Calculate Lord Rayleigh's theoretical end correction.**

$$
x_{\text{Rayleigh}} = 0.3 D = 0.3 \times 3.2\text{ cm} = 0.96\text{ cm}
$$

The experimental value ($1.0\text{ cm}$) agrees closely with Lord Rayleigh's theoretical prediction ($0.96\text{ cm}$).

---

### Example 3: Fractional and Percentage Random Error

Using the resonance lengths from Example 1 ($\ell_1 = 16.0\text{ cm}$ and $\ell_2 = 50.0\text{ cm}$) measured with a metre scale of least count $0.1\text{ cm}$ (so $\delta \ell_1 = \delta \ell_2 = 0.1\text{ cm}$), calculate the fractional random error and percentage error in the speed of sound $C$ (assuming negligible error in tuning fork frequency $n$).

**Idea / Strategy:** In a difference $(\ell_2 - \ell_1)$, the absolute errors add in the numerator while the measured difference sits in the denominator.

**Step 1: Apply the random error formula.**

$$
\frac{\delta C}{C} = \frac{\delta \ell_2 + \delta \ell_1}{\ell_2 - \ell_1}
$$

**Step 2: Substitute the given values.**

$$
\frac{\delta C}{C} = \frac{0.1 + 0.1}{50.0 - 16.0} = \frac{0.2}{34.0} \approx 0.00588
$$

**Step 3: Express as a percentage error.**

$$
\text{Percentage error} = \frac{\delta C}{C} \times 100\% = 0.00588 \times 100\% \approx 0.59\%
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Speed of sound in solids | $v = \sqrt{\frac{Y}{\rho}}$ | $Y$: Young's modulus ($\text{N m}^{-2}$), $\rho$: density ($\text{kg m}^{-3}$) |
| Speed of sound in fluids | $v = \sqrt{\frac{B}{\rho}}$ | $B$: Bulk modulus ($\text{N m}^{-2}$), $\rho$: density ($\text{kg m}^{-3}$) |
| Newton's formula (isothermal) | $v = \sqrt{\frac{P}{\rho}}$ | $B = P$, pressure in $\text{N m}^{-2}$ |
| Laplace's formula (adiabatic) | $v = \sqrt{\frac{\gamma P}{\rho}}$ | $\gamma = C_P / C_V$, adiabatic index (dimensionless) |
| Temperature dependence | $v_t = v_0 + 0.61 t$ | $v_t, v_0$ in $\text{m s}^{-1}$; $t$ in $^\circ\text{C}$ ($v \propto \sqrt{T}$) |
| End correction (Rayleigh) | $x = 0.3D = 0.6R$ | $D$: tube diameter, $R$: tube radius ($\text{cm}$ or $\text{m}$) |
| Resonance conditions | $\ell_1 + x = \frac{\lambda}{4}$, $\ell_2 + x = \frac{3\lambda}{4}$ | $\ell_1, \ell_2$: 1st & 2nd resonance lengths ($\text{m}$ or $\text{cm}$) |
| Wavelength & speed of sound | $\lambda = 2(\ell_2 - \ell_1)$, $v = 2n(\ell_2 - \ell_1)$ | $n$: tuning fork frequency ($\text{Hz}$); $v$ in $\text{m s}^{-1}$ |
| Experimental end correction | $x = \frac{\ell_2 - 3\ell_1}{2}$ | Derived by eliminating $\lambda$ ($\text{cm}$ or $\text{m}$) |
| Fractional random error | $\frac{\delta C}{C} = \frac{\delta \ell_2 + \delta \ell_1}{\ell_2 - \ell_1}$ | $\delta \ell_1, \delta \ell_2$: least-count uncertainties in $\ell_1, \ell_2$ |

---

## Common Mistakes and JEE Traps

1. **Using $v = 4n\ell_1$ instead of $v = 2n(\ell_2 - \ell_1)$:**
   - *Wrong:* Assuming the first resonance length alone equals $\lambda / 4$ and writing $v = 4n\ell_1$.
   - *Right:* The antinode forms outside the open end, so $\ell_1 + x = \lambda / 4$. Ignoring $x$ introduces a systematic error. Always use $v = 2n(\ell_2 - \ell_1)$ to eliminate $x$.

2. **Subtracting errors when subtracting lengths:**
   - *Wrong:* Writing $\delta(\ell_2 - \ell_1) = \delta \ell_2 - \delta \ell_1 = 0$ when $\delta \ell_1 = \delta \ell_2$.
   - *Right:* Random errors always add in the worst-case combination, even for subtraction: $\delta(\ell_2 - \ell_1) = \delta \ell_2 + \delta \ell_1$.

3. **Thinking $\ell_2 = 3\ell_1$ exactly:**
   - *Wrong:* Assuming the second resonance must occur at exactly three times $\ell_1$.
   - *Right:* Because $\ell_1 + x = \frac{\lambda}{4}$ and $\ell_2 + x = \frac{3\lambda}{4}$, we get $\ell_2 = 3\ell_1 + 2x$, so $\ell_2$ is slightly **greater** than $3\ell_1$.

4. **Confusing Newton's and Laplace's formulas or pressure dependence:**
   - *Wrong:* Thinking that increasing air pressure at constant temperature increases the speed of sound because $v = \sqrt{\gamma P / \rho}$.
   - *Right:* At constant temperature, $\rho$ increases proportionally with $P$, so $\frac{P}{\rho}$ stays constant and the speed of sound is independent of pressure.

---

## Quick Check (Try It Yourself)

**Question 1:** Why is the end correction $x$ needed in a resonance column tube, and what is Lord Rayleigh's theoretical formula for $x$ in terms of the tube's internal radius $R$?

<details>
<summary>Show Answer & Explanation</summary>

The displacement antinode does not form exactly at the open rim of the tube; it forms slightly above the open end in the surrounding air. Therefore, the effective length of the vibrating air column is $\ell + x$. According to Lord Rayleigh, the theoretical end correction is:

$$
x = 0.6R = 0.3D
$$

where $R$ is the internal radius and $D$ is the internal diameter of the tube.

</details>

**Question 2:** A tuning fork of frequency $480\text{ Hz}$ produces its first resonance at $\ell_1 = 17.0\text{ cm}$ and its second resonance at $\ell_2 = 52.5\text{ cm}$. Calculate the speed of sound in air and the experimental end correction.

<details>
<summary>Show Answer & Explanation</summary>

First, find the wavelength $\lambda$:

$$
\lambda = 2(\ell_2 - \ell_1) = 2(52.5 - 17.0)\text{ cm} = 2(35.5)\text{ cm} = 71.0\text{ cm} = 0.710\text{ m}
$$

Now calculate the speed of sound $v$:

$$
v = n\lambda = 480\text{ Hz} \times 0.710\text{ m} = 340.8\text{ m s}^{-1}
$$

Finally, find the end correction $x$:

$$
x = \frac{\ell_2 - 3\ell_1}{2} = \frac{52.5 - 3(17.0)}{2}\text{ cm} = \frac{52.5 - 51.0}{2}\text{ cm} = 0.75\text{ cm}
$$

</details>

**Question 3:** In the experiment of Question 2, if the metre scale has a least count of $0.1\text{ cm}$, what is the fractional random error $\frac{\delta C}{C}$ in the calculated speed of sound?

<details>
<summary>Show Answer & Explanation</summary>

Since $C = 2n(\ell_2 - \ell_1)$ and the absolute errors in $\ell_1$ and $\ell_2$ add:

$$
\frac{\delta C}{C} = \frac{\delta \ell_2 + \delta \ell_1}{\ell_2 - \ell_1} = \frac{0.1 + 0.1}{52.5 - 17.0} = \frac{0.2}{35.5} \approx 0.00563 \text{ (or } 0.56\% \text{)}
$$

</details>

