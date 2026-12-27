## Introduction

Have you ever noticed that when you stand still in a light drizzle, raindrops fall straight down, yet the moment you start running or riding a bicycle, the rain seems to slant right into your face? You instinctively tilt your umbrella forward even though the wind hasn't changed at all. The same shift in perspective explains why two cars approaching an intersection appear to close the gap between them faster than either car's speedometer reads, and how pursuing particles along a symmetric path can meet in a predictable, exact amount of time.

In physics, both situations are governed by **relative velocity in two dimensions**. Before diving in, make sure you are comfortable with:
- Breaking a 2D vector into horizontal ($\hat{i}$) and vertical ($\hat{j}$) components using $\cos\theta$ and $\sin\theta$.
- Basic vector addition and subtraction in component form.
- Standard trigonometric values for $30^\circ$, $45^\circ$, and $60^\circ$.

---

## Rain-Man Problems: Seeing Rain from a Moving Frame

When you walk through rain, you are not a stationary observer. Your brain measures the velocity of the raindrops **relative to you**, not relative to the ground. To stay dry, you must hold your umbrella directly opposite to the direction in which the rain appears to approach you.

![Comparison of falling rain in the ground reference frame and a moving runner's reference frame](assets/rain-man-frames.webp)
*Figure: Rain falling vertically in the ground frame appears slanted toward a moving observer in the runner's frame.*

### Relative Velocity Formula

If $\vec{v}_R$ is the true velocity of the rain with respect to the ground and $\vec{v}_m$ is the velocity of the man with respect to the ground, then the velocity of the rain as observed by the man ($\vec{v}_{Rm}$) is obtained by subtracting the observer's velocity from the rain's velocity:

![Diagram illustrating vector subtraction a minus b](content/jee/mathematics/vector-algebra/assets/vector-subtraction.webp)
*Figure: Vector subtraction geometry underlying relative velocity v_Rm = v_R - v_m and v_BA = v_B - v_A.*

$$
\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m = \vec{v}_R + (-\vec{v}_m)
$$

Think of this physically as "stopping the man": we add $-\vec{v}_m$ to both the man and the rain so that the man is brought to rest in our frame of reference, and the rain carries the combined vector $\vec{v}_R + (-\vec{v}_m)$.

### Vertical Rain and a Horizontally Moving Man

Consider the most common case: rain falls vertically downward with speed $v_R$, and a man walks horizontally with speed $v_m$. Because $\vec{v}_R$ (downward) and $-\vec{v}_m$ (backward, opposite to the man's motion) are perpendicular to each other, they form a right-angled triangle.

Applying the Pythagorean theorem gives the apparent speed of the rain:

$$
v_{Rm} = \sqrt{v_R^2 + v_m^2}
$$

To find the angle $\theta$ that the apparent rain makes with the vertical which is also the exact angle $\theta$ from the vertical at which the man must tilt his umbrella forward we use the tangent ratio of the horizontal leg ($v_m$) to the vertical leg ($v_R$):

$$
\theta = \tan^{-1}\left(\frac{v_m}{v_R}\right)
$$

```mermaid
flowchart TD
    A["Identify true rain velocity v_R and man velocity v_m"] --> B["Form relative velocity: v_Rm = v_R - v_m"]
    B --> C{"Are v_R and v_m perpendicular?"}
    C -- "Yes (vertical rain, horizontal man)" --> D["Magnitude: sqrt(v_R^2 + v_m^2)<br/>Tilt with vertical: tan^-1(v_m / v_R)"]
    C -- "No (general 2D angle)" --> E["Resolve v_R and v_m into i-hat and j-hat components"]
    E --> F["Subtract components: v_Rm = v_R - v_m"]
    F --> G["Set horizontal component = 0 for vertical apparent fall,<br/>or use tan(theta) = |v_Rm,x| / |v_Rm,y|"]
```

### Example 1: Finding True Rain Velocity from Apparent Vertical Rain

A man moving at $5\text{ m/s}$ observes rain falling vertically at the rate of $10\text{ m/s}$. Find the speed and direction of the rain with respect to the ground.

**Idea / Strategy:** Here we are given the man's velocity $\vec{v}_m$ and the *apparent* (relative) velocity $\vec{v}_{Rm}$, and we need the *true* ground velocity $\vec{v}_R$. Rearrange the relative velocity equation to isolate $\vec{v}_R$.

**Step 1: Write the known vectors and rearrange the equation.**
We have $v_{Rm} = 10\text{ m/s}$ (vertically downward) and $v_m = 5\text{ m/s}$ (horizontal). Starting from:

$$
\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m
$$

Adding $\vec{v}_m$ to both sides gives:

$$
\vec{v}_R = \vec{v}_{Rm} + \vec{v}_m
$$

**Step 2: Calculate the true speed of the rain.**
Since $\vec{v}_{Rm}$ is vertically downward and $\vec{v}_m$ is horizontal, the two vectors are perpendicular:

$$
v_R = \sqrt{v_{Rm}^2 + v_m^2} = \sqrt{10^2 + 5^2} = \sqrt{100 + 25} = \sqrt{125} = 5\sqrt{5}\text{ m/s}
$$

**Step 3: Find the angle with the vertical.**
Let $\theta$ be the angle that $\vec{v}_R$ makes with the vertical:

$$
\tan\theta = \frac{v_m}{v_{Rm}} = \frac{5}{10} = \frac{1}{2}
$$

$$
\theta = \tan^{-1}\left(\frac{1}{2}\right)
$$

Thus, the rain is actually falling at $5\sqrt{5}\text{ m/s}$ at an angle $\tan^{-1}(1/2)$ with the vertical (tilted forward in the direction of the man's motion).

### Example 2: Changing Speed to Shift Apparent Rain Direction

A standing man observes rain falling with a velocity of $20\text{ m/s}$ at an angle of $30^\circ$ with the vertical.
1. Find the velocity with which the man should move so that rain appears to fall vertically to him.
2. Now, if he further increases his speed, rain again appears to fall at $30^\circ$ with the vertical. Find his new velocity.

**Idea / Strategy:** Resolve the true rain velocity $\vec{v}_R$ into horizontal ($\hat{i}$) and vertical ($\hat{j}$) components. Then write $\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m$ for a man moving horizontally. For rain to appear vertical, the horizontal component of $\vec{v}_{Rm}$ must vanish; for it to appear at $30^\circ$ on the opposite side, the reversed horizontal component must match the original magnitude.

**Step 1: Resolve the true rain velocity into components.**
Taking the rightward direction as $+\hat{i}$ and upward as $+\hat{j}$, let the rain slant downward and to the left at $30^\circ$ with the vertical:

$$
\vec{v}_R = -20\sin 30^\circ\,\hat{i} - 20\cos 30^\circ\,\hat{j} = -10\hat{i} - 10\sqrt{3}\hat{j}\text{ m/s}
$$

**Step 2: Solve Part 1 (apparent vertical fall).**
Let the man move with velocity $\vec{v}_m = -v\hat{i}\text{ m/s}$ (in the same horizontal direction as the rain's horizontal component). The relative velocity of rain with respect to the man is:

$$
\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m = -(10 - v)\hat{i} - 10\sqrt{3}\hat{j}\text{ m/s}
$$

For the rain to appear to fall vertically, its horizontal component must be zero:

$$
-(10 - v) = 0 \implies v = 10\text{ m/s}
$$

So the man should move at $10\text{ m/s}$ in the direction of the horizontal component of the rain.

**Step 3: Solve Part 2 (apparent fall again at $30^\circ$ with the vertical).**
Now let the man increase his speed to $v_x$ in the same direction, so $\vec{v}_m = -v_x\hat{i}\text{ m/s}$. Then:

$$
\vec{v}_{Rm} = -(10 - v_x)\hat{i} - 10\sqrt{3}\hat{j}\text{ m/s}
$$

Because $v_x > 10\text{ m/s}$, the horizontal component reverses direction (now positive, $v_x - 10$), while the vertical component remains $-10\sqrt{3}\text{ m/s}$. For the apparent velocity to make an angle of $30^\circ$ with the vertical:

$$
\tan 30^\circ = \frac{v_x - 10}{10\sqrt{3}}
$$

Substitute $\tan 30^\circ = \frac{1}{\sqrt{3}}$:

$$
\frac{1}{\sqrt{3}} = \frac{v_x - 10}{10\sqrt{3}} \implies v_x - 10 = 10 \implies v_x = 20\text{ m/s}
$$

So his new velocity is $20\text{ m/s}$ in the same direction.

---

## Velocity of Separation and Approach

Imagine two runners on a field, not necessarily running directly toward or away from each other. Even if they move at odd angles, the distance between them at any instant only changes because of the motion **along the straight line joining them**. Motion perpendicular to that line only rotates the line it neither brings them closer nor pushes them farther apart.

### Resolving Components Along Line AB

Let two particles $A$ and $B$ have velocities $\vec{v}_A$ and $\vec{v}_B$. Their relative velocity is $\vec{v}_{BA} = \vec{v}_B - \vec{v}_A$.
- **Velocity of separation ($v_{\text{sep}}$):** The component of $\vec{v}_{BA}$ along the line $AB$ directed away from each other (increasing the distance $AB$).
- **Velocity of approach ($v_{\text{app}}$):** The component of relative velocity along the line $AB$ directed toward each other (decreasing the distance $AB$).

Suppose particle $A$ moves with speed $v_1$ at an angle $\theta_1$ with line $AB$ (pointing toward $B$), and particle $B$ moves with speed $v_2$ at an angle $\theta_2$ with line $AB$ (pointing toward $A$). Projecting both velocities onto the line $AB$:
- $A$ contributes $v_1\cos\theta_1$ toward $B$.
- $B$ contributes $v_2\cos\theta_2$ toward $A$.

Adding both contributions along line $AB$ gives the velocity of approach:

$$
v_{\text{app}} = v_1\cos\theta_1 + v_2\cos\theta_2
$$

If the components point outward along line $AB$ (away from each other), their sum gives the velocity of separation $v_{\text{sep}}$ instead.

### Example 3: Velocity of Separation Along Changing Line AB

At $t = 0$, particle $A$ is on the $y$-axis at $y = 3\text{ m}$ moving upward along the $+y$-axis at $4\text{ m/s}$, and particle $B$ is on the $x$-axis at $x = 4\text{ m}$ moving rightward along the $+x$-axis at $3\text{ m/s}$. Find their velocity of separation:
1. At $t = 0$.
2. At $t = 1\text{ s}$.

**Idea / Strategy:** At each instant, find the angle $\theta$ that the line $AB$ makes with the horizontal ($x$-axis), then project both velocities ($4\text{ m/s}$ upward and $3\text{ m/s}$ rightward) onto the line $AB$ pointing outward.

**Step 1: Solve Part 1 (at $t = 0$).**
At $t = 0$, $A$ is at $(0, 3\text{ m})$ and $B$ is at $(4\text{ m}, 0)$. In the right triangle formed with the origin:

$$
\tan\theta = \frac{3}{4} \implies \cos\theta = \frac{4}{5}, \quad \sin\theta = \frac{3}{5}
$$

Resolving the velocities along the outward direction of line $AB$:
- Particle $B$'s velocity ($3\text{ m/s}$ along $+x$) has an outward component $3\cos\theta$ along line $AB$.
- Particle $A$'s velocity ($4\text{ m/s}$ along $+y$) has an outward component $4\sin\theta$ along line $AB$.

Therefore, the velocity of separation at $t = 0$ is:

$$
v_{\text{sep}} = 3\cos\theta + 4\sin\theta = 3\left(\frac{4}{5}\right) + 4\left(\frac{3}{5}\right) = \frac{12}{5} + \frac{12}{5} = \frac{24}{5} = 4.8\text{ m/s}
$$

**Step 2: Solve Part 2 (at $t = 1\text{ s}$).**
After $1\text{ s}$:
- Particle $A$ has moved upward by $4\text{ m/s} \times 1\text{ s} = 4\text{ m}$, so its position is $y = 3 + 4 = 7\text{ m}$, i.e., $(0, 7\text{ m})$.
- Particle $B$ has moved rightward by $3\text{ m/s} \times 1\text{ s} = 3\text{ m}$, so its position is $x = 4 + 3 = 7\text{ m}$, i.e., $(7\text{ m}, 0)$.

Now the right triangle has equal legs of $7\text{ m}$ and $7\text{ m}$, so $\theta = 45^\circ$, with $\cos 45^\circ = \sin 45^\circ = \frac{1}{\sqrt{2}}$.

Projecting both velocities outward along line $AB$:

$$
v_{\text{sep}} = 3\cos 45^\circ + 4\sin 45^\circ = 3\left(\frac{1}{\sqrt{2}}\right) + 4\left(\frac{1}{\sqrt{2}}\right) = \frac{7}{\sqrt{2}}\text{ m/s}
$$

---

## Three Particles Chasing Each Other on an Equilateral Triangle

A classic application of velocity of approach is the three-particle pursuit problem: three particles $A$, $B$, and $C$ start at the vertices of an equilateral triangle of side $a$ at $t = 0$. Each particle moves with constant speed $v$, such that $A$ always heads directly toward $B$, $B$ toward $C$, and $C$ toward $A$. Even though each particle traces a curved spiral path, we can find the exact meeting time $t$ without calculus using two clean methods.

### Method 1: Centroid Symmetry Method

By symmetry, all three particles behave identically at every instant. They always form a shrinking equilateral triangle with the **same fixed centroid $O$**, and all three meet at $O$.

Let us focus on one particle, say $B$:
- At any instant, $B$'s velocity $\vec{v}$ points along side $BC$, which makes an angle of $30^\circ$ with the line $BO$ joining $B$ to the centroid $O$.
- The component of $B$'s velocity along $BO$ is $v\cos 30^\circ$, which is the constant rate at which the distance $BO$ decreases.
- From the geometry of an equilateral triangle of side $a$, the initial distance from any vertex to the centroid $O$ is:

$$
BO = \frac{a/2}{\cos 30^\circ} = \frac{a/2}{\sqrt{3}/2} = \frac{a}{\sqrt{3}}
$$

Since $BO$ decreases from $\frac{a}{\sqrt{3}}$ to $0$ at a constant rate $v\cos 30^\circ = \frac{v\sqrt{3}}{2}$, the meeting time is:

$$
t = \frac{a/\sqrt{3}}{v\cos 30^\circ} = \frac{a/\sqrt{3}}{v\sqrt{3}/2} = \frac{2a}{3v}
$$

### Method 2: Relative Approach Velocity Method

Instead of tracking the centroid, we can track the separation between any adjacent pair of particles, say $B$ and $C$:
- Particle $B$ moves directly along $BC$ toward $C$ with full speed $v$.
- Particle $C$ moves along $CA$ with speed $v$, making an angle of $60^\circ$ with line $CB$. Its component along $CB$ (toward $B$) is $v\cos 60^\circ = \frac{v}{2}$.

Adding both approach components along line $BC$, the constant velocity of approach between $B$ and $C$ is:

$$
v_{\text{app}} = v + v\cos 60^\circ = v + \frac{v}{2} = \frac{3v}{2}
$$

Since the initial separation $BC$ is $a$ and the rate of approach is constant at $\frac{3v}{2}$, the time taken for the separation to become zero is:

$$
t = \frac{a}{v_{\text{app}}} = \frac{a}{3v/2} = \frac{2a}{3v}
$$

Both methods yield the exact same meeting time $t = \frac{2a}{3v}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Relative velocity of rain w.r.t. man | $\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m$ | Apparent velocity of rain seen by moving observer ($\text{m/s}$) |
| Apparent rain speed (perpendicular case) | $v_{Rm} = \sqrt{v_R^2 + v_m^2}$ | Magnitude when rain is vertical and man moves horizontally ($\text{m/s}$) |
| Umbrella tilt angle with vertical | $\theta = \tan^{-1}\left(\frac{v_m}{v_R}\right)$ | Angle from vertical to hold umbrella into apparent rain ($\text{rad}$ or $^\circ$) |
| Velocity of approach along line $AB$ | $v_{\text{app}} = v_1\cos\theta_1 + v_2\cos\theta_2$ | Rate at which distance $AB$ decreases ($\text{m/s}$) |
| Meeting time (equilateral triangle chase) | $t = \frac{2a}{3v}$ | Time for 3 particles at side $a$ chasing at speed $v$ to meet ($\text{s}$) |

---

## Common Mistakes and JEE Traps

1. **Adding $\vec{v}_m$ instead of subtracting it:**
   - **Wrong:** Writing $\vec{v}_{Rm} = \vec{v}_R + \vec{v}_m$, which tilts the umbrella *away* from the direction of motion.
   - **Right:** Always use $\vec{v}_{Rm} = \vec{v}_R - \vec{v}_m$. When you run forward, rain appears to come toward your face, so you tilt your umbrella *forward*.

2. **Measuring the umbrella angle from the horizontal instead of the vertical:**
   - **Wrong:** Using $\theta = \tan^{-1}(v_R / v_m)$ and reporting it as the angle with the vertical.
   - **Right:** The horizontal leg of the velocity triangle is $v_m$ and the vertical leg is $v_R$, so the angle with the **vertical** is $\theta = \tan^{-1}(v_m / v_R)$.

3. **Using total speed instead of components along line $AB$ for $v_{\text{app}}$ or $v_{\text{sep}}$:**
   - **Wrong:** Simply adding or subtracting $v_1$ and $v_2$ without projecting them onto the line joining $A$ and $B$.
   - **Right:** Only velocity components parallel to line $AB$ change the distance between $A$ and $B$. Always project using $\cos\theta_1$ and $\cos\theta_2$ relative to line $AB$.

4. **Forgetting that line $AB$ rotates over time:**
   - **Wrong:** Assuming the velocity of separation calculated at $t = 0$ stays constant at later times when particles move along perpendicular axes (as in Example 3).
   - **Right:** Update the particle coordinates at time $t$, recompute the angle $\theta$ of line $AB$, and then project the velocities onto the new line $AB$.

---

## Quick Check (Try It Yourself)

1. **Question 1:** Rain is falling vertically at $12\text{ m/s}$. A cyclist rides horizontally at $5\text{ m/s}$. At what angle with the vertical must the cyclist tilt their umbrella, and what is the apparent speed of the rain?

<details>
<summary>Show Answer & Explanation</summary>

The true rain velocity is vertical ($v_R = 12\text{ m/s}$) and the cyclist moves horizontally ($v_m = 5\text{ m/s}$).

- Apparent speed:

$$
v_{Rm} = \sqrt{v_R^2 + v_m^2} = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\text{ m/s}
$$

- Umbrella tilt angle with the vertical:

$$
\theta = \tan^{-1}\left(\frac{v_m}{v_R}\right) = \tan^{-1}\left(\frac{5}{12}\right)
$$

</details>

2. **Question 2:** Two particles $A$ and $B$ are separated by a distance $d$. Particle $A$ moves at $10\text{ m/s}$ making an angle of $60^\circ$ with line $AB$ (toward $B$), and particle $B$ moves at $8\text{ m/s}$ making an angle of $60^\circ$ with line $AB$ (toward $A$). What is their velocity of approach?

<details>
<summary>Show Answer & Explanation</summary>

Resolve both velocities along the line joining $A$ and $B$:

$$
v_{\text{app}} = v_1\cos 60^\circ + v_2\cos 60^\circ = 10\left(\frac{1}{2}\right) + 8\left(\frac{1}{2}\right) = 5 + 4 = 9\text{ m/s}
$$

</details>

3. **Question 3:** Three particles at the vertices of an equilateral triangle of side $6\text{ m}$ chase each other cyclically at a constant speed of $2\text{ m/s}$. How long does it take for them to meet?

<details>
<summary>Show Answer & Explanation</summary>

Using the equilateral triangle meeting-time formula $t = \frac{2a}{3v}$ with $a = 6\text{ m}$ and $v = 2\text{ m/s}$:

$$
t = \frac{2 \times 6}{3 \times 2} = \frac{12}{6} = 2\text{ s}
$$

</details>

