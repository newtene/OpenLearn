## Introduction

Whenever a wave traveling through one medium encounters a boundary such as a guitar string meeting its bridge, a sound wave hitting a wall, or a pulse traveling from a thin rope into a thick rope it does not simply vanish. Part of the wave bounces back (**reflection**), and if the second medium can support the wave, part of it continues forward (**transmission**). Understanding what happens at this boundary explains how musical instruments form standing waves, how echoes work, and why waves sometimes flip upside down upon reflection.

Think of holding one end of a jump rope while a friend holds the other end. If your friend holds their end completely still against a wall and you flick an upward pulse down the rope, the pulse hits the wall and snaps back **upside down**. If instead your friend attaches the rope to a lightweight ring that slides freely up and down a smooth pole, the reflected pulse returns **right-side up**. And if you tie a thin, light rope to a thick, heavy rope, part of your upward pulse passes into the heavy rope while another part bounces back.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The standard equation of a plane progressive wave, $y(x, t) = A\sin\left[\omega\left(t - \frac{x}{v}\right)\right]$
- Wave speed on a taut string, $v = \sqrt{\frac{T}{\mu}}$, where $T$ is tension and $\mu$ is linear mass density
- Basic wave parameters: frequency ($f$), time period ($T$), angular frequency ($\omega$), wavelength ($\lambda$), and wave number ($k$)

---

## What Happens at a Boundary?

The behavior of the reflected and transmitted waves depends entirely on the nature of the boundary. There are three physical cases to consider.

### Reflection from a Fixed End

When the boundary is **rigidly fixed** (such as a string tied to a solid wall), the endpoint cannot move. As an upward pulse arrives and pulls upward on the wall, the wall exerts an equal and opposite downward reaction force on the string. This flips the reflected pulse upside down, meaning the wave undergoes a **phase change of $180^\circ$ ($\pi$ radians)**.

![Wave pulse reflecting from a fixed end with inversion](assets/wave-reflection-fixed-end.webp)
*Figure: Reflection of a transverse wave pulse at a fixed rigid boundary, showing a phase inversion of 180 degrees.*

### Reflection from a Free (Loose) End

When the boundary is **completely free to move** (such as a string attached to a frictionless ring on a vertical rod), there is no downward restoring force from a rigid support. The free end overshoots upward and whips the string back in the same orientation. There is **no phase change** ($\Delta\phi = 0$), and the reflected pulse stays upright.

![Wave pulse reflecting from a free loose end without inversion](assets/wave-reflection-loose-end.webp)
*Figure: Reflection of a transverse wave pulse at a free (loose) boundary, showing no phase change.*

### Partially Fixed Boundary: Two Joined Strings

In most real-world situations, the boundary is neither completely fixed nor completely free for example, a light string joined to a heavier string:

![Wave pulse reflection and transmission at a boundary into a denser medium](assets/wave-reflection-transmission-fixed.webp)
*Figure: Partial reflection and transmission of a wave pulse at a boundary entering a denser medium: the reflected pulse is inverted while the transmitted pulse remains upright.*

- **Light string to heavy string:** A wave pulse traveling on a light string toward the junction with a heavier string partially reflects and partially transmits into the heavier string. Because the heavier string resists motion more strongly (lower wave speed), the reflected wave is **inverted** relative to the incident wave.
- **Heavy string to light string:** A wave pulse traveling on a heavier string toward a lighter string partially reflects and partially transmits, with **no inversion** of the reflected wave.

The general rule is straightforward: if a wave enters a region where the wave velocity is **smaller** ($v_2 < v_1$, a denser medium), the reflected wave is **inverted**. If it enters a region where the wave velocity is **larger** ($v_2 > v_1$, a rarer medium), the reflected wave is **not inverted**. The **transmitted wave is never inverted**.

---

## Mathematical Derivation: Reflected and Transmitted Amplitudes

To find exact formulas for how much of the wave reflects and how much transmits, we apply two physical continuity conditions right at the boundary ($x = 0$).

### Setting Up the Wave Equations

Suppose an incident displacement wave of amplitude $A_i$ and angular frequency $\omega$ propagates along the $+x$-axis in Medium 1 with wave speed $v_1$:

$$
y_i(x, t) = A_i \sin\left[\omega\left(t - \frac{x}{v_1}\right)\right]
$$

At normal incidence at the boundary ($x = 0$), the **frequency $\omega$ does not change** because the boundary oscillates at the exact rate driven by the incident wave. The reflected wave travels backward along the $-x$-axis in Medium 1 with speed $v_1$ and amplitude $A_r$:

$$
y_r(x, t) = A_r \sin\left[\omega\left(t + \frac{x}{v_1}\right)\right]
$$

The transmitted wave continues forward along the $+x$-axis in Medium 2 with speed $v_2$, the same angular frequency $\omega$, and amplitude $A_t$:

$$
y_t(x, t) = A_t \sin\left[\omega\left(t - \frac{x}{v_2}\right)\right]
$$

### Condition 1: Boundary Continuity of Displacement

Because the medium cannot snap or tear apart at the junction $x = 0$, the net displacement on the Medium 1 side must equal the displacement on the Medium 2 side at all times:

$$
y_i + y_r = y_t \quad \text{at } x = 0
$$

Substituting $x = 0$ into the three wave equations gives:

$$
A_i \sin(\omega t) + A_r \sin(\omega t) = A_t \sin(\omega t)
$$

Dividing both sides by $\sin(\omega t)$, we obtain our first boundary equation:

$$
A_i + A_r = A_t
$$

### Condition 2: Boundary Continuity of Slope

At the boundary $x = 0$, the slope of the wave must also be continuous (otherwise a sharp kink at a massless point would produce an infinite net transverse force):

$$
\frac{\partial y_i}{\partial x} + \frac{\partial y_r}{\partial x} = \frac{\partial y_t}{\partial x} \quad \text{at } x = 0
$$

Differentiating each wave equation with respect to $x$ and evaluating at $x = 0$:

$$
-\frac{A_i \omega}{v_1} \cos(\omega t) + \frac{A_r \omega}{v_1} \cos(\omega t) = -\frac{A_t \omega}{v_2} \cos(\omega t)
$$

Dividing both sides by $-\frac{\omega}{v_1}\cos(\omega t)$, we obtain our second boundary equation:

$$
A_i - A_r = \left(\frac{v_1}{v_2}\right) A_t
$$

### Solving for $A_r$ and $A_t$

Now we solve the two linear equations simultaneously. Add the displacement equation and the slope equation together to eliminate $A_r$:

$$
(A_i + A_r) + (A_i - A_r) = A_t + \frac{v_1}{v_2} A_t
$$

$$
2 A_i = A_t \left(\frac{v_1 + v_2}{v_2}\right)
$$

Rearranging for the **transmitted amplitude $A_t$**:

$$
A_t = \left(\frac{2v_2}{v_1 + v_2}\right) A_i
$$

Substitute this expression for $A_t$ back into $A_r = A_t - A_i$ to find the **reflected amplitude $A_r$**:

$$
A_r = \left(\frac{2v_2}{v_1 + v_2} - 1\right) A_i = \left(\frac{2v_2 - v_1 - v_2}{v_1 + v_2}\right) A_i
$$

$$
A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_i
$$

---

## Phase Behavior of Reflected and Transmitted Waves

The algebraic signs of $A_t$ and $A_r$ immediately tell us whether each wave undergoes a phase inversion at the boundary:

1. **Transmitted wave:** Because wave speeds $v_1$ and $v_2$ are always positive, the factor $\frac{2v_2}{v_1 + v_2}$ is **always positive**. Therefore, the transmitted wave **never undergoes a phase change** ($\Delta\phi = 0$).
2. **Reflection from a rarer medium or free end ($v_2 > v_1$):** Here $v_2 - v_1 > 0$, so $A_r$ is **positive**. There is **no phase change** ($\Delta\phi = 0$). In the extreme limit of a completely free end ($v_2 \to \infty$), $A_r = +A_i$.
3. **Reflection from a denser medium or fixed rigid end ($v_2 < v_1$):** Here $v_2 - v_1 < 0$, so $A_r$ is **negative**. A negative amplitude corresponds to multiplying the sine wave by $-1 = e^{i\pi}$, which is a **phase change of $\pi$ radians ($180^\circ$)**. In the extreme limit of a fixed rigid end ($v_2 \to 0$), $A_r = -A_i$ and $A_t = 0$.

---

## Summary of Wave Properties Under Reflection and Transmission

When a wave hits a boundary, some properties stay locked to the source (like frequency), while others depend on the medium (like wave speed and wavelength). The table below compares how every major wave property behaves in the reflected and transmitted waves.

| Wave Property | Reflection (Same Medium) | Transmission / Refraction (New Medium) |
| :--- | :--- | :--- |
| Wave speed ($v$) | Does not change | Changes |
| Frequency ($f$) | Does not change | Does not change |
| Time period ($T$) | Does not change | Does not change |
| Angular frequency ($\omega$) | Does not change | Does not change |
| Wavelength ($\lambda$) | Does not change | Changes |
| Wave number ($k$) | Does not change | Changes |
| Amplitude ($A$) | Changes | Changes |
| Intensity ($I$) | Changes | Changes |
| Phase ($\phi$) | $\Delta\phi = 0$ from a rarer medium; $\Delta\phi = \pi$ from a denser medium | Does not change ($\Delta\phi = 0$) |

---

## Worked Examples

### Example 1: Identifying Denser vs. Rarer String Under Equal Tension

Two strings, $1$ and $2$, are joined together and held taut between two fixed supports such that the tension $T$ in both strings is the same. The mass per unit length $\mu_2$ of string $2$ is greater than $\mu_1$ of string $1$. Explain which string acts as the denser medium for a transverse traveling wave.

**Idea / Strategy:** In wave mechanics, "denser" and "rarer" are defined by **wave speed**, not necessarily volume mass density. A medium in which the wave travels slower is optically or mechanically **denser**. Use $v = \sqrt{T/\mu}$ to compare the speeds in the two strings.

1. Write the expression for the speed of a transverse wave on a taut string:
   

$$
v = \sqrt{\frac{T}{\mu}}
$$

2. Since the tension $T$ is identical in both strings, wave speed is inversely proportional to the square root of the linear mass density:
   

$$
v \propto \frac{1}{\sqrt{\mu}}
$$

3. We are given that $\mu_2 > \mu_1$. Therefore, the wave speed in string $2$ is smaller than in string $1$:
   

$$
v_2 < v_1
$$

4. Because the wave travels slower in string $2$, **string $2$ is the denser medium** and **string $1$ is the rarer medium**.

---

### Example 2: Finding Reflected and Transmitted Amplitudes Between Two Strings

A transverse wave pulse of amplitude $A_i = 6\text{ cm}$ travels along a light string (Medium 1) at speed $v_1 = 20\text{ m/s}$ toward a junction with a heavier string (Medium 2) where the wave speed is $v_2 = 10\text{ m/s}$. Find the amplitudes of the reflected and transmitted waves, and state the phase change of each.

**Idea / Strategy:** Identify $v_1$, $v_2$, and $A_i$, then substitute directly into the amplitude formulas derived from boundary continuity. Check the sign of $A_r$ to determine the phase change.

1. List the given quantities:
   

$$
v_1 = 20\text{ m/s}, \quad v_2 = 10\text{ m/s}, \quad A_i = 6\text{ cm}
$$

2. Calculate the reflected amplitude $A_r$:
   

$$
A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_i = \left(\frac{10 - 20}{20 + 10}\right)(6\text{ cm}) = \left(\frac{-10}{30}\right)(6\text{ cm}) = -2\text{ cm}
$$

   The magnitude of the reflected amplitude is $2\text{ cm}$, and the negative sign indicates a **phase change of $\pi$ radians ($180^\circ$)** because the wave reflects off a denser medium ($v_2 < v_1$).
3. Calculate the transmitted amplitude $A_t$:
   

$$
A_t = \left(\frac{2v_2}{v_1 + v_2}\right) A_i = \left(\frac{2 \times 10}{20 + 10}\right)(6\text{ cm}) = \left(\frac{20}{30}\right)(6\text{ cm}) = +4\text{ cm}
$$

   The transmitted wave has an amplitude of $4\text{ cm}$ and **no phase change** ($\Delta\phi = 0$).
4. **Quick sanity check:** Verify displacement continuity at the boundary:
   

$$
A_i + A_r = 6\text{ cm} + (-2\text{ cm}) = 4\text{ cm} = A_t
$$

   Both sides match.

---

### Example 3: Writing Equations for Reflected and Transmitted Waves

A sinusoidal wave $y_i(x, t) = 0.04 \sin\left[100\left(t - \frac{x}{40}\right)\right]\text{ m}$ (with $x$ in meters and $t$ in seconds) travels along a string in the $+x$-direction and hits a boundary at $x = 0$ connected to a second string where the wave speed is $v_2 = 60\text{ m/s}$. Write the equations for the reflected wave $y_r(x, t)$ and transmitted wave $y_t(x, t)$.

**Idea / Strategy:** Extract $\omega$, $v_1$, and $A_i$ from $y_i(x, t)$. Remember that frequency $\omega$ stays constant across the boundary, the reflected wave reverses direction ($t + x/v_1$), and the transmitted wave travels forward at $v_2$ ($t - x/v_2$).

1. Read the parameters from the incident wave equation:
   

$$
A_i = 0.04\text{ m}, \quad \omega = 100\text{ rad/s}, \quad v_1 = 40\text{ m/s}
$$

2. Compute the reflected amplitude $A_r$:
   

$$
A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_i = \left(\frac{60 - 40}{40 + 60}\right)(0.04\text{ m}) = \left(\frac{20}{100}\right)(0.04\text{ m}) = +0.008\text{ m}
$$

   Since $v_2 > v_1$ (reflection from a rarer medium), $A_r$ is positive and $\Delta\phi = 0$.
3. Compute the transmitted amplitude $A_t$:
   

$$
A_t = \left(\frac{2v_2}{v_1 + v_2}\right) A_i = \left(\frac{2 \times 60}{40 + 60}\right)(0.04\text{ m}) = \left(\frac{120}{100}\right)(0.04\text{ m}) = 0.048\text{ m}
$$

4. Write the reflected and transmitted wave equations:
   

$$
y_r(x, t) = 0.008 \sin\left[100\left(t + \frac{x}{40}\right)\right]\text{ m}
$$

   

$$
y_t(x, t) = 0.048 \sin\left[100\left(t - \frac{x}{60}\right)\right]\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Displacement continuity | $A_i + A_r = A_t$ | Net displacement at $x = 0$ is continuous ($\text{m}$) |
| Slope continuity | $A_i - A_r = \frac{v_1}{v_2} A_t$ | Slope $\frac{\partial y}{\partial x}$ at $x = 0$ is continuous ($\text{m}$) |
| Reflected amplitude | $A_r = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_i$ | Amplitude of reflected wave; negative means $\pi$ phase flip ($\text{m}$) |
| Transmitted amplitude | $A_t = \left(\frac{2v_2}{v_1 + v_2}\right) A_i$ | Amplitude of transmitted wave; always positive ($\text{m}$) |
| String wave speed | $v = \sqrt{\frac{T}{\mu}}$ | Speed of transverse wave on a string ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking $A_t$ cannot exceed $A_i$:**
   - **Wrong:** Assuming $A_t < A_i$ always because energy is split between reflected and transmitted waves.
   - **Right:** When a wave enters a rarer medium ($v_2 > v_1$), the factor $\frac{2v_2}{v_1 + v_2}$ is greater than $1$, so $A_t > A_i$! Energy is still conserved because intensity depends on speed and medium density as well as amplitude.

2. **Assuming frequency changes during transmission:**
   - **Wrong:** Changing $\omega$ or $f$ in the transmitted wave equation when the speed changes from $v_1$ to $v_2$.
   - **Right:** Frequency $f$, time period $T$, and angular frequency $\omega$ **never change** during reflection or transmission. Only speed $v$, wavelength $\lambda$, and wave number $k$ change in the new medium.

3. **Confusing linear mass density with wave speed when identifying denser vs. rarer media:**
   - **Wrong:** Assuming a thicker/heavier string has a higher wave speed.
   - **Right:** From $v = \sqrt{T/\mu}$, a larger linear mass density $\mu$ gives a **smaller** wave speed $v$. Thus, the heavier string is the **denser** medium for transverse waves.

4. **Using the wrong sign in the reflected wave's phase argument:**
   - **Wrong:** Writing $y_r = A_r \sin\left[\omega\left(t - \frac{x}{v_1}\right)\right]$ when $y_i$ travels in the $+x$-direction.
   - **Right:** A reflected wave travels in the **opposite** direction ($-x$-axis), so the sign between $t$ and $x/v_1$ must flip to $+$: $y_r = A_r \sin\left[\omega\left(t + \frac{x}{v_1}\right)\right]$.

---

## Quick Check (Try It Yourself)

1. A wave pulse on a string approaches a rigidly fixed wall. What is the phase difference between the incident and reflected displacement waves, and what is the transmitted amplitude $A_t$?

<details>
<summary>Show Answer & Explanation</summary>

The phase difference is $\Delta\phi = \pi$ radians ($180^\circ$), meaning the reflected pulse is inverted, and the transmitted amplitude is $A_t = 0$.

A rigidly fixed wall corresponds to the limit $v_2 \to 0$. Substituting $v_2 = 0$ into the amplitude formulas gives:

$$A_r = \left(\frac{0 - v_1}{v_1 + 0}\right) A_i = -A_i, \quad A_t = \left(\frac{0}{v_1 + 0}\right) A_i = 0$$

</details>

2. A wave travels from Medium 1 ($v_1 = 30\text{ m/s}$) into Medium 2 ($v_2 = 60\text{ m/s}$). Does the wavelength $\lambda$ increase, decrease, or stay the same in Medium 2? Does the reflected wave invert?

<details>
<summary>Show Answer & Explanation</summary>

The wavelength **doubles** (increases), and the reflected wave **does not invert** ($\Delta\phi = 0$).

Because frequency $f$ does not change on transmission and $v = f\lambda$, we have $\frac{\lambda_2}{\lambda_1} = \frac{v_2}{v_1} = \frac{60}{30} = 2$. Since $v_2 > v_1$, the wave is reflecting from a rarer medium, so $A_r > 0$ and there is no phase inversion.

</details>

3. Two strings of different linear mass densities $\mu_1$ and $\mu_2$ are joined under the same tension $T$. If a pulse moving from string $1$ to string $2$ reflects with an inverted shape, which string has the larger linear mass density?

<details>
<summary>Show Answer & Explanation</summary>

String $2$ has the larger linear mass density ($\mu_2 > \mu_1$).

An inverted reflection means the wave entered a denser medium where its speed is smaller ($v_2 < v_1$). Since $v = \sqrt{T/\mu}$ and tension $T$ is the same in both strings, a smaller speed in string $2$ requires $\mu_2 > \mu_1$.

</details>

