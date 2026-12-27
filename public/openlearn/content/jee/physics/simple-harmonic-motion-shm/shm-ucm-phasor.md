## Introduction

Tracking a mass oscillating back and forth on a spring or a pendulum swinging to and fro can feel tricky because its speed and direction are constantly changing. Yet there is a remarkably simple geometric trick that turns this back-and-forth motion into something much easier to visualize: **uniform circular motion (UCM)**.

Think of a Ferris wheel turning at a steady speed in the evening sun. If you watch the shadow of a single cabin cast onto a vertical wall beside the wheel, the cabin itself moves in a smooth circle at constant speed, while its shadow on the wall moves up and down, slowing to a stop at the top and bottom and speeding up through the middle. That shadow is executing **simple harmonic motion (SHM)**.

Before diving in, make sure you are comfortable with basic trigonometry ($\sin \theta$ and $\cos \theta$ in right-angled triangles), radians and degrees ($\pi\text{ rad} = 180^\circ$), and the basic kinematics of SHM (mean position, extreme positions at $\pm A$, amplitude $A$, angular frequency $\omega$, and time period $T = \frac{2\pi}{\omega}$).

## SHM as a Projection of Uniform Circular Motion

To connect circular motion to straight-line oscillation, imagine a reference particle moving counterclockwise along a circle of radius $A$ with a constant angular speed $\omega$. We call this rotating radius vector a **phasor**. As the particle goes around the circle, we track its shadow (projection) onto the vertical diameter (or horizontal diameter).

![Unit circle projection compared with a sine wave graph](assets/periodic-sine-projection-svg.webp)
*Figure: Projecting uniform circular motion onto a vertical axis produces a sinusoidal oscillation over time.*

Suppose the reference particle starts from position $P$ (along the horizontal axis, corresponding to the mean position) at $t = 0$ and rotates counterclockwise by an angle $\theta = \omega t$ in time $t$ to reach position $Q$. Dropping a perpendicular from $Q$ to the horizontal diameter gives a right-angled triangle $PQR$ with hypotenuse $PQ = A$:

$$
\sin \theta = \frac{QR}{PQ} = \frac{y}{A} \implies y = A \sin \theta = A \sin(\omega t)
$$

$$
\cos \theta = \frac{PR}{PQ} = \frac{x}{A} \implies x = A \cos \theta = A \cos(\omega t)
$$

Here, $y$ is the projection on the vertical diameter and $x$ is the projection on the horizontal diameter. Notice that both projections represent SHM of amplitude $A$ and angular frequency $\omega$.

What if the reference particle does not start at the mean position at $t = 0$, but instead starts at some initial angle $\phi$ above the horizontal axis? Then after time $t$, it rotates by an additional angle $\theta = \omega t$, so its total angle from the horizontal axis is $\theta + \phi = \omega t + \phi$. From the right-angled triangle formed with the vertical projection $y$, we get the general SHM equation:

$$
y = A \sin(\theta + \phi) = A \sin(\omega t + \phi)
$$

### Mapping UCM Quadrants to SHM Segments

As the reference particle completes one full counterclockwise revolution around the circle, its projection on the vertical diameter completes one full oscillation. Dividing the circle into four quadrants marked by $P$ ($0$), $Q$ ($\pi/2$), $R$ ($\pi$), and $S$ ($3\pi/2$) lets us read off the exact position and direction of the SHM particle at a glance.

| UCM Quadrant | Angle Range | SHM Segment (Vertical Projection) | Direction of Motion |
| :--- | :--- | :--- | :--- |
| From $P$ to $Q$ | $0$ to $\frac{\pi}{2}$ | Mean position ($MP$) to positive extreme ($+A$) | Moving away from $MP$ (upward) |
| From $Q$ to $R$ | $\frac{\pi}{2}$ to $\pi$ | Positive extreme ($+A$) to mean position ($MP$) | Moving toward $MP$ (downward) |
| From $R$ to $S$ | $\pi$ to $\frac{3\pi}{2}$ | Mean position ($MP$) to negative extreme ($-A$) | Moving away from $MP$ (downward) |
| From $S$ to $P$ | $\frac{3\pi}{2}$ to $2\pi$ | Negative extreme ($-A$) to mean position ($MP$) | Moving toward $MP$ (upward) |

This table is a powerful problem-solving shortcut: knowing both the displacement and the direction of motion uniquely pins down which quadrant the phasor is in.

## Phase, Initial Phase, and Phase Difference

When describing an oscillating particle using $y = A \sin(\omega t + \phi)$, the entire argument inside the sine function tells us both *where* the particle is and *which way* it is heading.

![Plot of simple harmonic motion showing amplitude and period](assets/shm-displacement-wave.webp)
*Figure: Sinusoidal displacement curve illustrating amplitude and period of simple harmonic motion.*

- **Phase:** The total angle $(\omega t + \phi)$ at time $t$. It specifies the instantaneous state of motion (position and direction of velocity) of the particle.
- **Initial Phase ($\phi$):** The phase at $t = 0$. Geometrically, it is the angle made by the phasor at $t = 0$ with the reference axis.
- **Phase Difference ($\Delta\phi$):** The difference between the phases of two particles (or between two states of the same particle at different times). On the reference circle, $\Delta\phi$ is simply the angle between the two phasors.

## Two Particles Performing SHM on the Same Path

Consider two particles $P_1$ and $P_2$ executing SHM along the same straight line with the **same angular frequency $\omega$** and the **same amplitude $A$**, but with different initial phases $\phi_1$ and $\phi_2$.

Because both phasors rotate at the exact same angular speed $\omega$, the angle between them remains constant at all times:

$$
\Delta\phi = (\omega t + \phi_2) - (\omega t + \phi_1) = \phi_2 - \phi_1 = \text{constant}
$$

Using a single reference circle of radius $A$ with both phasors rotating together like the hands of a locked clock makes solving crossing and separation problems almost purely geometric.

### Condition of Crossing

Two particles moving along the same line cross each other when they are at the exact same displacement from the mean position at the same instant:

$$
x_P = x_Q
$$

On the reference circle (where vertical height represents displacement $y$, or horizontal position represents $x$), two phasors of equal length $A$ have the same vertical displacement when their tips lie on the **same horizontal line**. Because the two phasors maintain a constant angle $\Delta\phi$ between them, they lie on the same horizontal line when they are placed symmetrically on either side of the vertical axis, each making an angle $\frac{\Delta\phi}{2}$ with the vertical axis. At the instant of crossing, they move in opposite directions with equal speeds, and their common distance from the mean position is $A \cos\left(\frac{\Delta\phi}{2}\right)$.

## Worked Examples

### Example 1: Writing SHM Equations from a $t = 0$ Reference Circle

**Idea / Strategy:** Read each particle's displacement and direction of motion from the $t = 0$ diagram to locate its phasor in the correct quadrant, find its initial phase $\phi$, and write $x = A \sin(\omega t + \phi)$.

Suppose at $t = 0$, two particles of amplitude $A$ and angular frequency $\omega$ are shown on a reference circle:
- Particle 1 is at displacement $+\frac{A}{2}$ and is moving from the mean position toward the positive extreme.
- Particle 2 is at displacement $-\frac{A}{\sqrt{2}}$ in the third quadrant (past $\pi$ by $\frac{\pi}{4}$), moving toward the negative extreme.

Find the SHM equation for both particles, and determine the phase difference $\Delta\phi$ between them.

**Step 1: Write the equation for Particle 1.**
Since Particle 1 is at $x = +\frac{A}{2}$ and moving from mean position to positive extreme, its phasor is in the first quadrant ($P$ to $Q$). Substituting $t = 0$ into $x = A \sin(\omega t + \phi_1)$:

$$
\frac{A}{2} = A \sin \phi_1 \implies \sin \phi_1 = \frac{1}{2} \implies \phi_1 = \frac{\pi}{6}
$$

Therefore, the equation of SHM for Particle 1 is:

$$
x_1 = A \sin\left(\omega t + \frac{\pi}{6}\right)
$$

**Step 2: Write the equation for Particle 2.**
Particle 2 is at $t = 0$ in the third quadrant, past $\pi$ by an angle $\phi'$, so its phase is $\pi + \phi'$:

$$
x_2 = A \sin(\omega t + \pi + \phi') = -A \sin(\omega t + \phi')
$$

At $t = 0$, $x_2 = -\frac{A}{\sqrt{2}}$:

$$
-\frac{A}{\sqrt{2}} = -A \sin \phi' \implies \sin \phi' = \frac{1}{\sqrt{2}} \implies \phi' = \frac{\pi}{4}
$$

So its initial phase is $\phi_2 = \pi + \frac{\pi}{4} = \frac{5\pi}{4}$, and the equation of SHM for Particle 2 is:

$$
x_2 = A \sin\left(\omega t + \frac{5\pi}{4}\right)
$$

**Step 3: Find the phase difference from the reference circle.**
Alternatively, reading the angles directly from the reference circle (where Particle 1 is at $\frac{\pi}{6}$ and Particle 2 is at $\frac{5\pi}{4}$, or equivalently $\frac{3\pi}{4}$ ahead in the counterclockwise direction from the negative side), the phase difference between them is:

$$
\Delta\phi = \frac{\pi}{6} + \frac{3\pi}{4} = \frac{2\pi + 9\pi}{12} = \frac{11\pi}{12}
$$

### Example 2: Finding Phase Difference from Circular Phasor Positions

**Idea / Strategy:** Even when two particles have different amplitudes ($A$ and $2A$), they share the same angular frequency $\omega$, so we can place each on its own reference circle and measure the angle between their phasors.

Two particles execute SHM on the same straight line with amplitudes $A$ and $2A$ and the same angular frequency $\omega$. At a certain instant, the first particle is at a distance $\frac{A}{\sqrt{2}}$ from the origin (on the positive side) and is moving toward the mean position, while the second particle is at the extreme position on the opposite side of the mean position ($-2A$). Find the phase difference between the two particles.

**Step 1: Locate the phasor of the first particle.**
The first particle is at $+\frac{A}{\sqrt{2}}$ and moving **toward** the mean position. From our quadrant mapping table, moving from the positive extreme toward the mean position corresponds to the second quadrant ($Q$ to $R$), or symmetrically, an angle of $45^\circ$ above the horizontal axis. Specifically:

$$
\sin \theta_1 = \frac{A/\sqrt{2}}{A} = \frac{1}{\sqrt{2}}
$$

Because it is moving toward the mean position, its phasor is at $45^\circ$ above the horizontal axis (in the quadrant returning to the mean position, i.e., $45^\circ$ from the horizontal reference).

**Step 2: Locate the phasor of the second particle.**
The second particle is at the negative extreme position ($-2A$). On the reference circle, the negative extreme lies at the bottom vertical point, which is $90^\circ$ below the horizontal axis.

**Step 3: Calculate the phase difference $\Delta\phi$.**
Measuring the angle between the two phasors on their circles: the first phasor is $45^\circ$ above the horizontal axis, and the second phasor is $90^\circ$ below the horizontal axis. Adding the two angles gives:

$$
\Delta\phi = 45^\circ + 90^\circ = 135^\circ
$$

### Example 3: Calculating Crossing Time for Two Particles Approaching Each Other

**Idea / Strategy:** Plot both particles on the same reference circle at $t = 0$ using their positions and directions. Rotate both phasors counterclockwise at the same rate $\omega$ until they lie on the same horizontal line, then convert the rotated angle $\Delta\theta$ into time using $\Delta t = \frac{\Delta\theta}{\omega}$.

Two particles perform SHM along the same straight line about the same equilibrium position with equal amplitude $A$ and equal time period $T$. At $t = 0$, particle 1 is at displacement $y_1 = +A$ and particle 2 is at $y_2 = -\frac{A}{2}$, and they are approaching each other. After what time do they cross each other?

**Step 1: Place both phasors at $t = 0$.**
- Particle 1 is at $y_1 = +A$ (the positive extreme). Its phasor points straight up at the top of the circle ($90^\circ$ from the $+x$ axis), and its velocity arrow points left (counterclockwise) as it begins moving downward toward the mean position.
- Particle 2 is at $y_2 = -\frac{A}{2}$ and is approaching particle 1, meaning it is moving upward toward the mean position. From the quadrant table, moving from the negative extreme to the mean position corresponds to the fourth quadrant ($S$ to $P$). Since $\sin 30^\circ = \frac{1}{2}$, its phasor is $30^\circ$ below the $+x$ axis (angle $-30^\circ$).

**Step 2: Determine the crossing configuration.**
The initial angular separation between the two phasors is $90^\circ - (-30^\circ) = 120^\circ$. Since both phasors rotate counterclockwise at the same angular speed $\omega$, they maintain this $120^\circ$ separation.

They cross each other when both phasors lie on the **same horizontal line**. To be at the same height while separated by $120^\circ$, they must be symmetric about the vertical axis, meaning each phasor makes an angle of $\frac{120^\circ}{2} = 60^\circ$ with the vertical axis!

**Step 3: Find the angle rotated and the crossing time $\Delta t$.**
At $t = 0$, particle 1 was at the top vertical axis ($0^\circ$ from the vertical). At crossing, particle 1 is $60^\circ$ past the top vertical axis (into the second quadrant), while particle 2 has rotated from $30^\circ$ below the $+x$ axis to $60^\circ$ before the top vertical axis (i.e., $30^\circ$ above the $+x$ axis).

Thus, both phasors have rotated counterclockwise by an angle:

$$
\Delta\theta = 60^\circ = \frac{\pi}{3}\text{ rad}
$$

Using $\omega = \frac{2\pi}{T}$, the time taken to cross is:

$$
\Delta t = \frac{\Delta\theta}{\omega} = \frac{\pi / 3}{2\pi / T} = \frac{T}{6}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Vertical UCM projection | $y = A \sin(\omega t + \phi)$ | Displacement from mean position ($\text{m}$) |
| Horizontal UCM projection | $x = A \cos(\omega t)$ | Displacement when starting at $+A$ ($\text{m}$) |
| Angular displacement | $\theta = \omega t$ | Angle swept by phasor in time $t$ ($\text{rad}$) |
| Angular frequency | $\omega = \frac{2\pi}{T}$ | Rate of rotation of phasor ($\text{rad/s}$) |
| Constant phase difference | $\Delta\phi = \phi_2 - \phi_1$ | Angle between two phasors with same $\omega$ ($\text{rad}$ or degrees) |
| Crossing condition | $x_P = x_Q$ | Phasors lie on the same horizontal line |
| Time to rotate by $\Delta\theta$ | $\Delta t = \frac{\Delta\theta}{\omega} = \frac{\Delta\theta}{2\pi}T$ | Time interval between two phasor states ($\text{s}$) |

## Common Mistakes and JEE Traps

- **Wrong:** Choosing the quadrant solely from the displacement $y$ (for example, assuming $y = +\frac{A}{2}$ always means $\phi = 30^\circ$).
  **Right:** Two positions on the reference circle share the same $y$ (e.g., $30^\circ$ and $150^\circ$). Always check the **direction of motion** (toward or away from the mean position) to pick the unique quadrant.

- **Wrong:** Rotating the reference phasor clockwise for one particle and counterclockwise for another when they move in opposite directions.
  **Right:** Both phasors ALWAYS rotate **counterclockwise** at angular speed $\omega$. Opposite directions of SHM motion simply mean the phasors are on opposite sides (left vs. right) of the reference circle.

- **Wrong:** Confusing the total phase difference $\Delta\phi$ with the angle rotated $\Delta\theta$ when finding crossing time.
  **Right:** When two phasors with separation $\Delta\phi$ cross, they become symmetric about the vertical axis (each at $\frac{\Delta\phi}{2}$ from the vertical). The time to cross depends on how far the phasors must rotate ($\Delta\theta$) from their $t = 0$ positions to reach that symmetric configuration.

## Quick Check (Try It Yourself)

1. A particle executes SHM with amplitude $A$ and angular frequency $\omega$. At $t = 0$, it is at $y = +\frac{A}{2}$ and moving toward the mean position. What is its initial phase $\phi$ (in radians, measured counterclockwise from the $+x$ axis)?

<details>
<summary>Show Answer & Explanation</summary>

At $t = 0$, $y = +\frac{A}{2}$ gives $\sin\phi = \frac{1}{2}$, which corresponds to $\frac{\pi}{6}$ (1st quadrant) or $\frac{5\pi}{6}$ (2nd quadrant). Since the particle is moving **toward the mean position** from the positive side, it is in the $Q$ to $R$ segment (2nd quadrant). Therefore:

$$\phi = \frac{5\pi}{6}\text{ rad}$$

</details>

2. Two particles perform SHM on the same straight line with the same amplitude $A$ and angular frequency $\omega$. Their phasors have a constant phase difference of $\Delta\phi = \frac{\pi}{3}$. What is their common distance from the mean position when they cross each other?

<details>
<summary>Show Answer & Explanation</summary>

When the two phasors lie on the same horizontal line, they are symmetric about the vertical axis, so each makes an angle $\frac{\Delta\phi}{2} = \frac{\pi}{6}$ ($30^\circ$) with the vertical axis. Their vertical distance from the horizontal axis (mean position) is:

$$y = A \cos\left(\frac{\Delta\phi}{2}\right) = A \cos\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}A$$

</details>

3. A particle starts from the negative extreme ($y = -A$) at $t = 0$ and moves toward the mean position. How much time does it take to reach $y = -\frac{A}{2}$?

<details>
<summary>Show Answer & Explanation</summary>

At $t = 0$, the phasor is at the bottom vertical point ($-A$, or $270^\circ$). To reach $y = -\frac{A}{2}$ while moving toward the mean position, the phasor rotates counterclockwise into the 4th quadrant to $30^\circ$ below the $+x$ axis ($330^\circ$). The angle rotated is:

$$
\Delta\theta = 330^\circ - 270^\circ = 60^\circ = \frac{\pi}{3}\text{ rad}
$$

Therefore, the time taken is:

$$
\Delta t = \frac{\Delta\theta}{\omega} = \frac{\pi/3}{2\pi/T} = \frac{T}{6}
$$

</details>

