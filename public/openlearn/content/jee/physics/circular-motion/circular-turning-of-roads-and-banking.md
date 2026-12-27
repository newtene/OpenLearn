## Introduction

Every time a car takes a sharp curve on a highway or a cyclist leans into a bend, physics is quietly keeping them on the road. Moving in a straight line requires no sideways push, so turning along a circular arc requires a continuous inward force the **centripetal force** directed toward the center of the turn. Without enough inward force, a vehicle cannot bend its path and will skid outward off the road.

![Diagram of an object in uniform circular motion flying off along a tangent when the inward centripetal force is removed](assets/centripetal-cut-tangent.webp)
*Figure: An object moving in a circular path flies off along a straight-line tangent as soon as the inward centripetal force disappears.*

Think of swinging a stone tied to a string in a horizontal circle: the tension in the string pulls the stone inward so it keeps turning instead of flying off tangentially. On a road, there is no string attached to the center of the curve, so the road itself must supply that inward horizontal force either through tire-road friction, by tilting the road surface (called **banking**), or by combining both.

Before diving in, make sure you are comfortable with:
- Newton's second law ($F = ma$) and resolving forces into horizontal and vertical components.
- Uniform circular motion and centripetal acceleration ($a_c = \frac{v^2}{r}$).
- Static friction ($f \le f_{\max} = \mu N$).

---

## Why Turning Needs a Horizontal Centripetal Force

When a vehicle goes through a turning, it travels along a nearly circular arc. Because the vehicle is moving in a horizontal circular path of radius $r$ at speed $v$, its required centripetal acceleration is directed horizontally toward the center of the circle, meaning the net resultant force on the vehicle must also be horizontal and equal to:

$$
F_c = \frac{mv^2}{r}
$$

In practice, this necessary horizontal centripetal force can be provided in three ways:
1. **By friction only** (a flat, horizontal road).
2. **By banking of roads only** (a tilted, frictionless road).
3. **By friction and banking of roads both** (a tilted, rough road the real-life case).

```mermaid
flowchart TD
    A["Vehicle Turning on a Horizontal Curve"] --> B{"Is the road tilted (banked)?"}
    B -- "No (Flat road)" --> C["Case 1: Friction Only<br/>f provides mv^2/r"]
    B -- "Yes (Banked at angle theta)" --> D{"Is friction present?"}
    D -- "No (Ideal/Smooth)" --> E["Case 2: Banking Only<br/>N sin(theta) provides mv^2/r"]
    D -- "Yes (Real road)" --> F["Case 3: Friction + Banking<br/>Check speed vs design speed"]
    F -- "Low speed (v < v_design)" --> G["Friction acts OUTWARDS<br/>(up the incline)"]
    F -- "High speed (v > v_design)" --> H["Friction acts INWARDS<br/>(down the incline)"]
```

---

## Case 1: Circular Turning by Friction Only

Imagine driving on a completely flat, unbanked circular road. The road pushes straight up on the car with a normal force $N$ that balances gravity ($N = mg$), so the normal force has no horizontal component at all. The only force capable of pulling the car sideways toward the center of the turn is the static friction $f$ between the tires and the pavement.

![Top-down vector diagram of a car rounding a flat circular curve with inward centripetal force](assets/car-turning-flat-curve.webp)
*Figure: Top-down view of a car turning along a flat curve, where tire-road static friction provides the inward horizontal force needed to bend its path.*

### Deriving the Maximum Safe Speed on a Flat Road

Suppose a car of mass $m$ moves with speed $v$ along a flat horizontal circular arc of radius $r$. Since there is no vertical acceleration, the normal reaction balances the weight:

$$
N = mg
$$

The necessary centripetal force is provided entirely by the static friction force $f$ acting toward the center of the circular path:

$$
f = \frac{mv^2}{r}
$$

However, static friction has an upper limit given by $f_{\max} = \mu N = \mu mg$, where $\mu$ is the coefficient of static friction between the tires and the road. For a safe turn without skidding, the required centripetal force must not exceed this maximum available friction:

$$
\frac{mv^2}{r} \le f_{\max}
$$

$$
\frac{mv^2}{r} \le \mu mg
$$

Notice that the mass $m$ cancels out on both sides meaning the safe speed limit is the same for a light hatchback and a heavy truck! Solving for $v$ gives the safe turning speed:

$$
v \le \sqrt{\mu r g}
$$

If the driver exceeds $\sqrt{\mu r g}$, friction can no longer supply the required $\frac{mv^2}{r}$, and the car skids outward.

---

## Case 2: Circular Turning by Banking of Roads Only

Relying only on friction is risky especially at high speeds, on sharp turns, or when rain and ice lower $\mu$. To avoid depending on friction, engineers tilt or **bank** the road at a turn by lifting the outer edge of the road higher than the inner edge by an angle $\theta$.

![Free-body diagram of an object on a banked turn showing weight, normal force, and the banking angle](assets/banked-turn-fbd.webp)
*Figure: Force diagram for a frictionless banked turn showing how the tilted normal force resolves into a vertical component balancing weight and an inward horizontal component providing centripetal force.*

Why does tilting help? Because the normal reaction $N$ is always perpendicular to the road surface. Once the road is tilted at angle $\theta$ to the horizontal, the normal force $N$ tilts inward toward the center of the turn. Part of $N$ still holds the car up against gravity, while the inward horizontal part of $N$ supplies the centripetal force even on a completely frictionless road!

### Deriving the Banking Angle and Design Speed

Consider a car of mass $m$ moving at speed $v$ along a frictionless circular road of radius $r$, banked at an angle $\theta$. Only two forces act on the car:
- Weight $mg$ acting vertically downward.
- Normal reaction $N$ acting perpendicular to the banked road (making an angle $\theta$ with the vertical).

Resolving $N$ into vertical and horizontal components:
- **Vertical direction** (no vertical acceleration, forces balance):

$$
N \cos\theta = mg
$$

- **Horizontal direction** (provides the centripetal force toward the center):

$$
N \sin\theta = \frac{mv^2}{r}
$$

Dividing the horizontal equation by the vertical equation eliminates both $N$ and $m$:

$$
\frac{N \sin\theta}{N \cos\theta} = \frac{mv^2 / r}{mg}
$$

$$
\tan\theta = \frac{v^2}{rg}
$$

Solving for $v$ gives the exact **design speed** for which zero friction is needed:

$$
v = \sqrt{rg \tan\theta}
$$

If the road has a horizontal width $b$ and its outer edge is raised by height $h$ relative to the inner edge, geometry of the right triangle gives $\tan\theta = \frac{h}{b}$. Combining this with the banking equation yields:

$$
\tan\theta = \frac{v^2}{rg} = \frac{h}{b}
$$

---

## Case 3: Circular Turning by Friction and Banking of Roads Both

In real life, roads are both banked and rough. A vehicle moving on a rough banked road experiences three forces:
1. **Weight ($mg$):** fixed in both magnitude and direction (vertically downward).
2. **Normal reaction ($N$):** fixed in direction (perpendicular to the road).
3. **Static friction ($f$):** flexible in both magnitude (up to $f_{\max} = \mu N$) and direction it can act either **inwards** (down the incline) or **outwards** (up the incline).

Because static friction adjusts itself to keep the car from slipping, the car is no longer restricted to a single exact speed $\sqrt{Rg\tan\theta}$. Instead, there is an entire **safe range of speeds** between a minimum speed $v_{\min}$ and a maximum speed $v_{\max}$.

### Low-Speed Case: Minimum Safe Speed ($v_{\min}$)

When the vehicle moves **slower** than the design speed ($v < \sqrt{Rg\tan\theta}$), the inward component $N\sin\theta$ is larger than the required centripetal force $\frac{mv^2}{R}$. The car tends to slide **inward** (down the banked slope). To oppose this inward slipping, friction $f$ acts **outwards** (up the incline).

Resolving all three forces vertically and horizontally:
- **Vertical equilibrium:** both $N\cos\theta$ and $f\sin\theta$ point upward to balance $mg$:

$$
N \cos\theta + f \sin\theta = mg
$$

- **Horizontal centripetal force:** $N\sin\theta$ points inward while $f\cos\theta$ points outward:

$$
N \sin\theta - f \cos\theta = \frac{mv^2}{R}
$$

At the minimum possible speed $v_{\min}$, the car is on the verge of sliding down the incline, so friction reaches its maximum value $f = \mu N$. Substituting $f = \mu N$ and dividing the vertical equation by the horizontal equation:

$$
\frac{N \cos\theta + \mu N \sin\theta}{N \sin\theta - \mu N \cos\theta} = \frac{mg}{mv_{\min}^2 / R}
$$

Canceling $N$ and $m$, and dividing numerator and denominator on the left by $\cos\theta$:

$$
\frac{1 + \mu \tan\theta}{\tan\theta - \mu} = \frac{Rg}{v_{\min}^2}
$$

Solving for $v_{\min}$ gives:

$$
v_{\min} = \sqrt{Rg \left(\frac{\tan\theta - \mu}{1 + \mu \tan\theta}\right)}
$$

If we define the angle of friction $\phi$ such that $\mu = \tan\phi$ (so $\phi = \tan^{-1}(\mu)$), we can use the trigonometric identity $\tan(\theta - \phi) = \frac{\tan\theta - \tan\phi}{1 + \tan\phi \tan\theta}$ to write this compactly:

$$
v_{\min} = \sqrt{Rg \left(\frac{\tan\theta - \tan\phi}{1 + \tan\phi \tan\theta}\right)} = \sqrt{Rg \tan(\theta - \phi)}
$$

### High-Speed Case: Maximum Safe Speed ($v_{\max}$)

When the vehicle moves **faster** than the design speed ($v > \sqrt{Rg\tan\theta}$), $N\sin\theta$ alone is not enough to supply $\frac{mv^2}{R}$. The car tends to skid **outward** (up the banked slope). To prevent outward skidding, friction $f$ reverses direction and acts **inwards** (down the incline), helping $N\sin\theta$ pull the car toward the center.

At the maximum safe speed $v_{\max}$, friction reaches its limit $f = \mu N$ acting down the incline:
- **Vertical equilibrium:** $N\cos\theta$ points upward, while both $mg$ and $\mu N\sin\theta$ point downward:

$$
N \cos\theta - \mu N \sin\theta = mg
$$

- **Horizontal centripetal force:** both $N\sin\theta$ and $\mu N\cos\theta$ point inward:

$$
N \sin\theta + \mu N \cos\theta = \frac{mv_{\max}^2}{R}
$$

Dividing the horizontal equation by the vertical equation and simplifying in the same way (dividing numerator and denominator by $N\cos\theta$) yields:

$$
v_{\max} = \sqrt{Rg \left(\frac{\tan\theta + \mu}{1 - \mu \tan\theta}\right)} = \sqrt{Rg \tan(\theta + \phi)}
$$

### Safe Velocity Range

Combining both limits, a vehicle turns safely without skidding on a rough banked road whenever its speed $v$ satisfies:

$$
\sqrt{Rg \tan(\theta - \phi)} \le v \le \sqrt{Rg \tan(\theta + \phi)}
$$

where $\theta$ is the banking angle and $\phi = \tan^{-1}(\mu)$.

---

## Worked Examples

### Example 1: Maximum Safe Speed on a Flat Road

A car of mass $1200\text{ kg}$ takes a flat circular turn of radius $40\text{ m}$. If the coefficient of static friction between the tires and the road is $\mu = 0.4$, what is the maximum safe speed without skidding? (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** On a flat road, only static friction provides the horizontal centripetal force, so apply $v \le \sqrt{\mu r g}$.

1. Identify the given values: $r = 40\text{ m}$, $\mu = 0.4$, and $g = 10\text{ m/s}^2$. (Mass $m = 1200\text{ kg}$ cancels out.)
2. Set the centripetal force equal to maximum static friction:

$$
\frac{mv_{\max}^2}{r} = \mu mg \implies v_{\max} = \sqrt{\mu r g}
$$

3. Substitute the numbers:

$$
v_{\max} = \sqrt{0.4 \times 40 \times 10} = \sqrt{160} = 4\sqrt{10}\text{ m/s} \approx 12.65\text{ m/s}
$$

The car can safely turn at speeds up to $4\sqrt{10}\text{ m/s}$ (about $45.5\text{ km/hr}$).

### Example 2: Designing a Banked Circular Track

What should be the angle of banking of a circular track of radius $600\text{ m}$ which is designed for cars at an average speed of $180\text{ km/hr}$? (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** For proper banking at the design speed, static friction is not needed the horizontal component of the normal force $N$ supplies the entire centripetal force.

1. Let the angle of banking be $\theta$. The forces on the car are its weight $Mg$ downward and the normal force $N$ perpendicular to the track.
2. Convert the design speed from $\text{km/hr}$ to $\text{m/s}$:

$$
v = 180\text{ km/hr} = 180 \times \frac{5}{18}\text{ m/s} = 50\text{ m/s}
$$

3. Write the vertical and horizontal force equations:

$$
N \cos\theta = Mg
$$

$$
N \sin\theta = \frac{Mv^2}{r}
$$

4. Divide the horizontal equation by the vertical equation to eliminate $N$ and $M$:

$$
\tan\theta = \frac{v^2}{rg}
$$

5. Substitute $v = 50\text{ m/s}$, $r = 600\text{ m}$, and $g = 10\text{ m/s}^2$:

$$
\tan\theta = \frac{(50\text{ m/s})^2}{(600\text{ m})(10\text{ m/s}^2)} = \frac{2500}{6000} = 0.4167
$$

$$
\theta = \tan^{-1}(0.4167) = 22.6^\circ
$$

The track should be banked at an angle of $22.6^\circ$.

### Example 3: Safe Speed Range on a Rough Banked Road

A circular track of radius $R = 90\text{ m}$ is banked at an angle $\theta = 37^\circ$ ($\tan 37^\circ = \frac{3}{4}$). If the coefficient of static friction between the tires and the road is $\mu = \frac{1}{3}$, find the minimum and maximum safe speeds for a car to turn without skidding. (Take $g = 10\text{ m/s}^2$.)

**Idea / Strategy:** Both banking and friction are present, so use the $v_{\min}$ formula (friction outward) and the $v_{\max}$ formula (friction inward) directly with $\tan\theta$ and $\mu$.

1. Compute $Rg = 90 \times 10 = 900\text{ m}^2/\text{s}^2$.
2. Find the minimum safe speed $v_{\min}$:

$$
v_{\min} = \sqrt{Rg \left(\frac{\tan\theta - \mu}{1 + \mu \tan\theta}\right)}
$$

$$
\frac{\tan\theta - \mu}{1 + \mu \tan\theta} = \frac{\frac{3}{4} - \frac{1}{3}}{1 + \left(\frac{1}{3}\right)\left(\frac{3}{4}\right)} = \frac{\frac{5}{12}}{\frac{5}{4}} = \frac{1}{3}
$$

$$
v_{\min} = \sqrt{900 \times \frac{1}{3}} = \sqrt{300} = 10\sqrt{3}\text{ m/s} \approx 17.32\text{ m/s}
$$

3. Find the maximum safe speed $v_{\max}$:

$$
v_{\max} = \sqrt{Rg \left(\frac{\tan\theta + \mu}{1 - \mu \tan\theta}\right)}
$$

$$
\frac{\tan\theta + \mu}{1 - \mu \tan\theta} = \frac{\frac{3}{4} + \frac{1}{3}}{1 - \left(\frac{1}{3}\right)\left(\frac{3}{4}\right)} = \frac{\frac{13}{12}}{\frac{3}{4}} = \frac{13}{9}
$$

$$
v_{\max} = \sqrt{900 \times \frac{13}{9}} = \sqrt{1300} = 10\sqrt{13}\text{ m/s} \approx 36.06\text{ m/s}
$$

Any speed between $10\sqrt{3}\text{ m/s}$ and $10\sqrt{13}\text{ m/s}$ keeps the car safely on the banked turn.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Safe speed (friction only) | $v \le \sqrt{\mu r g}$ | Maximum safe speed on a flat road of radius $r$ and friction coefficient $\mu$ ($\text{m/s}$) |
| Ideal banking angle | $\tan\theta = \frac{v^2}{rg} = \frac{h}{b}$ | Angle $\theta$ for frictionless turning at speed $v$; $h$ is outer-edge rise over width $b$ (dimensionless) |
| Frictionless design speed | $v = \sqrt{rg\tan\theta}$ | Speed at which zero friction is needed on a banked road ($\text{m/s}$) |
| Minimum speed (rough banked road) | $v_{\min} = \sqrt{Rg \left(\frac{\tan\theta - \mu}{1 + \mu \tan\theta}\right)} = \sqrt{Rg \tan(\theta - \phi)}$ | Lowest safe speed before sliding inward; $\phi = \tan^{-1}(\mu)$ ($\text{m/s}$) |
| Maximum speed (rough banked road) | $v_{\max} = \sqrt{Rg \left(\frac{\tan\theta + \mu}{1 - \mu \tan\theta}\right)} = \sqrt{Rg \tan(\theta + \phi)}$ | Highest safe speed before skidding outward; $\phi = \tan^{-1}(\mu)$ ($\text{m/s}$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to convert $\text{km/hr}$ to $\text{m/s}$:**
   - **Wrong:** Plugging $v = 180\text{ km/hr}$ directly into $\tan\theta = \frac{v^2}{rg}$ with $r$ in meters and $g$ in $\text{m/s}^2$.
   - **Right:** Always convert $\text{km/hr}$ to $\text{m/s}$ by multiplying by $\frac{5}{18}$ before substituting into any formula.

2. **Assuming friction always points inward on a banked road:**
   - **Wrong:** Writing $N\sin\theta + f\cos\theta = \frac{mv^2}{R}$ for every banked-road problem regardless of speed.
   - **Right:** Check whether $v$ is above or below the design speed $\sqrt{Rg\tan\theta}$. Friction acts **inwards** (down the incline) only when $v > \sqrt{Rg\tan\theta}$, and **outwards** (up the incline) when $v < \sqrt{Rg\tan\theta}$.

3. **Writing $N = mg\cos\theta$ on a banked circular track:**
   - **Wrong:** Copying the standard stationary inclined-plane relation $N = mg\cos\theta$ into a circular-turning problem.
   - **Right:** On a banked circular road, the acceleration is **horizontal** (toward the center of the circle), not along the incline. In the vertical direction, acceleration is zero, so $N\cos\theta = mg$ (without friction) or $N\cos\theta \pm f\sin\theta = mg$ (with friction).

---

## Quick Check (Try It Yourself)

1. A cyclist turns on a level (unbanked) circular road of radius $20\text{ m}$ at a speed of $10\text{ m/s}$. What is the minimum coefficient of static friction required to prevent skidding? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

On a flat road, static friction provides the centripetal force, so $\frac{mv^2}{r} \le \mu mg$, which gives $\mu \ge \frac{v^2}{rg}$. Substituting $v = 10\text{ m/s}$, $r = 20\text{ m}$, and $g = 10\text{ m/s}^2$:

$$
\mu_{\min} = \frac{10^2}{20 \times 10} = \frac{100}{200} = 0.5
$$

</details>

2. A road of horizontal width $b = 10\text{ m}$ is banked for a design speed of $20\text{ m/s}$ around a curve of radius $100\text{ m}$. By how much height $h$ must the outer edge be raised relative to the inner edge? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Using the banking relation $\tan\theta = \frac{v^2}{rg} = \frac{h}{b}$:

$$
\frac{h}{10} = \frac{20^2}{100 \times 10} = \frac{400}{1000} = 0.4
$$

$$
h = 0.4 \times 10 = 4\text{ m}
$$

</details>

3. A car moves on a rough banked road of radius $R = 40\text{ m}$ with banking angle $\theta = 45^\circ$ and angle of friction $\phi = 15^\circ$ at a speed less than the design speed $\sqrt{Rg\tan\theta}$. In which direction does static friction act, and what is the minimum safe speed? (Take $g = 10\text{ m/s}^2$.)

<details>
<summary>Show Answer & Explanation</summary>

Because the speed is less than the design speed, the car tends to slide inward (down the slope), so static friction acts **outwards** (up the incline). Using $v_{\min} = \sqrt{Rg\tan(\theta - \phi)}$:

$$
v_{\min} = \sqrt{40 \times 10 \times \tan(45^\circ - 15^\circ)} = \sqrt{400 \tan 30^\circ} = \sqrt{\frac{400}{\sqrt{3}}}\text{ m/s} = \frac{20}{\sqrt[1]{3}}\text{ m/s}
$$

</details>

