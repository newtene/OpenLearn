## Introduction

Have you ever stood on a sidewalk as an ambulance raced past with its siren wailing? As it approaches, the siren sounds noticeably higher-pitched, and the instant it passes you and speeds away, the pitch drops abruptly. Nothing inside the ambulance changed the siren is still vibrating at the exact same frequency. What changed was the relative motion between the siren and your ears.

This shift in observed frequency is the **Doppler effect**, and it explains far more than passing sirens. Police radar guns use it to measure vehicle speeds, medical ultrasound machines use it to track blood flow, and astronomers use it to measure whether distant stars and galaxies are moving toward or away from Earth. In the extreme limit where a source moves faster than the waves it emits, the waves pile up into a **shock wave** and produce a **sonic boom**.

To follow this lesson smoothly, you should already be comfortable with:
- The basic wave relation $v = f\lambda$ linking wave speed $v$, frequency $f$, and wavelength $\lambda$.
- Basic trigonometry ($\sin\theta$, $\cos\theta$) and resolving a velocity vector into components.
- Beat frequency ($\Delta f = |f_1 - f_2|$) from the superposition of two waves of slightly different frequencies.

## What Is the Doppler Effect?

When a sound source and an observer are in relative motion with respect to the medium in which the waves propagate, the frequency of waves observed is different from the frequency of sound emitted by the source. This phenomenon is called the **Doppler effect**.

![Diagram of waves emitted by a moving source showing compressed wavefronts ahead and stretched wavefronts behind](assets/doppler-wavefronts.webp)
*Figure: Wavefronts emitted by a moving source are compressed in the direction of motion (higher frequency) and stretched behind it (lower frequency).*

Because it arises from the wave nature of propagation, the Doppler effect applies not only to sound waves, but also to **light waves** (electromagnetic waves). For example, the apparent change in colour of a star shifting toward blue when approaching or red when receding is explained by this principle.

Throughout our derivations for sound in air, we use the following symbols:
- $v$: speed of sound in the medium (air)
- $f$: true frequency emitted by the source ($S$)
- $v_s$: speed of the source ($S$)
- $v_0$: speed of the observer ($O$)
- $f'$: apparent frequency heard by the observer
- $\lambda'$: apparent wavelength in the medium

## Apparent Frequency: All 8 Cases

Before writing any formula, think physically about what can change when $S$ or $O$ moves:
1. **Moving source ($S$):** Because $S$ chases or runs away from the wavefronts it just emitted, it squeezes or stretches the **wavelength** $\lambda'$ in the air.
2. **Moving observer ($O$):** The wavelength in the air stays $\lambda = v/f$, but $O$ runs into wavefronts faster or slower, changing the **relative speed** of sound with respect to $O$.

In every case, the apparent frequency is simply:

$$
f' = \frac{\text{Velocity of sound relative to } O}{\text{Wavelength of wave reaching } O}
$$

Let us derive all 8 cases step by step.

### Case (i): Source Moves Toward Stationary Observer

If $S$ were stationary, the $f$ waves emitted in $1\text{ s}$ toward $O$ would occupy a distance $v$, giving wavelength $\lambda = v/f$. When $S$ moves toward $O$ with speed $v_s$, in $1\text{ s}$ it advances a distance $v_s$ toward $O$, so those $f$ waves are compressed into a shorter distance $(v - v_s)$.

The apparent wavelength is:

$$
\lambda' = \frac{v - v_s}{f}
$$

Since $O$ is stationary, the velocity of sound relative to $O$ is $v$, so the apparent frequency is:

$$
f' = \frac{v}{\lambda'} = f\left(\frac{v}{v - v_s}\right)
$$

Because the denominator is smaller than $v$, $f' > f$ (higher pitch).

### Case (ii): Source Moves Away from Stationary Observer

When $S$ moves away from $O$ with speed $v_s$, in $1\text{ s}$ it moves $v_s$ farther back while the leading wavefront moves $v$ forward. The $f$ waves emitted in $1\text{ s}$ are stretched across a distance $(v + v_s)$.

The apparent wavelength is:

$$
\lambda' = \frac{v + v_s}{f}
$$

The apparent frequency heard by the stationary observer is:

$$
f' = \frac{v}{\lambda'} = f\left(\frac{v}{v + v_s}\right)
$$

Because the denominator is larger than $v$, $f' < f$ (lower pitch).

### Case (iii): Observer Moves Toward Stationary Source

Here $S$ is at rest, so the wavelength of waves reaching $O$ remains unchanged at $\lambda = v/f$. However, because $O$ moves toward the oncoming wavefronts with speed $v_0$, the velocity of sound relative to $O$ increases to $(v + v_0)$.

Therefore, the apparent frequency is:

$$
f' = \frac{v + v_0}{v / f} = f\left(\frac{v + v_0}{v}\right)
$$

Since the numerator is larger than $v$, $f' > f$.

### Case (iv): Observer Moves Away from Stationary Source

Again, $S$ is stationary, so $\lambda = v/f$. Because $O$ moves away from the source at speed $v_0$, the velocity of sound relative to $O$ drops to $(v - v_0)$.

Therefore, the apparent frequency is:

$$
f' = \frac{v - v_0}{v / f} = f\left(\frac{v - v_0}{v}\right)
$$

Since the numerator is smaller than $v$, $f' < f$.

### Case (v): Both Source and Observer Move Toward Each Other

Now both effects happen together: $S$ compresses the wavelength to $\lambda' = (v - v_s)/f$, and $O$ intercepts the waves at relative speed $(v + v_0)$.

Combining these gives:

$$
f' = \frac{v + v_0}{(v - v_s)/f} = f\left(\frac{v + v_0}{v - v_s}\right)
$$

Both numerator and denominator push the frequency up, so $f' > f$.

### Case (vi): Both Source and Observer Move Away from Each Other

Here $S$ stretches the wavelength to $\lambda' = (v + v_s)/f$, and $O$ moves away so the relative speed of sound is $(v - v_0)$.

Combining these gives:

$$
f' = f\left(\frac{v - v_0}{v + v_s}\right)
$$

Both effects push the frequency down, so $f' < f$.

### Case (vii): Source Moves Toward Observer, Observer Moves Away from Source

$S$ moves toward $O$, compressing the wavelength to $\lambda' = (v - v_s)/f$. Meanwhile, $O$ moves away from $S$, reducing the relative speed of sound to $(v - v_0)$.

Thus:

$$
f' = f\left(\frac{v - v_0}{v - v_s}\right)
$$

Whether $f'$ is greater than, equal to, or less than $f$ depends on whether $v_s$ is greater than, equal to, or less than $v_0$.

### Case (viii): Source Moves Away from Observer, Observer Moves Toward Source

$S$ moves away from $O$, stretching the wavelength to $\lambda' = (v + v_s)/f$. Meanwhile, $O$ moves toward $S$, increasing the relative speed of sound to $(v + v_0)$.

Thus:

$$
f' = f\left(\frac{v + v_0}{v + v_s}\right)
$$

Again, $f'$ may be greater than, equal to, or less than $f$ depending on the relative magnitudes of $v_0$ and $v_s$.

### Summary of All 8 Cases and Key Physical Takeaways

Notice the unified pattern across all 8 formulas:
- **Observer motion** controls the **numerator** ($v \pm v_0$). Moving toward $S$ gives $+$, moving away gives $-$.
- **Source motion** controls the **denominator** ($v \mp v_s$). Moving toward $O$ gives $-$, moving away gives $+$.

| Case | Motion of Source ($S$) | Motion of Observer ($O$) | Apparent Frequency ($f'$) | Pitch Change |
| :--- | :--- | :--- | :--- | :--- |
| (i) | Toward $O$ | Stationary | $f\left(\frac{v}{v - v_s}\right)$ | Increases ($f' > f$) |
| (ii) | Away from $O$ | Stationary | $f\left(\frac{v}{v + v_s}\right)$ | Decreases ($f' < f$) |
| (iii) | Stationary | Toward $S$ | $f\left(\frac{v + v_0}{v}\right)$ | Increases ($f' > f$) |
| (iv) | Stationary | Away from $S$ | $f\left(\frac{v - v_0}{v}\right)$ | Decreases ($f' < f$) |
| (v) | Toward $O$ | Toward $S$ | $f\left(\frac{v + v_0}{v - v_s}\right)$ | Increases ($f' > f$) |
| (vi) | Away from $O$ | Away from $S$ | $f\left(\frac{v - v_0}{v + v_s}\right)$ | Decreases ($f' < f$) |
| (vii) | Toward $O$ | Away from $S$ | $f\left(\frac{v - v_0}{v - v_s}\right)$ | Depends on $v_s$ vs $v_0$ |
| (viii) | Away from $O$ | Toward $S$ | $f\left(\frac{v + v_0}{v + v_s}\right)$ | Depends on $v_0$ vs $v_s$ |

An important physical point: **the change in frequency depends only on the velocities of the source and observer, NOT on the distance between them.** For instance, an engine approaching a stationary listener at constant velocity produces the exact same pitch increase whether it is $1\text{ km}$ away or $10\text{ m}$ away. What changes with distance is the **intensity** ($I \propto 1/r^2$), not the frequency.

## Special Cases: Oblique Motion, Circular Motion, and Wind

Real-world problems rarely keep both source and observer on a single straight line in still air. Here is how the Doppler formula adapts.

### Oblique Motion (Line-of-Sight Component)

Only motion **along the line joining the source and observer** (the line of sight) changes the spacing of wavefronts reaching the observer. If a moving source's velocity $\vec{v}_s$ makes an angle $\theta$ with the line joining the source to a stationary detector at a given instant, we replace $v_s$ by its line-of-sight component $v_s \cos\theta$:

$$
f' = f\left(\frac{v}{v - v_s\cos\theta}\right)
$$

Because $\theta$ changes as the source moves, $f'$ is not constant:
- When $\theta < 90^\circ$ (approaching component), $f' > f$.
- When $\theta = 90^\circ$ (passing closest point, perpendicular to line of sight), $\cos 90^\circ = 0$, so $f' = f$.
- When $\theta > 90^\circ$ (receding component), $\cos\theta < 0$, so $f' < f$.

Similarly, if the observer moves at an angle, take the component $v_0 \cos\theta$ along the line of sight.

### Cases with Zero Doppler Effect

There is **no Doppler shift** ($f' = f$) in three important situations:
1. **Same direction, same speed:** If $S$ and $O$ move in the same direction with equal speed $v_s = v_0 = u$, then:

$$
f' = f\left(\frac{v - u}{v - u}\right) = f
$$

2. **Circular motion with one at the center:** If one object is at the center of a circle while the other moves along the circumference with uniform speed $u$, the velocity is tangent to the circle and always perpendicular ($90^\circ$) to the radius (the line of sight). Since $u\cos 90^\circ = 0$:

$$
f' = f\left(\frac{v \pm 0}{v \mp 0}\right) = f
$$

3. **Both at rest with wind blowing:** If both $S$ and $O$ are stationary and wind blows at speed $w$, the wave speed shifts to $v \pm w$ in both numerator and denominator:

$$
f' = f\left(\frac{(v \pm w) \pm 0}{(v \pm w) \mp 0}\right) = f
$$

### Effect of Wind

When the medium (air) itself moves at speed $w$ relative to the ground, the speed of sound relative to the ground changes:
- If wind blows **from source to detector**, sound is carried faster toward the detector: replace $v$ with $v + w$.
- If wind blows **from detector to source** (opposite to the sound propagation direction), sound is slowed down: replace $v$ with $v - w$.

## Supersonic Speed, Shock Waves, and Sonic Boom

The Doppler formulas above were derived assuming $v_s < v$ and $v_0 < v$. If $v_0 > v$ and the observer moves away from the source, the sound waves can never catch up to the observer. Conversely, what happens when the **source** moves faster than sound ($v_s > v$)?

![Schematic comparing wave propagation for subsonic, sonic, and supersonic source speeds forming a Mach cone](assets/mach-cone-comparison.webp)
*Figure: Wavefront patterns for subsonic, sonic, and supersonic motion, showing the conical shock front (Mach cone) formed when source speed exceeds sound speed.*

When $v_s > v$, the source travels at **supersonic speed** and outruns the spherical wavefronts it emits. The dimensionless ratio comparing the source speed to the speed of sound is called the **Mach number**:

$$
\text{Mach number} = \frac{v_s}{v}
$$

Because each new wavefront is emitted ahead of the previous ones, the spherical wavefronts overlap along a common tangent surface forming a **conical wavefront** of high-energy pressure waves with the source at its apex. These high-energy pressure waves are called **shock waves**.

To find the half-angle (semi-cone angle) $\theta$ of this cone, consider a time interval $t$:
- The wavefront emitted at the start of the interval expands into a sphere of radius $vt$.
- Meanwhile, the source advances a distance $v_s t$ along its path.
- Drawing a tangent from the current position of the source to that sphere forms a right-angled triangle with opposite side $vt$ and hypotenuse $v_s t$:

$$
\sin\theta = \frac{vt}{v_s t} = \frac{v}{v_s} = \frac{1}{\text{Mach No.}}
$$

$$
\theta = \sin^{-1}\left(\frac{v}{v_s}\right) = \sin^{-1}\left(\frac{1}{\text{Mach No.}}\right)
$$

When this conical shock wave sweeps past an observer on the ground, the sudden, intense jump in air pressure is heard as a loud bang called a **sonic boom**, which is powerful enough to shatter windows and damage buildings.

A common misconception is that a sonic boom happens only at the exact instant an aircraft "breaks the sound barrier" ($v_s = v$). In reality, **shock waves are generated continuously for as long as $v_s > v$**.

## Progressive Worked Examples

### Example 1: Circularly Moving Source and SHM Detector

A source of sound is moving along a circular orbit of radius $3\text{ m}$ with an angular velocity of $10\text{ rad/s}$. A sound detector located far away from the source executes linear simple harmonic motion along the line $BD$ with amplitude $BC = CD = 6\text{ m}$ and oscillation frequency $\frac{5}{\pi}\text{ s}^{-1}$. The source is at point $A$ when the detector is at point $B$. If the source emits a continuous sound wave of frequency $340\text{ Hz}$ and the velocity of sound is $330\text{ m/s}$, find the maximum and minimum frequencies recorded by the detector.

**Idea / Strategy:** Compare the time periods of the circular motion and the SHM to see if their phases stay synchronized, then find the maximum speed of the source and detector along the line of sight.

**Step 1: Compare time periods.**
The time period of the circular motion is:

$$
T_{\text{circle}} = \frac{2\pi}{\omega} = \frac{2\pi}{10} = \frac{\pi}{5}\text{ s}
$$

The time period of the detector's SHM is:

$$
T_{\text{SHM}} = \frac{1}{f_{\text{SHM}}} = \frac{1}{5/\pi} = \frac{\pi}{5}\text{ s}
$$

Since both have the same period and the same angular frequency $\omega = 10\text{ rad/s}$, they stay synchronized: when the source reaches the top or bottom of the circle (moving directly toward or away from the far-away detector), the detector passes through its mean position $C$ at maximum speed.

**Step 2: Find the speeds of source and detector.**
The speed of the source on the circular orbit is:

$$
v_s = r\omega = 3 \times 10 = 30\text{ m/s}
$$

For the detector executing SHM with amplitude $A = 6\text{ m}$:

$$
v_D = \omega\sqrt{A^2 - y^2} = 10\sqrt{6^2 - y^2}
$$

The maximum speed occurs at the mean position $C$ ($y = 0$):

$$
(v_D)_{\max} = 10 \times 6 = 60\text{ m/s}
$$

**Step 3: Calculate $f_{\max}$ and $f_{\min}$.**
The apparent frequency is maximum when both source and detector move directly toward each other at maximum line-of-sight speed:

$$
f_{\max} = f\left(\frac{v + v_{D,\max}}{v - v_s}\right) = 340\left(\frac{330 + 60}{330 - 30}\right) = 340\left(\frac{390}{300}\right) = 442\text{ Hz}
$$

The apparent frequency is minimum when both move directly away from each other at maximum line-of-sight speed:

$$
f_{\min} = f\left(\frac{v - v_{D,\max}}{v + v_s}\right) = 340\left(\frac{330 - 60}{330 + 30}\right) = 340\left(\frac{270}{360}\right) = 255\text{ Hz}
$$

### Example 2: Locomotive Approaching a Crossing at Right Angles to Observer's Road

A locomotive approaching a crossing at a speed of $80\text{ miles/hr}$ sounds a whistle of frequency $400\text{ Hz}$ when $1\text{ mile}$ from the crossing. There is no wind, and the speed of sound in air is $0.200\text{ mile/s}$. What frequency is heard by an observer $0.60\text{ miles}$ from the crossing on the straight road that crosses the railroad at right angles?

**Idea / Strategy:** Because the observer is off the railroad track, resolve the locomotive's velocity along the line of sight connecting the locomotive to the observer.

**Step 1: Find the geometry at the instant the whistle is sounded.**
Let $A$ be the locomotive, $B$ be the crossing, and $C$ be the observer. Since $AB = 1\text{ mile}$ and $BC = 0.60\text{ mile}$ are perpendicular:

$$
AC = \sqrt{1^2 + 0.6^2} = \sqrt{1.36} \approx 1.166\text{ miles}
$$

The angle $\theta$ between the track $AB$ and the line of sight $AC$ satisfies:

$$
\cos\theta = \frac{AB}{AC} = \frac{1}{1.166} \approx 0.857
$$

**Step 2: Convert the source speed to $\text{mile/s}$ and take the line-of-sight component.**
Converting $80\text{ miles/hr}$ to $\text{miles/s}$:

$$
v_s = \frac{80}{60 \times 60}\text{ mile/s}
$$

The component of $v_s$ along the line of sight toward the observer is:

$$
v_s\cos\theta = \frac{80}{3600} \times 0.857 \approx 0.019\text{ mile/s}
$$

**Step 3: Apply the Doppler formula for a moving source.**

$$
f' = f\left(\frac{v}{v - v_s\cos\theta}\right) = 400\left(\frac{0.200}{0.200 - 0.019}\right) = 400\left(\frac{0.200}{0.181}\right) \approx 442\text{ Hz}
$$

### Example 3: Sonometer Wire and Moving Tuning Fork Producing Beats

A sonometer wire under a tension of $64\text{ N}$ vibrating in its fundamental mode is in resonance with a vibrating tuning fork. The vibrating portion of the sonometer wire has a length of $10\text{ cm}$ and mass $1\text{ g}$. The vibrating tuning fork is now moved away from the vibrating wire at a constant speed, and an observer standing near the sonometer hears $1\text{ beat/s}$. Calculate the speed with which the tuning fork is moved, given that the speed of sound in air is $300\text{ m/s}$.

**Idea / Strategy:** First find the fundamental frequency of the sonometer wire (which equals the tuning fork's true frequency $f$ by initial resonance). Then use the Doppler formula for a receding source and the small-speed binomial approximation to relate the beat frequency to $u$.

**Step 1: Find the frequency of the sonometer wire.**
Here $L = 10\text{ cm} = 10^{-1}\text{ m}$, $M = 1\text{ g} = 10^{-3}\text{ kg}$, and $T = 64\text{ N}$. With linear mass density $m = M/L$:

$$
f_s = \frac{1}{2L}\sqrt{\frac{T}{m}} = \frac{1}{2}\sqrt{\frac{T}{ML}} = \frac{1}{2}\sqrt{\frac{64}{10^{-3} \times 10^{-1}}} = \frac{1}{2}\sqrt{64 \times 10^4} = \frac{800}{2} = 400\text{ Hz}
$$

Since the tuning fork was initially in resonance with the wire, its true frequency is $f = f_s = 400\text{ Hz}$.

**Step 2: Find the apparent frequency of the receding tuning fork.**
When the tuning fork moves away from the observer at speed $u$, the apparent frequency heard is:

$$
f_R = f\left(\frac{v}{v + u}\right) = f\left(1 + \frac{u}{v}\right)^{-1}
$$

Because $f_R$ produces only $1\text{ beat/s}$ with $f = 400\text{ Hz}$, $u \ll v$, so we can approximate:

$$
f_R \approx f\left(1 - \frac{u}{v}\right)
$$

**Step 3: Solve for $u$ from the beat frequency.**
The beat frequency is:

$$
\Delta f = f - f_R = f\left(\frac{u}{v}\right)
$$

Substituting $\Delta f = 1\text{ Hz}$, $f = 400\text{ Hz}$, and $v = 300\text{ m/s}$:

$$
u = v\left(\frac{\Delta f}{f}\right) = 300\left(\frac{1}{400}\right) = 0.75\text{ m/s}
$$

### Example 4: Band Moving Toward a Wall Followed by a Motorist

A band playing music at a frequency $f$ is moving toward a wall at a speed $v_B$. A motorist is following the band with a speed $v_m$. If $v$ is the speed of sound, obtain an expression for the beat frequency heard by the motorist.

**Idea / Strategy:** The motorist hears two sounds: (1) direct sound from the receding band, and (2) reflected sound from the stationary wall, which first receives a Doppler-shifted frequency from the approaching band.

**Step 1: Frequency $f_1$ of the direct sound.**
The motorist (observer) moves toward the band at speed $v_m$, while the band (source) moves away from the motorist at speed $v_B$ (Case viii):

$$
f_1 = f\left(\frac{v + v_m}{v + v_B}\right)
$$

**Step 2: Frequency $f'$ reaching the wall, and reflected frequency $f_2$ heard by the motorist.**
The band moves toward the stationary wall at speed $v_B$, so the frequency striking the wall is:

$$
f' = f\left(\frac{v}{v - v_B}\right)
$$

The wall reflects this sound without changing its frequency, acting as a stationary source of frequency $f'$. The motorist moves toward the wall at speed $v_m$, so the reflected frequency heard is:

$$
f_2 = f'\left(\frac{v + v_m}{v}\right) = f\left(\frac{v}{v - v_B}\right)\left(\frac{v + v_m}{v}\right) = f\left(\frac{v + v_m}{v - v_B}\right)
$$

**Step 3: Compute the beat frequency.**

$$
\Delta f = f_2 - f_1 = f(v + v_m)\left(\frac{1}{v - v_B} - \frac{1}{v + v_B}\right) = \frac{2f v_B(v + v_m)}{v^2 - v_B^2}
$$

### Example 5: Train Approaching a Hill in Wind (Echo Distance and Frequency)

A train approaching a hill at a speed of $40\text{ km/hr}$ sounds a whistle of frequency $580\text{ Hz}$ when it is at a distance of $1\text{ km}$ from the hill. A wind with speed $40\text{ km/hr}$ is blowing in the direction of motion of the train. Find (a) the frequency of the whistle as heard by an observer on the hill, and (b) the distance from the hill at which the echo from the hill is heard by the driver and its frequency. (Velocity of sound in air $= 1200\text{ km/hr}$.)

**Idea / Strategy:** Adjust the speed of sound for wind in each leg of travel ($v + w$ going toward the hill, $v - w$ returning from the hill), and equate the travel times of the train and the sound wave to locate the echo point.

**Step 1: Part (a)   Frequency heard by an observer on the hill.**
The train approaches the stationary observer on the hill, and the wind blows in the same direction (from source to observer), so $v \to v + w = 1200 + 40 = 1240\text{ km/hr}$:

$$
f_A = f\left(\frac{v + w}{(v + w) - v_s}\right) = 580\left(\frac{1200 + 40}{(1200 + 40) - 40}\right) = 580\left(\frac{1240}{1200}\right) \approx 599.3\text{ Hz}
$$

**Step 2: Part (b)   Distance $x$ from the hill where the driver hears the echo.**
Let $x$ (in $\text{km}$) be the distance of the train from the hill when the driver hears the echo. In that time, the train travels a distance $(1 - x)\text{ km}$ at $40\text{ km/hr}$. Meanwhile, the sound travels $1\text{ km}$ to the hill with the wind at $(v + w) = 1240\text{ km/hr}$, and returns $x\text{ km}$ against the wind at $(v - w) = 1160\text{ km/hr}$.

Equating the times:

$$
\frac{1 - x}{40} = \frac{1}{1240} + \frac{x}{1160}
$$

Rearranging for $x$:

$$
\frac{1}{40} - \frac{1}{1240} = x\left(\frac{1}{40} + \frac{1}{1160}\right)
$$

$$
\frac{30}{1240} = x\left(\frac{30}{1160}\right) \implies x = \frac{1160}{1240} = \frac{29}{31}\text{ km} \approx 935.5\text{ m}
$$

**Step 3: Frequency of the echo heard by the driver.**
Now the hill acts as a stationary source of frequency $f_A$, and the driver is an observer moving toward the hill at $v_D = 40\text{ km/hr}$. Since the reflected sound travels against the wind, $v \to v - w = 1200 - 40 = 1160\text{ km/hr}$:

$$
f_2 = f_A\left(\frac{(v - w) + v_D}{v - w}\right) = 599.33 \times \left(\frac{1160 + 40}{1160}\right) = 599.33 \times \frac{1200}{1160} = 620\text{ Hz}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| General Doppler Shift | $f' = f\left(\frac{v \pm v_0}{v \mp v_s}\right)$ | Apparent frequency ($\text{Hz}$); upper signs for approach, lower for separation |
| Oblique Source Motion | $f' = f\left(\frac{v}{v - v_s\cos\theta}\right)$ | $\theta$ is angle between $\vec{v}_s$ and line of sight |
| Wind Adjustment | $v \to v \pm w$ | $+w$ if wind blows from $S$ to $O$; $-w$ if from $O$ to $S$ |
| Mach Number | $\text{Mach No.} = \frac{v_s}{v}$ | Dimensionless ratio of source speed to sound speed |
| Shock-Wave Half-Angle | $\theta = \sin^{-1}\left(\frac{v}{v_s}\right) = \sin^{-1}\left(\frac{1}{\text{Mach No.}}\right)$ | Semi-cone angle of conical shock wavefront |

## Common Mistakes and JEE Traps

1. **Swapping numerator and denominator signs:**
   - **Wrong:** Putting $v_s$ in the numerator and $v_0$ in the denominator, or using $(v + v_s)$ when the source approaches.
   - **Right:** Observer motion is always in the **numerator** ($v \pm v_0$), and source motion is always in the **denominator** ($v \mp v_s$). Always check physically: approach must increase $f'$, separation must decrease $f'$.

2. **Thinking pitch changes with distance:**
   - **Wrong:** Assuming the apparent frequency grows higher and higher as a constant-speed train gets closer.
   - **Right:** At constant velocity along the line of sight, $f'$ is constant regardless of distance ($1\text{ km}$ or $10\text{ m}$); only the **intensity** ($I \propto 1/r^2$) increases as the source nears.

3. **Forgetting to take the line-of-sight component in 2D motion:**
   - **Wrong:** Plugging the full speed $v_s$ into the Doppler formula when a train or car moves past an off-road observer.
   - **Right:** Always project velocities onto the line joining $S$ and $O$ ($v_s\cos\theta$). When $\theta = 90^\circ$ (such as circular motion with one object at the center), $f' = f$.

4. **Thinking a sonic boom happens only once:**
   - **Wrong:** Believing shock waves are emitted only at the instant $v_s$ crosses $v$ ("breaking the sound barrier").
   - **Right:** Shock waves and the conical wavefront are generated **continuously** for as long as $v_s > v$.

## Quick Check (Try It Yourself)

1. A stationary source emits sound of frequency $500\text{ Hz}$ in still air ($v = 340\text{ m/s}$). An observer moves toward the source at $34\text{ m/s}$. What frequency does the observer hear?

<details>
<summary>Show Answer & Explanation</summary>

Using Case (iii) for an observer moving toward a stationary source:

$$f' = f\left(\frac{v + v_0}{v}\right) = 500\left(\frac{340 + 34}{340}\right) = 500\left(\frac{374}{340}\right) = 550\text{ Hz}$$

</details>

2. A siren is mounted on a merry-go-round rotating at a constant angular speed, and a listener stands directly at the center of rotation. Does the listener hear a higher pitch, lower pitch, or the true frequency $f$?

<details>
<summary>Show Answer & Explanation</summary>

The listener hears the **true frequency $f$** (no Doppler effect). Because the siren moves tangentially along the circle while the line of sight to the center is along the radius, the angle between velocity and line of sight is always $90^\circ$. Thus $v_s \cos 90^\circ = 0$, giving $f' = f$.

</details>

3. A supersonic jet flies at Mach $2.0$. What is the half-angle $\theta$ of the conical shock-wave wavefront trailing behind it?

<details>
<summary>Show Answer & Explanation</summary>

Using the shock-wave half-angle relation:

$$\sin\theta = \frac{1}{\text{Mach No.}} = \frac{1}{2.0} = 0.5$$

$$\theta = \sin^{-1}(0.5) = 30^\circ$$

</details>

