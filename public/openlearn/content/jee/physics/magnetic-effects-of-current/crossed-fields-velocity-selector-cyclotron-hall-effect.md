## Introduction

Imagine trying to steer a beam of invisible, subatomic particles too small to see and too fast to catch with mechanical tweezers. How do physicists sort them by speed, accelerate them to near-nuclear energies, or even figure out whether the charge carriers inside a solid metal or semiconductor are positive or negative? The secret lies in combining electric and magnetic fields.

Think of an electric field as a steady tailwind that pushes a charged particle forward (or backward) and changes its speed, while a magnetic field acts like a sideways rudder that curves the particle's path without ever changing its speed. When you use both fields together either aligned in the same direction or crossed at right angles you unlock powerful tools that shaped modern physics: the velocity selector, J.J. Thomson's $e/m$ apparatus, the cyclotron, and the Hall effect.

**Prerequisites:** Before starting this lesson, you should be comfortable with vector cross products ($\vec{a} \times \vec{b}$), the right-hand rule, basic kinematics ($v = u + at$), uniform circular motion ($F_c = \frac{mv^2}{r}$), and simple harmonic motion.

---

## Total Lorentz Force

When a particle of charge $q$ moves with instantaneous velocity $\vec{v}$ through a region containing both an electric field $\vec{E}$ and a magnetic field $\vec{B}$, it experiences the combined effect of both fields.

Intuitively, the electric field pushes the charge regardless of whether it is moving, whereas the magnetic field only acts on a moving charge and pushes it perpendicular to both its velocity and the magnetic field. Adding these two forces gives the **Lorentz force**:

$$
\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})
$$

Always substitute the charge $q$ with its sign (positive or negative). Here is how the two parts behave:

- **Electric force ($\vec{F}_e = q\vec{E}$):** Acts parallel (or anti-parallel) to $\vec{E}$. Because it can have a component along $\vec{v}$, it does work on the particle and changes its speed and kinetic energy.
- **Magnetic force ($\vec{F}_m = q(\vec{v} \times \vec{B})$):** Always perpendicular to both $\vec{v}$ and $\vec{B}$. Since $\vec{F}_m \perp \vec{v}$, the instantaneous power delivered by the magnetic force is $P = \vec{F}_m \cdot \vec{v} = 0$. Therefore, a magnetic field does **zero work** and can never change a particle's speed or kinetic energy it only bends the direction of motion.

---

## Motion in Parallel Electric and Magnetic Fields

What happens when $\vec{E}$ and $\vec{B}$ point in the exact same direction? Let us place both uniform fields along the $+x$-axis: $\vec{E} = E\hat{i}$ and $\vec{B} = B\hat{i}$.

### Case 1: Initial Velocity Parallel to the Fields

If a charge $q$ enters with velocity $\vec{v}$ parallel (or anti-parallel) to $\vec{E}$ and $\vec{B}$ ($\theta = 0^\circ$ or $180^\circ$), then $\vec{v} \times \vec{B} = \vec{0}$. The magnetic force is zero, so the particle moves along a **straight line** undeviated, while the electric force $qE$ continuously accelerates (or decelerates) it along that line.

### Case 2: Initial Velocity at an Angle $\theta$ to the Fields

Now suppose the particle enters at an angle $\theta$ ($\theta \neq 0^\circ, 180^\circ$) with speed $v_0$. Because the two fields act along orthogonal aspects of the velocity, we can split the motion into two independent parts:

1. **Along the $x$-axis (parallel to $\vec{E}$ and $\vec{B}$):** The initial velocity component is $v_0 \cos\theta$. The magnetic field exerts no force along $x$, while the electric field produces a constant acceleration $a_x = \frac{qE}{m}$. Thus:

$$
v_x(t) = v_0 \cos\theta + \frac{qE}{m}t
$$

$$
x(t) = (v_0 \cos\theta)t + \frac{1}{2}\left(\frac{qE}{m}\right)t^2
$$

2. **In the $yz$-plane (perpendicular to $\vec{B}$):** The initial perpendicular speed is $v_0 \sin\theta$. Since $\vec{E}$ has no component in the $yz$-plane, only the magnetic force acts here, providing the centripetal force for uniform circular motion of radius $R$ and angular frequency $\omega$:

$$
q(v_0 \sin\theta)B = \frac{m(v_0 \sin\theta)^2}{R} \implies R = \frac{mv_0 \sin\theta}{qB}
$$

$$
\omega = \frac{v_0 \sin\theta}{R} = \frac{qB}{m}, \qquad T = \frac{2\pi m}{qB}
$$

Combining circular motion in the $yz$-plane with uniformly accelerated motion along the $x$-axis produces a **helix with an increasing pitch** (the loops stay the same radius $R$, but stretch farther apart along the $x$-axis with each revolution).

### Example 1: Speed in Parallel $\vec{E}$ and $\vec{B}$ Fields

A particle of charge $q$ and mass $m$ starts moving from the origin under the action of an electric field $\vec{E} = E_0 \hat{i}$ and a magnetic field $\vec{B} = B_0 \hat{i}$ with initial velocity $\vec{v} = v_0 \hat{j}$. Find the time $t$ after which the speed of the particle becomes $2v_0$.

**Idea / Strategy:** Separate the velocity into a component parallel to the fields ($v_x$) and a component perpendicular to the fields ($v_{\perp}$). The magnetic field only rotates $v_{\perp}$ without changing its magnitude, while the electric field steadily increases $v_x$.

**Step 1:** Identify the force and acceleration along the $x$-axis.
Since $\vec{E} = E_0 \hat{i}$ and $\vec{B} = B_0 \hat{i}$, the electric force acts solely along $+x$, giving:

$$
a_x = \frac{qE_0}{m}
$$

Because the initial velocity is $\vec{v}_0 = v_0 \hat{j}$, its initial $x$-component is $v_{x0} = 0$. Therefore, at time $t$:

$$
v_x = \frac{qE_0}{m}t
$$

**Step 2:** Track the magnitude of the velocity in the $yz$-plane.
In the $yz$-plane, only the magnetic force acts, which does zero work and preserves the perpendicular speed:

$$
v_{\perp} = \sqrt{v_y^2 + v_z^2} = v_0
$$

**Step 3:** Use the total speed condition $v = 2v_0$ to solve for $t$.

$$
v = \sqrt{v_x^2 + v_{\perp}^2} = \sqrt{\left(\frac{qE_0}{m}t\right)^2 + v_0^2}
$$

Setting $v = 2v_0$ and squaring both sides:

$$
4v_0^2 = \left(\frac{qE_0}{m}t\right)^2 + v_0^2 \implies \left(\frac{qE_0}{m}t\right)^2 = 3v_0^2
$$

Taking the positive square root for $t > 0$:

$$
\frac{qE_0}{m}t = \sqrt{3}\,v_0 \implies t = \frac{\sqrt{3}\,mv_0}{qE_0}
$$

---

## Motion in Crossed Electric and Magnetic Fields (Cycloid Trajectory)

Now let us see what happens when $\vec{E}$ and $\vec{B}$ are perpendicular to each other known as **crossed fields** and a charged particle starts from rest.

Suppose an electron (charge $-e$, mass $m$) is released from rest at the origin in a uniform electric field $\vec{E} = -E\hat{j}$ and a uniform magnetic field $\vec{B} = -B\hat{k}$.

Intuitively, at $t = 0$ the electron is at rest, so the magnetic force is zero. The electric field pulls the negatively charged electron upward along $+y$. As soon as it gains upward velocity, the magnetic field deflects it sideways toward $+x$. As it curves over and slows down, the cycle repeats, tracing a series of arches called a **cycloid**.

### Step-by-Step Derivation of the Cycloid Motion

At any time $t$, the electron moves in the $xy$-plane with velocity $\vec{u} = u_x\hat{i} + u_y\hat{j}$ (there is no force or initial velocity along $z$). The total Lorentz force is:

$$
\vec{F} = -e(\vec{E} + \vec{u} \times \vec{B}) = -e\left(-E\hat{j} + (u_x\hat{i} + u_y\hat{j}) \times (-B\hat{k})\right) = eE\hat{j} + eB(u_y\hat{i} - u_x\hat{j})
$$

Reading off the $x$ and $y$ components of acceleration gives two coupled equations:

$$
a_x = \frac{du_x}{dt} = \frac{eB}{m}u_y
$$

$$
a_y = \frac{du_y}{dt} = \frac{e}{m}(E - u_x B)
$$

To solve for $u_y$, differentiate the second equation with respect to $t$ and substitute $\frac{du_x}{dt}$ from the first equation:

$$
\frac{d^2 u_y}{dt^2} = -\frac{eB}{m}\frac{du_x}{dt} = -\left(\frac{eB}{m}\right)^2 u_y = -\omega^2 u_y, \qquad \text{where } \omega = \frac{eB}{m}
$$

This is the classic equation of simple harmonic motion! Its general solution is:

$$
u_y(t) = A\sin(\omega t + \delta)
$$

At $t = 0$, the electron is released from rest, so $u_y(0) = 0$ and $u_x(0) = 0$. From the $a_y$ equation at $t = 0$, we have $\left.\frac{du_y}{dt}\right|_{t=0} = \frac{eE}{m}$. Applying these initial conditions gives $\delta = 0$ and $A\omega = \frac{eE}{m} \implies A = \frac{E}{B}$. Therefore:

$$
u_y(t) = \frac{E}{B}\sin(\omega t)
$$

Since $u_y = \frac{dy}{dt}$ and $y(0) = 0$, integrating from $0$ to $t$ gives the $y$-position at any time:

$$
y(t) = \int_0^t \frac{E}{B}\sin(\omega t')\,dt' = \frac{E}{B\omega}(1 - \cos\omega t)
$$

### Maximum $y$-Displacement

The electron reaches its peak height when $u_y = 0$ for the first time after $t = 0$ (meaning its velocity is momentarily perpendicular to $\vec{E}$). This happens when $\sin\omega t = 0$ at $\omega t = \pi$, or $t = \frac{\pi}{\omega} = \frac{\pi m}{eB}$. Substituting $\cos\pi = -1$ into $y(t)$:

$$
y_{\max} = \frac{E}{B\omega}(1 - (-1)) = \frac{2E}{B\omega} = \frac{2Em}{eB^2}
$$

---

## Velocity Selector and J.J. Thomson's $e/m$ Apparatus

If crossed electric and magnetic fields can bend a particle's path, can we tune them so the two forces **cancel out** for one specific speed? Yes and that is the principle behind a **velocity selector** (or Wien filter).

![Crossed electric and magnetic fields acting as a velocity selector](assets/velocity-selector.webp)
*Figure: A velocity selector uses perpendicular electric and magnetic fields so only particles with speed $v = E/B$ pass straight through undeflected.*

In J.J. Thomson's apparatus for measuring the charge-to-mass ratio ($e/m$) of electrons:

1. **Acceleration stage:** Electrons (charge $-e$, mass $m$) are emitted from a cathode $C$ and accelerated toward an anode slit $A$ through a potential difference $\Delta V = V_A - V_C$. The change in potential energy is $\Delta U = -e\Delta V$, so by energy conservation the kinetic energy gained is $\Delta K = -\Delta U = \frac{1}{2}mv^2$. This gives the electron speed:

$$
v = \sqrt{\frac{2e\Delta V}{m}}
$$

2. **Velocity selection stage:** The beam then enters a region with a downward uniform electric field $\vec{E}$ (which pushes electrons upward) and a magnetic field $\vec{B}$ directed into the page (which pushes electrons downward). For the electrons to travel straight through without deflection, the magnitudes of the electric and magnetic forces must be equal:

$$
eE = evB \implies v = \frac{E}{B}
$$

Only particles with speed $v = \frac{E}{B}$ pass undeflected regardless of their mass or charge!

3. **Determining $e/m$:** Equating the two expressions for $v$ and squaring both sides yields Thomson's famous relation:

$$
\frac{E^2}{B^2} = \frac{2e\Delta V}{m} \implies \frac{e}{m} = \frac{E^2}{2(\Delta V)B^2}
$$

By measuring $E$, $\Delta V$, and $B$, Thomson determined $\frac{e}{m}$ (the modern precise value is $1.758820174(71) \times 10^{11}\text{ C/kg}$).

### Example 2: Tuning a Velocity Selector and Measuring $e/m$

In a J.J. Thomson $e/m$ experiment, electrons are accelerated from rest through a potential difference $\Delta V = 2500\text{ V}$ and pass undeflected through crossed fields with $E = 2.0 \times 10^4\text{ V/m}$. What magnetic field $B$ is required if $\frac{e}{m} = 1.76 \times 10^{11}\text{ C/kg}$?

**Idea / Strategy:** First find the speed of the accelerated electrons using energy conservation, then apply the undeflected velocity-selector condition $v = \frac{E}{B}$.

**Step 1:** Calculate the electron speed from the accelerating potential.

$$
v = \sqrt{\frac{2e\Delta V}{m}} = \sqrt{2 \times (1.76 \times 10^{11}\text{ C/kg}) \times (2500\text{ V})} = \sqrt{8.8 \times 10^{14}} \approx 2.97 \times 10^7\text{ m/s}
$$

**Step 2:** Find the magnetic field $B$ needed for zero deflection.

$$
v = \frac{E}{B} \implies B = \frac{E}{v} = \frac{2.0 \times 10^4\text{ V/m}}{2.97 \times 10^7\text{ m/s}} \approx 6.7 \times 10^{-4}\text{ T}
$$

---

## The Cyclotron

How do you accelerate positive ions such as protons, deuterons, or $\alpha$-particles to the huge energies needed for nuclear reactions without building an impossibly long straight accelerator? You fold the path into a spiral using a **cyclotron**.

![Diagram of a cyclotron showing two hollow D-shaped dees in a magnetic field](assets/cyclotron-diagram.webp)
*Figure: Schematic of a cyclotron showing the two hollow dees connected to an alternating electric field between the poles of an electromagnet.*

The cyclotron works on a clever partnership between fields:
- A **perpendicular magnetic field** bends the ions into circular orbits whose time period does *not* depend on their speed.
- A **high-frequency oscillating electric field** gives the ions an energy kick every time they cross the gap between two hollow, D-shaped metal chambers called **dees** ($D_1$ and $D_2$).

Inside the hollow metal dees, the electric field is shielded (zero), so the ions coast in semi-circles under the magnetic field alone. The whole assembly sits in an evacuated metal box (at low pressure, $\sim 10^{-3}\text{ mm}$ of Hg) between the poles of a strong electromagnet $NS$.

### Cyclotron Frequency and Resonance

Inside a dee, the magnetic force provides the centripetal force, giving radius $r = \frac{mv}{qB}$. The time $t$ taken to complete one semi-circle of length $\pi r$ is:

$$
t = \frac{\pi r}{v} = \frac{\pi m}{qB}
$$

Notice that both $r$ and $v$ cancel out! Faster ions travel in larger semi-circles, so they take the exact same time to reach the gap. For the electric field to reverse polarity at the exact moment the ion crosses the gap each half-turn, the time period $T$ of the oscillating electric field must equal $2t$:

$$
T = 2t = \frac{2\pi m}{qB}
$$

The **cyclotron frequency** $\nu$ is therefore:

$$
\nu = \frac{1}{T} = \frac{Bq}{2\pi m}
$$

### Maximum Kinetic Energy

With each gap crossing, the ion gains speed and spirals outward until it reaches the outer rim of the dees at maximum radius $r_0$. At this radius, its maximum speed is $v_{\max} = \frac{qBr_0}{m}$, so the maximum kinetic energy gained by the particle is:

$$
E_{\max} = \frac{1}{2}mv_{\max}^2 = \frac{q^2 B^2}{2m}r_0^2
$$

### Example 3: Designing a Proton Cyclotron

A cyclotron with dees of radius $r_0 = 0.50\text{ m}$ operates in a uniform magnetic field $B = 1.2\text{ T}$ to accelerate protons ($q = 1.6 \times 10^{-19}\text{ C}$, $m = 1.67 \times 10^{-27}\text{ kg}$). Find (a) the required oscillator frequency $\nu$ and (b) the maximum kinetic energy $E_{\max}$ of the emerging protons in joules.

**Idea / Strategy:** Use the resonance condition $\nu = \frac{Bq}{2\pi m}$ for the frequency, and $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$ for the maximum kinetic energy at the outer radius $r_0$.

**Step 1:** Compute the cyclotron frequency $\nu$.

$$
\nu = \frac{Bq}{2\pi m} = \frac{(1.2\text{ T})(1.6 \times 10^{-19}\text{ C})}{2\pi (1.67 \times 10^{-27}\text{ kg})} \approx 1.83 \times 10^7\text{ Hz} = 18.3\text{ MHz}
$$

**Step 2:** Compute the maximum kinetic energy $E_{\max}$.

$$
E_{\max} = \frac{q^2 B^2}{2m}r_0^2 = \frac{(1.6 \times 10^{-19}\text{ C})^2 (1.2\text{ T})^2}{2(1.67 \times 10^{-27}\text{ kg})} (0.50\text{ m})^2 \approx 2.76 \times 10^{-12}\text{ J}
$$

---

## The Hall Effect

When a current-carrying conductor is placed in a magnetic field perpendicular to the direction of the current, a transverse voltage called the **Hall voltage** ($V_H$) develops across the sides of the conductor. This phenomenon is the **Hall effect**, and it allows us to determine both the **sign (nature)** of the charge carriers and their **number density** ($n$).

![Transverse Hall voltage across a current-carrying conductor in a perpendicular magnetic field](assets/hall-effect-diagram.webp)
*Figure: In the Hall effect, a magnetic field perpendicular to the current deflects charge carriers to one face, building up a transverse Hall voltage.*

Consider a flat conducting strip carrying a current $i$ along $+y$, with a magnetic field $\vec{B}$ applied along $+z$. Suppose the charge carriers are free electrons. Since electrons have negative charge, they move with drift velocity $\vec{v}$ *opposite* to the conventional current (along $-y$).

The magnetic force on each electron is:

$$
\vec{F}_m = -e(\vec{v} \times \vec{B})
$$

By the right-hand rule, $\vec{v} \times \vec{B}$ points along $-x$, so $-e(\vec{v} \times \vec{B})$ pushes the electrons toward the $+x$ face (face 2). As electrons pile up on face 2, that face becomes negatively charged while the opposite face (face 1) is left positively charged.

This charge separation creates a transverse Hall electric field $E_H$ (and transverse Hall voltage $V_H = E_H d$ across a strip of width $d$). Charge continues to accumulate until the transverse electric force $eE_H$ balances the magnetic force $evB$:

$$
eE_H = evB \implies E_H = vB \implies V_H = vBd
$$

How does this reveal the carrier sign and number density?

- **Carrier sign:** If the carriers were positive charges moving *with* the current ($+y$), $\vec{v} \times \vec{B}$ would point along $+x$, so positive charge would pile up on face 2 instead reversing the polarity of $V_H$. Measuring which face is positive immediately identifies the sign of the charge carriers.
- **Carrier number density ($n$):** Current is related to drift speed $v$ and cross-sectional area $A$ by $i = ne v A$. Substituting $v = \frac{i}{neA}$ into $V_H = vBd$ gives:

$$
V_H = \frac{iBd}{neA} \implies n = \frac{iBd}{eAV_H}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Total Lorentz Force | $\vec{F} = q(\vec{E} + \vec{v} \times \vec{B})$ | Total electromagnetic force on charge $q$ ($\text{N}$) |
| Cyclotron Angular Frequency | $\omega = \frac{qB}{m}$ | Angular frequency in uniform $B$ ($\text{rad/s}$) |
| Cyclotron Time Period | $T = \frac{2\pi m}{qB}$ | Time for one full revolution ($\text{s}$); half-turn is $\frac{\pi m}{qB}$ |
| Cyclotron Frequency | $\nu = \frac{Bq}{2\pi m}$ | Resonance frequency of dees ($\text{Hz}$) |
| Cyclotron Max Kinetic Energy | $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$ | Max energy at outer dee radius $r_0$ ($\text{J}$) |
| Crossed-Field Peak Displacement | $y_{\max} = \frac{2Em}{eB^2}$ | Max $y$-displacement of electron released from rest ($\text{m}$) |
| Accelerating Potential Speed | $v = \sqrt{\frac{2e\Delta V}{m}}$ | Speed gained across potential $\Delta V$ ($\text{m/s}$) |
| Velocity Selector Condition | $v = \frac{E}{B}$ | Speed for zero deflection in crossed $E$ and $B$ ($\text{m/s}$) |
| Thomson's $e/m$ Relation | $\frac{e}{m} = \frac{E^2}{2(\Delta V)B^2}$ | Specific charge of electron ($\text{C/kg}$) |
| Hall Magnetic Force | $\vec{F}_m = -e(\vec{v} \times \vec{B})$ | Transverse deflecting force on drifting electrons ($\text{N}$) |
| Hall Voltage | $V_H = \frac{iBd}{neA}$ | Transverse emf across strip of width $d$ and area $A$ ($\text{V}$) |

---

## Common Mistakes and JEE Traps

1. **Assuming a magnetic field can change a particle's speed**
   - **Wrong:** "In parallel $\vec{E}$ and $\vec{B}$ fields, both $\vec{E}$ and $\vec{B}$ contribute to increasing the particle's kinetic energy."
   - **Right:** $\vec{F}_m \perp \vec{v}$ always, so the magnetic field does zero work. Only the electric field changes speed and kinetic energy.

2. **Thinking cyclotron frequency depends on speed or radius**
   - **Wrong:** "As a proton spirals outward in a cyclotron and speeds up, the oscillator frequency must increase to stay in sync."
   - **Right:** $T = \frac{2\pi m}{qB}$ and $\nu = \frac{Bq}{2\pi m}$ are independent of both $v$ and $r$, so a fixed-frequency oscillator stays in resonance (non-relativistically).

3. **Confusing the velocity selector condition with particle mass or charge**
   - **Wrong:** "Heavier ions need a larger $E/B$ ratio to pass straight through a velocity selector."
   - **Right:** In $qE = qvB$, the charge $q$ cancels out and mass $m$ never appears only $v = \frac{E}{B}$ matters.

4. **Using conventional current velocity instead of electron drift velocity in the Hall effect**
   - **Wrong:** "Electrons move in the direction of current $i$, so $\vec{F}_m$ pushes them to the same face as positive carriers."
   - **Right:** Electrons drift opposite to conventional current ($\vec{v}$ opposite to $i$) and carry charge $-e$. Both the velocity reversal and the minus sign flip once each so electrons and positive holes deflect to the *same* face, giving opposite polarities of $V_H$.

---

## Quick Check (Try It Yourself)

1. A charged particle of mass $m$ and charge $q$ enters a region of uniform parallel fields $\vec{E} = E_0\hat{i}$ and $\vec{B} = B_0\hat{i}$ with initial velocity $\vec{v}_0 = v_0\hat{j}$. After how much time will its speed be $\sqrt{2}\,v_0$?

<details>
<summary>Show Answer & Explanation</summary>

The magnetic field keeps the perpendicular speed constant at $v_{\perp} = v_0$, while the electric field accelerates the particle along $x$ with $v_x = \frac{qE_0}{m}t$. Setting the total speed equal to $\sqrt{2}\,v_0$:

$$
\sqrt{\left(\frac{qE_0}{m}t\right)^2 + v_0^2} = \sqrt{2}\,v_0 \implies \frac{qE_0}{m}t = v_0 \implies t = \frac{mv_0}{qE_0}
$$

</details>

2. If the magnetic field $B$ in a cyclotron is doubled while keeping the dee radius $r_0$ fixed, by what factor does the maximum kinetic energy $E_{\max}$ of the accelerated ions change?

<details>
<summary>Show Answer & Explanation</summary>

From $E_{\max} = \frac{q^2 B^2}{2m}r_0^2$, the maximum kinetic energy is proportional to $B^2$. Doubling $B$ increases $E_{\max}$ by a factor of $2^2 = 4$.

</details>

3. In a velocity selector with $E = 3.0 \times 10^4\text{ V/m}$ and $B = 0.05\text{ T}$, protons and $\alpha$-particles are both injected at $6.0 \times 10^5\text{ m/s}$. Which particles pass through undeflected?

<details>
<summary>Show Answer & Explanation</summary>

Both pass through undeflected. The undeflected speed condition $v = \frac{E}{B} = \frac{3.0 \times 10^4}{0.05} = 6.0 \times 10^5\text{ m/s}$ is independent of both charge and mass.

</details>

