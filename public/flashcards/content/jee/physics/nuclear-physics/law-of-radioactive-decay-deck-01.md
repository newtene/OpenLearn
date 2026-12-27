---
deckId: "jee-physics-nuclear-physics-law-of-radioactive-decay-deck-01"
lessonId: "jee-physics-nuclear-physics-law-of-radioactive-decay"
title: "Law of Radioactive Decay, Activity, and Half-Life Deck 1"
subject: "Physics"
chapter: "Nuclear Physics"
description: "Core definitions, statistical rate laws, exponential decay derivations, half-life formulas, activity units, average life, and typical JEE problem-solving strategies."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** radioactive-decay, decay-constant, nuclear-physics
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** What is the fundamental physical meaning of the decay constant ($\lambda$) in radioactive decay, and what are its SI units?

**Hint:** Think about the proportionality constant in Rutherford and Soddy's statistical rate equation and how it relates to the probability of disintegration per unit time.

**Solution:**
**Answer:**
1. The decay constant $\lambda$ represents the probability of decay of an individual radioactive nucleus per unit time.
2. It is a characteristic constant for a given radioactive nuclide, independent of sample size, age, or external physical conditions (temperature, pressure).
3. The SI unit of $\lambda$ is $\text{s}^{-1}$ (per second).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** half-life, radioactive-decay, nuclear-physics
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Define the half-life ($t_{1/2}$) of a radioactive substance and explain why it is impossible to define a "total lifetime" for a radioactive sample.

**Hint:** Consider the exponential nature of radioactive decay as time $t$ approaches infinity.

**Solution:**
**Answer:**
1. Half-life ($t_{1/2}$) is defined as the time interval required for the number of active undecayed nuclei (or the activity) to reduce to exactly half of its initial value.
2. A total lifetime cannot be defined because the exponential decay law $N = N_0 e^{-\lambda t}$ approaches zero asymptotically as $t \to \infty$, meaning theoretically an infinite amount of time is required for all nuclei to decay.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** average-life, mean-life, radioactive-decay
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** What is the physical definition of the average life (or mean life, $T_{\text{avg}}$) of a radioactive substance, and how does it relate mathematically to the decay constant $\lambda$?

**Hint:** Think of average life as the sum of the ages of all nuclei divided by the initial total number of nuclei $N_0$.

**Solution:**
**Answer:**
1. Average life ($T_{\text{avg}}$) is the ratio of the sum of the ages of all nuclei in a sample before they decay to the initial number of nuclei $N_0$.
2. Mathematically, it is evaluated via the integral $T_{\text{avg}} = \int_{0}^{\infty} \lambda t e^{-\lambda t} \, dt = \frac{1}{\lambda}$.
3. It is the reciprocal of the decay constant $\lambda$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** exponential-decay, rate-law, nuclear-physics
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** State the differential equation representing Rutherford and Soddy's statistical law of radioactive decay and write down its integrated solution for the number of active nuclei $N$ at time $t$.

**Hint:** Recall that the rate of disintegration $-\frac{dN}{dt}$ is directly proportional to the number of active nuclei $N$ present.

**Solution:**
**Answer:**
1. Differential rate equation: $\frac{dN}{dt} = -\lambda N$, where the minus sign indicates that active nuclei decrease over time.
2. Integrating from $t = 0$ ($N = N_0$) to $t$ ($N$) yields the exponential decay law: $N = N_0 e^{-\lambda t}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** half-life, decay-constant, formula-derivation
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Derive the standard mathematical relationship between half-life ($t_{1/2}$) and the decay constant ($\lambda$).

**Hint:** Substitute $N = \frac{N_0}{2}$ and $t = t_{1/2}$ into the exponential decay equation $N = N_0 e^{-\lambda t}$.

**Solution:**
**Answer:**
1. Substitute into decay law: $\frac{N_0}{2} = N_0 e^{-\lambda t_{1/2}}$.
2. Simplify and take natural logarithms: $e^{\lambda t_{1/2}} = 2 \implies \lambda t_{1/2} = \ln 2$.
3. Thus, $t_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** half-life, exponential-decay, nuclei-remaining
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Write the formula giving the number of active nuclei $N$ remaining after an elapsed time $t$ that corresponds to $n$ half-lives ($t = n \, t_{1/2}$), and state whether $n$ must be an integer.

**Hint:** Express $t$ in terms of $n$ and substitute into $N = N_0 e^{-\lambda t}$ using $\lambda = \frac{\ln 2}{t_{1/2}}$.

**Solution:**
**Answer:**
1. Formula: $N = N_0 \left(\frac{1}{2}\right)^n = \frac{N_0}{2^n}$.
2. Here, $n = \frac{t}{t_{1/2}}$ represents the number of half-lives elapsed.
3. $n$ **does not** need to be an integer; it can be any positive real number (including fractions).

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** activity, becquerel, curie, nuclear-physics
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Define radioactive activity ($A$) of a sample, state its differential relation with $N$, and give its SI and traditional units with their conversion factor.

**Hint:** Activity is the disintegration rate $-\frac{dN}{dt}$.

**Solution:**
**Answer:**
1. Activity $A = -\frac{dN}{dt} = \lambda N$, representing disintegrations per second.
2. SI unit is the becquerel ($\text{Bq}$), where $1\text{ Bq} = 1\text{ dps}$.
3. Traditional unit is the curie ($\text{Ci}$), where $1\text{ Ci} = 3.7 \times 10^{10}\text{ dps}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** calculus, integration, decay-law, derivation
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Outline the step-by-step calculus derivation for the number of decayed nuclei $N'$ (daughter atoms formed) at time $t$.

**Hint:** Integrate the differential rate equation by separating variables $N$ and $t$, then use $N' = N_0 - N$.

**Solution:**
**Answer:**
1. Start with $\frac{dN}{dt} = -\lambda N$, separating variables: $\frac{dN}{N} = -\lambda \, dt$.
2. Integrate from $(0, N_0)$ to $(t, N)$: $\int_{N_0}^{N} \frac{dN}{N} = -\int_{0}^{t} \lambda \, dt \implies \ln\left(\frac{N}{N_0}\right) = -\lambda t \implies N = N_0 e^{-\lambda t}$.
3. Since decayed nuclei $N'$ equals initial minus remaining active nuclei: $N' = N_0 - N = N_0\left(1 - e^{-\lambda t}\right)$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** average-life, integration-by-parts, derivation
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Derive the average life expression $T_{\text{avg}} = \frac{1}{\lambda}$ using integration by parts.

**Hint:** Set up the weighted average integral $\frac{\int_{0}^{\infty} t \, |dN|}{N_0}$ where $|dN| = \lambda N_0 e^{-\lambda t} \, dt$.

**Solution:**
**Answer:**
1. Average life formula: $T_{\text{avg}} = \frac{1}{N_0} \int_{0}^{\infty} t (\lambda N_0 e^{-\lambda t} dt) = \int_{0}^{\infty} \lambda t e^{-\lambda t} dt$.
2. Use integration by parts ($\int u \, dv = uv - \int v \, du$) with $u = t$ and $dv = \lambda e^{-\lambda t} dt$:
   $T_{\text{avg}} = \left[-t e^{-\lambda t}\right]_{0}^{\infty} + \int_{0}^{\infty} e^{-\lambda t} dt$.
3. The boundary term vanishes at both limits, leaving $T_{\text{avg}} = \left[-\frac{e^{-\lambda t}}{\lambda}\right]_{0}^{\infty} = \frac{1}{\lambda}$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** radioactive-dating, uranium-lead, half-life, problem-solving
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** An ancient rock sample contains equal numbers of $^{238}\text{U}$ atoms and $^{206}\text{Pb}$ atoms ($N_{\text{U}} = N_{\text{Pb}}$). If all $^{206}\text{Pb}$ is formed solely from the decay of $^{238}\text{U}$ (half-life $4.5 \times 10^9\text{ y}$), calculate the age of the rock.

**Hint:** Relate current $^{238}\text{U}$ atoms $N$ and $^{206}\text{Pb}$ atoms $N'$ to the initial parent number $N_0 = N + N'$.

**Solution:**
**Answer:**
1. Initial $^{238}\text{U}$ atoms: $N_0 = N_{\text{U}} + N_{\text{Pb}}$.
2. Given $N_{\text{U}} = N_{\text{Pb}}$, remaining active parent atoms are $N = \frac{N_0}{2}$.
3. Since $\frac{N}{N_0} = \frac{1}{2}$, exactly one half-life has elapsed.
4. Age of the rock $t = t_{1/2} = 4.5 \times 10^9\text{ years}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** activity-calculation, curie, becquerel, sample-mass
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** What is the general strategy to calculate the activity $A$ of a radioactive sample given its mass $m$, atomic weight $M$, Avogadro number $N_A$, and decay constant $\lambda$?

**Hint:** First find the total number of active nuclei $N$ in mass $m$, then apply $A = \lambda N$.

**Solution:**
**Answer:**
1. Determine the number of moles: $n = \frac{m}{M}$.
2. Calculate total active nuclei: $N = \frac{m}{M} \times N_A$.
3. Compute activity in disintegrations per second ($\text{Bq}$): $A = \lambda N$.
4. Convert to curies by dividing by $3.7 \times 10^{10}$ if required.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** specific-activity, activity-per-mass, problem-solving
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Define specific activity and explain how it differs from total activity $A$. Why does a sample with a shorter half-life possess a higher specific activity for the same mass?

**Hint:** Specific activity is activity per unit mass ($\frac{A}{m}$); relate $A$ to $\lambda$ and $t_{1/2}$.

**Solution:**
**Answer:**
1. Specific activity is the activity per unit mass ($\text{Bq/kg}$ or $\text{Ci/g}$), whereas total activity is the disintegration rate of the entire sample.
2. Since $A = \lambda N = \left(\frac{\ln 2}{t_{1/2}}\right) \left(\frac{m}{M} N_A\right)$, specific activity is inversely proportional to half-life $t_{1/2}$.
3. Shorter half-life means a larger decay constant $\lambda$, resulting in more disintegrations per second per gram (higher specific activity).

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** half-life, average-life, mathematical-comparison
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

## Asset: assets/activity-and-mean-life.webp

**Front:** Compare the half-life ($t_{1/2}$) and average life ($T_{\text{avg}}$) numerically. Which one is greater, and by what factor?

**Hint:** Recall $t_{1/2} = \frac{0.693}{\lambda}$ and $T_{\text{avg}} = \frac{1}{\lambda}$. Take their ratio.

**Solution:**
**Answer:**
1. Average life is always greater than half-life: $T_{\text{avg}} = \frac{1}{\lambda}$ while $t_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0.693}{\lambda}$.
2. Ratio: $\frac{T_{\text{avg}}}{t_{1/2}} = \frac{1}{\ln 2} = \frac{1}{0.693} \approx 1.44$.
3. Thus, average life is approximately $1.44$ times the half-life due to the long-lived tail of surviving nuclei.

---

## Card 14
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** active-nuclei, decayed-nuclei, graph-comparison
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** Compare the behavior of the remaining active nuclei curve ($N = N_0 e^{-\lambda t}$) and the accumulated decayed nuclei curve ($N' = N_0(1 - e^{-\lambda t})$) over time $t$.

**Hint:** Consider their values at $t = 0$ and as $t \to \infty$.

**Solution:**
**Answer:**
1. **Active nuclei ($N$):** Starts at $N_0$ at $t = 0$ and decreases exponentially toward $0$ as $t \to \infty$.
2. **Decayed nuclei ($N'$):** Starts at $0$ at $t = 0$ and increases exponentially, approaching $N_0$ asymptotically as $t \to \infty$.
3. At any instant $t$, their sum remains constant: $N + N' = N_0$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, half-life, jee-traps
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** **JEE Trap Alert:** A student claims that if half of a radioactive sample decays in $10\text{ days}$, the remaining half will completely decay in another $10\text{ days}$ ($20\text{ days}$ total). Explain why this reasoning is incorrect.

**Hint:** Radioactive decay is exponential; each half-life reduces the *currently remaining* amount by half, not the original amount.

**Solution:**
**Answer:**
1. Incorrect reasoning: Assuming linear decay where equal absolute amounts decay in equal time intervals.
2. Correct concept: Radioactive decay is exponential. In the first $10\text{ days}$ ($1$ half-life), half decays ($N_0 \to \frac{N_0}{2}$). In the second $10\text{ days}$ ($2$nd half-life), half of the *remaining* nuclei decay ($\frac{N_0}{2} \to \frac{N_0}{4}$).
3. A radioactive sample is never completely exhausted in finite time.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, units, activity-calculation, jee-traps
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** **JEE Trap Alert:** When computing the activity $A = \lambda N$ in becquerels ($\text{Bq}$), why is plugging $\lambda$ in units of $\text{day}^{-1}$ directly into the formula a fatal error?

**Hint:** Check the definition of becquerel ($\text{Bq}$) in terms of SI time units.

**Solution:**
**Answer:**
1. $1\text{ Bq}$ is defined strictly as $1$ disintegration per second ($\text{s}^{-1}$).
2. If $\lambda$ is kept in $\text{day}^{-1}$, the resulting product $\lambda N$ gives disintegrations per day, not disintegrations per second.
3. $\lambda$ must always be converted to $\text{s}^{-1}$ (by dividing by $24 \times 3600$) before computing activity in $\text{Bq}$ or $\text{Ci}$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** decay-constant, exponential-curves, graphs
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

## Asset: assets/decay-constant-comparison.webp

**Front:** Referring to exponential decay curves with different decay constants ($\lambda_1 > \lambda_2$), which curve drops faster on a $N\text{ vs } t$ plot, and what does this imply about stability?

**Hint:** Look at the steepness of the initial tangent slope $\frac{dN}{dt} = -\lambda N$.

**Solution:**
**Answer:**
1. The curve with the larger decay constant ($\lambda_1$) drops much more steeply than the curve with $\lambda_2$.
2. A steeper drop means disintegrations occur more rapidly.
3. This implies higher radioactivity, a shorter half-life, and lower nuclear stability.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** half-life, successive-intervals, visual-graphs
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

## Asset: assets/half-life-intervals.webp

**Front:** In a graph of radioactive decay across successive half-life intervals ($t_{1/2}, 2t_{1/2}, 3t_{1/2}$), by what fraction does the vertical coordinate ($N$) drop in each successive interval?

**Hint:** Observe the geometric progression of remaining nuclei: $N_0, \frac{N_0}{2}, \frac{N_0}{4}, \frac{N_0}{8}$.

**Solution:**
**Answer:**
1. In every equal time interval of length $1\text{ } t_{1/2}$, the remaining active population drops by a factor of $\frac{1}{2}$.
2. At $t = 1t_{1/2}$, $N = \frac{N_0}{2}$; at $2t_{1/2}$, $N = \frac{N_0}{4}$; at $3t_{1/2}$, $N = \frac{N_0}{8}$.
3. This forms a geometric progression characteristic of exponential decay.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** practice-mcq, half-life-fraction, nuclear-physics
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** A radioactive substance has a half-life of $15\text{ minutes}$. Starting with $N_0$ active nuclei, what fraction of the original nuclei remains undecayed after $45\text{ minutes}$?

**Hint:** Calculate the number of half-lives $n = \frac{45\text{ min}}{15\text{ min}}$ and use $\frac{N}{N_0} = \left(\frac{1}{2}\right)^n$.

**Solution:**
**Answer:**
1. Number of half-lives elapsed: $n = \frac{45\text{ min}}{15\text{ min}} = 3$.
2. Remaining fraction: $\frac{N}{N_0} = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$.
3. Thus, $\frac{1}{8}$ of the original nuclei remain undecayed.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** practice-mcq, activity-decay, exponential-decay
- **Source:** public/openlearn/content/jee/physics/nuclear-physics/law-of-radioactive-decay.md

**Front:** The initial activity of a radioactive sample is $A_0$. If its decay constant is $\lambda$, what will be its activity after a time interval equal to its average life ($T_{\text{avg}}$)?

**Hint:** Substitute $t = T_{\text{avg}} = \frac{1}{\lambda}$ into the activity decay equation $A = A_0 e^{-\lambda t}$.

**Solution:**
**Answer:**
1. Activity decay equation: $A = A_0 e^{-\lambda t}$.
2. Substitute $t = \frac{1}{\lambda}$: $A = A_0 e^{-\lambda \left(\frac{1}{\lambda}\right)} = A_0 e^{-1} = \frac{A_0}{e}$.
3. Therefore, the activity reduces to $\frac{1}{e}$ (or approximately $36.8\%$) of its initial value $A_0$.
