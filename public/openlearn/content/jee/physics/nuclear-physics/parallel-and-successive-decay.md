## Introduction

In basic radioactive decay, a single parent nucleus simply transforms into a single stable daughter nucleus. In nature and nuclear laboratories, however, radioactive processes rarely happen in isolation. A single unstable nucleus often has **more than one way to decay** (parallel decay), a reactor or particle accelerator may **continuously produce** a radioactive isotope while it simultaneously decays (production with decay), or a daughter nucleus may **itself be radioactive** and decay into a third nucleus (successive decay).

Think of these three situations like water in a tank:
1. **Parallel decay** is a tank with two open drainpipes at the bottom water leaves faster because both drains act at the same time.
2. **Constant-rate production with decay** is a tank being filled by a steady tap while a drainpipe at the bottom lets water out the water level rises until the outflow matches the inflow.
3. **Successive decay** is a waterfall of two tanks stacked one above the other the first tank drains into the second, which simultaneously drains into a third.

**Prerequisites:** Before starting this lesson, you should be familiar with the basic statistical law of radioactive decay ($dN/dt = -\lambda N$, $N = N_0 e^{-\lambda t}$), activity ($A = \lambda N$), and half-life ($t_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{\lambda}$).

---

## Parallel (Simultaneous) Decay

Sometimes a radioactive nucleus is unstable in more than one way and can decay by **two (or more) different processes** simultaneously for example, undergoing either $\alpha$-decay or $\beta$-decay.

![Diagram of the thorium decay chain from lead-212 to lead-208 showing both successive and parallel branching decays.](assets/thorium-branching-decay.webp)
*Figure: Real-world nuclear decay chain from lead-212 to stable lead-208, illustrating both successive steps and parallel branching at bismuth-212.*

```mermaid
flowchart LR
    A["Parent Nucleus A"] -->|"Process 1: lambda_1, t_1"| B["Product B"]
    A -->|"Process 2: lambda_2, t_2"| C["Product C"]
```

**Intuition:** Because the nucleus has two independent exit channels, its chance of decaying in any small time interval increases. More ways to decay means the nucleus is less stable overall, so its **effective decay constant** increases and its **effective half-life** becomes shorter than either individual half-life.

### Step-by-Step Derivation of Effective Decay Constant and Half-Life

Consider a radioactive nucleus that can decay by two different processes:
- Process 1 has half-life $t_1$ and decay constant $\lambda_1 = \frac{\ln 2}{t_1}$.
- Process 2 has half-life $t_2$ and decay constant $\lambda_2 = \frac{\ln 2}{t_2}$.

In a short time interval $dt$:
- The probability that an active nucleus decays by the first process is $\lambda_1 dt$.
- The probability that it decays by the second process is $\lambda_2 dt$.

Since the nucleus can decay by **either** the first process **or** the second process, the total probability of decay in time $dt$ is the sum of the two probabilities:

$$
P_{\text{total}} = \lambda_1 dt + \lambda_2 dt
$$

If $\lambda$ is the **effective decay constant** of the nucleus, then by definition the total probability of decay in time $dt$ is also $\lambda dt$. Equating the two expressions:

$$
\lambda dt = \lambda_1 dt + \lambda_2 dt
$$

Dividing both sides by $dt$ gives the effective decay constant:

$$
\lambda = \lambda_1 + \lambda_2
$$

Now substitute $\lambda = \frac{\ln 2}{t}$, $\lambda_1 = \frac{\ln 2}{t_1}$, and $\lambda_2 = \frac{\ln 2}{t_2}$, where $t$ is the **effective half-life** of the nucleus:

$$
\frac{\ln 2}{t} = \frac{\ln 2}{t_1} + \frac{\ln 2}{t_2}
$$

Dividing both sides by $\ln 2$ yields the effective half-life relation:

$$
\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}
$$

Equivalently, solving for $t$:

$$
t = \frac{t_1 t_2}{t_1 + t_2}
$$

---

## Constant Rate Production with Radioactive Decay

In nuclear reactors, medical isotope factories, or cosmic-ray interactions in the atmosphere, a radioactive substance $A$ is often **produced at a constant rate $R$** (nuclei per second) while it simultaneously **decays with decay constant $\lambda$** into a stable substance $B$.

```mermaid
flowchart LR
    F["Factory (Constant Rate R)"] -->|"R"| A["Radioactive A (decay constant lambda)"]
    A -->|"lambda"| B["Stable B"]
```

**Intuition:** At $t = 0$, there are no nuclei of $A$, so no decay happens yet $N_A$ grows at rate $R$. As $N_A$ increases, the decay rate $\lambda N_A$ also grows, slowing down the net accumulation of $A$. Eventually, the decay rate catches up to the production rate ($\lambda N_A = R$), and the number of nuclei of $A$ levels off at a **maximum steady value**, while stable $B$ keeps accumulating.

### Step-by-Step Derivation of $N_A(t)$, $N_B(t)$, and Maximum Nuclei of $A$

Assume the production of $A$ starts at $t = 0$ (so at $t = 0$, $N_A = 0$ and $N_B = 0$). Let $N$ (or $N_A$) be the number of active nuclei of $A$ at any time $t$.

In each second, $R$ nuclei of $A$ are added by the factory and $\lambda N$ nuclei of $A$ decay into $B$. Therefore, the net rate of change of $N$ is:

$$
\frac{dN}{dt} = R - \lambda N
$$

Separating the variables and integrating from $N = 0$ at $t = 0$ to $N$ at time $t$:

$$
\int_0^N \frac{dN}{R - \lambda N} = \int_0^t dt
$$

Evaluating the integrals gives:

$$
\left[ -\frac{1}{\lambda} \ln(R - \lambda N) \right]_0^N = t
$$

$$
\ln\left(\frac{R - \lambda N}{R}\right) = -\lambda t
$$

Taking the exponential on both sides:

$$
1 - \frac{\lambda N}{R} = e^{-\lambda t}
$$

Solving for $N_A(t)$:

$$
N_A(t) = \frac{R}{\lambda}\left(1 - e^{-\lambda t}\right)
$$

Next, find the number of nuclei of stable $B$ at any time $t$. Since the factory produces $A$ at a constant rate $R$, the **total number of nuclei produced** in time $t$ is $Rt$. Every produced nucleus is either still $A$ or has decayed into $B$, so:

$$
N_B(t) = Rt - N_A(t)
$$

Substituting $N_A(t)$:

$$
N_B(t) = Rt - \frac{R}{\lambda}\left(1 - e^{-\lambda t}\right) = \frac{R}{\lambda}\left(\lambda t - 1 + e^{-\lambda t}\right)
$$

Finally, to find the **maximum number of nuclei of $A$** present at any time during its formation, notice that $1 - e^{-\lambda t}$ increases monotonically and approaches $1$ as $t \to \infty$ (equivalently, $\frac{dN}{dt} = 0$ when $R - \lambda N = 0$). Thus:

$$
N_{A,\max} = \frac{R}{\lambda}
$$

---

## Successive Radioactive Decay

What happens when a parent nucleus $A$ decays into a daughter nucleus $B$, and **$B$ is itself radioactive**, decaying into a stable nucleus $C$?

![Graph showing the buildup and decay of daughter isotopes over time in a successive radioactive decay chain.](assets/successive-decay-chain.webp)
*Figure: Time evolution of parent and daughter isotope quantities in a multi-step successive radioactive decay chain.*

```mermaid
flowchart LR
    A["Parent A (lambda_1 or lambda_p)"] -->|"lambda_1"| B["Daughter B (lambda_2 or lambda_d)"]
    B -->|"lambda_2"| C["Stable C"]
```

**Intuition:** The daughter $B$ is caught in a tug-of-war: it is being **created** by the decay of $A$ (at rate $\lambda_p N_p$) and **destroyed** by its own decay into $C$ (at rate $\lambda_d N_d$). Whether $B$ piles up or disappears quickly depends on how $\lambda_1$ (parent) compares to $\lambda_2$ (daughter).

### Condition for Constant Number of Daughter Nuclei

Let $\lambda_p$ and $\lambda_d$ be the decay constants of the parent and daughter nuclei, and let $N_p$ and $N_d$ be the numbers of parent and daughter nuclei at time $t$.

In a short time interval from $t$ to $t + dt$:
- The number of parent nuclei decaying (which equals the number of daughter nuclei **formed**) is $\lambda_p N_p dt$.
- The number of daughter nuclei **decaying** during the same interval is $\lambda_d N_d dt$.

The number of daughter nuclei $N_d$ remains constant when the rate of formation equals the rate of decay:

$$
\lambda_p N_p dt = \lambda_d N_d dt
$$

Canceling $dt$ gives the equilibrium condition:

$$
\lambda_p N_p = \lambda_d N_d
$$

### Limiting Cases for $A \to B \to C$

Suppose we start at $t = 0$ with $N_0$ nuclei of $A$ (decay constant $\lambda_1$), zero nuclei of $B$ (decay constant $\lambda_2$), and zero nuclei of $C$. At any time $t$, the parent nuclei follow the standard exponential decay law:

$$
N_1(t) = N_0 e^{-\lambda_1 t}
$$

Two important limiting cases simplify the behavior of $N_2(t)$ without needing the full general solution:

### Case (i): $\lambda_1 > \lambda_2$ (Parent Decays Fast, Daughter Decays Slowly)

When $\lambda_1 > \lambda_2$, $A$ decays very fast into $B$, and $B$ then decays slowly into $C$. Practically, $N_1$ vanishes in a very short time, leaving $B$ with almost all $N_0$ nuclei as its initial population. Thereafter, $B$ decays at its own slow rate $\lambda_2$:

$$
N_1(t) = N_0 e^{-\lambda_1 t}
$$

$$
N_2(t) \approx N_0 e^{-\lambda_2 t}
$$

### Case (ii): $\lambda_1 \ll \lambda_2$ (Parent Decays Slowly, Daughter Is Highly Unstable)

When $\lambda_1 \ll \lambda_2$, $B$ is highly unstable and decays into $C$ almost as soon as it is formed. Therefore, its rate of formation is approximately equal to its rate of decay:

$$
\lambda_1 N_1 \approx \lambda_2 N_2
$$

Solving for $N_2$ and substituting $N_1 = N_0 e^{-\lambda_1 t}$:

$$
N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_1 = \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}
$$

Notice that in this regime, the daughter population $N_2$ decays at the **parent's** slow decay constant $\lambda_1$, maintaining a nearly constant ratio $\frac{N_2}{N_1} \approx \frac{\lambda_1}{\lambda_2}$!

---

## Progressive Worked Examples

### Example 1: Effective Half-Life and Remaining Nuclei in Parallel Decay

A radioactive nucleus can decay by two simultaneous processes with half-lives $t_1 = 10\text{ hours}$ and $t_2 = 15\text{ hours}$. Find (a) the effective half-life of the nucleus, and (b) the fraction of active nuclei remaining after $12\text{ hours}$.

**Idea / Strategy:** Use the parallel decay half-life relation $\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$ to find the effective half-life $t$, then count how many effective half-lives fit into $12\text{ hours}$ using $N = N_0 \left(\frac{1}{2}\right)^n$.

**Step 1: Find the effective half-life $t$.**

$$
\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2} = \frac{1}{10} + \frac{1}{15} = \frac{3 + 2}{30} = \frac{5}{30} = \frac{1}{6}\text{ hour}^{-1}
$$

$$
t = 6\text{ hours}
$$

**Step 2: Find the fraction remaining after $12\text{ hours}$.**
The number of effective half-lives elapsed is:

$$
n = \frac{12\text{ hours}}{6\text{ hours}} = 2
$$

Therefore, the remaining fraction is:

$$
\frac{N}{N_0} = \left(\frac{1}{2}\right)^2 = \frac{1}{4}
$$

---

### Example 2: Factory Production with Simultaneous Decay

A factory produces a radioactive substance $A$ at a constant rate $R = 2 \times 10^{10}\text{ nuclei/s}$, starting at $t = 0$. Substance $A$ decays into stable substance $B$ with decay constant $\lambda = 0.2\text{ s}^{-1}$. Find (a) the maximum number of nuclei of $A$ possible, (b) the number of nuclei of $A$ at $t = 5\text{ s}$ (leave in terms of $e$), and (c) the number of nuclei of $B$ at $t = 5\text{ s}$.

**Idea / Strategy:** Apply the constant-rate production formulas $N_{A,\max} = \frac{R}{\lambda}$, $N_A(t) = \frac{R}{\lambda}(1 - e^{-\lambda t})$, and $N_B(t) = Rt - N_A(t)$.

**Step 1: Maximum number of nuclei of $A$.**

$$
N_{A,\max} = \frac{R}{\lambda} = \frac{2 \times 10^{10}\text{ s}^{-1}}{0.2\text{ s}^{-1}} = 10^{11}\text{ nuclei}
$$

**Step 2: Number of nuclei of $A$ at $t = 5\text{ s}$.**
Note that $\lambda t = (0.2\text{ s}^{-1})(5\text{ s}) = 1$:

$$
N_A(5) = \frac{R}{\lambda}\left(1 - e^{-\lambda t}\right) = 10^{11}\left(1 - e^{-1}\right)\text{ nuclei}
$$

**Step 3: Number of nuclei of $B$ at $t = 5\text{ s}$.**
Total nuclei of $A$ produced in $5\text{ s}$ is $Rt = (2 \times 10^{10})(5) = 10^{11}$. Subtracting $N_A(5)$ (or using $\frac{R}{\lambda}(\lambda t - 1 + e^{-\lambda t})$):

$$
N_B(5) = 10^{11}\left(1 - 1 + e^{-1}\right) = 10^{11} e^{-1}\text{ nuclei}
$$

---

### Example 3: Successive Decay Equilibrium and Limiting Case

In a successive decay chain $A \to B \to C$, the parent $A$ has decay constant $\lambda_1 = 10^{-5}\text{ s}^{-1}$ and the daughter $B$ has decay constant $\lambda_2 = 10^{-2}\text{ s}^{-1}$. At $t = 0$, a sample contains $N_0 = 10^{12}$ nuclei of $A$ and no $B$ or $C$.
(a) What condition holds when the number of daughter nuclei is momentarily constant?
(b) Estimate the number of daughter nuclei $N_2$ at $t = 10^5\text{ s}$.

**Idea / Strategy:** Check the ratio of decay constants: since $\lambda_1 \ll \lambda_2$ ($10^{-5} \ll 10^{-2}$), $B$ is highly unstable and decays as fast as it is formed, so $\lambda_1 N_1 \approx \lambda_2 N_2$.

**Step 1: Condition for constant daughter nuclei.**
The number of daughter nuclei is constant when its rate of formation equals its rate of decay:

$$
\lambda_1 N_1 = \lambda_2 N_2
$$

**Step 2: Estimate $N_2$ at $t = 10^5\text{ s}$.**
Since $\lambda_1 \ll \lambda_2$, we use the limiting-case formula:

$$
N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}
$$

At $t = 10^5\text{ s}$, $\lambda_1 t = (10^{-5}\text{ s}^{-1})(10^5\text{ s}) = 1$:

$$
N_2(10^5) \approx \left(\frac{10^{-5}}{10^{-2}}\right) \left(10^{12}\right) e^{-1} = 10^{-3} \times 10^{12} \times e^{-1} = 10^9 e^{-1}\text{ nuclei}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Effective decay constant (parallel) | $\lambda = \lambda_1 + \lambda_2$ | Combined decay constant ($\text{s}^{-1}$) |
| Effective half-life (parallel) | $\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$ | Combined half-life (time units) |
| Net rate (constant production) | $\frac{dN}{dt} = R - \lambda N$ | Net rate of change of $A$ ($\text{s}^{-1}$) |
| Active nuclei $A$ (production) | $N_A(t) = \frac{R}{\lambda}\left(1 - e^{-\lambda t}\right)$ | Nuclei of $A$ at time $t$ (dimensionless) |
| Stable nuclei $B$ (production) | $N_B(t) = \frac{R}{\lambda}\left(\lambda t - 1 + e^{-\lambda t}\right)$ | Nuclei of $B$ at time $t$ (dimensionless) |
| Maximum nuclei of $A$ (production) | $N_{A,\max} = \frac{R}{\lambda}$ | Steady-state limit of $N_A$ (dimensionless) |
| Constant daughter nuclei condition | $\lambda_p N_p = \lambda_d N_d$ | Formation rate equals decay rate ($\text{s}^{-1}$) |
| Successive decay ($\lambda_1 > \lambda_2$) | $N_1 = N_0 e^{-\lambda_1 t}$, $N_2 \approx N_0 e^{-\lambda_2 t}$ | $A$ vanishes fast; $B$ decays slowly |
| Successive decay ($\lambda_1 \ll \lambda_2$) | $N_2 \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}$ | Formation rate $\approx$ decay rate for $B$ |

---

## Common Mistakes and JEE Traps

1. **Adding half-lives in parallel decay**
   - **Wrong:** $t = t_1 + t_2$ (thinking two decay modes make the sample last longer).
   - **Right:** $\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2}$. Decay **constants** add ($\lambda = \lambda_1 + \lambda_2$), so half-lives combine like resistors in parallel and the effective half-life is always smaller than both $t_1$ and $t_2$.

2. **Confusing total produced nuclei with $N_B(t)$**
   - **Wrong:** Assuming $N_B(t) = Rt$ in factory production.
   - **Right:** $Rt$ is the total number of $A$ nuclei produced up to time $t$. Some of them have not decayed yet ($N_A$), so $N_B(t) = Rt - N_A(t) = \frac{R}{\lambda}(\lambda t - 1 + e^{-\lambda t})$.

3. **Using the wrong exponential in $\lambda_1 \ll \lambda_2$ successive decay**
   - **Wrong:** Writing $N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_2 t}$.
   - **Right:** Because $\lambda_1 N_1 \approx \lambda_2 N_2$, $N_2$ tracks $N_1$, so it carries the **parent's** exponential $e^{-\lambda_1 t}$: $N_2(t) \approx \frac{\lambda_1}{\lambda_2} N_0 e^{-\lambda_1 t}$.

4. **Thinking $N_p = N_d$ when daughter nuclei are constant**
   - **Wrong:** Setting $N_p = N_d$ when $N_d$ is constant.
   - **Right:** The **activities** (rates) are equal: $\lambda_p N_p = \lambda_d N_d$, not the numbers of nuclei.

---

## Quick Check (Try It Yourself)

1. A radioactive isotope decays simultaneously via $\alpha$-emission with a half-life of $20\text{ min}$ and $\beta$-emission with a half-life of $60\text{ min}$. What is its effective half-life?

<details>
<summary>Show Answer & Explanation</summary>

Using the parallel decay formula:

$$
\frac{1}{t} = \frac{1}{t_1} + \frac{1}{t_2} = \frac{1}{20} + \frac{1}{60} = \frac{3 + 1}{60} = \frac{4}{60} = \frac{1}{15}\text{ min}^{-1}
$$

So the effective half-life is $t = 15\text{ min}$.

</details>

2. A reactor produces a radioactive nuclide $A$ at a constant rate $R = 5 \times 10^8\text{ s}^{-1}$. If the decay constant of $A$ is $\lambda = 2.5 \times 10^{-3}\text{ s}^{-1}$, what is the maximum number of nuclei of $A$ that can ever be present in the reactor?

<details>
<summary>Show Answer & Explanation</summary>

The number of nuclei of $A$ reaches its maximum when the decay rate equals the production rate ($R - \lambda N = 0$):

$$
N_{A,\max} = \frac{R}{\lambda} = \frac{5 \times 10^8\text{ s}^{-1}}{2.5 \times 10^{-3}\text{ s}^{-1}} = 2 \times 10^{11}\text{ nuclei}
$$

</details>

3. In a decay chain $A \to B \to C$, the parent $A$ has a decay constant $\lambda_p = 4 \times 10^{-6}\text{ s}^{-1}$ and the daughter $B$ has $\lambda_d = 2 \times 10^{-3}\text{ s}^{-1}$. At an instant when $N_p = 5 \times 10^{12}$ and the number of daughter nuclei is constant, how many daughter nuclei $N_d$ are present?

<details>
<summary>Show Answer & Explanation</summary>

For constant daughter nuclei, the rate of formation equals the rate of decay ($\lambda_p N_p = \lambda_d N_d$):

$$
N_d = \frac{\lambda_p}{\lambda_d} N_p = \frac{4 \times 10^{-6}}{2 \times 10^{-3}} \times 5 \times 10^{12} = 2 \times 10^{-3} \times 5 \times 10^{12} = 10^{10}\text{ nuclei}
$$

</details>

