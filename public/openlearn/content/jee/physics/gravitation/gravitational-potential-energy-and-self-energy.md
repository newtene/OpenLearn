## Introduction

Imagine lifting a heavy backpack off the floor and placing it on a high shelf. You have to do positive work against Earth's gravity, and that work gets stored as gravitational potential energy. Near Earth's surface, we approximate this change with $mgh$, which works fine for bookshelves and rooftops. But the moment you launch a rocket, track a satellite, or study how a star forms from a collapsing cloud of gas, gravity itself weakens with distance according to Newton's inverse-square law. Over astronomical distances, $mgh$ breaks down completely, and we need the exact expression for gravitational potential energy and the energy stored in assembling entire planets and stars.

**Prerequisites:** Before starting this lesson, you should be comfortable with Newton's law of gravitation ($F = \frac{GMm}{r^2}$), gravitational potential ($V = -\frac{GM}{r}$), basic integration ($\int r^{-n} \, dr$), and the work-energy theorem.

## Gravitational Potential Energy of a Two-Mass System

![Plot of gravitational potential in and around a spherical body showing the negative potential well approaching zero at infinity](assets/gravity-potential-curve.webp)
*Figure: Gravitational potential around a spherical body: negative inside and near the body, approaching zero asymptotically as distance goes to infinity.*

### Intuition: Why Potential Energy Is Negative

When two masses attract each other, they naturally want to pull closer together. To define a universal zero point for gravitational potential energy, physicists choose **infinite separation** ($r \to \infty$) as the reference where $U = 0$, because at infinite distance the gravitational pull between two masses vanishes.

Now picture holding a mass $m$ infinitely far away from a planet of mass $M$ and slowly bringing it closer to a distance $r$. Because gravity pulls $m$ inward, an external agent must pull outward opposite to the displacement to keep $m$ moving slowly without gaining kinetic energy. Doing force opposite to displacement means the external agent does **negative work**, so the gravitational potential energy of the two-mass system is **negative** at any finite separation $r$.

**Definition:** The gravitational potential energy of a two-mass system is equal to the work done by an external agent in assembling them from an initial separation of infinity, without changing their kinetic energy.

### Step-by-Step Derivation of $U = -\frac{GMm}{r}$

Consider a body of mass $m$ placed at a distance $r$ from another body of mass $M$. The magnitude of the attractive gravitational force between them is:

$$
F = \frac{GMm}{r^2}
$$

Suppose the body of mass $m$ is displaced from point $C$ to point $B$ through an infinitesimal distance $dr$ toward the mass $M$. The work done by the internal conservative gravitational force during this displacement is:

$$
dW = F \, dr = \frac{GMm}{r^2} \, dr
$$

To find the total work done as $m$ moves from infinity to a final separation $r$, we integrate from $\infty$ to $r$:

$$
\int dW = \int_{\infty}^{r} \frac{GMm}{r^2} \, dr
$$

Evaluating this integral gives the gravitational potential energy of the two-mass system:

$$
U = -\frac{GMm}{r}
$$

Notice how $U$ behaves as $r$ changes:

- As $r \to \infty$, $U \to 0$ (the maximum possible value).
- As $r$ decreases (the masses get closer), $U$ becomes **more negative**, meaning the potential energy **decreases**.
- A negative potential energy indicates an attractive, bound interaction.

## Energy Conservation in Gravitational Fields

### Work-Energy Theorem with Gravity

Gravity is a **conservative force**, which means the work it does depends only on the initial and final positions of the object, not on the path taken. In general, if both gravitational force ($W_G$) and any non-gravitational external forces ($W_{\text{ext}}$) act on a system, the work-energy theorem states:

$$
W_G + W_{\text{ext}} = KE_f - KE_i
$$

When **no external forces** act ($W_{\text{ext}} = 0$), only gravity does work. Since the work done by a conservative force equals the negative change in potential energy ($W_G = U_i - U_f$), this simplifies directly to conservation of mechanical energy:

$$
U_i - U_f = KE_f - KE_i
$$

Rearranging terms gives the familiar energy conservation form:

$$
U_i + KE_i = U_f + KE_f
$$

Let's apply this framework to three progressive problems.

### Example 1: Mass Released from Rest at Infinity

**Problem:** A mass $M_1$ is fixed in space, and a mass $m$ is released from rest at infinity. Find the velocity of mass $m$ when the separation between them becomes $r$.

**Idea / Strategy:** Since $M_1$ is fixed and no external forces act on the system ($W_{\text{ext}} = 0$), apply the work-energy theorem between the initial state at infinity ($r_i = \infty$, $KE_i = 0$) and the final state at separation $r$.

**Solution:**

Start from the general energy relation:

$$
W_G + W_{\text{ext}} = KE_f - KE_i
$$

Here $W_{\text{ext}} = 0$ and the mass starts from rest ($KE_i = 0$). Using $W_G = U_i - U_f$:

$$
U_i - U_f = KE_f - 0
$$

Substitute $U_i = -\frac{GM_1 m}{\infty} = 0$, $U_f = -\frac{GM_1 m}{r}$, and $KE_f = \frac{1}{2}mv^2$:

$$
-\frac{GM_1 m}{\infty} - \left(-\frac{GM_1 m}{r}\right) = \frac{1}{2}mv^2 - 0
$$

$$
\frac{GM_1 m}{r} = \frac{1}{2}mv^2
$$

Canceling $m$ and solving for $v$:

$$
v = \sqrt{\frac{2GM_1}{r}}
$$

Notice that this is identical in form to the escape speed from distance $r$ by symmetry, an object falling from rest at infinity reaches the exact speed at $r$ that it would need to escape back to infinity.

### Example 2: Vertical Projection Reaching Maximum Height $3R$

**Problem:** A particle is projected vertically upward from the surface of Earth (mass $M_e$, radius $R$) with initial speed $u_0$. The particle reaches a maximum height of $3R$. Find $u_0$.

**Idea / Strategy:** Height is always measured from the **surface** of Earth, so a maximum height of $3R$ corresponds to a distance $r_f = R + 3R = 4R$ from Earth's centre. At maximum height, the particle momentarily stops ($KE_f = 0$). Apply energy conservation between the surface ($r_i = R$) and maximum height ($r_f = 4R$).

**Solution:**

With $W_{\text{ext}} = 0$ and $KE_f = 0$:

$$
W_G = KE_f - KE_i
$$

$$
U_i - U_f = 0 - KE_i
$$

Substitute $U_i = -\frac{GM_e m}{R}$, $U_f = -\frac{GM_e m}{4R}$, and $KE_i = \frac{1}{2}m u_0^2$:

$$
-\frac{GM_e m}{R} - \left(-\frac{GM_e m}{4R}\right) = -\frac{1}{2}m u_0^2
$$

$$
-\frac{GM_e m}{R} + \frac{GM_e m}{4R} = -\frac{1}{2}m u_0^2
$$

Combine the fractions on the left:

$$
-\frac{3GM_e m}{4R} = -\frac{1}{2}m u_0^2
$$

$$
\frac{1}{2}m u_0^2 = \frac{3GM_e m}{4R}
$$

Solve for $u_0$:

$$
u_0 = \sqrt{\frac{3GM_e}{2R}}
$$

### Example 3: Firing a Projectile Between Two Stars

**Problem:** The distance between the centres of two stars is $10a$. The masses of these stars are $M$ and $16M$, and their radii are $a$ and $2a$ respectively. A body of mass $m$ is fired straight from the surface of the larger star toward the smaller star. What should be its minimum initial speed $v_{\min}$ to reach the surface of the smaller star?

![Gravitational potential curve between two massive bodies showing two potential wells separated by a local maximum (null point)](assets/two-body-potential-well.webp)
*Figure: Combined gravitational potential between two massive bodies, illustrating the potential barrier (null point) that a projectile must cross to travel from the larger body to the smaller one.*

**Idea / Strategy:** As the projectile travels from the larger star toward the smaller star, the larger star pulls it backward while the smaller star pulls it forward. At some **null point** $P$ between them, these two gravitational pulls cancel out completely. If the projectile has just enough kinetic energy to reach $P$ (arriving with zero speed), any slight push past $P$ puts it in the region where the smaller star's attraction dominates, pulling it all the way to the smaller star's surface. Thus, the minimum launch speed is found by conserving mechanical energy between the surface of the larger star and the null point $P$.

**Solution:**

**Step 1: Locate the null point $P$.**

Let $P$ be at a distance $r$ from the centre of the smaller star (mass $M$), so its distance from the centre of the larger star (mass $16M$) is $(10a - r)$. At $P$, the net gravitational field is zero:

$$
\frac{GM}{r^2} - \frac{G(16M)}{(10a - r)^2} = 0
$$

$$
(10a - r)^2 = 16r^2
$$

Taking the square root (with $0 < r < 10a$ for a point between the two stars):

$$
10a - r = 4r \implies 5r = 10a \implies r = 2a
$$

So $P$ lies at distance $2a$ from the smaller star and $10a - 2a = 8a$ from the larger star (clearly outside both stellar surfaces).

**Step 2: Calculate the gravitational potential $V_P$ at point $P$.**

By superposition, the potential at $P$ is the sum of the potentials due to both stars:

$$
V_P = -\frac{GM}{r} - \frac{G(16M)}{10a - r} = -\frac{GM}{2a} - \frac{G(16M)}{8a} = -\frac{GM}{2a} - \frac{2GM}{a} = -\frac{5GM}{2a}
$$

**Step 3: Apply conservation of mechanical energy.**

At the launch point on the surface of the larger star, the projectile is at distance $2a$ from the centre of the larger star ($16M$) and at distance $10a - 2a = 8a$ from the centre of the smaller star ($M$). For the minimum initial speed $v_{\min}$, the projectile reaches $P$ with zero kinetic energy, so its total initial mechanical energy equals its potential energy $mV_P$ at $P$:

$$
\frac{1}{2}m v_{\min}^2 - \frac{G(16M)m}{2a} - \frac{GMm}{8a} = m V_P
$$

Substitute $V_P = -\frac{5GM}{2a}$ and divide through by $m$:

$$
\frac{v_{\min}^2}{2} - \frac{8GM}{a} - \frac{GM}{8a} = -\frac{5GM}{2a}
$$

Isolate $\frac{v_{\min}^2}{2}$:

$$
\frac{v_{\min}^2}{2} = \frac{8GM}{a} + \frac{GM}{8a} - \frac{5GM}{2a} = \left(\frac{64 + 1 - 20}{8}\right)\frac{GM}{a} = \frac{45GM}{8a}
$$

Multiply by $2$ and take the square root:

$$
v_{\min}^2 = \frac{45GM}{4a} \implies v_{\min} = \frac{3}{2}\sqrt{\frac{5GM}{a}}
$$

## Gravitational Self-Energy

### Intuition: Energy Stored in Assembling a Body

So far, we treated planets and stars as already existing and looked at the interaction energy of a small test mass near them. But what about the gravitational energy required to build the planet or star itself?

**Definition:** The **gravitational self-energy** of a body (or a system of particles) is defined as the work done by an external agent in assembling the body (or system of particles) from infinitesimal elements (or particles) that are initially an infinite distance apart.

Because gravity is always attractive, bringing pieces together from infinity to form a bound object releases energy meaning the external agent does negative work, and the gravitational self-energy is always **negative**.

### Gravitational Self-Energy of a System of $n$ Particles

For a system of $n$ point particles with masses $m_1, m_2, \dots, m_n$ separated by pairwise distances $r_{ij}$, the total gravitational potential energy (self-energy) is the sum of the potential energies of all **distinct pairs** of particles:

$$
U_s = -G \sum_{\text{all pairs},\, j \neq i} \frac{m_i m_j}{r_{ij}}
$$

If we instead write this as an unrestricted double sum over both $i = 1 \text{ to } n$ and $j = 1 \text{ to } n$ (excluding $i = j$), every pair $(i, j)$ is counted twice once as $(i, j)$ and once as $(j, i)$. To correct for double counting, we multiply by $\frac{1}{2}$:

$$
U_s = -\frac{1}{2} G \sum_{i=1}^{n} \sum_{\substack{j=1 \\ j \neq i}}^{n} \frac{m_i m_j}{r_{ij}}
$$

Now consider a special symmetric case: a system of $n$ particles, each of the **same mass $m$**, separated from each other by the **same average distance $r$**. The expression becomes:

$$
U_s = -\frac{1}{2} G \sum_{i=1}^{n} \sum_{\substack{j=1 \\ j \neq i}}^{n} \frac{m^2}{r}
$$

On the right-hand side, the index $i$ runs over $n$ values, and for each $i$, the index $j$ runs over $(n - 1)$ values (since $j \neq i$). That gives $n(n - 1)$ identical terms, so:

$$
U_s = -\frac{1}{2} G n(n - 1) \frac{m^2}{r}
$$

Notice that $\frac{n(n-1)}{2}$ is simply $\binom{n}{2}$, the total number of distinct pairs among $n$ particles.

### Gravitational Self-Energy of a Uniform Sphere (Star)

To find the self-energy of a continuous uniform solid sphere (such as a star) of total mass $M$ and radius $R$, we build it up layer by layer like adding onion skins from infinity.

Let the uniform mass density of the sphere be:

$$
\rho = \frac{M}{\frac{4}{3}\pi R^3}
$$

Suppose we have already assembled an inner solid sphere of radius $r$. Its mass is:

$$
M(r) = \frac{4}{3}\pi r^3 \rho
$$

Now bring a thin spherical shell of radius $r$, thickness $dr$, and mass $dm = 4\pi r^2 \, dr \, \rho$ from infinity and place it onto the surface of this inner sphere. Because the inner sphere behaves like a point mass $M(r)$ at its centre for any mass outside it, the infinitesimal interaction energy $dU$ for adding this shell is:

$$
dU = -\frac{G \left(\frac{4}{3}\pi r^3 \rho\right) (4\pi r^2 \, dr \, \rho)}{r} = -\frac{1}{3} G (4\pi \rho)^2 r^4 \, dr
$$

To assemble the entire sphere from $r = 0$ to $r = R$, integrate $dU$ over all shells:

$$
U_{\text{star}} = -\frac{1}{3} G (4\pi \rho)^2 \int_{0}^{R} r^4 \, dr
$$

$$
U_{\text{star}} = -\frac{1}{3} G (4\pi \rho)^2 \left[\frac{r^5}{5}\right]_{0}^{R} = -\frac{1}{15} G (4\pi \rho)^2 R^5
$$

We can rewrite this cleanly in terms of the total mass $M = \frac{4}{3}\pi R^3 \rho$:

$$
U_{\text{star}} = -\frac{3}{5} G \left(\frac{4}{3}\pi R^3 \rho\right)^2 \frac{1}{R}
$$

Substituting $M = \frac{4}{3}\pi R^3 \rho$ gives the celebrated formula for the gravitational self-energy of a uniform solid sphere:

$$
U_{\text{star}} = -\frac{3GM^2}{5R}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Two-mass gravitational potential energy | $U = -\frac{GMm}{r}$ | Interaction energy of masses $M$ and $m$ separated by $r$ ($\text{J}$) |
| Work-energy theorem in gravity | $W_G + W_{\text{ext}} = KE_f - KE_i$ | General energy balance with gravitational and external work ($\text{J}$) |
| Speed from rest at infinity | $v = \sqrt{\frac{2GM_1}{r}}$ | Speed of $m$ at separation $r$ from fixed $M_1$ ($\text{m/s}$) |
| Self-energy of $n$ particles | $U_s = -\frac{1}{2} G \sum_{i=1}^{n} \sum_{j \neq i} \frac{m_i m_j}{r_{ij}}$ | Total interaction energy of all particle pairs ($\text{J}$) |
| Self-energy of $n$ equal masses | $U_s = -\frac{1}{2} G n(n-1) \frac{m^2}{r}$ | $n$ equal masses $m$ at average separation $r$ ($\text{J}$) |
| Self-energy of a uniform sphere (star) | $U_{\text{star}} = -\frac{3GM^2}{5R}$ | Assembly energy of uniform sphere of mass $M$, radius $R$ ($\text{J}$) |

## Common Mistakes and JEE Traps

1. **Measuring height $h$ from the centre instead of the surface:**
   - **Wrong:** In Example 2 (height $3R$), substituting $r_f = 3R$ into $U_f = -\frac{GM_e m}{r_f}$.
   - **Right:** Height $h$ is always measured from the planet's surface, so $r_f = R + h = R + 3R = 4R$.

2. **Dropping the factor of $\frac{1}{2}$ in the double-sum self-energy formula:**
   - **Wrong:** Writing $U_s = -G \sum_{i=1}^{n} \sum_{j \neq i} \frac{m_i m_j}{r_{ij}}$, which double-counts every pair $(i, j)$ and $(j, i)$.
   - **Right:** Either sum over distinct pairs once without $\frac{1}{2}$, or include $\frac{1}{2}$ when summing over all $i \neq j$.

3. **Assuming a projectile between two stars only needs to reach the smaller star's surface:**
   - **Wrong:** Setting $KE_f = 0$ at the surface of the smaller star in Example 3.
   - **Right:** The projectile must first overcome the gravitational potential barrier (the null point $P$ where the net field is zero). Once it crosses $P$, it falls toward the smaller star on its own and hits the surface with nonzero speed.

4. **Confusing gravitational potential ($V$) with gravitational potential energy ($U$):**
   - **Wrong:** Equating $\frac{1}{2}mv^2 + U_{\text{initial}} = V_P$ (mismatching energy in $\text{J}$ with potential in $\text{J/kg}$).
   - **Right:** Always multiply potential by the test mass $m$: $U_P = m V_P$.

## Quick Check (Try It Yourself)

1. Two point masses $m_1$ and $m_2$ are initially separated by a distance $r$. If they are moved farther apart to a separation of $2r$, does the gravitational potential energy of the system increase or decrease, and by how much?

<details>
<summary>Show Answer & Explanation</summary>

The gravitational potential energy **increases** by $\frac{Gm_1 m_2}{2r}$.

Initially, $U_i = -\frac{Gm_1 m_2}{r}$. At separation $2r$, $U_f = -\frac{Gm_1 m_2}{2r}$. Because $-\frac{1}{2}$ is greater than $-1$, the potential energy increases:

$$\Delta U = U_f - U_i = -\frac{Gm_1 m_2}{2r} - \left(-\frac{Gm_1 m_2}{r}\right) = +\frac{Gm_1 m_2}{2r}$$

</details>

2. Four identical point masses, each of mass $m$, are placed at the four vertices of a regular tetrahedron of side length $a$. What is the gravitational self-energy of this system?

<details>
<summary>Show Answer & Explanation</summary>

Using the formula for $n$ equal masses at identical pairwise separation $r = a$ with $n = 4$:

$$U_s = -\frac{1}{2} G n(n - 1) \frac{m^2}{a} = -\frac{1}{2} G (4)(3) \frac{m^2}{a} = -\frac{6Gm^2}{a}$$

(Equivalently, a regular tetrahedron has $6$ edges of length $a$, giving $6$ identical pairs of $-\frac{Gm^2}{a}$.)

</details>

3. A uniform spherical star of mass $M$ and radius $R$ contracts uniformly to radius $\frac{R}{2}$ without losing any mass. How much gravitational energy is released during this contraction?

<details>
<summary>Show Answer & Explanation</summary>

The initial self-energy is $U_i = -\frac{3GM^2}{5R}$, and the final self-energy at radius $\frac{R}{2}$ is:

$$U_f = -\frac{3GM^2}{5(R/2)} = -\frac{6GM^2}{5R}$$

Since the star's potential energy drops from $-\frac{3GM^2}{5R}$ to $-\frac{6GM^2}{5R}$, the energy released is:

$$\Delta E_{\text{released}} = U_i - U_f = -\frac{3GM^2}{5R} - \left(-\frac{6GM^2}{5R}\right) = \frac{3GM^2}{5R}$$

</details>

