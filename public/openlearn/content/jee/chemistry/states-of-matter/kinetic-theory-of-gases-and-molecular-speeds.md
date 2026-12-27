# Kinetic Theory of Gases and Molecular Speeds

## Introduction

Why does a balloon stay inflated, and why does its pressure rise when you leave it in the sun? Macroscopic gas laws like Boyle's law, Charles's law, and Avogadro's law describe *what* gases do, but they do not explain *why* they behave that way. The **Kinetic Theory of Gases** bridges that gap by connecting the invisible, chaotic motion of trillions of gas molecules to measurable quantities like pressure, volume, and temperature.

Think of a gas inside a container like a swarm of super-bouncy balls trapped inside a room. Every time a ball hits a wall and bounces back, it gives the wall a tiny push. Multiply that tiny push by billions of molecules hitting the wall every second, and you feel a steady, outward force **gas pressure**.

### Prerequisites

Before diving in, make sure you are comfortable with:
- The ideal gas equation ($PV = nRT$) and absolute temperature in Kelvin ($T(\text{K}) = t(^\circ\text{C}) + 273$).
- Basic mole concept ($n = \frac{N}{N_A} = \frac{w}{M}$, where $N_A = 6.023 \times 10^{23}\text{ mol}^{-1}$).
- Newton's second law in momentum form: force equals the rate of change of momentum ($\text{Force} = \frac{\Delta p}{\Delta t}$).

---

## Kinetic Theory of Gases: Origins and Postulates

The Kinetic Theory of Gases is a theoretical model for an **ideal gas** that correlates experimental laws such as Boyle's law, Charles's law, and Avogadro's law. It was first presented by **Bernoulli in 1738** and further developed in **1860** by **Clausius, Maxwell, Kroning, and Boltzmann**.

The model rests on **seven fundamental postulates**:

1. **Negligible molecular volume:** All gases consist of very small molecules or atoms whose own volume is negligible compared to the total volume of the container.
2. **No intermolecular forces:** There are no attractive or repulsive forces between the gas molecules.
3. **Continuous, gravity-free random motion:** Gas molecules are in a continuous state of random straight-line motion (known as **Brownian motion**) that is unaffected by gravity.
4. **Wall collisions cause pressure:** Due to continuous motion, molecules collide with one another and with the walls of the container. Collisions with the container walls are responsible for the pressure exerted by the gas.
5. **Varying molecular speeds:** Molecules move with different speeds, and the speed of each individual molecule keeps changing as collisions occur.
6. **Perfectly elastic collisions:** Collisions among gas molecules and with the walls are perfectly elastic there is no loss of kinetic energy or momentum during a collision.
7. **Temperature controls kinetic energy:** The average kinetic energy of gas particles depends on **absolute temperature only**.

---

## Derivation of the Kinetic Gas Equation

Let us translate those postulates into mathematics. Instead of tracking trillions of molecules moving at random angles all at once, we start with a single molecule bouncing back and forth between two opposite walls of a cube, and then scale up to $N$ molecules in three dimensions.

### Step 1: Resolve Velocity in Three Dimensions

Consider a cube of side $L$ (so its volume is $V = L^3$) containing $N$ gas molecules, each of mass $m$. Suppose a molecule moves with speed $u$. Its velocity can be resolved into three perpendicular components $u_x$, $u_y$, and $u_z$ along the $x$, $y$, and $z$ axes such that:

$$
u^2 = u_x^2 + u_y^2 + u_z^2
$$

### Step 2: Change in Momentum for One Collision

Consider the motion of one molecule along the $x$-axis only, moving toward face $B$ with velocity $u_x$. Because the collision with the wall is perfectly elastic, it rebounds toward the opposite face $A$ with velocity $-u_x$ (its direction reverses, while its speed remains unchanged):

- Momentum before collision on face $B$: $p_{\text{initial}} = m u_x$
- Momentum after collision on face $B$: $p_{\text{final}} = -m u_x$

The magnitude of the change in momentum due to one collision on face $B$ is:

$$
\Delta p_x = m u_x - (-m u_x) = 2 m u_x
$$

### Step 3: Collision Rate and Force on One Wall

To strike face $B$ again, the molecule must travel to face $A$ (distance $L$) and return to face $B$ (distance $L$), covering a total distance of $2L$. The time taken between two successive collisions on face $B$ is:

$$
\Delta t = \frac{2L}{u_x}
$$

Therefore, the number of collisions per second on face $B$ along the $x$-axis is $\frac{u_x}{2L}$, and the rate of change of momentum (the force exerted by this single molecule on face $B$) is:

$$
f_x = \frac{\Delta p_x}{\Delta t} = 2 m u_x \times \left(\frac{u_x}{2L}\right) = \frac{m u_x^2}{L}
$$

Summing over all $N$ molecules with $x$-velocity components $u_{x1}, u_{x2}, \dots, u_{xN}$, the net force on the wall along the $x$-axis is:

$$
F_x = \frac{m u_{x1}^2}{L} + \frac{m u_{x2}^2}{L} + \dots + \frac{m u_{xN}^2}{L} = \frac{m}{L} \sum u_x^2
$$

### Step 4: Pressure and the Root Mean Square Speed

The area of face $B$ is $L^2$. Dividing the force $F_x$ by the area $L^2$ gives the pressure $P$:

$$
P = \frac{F_x}{L^2} = \frac{m \sum u_x^2}{L^3} = \frac{m \sum u_x^2}{V}
$$

Rearranging gives:

$$
PV = m \sum u_x^2
$$

Because molecular motion is completely random in all directions, the average squared speeds along all three axes are equal:

$$
\sum u_x^2 = \sum u_y^2 = \sum u_z^2
$$

Since $\sum u_x^2 + \sum u_y^2 + \sum u_z^2 = \sum u^2$, we have $\sum u_x^2 = \frac{1}{3} \sum u^2$. Substituting this into $PV = m \sum u_x^2$:

$$
PV = \frac{1}{3} m \sum u^2 = \frac{1}{3} m \left(\frac{u_1^2 + u_2^2 + \dots + u_N^2}{N}\right) N
$$

Defining the **root mean square speed** as $u_{\text{rms}} = \sqrt{\frac{u_1^2 + u_2^2 + \dots + u_N^2}{N}}$, we obtain the **Kinetic Gas Equation**:

$$
PV = \frac{1}{3} m N u_{\text{rms}}^2
$$

---

## Translational Kinetic Energy and Maxwell's Generalisation

The kinetic gas equation directly reveals how temperature measures molecular kinetic energy.

### Total Translational Kinetic Energy

The total translational kinetic energy ($\text{KE}$) of all $N$ molecules is the sum of their individual kinetic energies:

$$
\text{Total KE} = \frac{1}{2} m u_1^2 + \frac{1}{2} m u_2^2 + \dots + \frac{1}{2} m u_N^2 = \frac{1}{2} m \sum u^2 = \frac{1}{2} m N u_{\text{rms}}^2
$$

From the kinetic gas equation, $m N u_{\text{rms}}^2 = 3PV$. Substituting this in, and using the ideal gas law $PV = nRT$:

$$
\text{Total KE} = \frac{3}{2} PV = \frac{3}{2} nRT
$$

### Average Molar and Per-Molecule Kinetic Energy

Dividing the total kinetic energy by the number of moles $n$ gives the **average translational kinetic energy per mole**:

$$
(\text{KE})_{\text{per mol}} = \frac{3}{2} RT
$$

Dividing the molar kinetic energy by Avogadro's number $N_A$ gives the **average translational kinetic energy per molecule**:

$$
(\text{KE})_{\text{per molecule}} = \frac{3}{2} \left(\frac{R}{N_A}\right) T = \frac{3}{2} kT
$$

Here, $k$ is **Boltzmann's constant**:

$$
k = \frac{R}{N_A} = \frac{8.314\text{ J mol}^{-1}\text{K}^{-1}}{6.02 \times 10^{23}\text{ mol}^{-1}} = 1.3806 \times 10^{-23}\text{ J K}^{-1}
$$

Notice what is missing from both formulas: molar mass $M$, pressure $P$, and volume $V$. Both $(\text{KE})_{\text{per molecule}}$ and $(\text{KE})_{\text{per mol}}$ depend **only on absolute temperature** and **not on the nature of the gas**. This conclusion is known as **Maxwell's Generalisation**.

---

## Molecular Speeds: $u_{\text{rms}}$, $u_{\text{av}}$, and $u_{\text{mp}}$

Because gas molecules constantly collide and exchange energy, they do not all travel at the same speed. To describe the gas as a whole, we use three characteristic speeds.

### Root Mean Square Speed ($u_{\text{rms}}$)

From $PV = \frac{1}{3} m N u_{\text{rms}}^2$, noting that $mN$ is the total mass of the gas and density $d = \frac{mN}{V}$, while for $1\text{ mol}$ ($n = 1$), $PV = RT$ and $mN = M$ (molar mass in $\text{kg mol}^{-1}$):

$$
u_{\text{rms}} = \sqrt{\frac{u_1^2 + u_2^2 + \dots + u_N^2}{N}} = \sqrt{\frac{3PV}{mN}} = \sqrt{\frac{3P}{d}} = \sqrt{\frac{3RT}{M}}
$$

### Average (Mean) Speed ($u_{\text{av}}$)

The arithmetic mean of the speeds of all $N$ molecules is the average speed:

$$
u_{\text{av}} = \frac{u_1 + u_2 + \dots + u_N}{N} = \sqrt{\frac{8RT}{\pi M}}
$$

### Most Probable Speed ($u_{\text{mp}}$)

The speed possessed by the **maximum fraction of molecules** in a gas sample at a given temperature is the most probable speed:

$$
u_{\text{mp}} = \sqrt{\frac{2RT}{M}}
$$

### Comparing the Three Speeds

At the same temperature and for the same gas (same $M$), the three speeds always follow a fixed ratio:

$$
u_{\text{rms}} : u_{\text{av}} : u_{\text{mp}} = \sqrt{\frac{3RT}{M}} : \sqrt{\frac{8RT}{\pi M}} : \sqrt{\frac{2RT}{M}} = \sqrt{3} : \sqrt{\frac{8}{\pi}} : \sqrt{2}
$$

Evaluating the square roots numerically gives two handy forms of the ratio:

$$
u_{\text{rms}} : u_{\text{av}} : u_{\text{mp}} = 1.22 : 1.13 : 1.00 = 1.00 : 0.92 : 0.816
$$

Thus, for any ideal gas at any temperature:

$$
u_{\text{rms}} > u_{\text{av}} > u_{\text{mp}}
$$

---

## Maxwell-Boltzmann Distribution of Molecular Speeds

Although individual molecular speeds change every instant due to collisions, the overall *distribution* of speeds in a gas sample stays constant at a fixed temperature. Based on probability considerations, Maxwell and Boltzmann derived the **Maxwell-Boltzmann distribution equation**:

![Maxwell-Boltzmann speed distribution curves at different temperatures showing most probable, average, and rms speeds](content/jee/chemistry/chemical-kinetics/assets/maxwell-boltzmann-temp.webp)
*Figure: Maxwell-Boltzmann speed distribution at increasing temperatures, illustrating how the peak shifts right and flattens while preserving the ordering of most probable, average, and root mean square speeds.*

$$
dN = 4\pi N \left(\frac{M}{2\pi RT}\right)^{3/2} e^{-Mu^2/(2RT)} u^2\, du = 4\pi N \left(\frac{m}{2\pi kT}\right)^{3/2} e^{-mu^2/(2kT)} u^2\, du
$$

Here:
- $dN$ is the number of molecules having speeds between $u$ and $u + du$.
- $N$ is the total number of molecules.
- $M$ is the molar mass of the gas in $\text{kg mol}^{-1}$ (and $m$ is the mass of one molecule in $\text{kg}$).
- $du$ is the small speed interval.

Dividing both sides by $N$ gives the **fraction of molecules** having speeds between $u$ and $u + du$:

$$
\frac{dN}{N} = 4\pi \left(\frac{M}{2\pi RT}\right)^{3/2} e^{-Mu^2/(2RT)} u^2\, du
$$

The **Maxwell distribution function**, $\frac{1}{N}\left(\frac{dN}{du}\right)$, represents the fraction of molecules per unit speed interval around speed $u$. For a gas of given molar mass $M$, this fraction depends only on temperature $T$.

### Properties of the Maxwell-Boltzmann Curve

1. **Area under the curve:** The area under the curve of $\frac{1}{N}\left(\frac{dN}{du}\right)$ versus $u$ between speeds $u_1$ and $u_2$ gives the total fraction of molecules with speeds in that range:

$$
\text{Area between } u_1 \text{ and } u_2 = \int_{u_1}^{u_2} \frac{1}{du}\left(\frac{dN}{N}\right) du = \int_{u_1}^{u_2} \frac{dN}{N}
$$

2. **Total area is unity:** Because all molecules must have some speed between $0$ and $\infty$, the total area under the curve is constant and equal to **$1$** at all temperatures.
3. **Why the curve is asymmetric:** Very few molecules have either extremely low speeds or extremely high speeds. Near the origin ($u$ small), $e^{-Mu^2/(2RT)} \approx 1$, so the $u^2$ factor dominates and the curve rises parabolically. At high $u$, the exponential factor $e^{-Mu^2/(2RT)}$ dominates and causes the curve to drop rapidly. Balancing these two opposing factors produces a single peak at $u_{\text{mp}}$, followed by $u_{\text{av}}$ and $u_{\text{rms}}$ to the right of the peak.

### Effect of Temperature ($T_2 > T_1$)

When a gas is heated from $T_1$ to a higher temperature $T_2$:
- Since $u_{\text{mp}} = \sqrt{\frac{2RT}{M}}$, the peak shifts to a **higher speed** ($u_{\text{mp}}$ increases).
- Because the total area under the curve must remain equal to $1$, as the curve shifts right and **broadens**, the **peak height decreases** (the fraction of molecules at $u_{\text{mp}}$ drops).
- Overall, the fraction of molecules in the low-speed range decreases, while the fraction in the high-speed range increases.

### Effect of Molar Mass on the Distribution

At the same temperature, compare three gases with molar masses $M_1 > M_2 > M_3$:
- The lighter gas ($M_3$) has the **highest** most probable speed ($u_{\text{mp},3} > u_{\text{mp},2} > u_{\text{mp},1}$) and the **broadest** distribution.
- The heavier gas ($M_1$) has a lower $u_{\text{mp}}$, but a **higher peak fraction** of molecules moving near $u_{\text{mp}}$.
- In short, the effects of $M$ and $T$ on the distribution shape are opposite.

![Maxwell-Boltzmann speed distribution curves comparing gases of different molar masses](assets/maxwell-boltzmann-mass.webp)
*Figure: Maxwell-Boltzmann speed distributions for gases of different molar masses at a fixed temperature: lighter gases spread toward higher speeds while heavier gases show narrower, taller peaks.*

---

## Molecular Collision Parameters

In the kinetic theory model above, we treated molecules as point masses. To describe how often molecules actually bump into each other and how far they travel between collisions, we model molecules as **rigid spheres** of fixed size and shape.

### Collision Diameter ($\sigma$)

The **collision diameter ($\sigma$)** is the closest distance between the centres of two molecules taking part in a collision. If molecule $A$ has radius $r_A$ and molecule $B$ has radius $r_B$:

$$
\sigma = r_A + r_B
$$

For identical molecules ($r_A = r_B = r$), $\sigma = 2r$ (the molecular diameter).

### Collision Number ($Z_1$) and Collision Frequency ($Z_{11}$, $Z_{12}$)

Let $N^* = \frac{N}{V} = \frac{P}{kT}$ be the **number density** (number of molecules per unit volume).

- **Collision number ($Z_1$):** The number of collisions made by a *single* molecule with other molecules per unit time:

$$
Z_1 = \sqrt{2}\pi\sigma^2 u_{\text{av}} N^*
$$

- **Collision frequency for like molecules ($Z_{11}$):** The total number of bimolecular collisions taking place per unit time per unit volume. Multiplying $Z_1$ by $N^*$ counts every collision twice (once for each partner), so we divide by $2$:

$$
Z_{11} = \frac{1}{2} Z_1 N^* = \frac{1}{\sqrt{2}}\pi\sigma^2 u_{\text{av}} (N^*)^2
$$

- **Collision frequency for unlike molecules ($Z_{12}$):** For collisions between two different gases $1$ and $2$ with number densities $N_1^*$ and $N_2^*$:

$$
Z_{12} = \pi \sigma_{12}^2 N_1^* N_2^* \sqrt{\frac{8kT}{\pi \mu}}
$$

Here, $\sigma_{12} = \frac{\sigma_1 + \sigma_2}{2}$ is the average collision diameter, and $\mu = \frac{m_1 m_2}{m_1 + m_2}$ is the **reduced mass** (where $m_1$ and $m_2$ are the masses of single molecules of gases $1$ and $2$).

### Mean Free Path ($\lambda$)

The **mean free path ($\lambda$)** is the average distance travelled by a molecule between two successive collisions:

![Diagram showing a gas molecule travelling in straight segments between successive collisions](assets/mean-free-path.webp)
*Figure: Schematic of a gas molecule's zig-zag path between successive collisions; the average length of these straight segments is the mean free path.*

$$
\lambda = \frac{\text{Distance travelled per unit time}}{\text{Number of collisions per unit time}} = \frac{u_{\text{av}}}{Z_1} = \frac{u_{\text{av}}}{\sqrt{2}\pi\sigma^2 u_{\text{av}} N^*} = \frac{1}{\sqrt{2}\pi\sigma^2 N^*}
$$

Since $N^* = \frac{P}{kT}$, we can also write $\lambda = \frac{kT}{\sqrt{2}\pi\sigma^2 P}$. At constant temperature, increasing pressure crowds molecules closer together and *decreases* $\lambda$.

### Wall Collision Frequency ($Z_w$) and Rate of Effusion ($r_{\text{eff}}$)

- **Wall collision frequency ($Z_w$):** The total number of molecules colliding with the container wall per unit area per unit time:

$$
Z_w = \frac{1}{4} N^* u_{\text{av}} = \frac{P N_A}{\sqrt{2\pi M R T}}
$$

- **Rate of effusion ($r_{\text{eff}}$):** If the container has a tiny orifice of cross-sectional area $A$, every molecule that strikes area $A$ escapes. Thus, the number of molecules effusing out per unit time is:

$$
r_{\text{eff}} = Z_w A = \frac{P N_A A}{\sqrt{2\pi M R T}}
$$

---

## Progressive Worked Examples

### Example 1: Pressure, Total Kinetic Energy, and Temperature of $10^{23}$ Molecules

Calculate the pressure exerted by $10^{23}$ gas molecules, each of mass $10^{-25}\text{ kg}$, in a container of volume $1 \times 10^{-3}\text{ m}^3$ having a root mean square velocity of $10^3\text{ m s}^{-1}$. Also calculate the total kinetic energy and temperature of the gas.

**Idea / Strategy:** Use the kinetic gas equation $PV = \frac{1}{3}m N u_{\text{rms}}^2$ directly to find $P$, then compute total kinetic energy from $\frac{1}{2} m N u_{\text{rms}}^2$, and finally equate total KE to $\frac{3}{2} nRT$ to find $T$.

**Step 1: Calculate pressure $P$**

$$
P = \frac{1}{3} \frac{m N u_{\text{rms}}^2}{V} = \frac{1 \times 10^{-25}\text{ kg} \times 10^{23} \times (10^3\text{ m s}^{-1})^2}{3 \times 10^{-3}\text{ m}^3} = 3.33 \times 10^6\text{ N m}^{-2}
$$

**Step 2: Calculate total kinetic energy**

$$
\text{Total KE} = \left(\frac{1}{2} m u_{\text{rms}}^2\right) \times N = \frac{1}{2} \times 10^{-25} \times (10^3)^2 \times 10^{23} = 0.5 \times 10^4\text{ J}
$$

**Step 3: Calculate temperature $T$**

First find the number of moles $n = \frac{N}{N_A} = \frac{10^{23}}{6.023 \times 10^{23}}\text{ mol}$. Using $\text{Total KE} = \frac{3}{2} nRT$:

$$
0.5 \times 10^4 = \frac{3}{2} \times \left(\frac{10^{23}}{6.023 \times 10^{23}}\right) \times 8.314 \times T
$$

$$
T = \frac{0.5 \times 10^4 \times 2 \times 6.023}{3 \times 8.314} = 2415\text{ K}
$$

---

### Example 2: Comparing Two Flasks ($\text{H}_2$ vs $\text{CH}_4$)

Two flasks $A$ and $B$ have equal volume. Flask $A$ is maintained at $300\text{ K}$ and contains $\text{H}_2$ gas, while flask $B$ is maintained at $600\text{ K}$ and contains an equal mass $m$ of $\text{CH}_4$ gas. Assuming ideal behaviour for both gases, find which flask has the greater:
1. Number of moles
2. Pressure
3. Average speed ($u_{\text{av}}$)
4. Mean free path ($\lambda$, taking collision diameters of $\text{H}_2$ and $\text{CH}_4$ as equal)
5. Molar kinetic energy
6. Total kinetic energy
7. Collision number ($Z_1$) and collision frequency ($Z_{11}$)

**Idea / Strategy:** Express each property as a ratio between flask $A$ ($\text{H}_2$, $M_A = 2$, $T_A = 300\text{ K}$) and flask $B$ ($\text{CH}_4$, $M_B = 16$, $T_B = 600\text{ K}$), cancelling common constants like $V$, $R$, and $\sigma$.

**1. Number of moles ($n$)**

$$
n_{\text{H}_2} = \frac{m}{2}, \qquad n_{\text{CH}_4} = \frac{m}{16}
$$

Therefore, $\frac{n_A}{n_B} = 8$, so **flask $A$ ($\text{H}_2$) contains more moles** (and more molecules).

**2. Pressure ($P$)**

Using $PV = nRT$ with equal $V$:

$$
\frac{P_A}{P_B} = \frac{n_A T_A}{n_B T_B} = \frac{m/2}{m/16} \times \frac{300}{600} = 8 \times \frac{1}{2} = 4
$$

Therefore, **pressure in flask $A$ ($\text{H}_2$) is greater**.

**3. Average speed ($u_{\text{av}}$)**

Using $u_{\text{av}} = \sqrt{\frac{8RT}{\pi M}}$:

$$
\frac{(u_{\text{av}})_A}{(u_{\text{av}})_B} = \sqrt{\frac{T_A}{T_B} \times \frac{M_B}{M_A}} = \sqrt{\frac{300}{600} \times \frac{16}{2}} = \sqrt{4} = 2
$$

Therefore, **$u_{\text{av}}$ of $\text{H}_2$ in flask $A$ is greater**.

**4. Mean free path ($\lambda$)**

Using $\lambda = \frac{1}{\sqrt{2}\pi\sigma^2 N^*} = \frac{kT}{\sqrt{2}\pi\sigma^2 P}$ (with equal $\sigma$):

$$
\frac{\lambda_A}{\lambda_B} = \frac{T_A}{T_B} \times \frac{P_B}{P_A} = \frac{300}{600} \times \frac{1}{4} = \frac{1}{8}
$$

Therefore, **$\lambda_B > \lambda_A$** (flask $B$ has the greater mean free path).

**5. Molar kinetic energy**

Since $(\text{KE})_{\text{molar}} = \frac{3}{2} RT$ depends only on $T$, and $T_B (600\text{ K}) > T_A (300\text{ K})$, **molar kinetic energy of $\text{CH}_4$ in flask $B$ is greater**.

**6. Total kinetic energy**

Using $(\text{KE})_{\text{total}} = \frac{3}{2} nRT$:

$$
\frac{(\text{KE})_{T,A}}{(\text{KE})_{T,B}} = \frac{n_A T_A}{n_B T_B} = \frac{(m/2) \times 300}{(m/16) \times 600} = 8 \times \frac{1}{2} = 4
$$

Therefore, **total kinetic energy in flask $A$ is greater**.

**7. Collision number ($Z_1$) and collision frequency ($Z_{11}$)**

Since $N^* = \frac{N}{V}$ and $V$ is equal, $\frac{N_A^*}{N_B^*} = \frac{N_A}{N_B} = \frac{n_A}{n_B} = 8$.

For $Z_1 = \sqrt{2}\pi\sigma^2 u_{\text{av}} N^*$:

$$
\frac{(Z_1)_A}{(Z_1)_B} = \frac{(u_{\text{av}})_A}{(u_{\text{av}})_B} \times \frac{N_A^*}{N_B^*} = 2 \times 8 = 16
$$

So **$(Z_1)_A > (Z_1)_B$**.

For $Z_{11} = \frac{1}{\sqrt{2}}\pi\sigma^2 u_{\text{av}} (N^*)^2$:

$$
\frac{(Z_{11})_A}{(Z_{11})_B} = \frac{(u_{\text{av}})_A}{(u_{\text{av}})_B} \times \left(\frac{N_A^*}{N_B^*}\right)^2 = 2 \times 8^2 = 128
$$

So **$(Z_{11})_A > (Z_{11})_B$**.

---

### Example 3: Collision Parameters of Oxygen ($\text{O}_2$)

Calculate the mean free path ($\lambda$), collision number ($Z_1$), and collision frequency ($Z_{11}$) for oxygen ($\text{O}_2$) at $298\text{ K}$ and $10^{-3}\text{ mm Hg}$, given $\sigma = 3.61 \times 10^{-8}\text{ cm}$.

**Idea / Strategy:** Convert all quantities into SI units first ($P$ in $\text{Pa}$, $\sigma$ in $\text{m}$, $M$ in $\text{kg mol}^{-1}$), then compute $N^*$, $u_{\text{av}}$, $Z_1$, $Z_{11}$, and $\lambda$ in order.

**Step 1: Convert to SI units and find number density $N^*$**

- $P = \frac{10^{-3}}{760}\text{ atm} = \frac{10^{-3} \times 101325}{760}\text{ Pa}$
- $\sigma = 3.61 \times 10^{-8}\text{ cm} = 3.61 \times 10^{-10}\text{ m}$
- $M = 32 \times 10^{-3}\text{ kg mol}^{-1}$

$$
N^* = \frac{P}{kT} = \frac{10^{-3} \times 101325}{760 \times 1.38 \times 10^{-23} \times 298} = 0.324 \times 10^{20}\text{ m}^{-3}
$$

**Step 2: Calculate average speed $u_{\text{av}}$**

$$
u_{\text{av}} = \sqrt{\frac{8RT}{\pi M}} = \sqrt{\frac{8 \times 8.314 \times 298}{3.14 \times 32 \times 10^{-3}}} = 444.138\text{ m s}^{-1}
$$

**Step 3: Calculate $Z_1$, $Z_{11}$, and $\lambda$**

$$
Z_1 = \sqrt{2}\pi\sigma^2 u_{\text{av}} N^* = \sqrt{2} \times 3.14 \times (3.61 \times 10^{-10})^2 \times 444.138 \times 0.324 \times 10^{20} = 8.326 \times 10^3\text{ s}^{-1}
$$

$$
Z_{11} = \frac{1}{2} Z_1 N^* = \frac{1}{2} \times (8.326 \times 10^3\text{ s}^{-1}) \times (0.324 \times 10^{20}\text{ m}^{-3}) = 13.488 \times 10^{22}\text{ m}^{-3}\text{s}^{-1}
$$

$$
\lambda = \frac{u_{\text{av}}}{Z_1} = \frac{444.138\text{ m s}^{-1}}{8.326 \times 10^3\text{ s}^{-1}} = 5.334 \times 10^{-2}\text{ m}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Kinetic gas equation | $PV = \frac{1}{3}m N u_{\text{rms}}^2$ | $m$: mass of 1 molecule ($\text{kg}$), $N$: number of molecules |
| Total translational KE | $\text{KE} = \frac{3}{2}PV = \frac{3}{2}nRT$ | Total translational energy of $n$ moles ($\text{J}$) |
| Average molar KE | $(\text{KE})_{\text{mol}} = \frac{3}{2}RT$ | Depends only on $T$ ($\text{J mol}^{-1}$) |
| Average molecular KE | $(\text{KE})_{\text{molecule}} = \frac{3}{2}kT$ | $k = R/N_A = 1.3806 \times 10^{-23}\text{ J K}^{-1}$ |
| Root mean square speed | $u_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3P}{d}} = \sqrt{\frac{3PV}{mN}}$ | $M$ in $\text{kg mol}^{-1}$, $d$ in $\text{kg m}^{-3}$ ($\text{m s}^{-1}$) |
| Average speed | $u_{\text{av}} = \sqrt{\frac{8RT}{\pi M}}$ | Mean molecular speed ($\text{m s}^{-1}$) |
| Most probable speed | $u_{\text{mp}} = \sqrt{\frac{2RT}{M}}$ | Speed at peak of Maxwell curve ($\text{m s}^{-1}$) |
| Speed ratio | $u_{\text{rms}} : u_{\text{av}} : u_{\text{mp}} = \sqrt{3} : \sqrt{8/\pi} : \sqrt{2}$ | $1.22 : 1.13 : 1.00$ or $1.00 : 0.92 : 0.816$ |
| Collision diameter | $\sigma = r_A + r_B$ | Closest centre-to-centre distance ($\text{m}$) |
| Collision number | $Z_1 = \sqrt{2}\pi\sigma^2 u_{\text{av}} N^*$ | Collisions per molecule per second ($\text{s}^{-1}$) |
| Like collision frequency | $Z_{11} = \frac{1}{2}Z_1 N^* = \frac{1}{\sqrt{2}}\pi\sigma^2 u_{\text{av}} (N^*)^2$ | Total collisions per unit volume per second ($\text{m}^{-3}\text{s}^{-1}$) |
| Unlike collision frequency | $Z_{12} = \pi\sigma_{12}^2 N_1^* N_2^* \sqrt{\frac{8kT}{\pi\mu}}$ | $\sigma_{12} = \frac{\sigma_1 + \sigma_2}{2}$, $\mu = \frac{m_1 m_2}{m_1 + m_2}$ |
| Mean free path | $\lambda = \frac{1}{\sqrt{2}\pi\sigma^2 N^*} = \frac{kT}{\sqrt{2}\pi\sigma^2 P}$ | Average distance between collisions ($\text{m}$) |
| Wall collision frequency | $Z_w = \frac{1}{4} N^* u_{\text{av}} = \frac{P N_A}{\sqrt{2\pi M R T}}$ | Wall hits per unit area per second ($\text{m}^{-2}\text{s}^{-1}$) |
| Rate of effusion | $r_{\text{eff}} = Z_w A = \frac{P N_A A}{\sqrt{2\pi M R T}}$ | Molecules escaping through area $A$ per second ($\text{s}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Using molar mass in $\text{g mol}^{-1}$ instead of $\text{kg mol}^{-1}$ in SI speed formulas**
   - **Wrong:** Plugging $M = 32$ for $\text{O}_2$ into $u_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ with $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$.
   - **Right:** Since $\text{J} = \text{kg m}^2\text{s}^{-2}$, you must convert $M$ to $\text{kg mol}^{-1}$ ($M = 32 \times 10^{-3}\text{ kg mol}^{-1}$) so that $u_{\text{rms}}$ comes out in $\text{m s}^{-1}$.

2. **Confusing molar KE with total KE when comparing different gases**
   - **Wrong:** Assuming two flasks at different temperatures or different mole counts have the same total KE, or that heavier molecules have greater molar KE.
   - **Right:** **Molar KE** ($\frac{3}{2}RT$) depends *only* on $T$ (Maxwell's Generalisation), whereas **Total KE** ($\frac{3}{2}nRT$) depends on *both* $n$ and $T$.

3. **Thinking the peak of the Maxwell-Boltzmann curve rises when temperature increases**
   - **Wrong:** Drawing the higher-temperature ($T_2 > T_1$) curve taller as well as shifted to the right.
   - **Right:** Because the total area under the curve is always $1$, shifting the curve right and broadening it forces the peak height at $u_{\text{mp}}$ to **decrease**.

4. **Forgetting the factor of $\frac{1}{2}$ in $Z_{11}$**
   - **Wrong:** Writing $Z_{11} = Z_1 N^* = \sqrt{2}\pi\sigma^2 u_{\text{av}} (N^*)^2$.
   - **Right:** Each collision involves two molecules, so $Z_{11} = \frac{1}{2} Z_1 N^* = \frac{1}{\sqrt{2}}\pi\sigma^2 u_{\text{av}} (N^*)^2$.

---

## Quick Check (Try It Yourself)

1. Four gas particles have speeds $2, 3, 4,$ and $5\text{ cm s}^{-1}$. Find their average speed ($u_{\text{av}}$) and root mean square speed ($u_{\text{rms}}$).

<details>
<summary>Show Answer & Explanation</summary>

Using the definitions of average speed and root mean square speed:

$$u_{\text{av}} = \frac{2 + 3 + 4 + 5}{4} = 3.5\text{ cm s}^{-1}$$

$$u_{\text{rms}} = \sqrt{\frac{2^2 + 3^2 + 4^2 + 5^2}{4}} = \sqrt{\frac{4 + 9 + 16 + 25}{4}} = \frac{\sqrt{54}}{2}\text{ cm s}^{-1}$$

Notice that $u_{\text{rms}} \approx 3.67\text{ cm s}^{-1} > u_{\text{av}} = 3.5\text{ cm s}^{-1}$, as expected.

</details>

2. At what temperature does the average speed of a $\text{CH}_4(\text{g})$ molecule equal the average speed of an $\text{O}_2$ molecule at $300\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

Set $(u_{\text{av}})_{\text{CH}_4} = (u_{\text{av}})_{\text{O}_2}$:

$$\sqrt{\frac{8RT}{\pi \times 16}} = \sqrt{\frac{8R \times 300}{\pi \times 32}}$$

Squaring both sides and cancelling $\frac{8R}{\pi}$:

$$\frac{T}{16} = \frac{300}{32} \implies T = 150\text{ K}$$

</details>

3. What is the temperature at which $u_{\text{rms}}$ of $\text{He}$ becomes equal to $u_{\text{mp}}$ of $\text{CH}_4$ at $500\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

Set $(u_{\text{rms}})_{\text{He}} = (u_{\text{mp}})_{\text{CH}_4}$:

$$\sqrt{\frac{3RT}{M_{\text{He}}}} = \sqrt{\frac{2R \times 500}{M_{\text{CH}_4}}}$$

Substitute $M_{\text{He}} = 4$ and $M_{\text{CH}_4} = 16$:

$$\frac{3T}{4} = \frac{2 \times 500}{16} \implies T = \frac{250}{3}\text{ K}$$

</details>

