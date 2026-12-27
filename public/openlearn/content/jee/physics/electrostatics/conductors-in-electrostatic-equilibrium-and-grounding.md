## Introduction

Why does a metal car protect passengers from a lightning strike, and why do sensitive electronic components come wrapped in metallic anti-static bags? Both rely on the behavior of **conductors in electrostatic equilibrium**. Unlike insulators, where charges remain stuck where they are placed, conductors contain vast numbers of mobile charges that rearrange almost instantaneously until all electric forces inside the material balance out.

Think of a conductor like a crowded swimming pool of free-moving electrons sitting inside a fixed lattice of positive metal ions. If you tilt the pool just like applying an external electric field the water rushes to one side until the surface levels out again and the net horizontal push drops to zero. In electrostatics, this "leveling out" happens in a fraction of a nanosecond, leaving the conductor in **electrostatic equilibrium** with zero internal electric field and a constant electric potential throughout.

**Prerequisites:** Before starting this lesson, you should be familiar with Coulomb's law, electric field ($\vec{E}$), electric potential ($V$), Gauss's law ($\oint \vec{E} \cdot d\vec{A} = q_{\text{in}}/\varepsilon_0$), and the electrostatic self-energy of a spherical shell ($U = \frac{Q^2}{8\pi\varepsilon_0 R}$).

---

## Free Conduction Electrons and Polarization

When an external electric field is applied to any material, the charges inside respond by shifting slightly a process called **polarization**. The separation of charge inside the material produces an induced electric field of its own, so the net electric field at any point (inside or outside) is the vector sum of the applied field and the field due to the separated charges.

Materials differ in how easily they polarize. **Conductors** are the most easily polarized materials because they contain highly mobile charges (free conduction electrons) that can move freely through the entire volume of the material, rather than being bound to individual atoms.

---

## Properties of Conductors in Electrostatic Equilibrium

When all mobile charges in a conductor have stopped moving a state called **electrostatic equilibrium** four fundamental properties always hold.

### 1. Excess Charge Resides Entirely on the Outer Surface

If any excess charge were moving inside a solid conductor, the conductor would not be in electrostatic equilibrium. Therefore, at every point in the interior of a conductor in electrostatic equilibrium, the electric field is zero ($\vec{E} = 0$).

To see where the excess charge must go, imagine a closed Gaussian surface $A$ drawn completely inside the conducting material, just beneath the outer surface. Since $\vec{E} = 0$ everywhere on surface $A$, Gauss's law requires:

$$
\Phi = \oint_A \vec{E} \cdot d\vec{A} = \frac{q_{\text{in}}}{\varepsilon_0} = 0 \implies q_{\text{in}} = 0
$$

Because we can shrink this Gaussian surface around any interior point $P$, there can be no net excess charge anywhere inside the solid conducting material. All excess charge must reside on the **outer surface** of the conductor.

Physically, this also minimizes the electrostatic potential energy of the system: like charges repel and spread as far apart as possible. For example, a charge $q$ spread uniformly over the surface of a sphere of radius $R$ has self-energy $\frac{q^2}{8\pi\varepsilon_0 R}$, which is strictly smaller than $\frac{3q^2}{20\pi\varepsilon_0 R}$ if it were spread uniformly throughout the volume.

### 2. Zero Electric Field Inside a Conductor

Suppose you place a neutral conductor into an external electric field $\vec{E}_0$ (for example, pointing to the right). The field pushes free electrons to the left, leaving behind uncompensated positive ions on the right edge.

![Conductor placed in an external electric field showing induced surface charges creating an opposing internal field that cancels the external field inside.](assets/conductor-field-cancel.webp)
*Figure: External electric field induces opposite surface charges on a conductor, producing an internal field that cancels the applied field inside.*

These separated surface charges create an **induced electric field** $\vec{E}_1$ pointing to the left directly opposite to $\vec{E}_0$. Free charges continue to flow until the cancellation inside the conductor is exact:

$$
\vec{E}_{\text{net}} = \vec{E}_0 + \vec{E}_1 = 0
$$

Outside the conductor, $\vec{E}_0$ and $\vec{E}_1$ do not cancel, so the external field is nonzero. This redistribution is practically instantaneous, occurring at the speed of light.

### 3. Equipotential Volume and Surface

Because the electric field is zero everywhere inside a conductor, moving a test charge between any two points $a$ and $b$ inside the conductor (or on its surface) requires zero work. Using the relation between potential difference and electric field:

$$
V_b - V_a = -\int_a^b \vec{E} \cdot d\vec{l} = 0 \implies V_a = V_b
$$

On the surface itself, the electric field just outside is always perpendicular to the surface ($\vec{E} \perp d\vec{l}$), so $\vec{E} \cdot d\vec{l} = 0$ along any surface path as well. Thus, **every point on the surface and throughout the interior volume of a conductor in electrostatic equilibrium is at the same electric potential**. Note that this constant potential may or may not be zero, depending on where the reference zero of potential is chosen.

### 4. Electric Field Just Outside the Surface

Just outside a charged conductor's surface, the electric field is normal (perpendicular) to the surface. To find its magnitude in terms of the local surface charge density $\sigma$, construct a tiny cylindrical **Gaussian pillbox** of cross-sectional area $ds$ and negligible height straddling the surface:

- **Outer flat face (surface 1):** Just outside the conductor, $\vec{E}$ is perpendicular to the surface, so the outward flux is $\phi_1 = E\,ds$.
- **Curved side wall (surface 2):** Since $\vec{E}$ is parallel to the side wall (normal to the surface), $\phi_2 = 0$.
- **Inner flat face (surface 3):** Inside the conductor, $\vec{E} = 0$, so $\phi_3 = 0$.

The total charge enclosed by the pillbox is $q_{\text{in}} = \sigma\,ds$. Applying Gauss's law:

$$
\Phi_{\text{net}} = \phi_1 + \phi_2 + \phi_3 = E\,ds = \frac{\sigma\,ds}{\varepsilon_0}
$$

Dividing both sides by $ds$ gives the electric field just outside any conductor in vector form:

$$
\vec{E} = \frac{\sigma}{\varepsilon_0}\hat{n}
$$

where $\hat{n}$ is the outward unit vector normal to the conductor's surface.

---

## Cavities in Conductors and Electrostatic Shielding

What happens if a conductor is hollow that is, it contains an internal **cavity**? Gauss's law gives us powerful, geometry-independent rules for both empty cavities and cavities containing charges.

![Schematic illustration of electrostatic shielding in a hollow conductor using Gauss's law.](assets/faraday-cage-gauss.webp)
*Figure: Electrostatic shielding inside a hollow conductor: external fields are cancelled within the conducting wall, leaving the interior field zero.*

### Hollow Conductor Without Internal Charge

Imagine a hollow conductor with **no charge inside the cavity**, even if there are charges on the outer surface or external charges nearby. Draw a Gaussian surface inside the conducting material surrounding the cavity. Since $\vec{E} = 0$ everywhere inside the conductor, the net charge enclosed must be zero.

Could there be positive charge on one side of the inner cavity wall and an equal negative charge on the opposite side (summing to zero)? No! If that happened, electric field lines would run through the cavity from the positive side to the negative side. Integrating $dV = -\vec{E} \cdot d\vec{r}$ along one of those field lines would give a nonzero potential difference between two points on the same conductor, contradicting the fact that the entire conductor is an equipotential.

Therefore:
- **Zero charge** appears on the inner wall of an empty cavity.
- **The electric field inside an empty cavity is identically zero** ($\vec{E} = 0$), regardless of any external electric fields or charges on the outer surface. This is the principle of **electrostatic shielding** (a Faraday cage).

### Charge $q$ Inside a Cavity

Now suppose a point charge $q$ is placed inside a cavity within a conductor that originally carried a net charge $q_c$ (and is insulated from $q$).

![Charged object inside a conducting shell inducing an equal and opposite charge on the inner wall and an equal charge on the outer wall, with a Gaussian surface inside the metal.](assets/cavity-induced-charge.webp)
*Figure: A charge inside a conducting cavity induces an equal and opposite charge on the inner wall, as verified by a Gaussian surface inside the conductor.*

1. **Inner cavity wall ($S_1$):** Draw a Gaussian surface inside the conducting material enclosing the cavity. Because $\vec{E} = 0$ on this surface, the total enclosed charge must be zero. Thus, an induced charge of **$-q$** must appear on the inner surface of the cavity.
2. **Outer surface ($S_2$):** Since the conductor as a whole still has total charge $q_c$ and no excess charge can sit inside the bulk material, the charge on the outer surface must be **$q_c + q$**. (If the conductor was initially neutral, $q_c = 0$, the outer surface carries $+q$.)

Furthermore, the electric fields split cleanly into two independent systems:
- **Outside $S_1$ (in the bulk and outside the conductor):** The resultant field due to the cavity charge $q$ and the induced charge $-q$ on $S_1$ is **zero** at every point outside $S_1$.
- **Inside $S_2$ (in the bulk and inside the cavity):** The resultant field due to the outer surface charge $q_c + q$ on $S_2$ and any external charges outside $S_2$ is **zero** at every point inside $S_2$.

| Configuration | Inner Wall ($S_1$) Distribution | Outer Surface ($S_2$) Distribution |
| :--- | :--- | :--- |
| Spherical $S_1, S_2$; $q$ at common centre | Uniform | Uniform |
| Spherical $S_1, S_2$; $q$ off-centre | Non-uniform | Uniform |
| Spherical $S_2$; irregular $S_1$ | Non-uniform | Uniform |
| Irregular $S_2$ | Depends on $S_1$ geometry | Non-uniform |

Notice that in **all** cases, the *total* charge on $S_1$ is $-q$ and the *total* charge on $S_2$ is $q_c + q$. External charges outside $S_2$ can distort the distribution on $S_2$, but they never affect the distribution on $S_1$.

---

## Electrostatic Pressure at a Conductor Surface

Because like charges on the outer surface of a conductor repel each other, every tiny patch of surface charge experiences an outward electrostatic force from all the *other* charges on the conductor. This outward force per unit area is called **electrostatic pressure** ($P$).

Consider a small surface element of area $ds$ carrying charge $dq = \sigma\,ds$. Let:
- $E_s$ be the magnitude of the electric field just near the patch due to the small element $ds$ itself.
- $E_r$ be the magnitude of the electric field at that location due to all the **remaining** charges on the conductor.

The outward force on the small element is caused only by $E_r$ (a charge cannot exert a net force on itself):

$$
dF = E_r\,dq = E_r(\sigma\,ds) \implies P = \frac{dF}{ds} = \sigma E_r
$$

To find $E_r$, look at the net field just outside and just inside the surface:
1. **Just outside the surface:** Both $E_s$ and $E_r$ point normally outward, and their sum must equal the total surface field $\frac{\sigma}{\varepsilon_0}$:

$$
E_s + E_r = \frac{\sigma}{\varepsilon_0}
$$

2. **Just inside the surface:** $E_r$ still points normally outward, while $E_s$ reverses direction and points normally inward. Since the net field inside a conductor is zero:

$$
E_r - E_s = 0 \implies E_r = E_s
$$

Adding the two equations gives $2E_r = \frac{\sigma}{\varepsilon_0}$, so $E_r = E_s = \frac{\sigma}{2\varepsilon_0}$. Substituting this into the pressure expression yields:

$$
P = \sigma \left(\frac{\sigma}{2\varepsilon_0}\right) = \frac{\sigma^2}{2\varepsilon_0}
$$

This outward pressure is always positive (outward) regardless of whether $\sigma$ is positive or negative, because it is proportional to $\sigma^2$.

---

## Charge Distribution on Conducting Sheets and Parallel Plates

When large, flat conducting plates are placed parallel to each other, we can find the exact charge on every face using one golden rule: **the net electric field at any point $P$ inside the metal of each plate must be zero**.

Recall that a single infinite sheet of charge $q$ and area $A$ produces a uniform electric field of magnitude $\frac{q}{2A\varepsilon_0}$ on each side (pointing away from positive charge, toward negative charge). If a conducting plate has charge $Q_1$ on its left face and $Q_2$ on its right face, the field outside in front of the plate is the sum of the two:

$$
\vec{E} = \frac{Q_1 + Q_2}{2A\varepsilon_0}\hat{n} = \frac{Q}{2A\varepsilon_0}\hat{n}
$$

where $Q = Q_1 + Q_2$ is the total charge on the plate.

For multiple parallel conducting plates, setting $E_P = 0$ inside each plate always produces two key patterns:
- **Facing surfaces** of adjacent parallel plates always carry **equal and opposite charges** ($+q$ and $-q$).
- **Outermost surfaces** of the entire system carry **equal charges**, each equal to half of the total charge of the system ($\frac{Q_{\text{total}}}{2}$).

---

## Concentric Shells, Grounding, and Heat Loss on Charge Sharing

### Sharing Charge Between Two Distant Conducting Spheres

Suppose two conducting spherical shells of radii $R_1$ and $R_2$, carrying initial charges $Q_1$ and $Q_2$ and separated by a large distance, are connected by a conducting wire. Charge flows until both spheres reach the **same electric potential**:

$$
\frac{Kq_1}{R_1} = \frac{Kq_2}{R_2} \implies \frac{q_1}{q_2} = \frac{R_1}{R_2}
$$

By conservation of charge, $q_1 + q_2 = Q_1 + Q_2$, which gives the final charges:

$$
q_1 = \frac{(Q_1 + Q_2)R_1}{R_1 + R_2}, \qquad q_2 = \frac{(Q_1 + Q_2)R_2}{R_1 + R_2}
$$

Comparing their surface charge densities $\sigma = \frac{q}{4\pi R^2}$:

$$
\frac{\sigma_1}{\sigma_2} = \frac{q_1 / R_1^2}{q_2 / R_2^2} = \left(\frac{R_1}{R_2}\right)\left(\frac{R_2^2}{R_1^2}\right) = \frac{R_2}{R_1}
$$

Thus, the larger sphere holds more total charge, while the smaller sphere has a higher surface charge density.

### Grounding (Earthing)

**Grounding** (or **earthing**) means connecting a conductor to the Earth with a conducting wire. Because the Earth is an enormous reservoir of charge, its electric potential is taken to be zero:

$$
V_{\text{grounded conductor}} = 0
$$

When a conductor is grounded, free electrons flow between the Earth and the conductor until the conductor's net potential (including contributions from all nearby charges) becomes zero.

### Heat Loss During Charge Sharing

When two conductors at different potentials are connected by a wire, charge flows until equilibrium is reached. Because the total electrostatic potential energy of the final state ($U_f$) is less than that of the initial state ($U_i$), the lost energy is dissipated as heat in the connecting wire:

$$
\Delta H = U_i - U_f
$$

---

## Progressive Worked Examples

### Example 1: Charge Distribution on an Isolated Conducting Sheet

**Idea / Strategy:** Place a point $P$ inside the conducting sheet and set the net electric field at $P$ equal to zero. Conservation of charge relates the two surface charges.

Let a large isolated conducting sheet of area $A$ be given a total charge $Q$. Let the charge on the left surface be $x$, so the charge on the right surface is $Q - x$.

At a point $P$ inside the conductor:
- The left surface produces a field $\frac{x}{2A\varepsilon_0}$ pointing right.
- The right surface produces a field $\frac{Q - x}{2A\varepsilon_0}$ pointing left.

Setting the net field at $P$ to zero:

$$
\frac{x}{2A\varepsilon_0} - \frac{Q - x}{2A\varepsilon_0} = 0
$$

$$
\frac{2x}{2A\varepsilon_0} = \frac{Q}{2A\varepsilon_0} \implies x = \frac{Q}{2}
$$

Therefore, $Q - x = \frac{Q}{2}$. The charge distributes **equally** on the two surfaces of an isolated conducting sheet.

---

### Example 2: Conducting Sheet in a Perpendicular Uniform Electric Field

**Idea / Strategy:** Include the external uniform field $\vec{E}$ alongside the fields from the two faces of the sheet when applying $E_P = 0$ inside the conductor.

An isolated conducting sheet of area $A$ carrying charge $Q$ is placed in a uniform electric field $E$ directed perpendicularly to the sheet (pointing to the right). Let $x$ be the charge on the left face and $Q - x$ be the charge on the right face.

At a point $P$ inside the sheet, the fields pointing right are the external field $E$ and the field from the left face $\frac{x}{2A\varepsilon_0}$; the field pointing left is from the right face $\frac{Q - x}{2A\varepsilon_0}$. Since $E_P = 0$:

$$
\frac{x}{2A\varepsilon_0} + E = \frac{Q - x}{2A\varepsilon_0}
$$

Rearranging for $x$:

$$
\frac{x}{A\varepsilon_0} = \frac{Q}{2A\varepsilon_0} - E \implies x = \frac{Q}{2} - E A \varepsilon_0
$$

The charge on the right face is:

$$
Q - x = \frac{Q}{2} + E A \varepsilon_0
$$

---

### Example 3: Two Parallel Conducting Plates Carrying $Q$ and $2Q$

**Idea / Strategy:** Label the four surfaces from left to right using charge conservation on each plate, then enforce $E = 0$ inside each plate.

Two large parallel conducting plates of area $A$ carry total charges $Q$ (left plate) and $2Q$ (right plate). Let:
- Left plate: left face $= x$, right face $= Q - x$.
- Right plate: left face $= y$, right face $= 2Q - y$.

At a point $P$ inside the first plate, $E_P = 0$, which means the total charge to the left of $P$ equals the total charge to the right of $P$:

$$
x = (Q - x) + y + (2Q - y) \implies 2x = 3Q \implies x = \frac{3Q}{2}
$$

Thus, the right face of the first plate carries $Q - x = -\frac{Q}{2}$.

At a point $Q_{\text{pt}}$ inside the second plate, $E = 0$, so the total charge to its left equals the total charge to its right:

$$
x + (Q - x) + y = 2Q - y \implies Q + 2y = 2Q \implies y = \frac{Q}{2}
$$

Thus, the right face of the second plate carries $2Q - y = \frac{3Q}{2}$.

The final charge distribution across the four surfaces from left to right is:

$$
+\frac{3Q}{2}, \quad -\frac{Q}{2}, \quad +\frac{Q}{2}, \quad +\frac{3Q}{2}
$$

Notice that the facing surfaces carry equal and opposite charges ($-\frac{Q}{2}$ and $+\frac{Q}{2}$).

---

### Example 4: Point Charge Inside a Spherical Conducting Shell Cavity

**Idea / Strategy:** Use Gauss's law to find induced charges on $S_1$ and $S_2$, then use electrostatic isolation to evaluate $E$, $V$, and forces at each region.

An uncharged spherical conductor of inner radius $R_1$ and outer radius $R_2$ contains a point charge $q$ at its centre $O$. Let $A$ be a point inside the cavity, $B$ be a point inside the conducting material ($R_1 < OB < R_2$), and $C$ be a point outside the shell ($OC > R_2$).

Because $q$ is at the centre, $-q$ is induced uniformly on the inner surface $S_1$ and $+q$ is distributed uniformly on the outer surface $S_2$.

**Part 1: Electric field and potential at $A$, $B$, and $C$**
- **At point $A$ (inside cavity):** The uniformly distributed $-q$ on $S_1$ and $+q$ on $S_2$ each produce zero electric field at $A$, so only $q$ contributes to $\vec{E}_A$:

$$
\vec{E}_A = \frac{Kq}{OA^3}\overrightarrow{OA}, \qquad V_A = \frac{Kq}{OA} - \frac{Kq}{R_1} + \frac{Kq}{R_2}
$$

- **At point $B$ (inside conductor):** $B$ lies inside the conducting material, so:

$$
E_B = 0, \qquad V_B = \frac{Kq}{OB} + \frac{K(-q)}{OB} + \frac{Kq}{R_2} = \frac{Kq}{R_2}
$$

- **At point $C$ (outside shell):** The charges $q$ and $-q$ produce zero net field outside $S_1$, so the field and potential at $C$ are due solely to $+q$ on $S_2$:

$$
\vec{E}_C = \frac{Kq}{OC^3}\overrightarrow{OC}, \qquad V_C = \frac{Kq}{OC}
$$

**Part 2: Force on an external charge $Q$ at distance $r \gg R_2$ and on $q$**
- **Force on $Q$:** Because $q$ and $-q$ on $S_1$ produce zero net field outside $S_1$, the force on $Q$ is due only to $+q$ on $S_2$:

$$
\vec{F}_Q = \frac{KqQ}{r^2}\hat{r}
$$

- **Force on $q$:** Because $+q$ on $S_2$ and the external charge $Q$ together produce zero net field inside $S_2$, and $-q$ on $S_1$ is uniformly distributed, the net force on $q$ is:

$$
F_q = 0
$$

---

### Example 5: Grounding the Inner of Two Concentric Shells

**Idea / Strategy:** Grounding sets the potential of the inner shell to zero ($V_{\text{inner}} = 0$). Write the potential of the inner shell in terms of its unknown final charge $x$ and solve.

Two concentric conducting hollow spherical shells of radii $R$ and $2R$ carry initial charges $-Q$ and $3Q$, respectively. The inner shell is grounded.

Let the final charge on the inner shell after grounding be $x$. The outer shell is insulated, so its charge remains $3Q$. Since the inner shell is grounded, its potential becomes zero:

$$
V_{\text{inner}} = \frac{Kx}{R} + \frac{K(3Q)}{2R} = 0
$$

Solving for $x$:

$$
\frac{x}{R} = -\frac{3Q}{2R} \implies x = -\frac{3Q}{2}
$$

The change in charge on the inner shell is:

$$
\Delta q = x - (-Q) = -\frac{3Q}{2} + Q = -\frac{Q}{2}
$$

Hence, a charge of **$\frac{Q}{2}$** flows from the inner shell into the Earth.

---

### Example 6: Connecting the Innermost and Outermost of Three Concentric Shells

**Idea / Strategy:** Charge is conserved on the connected pair (shells 1 and 3) and stays fixed on the isolated middle shell (shell 2). Equate the potentials of shells 1 and 3.

Three concentric conducting shells of radii $R$, $2R$, and $3R$ initially carry charges $Q$, $-2Q$, and $5Q$, respectively. Shells 1 (radius $R$) and 3 (radius $3R$) are joined by a conducting wire.

Total charge on shells 1 and 3 is $Q + 5Q = 6Q$. Let the final charge on shell 1 be $x$, so the final charge on shell 3 is $6Q - x$. Shell 2 remains isolated with charge $-2Q$.

At equilibrium, $V_1 = V_3$:

$$
\frac{Kx}{R} + \frac{K(-2Q)}{2R} + \frac{K(6Q - x)}{3R} = \frac{Kx}{3R} + \frac{K(-2Q)}{3R} + \frac{K(6Q - x)}{3R}
$$

Multiply every term by $\frac{3R}{K}$:

$$
3x - 3Q + 6Q - x = x - 2Q + 6Q - x
$$

$$
2x + 3Q = 4Q \implies 2x = Q \implies x = \frac{Q}{2}
$$

Therefore, the final charges on the three shells are:
- **Innermost shell (radius $R$):** $\frac{Q}{2}$
- **Middle shell (radius $2R$):** $-2Q$
- **Outermost shell (radius $3R$):** $6Q - \frac{Q}{2} = \frac{11Q}{2}$

Using Gauss's law across each shell wall, the charges on the individual surfaces (from innermost to outermost) are:
- **Shell 1:** $0$ (inner), $+\frac{Q}{2}$ (outer)
- **Shell 2:** $-\frac{Q}{2}$ (inner), $-\frac{3Q}{2}$ (outer)
- **Shell 3:** $+\frac{3Q}{2}$ (inner), $+4Q$ (outer)

---

### Example 7: Heat Loss When Connecting Two Identical Conducting Spheres

**Idea / Strategy:** Find the initial and final electrostatic self-energies of the two spheres, then compute $\Delta H = U_i - U_f$.

An isolated conducting sphere of radius $R$ carrying charge $Q$ is connected to an identical uncharged conducting sphere (kept at a large distance) using a high-resistance wire.

Because both spheres have equal radii $R$ and are far apart, at equilibrium the total charge $Q$ divides equally between them, leaving $\frac{Q}{2}$ on each sphere.

- **Initial electrostatic energy:**

$$
U_i = \frac{Q^2}{8\pi\varepsilon_0 R} + 0 = \frac{Q^2}{8\pi\varepsilon_0 R}
$$

- **Final electrostatic energy:**

$$
U_f = \frac{(Q/2)^2}{8\pi\varepsilon_0 R} + \frac{(Q/2)^2}{8\pi\varepsilon_0 R} = 2\left(\frac{Q^2}{32\pi\varepsilon_0 R}\right) = \frac{Q^2}{16\pi\varepsilon_0 R}
$$

- **Heat loss in the wire:**

$$
\Delta H = U_i - U_f = \frac{Q^2}{8\pi\varepsilon_0 R} - \frac{Q^2}{16\pi\varepsilon_0 R} = \frac{Q^2}{16\pi\varepsilon_0 R}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Field just outside conductor | $\vec{E} = \frac{\sigma}{\varepsilon_0}\hat{n}$ | $\sigma$ = local surface charge density ($\text{C/m}^2$); $\hat{n}$ = outward normal; $\text{N/C}$ |
| Electrostatic pressure | $P = \frac{\sigma^2}{2\varepsilon_0}$ | Outward force per unit area on conductor surface; $\text{N/m}^2$ ($\text{Pa}$) |
| Field in front of charged conducting plate | $\vec{E} = \frac{Q_1 + Q_2}{2A\varepsilon_0}\hat{n}$ | $Q_1, Q_2$ = charges on the two faces of area $A$; $\text{N/C}$ |
| Charge sharing (two distant spheres) | $\frac{q_1}{q_2} = \frac{R_1}{R_2}, \quad \frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1}$ | Final charges and surface charge densities after connecting with a wire |
| Grounded conductor condition | $V = 0$ | Net potential on the grounded conductor due to all charges is zero ($\text{V}$) |
| Heat loss on charge sharing | $\Delta H = U_i - U_f$ | Energy dissipated in the connecting wire ($\text{J}$); equals $\frac{Q^2}{16\pi\varepsilon_0 R}$ for two identical spheres |

---

## Common Mistakes and JEE Traps

1. **Assuming a grounded conductor always has zero charge:**
   - **Wrong:** "If a shell is grounded, its charge immediately becomes $q = 0$."
   - **Right:** Grounding sets the **potential** $V = 0$, not the charge $q = 0$. If other charged shells or external charges are present, the grounded conductor will hold whatever induced charge is needed to make its total potential zero (as in Example 5, where the grounded inner shell held $-\frac{3Q}{2}$).

2. **Confusing $E = \frac{\sigma}{\varepsilon_0}$ with $E = \frac{\sigma}{2\varepsilon_0}$ in electrostatic pressure:**
   - **Wrong:** Calculating the outward force on a patch $ds$ as $dF = \left(\frac{\sigma}{\varepsilon_0}\right)(\sigma\,ds)$, which gives $P = \frac{\sigma^2}{\varepsilon_0}$.
   - **Right:** The total field just outside is $\frac{\sigma}{\varepsilon_0}$, which is the sum of the patch's own field $E_s = \frac{\sigma}{2\varepsilon_0}$ and the remaining charges' field $E_r = \frac{\sigma}{2\varepsilon_0}$. Only $E_r$ pushes on the patch, giving $P = \frac{\sigma^2}{2\varepsilon_0}$.

3. **Thinking an off-centre charge inside a cavity makes the outer surface charge non-uniform:**
   - **Wrong:** "If a charge $q$ is placed off-centre inside a spherical shell, the outer surface charge $+q$ will also be non-uniform."
   - **Right:** For a spherical outer surface $S_2$ with no external charges outside it, the outer surface charge $+q$ is **always uniform**; only the inner cavity wall $S_1$ has a non-uniform $-q$ distribution.

4. **Using potential difference instead of charge conservation when connecting shells:**
   - **Wrong:** Assuming charges equalize ($q_1 = q_2$) when two different-sized spheres are connected.
   - **Right:** Potentials equalize ($V_1 = V_2$), so charges divide in the ratio of their radii ($q_1/q_2 = R_1/R_2$).

---

## Quick Check (Try It Yourself)

1. A neutral conducting spherical shell has inner radius $R_1$ and outer radius $R_2$. A point charge $+q$ is placed inside the cavity, off-centre. What is the total charge on the inner surface and on the outer surface, and which surface has a uniform charge distribution?

<details>
<summary>Show Answer & Explanation</summary>

The inner surface carries a total induced charge of $-q$ (distributed **non-uniformly** because $q$ is off-centre), and the outer surface carries $+q$ (distributed **uniformly** because the outer surface is spherical and shielded from the interior asymmetry).

</details>

2. Two large parallel conducting plates carry total charges $+4Q$ and $-2Q$. Find the charges appearing on all four surfaces from left to right.

<details>
<summary>Show Answer & Explanation</summary>

The outermost surfaces each carry half of the total system charge:

$$
Q_{\text{outer}} = \frac{4Q + (-2Q)}{2} = +Q
$$

By charge conservation on the left plate, its inner (right) face carries $4Q - Q = +3Q$. By equal and opposite charges on facing surfaces, the left face of the right plate carries $-3Q$ (and its right face carries $-2Q - (-3Q) = +Q$). Thus, the four surfaces from left to right carry $+Q, +3Q, -3Q, +Q$.

</details>

3. A conducting sphere of radius $R$ has a uniform surface charge density $\sigma$. What is the outward electrostatic pressure on its surface, and how does the pressure change if the charge on the sphere is doubled?

<details>
<summary>Show Answer & Explanation</summary>

The electrostatic pressure is:

$$
P = \frac{\sigma^2}{2\varepsilon_0}
$$

If the charge on the sphere is doubled, $\sigma$ doubles, so $P \propto \sigma^2$ increases by a factor of $4$.

</details>

