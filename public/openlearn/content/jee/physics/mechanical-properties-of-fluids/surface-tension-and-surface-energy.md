## Introduction

Have you ever wondered why a tiny raindrop forms a nearly spherical bead on a waxy leaf, or why a soap film stretched across a wire loop snaps inward the moment you puncture one side? Both effects come from **surface tension** and **surface energy** the tendency of a liquid's free surface to contract to the smallest possible area.

Think of a liquid surface like a stretched elastic membrane. When you blow up a balloon, you must do mechanical work to stretch the rubber, and that work is stored as elastic potential energy. In the same way, creating new liquid surface area requires work against inward molecular pulls, and that work is stored as **surface energy** on the surface.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Basic mechanics: force, work done ($W = F \cdot \text{displacement}$), and mechanical equilibrium.
- Geometry of a sphere: surface area $4\pi R^2$ and volume $\frac{4}{3}\pi R^3$.
- Basic calorimetry: heat energy $Q = m s \Delta\theta$ and the mechanical equivalent of heat $J$.

---

## Surface Energy from Molecular Theory

Why do molecules at the surface of a liquid behave differently from molecules deep inside? Inside the bulk of a liquid, a molecule is surrounded symmetrically on all sides by neighboring molecules, so the attractive cohesive forces balance out. At the free surface, however, molecules have neighbors below and beside them, but almost none above.

![Diagram comparing symmetric cohesive forces on an interior liquid molecule with inward net force on a surface molecule](assets/surface-molecules-forces.webp)
*Figure: Cohesive forces balance on a molecule deep inside the liquid, whereas a molecule at the surface experiences a net inward pull.*

Because of this imbalance, a molecule at the surface is pulled inward toward the bulk. To bring a molecule from the interior to the surface, work must be done against these inward cohesive forces. As a result, according to the molecular theory of surface tension, **molecules in the surface possess additional potential energy due to their position**.

This additional energy per unit area of the surface is called **surface energy**.

---

## Liquid Film on a Wire Frame

To measure surface energy directly and connect it to surface tension $T$, imagine a U-shaped wire frame $ABCD$ with a straight wire $AB$ of length $l$ that can slide freely along the two parallel arms.

![U-shaped wire frame holding a soap film with a movable wire of length L pulled by force F](assets/wire-frame-film.webp)
*Figure: A liquid film stretched across a wire frame pulls inward on the movable wire from both its front and back surfaces.*

### Force on the Sliding Wire

Suppose a thin liquid film (such as a soap solution) is formed inside the frame. A crucial detail here is that a thin liquid film in air has **two** free surfaces a front face and a back face and both surfaces are in contact with the sliding wire $AB$.

If $T$ is the surface tension of the liquid, each surface pulls the wire inward (parallel to the film) with a force $T l$. Because there are two surfaces pulling on the same wire, the net inward surface tension force on the wire is:

$$
F_{\text{ST}} = 2 T l
$$

To keep the sliding wire in equilibrium, we must apply an equal and opposite external force $F$:

$$
F = 2 T l
$$

### Work Done and Equivalence of $T$ and Surface Energy

Now suppose we slowly pull the sliding wire outward through a small displacement $dx$ (with no change in kinetic energy). The work done by the external force is:

$$
dW = F \, dx = (2 T l) \, dx
$$

Notice that $(2 l)(dx)$ is the total increase in surface area of **both** faces of the film. Let us call this total increase in area $dA = 2 l \, dx$. Substituting $dA$ gives:

$$
dW = T \, dA \implies T = \frac{dW}{dA}
$$

Thus, **surface tension $T$ is numerically equal to the work done in increasing the surface area by unity** (under isothermal conditions, with no kinetic energy change).

Because there is no change in kinetic energy, all the work done by the external force is stored as the potential energy $dU$ of the newly created surface ($dW = dU$). Therefore:

$$
T = \frac{dU}{dA}
$$

This shows that **surface tension ($T$) and surface energy per unit area ($\frac{dU}{dA}$) are identical in magnitude**, with SI units $\text{N/m}$ or $\text{J/m}^2$.

---

## Splitting of a Bigger Drop into Smaller Droplets

What happens when a single large liquid drop of radius $R$ is broken (atomized) into $n$ identical smaller droplets of radius $r$? Even though the total amount of liquid does not change, the total surface area increases dramatically and creating that extra surface area requires energy.

```mermaid
flowchart LR
    A["Single Big Drop<br>Radius R, Area 4 pi R^2"] -->|"Split into n droplets<br>(Volume conserved)"| B["n Small Droplets<br>Radius r = R / n^(1/3)"]
    B --> C["Surface Area Increases<br>Delta A = 4 pi (n r^2 - R^2)"]
    C --> D["Energy Absorbed from Liquid<br>Internal Energy & Temperature Drop"]
```

### Step 1: Radius from Conservation of Volume

During splitting, the total volume of the liquid remains conserved. Equating the volume of the big drop to the total volume of the $n$ smaller droplets:

$$
\frac{4}{3}\pi R^3 = n \left(\frac{4}{3}\pi r^3\right)
$$

Canceling $\frac{4}{3}\pi$ on both sides gives:

$$
n = \left(\frac{R}{r}\right)^3 \implies r = \frac{R}{n^{1/3}}
$$

### Step 2: Change in Surface Area ($\Delta A$)

The initial surface area of the single big drop is $A_i = 4\pi R^2$, and the final total surface area of the $n$ smaller droplets is $A_f = n(4\pi r^2)$. Therefore, the change in surface area is:

$$
\Delta A = n(4\pi r^2) - 4\pi R^2 = 4\pi \left(n r^2 - R^2\right)
$$

### Step 3: Surface Energy Absorbed and Work Done ($W$)

The initial surface energy is $E_i = 4\pi R^2 T$, and the final surface energy is $E_f = n(4\pi r^2 T)$. The amount of surface energy absorbed is:

$$
\Delta E = E_f - E_i = 4\pi T \left(n r^2 - R^2\right)
$$

This equals the magnitude of work done $W$ against surface tension:

$$
W = 4\pi T \left(n r^2 - R^2\right)
$$

We can rewrite this in two very useful equivalent forms. First, substituting $r = \frac{R}{n^{1/3}}$ so that $n r^2 = n \frac{R^2}{n^{2/3}} = R^2 n^{1/3}$:

$$
W = 4\pi R^2 T \left(n^{1/3} - 1\right)
$$

Second, since $n^{1/3} = \frac{R}{r}$, we can factor out another $R$:

$$
W = 4\pi R^2 T \left(\frac{R}{r} - 1\right) = 4\pi R^3 T \left(\frac{1}{r} - \frac{1}{R}\right)
$$

### Step 4: Temperature Decrease ($\Delta\theta$)

Where does the absorbed energy come from if no external heat is supplied? It is drawn from the internal thermal energy of the liquid itself! As a result, **the temperature of the system decreases** by an amount $\Delta\theta$.

Equating the work/energy absorbed $W$ to the thermal energy lost by the drop of mass $m = \frac{4}{3}\pi R^3 \rho$ (where $\rho$ is the liquid density, $s$ is its specific heat, and $J$ is the mechanical equivalent of heat):

$$
W = J m s \Delta\theta
$$

$$
4\pi R^3 T \left(\frac{1}{r} - \frac{1}{R}\right) = J \left(\frac{4}{3}\pi R^3 \rho\right) s \Delta\theta
$$

Canceling $4\pi R^3$ on both sides and solving for $\Delta\theta$:

$$
\Delta\theta = \frac{3T}{J \rho s}\left(\frac{1}{r} - \frac{1}{R}\right)
$$

In summary, when a bigger drop splits into smaller droplets: **surface area increases, surface energy increases, internal energy decreases, temperature decreases, and energy is absorbed**. Conversely, when smaller droplets coalesce into a bigger drop, surface area decreases and energy is **released**.

---

## Progressive Worked Examples

### Example 1: Stretching a Liquid Film on a Wire Frame

**Idea / Strategy:** A soap film has two surfaces in contact with the sliding wire, so both the equilibrium force and the area change carry a factor of $2$.

A soap film is formed on a rectangular wire frame with a sliding wire of length $l = 0.05\text{ m}$. If the surface tension of the soap solution is $T = 0.03\text{ N/m}$, find:
1. The external force required to hold the sliding wire in equilibrium.
2. The work done in slowly pulling the wire outward by $\Delta x = 0.02\text{ m}$.

**Solution:**

1. Since the soap film has two surfaces pulling on the sliding wire of length $l$, the equilibrium external force is:

$$
F = 2 T l = 2 \times 0.03 \times 0.05 = 3 \times 10^{-3}\text{ N}
$$

2. Moving the wire by $\Delta x = 0.02\text{ m}$ increases the area of both surfaces by:

$$
\Delta A = 2 l \, \Delta x = 2 \times 0.05 \times 0.02 = 2 \times 10^{-3}\text{ m}^2
$$

The work done against surface tension is stored as surface energy:

$$
W = T \, \Delta A = 0.03 \times (2 \times 10^{-3}) = 6 \times 10^{-5}\text{ J}
$$

---

### Example 2: Coalescence of 1000 Small Water Droplets

**Idea / Strategy:** Use conservation of volume to relate the small droplet radius $r$ to the big drop radius $R$, then compare the total initial surface energy with the final surface energy.

A big drop is formed by coalescing $1000$ small droplets of water. What will be the change in surface energy? What will be the ratio between the total surface energy of the droplets and the surface energy of the big drop?

**Solution:**

1. **Relate the radii by conservation of volume:**

$$
\frac{4}{3}\pi R^3 = 1000 \times \frac{4}{3}\pi r^3 \implies r = \frac{R}{10}
$$

2. **Compute the total surface energy of the $1000$ small droplets:**

$$
E_i = 1000 \times T \times 4\pi r^2 = 1000 \times T \times 4\pi \left(\frac{R}{10}\right)^2 = 10 \left(4\pi R^2 T\right)
$$

3. **Compute the surface energy of the big drop:**

$$
E_f = 4\pi R^2 T
$$

4. **Change in surface energy:**
Since $E_f < E_i$, the surface energy **decreases** in the process of forming the bigger drop, so energy is **released**:

$$
\Delta E_{\text{released}} = E_i - E_f = 10(4\pi R^2 T) - 4\pi R^2 T = 9(4\pi R^2 T) = 36\pi R^2 T
$$

5. **Ratio of surface energies:**

$$
\frac{\text{Total surface energy of 1000 droplets}}{\text{Surface energy of big drop}} = \frac{10(4\pi R^2 T)}{4\pi R^2 T} = \frac{10}{1}
$$

So the ratio is $10 : 1$.

---

### Example 3: Force of Surface Tension on a Curved Section $ABC$

**Idea / Strategy:** Resolve the surface tension force acting around the circular rim of the curved spherical section $ABC$ into horizontal and vertical components; by symmetry, the horizontal components cancel.

Find the net force of surface tension on the curved spherical section $ABC$ of radius of curvature $R$, where the rim $AC$ is a circle of radius $r = R\cos\theta$ and the liquid surface at the rim is inclined at angle $\theta$ to the vertical (as in a spherical cap of radius $R$ with surface tension $S$).

**Solution:**

1. The rim $AC$ of the curved section is a circle of radius $r = R\cos\theta$, so its circumference is:

$$
L = 2\pi r = 2\pi R\cos\theta
$$

2. Around this entire circumference, surface tension $S$ pulls tangentially along the surface. At every point on the rim, this force can be resolved into two components:
   - A radial (horizontal) component proportional to $S \sin\theta$, which points outward/inward symmetrically around the circle and **cancels out completely** ($S \cdot 2\pi R \sin\theta$ cancels).
   - An axial (vertical) component proportional to $S \cos\theta$, which adds up in the same direction around the entire rim.

3. Therefore, the net force of surface tension on the section $ABC$ is:

$$
F = (S \times 2\pi r) \cos\theta
$$

Substituting $r = R\cos\theta$:

$$
F = S (2\pi R\cos\theta)\cos\theta = S \cdot 2\pi R\cos^2\theta
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Force on sliding wire (two-sided film) | $F = 2 T l$ | $T$ = surface tension ($\text{N/m}$), $l$ = wire length ($\text{m}$) |
| Surface tension from work / energy | $T = \frac{dW}{dA} = \frac{dU}{dA}$ | Work or potential energy per unit area ($\text{J/m}^2 = \text{N/m}$) |
| Radius after splitting into $n$ droplets | $r = \frac{R}{n^{1/3}}$ | $R$ = big drop radius, $r$ = small droplet radius ($\text{m}$) |
| Change in surface area (splitting) | $\Delta A = 4\pi (n r^2 - R^2)$ | Total increase in surface area ($\text{m}^2$) |
| Work done / energy absorbed (splitting) | $W = 4\pi R^2 T (n^{1/3} - 1) = 4\pi R^3 T \left(\frac{1}{r} - \frac{1}{R}\right)$ | Energy absorbed from liquid ($\text{J}$) |
| Temperature drop on splitting | $\Delta\theta = \frac{3T}{J \rho s}\left(\frac{1}{r} - \frac{1}{R}\right)$ | $\rho$ = density, $s$ = specific heat, $J$ = mech. eq. of heat |
| Surface tension force on curved cap $ABC$ | $F = S \cdot 2\pi R\cos^2\theta$ | $S$ = surface tension, $R$ = radius of curvature ($\text{N}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Using $F = T l$ and $dA = l \, dx$ for a soap film on a wire frame. | A liquid film in air has **two** free surfaces (front and back), so $F = 2 T l$ and $dA = 2 l \, dx$. |
| Thinking a drop heats up when it splits into smaller droplets. | Splitting **increases** surface area, so energy is **absorbed** from internal energy and the temperature **decreases**. Coalescence releases energy and raises temperature. |
| Using $r = R / n$ instead of $r = R / n^{1/3}$ when a drop splits into $n$ droplets. | **Volume** is conserved ($\frac{4}{3}\pi R^3 = n \frac{4}{3}\pi r^3$), not radius, so $r = R / n^{1/3}$. |
| Multiplying $S \times 2\pi R$ directly for a curved cap $ABC$ without projecting. | The rim radius is $r = R\cos\theta$ and only the axial component ($\cos\theta$) survives symmetry, giving $F = S \cdot 2\pi R\cos^2\theta$. |

---

## Quick Check (Try It Yourself)

1. A liquid drop of radius $R$ breaks into $64$ identical smaller droplets. What is the radius $r$ of each smaller droplet, and how much work is done against surface tension $T$?

<details>
<summary>Show Answer & Explanation</summary>

By conservation of volume with $n = 64$:

$$
r = \frac{R}{64^{1/3}} = \frac{R}{4}
$$

Using the work formula $W = 4\pi R^2 T (n^{1/3} - 1)$:

$$
W = 4\pi R^2 T (64^{1/3} - 1) = 4\pi R^2 T (4 - 1) = 12\pi R^2 T
$$

</details>

2. A U-shaped wire frame has a sliding wire of length $10\text{ cm}$ holding a soap film of surface tension $0.025\text{ N/m}$. How much work is required to move the sliding wire outward by $2\text{ cm}$?

<details>
<summary>Show Answer & Explanation</summary>

Because the soap film has **two** surfaces, the total increase in surface area is:

$$
\Delta A = 2 l \, \Delta x = 2 \times (0.10\text{ m}) \times (0.02\text{ m}) = 4 \times 10^{-3}\text{ m}^2
$$

The work done is:

$$
W = T \, \Delta A = 0.025 \times (4 \times 10^{-3}) = 1.0 \times 10^{-4}\text{ J}
$$

</details>

3. Eight identical small droplets of water coalesce to form a single big drop. Is energy absorbed or released, and what is the ratio of the total surface energy of the $8$ droplets to the surface energy of the big drop?

<details>
<summary>Show Answer & Explanation</summary>

Energy is **released** because the total surface area decreases during coalescence. By volume conservation ($n = 8$):

$$
r = \frac{R}{8^{1/3}} = \frac{R}{2}
$$

The ratio of surface energies is:

$$
\frac{E_{\text{8 droplets}}}{E_{\text{big drop}}} = \frac{8 \times 4\pi r^2 T}{4\pi R^2 T} = 8 \left(\frac{1}{2}\right)^2 = \frac{2}{1}
$$

So the ratio is $2 : 1$.

</details>

