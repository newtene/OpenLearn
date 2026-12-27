---
deckId: "jee-physics-nuclear-physics-parallel-and-successive-decay-deck-01"
lessonId: "jee-physics-nuclear-physics-parallel-and-successive-decay"
title: "Parallel Decay, Production, and Successive Decay"
subject: "Physics"
chapter: "Nuclear Physics"
description: "Flashcards covering parallel decay, constant-rate production, and successive radioactive decay in nuclear physics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parallel-decay, fundamentals]
- **Source:** notes

**Front:** What defines parallel (or simultaneous) radioactive decay in a single nuclide?
**Hint:** Think about whether a nucleus has only one or multiple independent pathways to transform.
**Solution:**
**Answer:** Parallel decay occurs when an unstable nucleus can undergo two or more independent radioactive decay processes simultaneously (such as competing $\alpha$ and $\beta$ decay paths).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [production, radioactive-buildup]
- **Source:** notes

**Front:** What physical scenario does constant-rate production with radioactive decay describe?
**Hint:** Imagine a water tank being filled at a steady rate while simultaneously draining from the bottom.
**Solution:**
**Answer:** It describes a system where a radioactive isotope is continuously created at a constant rate $R$ (e.g., in a reactor or accelerator) while simultaneously decaying at a rate proportional to its current population ($\lambda N$).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [successive-decay, decay-chains]
- **Source:** notes

**Front:** What characterizes successive radioactive decay in a nuclear chain?
**Hint:** Consider what happens when the immediate product of a decay is itself unstable.
**Solution:**
**Answer:** Successive decay occurs when a parent nucleus $A$ decays into a daughter nucleus $B$, which is itself radioactive and subsequently decays into a third nucleus $C$ ($A \to B \to C$).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parallel-decay, decay-constant]
- **Source:** notes

**Front:** What is the relation between the effective decay constant $\lambda$ and individual decay constants $\lambda_1, \lambda_2$ in parallel decay?
**Hint:** Consider the sum of independent decay probabilities in a time interval $dt$.
**Solution:**
**Answer:** 
1. The total decay probability in time $dt$ is the sum of individual probabilities: $\lambda dt = \lambda_1 dt + \lambda_2 dt$.
2. Canceling $dt$ yields the effective decay constant: $\lambda = \lambda_1 + \lambda_2$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parallel-decay, half-life]
- **Source:** notes

**Front:** How is the effective half-life $t$ of a nucleus undergoing parallel decay expressed in terms of individual half-lives $t_1$ and $t_2$?
**Hint:** Substitute $\lambda = \frac{\ln 2}{t}$ into the parallel decay constant relation.
**Solution:**
**Answer:** 
1. Substitute half-lives into $\lambda = \lambda_1 + \lambda_2$: $\frac{\ln 2}{t} = \frac{\ln 2}{t_1} + \frac{\ln 2}{t_2}$.
2. Dividing by $\ln 2$ gives the reciprocal relation: $\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$, or $t = \frac{t_1 t_2}{t_1 + t_2}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [production, active-nuclei]
- **Source:** notes

**Front:** What is the formula for the number of active nuclei $N_A(t)$ as a function of time when produced at constant rate $R$ and decaying with constant $\lambda$ (starting from $N_A = 0$ at $t = 0$)?
**Hint:** Solve the differential equation $\frac{dN}{dt} = R - \lambda N$.
**Solution:**
**Answer:** 
1. Set up the rate equation: $\frac{dN}{dt} = R - \lambda N$.
2. Integrate with initial condition $N(0) = 0$ to obtain $N_A(t) = \frac{R}{\lambda}\left(1 - e^{-\lambda t}\right)$.

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [production, stable-product]
- **Source:** notes

**Front:** What is the formula for the accumulation of stable daughter nuclei $N_B(t)$ in a constant-rate production process where parent $A$ decays into stable $B$?
**Hint:** Use the total number of nuclei produced minus the active nuclei remaining at time $t$.
**Solution:**
**Answer:** 
1. Total produced nuclei is $Rt$, and active remaining nuclei is $N_A(t) = \frac{R}{\lambda}(1 - e^{-\lambda t})$.
2. Subtract active nuclei from total produced: $N_B(t) = Rt - \frac{R}{\lambda}(1 - e^{-\lambda t}) = \frac{R}{\lambda}(\lambda t - 1 + e^{-\lambda t})$.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [successive-decay, equilibrium]
- **Source:** notes

**Front:** What condition must hold for the number of daughter nuclei $N_d$ to remain momentarily constant in a successive decay chain $A \to B \to C$?
**Hint:** Equate the rate at which daughter nuclei are formed to the rate at which they decay.
**Solution:**
**Answer:** 
1. Rate of formation of $B$ equals rate of decay of $B$: $\lambda_p N_p dt = \lambda_d N_d dt$.
2. Thus, the equilibrium condition is $\lambda_p N_p = \lambda_d N_d$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallel-decay, derivation]
- **Source:** notes

**Front:** Derive the effective decay constant formula $\lambda = \lambda_1 + \lambda_2$ for a nucleus with two parallel decay modes.
**Hint:** Express the probability of decay in a small time interval $dt$ for each independent channel.
**Solution:**
**Answer:** 
1. In time $dt$, the probability of decaying via process 1 is $\lambda_1 dt$, and via process 2 is $\lambda_2 dt$.
2. Since either process results in decay, total probability is $P_{\text{total}} = (\lambda_1 + \lambda_2) dt$.
3. By definition, total decay probability is also $\lambda dt$, so equating gives $\lambda = \lambda_1 + \lambda_2$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [production, derivation]
- **Source:** notes

**Front:** Derive the maximum steady-state number of active nuclei $N_{A,\max} = \frac{R}{\lambda}$ for a substance produced at constant rate $R$.
**Hint:** Examine the differential equation $\frac{dN}{dt} = R - \lambda N$ as $t \to \infty$ or when net rate vanishes.
**Solution:**
**Answer:** 
1. Net rate of change is $\frac{dN}{dt} = R - \lambda N$.
2. Steady-state is reached when production balances decay, i.e., $\frac{dN}{dt} = 0$.
3. Setting $R - \lambda N = 0$ yields the maximum limit $N_{A,\max} = \frac{R}{\lambda}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parallel-decay, problem-solving]
- **Source:** notes

**Front:** A nuclide decays in parallel with half-lives $t_1 = 10\text{ h}$ and $t_2 = 15\text{ h}$. What is its effective half-life?
**Hint:** Use the parallel half-life formula $t = \frac{t_1 t_2}{t_1 + t_2}$.
**Solution:**
**Answer:** 
1. Apply reciprocal formula: $\frac{1}{t} = \frac{1}{10} + \frac{1}{15} = \frac{3 + 2}{30} = \frac{5}{30} = \frac{1}{6}$.
2. Inverting gives effective half-life $t = 6\text{ hours}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [production, problem-solving]
- **Source:** notes

**Front:** A reactor produces isotope $A$ at $R = 2 \times 10^{10}\text{ s}^{-1}$ with decay constant $\lambda = 0.2\text{ s}^{-1}$. What is the maximum steady-state population of $A$?
**Hint:** Use the steady-state maximum formula $N_{A,\max} = \frac{R}{\lambda}$.
**Solution:**
**Answer:** 
1. Substitute values into $N_{A,\max} = \frac{R}{\lambda}$.
2. $N_{A,\max} = \frac{2 \times 10^{10}}{0.2} = 10^{11}\text{ nuclei}$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [successive-decay, problem-solving]
- **Source:** notes

**Front:** In successive decay with $\lambda_p = 4 \times 10^{-6}\text{ s}^{-1}$ and $\lambda_d = 2 \times 10^{-3}\text{ s}^{-1}$, find $N_d$ when $N_p = 5 \times 10^{12}$ and daughter population is constant.
**Hint:** Use the equilibrium condition $\lambda_p N_p = \lambda_d N_d$.
**Solution:**
**Answer:** 
1. Rearrange equilibrium condition: $N_d = \frac{\lambda_p}{\lambda_d} N_p$.
2. Substitute values: $N_d = \frac{4 \times 10^{-6}}{2 \times 10^{-3}} \times 5 \times 10^{12} = 2 \times 10^{-3} \times 5 \times 10^{12} = 10^{10}\text{ nuclei}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [successive-decay, approximation]
- **Source:** notes

**Front:** In a successive decay chain where parent decay is much slower than daughter decay ($\lambda_1 \ll \lambda_2$), what is the approximate behavior of daughter population $N_2(t)$?
**Hint:** Use the quasi-equilibrium approximation where formation rate equals decay rate.
**Solution:**
**Answer:** 
1. Since $\lambda_1 \ll \lambda_2$, daughter decays almost instantly upon formation: $\lambda_1 N_1 \approx \lambda_2 N_2$.
2. Substituting parent decay $N_1 = N_0 e^{-\lambda_1 t}$ yields $N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [parallel-decay, analogies]
- **Source:** notes

**Front:** Why do parallel decay half-lives combine like resistors in parallel ($\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$) rather than resistors in series?
**Hint:** Consider whether decay channels add their rates or their resistances.
**Solution:**
**Answer:** 
1. Decay rates (decay constants $\lambda = \lambda_1 + \lambda_2$) add directly because each channel provides an independent exit pathway per unit time.
2. Since half-life is inversely proportional to decay constant ($t \propto \frac{1}{\lambda}$), adding rates results in reciprocal (parallel resistor) addition for half-lives.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [successive-decay, regimes]
- **Source:** notes

**Front:** Contrast the behavior of daughter population $N_2(t)$ in successive decay between the case $\lambda_1 > \lambda_2$ and the case $\lambda_1 \ll \lambda_2$.
**Hint:** Consider which isotope acts as the bottleneck in each limit.
**Solution:**
**Answer:** 
1. When $\lambda_1 > \lambda_2$, parent vanishes quickly, leaving daughter to decay independently at its own slow rate ($\approx N_0 e^{-\lambda_2 t}$).
2. When $\lambda_1 \ll \lambda_2$, daughter is highly unstable and tightly tracks parent, decaying at the parent's slow rate ($\approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}$).

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parallel-decay, common-mistakes]
- **Source:** notes

**Front:** What is the common student error when calculating the half-life of a nucleus with two parallel decay branches?
**Hint:** Do unstable decay channels make a nucleus live longer or shorter?
**Solution:**
**Answer:** 
1. **Wrong:** Adding half-lives directly ($t = t_1 + t_2$), assuming multiple channels make the sample last longer.
2. **Right:** Decay constants add ($\lambda = \lambda_1 + \lambda_2$), so effective half-life is shorter than both: $\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [production, common-mistakes]
- **Source:** notes

**Front:** Why is assuming $N_B(t) = Rt$ incorrect for calculating stable daughter accumulation in constant-rate production?
**Hint:** Does every nucleus produced by the factory stay as daughter $B$ without decaying or does substance $A$ take time to decay?
**Solution:**
**Answer:** 
1. **Wrong:** Assuming all produced nuclei instantly become stable $B$ ($N_B = Rt$).
2. **Right:** $Rt$ is total nuclei produced. Some remain active as $A$ at time $t$, so stable accumulation accounts for active remaining nuclei: $N_B(t) = Rt - N_A(t)$.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [thorium-series, branching-decay, visualization]
- **Source:** notes
- **Asset:** assets/thorium-branching-decay.webp

**Front:** What physical phenomenon does branching in decay chains (such as bismuth-212 decaying via two parallel paths in the thorium series) represent?
**Hint:** Look at the provided diagram showing multiple arrows leaving a single nuclide node.
**Solution:**
**Answer:** 
1. The diagram illustrates parallel (branching) decay where an unstable intermediate nucleus can transform via alternative physical routes (e.g., $\alpha$-emission or $\beta$-emission).
2. Each branch has its own partial decay constant, contributing to the total decay rate of that nuclide.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [successive-decay, mcq-rephrase]
- **Source:** quiz

**Front:** In a successive decay chain $A \xrightarrow{\lambda_1} B \xrightarrow{\lambda_2} C$ starting with $N_0$ nuclei of $A$ at $t = 0$, what is the approximate population of daughter $B$ when $\lambda_1 \ll \lambda_2$?
**Hint:** Use the quasi-steady relation $\lambda_1 N_1 \approx \lambda_2 N_2$.
**Solution:**
**Answer:** 
1. Since $\lambda_1 \ll \lambda_2$, $B$ decays almost as fast as it is produced, giving $\lambda_1 N_1 \approx \lambda_2 N_2$.
2. Substituting $N_1 = N_0 e^{-\lambda_1 t}$, we get $N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}$.
