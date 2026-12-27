## Introduction

Imagine heating water in an open pot on a stove versus heating water in a sealed, rigid pressure cooker. In the open pot, steam pushes back the surrounding air as it escapes, doing mechanical work against atmospheric pressure. In the rigid pressure cooker, the volume cannot change, so all the heat you supply goes directly into raising the internal energy of the water and steam. Why does the same amount of heat produce different outcomes depending on how the container is constrained?

The **First Law of Thermodynamics** answers this question by tracking energy conservation across two distinct transfer pathways **heat** ($q$) and **work** ($w$) and connecting them to two fundamental state functions: **internal energy** ($U$ or $E$) and **enthalpy** ($H$). Understanding how these quantities relate to one another is essential for analyzing everything from combustion engines and industrial chemical reactors to calorimetry experiments in the laboratory.

Before diving in, make sure you are comfortable with basic thermodynamic vocabulary: **system** and **surroundings**, **state functions** (properties like $P$, $V$, $T$ that depend only on the current state) versus **path functions** (quantities like $q$ and $w$ that depend on how the change is carried out), and the **ideal gas law** ($PV = nRT$).

---

## Work ($w$) and Sign Conventions

### Mechanical ($PV$) Work vs. Non-Mechanical Work

When you compress a bicycle pump, your hand pushes the piston inward and changes the boundary of the air inside. Thermodynamically, **work** ($w$) is defined as the form of energy transfer that appears when there is a change in the boundary of the system. This boundary-changing work is called **mechanical work** or **$PV$ work**.

Not all work involves a moving piston or changing volume. Energy can also be transferred across a system's boundary through **non-mechanical work**, such as **electrical work** (for instance, driving a current through a circuit or an electrochemical cell). In this lesson, we focus primarily on mechanical ($PV$) work.

Three key properties characterize work:
1. Work is **not a thermodynamic property** of the system it is a **path function** (denoted by the lowercase letter $w$) whose value depends on how the process is carried out.
2. Work **depends on the quantity of the system** (it is proportional to the amount of substance).
3. Work requires a **sign convention** to distinguish energy entering the system from energy leaving it.

### Sign Convention: Physics vs. Chemistry

Students often get tripped up because physics and chemistry adopt opposite reference frames for work. Both disciplines follow the rule that work done *by the chosen reference* is positive:

- **In Physics**, the **gas (internal agent)** is the reference. Therefore, work done **by the system** (expansion) is **positive**, and work is calculated from the pressure exerted by the system.
- **In Chemistry (IUPAC convention)**, the **external agent** is the reference. Therefore, work done **on the system** by the external agent (compression) is **positive**, and work is calculated from the external opposing pressure $P_{\text{ext}}$.

| Feature | Physics Convention | Chemistry (IUPAC) Convention |
| :--- | :--- | :--- |
| Reference frame | System (gas / internal agent) | External agent (surroundings) |
| Work done **by** system (expansion, $dV > 0$) | Positive ($W > 0$) | Negative ($w < 0$) |
| Work done **on** system (compression, $dV < 0$) | Negative ($W < 0$) | Positive ($w > 0$) |
| Integral formula | $W = +\int_{V_1}^{V_2} P\,dV$ | $w = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV$ |

### Deriving Mechanical ($PV$) Work

Consider a gas enclosed in a cylinder fitted with a frictionless piston of cross-sectional area $A$. Suppose the gas expands from an initial volume $V_1$ to a final volume $V_2$, displacing the piston by a distance $\ell$ against an opposing pressure $P$.

From mechanics, work is force times displacement:

$$
W = F \ell
$$

Since pressure is force per unit area ($P = F/A$), the force acting on the piston is $F = P A$. Substituting this into the work expression gives:

$$
W = P A \ell
$$

Because the cross-sectional area multiplied by the piston displacement equals the change in volume, $A \ell = V_2 - V_1 = \Delta V$, the magnitude of mechanical work is:

$$
W = P(V_2 - V_1) = P\Delta V
$$

Applying the **chemistry (IUPAC) sign convention** where expansion ($\Delta V > 0$) represents energy leaving the system as work done *by* the gas we include a negative sign and write the general differential and integral forms in terms of the external pressure $P_{\text{ext}}$:

$$
dw = -P_{\text{ext}}\,dV \implies w = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV
$$

### Units of Heat and Work

Because both heat and work are forms of energy transfer, they share the same units. In chemical thermodynamics, you will frequently convert between joules ($\text{J}$), calories ($\text{cal}$), ergs ($\text{erg}$), and litre-atmospheres ($\text{L-atm}$):

$$
1\text{ N m} = 1\text{ J} = 10^7\text{ erg} = 0.239\text{ cal}
$$

$$
1\text{ cal} = 4.184\text{ J} \approx 4.2\text{ J}
$$

$$
1\text{ L-atm} = 101.3\text{ J} = 24.206\text{ cal} = 101.3 \times 10^7\text{ erg}
$$

Notice the size ordering of these energy units:

$$
1\text{ L-atm} > 1\text{ cal} > 1\text{ J} > 1\text{ erg}
$$

---

## Internal Energy ($E$ or $U$)

Every sample of matter contains stored energy arising from the motion and interactions of its particles. This total energy is called **internal energy**, denoted by $E$ or $U$. It is the sum of all microscopic forms of energy within the system:

$$
U = U_{\text{kinetic}} + U_{\text{potential}} + U_{\text{electronic}} + U_{\text{nuclear}} + \dots
$$

Because it is impossible to measure every nuclear, electronic, and intermolecular interaction inside a sample simultaneously, **we can never determine the absolute value of internal energy** ($U$). Instead, we measure only the **change in internal energy** ($\Delta U$ or $\Delta E$) when a system moves from an initial state to a final state:

$$
\Delta U = U_{\text{final}} - U_{\text{initial}}
$$

- If $U_{\text{final}} > U_{\text{initial}}$, then $\Delta U$ is **positive** (the system gained internal energy).
- If $U_{\text{final}} < U_{\text{initial}}$, then $\Delta U$ is **negative** (the system lost internal energy).

Internal energy is a **state function** (independent of the path taken) and an **extensive property** (proportional to the amount of substance).

### Measuring Internal Energy Change: The Bomb Calorimeter

How do chemists measure $\Delta E$ experimentally if absolute $E$ is unknowable? They use a **bomb calorimeter**, which carries out reactions at **constant volume**.

![Schematic diagram of a bomb calorimeter showing the sealed steel bomb immersed in a water bath with stirrer and thermometer](content/jee/chemistry/thermochemistry/assets/bomb-calorimeter.webp)
*Figure: Bomb calorimeter setup used to measure heat released or absorbed at constant volume ($q_V = \Delta U$).*

A weighed combustible sample is placed inside a rigid steel vessel (the "bomb") filled with pure dioxygen under pressure. The sealed bomb is immersed in an insulated water bath equipped with a stirrer and a thermometer. When the sample is ignited via firing leads, the heat released warms the surrounding water. Because the steel bomb is rigid and sealed, $\Delta V = 0$, meaning **no $PV$ work is done** ($w = 0$), even when gases are produced or consumed. Therefore, the heat measured at constant volume equals the change in internal energy:

$$
q_V = \Delta E
$$

### Ideal Gas vs. Real Gas Dependence and Differential Form

For a **real gas**, molecules attract and repel one another, so changing the pressure (and thus the average distance between molecules) changes the potential energy contribution $U_{\text{potential}}$. Consequently, the internal energy of a real gas depends on both **temperature and pressure** ($T$ and $P$).

For an **ideal gas**, there are no intermolecular forces ($U_{\text{potential}} = 0$). As a result, the internal energy of an ideal gas depends **only on temperature** ($T$).

For any closed system, we can express internal energy as a function of temperature and volume, $U = f(T, V)$. Taking the total differential gives:

$$
dU = \left(\frac{\partial U}{\partial T}\right)_V dT + \left(\frac{\partial U}{\partial V}\right)_T dV
$$

The first partial derivative, $\left(\frac{\partial U}{\partial T}\right)_V$, is the heat capacity at constant volume ($C_V$). For an ideal gas, $U$ does not depend on volume at constant temperature, so $\left(\frac{\partial U}{\partial V}\right)_T = 0$, leaving $dU = C_V\,dT = n C_{V,m}\,dT$.

---

## The First Law of Thermodynamics

The **First Law of Thermodynamics** is the law of conservation of energy: **the total energy of the universe remains constant.** Energy can neither be created nor destroyed, only transformed from one form to another or transferred between a system and its surroundings.

Suppose a system starts with internal energy $U_1$. If we supply heat $q$ to the system, its internal energy rises to $U_1 + q$. If an external agent also does work $w$ on the system, its final internal energy $U_2$ becomes:

$$
U_2 = U_1 + q + w
$$

Rearranging gives the mathematical statement of the First Law:

$$
\Delta U = U_2 - U_1 = q + w
$$

Under the IUPAC convention:
- **Heat added to the system** ($q > 0$) and **work done on the system** ($w > 0$) both increase $U$.
- **Heat lost by the system** ($q < 0$) and **work done by the system** ($w < 0$) both decrease $U$.

In any **cyclic process** (where the system returns to its initial state), the change in all state functions is zero ($\Delta U = \Delta H = \Delta P = \Delta T = 0$). By the First Law, $0 = q_{\text{net}} + w_{\text{net}}$, although $q_{\text{net}}$ and $w_{\text{net}}$ individually need not be zero.

---

## Enthalpy ($H$) and Its Relationship to $\Delta U$

Most chemical reactions in the laboratory or in daily life do not happen inside sealed steel bombs they occur in open beakers or flasks exposed to constant atmospheric pressure. When a reaction produces gas in an open container, it must push back the atmosphere, doing $PV$ work. To track heat flow cleanly at constant pressure, chemists define a state function called **enthalpy** ($H$):

$$
H = U + PV
$$

Like $U$, enthalpy is an **extensive state function**. For any change between two states:

$$
\Delta H = \Delta U + \Delta(PV)
$$

### Constant Pressure Heat ($q_p$) vs. Constant Volume Heat ($q_V$)

When a process occurs at **constant pressure** ($\Delta P = 0$), $\Delta(PV)$ simplifies to $P\Delta V$:

$$
\Delta H = \Delta U + P\Delta V
$$

From the First Law, $\Delta U = q_p + w$. If only $PV$ work is involved at constant pressure ($w = -P\Delta V$), then $\Delta U = q_p - P\Delta V$, which rearranges to $q_p = \Delta U + P\Delta V$. Comparing this with the equation above gives:

$$
\Delta H = q_p
$$

Thus:
- Heat transferred at **constant volume** equals the change in internal energy: $q_V = \Delta E$ (or $\Delta U$).
- Heat transferred at **constant pressure** equals the change in enthalpy: $q_p = \Delta H$.

In an **exothermic** reaction, heat is evolved to the surroundings, so $q_p < 0$ and $\Delta H < 0$. In an **endothermic** reaction, heat is absorbed by the system, so $q_p > 0$ and $\Delta H > 0$.

### Relating $\Delta H$ and $\Delta U$

For solids and liquids, volume changes ($\Delta V$) are tiny, so the $P\Delta V$ term is negligible and $\Delta H \approx \Delta U$. The difference between $\Delta H$ and $\Delta U$ becomes **significant only when gases are involved**.

Starting from $\Delta H = \Delta U + \Delta(PV)$ and applying the ideal gas law ($PV = n_g RT$) to the gaseous components, we get two important cases:

**Case 1: Ideal gas undergoing a physical process (constant $n_g$, varying $T$)**

Since the number of moles of gas $n_g$ (or $n$) is fixed while temperature changes by $\Delta T$:

$$
\Delta H = \Delta U + nR\Delta T \quad \text{or} \quad q_p = q_V + n_g R\Delta T
$$

**Case 2: Chemical reaction at constant temperature (constant $T$, varying $n_g$)**

If a reaction at constant temperature $T$ changes the number of moles of gas by $\Delta n_g = n_{\text{products(g)}} - n_{\text{reactants(g)}}$:

$$
\Delta H = \Delta U + \Delta n_g RT \quad \text{or} \quad q_p = q_V + \Delta n_g RT
$$

From $\Delta H = \Delta U + \Delta n_g RT$, we can immediately predict the sign of $\Delta H - \Delta U$:
- If $\Delta n_g = 0$ (e.g., $\text{H}_2(g) + \text{I}_2(g) \to 2\text{HI}(g)$), then $\Delta H = \Delta E$.
- If $\Delta n_g > 0$ (e.g., $\text{PCl}_5(g) \to \text{PCl}_3(g) + \text{Cl}_2(g)$, $\Delta n_g = +1$), then $\Delta H > \Delta E$.
- If $\Delta n_g < 0$ (e.g., $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, $\Delta n_g = -2$), then $\Delta H < \Delta E$.

---

## Isothermal Processes: Reversible, Irreversible, and Free Expansion

An **isothermal process** occurs at constant temperature ($dT = 0$, $\Delta T = 0$), usually with the system inside a conducting (diathermic) boundary so heat can be exchanged with the surroundings ($q \neq 0$ in general).

![Pressure-volume diagram showing an isothermal curve with shaded area under the curve representing work](assets/isothermal-pv.webp)
*Figure: Isothermal expansion on a $P$–$V$ diagram; the shaded area under the isotherm represents the magnitude of reversible work.*

For an **ideal gas** in an isothermal process, since $U$ and $H$ depend only on $T$:

$$
\Delta U = n C_{V,m} \Delta T = 0
$$

$$
\Delta H = n C_{P,m} \Delta T = 0
$$

Applying the First Law ($\Delta U = q + w = 0$) gives:

$$
q = -w
$$

Even though $\Delta U$ and $\Delta H$ are zero, $w$ (and therefore $q$) depends strongly on the path whether the process is reversible, irreversible, or a free expansion.

### Reversible Isothermal Work

In a **reversible** process, the system remains in thermodynamic equilibrium with the surroundings at every instant; the external pressure $P_{\text{ext}}$ differs from the internal gas pressure $P$ by only an infinitesimal amount ($P_{\text{ext}} = P \pm dP$). Substituting $P = \frac{nRT}{V}$ into the work integral:

$$
w_{\text{rev}} = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV = -\int_{V_1}^{V_2} P\,dV = -\int_{V_1}^{V_2} \frac{nRT}{V}\,dV
$$

Since $n$, $R$, and $T$ are constant:

$$
w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2.303\,nRT \log_{10}\left(\frac{V_2}{V_1}\right)
$$

By Boyle's law at constant temperature ($P_1 V_1 = P_2 V_2 \implies \frac{V_2}{V_1} = \frac{P_1}{P_2}$), we can equivalently write:

$$
w_{\text{rev}} = -nRT \ln\left(\frac{P_1}{P_2}\right) = -2.303\,nRT \log_{10}\left(\frac{P_1}{P_2}\right)
$$

### Irreversible Isothermal Work and Free Expansion

In an **irreversible** process against a constant external pressure $P_{\text{ext}}$:

$$
w_{\text{irr}} = -P_{\text{ext}} \int_{V_1}^{V_2} dV = -P_{\text{ext}}(V_2 - V_1)
$$

In **free expansion** (expansion into a vacuum), there is no opposing pressure ($P_{\text{ext}} = 0$). Even though the volume change $V_2 - V_1$ is finite:

$$
w = 0 \quad \text{and} \quad q = 0
$$

### Magnitude Comparison of Work: Reversible vs. Multi-Step Irreversible

How does the magnitude of work compare across reversible, $n$-step, $2$-step, and $1$-step irreversible processes between the same initial and final states?

Let us compare $w_{\text{rev}}$ and $w_{\text{irr}}$ algebraically at each infinitesimal step:

$$
w_{\text{rev}} - w_{\text{irr}} = (-P\,dV) - (-P_{\text{ext}}\,dV) = (P_{\text{ext}} - P)\,dV
$$

- During **expansion** ($dV > 0$), the gas pushes outward because $P > P_{\text{ext}}$, so $(P_{\text{ext}} - P) < 0$. Thus $(P_{\text{ext}} - P)\,dV < 0$.
- During **compression** ($dV < 0$), the surroundings push inward because $P_{\text{ext}} > P$, so $(P_{\text{ext}} - P) > 0$. Again, $(P_{\text{ext}} - P)\,dV < 0$.

Therefore, **with proper algebraic signs**, $w_{\text{rev}} < w_{\text{irr}}$ always!

Now look at the **magnitudes** of work on a $P$–$V$ graph (where work magnitude equals the area under the $P_{\text{ext}}$ vs. $V$ path):

1. **For expansion**, $w_{\text{exp}}$ is negative, so the magnitude of work done *by* the gas is $-w_{\text{exp}}$. The smooth reversible curve $P = nRT/V$ lies *above* all step-wise irreversible rectangles, meaning it encloses the largest area:

$$
(-w_{\text{exp}}) : \quad \text{Reversible} > n\text{-step} > \dots > 2\text{-step} > \text{single-step}
$$

2. **For compression**, $w_{\text{comp}}$ is positive, so the magnitude of work done *on* the gas is $+w_{\text{comp}}$. Here, the step-wise irreversible rectangles rise *above* the smooth reversible curve, meaning the reversible path requires the smallest area (minimum work):

$$
(w_{\text{comp}}) : \quad \text{Reversible} < n\text{-step} < \dots < 2\text{-step} < \text{single-step}
$$

---

## Other Ideal Gas Processes: Adiabatic, Isobaric, and Isochoric

### Irreversible Adiabatic Process

In an **adiabatic** process, no heat enters or leaves the system ($q = 0$). By the First Law:

$$
\Delta U = w = n C_{V,m}(T_2 - T_1)
$$

For an **irreversible adiabatic** process against a constant external pressure $P_{\text{ext}}$, we also have $w = -P_{\text{ext}}(V_2 - V_1)$. Equating the two expressions for $w$ allows us to solve for the unknown final temperature $T_2$:

$$
n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1) = -P_{\text{ext}}\left(\frac{nRT_2}{P_2} - \frac{nRT_1}{P_1}\right)
$$

Once $\Delta U$ is known, the enthalpy change is:

$$
\Delta H = n C_{P,m}(T_2 - T_1) = \gamma \Delta U \quad \left(\text{where } \gamma = \frac{C_{P,m}}{C_{V,m}}\right)
$$

### Isobaric Process

In an **isobaric** process, the pressure remains constant ($dP = 0$, $\Delta P = 0$), which is typical of reactions in open vessels. For an ideal gas:

![Pressure-volume diagram of an isobaric process showing a horizontal line at constant pressure and rectangular shaded area](assets/isobaric-pv.webp)
*Figure: Isobaric expansion on a $P$–$V$ diagram; the rectangular area under the horizontal line equals $P(V_2 - V_1)$.*

$$
q = \Delta H = n C_{P,m}\Delta T
$$

$$
\Delta U = n C_{V,m}\Delta T
$$

$$
w = -P(V_2 - V_1) = -nR\Delta T
$$

### Isochoric Process

In an **isochoric** process, the volume remains constant ($dV = 0$, $\Delta V = 0$):

$$
w = 0
$$

$$
q = \Delta U = n C_{V,m}\Delta T
$$

$$
\Delta H = n C_{P,m}\Delta T = \gamma \Delta U
$$

---

## Multi-Step Cyclic Process Summary and Limitation of the First Law

### Multi-Step Process Summary Table

To see how these processes combine in a cycle, consider $1\text{ mol}$ of a monoatomic ideal gas ($C_{V,m} = \frac{3}{2}R$, $C_{P,m} = \frac{5}{2}R$) taken through three reversible steps:
- **State 1:** $P_1 = 1\text{ atm}$, $V_1 = 22.4\text{ L}$, $T_1 = 273\text{ K}$
- **State 2:** $P_2 = 2\text{ atm}$, $V_2 = 22.4\text{ L}$, $T_2 = 546\text{ K}$
- **State 3:** $P_3 = 1\text{ atm}$, $V_3 = 44.8\text{ L}$, $T_3 = 546\text{ K}$

| Step | Name of Process | $q$ | $w$ | $\Delta E$ ($\Delta U$) | $\Delta H$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A ($1 \to 2$) | Isochoric | $\frac{3}{2}R(273)$ | $0$ | $\frac{3}{2}R(273)$ | $\frac{5}{2}R(273)$ |
| B ($2 \to 3$) | Isothermal | $546R \ln 2$ | $-546R \ln 2$ | $0$ | $0$ |
| C ($3 \to 1$) | Isobaric | $-\frac{5}{2}R(273)$ | $R(273)$ | $-\frac{3}{2}R(273)$ | $-\frac{5}{2}R(273)$ |
| Overall cycle | Cyclic | $546R\ln 2 - R(273)$ | $R(273) - 546R\ln 2$ | $0$ | $0$ |

Notice that across the complete cycle, the state functions $\Delta E$ and $\Delta H$ sum to zero, while $q_{\text{net}} + w_{\text{net}} = 0$ even though $q_{\text{net}} \neq 0$ and $w_{\text{net}} \neq 0$.

### Limitation of the First Law of Thermodynamics

While the First Law is powerful for calculating $\Delta U$ and $\Delta H$ between two states, **it cannot predict the natural direction or feasibility of a process**. It tells us that if a hot cup of coffee cools down, the energy lost by the coffee equals the energy gained by the room but it cannot explain why the coffee never spontaneously absorbs heat from the cooler room to become hotter on its own. Predicting spontaneity requires the **Second Law of Thermodynamics**.

---

## Progressive Worked Examples

### Example 1: Isothermal Expansion (Reversible, Irreversible, and Free Expansion)

Two moles of an ideal gas undergo isothermal expansion from $4\text{ L}$ to $20\text{ L}$ at $27^\circ\text{C}$. Calculate $q$, $w$, $\Delta U$, and $\Delta H$ if the process is performed: (1) reversibly, (2) irreversibly against a constant external pressure of $1\text{ atm}$, and (3) as a free expansion.

**Idea / Strategy:** Because the process is isothermal for an ideal gas ($\Delta T = 0$), $\Delta U = 0$ and $\Delta H = 0$ in all three cases, which means $q = -w$. Only $w$ changes with the path.

1. Convert temperature to kelvin: $T = 27 + 273 = 300\text{ K}$.
2. State functions for all three paths:

$$
\Delta U = n C_{V,m} \Delta T = 0, \qquad \Delta H = n C_{P,m} \Delta T = 0
$$

3. **Case 1 (Reversible):**

$$
w = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2 \times 8.314 \times 300 \times \ln\left(\frac{20}{4}\right) = -8028.52\text{ J}
$$

$$
q = -w = +8028.52\text{ J}
$$

4. **Case 2 (Irreversible against $P_{\text{ext}} = 1\text{ atm}$):**

$$
w = -P_{\text{ext}}(V_2 - V_1) = -1\text{ atm} \times (20\text{ L} - 4\text{ L}) = -16\text{ L-atm}
$$

Convert to joules using $1\text{ L-atm} = 101.3\text{ J}$:

$$
w = -16 \times 101.3 = -1620.8\text{ J}
$$

$$
q = -w = +1620.8\text{ J}
$$

Notice that the magnitude of work done by the gas in reversible expansion ($8028.52\text{ J}$) is much larger than in single-step irreversible expansion ($1620.8\text{ J}$).

5. **Case 3 (Free expansion in vacuum):**

Since $P_{\text{ext}} = 0$:

$$
w = 0, \qquad q = 0
$$

---

### Example 2: Bomb Calorimetry and Relating $\Delta H$ to $\Delta U$

$1\text{ g}$ of graphite is burnt in a bomb calorimeter in excess oxygen at $298\text{ K}$ and $1\text{ atm}$ according to $\text{C(graphite)} + \text{O}_2(g) \to \text{CO}_2(g)$. The temperature rises from $298\text{ K}$ to $299\text{ K}$. If the heat capacity of the bomb calorimeter is $20.7\text{ kJ K}^{-1}$, find $\Delta U$ (for $1\text{ g}$ and per mole of graphite) and $\Delta H$ for the reaction at $298\text{ K}$.

**Idea / Strategy:** A bomb calorimeter operates at constant volume, so the heat released by the reaction equals $\Delta U$. Then use $\Delta H = \Delta U + \Delta n_g RT$ to find the enthalpy change.

1. Heat absorbed by the calorimeter is $q_{\text{cal}} = C_V \Delta T = 20.7\text{ kJ K}^{-1} \times (299 - 298)\text{ K} = +20.7\text{ kJ}$.
2. Heat lost by the reaction mixture has the opposite sign:

$$
q_V = \Delta U = -20.7\text{ kJ per } 1\text{ g of graphite}
$$

3. For $1\text{ mol}$ ($12\text{ g}$) of graphite:

$$
\Delta U = 12 \times (-20.7\text{ kJ}) = -248.4\text{ kJ mol}^{-1}
$$

4. For the reaction $\text{C(graphite)} + \text{O}_2(g) \to \text{CO}_2(g)$, calculate $\Delta n_g$:

$$
\Delta n_g = n_{\text{products(g)}} - n_{\text{reactants(g)}} = 1 - 1 = 0
$$

5. Therefore:

$$
\Delta H = \Delta U + \Delta n_g RT = -248.4 + 0 = -248.4\text{ kJ mol}^{-1}
$$

---

### Example 3: Irreversible Adiabatic Expansion of an Ideal Gas

Five moles of an ideal monoatomic gas undergo adiabatic expansion from $12\text{ atm}$ to $1\text{ atm}$ against a constant external pressure of $1\text{ atm}$. If the initial temperature is $27^\circ\text{C}$, calculate the final temperature $T_2$, $q$, $\Delta U$, $w$, and $\Delta H$.

**Idea / Strategy:** Because the process is adiabatic ($q = 0$), $\Delta U = w$. Equate $n C_{V,m}(T_2 - T_1)$ to $-P_{\text{ext}}(V_2 - V_1)$ and express volumes using $V = nRT/P$ to solve for $T_2$.

1. For a monoatomic ideal gas, $C_{V,m} = \frac{3}{2}R$, $C_{P,m} = \frac{5}{2}R$, and $\gamma = \frac{5}{3}$. Also $T_1 = 27 + 273 = 300\text{ K}$, $P_1 = 12\text{ atm}$, and $P_2 = P_{\text{ext}} = 1\text{ atm}$.
2. Set $q = 0$ and $\Delta U = w$:

$$n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)$$

$$n \left(\frac{3}{2}R\right)(T_2 - T_1) = -P_2\left(\frac{nRT_2}{P_2} - \frac{nRT_1}{P_1}\right)$$

3. Cancel $nR$ from both sides and substitute $T_1 = 300\text{ K}$, $P_2/P_1 = 1/12$:

$$\frac{3}{2}(T_2 - 300) = -\left(T_2 - 300 \times \frac{1}{12}\right)$$

$$\frac{3}{2}T_2 - 450 = -T_2 + 25$$

$$\frac{5}{2}T_2 = 475 \implies T_2 = 190\text{ K}$$

4. Calculate $\Delta U$ and $w$:

$$\Delta U = w = n C_{V,m}(T_2 - T_1) = 5 \times \frac{3}{2} \times 8.314 \times (190 - 300) = -6859.05\text{ J}$$

5. Calculate $\Delta H$:

$$\Delta H = \gamma \Delta U = \frac{5}{3} \times (-6859.05\text{ J}) = -11431.75\text{ J}$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| First Law of Thermodynamics | $\Delta U = q + w$ | Conservation of energy; $q, w$ in $\text{J}$ or $\text{cal}$ |
| Irreversible $PV$ work (chem.) | $w_{\text{irr}} = -P_{\text{ext}}(V_2 - V_1)$ | Constant external pressure; $1\text{ L-atm} = 101.3\text{ J}$ |
| Reversible isothermal work | $w_{\text{rev}} = -nRT\ln\left(\frac{V_2}{V_1}\right) = -2.303\,nRT\log_{10}\left(\frac{P_1}{P_2}\right)$ | Ideal gas at constant $T$ ($\Delta U = \Delta H = 0$, $q = -w$) |
| Enthalpy definition | $H = U + PV$, $\Delta H = \Delta U + \Delta(PV)$ | State function; $\Delta H = q_p$ at constant $P$ |
| $\Delta H$ vs. $\Delta U$ (reaction) | $\Delta H = \Delta U + \Delta n_g RT$ | Constant $T$; $\Delta n_g = n_{\text{prod(g)}} - n_{\text{react(g)}}$ |
| $\Delta H$ vs. $\Delta U$ (gas process) | $\Delta H = \Delta U + nR\Delta T$ | Ideal gas with fixed $n$ and varying $T$ |
| Isobaric process (ideal gas) | $q = \Delta H = n C_{P,m}\Delta T$, $w = -nR\Delta T$ | Constant $P$; $\Delta U = n C_{V,m}\Delta T$ |
| Irreversible adiabatic | $q = 0$, $\Delta U = w = n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)$ | No heat exchange; $\Delta H = \gamma\Delta U$ |
| Isochoric process (ideal gas) | $w = 0$, $q = \Delta U = n C_{V,m}\Delta T$ | Constant $V$; $\Delta H = \gamma\Delta U$ |

---

## Common Mistakes and JEE Traps

1. **Mixing up physics and chemistry work signs:**
   - *Wrong:* Using $w = +P_{\text{ext}}(V_2 - V_1)$ in $\Delta U = q + w$, which makes expansion positive.
   - *Right:* In chemistry (IUPAC), work done *on* the system is positive, so always use $w = -P_{\text{ext}}(V_2 - V_1)$ with $\Delta U = q + w$.

2. **Forgetting to convert $\text{L-atm}$ to joules before adding to $q$ or $\Delta U$:**
   - *Wrong:* Computing $w = -1\text{ atm} \times 16\text{ L} = -16$ and adding it directly to $q$ in joules.
   - *Right:* Multiply $\text{L-atm}$ by $101.3$ to convert to joules ($-16\text{ L-atm} = -1620.8\text{ J}$).

3. **Counting solids or liquids in $\Delta n_g$:**
   - *Wrong:* Including $\text{C(graphite)}$ or $\text{H}_2\text{O}(l)$ when calculating $\Delta n_g$ in $\Delta H = \Delta U + \Delta n_g RT$.
   - *Right:* Only include **gaseous** reactants and products in $\Delta n_g$.

4. **Using $T_2 V_2^{\gamma - 1} = T_1 V_1^{\gamma - 1}$ for an *irreversible* adiabatic process:**
   - *Wrong:* Applying reversible adiabatic relations to an expansion against a constant external pressure.
   - *Right:* For irreversible adiabatic processes, equate $n C_{V,m}(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)$ to find $T_2$.

---

## Quick Check (Try It Yourself)

1. A gas absorbs $208\text{ J}$ of heat during an isothermal process. What is the work done ($w$) on or by the gas?

<details>
<summary>Show Answer & Explanation</summary>

For an isothermal process of an ideal gas, $\Delta T = 0$, so $\Delta U = 0$. By the First Law of Thermodynamics:

$$\Delta U = q + w \implies 0 = +208\text{ J} + w \implies w = -208\text{ J}$$

The negative sign means $208\text{ J}$ of work is done **by** the gas.

</details>

2. Ten moles of an ideal gas ($\gamma = 1.2$) are heated from $27^\circ\text{C}$ to $47^\circ\text{C}$ at constant volume. Express $q$, $w$, $\Delta U$, and $\Delta H$ in terms of $R$.

<details>
<summary>Show Answer & Explanation</summary>

At constant volume (isochoric), $w = 0$ and $\Delta T = 47 - 27 = 20\text{ K}$.

First find $C_{V,m}$ from $\gamma = 1 + \frac{R}{C_{V,m}}$ (or $C_{V,m} = \frac{R}{\gamma - 1}$):

$$C_{V,m} = \frac{R}{1.2 - 1} = 5R$$

Therefore:

$$q = \Delta U = n C_{V,m} \Delta T = 10 \times 5R \times 20 = 1000R$$

$$\Delta H = \gamma \Delta U = 1.2 \times 1000R = 1200R$$

</details>

3. Which requires a **larger magnitude of work**: compressing an ideal gas from $V_1$ to $V_2$ reversibly, or compressing it in a single irreversible step against a constant external pressure $P_2$?

<details>
<summary>Show Answer & Explanation</summary>

**Single-step irreversible compression** requires a larger magnitude of work. For compression, $w_{\text{comp}} > 0$ and the magnitude ordering is:

$$(w_{\text{comp}}) : \quad \text{Reversible} < n\text{-step} < \dots < 2\text{-step} < \text{single-step}$$

On a $P$–$V$ diagram, the single-step rectangle at $P_{\text{ext}} = P_2$ encloses a larger area than the smooth reversible curve beneath it.

</details>

