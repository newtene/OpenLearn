## Introduction

When you place a smartphone on a wireless charging pad, electrical energy flows from the charger into your phone's battery without a single wire connecting them. The same invisible bridge powers electrical transformers in neighborhood substations and induction cooktops in kitchens. That bridge is **mutual inductance** the phenomenon where a changing current in one circuit induces an electromotive force (EMF) in a nearby, physically disconnected circuit through a shared magnetic field.

Think of two tuning forks placed side by side on a table. When you strike the first fork, its vibrations travel through the air and set the second fork humming, even though they never touch. In electromagnetism, the changing current in the first coil plays the role of the vibrating fork, the magnetic field acts as the air carrying the disturbance, and the induced EMF in the second coil is the sympathetic hum.

Before diving into this lesson, you should be comfortable with:
- **Magnetic flux**: $\phi = \int \vec{B} \cdot d\vec{A}$
- **Faraday's law and Lenz's law**: $\varepsilon = -\frac{d\phi}{dt}$
- **Self-inductance ($L$)**: $\phi = LI$ and magnetic energy stored in a single inductor $U = \frac{1}{2}LI^2$

---

## What Is Mutual Inductance?

Imagine two arbitrary conducting loops, labeled $1$ and $2$, placed near each other with no wires connecting them. Suppose an instantaneous current $I_1$ flows around loop $1$. This current generates a magnetic field $\vec{B}_1$ in the surrounding space, and some of those magnetic field lines pass through loop $2$, creating a magnetic flux $\phi_2$ through loop $2$.

![Diagram of two nearby coils linked by shared magnetic field lines](assets/mutual-inductance-coils.webp)
*Figure: Two nearby coils coupled by magnetic field lines, illustrating how current in one coil produces magnetic flux through the other.*

If you double the current $I_1$, the magnetic field $\vec{B}_1$ doubles at every point in space, so the magnetic flux $\phi_2$ through loop $2$ also doubles. When $I_1 = 0$, the flux $\phi_2$ is zero. Therefore, the magnetic flux $\phi_2$ linking circuit $2$ is directly proportional to the current $I_1$ in circuit $1$.

### Defining $M_{21}$ and $M_{12}$

We express this proportionality using a constant $M_{21}$, called the **mutual inductance of circuit $2$ with respect to circuit $1$**:

$$
\phi_2 = M_{21} I_1
$$

Similarly, if an instantaneous current $I_2$ flows around circuit $2$, it creates a magnetic flux $\phi_1$ through circuit $1$ that is directly proportional to $I_2$:

$$
\phi_1 = M_{12} I_2
$$

Here, $M_{12}$ is the **mutual inductance of circuit $1$ with respect to circuit $2$**.

### Reciprocity Theorem and SI Unit

A remarkable symmetry holds for any pair of circuits:

$$
M_{21} = M_{12} = M
$$

This result is known as the **Reciprocity Theorem** (we will prove it rigorously later using magnetic energy). Because $M_{21} = M_{12}$, we simply refer to $M$ as *the* mutual inductance between the two circuits. Notice that $M$ is a purely geometric quantity: it depends only on the size, number of turns, relative position, and relative orientation of the two circuits, and not on the currents flowing through them.

From $\phi = MI$, the SI unit of mutual inductance is the **henry** ($\text{H}$), the same unit used for self-inductance. One henry is equivalent to one volt-second per ampere ($\text{V s A}^{-1}$, or $\text{Wb A}^{-1}$).

---

## Induced EMF from Changing Current

What happens when the current in one of the loops changes with time? Suppose the current in circuit $1$ changes by $\Delta I_1$ in a small time interval $\Delta t$. The magnetic flux linking circuit $2$ changes by $\Delta \phi_2 = M \Delta I_1$ during that same interval.

By Faraday's law of electromagnetic induction, an EMF $\varepsilon_2 = -\frac{\Delta \phi_2}{\Delta t}$ is induced around circuit $2$. Substituting $\Delta \phi_2 = M \Delta I_1$ and taking the instantaneous rate of change gives:

$$
\varepsilon_2 = -M \frac{dI_1}{dt}
$$

By the same reasoning, if the current $I_2$ in circuit $2$ changes with time, the EMF induced in circuit $1$ is:

$$
\varepsilon_1 = -M \frac{dI_2}{dt}
$$

The negative sign reflects Lenz's law: the induced EMF opposes the change in magnetic flux that produces it. Even though there is no physical electrical connection between the two circuits, the magnetic field couples them together.

---

## Upper Bound on Mutual Inductance

Can the mutual inductance $M$ between two coils with self-inductances $L_1$ and $L_2$ be arbitrarily large? Intuition says no: at best, *all* the magnetic flux produced by coil $1$ passes through coil $2$, and *all* the flux produced by coil $2$ passes through coil $1$. You cannot link more flux than a coil actually produces.

This physical limit translates into a strict mathematical upper bound:

$$
M \le \sqrt{L_1 L_2}
$$

Equality ($M = \sqrt{L_1 L_2}$) is only approached in ideal cases such as two tightly wound coils sharing a common core with zero flux leakage. Whenever some field lines from one coil miss the other coil, $M$ is strictly less than $\sqrt{L_1 L_2}$.

---

## Series Combination and Coupled Coils

When two inductors of self-inductances $L_1$ and $L_2$ are connected in series, you might expect their equivalent inductance to simply be $L_1 + L_2$. However, if they are close enough for their magnetic fields to overlap (mutual inductance $M$), the total flux linkage changes depending on whether their magnetic fields **aid** or **oppose** each other.

In general, for two coils in series when mutual inductance is considered, the equivalent inductance is:

$$
L_{\text{eq}} = L_1 + L_2 \pm 2M
$$

Let us see how this works for two coupled coils $A$ and $B$ with self-inductances $L_A$ and $L_B$ and mutual inductance $M$, having terminals $P, Q$ (for coil $A$) and $R, S$ (for coil $B$).

### Series Aiding Connection

Suppose terminals $Q$ and $R$ are connected, and a current $I$ enters at $P$ and leaves at $S$. Both coils carry the current in the same winding sense, so the magnetic flux from coil $A$ and the magnetic flux from coil $B$ point in the same direction.

![Circuit diagram of two coupled inductors connected in series aiding](assets/series-aiding-inductors.webp)
*Figure: Two coupled inductors wired in series aiding so that their magnetic fluxes point in the same direction and add constructively.*

Considered as a single circuit, the total flux linkage is:
- Self-flux of coil $A$: $L_A I$
- Mutual flux in coil $A$ due to $B$: $+M I$
- Self-flux of coil $B$: $L_B I$
- Mutual flux in coil $B$ due to $A$: $+M I$

Adding these up gives a total flux linkage of $(L_A + L_B + 2M)I$, so the equivalent inductance in the **aiding** configuration is:

$$
L_1 = L_A + L_B + 2M
$$

### Series Opposing Connection

Now suppose $Q$ is connected to $S$ instead, and the current passes from $P$ to $R$. The current now flows in opposite senses through the two coils. While each coil's self-flux remains positive, the mutual fluxes oppose the self-fluxes.

![Circuit diagram of two coupled inductors connected in series opposing](assets/series-opposing-inductors.webp)
*Figure: Two coupled inductors wired in series opposing so that their magnetic fluxes point in opposite directions and partially cancel.*

The total flux linkage becomes $(L_A + L_B - 2M)I$, so the equivalent inductance in the **opposing** configuration is:

$$
L_2 = L_A + L_B - 2M
$$

You can achieve the exact same switch from $L_1$ to $L_2$ without rewiring by keeping the connections fixed and rotating one coil through $180^\circ$.

### Measuring $M$ from Self-Inductances

Notice what happens if you subtract $L_2$ from $L_1$:

$$
L_1 - L_2 = (L_A + L_B + 2M) - (L_A + L_B - 2M) = 4M
$$

Solving for $M$ gives a practical laboratory formula:

$$
M = \frac{L_1 - L_2}{4}
$$

This lets you determine the mutual inductance $M$ using only measurements of total self-inductance, which are often much simpler to perform directly.

---

## Magnetic Energy of Coupled Circuits and Proof of $M_{12} = M_{21}$

How much magnetic energy is stored in two coupled circuits carrying steady currents $I_1$ and $I_2$, and why must $M_{12}$ equal $M_{21}$? We can answer both questions at once by carefully building up the currents from zero and tracking the work done.

Assume initially that we do **not** know whether $M_{21} = M_{12}$.

### Step 1: Ramp Up $I_1$ While Holding $I_2 = 0$

First, insert a source of EMF (such as a cell) in circuit $1$ so the current grows from $0$ to its final value $I_1$. Simultaneously, use an extra adjustable EMF in circuit $2$ to keep any induced current in circuit $2$ equal to zero ($i_2 = 0$). Because $i_2 = 0$, the extra EMF in circuit $2$ does no work. The magnetic energy stored in the system after this step is simply the self-inductance energy of circuit $1$:

$$
U_1 = \frac{1}{2} L_1 I_1^2
$$

### Step 2: Ramp Up $I_2$ While Holding $I_1$ Constant

Next, drive the current in circuit $2$ from $0$ to its final value $I_2$. By itself, this stores an energy $\frac{1}{2} L_2 I_2^2$ in circuit $2$.

However, while the instantaneous current $i_2$ in circuit $2$ is changing, it induces a back-EMF of $-M_{21}\frac{di_2}{dt}$ in circuit $1$.Wait which subscript goes here? The flux in circuit $1$ due to $i_2$ is $\phi_1 = M_{12} i_2$, so the induced EMF in circuit $1$ is $-M_{12}\frac{di_2}{dt}$ (or, following the convention where the coupling coefficient from $2$ to $1$ is written $M_{21}$ in the reverse-order derivation, let us track the energy input directly). To keep $I_1$ constant without disturbing the $\frac{1}{2}L_1 I_1^2$ already stored, the external source in circuit $1$ must supply an opposing EMF of $+M_{12}\frac{di_2}{dt}$ while pushing the steady current $I_1$.

The rate at which this source puts energy into the system is $I_1 M_{12} \frac{di_2}{dt}$. Integrating from $i_2 = 0$ to $i_2 = I_2$ gives the interaction energy:

$$
\int_0^{I_2} I_1 M_{12} \, di_2 = M_{12} I_1 I_2
$$

Adding all contributions, the total magnetic energy stored in the pair of circuits is:

$$
U_M = \frac{1}{2} L_1 I_1^2 + M_{12} I_1 I_2 + \frac{1}{2} L_2 I_2^2
$$

### Step 3: Reverse the Order to Prove Reciprocity

Because magnetic energy depends only on the final state (the currents $I_1$ and $I_2$) and not on the path taken to reach it, we could reach the exact same state by ramping up $I_2$ first (while holding $I_1 = 0$) and then ramping up $I_1$ (while holding $I_2$ constant). That order yields:

$$
U_M = \frac{1}{2} L_1 I_1^2 + M_{21} I_1 I_2 + \frac{1}{2} L_2 I_2^2
$$

Comparing the two expressions for $U_M$ immediately proves the **Reciprocity Theorem**:

$$
M_{12} = M_{21} = M
$$

There is only a single mutual inductance $M$ between any two circuits, and the total magnetic energy is:

$$
U_M = \frac{1}{2} L_1 I_1^2 + M I_1 I_2 + \frac{1}{2} L_2 I_2^2
$$

### Expressing $U_M$ in Terms of Total Fluxes

We can factor this energy expression neatly:

$$
U_M = \frac{1}{2} I_1 (L_1 I_1 + M I_2) + \frac{1}{2} I_2 (L_2 I_2 + M I_1)
$$

Notice that $L_1 I_1 + M I_2 = \phi_1$ is the total magnetic flux linking circuit $1$ (self-flux plus mutual flux), and $L_2 I_2 + M I_1 = \phi_2$ is the total magnetic flux linking circuit $2$. Thus, the coupled magnetic energy takes the symmetric form:

$$
U_M = \frac{1}{2} I_1 \phi_1 + \frac{1}{2} I_2 \phi_2
$$

---

## Worked Examples

### Example 1: Two Coaxial Solenoids Sharing a Common Core

Two insulated wires are wound on the same hollow cylinder of length $\ell$ and cross-sectional area $A$, forming two solenoids sharing a common air-filled core. The first wire has $N_1$ turns and the second wire has $N_2$ turns. Find the mutual inductance of the two solenoids, neglecting end effects.

![3D diagram of two coils wound on a shared magnetic core with flux lines](assets/coupled-coils-shared-core.webp)
*Figure: Two coils sharing a common magnetic core, showing magnetic flux generated by the primary winding linking every turn of the secondary winding.*

**Idea / Strategy:** Pass a current $I_1$ through the first solenoid, find the uniform axial magnetic field $B_1$ inside the core, compute the total flux $\phi_2$ through all $N_2$ turns of the second solenoid, and extract $M = \phi_2 / I_1$.

1. **Magnetic field inside the first solenoid:** When current $I_1$ flows in the first wire ($N_1$ turns over length $\ell$, so $n_1 = N_1 / \ell$ turns per unit length), it produces a uniform axial magnetic field inside the core:

$$
B_1 = \frac{\mu_0 N_1 I_1}{\ell}
$$

The magnetic field outside the core is negligible.

2. **Flux through one turn of the second solenoid:** Since both solenoids share the core of area $A$, the flux linking a single turn of the second wire is $B_1 A$.

3. **Total flux linkage in the second solenoid:** Multiplying by all $N_2$ turns of the second wire gives:

$$
\phi_2 = N_2 B_1 A = \frac{\mu_0 N_1 N_2 A}{\ell} I_1
$$

4. **Mutual inductance:** Comparing with $\phi_2 = M I_1$, we obtain:

$$
M = \frac{\mu_0 N_1 N_2 A}{\ell}
$$

As expected, $M$ depends strictly on the geometry and winding numbers, not on the current.

---

### Example 2: Two Concentric Coplanar Coils ($a_1 \ll a_2$)

Find the mutual inductance of two concentric circular coils of radii $a_1$ and $a_2$ ($a_1 \ll a_2$) lying in the same plane.

**Idea / Strategy:** Because $a_1 \ll a_2$, the magnetic field produced by the *larger* coil is nearly uniform across the tiny area of the *smaller* coil. By the Reciprocity Theorem, it is much easier to pass a current $i$ through the larger coil and calculate the flux through the smaller coil.

1. **Pass current $i$ in the larger coil (radius $a_2$):** The magnetic field at the center of a circular loop of radius $a_2$ is:

$$
B = \frac{\mu_0 i}{2 a_2}
$$

2. **Assume $B$ is uniform over the smaller coil:** Since $a_1 \ll a_2$, the field over the entire area $\pi a_1^2$ of the inner coil is approximately $\frac{\mu_0 i}{2 a_2}$ and perpendicular to the plane of the coils.

3. **Calculate the flux linkage:**

$$
\phi_1 = B \cdot (\pi a_1^2) = \left(\frac{\mu_0 i}{2 a_2}\right) \pi a_1^2
$$

4. **Extract $M$:** Setting $\phi_1 = M i$ gives:

$$
M = \frac{\mu_0 \pi a_1^2}{2 a_2}
$$

---

### Example 3: Concentric Coils at an Angle (Perpendicular and General $\theta$)

Consider the same two concentric coils of radii $a_1$ and $a_2$ ($a_1 \ll a_2$). Find their mutual inductance when:
(a) their planes are perpendicular to each other, and
(b) their planes make an angle $\theta$ with each other.

![Magnetic flux tilted loop](assets/magnetic-flux-tilted-loop.webp)
*Figure: Magnetic flux tilted loop*

**Idea / Strategy:** Again pass current $i$ through the larger coil so the field at the center is uniform and perpendicular to the larger coil's plane. Use the dot product $\phi = \vec{B} \cdot \vec{A} = B A_1 \cos\theta$ to account for the tilt of the smaller coil's area vector.

**(a) Planes are perpendicular ($\theta = 90^\circ$):**

1. When current $i$ flows in the larger coil, the magnetic field at the center is perpendicular to the plane of the larger coil which means it is **parallel** to the plane of the smaller coil.
2. Because no magnetic field lines pierce the surface of the smaller coil ($\cos 90^\circ = 0$), the magnetic flux through it is zero.
3. Therefore:

$$
M = 0
$$

**(b) Planes make an angle $\theta$:**

1. With current $i$ in the larger coil, $B = \frac{\mu_0 i}{2 a_2}$ at the center, directed along the normal to the larger coil.
2. The area vector of the smaller coil (perpendicular to its plane) makes an angle $\theta$ with $\vec{B}$.
3. The magnetic flux through the smaller coil is:

$$
\phi = \vec{B} \cdot \vec{A}_1 = \left(\frac{\mu_0 i}{2 a_2}\right) (\pi a_1^2) \cos\theta
$$

4. Comparing with $\phi = M i$ gives:

$$
M = \frac{\mu_0 \pi a_1^2 \cos\theta}{2 a_2}
$$

Notice that setting $\theta = 0^\circ$ recovers Example 2, and setting $\theta = 90^\circ$ gives $M = 0$.

---

### Example 4: Two Coplanar Rectangular Loops

Find the mutual inductance between two coplanar rectangular loops: the first loop has infinitely long parallel vertical sides separated by distance $a$, and the second is a square loop of side $b$ placed with its nearest vertical side at a distance $c$ from the closer wire of the first loop.

**Idea / Strategy:** Pass a current $i$ through the loop with infinitely long sides. Because the magnetic field varies with distance $x$ from the wires, divide the square loop into thin vertical strips of width $dx$ and height $b$, find the net field from both long wires at distance $x$, and integrate from $x = c$ to $x = c + b$.

1. **Net magnetic field at distance $x$:** Let current $i$ flow in the first loop. A point at distance $x$ from the nearer long wire is at distance $x + a$ from the farther long wire. Since the currents in the two vertical sides flow in opposite directions, their magnetic fields in the region of the square loop oppose each other:

$$
B(x) = \frac{\mu_0 i}{2\pi x} - \frac{\mu_0 i}{2\pi (x + a)}
$$

2. **Flux through an elemental strip:** Consider a vertical strip of width $dx$ and length $b$ at distance $x$ from the nearer wire. Its area is $dA = b \, dx$, so the flux through it is:

$$
d\phi = \left[\frac{\mu_0 i}{2\pi x} - \frac{\mu_0 i}{2\pi (x + a)}\right] b \, dx
$$

3. **Integrate across the square loop ($x = c$ to $x = c + b$):**

$$
\phi = \int_{c}^{c+b} \frac{\mu_0 i b}{2\pi} \left[\frac{1}{x} - \frac{1}{x + a}\right] dx
$$

$$
\phi = \frac{\mu_0 i b}{2\pi} \Big[\ln(x) - \ln(x + a)\Big]_{c}^{c+b} = \frac{\mu_0 i b}{2\pi} \left[\ln\left(\frac{c+b}{c}\right) - \ln\left(\frac{a+b+c}{a+c}\right)\right]
$$

4. **Mutual inductance:** Setting $\phi = M i$ yields:

$$
M = \frac{\mu_0 b}{2\pi} \left[\ln\left(\frac{c+b}{c}\right) - \ln\left(\frac{a+b+c}{a+c}\right)\right]
$$

---

### Example 5: Induced EMF and Current in Concentric Coplanar Coils

Two concentric coplanar coils have radii $a$ and $b$ ($a \ll b$). A time-varying current $i = 2t$ flows in the smaller loop. Neglecting the self-inductance of the larger loop, find:
1. The mutual inductance of the two coils.
2. The EMF induced in the larger coil.
3. The current in the larger coil as a function of time if its resistance is $R$.

**Idea / Strategy:** Use the Reciprocity Theorem to find $M$ by imagining a current in the larger coil, then apply $\varepsilon = M \frac{di}{dt}$ to the changing current $i = 2t$ in the smaller coil, and finally use Ohm's law $I = \varepsilon / R$.

1. **Mutual inductance:** By the Reciprocity Theorem, it does not matter which coil carries the test current. Let a test current $I$ flow in the larger coil of radius $b$. The magnetic field at its center is $\frac{\mu_0 I}{2b}$, so the flux through the smaller coil of area $\pi a^2$ is $\frac{\mu_0 I}{2b} \pi a^2$. Thus:

$$
M = \frac{\mu_0 \pi a^2}{2b}
$$

2. **EMF induced in the larger coil:** Since $i = 2t$ in the smaller coil, $\frac{di}{dt} = 2$. The magnitude of the induced EMF in the larger coil is:

$$
e = M \frac{di}{dt} = \left(\frac{\mu_0 \pi a^2}{2b}\right)(2) = \frac{\mu_0 \pi a^2}{b}
$$

3. **Current in the larger coil:** With resistance $R$ and negligible self-inductance, the current in the larger coil is:

$$
i_{\text{larger}} = \frac{e}{R} = \frac{\mu_0 \pi a^2}{b R}
$$

Notice that because $i = 2t$ increases linearly with time, the induced EMF and induced current in the larger loop are constant!

---

### Example 6: Outer Loop with a Capacitor and Resistor

Using the same concentric coplanar coils of radii $a$ and $b$ ($a \ll b$), suppose the outer loop now has resistance $R$ and a capacitor of capacitance $C$ connected in series. If the current in the inner loop changes according to $i = 2t^2$, find the current in the capacitor as a function of time.

**Idea / Strategy:** Find the induced EMF $e(t)$ in the outer loop using $M$ from Example 5, write Kirchhoff's Voltage Law (KVL) around the outer $R$-$C$ loop, differentiate with respect to time to turn charge $q$ into current $i_{\text{cap}}$, and solve the resulting differential equation.

1. **Mutual inductance and induced EMF:** From Example 5, $M = \frac{\mu_0 \pi a^2}{2b}$. With $i = 2t^2$ in the inner loop, $\frac{di}{dt} = 4t$, so the induced EMF in the larger coil is:

$$
e = M \frac{di}{dt} = \left(\frac{\mu_0 \pi a^2}{2b}\right)(4t) = \frac{2\mu_0 \pi a^2 t}{b}
$$

2. **Apply KVL to the outer loop:** Let $q$ be the charge on the capacitor and $i_{\text{cap}} = \frac{dq}{dt}$ be the current in the outer loop at time $t$. Going around the loop:

$$
e - \frac{q}{C} - i_{\text{cap}} R = 0
$$

Substituting $e$:

$$
\frac{2\mu_0 \pi a^2 t}{b} - \frac{q}{C} - i_{\text{cap}} R = 0
$$

3. **Differentiate with respect to time $t$:**

$$
\frac{2\mu_0 \pi a^2}{b} - \frac{1}{C}\frac{dq}{dt} - R\frac{di_{\text{cap}}}{dt} = 0
$$

Replacing $\frac{dq}{dt}$ with $i_{\text{cap}}$:

$$
\frac{2\mu_0 \pi a^2}{b} - \frac{i_{\text{cap}}}{C} - R\frac{di_{\text{cap}}}{dt} = 0
$$

4. **Solve the differential equation:** Rearranging and integrating from $t = 0$ (where $i_{\text{cap}} = 0$ since $e = 0$ and $q = 0$) to time $t$:

$$
R\frac{di_{\text{cap}}}{dt} = \frac{2\mu_0 \pi a^2}{b} - \frac{i_{\text{cap}}}{C}
$$

Solving this first-order linear differential equation yields the current in the capacitor:

$$
i(t) = \frac{2\mu_0 \pi a^2 C}{b}\left(1 - e^{-t/RC}\right)
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Mutual flux linkage | $\phi_2 = M_{21}I_1$, $\phi_1 = M_{12}I_2$ | Flux in one loop due to current in the other ($\text{Wb}$) |
| Reciprocity theorem | $M_{21} = M_{12} = M$ | Mutual inductance is symmetric ($\text{H}$ or $\text{V s A}^{-1}$) |
| Induced EMF | $\varepsilon_2 = -M\frac{dI_1}{dt}$, $\varepsilon_1 = -M\frac{dI_2}{dt}$ | EMF induced by changing current ($\text{V}$) |
| Upper bound on $M$ | $M \le \sqrt{L_1 L_2}$ | Maximum possible coupling between two coils ($\text{H}$) |
| Series inductance (general) | $L_{\text{eq}} = L_1 + L_2 \pm 2M$ | Equivalent inductance of two coupled coils in series ($\text{H}$) |
| Coupled coils (aiding / opposing) | $L_1 = L_A + L_B + 2M$, $L_2 = L_A + L_B - 2M$ | Series aiding ($L_1$) and series opposing ($L_2$) ($\text{H}$) |
| $M$ from self-inductances | $M = \frac{L_1 - L_2}{4}$ | Finding $M$ from aiding and opposing measurements ($\text{H}$) |
| Magnetic energy of coupled circuits | $U_M = \frac{1}{2}L_1 I_1^2 + M I_1 I_2 + \frac{1}{2}L_2 I_2^2 = \frac{1}{2}I_1\phi_1 + \frac{1}{2}I_2\phi_2$ | Total magnetic energy stored ($\text{J}$) |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Physics (Right) |
| :--- | :--- |
| Trying to calculate the flux through a *larger* outer coil directly from the non-uniform field of a *smaller* inner coil. | Use the **Reciprocity Theorem** ($M_{12} = M_{21}$): pass the test current through the *larger* coil so its field at the center is nearly uniform over the *smaller* coil. |
| Writing $L_{\text{eq}} = L_1 + L_2 \pm M$ for two coupled coils in series. | The mutual term appears **twice** (once for coil $1$'s flux from coil $2$, and once for coil $2$'s flux from coil $1$), so $L_{\text{eq}} = L_1 + L_2 \pm 2M$, and $M = \frac{L_1 - L_2}{4}$ (not divided by $2$). |
| Assuming $M$ is always $\sqrt{L_1 L_2}$. | $\sqrt{L_1 L_2}$ is only the **upper bound** ($M \le \sqrt{L_1 L_2}$). Real coils with flux leakage or perpendicular orientation have $M < \sqrt{L_1 L_2}$ (and $M = 0$ when perpendicular). |
| Thinking mutual inductance depends on the current flowing in the coils. | $M$ is a **purely geometric** quantity depending only on size, number of turns, relative position, and orientation. |

---

## Quick Check (Try It Yourself)

1. Two coils $A$ and $B$ have self-inductances $L_A = 4\text{ mH}$ and $L_B = 9\text{ mH}$. What is the maximum possible mutual inductance $M_{\max}$ between them?

<details>
<summary>Show Answer & Explanation</summary>

Using the upper bound relation $M \le \sqrt{L_A L_B}$:

$$
M_{\max} = \sqrt{4\text{ mH} \times 9\text{ mH}} = \sqrt{36}\text{ mH} = 6\text{ mH}
$$

</details>

2. When two coupled coils are connected in series aiding, their equivalent inductance is $16\text{ mH}$. When one coil is rotated by $180^\circ$ (series opposing), the equivalent inductance drops to $8\text{ mH}$. Find the mutual inductance $M$ between the coils.

<details>
<summary>Show Answer & Explanation</summary>

Using $L_1 = L_A + L_B + 2M = 16\text{ mH}$ and $L_2 = L_A + L_B - 2M = 8\text{ mH}$:

$$
M = \frac{L_1 - L_2}{4} = \frac{16\text{ mH} - 8\text{ mH}}{4} = 2\text{ mH}
$$

</details>

3. Two concentric circular coils of radii $a_1$ and $a_2$ ($a_1 \ll a_2$) initially lie in the same plane. If the smaller coil is rotated by $60^\circ$ about a diameter, by what factor does their mutual inductance change?

<details>
<summary>Show Answer & Explanation</summary>

When coplanar ($\theta = 0^\circ$), $M_0 = \frac{\mu_0 \pi a_1^2}{2 a_2}$. When rotated by $\theta = 60^\circ$, the mutual inductance becomes:

$$
M = \frac{\mu_0 \pi a_1^2 \cos 60^\circ}{2 a_2} = \frac{1}{2} M_0
$$

The mutual inductance decreases by a factor of $\frac{1}{2}$ (it is halved).

</details>

