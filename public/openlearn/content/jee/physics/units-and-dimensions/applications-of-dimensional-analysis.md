## Introduction

Imagine you are baking a cake and a recipe tells you to "add 200 grams of flour to 30 minutes of baking time." That instruction makes no sense you cannot add mass to time! In physics, equations follow the exact same common-sense rule: every term being added, subtracted, or set equal to another must represent the same physical kind of quantity.

**Dimensional analysis** turns this simple idea into a powerful problem-solving toolkit. Even before you know the full physics behind a complex phenomenon like a satellite orbiting Earth or a tiny sphere falling through honey dimensions let you check whether an equation is plausible, uncover the units of mysterious constants, and even deduce how physical quantities depend on one another.

### Prerequisites

Before diving into the applications, make sure you are comfortable with:
- Representing basic quantities using mass ($M$), length ($L$), and time ($T$).
- Writing dimensional formulas for common derived quantities such as velocity ($[LT^{-1}]$), acceleration ($[LT^{-2}]$), force ($[MLT^{-2}]$), pressure ($[ML^{-1}T^{-2}]$), energy ($[ML^2T^{-2}]$), universal gravitational constant ($[M^{-1}L^3T^{-2}]$), and coefficient of viscosity ($[ML^{-1}T^{-1}]$).
- Remembering that pure numbers (like $2$, $3$, $\pi$) are dimensionless ($[M^0L^0T^0]$).

```mermaid
flowchart TD
    A["Applications of Dimensional Analysis"] --> B["1. Find Dimensions of Unknown Constants"]
    A --> C["2. Check Dimensional Correctness of Equations"]
    A --> D["3. Derive Relationships Between Quantities"]
    B --> B1["Use Principle of Homogeneity on added/subtracted terms"]
    C --> C1["Verify LHS dimensions = RHS dimensions"]
    D --> D1["Equate powers of M, L, T across both sides"]
```

---

## First Application: Finding Dimensions of Unknown Physical Quantities

When an equation contains an unknown constant inside a sum or difference, you do not need to memorize what that constant means physically to find its dimensions. Because only quantities of the **same dimensions** can be added or subtracted (the **principle of homogeneity**), you can immediately match the dimensions of the unknown term to the known quantity sitting next to it.

### Example 1: Finding Constants $a$ and $b$ in Van der Waals Equation

**Idea / Strategy:** In the Van der Waals equation, $\frac{a}{V^2}$ is added to pressure $P$, and $b$ is subtracted from volume $V$. By the principle of homogeneity, $\frac{a}{V^2}$ must have the same dimensions as $P$, and $b$ must have the same dimensions as $V$.

The Van der Waals equation for a gas is:

$$
\left(P + \frac{a}{V^2}\right)(V - b) = RT
$$

Here, $P$ is pressure and $V$ is volume.

**Step 1: Find the dimensions of $a$.**
Since $\frac{a}{V^2}$ is added to $P$, their dimensions must be equal:

$$
\left[\frac{a}{V^2}\right] = [P]
$$

Substitute $[P] = [ML^{-1}T^{-2}]$ and $[V] = [L^3]$, so $[V^2] = [L^6]$:

$$
\frac{[a]}{L^6} = [ML^{-1}T^{-2}]
$$

Multiply both sides by $L^6$:

$$
[a] = [ML^{-1}T^{-2}] \times [L^6] = [ML^5T^{-2}]
$$

**Step 2: Find the dimensions of $b$.**
Since $b$ is subtracted from $V$, their dimensions must be equal:

$$
[b] = [V] = [L^3]
$$

Thus, $[a] = [ML^5T^{-2}]$ and $[b] = [L^3]$.

---

## Second Application: Checking Correctness of an Equation

### The Principle of Homogeneity

The **principle of homogeneity of dimensions** states that only physical quantities having the **same dimensions** can be added or subtracted (though there is no such restriction for multiplication and division). For any valid equation of the form:

$$
x = A \pm B
$$

Every single term must share the same dimensional formula:

$$
[x] = [A] = [B]
$$

Consider the kinematic equation $s = ut + \frac{1}{2}at^2$, where $s$ is displacement, $u$ is initial velocity, $a$ is acceleration, and $t$ is time:
- Left-hand side: $[s] = [L]$
- First term on right: $[ut] = [LT^{-1}][T] = [L]$
- Second term on right: $\left[\frac{1}{2}at^2\right] = [LT^{-2}][T^2] = [L]$

Because every term has dimension $[L]$, the equation is **dimensionally correct**.

### Example 2: Comparing Candidate Force Equations

**Idea / Strategy:** Check the dimensions of both the left-hand side (LHS) and the right-hand side (RHS) for each candidate formula. A valid formula must have $[\text{LHS}] = [\text{RHS}]$.

Suppose we want to determine which of the following two relations for centripetal force $F$ (in terms of mass $m$, velocity $v$, and radius $r$) is dimensionally correct:

$$
F = \frac{mv^2}{r^2} \quad \text{or} \quad F = \frac{mv^2}{r}
$$

**Step 1: Check the first relation, $F = \frac{mv^2}{r^2}$.**

$$
[\text{LHS}] = [F] = [MLT^{-2}]
$$

$$
[\text{RHS}] = \frac{[m][v]^2}{[r]^2} = \frac{[M](LT^{-1})^2}{[L^2]} = \frac{[ML^2T^{-2}]}{[L^2]} = [ML^0T^{-2}]
$$

Since $[\text{LHS}] \neq [\text{RHS}]$, the first relation is dimensionally incorrect.

**Step 2: Check the second relation, $F = \frac{mv^2}{r}$.**

$$
[\text{LHS}] = [F] = [MLT^{-2}]
$$

$$
[\text{RHS}] = \frac{[m][v]^2}{[r]} = \frac{[M](LT^{-1})^2}{[L]} = \frac{[ML^2T^{-2}]}{[L]} = [MLT^{-2}]
$$

Since $[\text{LHS}] = [\text{RHS}]$, the second relation ($F = \frac{mv^2}{r}$) is dimensionally correct.

### Important Limitation of Dimensional Checking

Every **physically correct** equation must be **dimensionally correct**, but a **dimensionally correct** equation **may or may not be physically correct**. For example, $F = \frac{5mv^2}{r}$ has the exact same dimensions as $F = \frac{mv^2}{r}$, yet the factor of $5$ makes it physically wrong. Dimensional analysis can prove an equation *wrong*, but passing a dimensional check alone does not guarantee the numerical constants are right.

### Example 3: Checking a Pressure Equation

**Idea / Strategy:** Compute the dimensional formula of the LHS (pressure $Pr$) and the RHS (ignoring dimensionless numbers $3$ and $\pi^2$), then compare them.

Check whether the following equation may be correct or not:

$$
Pr = \frac{3Fv^2}{\pi^2 t^2 x}
$$

Here, $Pr$ is pressure, $F$ is force, $v$ is velocity, $t$ is time, and $x$ is distance.

**Step 1: Find the dimensions of the LHS.**

$$
[\text{LHS}] = [Pr] = [M^1L^{-1}T^{-2}]
$$

**Step 2: Find the dimensions of the RHS.**
The numerical constants $3$ and $\pi^2$ are dimensionless ($[1] = [\pi^2] = [M^0L^0T^0]$).

$$
[\text{RHS}] = \frac{[1][F][v^2]}{[\pi^2][t^2][x]} = \frac{[M^1L^1T^{-2}][L^2T^{-2}]}{[T^2][L]} = \frac{[M^1L^3T^{-4}]}{[L^1T^2]} = [M^1L^2T^{-6}]
$$

**Step 3: Compare LHS and RHS.**

$$
[M^1L^{-1}T^{-2}] \neq [M^1L^2T^{-6}]
$$

Because the dimensions of the LHS and RHS are not the same, this relation **cannot be correct**.

### Note on Out-of-Syllabus Questions

In competitive exams like JEE, if you ever encounter a question involving unfamiliar physical quantities or formulas that seem beyond your syllabus, check the dimensions! Almost certainly, it is designed to be solved using **dimensional analysis**.

---

## Third Application: Deriving Relationships Between Different Physical Quantities

If you know *which* physical quantities a target quantity depends on (as a product of powers), you can use the principle of homogeneity to find the exact exponents even without knowing the underlying physical law. You write the unknown relation with exponents $a, b, c$, substitute the dimensions of every quantity, and equate the powers of $M$, $L$, and $T$ on both sides.

### Example 4: Time of Revolution of a Satellite Around Earth

**Idea / Strategy:** Express the orbital period $T$ as a product of powers of $G$, $M$, and $R$, then match the exponents of $M$, $L$, and $T$ on both sides.

![Diagram of a satellite in circular orbit around Earth](assets/satellite-orbit.webp)
*Figure: A satellite orbiting Earth at orbital radius R, whose revolution period T depends on G, M, and R.*

It is known that the time of revolution $T$ of a satellite around the Earth depends on the universal gravitational constant $G$, the mass of the Earth $M$, and the radius of the circular orbit $R$. Obtain an expression for $T$ using dimensional analysis.

**Step 1: Set up the dimensional relation.**
Let $T = K G^a M^b R^c$, where $K$ is a dimensionless proportionality constant.

$$
[T] = [G]^a [M]^b [R]^c
$$

**Step 2: Substitute the dimensional formulas.**
Using $[G] = [M^{-1}L^3T^{-2}]$, $[M] = [M]$, and $[R] = [L]$:

$$
[M^0L^0T^1] = [M^{-1}L^3T^{-2}]^a [M]^b [L]^c
$$

Combine like bases on the right-hand side:

$$
[M^0L^0T^1] = [M^{b-a} L^{c+3a} T^{-2a}]
$$

**Step 3: Compare the exponents of $T$, $M$, and $L$.**
- For $[T]$: $1 = -2a \implies a = -\frac{1}{2}$
- For $[M]$: $0 = b - a \implies b = a = -\frac{1}{2}$
- For $[L]$: $0 = c + 3a \implies c = -3a = \frac{3}{2}$

**Step 4: Write the final expression.**
Substitute $a = -\frac{1}{2}$, $b = -\frac{1}{2}$, and $c = \frac{3}{2}$ back into $T = K G^a M^b R^c$:

$$
T = K G^{-1/2} M^{-1/2} R^{3/2} = K\sqrt{\frac{R^3}{GM}}
$$

Experimentally (and from orbital mechanics), the dimensionless constant is $K = 2\pi$, giving the actual expression:

$$
T = 2\pi\sqrt{\frac{R^3}{GM}}
$$

### Example 5: Stokes' Law for Viscous Force

**Idea / Strategy:** Assume the viscous drag force $F$ is proportional to $\eta^x r^y v^z$, substitute the dimensions of each quantity, and solve the resulting linear equations for $x$, $y$, and $z$.

![Forces on and streamlines around a sphere in Stokes flow](assets/stokes-sphere.webp)
*Figure: Streamlines and viscous drag force acting on a sphere of radius r moving at low velocity v through a fluid of viscosity eta.*

When a small sphere moves at low speed through a fluid, the viscous force $F$ opposing the motion is found experimentally to depend on the radius $r$, the velocity $v$ of the sphere, and the coefficient of viscosity $\eta$ of the fluid. Find the formula for the force $F$ (Stokes' law).

**Step 1: Set up the power-law dependence.**

$$
F = k \eta^x r^y v^z
$$

where $k$ is a dimensionless constant.

**Step 2: Substitute the dimensional formulas.**
Using $[F] = [MLT^{-2}]$, $[\eta] = [ML^{-1}T^{-1}]$, $[r] = [L]$, and $[v] = [LT^{-1}]$:

$$
[MLT^{-2}] = [ML^{-1}T^{-1}]^x [L]^y [LT^{-1}]^z
$$

Combine the powers of $M$, $L$, and $T$:

$$
[MLT^{-2}] = [M^x L^{-x+y+z} T^{-x-z}]
$$

**Step 3: Compare the exponents on both sides.**
- For $[M]$: $x = 1$
- For $[T]$: $-x - z = -2 \implies -1 - z = -2 \implies z = 1$
- For $[L]$: $-x + y + z = 1 \implies -1 + y + 1 = 1 \implies y = 1$

**Step 4: Write the final expression.**
Since $x = y = z = 1$:

$$
F = k\eta vr
$$

Through experiments, the dimensionless constant is found to be $k = 6\pi$, which gives Stokes' law:

$$
F = 6\pi\eta vr
$$

### Example 6: Expressing Mass and Energy in Terms of $V$, $F$, and $T$

**Idea / Strategy:** Instead of using $M$, $L$, $T$ as fundamental quantities, treat velocity ($V$), force ($F$), and time ($T$) as the new base. Express both sides in standard $[M, L, T]$ dimensions and solve for the exponents of $V$, $F$, and $T$.

If velocity ($V$), force ($F$), and time ($T$) are chosen as fundamental quantities, express (i) mass and (ii) energy in terms of $V$, $F$, and $T$.

**Part (i): Mass in terms of $V$, $F$, and $T$.**

Let $M = (\text{some number}) \, V^a F^b T^c$. Equating dimensions on both sides:

$$
[M^1L^0T^0] = [L^1T^{-1}]^a [M^1L^1T^{-2}]^b [T^1]^c
$$

$$
[M^1L^0T^0] = [M^b L^{a+b} T^{-a-2b+c}]
$$

Compare the exponents:
- For $[M]$: $b = 1$
- For $[L]$: $a + b = 0 \implies a = -1$
- For $[T]$: $-a - 2b + c = 0 \implies -(-1) - 2(1) + c = 0 \implies c = 1$

Therefore:

$$
[M] = [V^{-1} F^1 T^1]
$$

**Part (ii): Energy in terms of $V$, $F$, and $T$.**

Let $E = (\text{some number}) \, V^a F^b T^c$. Equating dimensions on both sides:

$$
[M^1L^2T^{-2}] = [L^1T^{-1}]^a [M^1L^1T^{-2}]^b [T^1]^c
$$

$$
[M^1L^2T^{-2}] = [M^b L^{a+b} T^{-a-2b+c}]
$$

Compare the exponents:
- For $[M]$: $1 = b \implies b = 1$
- For $[L]$: $2 = a + b \implies a = 2 - 1 = 1$
- For $[T]$: $-2 = -a - 2b + c \implies -2 = -1 - 2 + c \implies c = 1$

Therefore, $E = (\text{some number}) \, V^1 F^1 T^1$, or:

$$
[E] = [V^1][F^1][T^1]
$$

### Example 7: Finding Energy in a New Fundamental System ($F$, $p$, $L$)

**Idea / Strategy:** Write energy $E = k F^a p^b L^c$, expand every quantity into $[M, L, T]$, and solve the system of three linear equations for $a$, $b$, and $c$.

In a new system, force ($F$), momentum ($p$), and length ($L$) are taken as fundamental quantities. Find the dimension of energy in this new system.

**Step 1: Set up the relation.**

$$
E = k F^a p^b L^c
$$

**Step 2: Substitute standard dimensions.**
Using $[E] = [M^1L^2T^{-2}]$, $[F] = [M^1L^1T^{-2}]$, $[p] = [M^1L^1T^{-1}]$, and $[L] = [L]$:

$$
[M^1L^2T^{-2}] = [M^1L^1T^{-2}]^a [M^1L^1T^{-1}]^b [L]^c
$$

$$
[M^1L^2T^{-2}] = [M^{a+b} L^{a+b+c} T^{-2a-b}]
$$

**Step 3: Compare exponents to form equations.**
- For $[M]$: $1 = a + b$
- For $[L]$: $2 = a + b + c$
- For $[T]$: $2 = 2a + b$

**Step 4: Solve the system of equations.**
Subtract $a + b = 1$ from $2a + b = 2$:

$$
a = 1
$$

Substitute $a = 1$ into $a + b = 1$:

$$
1 + b = 1 \implies b = 0
$$

Substitute $a + b = 1$ into $a + b + c = 2$:

$$
1 + c = 2 \implies c = 1
$$

**Step 5: Write the final dimension of energy.**

$$
E = k F^1 p^0 L^1 = kFL
$$

So in this new system, energy has dimensions $[F^1 L^1]$ (or $[F^1 p^0 L^1]$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Principle of Homogeneity | $[x] = [A] = [B]$ for $x = A \pm B$ | Added/subtracted terms share identical dimensions |
| Van der Waals constant $a$ | $[a] = [P][V^2] = [ML^5T^{-2}]$ | Pressure-correction constant ($\text{N}\cdot\text{m}^4$ or $\text{kg}\cdot\text{m}^5/\text{s}^2$) |
| Van der Waals constant $b$ | $[b] = [V] = [L^3]$ | Volume-correction constant ($\text{m}^3$) |
| Centripetal force | $F = \frac{mv^2}{r}$ | Dimensionally $[MLT^{-2}]$ ($\text{N}$) |
| Satellite orbital period | $T = 2\pi\sqrt{\frac{R^3}{GM}}$ | Time of revolution ($\text{s}$); $K = 2\pi$ from experiment |
| Stokes' law (viscous force) | $F = 6\pi\eta vr$ | Viscous drag on a sphere ($\text{N}$); $k = 6\pi$ from experiment |
| Mass in $(V, F, T)$ system | $[M] = [V^{-1}F^1T^1]$ | Derived from $F = m\frac{v}{t}$ |
| Energy in $(V, F, T)$ system | $[E] = [V^1F^1T^1]$ | Derived from $E = F \times (vt)$ |
| Energy in $(F, p, L)$ system | $[E] = [F^1p^0L^1]$ | Derived from $E = F \times L$ |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Why It Is Wrong | Correct Approach |
| :--- | :--- | :--- |
| Thinking "dimensionally correct" means "physically correct" | Numerical constants like $\frac{1}{2}$, $2\pi$, or $6\pi$ are dimensionless, so $F = \frac{5mv^2}{r}$ passes a dimensional check even though it is physically wrong. | Use dimensional checking to *rule out* wrong equations, and verify numerical constants by theory or experiment. |
| Trying to derive sums like $s = ut + \frac{1}{2}at^2$ | Dimensional derivation only works for single-term power products ($f = k \, x^a y^b z^c$). | Never use dimensional derivation to obtain multi-term sums or differences. |
| Forgetting to keep dimensionless constants out of dimensional equations | Writing $[1] = 3$ or $[\pi] = \pi$ corrupts exponent matching. | Treat every pure number ($2$, $3$, $\pi$, $6\pi$) as $[M^0L^0T^0] = 1$. |
| Adding quantities with different dimensions | Combining $P + a$ directly without dividing $a$ by $V^2$ violates homogeneity. | Match the dimensions of the *entire* added term ($\left[\frac{a}{V^2}\right] = [P]$), not just the constant inside it. |

---

## Quick Check (Try It Yourself)

1. In the equation $P = \frac{a - t^2}{bx}$, where $P$ is pressure, $x$ is distance, and $t$ is time, find the dimensional formula of $\frac{a}{b}$.

<details>
<summary>Show Answer & Explanation</summary>

By the principle of homogeneity, $a$ is subtracted by $t^2$, so:

$$[a] = [t^2] = [T^2]$$

The numerator $a - t^2$ also has dimension $[T^2]$. Therefore:

$$[P] = \frac{[T^2]}{[b][x]} \implies [b] = \frac{[T^2]}{[P][x]} = \frac{[T^2]}{[ML^{-1}T^{-2}][L]} = [M^{-1}T^4]$$

Dividing $[a]$ by $[b]$:

$$\left[\frac{a}{b}\right] = \frac{[T^2]}{[M^{-1}T^4]} = [M^1L^0T^{-2}]$$

</details>

2. Can the equation $v^2 = u^2 + 2as$ be proved physically correct using only dimensional analysis? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

No. Every term ($v^2$, $u^2$, and $2as$) has dimensions $[L^2T^{-2}]$, so dimensional analysis confirms the equation is **dimensionally correct**. However, a dimensionally correct equation may or may not be physically correct because dimensional analysis cannot verify the dimensionless factor $2$ (for instance, $v^2 = u^2 + 5as$ has the exact same dimensions).

</details>

3. If force ($F$), velocity ($V$), and time ($T$) are chosen as fundamental quantities, what are the dimensions of energy ($E$)?

<details>
<summary>Show Answer & Explanation</summary>

Set $E = k V^a F^b T^c$ and substitute standard dimensions:

$$[M^1L^2T^{-2}] = [LT^{-1}]^a [MLT^{-2}]^b [T]^c = [M^b L^{a+b} T^{-a-2b+c}]$$

Equating exponents gives $b = 1$, $a + b = 2 \implies a = 1$, and $-a - 2b + c = -2 \implies c = 1$. Thus:

$$[E] = [V^1 F^1 T^1]$$

</details>

