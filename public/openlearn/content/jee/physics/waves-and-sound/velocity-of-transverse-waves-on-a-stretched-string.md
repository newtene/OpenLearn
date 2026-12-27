## Introduction

Have you ever wondered why tightening a guitar string raises its pitch, while thicker bass strings produce much deeper notes? Both effects come down to one fundamental idea: how fast a transverse disturbance travels along a stretched string. Understanding the **velocity of transverse waves on a stretched string** lets us predict wave speeds, musical frequencies, and signal travel times in any taut rope, wire, or cable.

![Snapshot of a transverse wave showing amplitude, wavelength, crest, trough, and propagation direction](assets/snapshot-transverse-wave.webp)
*Figure: A snapshot of a transverse wave illustrating amplitude, wavelength, crest, trough, and direction of propagation.*

Think of snapping a long garden hose or a jump rope held taut by a friend. The "bump" (or pulse) you create races down the rope. If your friend pulls the rope tighter, the pulse zips across noticeably faster. If you swap the light rope for a heavy, thick anchor chain under the same pull, the pulse lumbers along much more slowly.

Before diving in, make sure you are comfortable with:
- Newton's second law ($F = ma$) and centripetal acceleration ($a_c = \frac{v^2}{R}$)
- Tension in strings and basic static equilibrium (including inclined planes and buoyancy)
- The wave relation $v = f\lambda$ and fundamental standing-wave condition $L = \frac{\lambda}{2}$

---

## Why Tension and Mass Density Control Wave Speed

For a transverse mechanical wave to travel along a string, the string must be **under tension** ($T$). If tension drops to zero, there is no restoring force to pull displaced segments back to equilibrium, so the wave speed drops to zero and no transverse wave can propagate.

Two physical properties of the string determine the wave speed $v$:
1. **Tension ($T$):** A tighter string pulls displaced particles back toward the straight equilibrium line more strongly, accelerating the disturbance faster.
2. **Linear mass density ($\mu$):** Defined as mass per unit length ($\mu = \frac{M}{L}$), it measures the inertia of the string. A heavier string resists acceleration, slowing the wave down.

---

## Deriving the Wave Speed: Pulse Frame Analysis

To find the exact formula for $v$, we use a clever change of reference frame. Instead of watching a pulse race past a stationary string, we ride alongside the pulse so the pulse shape appears frozen in space.

![Small segment of a stretched string showing tangential tension forces at both ends](assets/string-element-tension.webp)
*Figure: Tension forces acting tangentially on a small curved element of a stretched string.*

### Step 1: Switch to the Pulse Reference Frame

Consider a transverse pulse moving to the right with speed $v$ along a taut string of uniform linear mass density $\mu$. Let us place an observer at the center of the pulse, moving to the right at the same speed $v$.

To this moving observer, the pulse peak stays stationary, while every small segment of the string appears to flow **backward** (to the left) through the curved shape of the pulse at speed $v$.

### Step 2: Free-Body Diagram of a Small Arc Element

Focus on a tiny segment of length $\Delta l$ right at the top of the pulse. Because the segment is very short, we can approximate it as a circular arc of radius $R$ subtending a small angle $2\Delta\theta$ at the center of curvature.

By geometry, the arc length is:

$$
\Delta l = R (2\Delta\theta)
$$

Now examine the forces acting on this small element (neglecting gravity, since tension is much larger):
- **At the left end:** Tension $T$ pulls tangentially downward and to the left at an angle $\Delta\theta$ below the horizontal.
- **At the right end:** Tension $T$ pulls tangentially downward and to the right at an angle $\Delta\theta$ below the horizontal.

Let us resolve the tension forces into horizontal and vertical (radial) components:
- **Horizontal components:** $T\cos(\Delta\theta)$ to the left and $T\cos(\Delta\theta)$ to the right cancel each other out completely.
- **Radial (inward) components:** Both ends pull inward toward the center of the circle with $T\sin(\Delta\theta)$.

### Step 3: Net Restoring Force and Small-Angle Approximation

Adding the two inward components gives the net restoring force $F$ directed toward the center of curvature:

$$
F = 2T \sin(\Delta\theta)
$$

Because the segment is tiny, $\Delta\theta$ is very small (in radians), so $\sin(\Delta\theta) \approx \Delta\theta$. Substituting this and using $2\Delta\theta = \frac{\Delta l}{R}$:

$$
F \approx 2T(\Delta\theta) = \frac{T\,\Delta l}{R}
$$

### Step 4: Equate to Centripetal Force

In the pulse frame, this string element of mass $\Delta m = \mu\,\Delta l$ is moving along a circular arc of radius $R$ at speed $v$. Therefore, it experiences a centripetal acceleration $a = \frac{v^2}{R}$ toward the center of curvature.

Applying Newton's second law ($F = \Delta m \cdot a$) along the radial direction:

$$
\frac{T\,\Delta l}{R} = (\mu\,\Delta l)\frac{v^2}{R}
$$

Notice that both $\Delta l$ and $R$ cancel out cleanly from both sides, leaving:

$$
v^2 = \frac{T}{\mu}
$$

Taking the square root gives the speed of a transverse wave on a stretched string:

$$
v = \sqrt{\frac{T}{\mu}}
$$

This remarkable result shows that **wave speed depends only on the tension $T$ and linear mass density $\mu$**, and not on the shape, amplitude, or frequency of the pulse.

```mermaid
flowchart TD
    A["Identify the string system"] --> B{"Is tension T constant along the string?"}
    B -- "Yes" --> C["Find T from static equilibrium or hanging mass"]
    C --> D["Compute v = sqrt(T / mu)"]
    B -- "No (e.g., heavy hanging rope)" --> E["Express T(x) as weight below position x"]
    E --> F["Compute local speed v(x) = sqrt(T(x) / mu)"]
    F --> G["Integrate dt = dx / v(x) for travel time"]
```

---

## Worked Examples

### Example 1: Submerged Hanging Weight and Fundamental Frequency

A wire of uniform cross-section is stretched between two points $1\text{ m}$ apart. The wire is fixed at one end, and a weight of $9\text{ kg}$ hung over a pulley at the other end produces a fundamental frequency of $750\text{ Hz}$.
- (a) What is the velocity of transverse waves propagating in the wire?
- (b) If the suspended weight is now submerged in a liquid of density $\frac{5}{9}$ that of the weight, what will be the new velocity and frequency of the waves propagating along the wire?

![First three standing wave modes on a stretched string of length L fixed at both ends](assets/standing-waves-string-svg.webp)
*Figure: Standing wave modes on a stretched string of length L fixed at both ends, starting with the fundamental mode.*

**Idea / Strategy:** First use the fundamental standing-wave condition ($\frac{\lambda}{2} = L$) with $v = f\lambda$ to find the initial wave speed. Then use $v \propto \sqrt{T}$ to see how the buoyant reduction in tension lowers both $v$ and $f$ while $\lambda$ stays fixed.

#### Part (a): Initial Wave Velocity

For a string fixed at both ends vibrating in its fundamental mode, the length $L$ equals half a wavelength:

$$
\frac{\lambda}{2} = L \implies \lambda = 2L = 2 \times 1\text{ m} = 2\text{ m}
$$

Using $v = f\lambda$ with $f_A = 750\text{ Hz}$:

$$
v_A = f_A \lambda = 750\text{ Hz} \times 2\text{ m} = 1500\text{ m/s}
$$

#### Part (b): Velocity and Frequency After Submerging the Weight

Let the density of the hanging weight be $\rho$ and the density of the liquid be $\sigma = \frac{5}{9}\rho$. When submerged, the upward buoyant force reduces the effective weight (and hence the tension in the wire) via the effective gravity $g'$:

$$
g' = g\left(1 - \frac{\sigma}{\rho}\right)
$$

Since $v = \sqrt{\frac{T}{\mu}}$ and $\mu$ is unchanged, the ratio of the new velocity $v_B$ to the initial velocity $v_A$ is:

$$
\frac{v_B}{v_A} = \sqrt{\frac{T_B}{T_A}} = \sqrt{\frac{Mg'}{Mg}} = \sqrt{1 - \frac{\sigma}{\rho}}
$$

Substituting $v_A = 1500\text{ m/s}$ and $\frac{\sigma}{\rho} = \frac{5}{9}$:

$$
v_B = 1500 \sqrt{1 - \frac{5}{9}} = 1500 \sqrt{\frac{4}{9}} = 1500 \times \frac{2}{3} = 1000\text{ m/s}
$$

Because the distance between supports is still $L = 1\text{ m}$, the fundamental wavelength remains $\lambda = 2\text{ m}$. Therefore, the new fundamental frequency is:

$$
f_B = \frac{v_B}{\lambda} = \frac{1000\text{ m/s}}{2\text{ m}} = 500\text{ Hz}
$$

---

### Example 2: Blocks on an Inclined Plane Connected Over a Pulley

A wire of mass $9.8 \times 10^{-3}\text{ kg/m}$ passes over a frictionless pulley fixed on the top of a frictionless inclined plane making an angle of $30^\circ$ with the horizontal. Masses $M_1$ and $M_2$ are tied at the two ends of the wire: $M_1$ rests on the plane and $M_2$ hangs vertically downwards. The whole system is in equilibrium. A transverse wave propagates along the wire with a velocity of $100\text{ m/s}$. Find the values of $M_1$ and $M_2$. (Take $g = 9.8\text{ m/s}^2$.)

**Idea / Strategy:** Use the given wave speed and linear mass density to find the tension $T$ in the wire first, then apply static equilibrium equations to $M_2$ and $M_1$.

#### Step 1: Find Tension from the Wave Speed

We know that $v = \sqrt{\frac{T}{\mu}}$, so:

$$
T = v^2 \mu
$$

Substituting $v = 100\text{ m/s}$ and $\mu = 9.8 \times 10^{-3}\text{ kg/m}$:

$$
T = (100)^2 \times (9.8 \times 10^{-3}) = 10000 \times 9.8 \times 10^{-3} = 98\text{ N}
$$

#### Step 2: Find $M_2$ from Vertical Equilibrium

For the hanging block $M_2$ in equilibrium, upward tension balances its weight:

$$
M_2 g = T
$$

$$
M_2 = \frac{T}{g} = \frac{98\text{ N}}{9.8\text{ m/s}^2} = 10\text{ kg}
$$

#### Step 3: Find $M_1$ from Equilibrium on the Incline

For block $M_1$ resting on the frictionless $30^\circ$ incline, the component of weight down the incline balances the tension:

$$
M_1 g \sin\theta = T
$$

Solving for $M_1$ with $\theta = 30^\circ$ ($\sin 30^\circ = \frac{1}{2}$):

$$
M_1 = \frac{T}{g \sin 30^\circ} = \frac{98}{9.8 \times \frac{1}{2}} = 20\text{ kg}
$$

---

### Example 3: Wave Speed and Travel Time Along a Hanging Uniform Rope

A uniform rope of mass $0.1\text{ kg}$ and length $2.45\text{ m}$ hangs from a ceiling.
- (a) Find the speed of a transverse wave in the rope at a point $0.5\text{ m}$ distant from the lower end.
- (b) Calculate the time taken by a transverse wave to travel the full length of the rope. (Take $g = 9.8\text{ m/s}^2$.)

**Idea / Strategy:** Because the rope has mass and hangs vertically, tension is not constant it increases from zero at the bottom to $Mg$ at the top. Express tension $T(x)$ as the weight of the rope below height $x$, find $v(x)$, and integrate $\frac{dx}{v(x)}$ over the full length.

#### Part (a): Speed at Distance $x$ from the Lower End

Let $M$ be the total mass of the rope and $L$ its total length. Its uniform linear mass density is $\mu = \frac{M}{L}$.

At a point at distance $x$ above the lower (free) end, the tension $T$ must support the weight of the rope segment of length $x$ hanging below it:

$$
T(x) = \left(\frac{M}{L}x\right)g
$$

Substituting $T(x)$ and $\mu = \frac{M}{L}$ into $v = \sqrt{\frac{T}{\mu}}$:

$$
v(x) = \sqrt{\frac{\left(\frac{M}{L}x\right)g}{\frac{M}{L}}} = \sqrt{gx}
$$

Notice that the total mass $M$ and length $L$ cancel out! At $x = 0.5\text{ m}$:

$$
v = \sqrt{0.5 \times 9.8} = \sqrt{4.9} \approx 2.21\text{ m/s}
$$

#### Part (b): Total Travel Time Along the Rope

Because $v(x) = \sqrt{gx}$ varies with position $x$, we write the speed as $v = \frac{dx}{dt}$:

$$
\frac{dx}{dt} = \sqrt{gx} \implies dt = \frac{dx}{\sqrt{gx}}
$$

Integrating from the bottom ($x = 0$, $t = 0$) to the ceiling ($x = L$, $t = t$):

$$
\int_0^t dt = \frac{1}{\sqrt{g}} \int_0^L x^{-1/2}\,dx
$$

$$
t = \frac{1}{\sqrt{g}} \left[ 2x^{1/2} \right]_0^L = 2\sqrt{\frac{L}{g}}
$$

Substituting $L = 2.45\text{ m}$ and $g = 9.8\text{ m/s}^2$:

$$
t = 2\sqrt{\frac{2.45}{9.8}} = 2\sqrt{0.25} = 2 \times 0.5 = 1\text{ s}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Transverse wave speed | $v = \sqrt{\frac{T}{\mu}}$ | $T$: tension ($\text{N}$); $\mu$: linear mass density ($\text{kg/m}$); $v$ in $\text{m/s}$ |
| Linear mass density | $\mu = \frac{M}{L}$ | $M$: total mass ($\text{kg}$); $L$: length ($\text{m}$); $\mu$ in $\text{kg/m}$ |
| Speed in hanging uniform rope | $v(x) = \sqrt{gx}$ | $x$: distance from lower free end ($\text{m}$); $g = 9.8\text{ m/s}^2$ |
| Travel time in hanging rope | $t = 2\sqrt{\frac{L}{g}}$ | $L$: total rope length ($\text{m}$); $t$ in $\text{s}$ |
| Fundamental frequency (both ends fixed) | $f = \frac{v}{2L} = \frac{1}{2L}\sqrt{\frac{T}{\mu}}$ | $\lambda = 2L$; $f$ in $\text{Hz}$ |

---

## Common Mistakes and JEE Traps

1. **Using total mass $M$ instead of linear mass density $\mu$:**
   - *Wrong:* Plugging total rope mass $M$ into $v = \sqrt{\frac{T}{M}}$.
   - *Right:* Always divide mass by length first ($\mu = \frac{M}{L}$) so that $\frac{T}{\mu}$ has units of $\text{m}^2/\text{s}^2$.

2. **Assuming constant wave speed in a hanging heavy rope:**
   - *Wrong:* Calculating $t = \frac{L}{v_{\text{top}}}$ or using an average tension $T = \frac{Mg}{2}$ to find travel time.
   - *Right:* Because $v(x) = \sqrt{gx}$ varies with $x$, you must integrate $dt = \frac{dx}{\sqrt{gx}}$, which gives $t = 2\sqrt{\frac{L}{g}}$ (not $\sqrt{\frac{2L}{g}}$).

3. **Measuring $x$ from the ceiling instead of the free end:**
   - *Wrong:* Setting $T(x) = \frac{M}{L}gx$ when $x$ is measured downward from the ceiling.
   - *Right:* Tension at any point equals the weight of the rope **below** that point, so $x$ in $v = \sqrt{gx}$ is always measured upward from the **lower free end**.

---

## Quick Check (Try It Yourself)

1. If the tension in a stretched string is quadrupled while its linear mass density is kept constant, by what factor does the transverse wave speed change?

<details>
<summary>Show Answer & Explanation</summary>

The wave speed **doubles** (increases by a factor of $2$).

Since $v = \sqrt{\frac{T}{\mu}}$ and $\mu$ is constant, $v \propto \sqrt{T}$. When $T$ becomes $4T$:

$$
v_{\text{new}} = \sqrt{\frac{4T}{\mu}} = 2\sqrt{\frac{T}{\mu}} = 2v
$$

</details>

2. A uniform rope of length $4.9\text{ m}$ hangs vertically from a ceiling. How long does a transverse pulse take to travel from the bottom end to the top end? (Take $g = 9.8\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

The pulse takes **$1.41\text{ s}$** (or $\sqrt{2}\text{ s}$).

Using the hanging-rope travel time formula $t = 2\sqrt{\frac{L}{g}}$:

$$
t = 2\sqrt{\frac{4.9}{9.8}} = 2\sqrt{\frac{1}{2}} = \sqrt{2}\text{ s} \approx 1.41\text{ s}
$$

</details>

3. A wire fixed at both ends has a fundamental frequency of $400\text{ Hz}$ when a hanging mass is in air. If the hanging mass is submerged in a liquid of density $\frac{3}{4}$ that of the mass, what is the new fundamental frequency?

<details>
<summary>Show Answer & Explanation</summary>

The new fundamental frequency is **$200\text{ Hz}$**.

Since $L$ (and hence $\lambda = 2L$) is unchanged, $f \propto v \propto \sqrt{T}$. Submerging the mass reduces tension by the factor $1 - \frac{\sigma}{\rho} = 1 - \frac{3}{4} = \frac{1}{4}$:

$$
f_{\text{new}} = f \sqrt{1 - \frac{\sigma}{\rho}} = 400 \sqrt{\frac{1}{4}} = 400 \times \frac{1}{2} = 200\text{ Hz}
$$

</details>

