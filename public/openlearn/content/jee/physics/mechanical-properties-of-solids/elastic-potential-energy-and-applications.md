## Introduction

When you pull back a bowstring or stretch a rubber band, you can feel the tension building up. The moment you let go, that stored energy snaps the band back or launches the arrow. Solid metal wires and structural rods behave in the exact same way on a smaller, stiffer scale: whenever a wire is stretched within its elastic limit, the work done in deforming it is stored inside the material as **elastic potential energy** (also called **strain energy**).

Understanding how much energy a stretched solid stores and how much stress it can withstand before permanently deforming or flowing is essential in physics and engineering. It explains why a hanging cable heats up slightly when a weight settles on it, why old bridges eventually become unsafe, and even why no mountain on Earth can tower much higher than Mount Everest.

**Prerequisites:** Before diving in, make sure you are comfortable with longitudinal stress ($\text{Stress} = \frac{F}{A}$), longitudinal strain ($\text{Strain} = \frac{\Delta \ell}{\ell}$), Young's modulus ($Y = \frac{\text{Stress}}{\text{Strain}}$), and the basic formula for potential energy stored in a spring ($U = \frac{1}{2}kx^2$).

---

## Elastic Potential Energy in a Stretched Wire

To see how a metal wire stores energy, it helps to picture the wire as a very stiff spring. Just as a spring resists stretching with a restoring force proportional to its extension, an elastic rod or wire obeys Hooke's law within its elastic limit.

![Linear force versus elongation plot illustrating Hooke's law for a helical spring](assets/hookes-law-spring.webp)
*Figure: Hooke's law relates restoring force linearly to elongation, just as a stretched elastic wire behaves like an equivalent spring with stiffness k = AY/l.*

### From a Stretched Rod to an Equivalent Spring

Consider a uniform wire or rod of original length $\ell$, cross-sectional area $A$, and Young's modulus $Y$, stretched by an external force $F$ that produces an extension $x$ (or $\Delta \ell$). By definition of Young's modulus:

$$
Y = \frac{\text{Stress}}{\text{Strain}} = \frac{F / A}{x / \ell}
$$

Rearranging this to solve for the force $F$ gives:

$$
F = \left(\frac{AY}{\ell}\right) x
$$

Comparing this with Hooke's law for a spring, $F = kx$, we see that the wire behaves like an equivalent spring with spring constant:

$$
k = \frac{AY}{\ell}
$$

and its extension under force $F$ is:

$$
x = \frac{F\ell}{AY}
$$

### Deriving All Forms of Elastic Potential Energy

Because the wire acts like a spring of stiffness $k = \frac{AY}{\ell}$, the elastic potential energy $U$ stored in it when stretched by $x$ is:

$$
U = \frac{1}{2}kx^2
$$

Substituting $k = \frac{AY}{\ell}$ and $x = \frac{F\ell}{AY}$ gives the energy in terms of the applied force $F$:

$$
U = \frac{1}{2}\left(\frac{AY}{\ell}\right)\left(\frac{F\ell}{AY}\right)^2 = \frac{F^2 \ell}{2AY}
$$

We can rewrite this single expression in three more useful forms by recognizing that $\text{Volume} = A\ell$, $\text{Stress} = \frac{F}{A}$, and $\text{Strain} = \frac{F}{AY}$:

1. **In terms of Stress and $Y$:** Multiply numerator and denominator by $A$:

$$
U = \frac{1}{2} \left(\frac{F}{A}\right)^2 \frac{A\ell}{Y} = \frac{\text{Stress}^2}{2Y} \times \text{Volume}
$$

2. **In terms of Stress and Strain:** Split $\frac{F^2\ell}{2AY}$ into $\frac{1}{2}\left(\frac{F}{A}\right)\left(\frac{F}{AY}\right)(A\ell)$:

$$
U = \frac{1}{2} \times \text{Stress} \times \text{Strain} \times \text{Volume}
$$

3. **In terms of $Y$ and Strain:** Substitute $\text{Stress} = Y \times \text{Strain}$ into the expression above:

$$
U = \frac{1}{2} Y (\text{Strain})^2 \times \text{Volume}
$$

All five expressions represent the exact same physical quantity the elastic potential energy stored in a uniformly stretched wire or rod.

---

## Strain Energy Density

Often, engineers care less about the total energy in a specific cable and more about how much energy is packed into each cubic meter of the material itself. Dividing the total strain energy $U$ by the volume of the wire ($A\ell$) gives the **strain energy density** (elastic potential energy per unit volume).

![Diagram showing uniform strain distribution along subsections of a stretched wire](assets/strain-distributed-wire.webp)
*Figure: Strain is uniformly distributed along a stretched wire of uniform cross-section, meaning every unit volume stores the same strain energy density.*

Dividing our earlier formulas by $\text{Volume} = A\ell$ yields three equivalent forms for strain energy density:

$$
\text{Strain energy density} = \frac{\text{Strain energy}}{\text{Volume}} = \frac{\text{Stress}^2}{2Y} = \frac{1}{2}Y(\text{Strain})^2 = \frac{1}{2} \times \text{Stress} \times \text{Strain}
$$

Notice that strain energy density depends only on the material property ($Y$) and the state of stress or strain not on the wire's length or cross-sectional area.

---

## Progressive Worked Examples

Let's apply these formulas to three classic problems, moving from a straightforward numerical calculation to energy conservation and calculus-based non-uniform tension.

### Example 1: Energy Density and Stored Energy in a Steel Wire

**Problem:** A steel wire of length $L = 4.0\text{ m}$ is stretched through $\Delta L = 2.00\text{ mm}$. The cross-sectional area of the wire is $A = 2.0\text{ mm}^2$. If Young's modulus of steel is $Y = 2.0 \times 10^{11}\text{ N/m}^2$, find: (i) the energy density of the wire, and (ii) the elastic potential energy stored in the wire.

**Idea / Strategy:** Convert all measurements to SI units first. Since $Y$, $\Delta L$, and $L$ are given directly, compute the strain ($\frac{\Delta L}{L}$) and use $\frac{1}{2}Y(\text{Strain})^2$ for energy density, then multiply by the wire's volume ($A \times L$) to get the total stored energy.

**Step 1: Convert to SI units and find strain.**

$$
L = 4.0\text{ m}, \quad \Delta L = 2.00\text{ mm} = 2.00 \times 10^{-3}\text{ m}, \quad A = 2.0\text{ mm}^2 = 2.0 \times 10^{-6}\text{ m}^2
$$

$$
\text{Strain} = \frac{\Delta L}{L} = \frac{2.00 \times 10^{-3}\text{ m}}{4.0\text{ m}} = 5.0 \times 10^{-4}
$$

**Step 2: Calculate the strain energy density.**

$$
\text{Energy density} = \frac{1}{2} \times Y \times (\text{Strain})^2 = \frac{1}{2} \times (2.0 \times 10^{11}) \times \left(\frac{2.00 \times 10^{-3}}{4.0}\right)^2
$$

$$
\text{Energy density} = 1.0 \times 10^{11} \times (2.5 \times 10^{-7}) = 2.5 \times 10^4\text{ J/m}^3
$$

**Step 3: Calculate the total elastic potential energy stored.**

$$
U = \text{Energy density} \times \text{Volume} = \text{Energy density} \times A \times L
$$

$$
U = (2.5 \times 10^4\text{ J/m}^3) \times (2.0 \times 10^{-6}\text{ m}^2) \times 4.0\text{ m} = 20 \times 10^{-2}\text{ J} = 0.20\text{ J}
$$

---

### Example 2: Block of Mass $m$ Stopping at Equilibrium on a Wire

**Problem:** A block of mass $m$ is attached to the lower end of a vertical wire of Young's modulus $Y$, cross-sectional area $A$, and length $L$. The block stops at its equilibrium position after stretching the wire by $\Delta L$. Find: (a) the elastic potential energy $U$ stored in the wire at equilibrium, and (b) the work done by gravity $W_g$. Where does the difference in energy go?

**Idea / Strategy:** At equilibrium, the tension in the wire balances the weight $mg$, so the stress is $\frac{mg}{A}$ and the extension is $\Delta L = \frac{mgL}{AY}$. Compute $U$ using $\frac{1}{2} \times \text{Stress} \times \text{Strain} \times \text{Volume}$, and compare it with $W_g = mg\,\Delta L$.

**Step 1: Find the elastic potential energy $U$ stored at equilibrium.**

At equilibrium, the stretching force is $F = mg$. Therefore:

$$
\text{Stress} = \frac{mg}{A}, \quad \text{Strain} = \frac{mg}{AY}, \quad \text{Volume} = AL
$$

Substituting these into $U = \frac{1}{2} \times \text{Stress} \times \text{Strain} \times \text{Volume}$:

$$
U = \frac{1}{2} \times \left(\frac{mg}{A}\right) \times \left(\frac{mg}{AY}\right) \times (AL) = \frac{m^2 g^2 L}{2AY}
$$

**Step 2: Find the work done by gravity $W_g$.**

The extension of the wire at equilibrium is $\Delta L = \frac{mgL}{AY}$. As the block descends by $\Delta L$, gravity does work:

$$
W_g = mg \times \Delta L = mg \times \left(\frac{mgL}{AY}\right) = \frac{m^2 g^2 L}{AY}
$$

**Step 3: Account for the missing energy.**

Comparing the two results, only half of the work done by gravity is stored as elastic potential energy in the wire ($U = \frac{1}{2}W_g$). The remaining half of the energy ($\frac{m^2 g^2 L}{2AY}$) is **lost as heat**.

---

### Example 3: Elastic Potential Energy in a Heavy Vertical Wire

**Problem:** A heavy steel wire of mass $M$, length $L$, cross-sectional area $A$, and Young's modulus $Y$ hangs vertically from a fixed support under its own weight. Calculate the elastic potential energy $U$ stored in the wire at equilibrium.

**Idea / Strategy:** Unlike a massless wire carrying a load at the bottom, a heavy wire has a tension that varies with height zero at the free lower end and $Mg$ at the top support. Because stress varies along the length, we take a thin horizontal element $dx$ at distance $x$ from the lower end, find its elemental strain energy $dU$, and integrate from $x = 0$ to $x = L$.

**Step 1: Find the tension $T$ at distance $x$ from the lower end.**

The mass of the wire segment below position $x$ is $\left(\frac{M}{L}\right)x$, so the tension supporting it is:

$$
T = \left(\frac{M}{L}\right) x g
$$

**Step 2: Write the elemental strain energy $dU$ for a slice of thickness $dx$.**

The volume of the element is $dV = A\,dx$. Using $\text{Energy density} = \frac{dU}{dV} = \frac{1}{2} \times \text{Stress} \times \text{Strain}$, where $\text{Stress} = \frac{T}{A}$ and $\text{Strain} = \frac{T}{AY}$:

$$
dU = \frac{1}{2} \times \left(\frac{T}{A}\right) \times \left(\frac{T}{AY}\right) \times A\,dx = \frac{T^2}{2AY}\,dx
$$

**Step 3: Substitute $T = \frac{Mxg}{L}$ and integrate from $x = 0$ to $x = L$.**

$$
U = \int_0^L dU = \int_0^L \frac{1}{2} \frac{M^2 g^2}{L^2 A Y} x^2\,dx
$$

$$
U = \frac{M^2 g^2}{2 L^2 A Y} \left[\frac{x^3}{3}\right]_0^L = \frac{M^2 g^2}{6 L^2 A Y} L^3 = \frac{M^2 g^2 L}{6AY}
$$

Notice how this compares with Example 2: a load $m$ at the bottom gives $\frac{m^2 g^2 L}{2AY}$, whereas the wire's own distributed weight $M$ gives one-third of that factor, $\frac{M^2 g^2 L}{6AY}$.

---

## Applications of Elasticity

The principles of elastic limits, stress, and repeated loading govern both human-made structures and natural geological formations.

![Typical stress-strain curve for a ductile material showing elastic limit and plastic region](assets/stress-strain-ductile.webp)
*Figure: A stress-strain curve illustrating the elastic region and yield point; beyond the elastic limit, materials such as rock at a mountain base begin to flow plastically.*

### 1. Bridge Strength Degradation Over Time (Elastic Fatigue)

When a material is subjected to repeated strains over a long period such as traffic continuously crossing a bridge it experiences **elastic fatigue**, which is the gradual loss of strength of the material due to repeated straining. Because the material used in bridges loses its elastic strength over time, bridges are declared unsafe after a long period of use.

### 2. Estimating the Maximum Height of a Mountain

Why aren't mountains on Earth 50 km tall? We can estimate the maximum possible height $h$ of a mountain by examining the pressure at its base.

The rock at the base of a mountain of height $h$ and density $\rho$ supports the weight of the rock column above it, creating a compressive stress equal to:

$$
\text{Stress} = h \rho g
$$

For a typical rock, the **elastic limit** is $3 \times 10^8\text{ N m}^{-2}$. The stress at the base must remain less than this elastic limit; otherwise, the rock begins to flow plastically under its own weight:

$$
h \rho g < 3 \times 10^8\text{ N m}^{-2} \implies h < \frac{3 \times 10^8}{\rho g}
$$

Taking the typical density of rock as $\rho = 3 \times 10^3\text{ kg m}^{-3}$ and $g = 10\text{ m s}^{-2}$:

$$
h < \frac{3 \times 10^8}{(3 \times 10^3) \times 10} = 10^4\text{ m} = 10\text{ km}
$$

This gives an upper limit of roughly $10\text{ km}$ a remarkably close match to reality, as the height of **Mount Everest** is nearly $9\text{ km}$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equivalent spring constant | $k = \frac{AY}{\ell}$ | Stiffness of a uniform rod or wire ($\text{N/m}$) |
| Elastic potential energy (spring form) | $U = \frac{1}{2}kx^2 = \frac{F^2 \ell}{2AY}$ | Total strain energy stored in a stretched wire ($\text{J}$) |
| Elastic potential energy (stress/strain forms) | $U = \frac{\text{Stress}^2}{2Y} V = \frac{1}{2} \text{Stress} \times \text{Strain} \times V = \frac{1}{2} Y (\text{Strain})^2 V$ | Total strain energy for volume $V = A\ell$ ($\text{J}$) |
| Strain energy density | $u = \frac{U}{V} = \frac{\text{Stress}^2}{2Y} = \frac{1}{2}Y(\text{Strain})^2 = \frac{1}{2} \text{Stress} \times \text{Strain}$ | Elastic energy stored per unit volume ($\text{J/m}^3$) |
| Energy stored (hanging mass $m$ at equilibrium) | $U = \frac{m^2 g^2 L}{2AY}$ | Half of $W_g = \frac{m^2 g^2 L}{AY}$; half lost as heat ($\text{J}$) |
| Energy stored (heavy vertical wire of mass $M$) | $U = \frac{M^2 g^2 L}{6AY}$ | Integrated strain energy under self-weight ($\text{J}$) |
| Maximum mountain height | $h < \frac{\text{Elastic limit}}{\rho g}$ | Gives $h < 10\text{ km}$ for rock limit $3 \times 10^8\text{ N m}^{-2}$ ($\text{m}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming $U = W_g$ when a block settles on a wire:**
   - **Wrong:** Setting elastic potential energy equal to the gravitational potential energy lost by the block ($U = mg\Delta L = \frac{m^2 g^2 L}{AY}$).
   - **Right:** At equilibrium, $U = \frac{1}{2}kx^2 = \frac{m^2 g^2 L}{2AY}$, which is **half** of the work done by gravity $W_g$. The other half is dissipated as heat.

2. **Using $\frac{M^2 g^2 L}{2AY}$ for a heavy wire hanging under its own weight:**
   - **Wrong:** Treating the wire's total mass $M$ as if it hangs from the very bottom tip, giving $U = \frac{M^2 g^2 L}{2AY}$.
   - **Right:** Tension varies linearly from $0$ at the bottom to $Mg$ at the top. Integrating $dU = \frac{T^2}{2AY}dx$ gives $U = \frac{M^2 g^2 L}{6AY}$ (three times smaller).

3. **Forgetting unit conversions for $\text{mm}$ and $\text{mm}^2$:**
   - **Wrong:** Converting $2.0\text{ mm}^2$ to $2.0 \times 10^{-3}\text{ m}^2$.
   - **Right:** Since $1\text{ mm} = 10^{-3}\text{ m}$, squaring gives $1\text{ mm}^2 = 10^{-6}\text{ m}^2$, so $A = 2.0\text{ mm}^2 = 2.0 \times 10^{-6}\text{ m}^2$.

4. **Confusing strain energy with strain energy density:**
   - **Wrong:** Reporting $\frac{1}{2}Y(\text{Strain})^2$ in Joules as the total stored energy.
   - **Right:** $\frac{1}{2}Y(\text{Strain})^2$ is the **energy density** ($\text{J/m}^3$). You must multiply by the volume $AL$ to obtain the total energy $U$ in Joules.

---

## Quick Check (Try It Yourself)

1. A wire of length $L$, cross-sectional area $A$, and Young's modulus $Y$ is stretched by a force $F$. If the same force $F$ is applied to a second wire of the same material with double the length ($2L$) and double the radius ($2r$), what is the ratio of the elastic potential energy stored in the second wire to that in the first wire?

<details>
<summary>Show Answer & Explanation</summary>

The ratio is $1 : 2$ (or $\frac{1}{2}$).

Using $U = \frac{F^2 \ell}{2AY}$ with $A = \pi r^2$:

$$
\frac{U_2}{U_1} = \left(\frac{\ell_2}{\ell_1}\right)\left(\frac{A_1}{A_2}\right) = \left(\frac{2L}{L}\right)\left(\frac{r^2}{(2r)^2}\right) = 2 \times \frac{1}{4} = \frac{1}{2}
$$

</details>

2. A block of mass $m$ is attached to a vertical wire $(Y, A, L)$ and comes to rest at its equilibrium position. If $4.0\text{ J}$ of work is done by gravity during this process, how much elastic potential energy is stored in the wire and how much energy is lost as heat?

<details>
<summary>Show Answer & Explanation</summary>

$2.0\text{ J}$ is stored as elastic potential energy, and $2.0\text{ J}$ is lost as heat.

At equilibrium, the stored elastic potential energy is $U = \frac{m^2 g^2 L}{2AY}$, which is exactly half of the work done by gravity $W_g = \frac{m^2 g^2 L}{AY} = 4.0\text{ J}$. Thus, $U = 2.0\text{ J}$ and the remaining $4.0\text{ J} - 2.0\text{ J} = 2.0\text{ J}$ is lost as heat.

</details>

3. A heavy uniform metal rod of mass $M$, length $L$, area $A$, and Young's modulus $Y$ hangs vertically from a ceiling. If the same rod were massless and had a block of mass $M$ attached to its bottom end instead, by what factor would the stored elastic potential energy increase?

<details>
<summary>Show Answer & Explanation</summary>

It would increase by a factor of $3$.

Under its own weight, the heavy rod stores $U_{\text{self}} = \frac{M^2 g^2 L}{6AY}$. When the full mass $M$ hangs at the bottom of a massless rod, the stored energy is $U_{\text{end}} = \frac{M^2 g^2 L}{2AY}$. Taking the ratio:

$$
\frac{U_{\text{end}}}{U_{\text{self}}} = \frac{1/2}{1/6} = 3
$$

</details>

