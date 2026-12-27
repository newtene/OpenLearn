## Introduction

In many real-world and JEE probability problems, we are not just interested in whether a single event occurs, but in a **numerical quantity** determined by the outcome of a random experiment. For instance, when you draw three balls from an urn, you might count how many are red; when two players stop a match early, you might want to know how much prize money each player should fairly expect.

To handle these situations systematically, we assign a numerical value to every outcome in the sample space using a **random variable**, organize those values and their chances into a **probability distribution**, and summarize the distribution using its **mean**, **variance**, **standard deviation**, and **mathematical expectation**.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with sample spaces, mutually exclusive and exhaustive events, conditional probability, the multiplication theorem, and basic combinations (${}^nC_r$).

---

## Discrete vs. Continuous Random Variables

A **random variable** is a real-valued variable whose value is determined by the outcome of a random experiment. Depending on the set of values it can take, a random variable is classified into two types:

1. **Discrete Random Variable:** A random variable is called a **discrete random variable** if it can take only **finitely many** (or countably distinct) values.
   - *Intuition:* You can list all possible values one by one, typically because you are *counting* something.
   - *Example:* In the experiment of drawing three cards from a pack of playing cards, the random variable "number of kings drawn" is a discrete random variable taking values $0, 1, 2,$ or $3$.

2. **Continuous Random Variable:** A random variable is called a **continuous random variable** if it can take **any value between certain limits** (an interval of real numbers).
   - *Intuition:* Instead of counting isolated outcomes, you are *measuring* a quantity on a continuous scale.
   - *Example:* The height or weight of students in a class are continuous random variables.

| Feature | Discrete Random Variable | Continuous Random Variable |
| :--- | :--- | :--- |
| **Nature of Values** | Isolated, countable (finitely many) values | Any value within a continuous interval |
| **Typical Action** | Counting | Measuring |
| **Examples** | Number of kings in 3 drawn cards ($0, 1, 2, 3$); number of bad eggs drawn | Height of students; weight of students |

### Example 1: Identifying Random Variable Types (Easy)

**Idea / Strategy:** Check whether the quantity being recorded is obtained by *counting* distinct outcomes (discrete) or *measuring* across a continuous interval (continuous).

Classify the following random variables as discrete or continuous:
1. $X =$ number of red balls obtained when 3 balls are drawn from a bag containing 5 white and 4 red balls.
2. $Y =$ weight of a randomly chosen student in a class.

**Solution:**
1. When 3 balls are drawn, the number of red balls can only be $0, 1, 2,$ or $3$. Since $X$ takes only finitely many values, $X$ is a **discrete random variable**.
2. Weight can take any real value within a physical range (for example, any value between $40\text{ kg}$ and $90\text{ kg}$). Since $Y$ can take any value between certain limits, $Y$ is a **continuous random variable**.

---

## Probability Distribution of a Discrete Random Variable

Let $x$ be a discrete random variable assuming values $x_1, x_2, x_3, \dots, x_n$ corresponding to the various outcomes of a random experiment.

![Probability mass function of a discrete random variable](assets/discrete-probability-distribution.webp)
*Figure: Graphical representation of a discrete probability distribution pairing each outcome value with its probability.*

Suppose the probability of occurrence of $x = x_i$ is $P(x_i) = p_i$ for $1 \le i \le n$. Because the values $x_1, x_2, \dots, x_n$ cover all possible mutually exclusive and exhaustive outcomes of the experiment, their probabilities must satisfy:

$$
p_i \ge 0 \quad \text{for all } 1 \le i \le n
$$

$$
p_1 + p_2 + p_3 + \dots + p_n = 1
$$

- The function $P(x_i) = p_i$ ($1 \le i \le n$) is called the **probability function** of the random variable $x$.
- The set $\{P(x_1), P(x_2), P(x_3), \dots, P(x_n)\}$ (often displayed in a table pairing each $x_i$ with $p_i$) is called the **probability distribution** of $x$.

### Example 2: Finding an Unknown Constant in a Probability Distribution (Easy)

**Idea / Strategy:** For any valid discrete probability distribution, the sum of all probabilities must equal $1$, and every individual probability must be non-negative.

A discrete random variable $X$ takes values $1, 2, 3, 4$ with probabilities $k, 2k, 3k,$ and $4k$ respectively. Find the value of $k$ and write the probability distribution of $X$.

**Solution:**
Since $X$ has a valid probability distribution, the sum of probabilities must be $1$:

$$
\sum_{i=1}^{4} p_i = 1
$$

$$
k + 2k + 3k + 4k = 1
$$

$$
10k = 1 \implies k = \frac{1}{10}
$$

Check non-negativity: Since $k = \frac{1}{10} > 0$, all probabilities $p_1 = \frac{1}{10}$, $p_2 = \frac{2}{10}$, $p_3 = \frac{3}{10}$, and $p_4 = \frac{4}{10}$ lie in $[0, 1]$.

| $x$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- |
| $P(x)$ | $\frac{1}{10}$ | $\frac{2}{10}$ | $\frac{3}{10}$ | $\frac{4}{10}$ |

### Example 3: Probability Distribution of Red Balls Drawn Without Replacement (Medium)

**Idea / Strategy:** List all possible values of the random variable $x$ ("number of red balls"), then compute $P(x = k)$ for each $k$ using conditional probabilities across the three sequential draws without replacement.

Three balls are drawn one by one without replacement from a bag containing $5$ white and $4$ red balls. Find the probability distribution of the number of red balls drawn.

**Solution:**
Total number of balls $= 5 + 4 = 9$.
Let $x$ denote the discrete random variable "number of red balls drawn". Since $3$ balls are drawn, the possible values of $x$ are $0, 1, 2,$ and $3$.

Let $R_i$ be the event of drawing a red ball from the bag in the $i^{\text{th}}$ draw ($i = 1, 2, 3$), and $\bar{R}_i$ be the event of not drawing a red ball (drawing a white ball) in the $i^{\text{th}}$ draw.

**Case 1: $x = 0$ (no red balls drawn, i.e., all three are white)**

$$
P(x = 0) = P(\bar{R}_1 \bar{R}_2 \bar{R}_3) = P(\bar{R}_1) P(\bar{R}_2 \mid \bar{R}_1) P(\bar{R}_3 \mid \bar{R}_1 \bar{R}_2)
$$

$$
P(x = 0) = \frac{5}{9} \times \frac{4}{8} \times \frac{3}{7} = \frac{60}{504} = \frac{5}{42}
$$

**Case 2: $x = 1$ (exactly one red ball drawn)**
The red ball can appear on the 1st, 2nd, or 3rd draw:

$$
P(x = 1) = P(R_1 \bar{R}_2 \bar{R}_3 \text{ or } \bar{R}_1 R_2 \bar{R}_3 \text{ or } \bar{R}_1 \bar{R}_2 R_3)
$$

$$
P(x = 1) = \left(\frac{4}{9} \times \frac{5}{8} \times \frac{4}{7}\right) + \left(\frac{5}{9} \times \frac{4}{8} \times \frac{4}{7}\right) + \left(\frac{5}{9} \times \frac{4}{8} \times \frac{4}{7}\right)
$$

$$
P(x = 1) = \frac{80 + 80 + 80}{504} = \frac{240}{504} = \frac{10}{21}
$$

**Case 3: $x = 2$ (exactly two red balls drawn)**
The single white ball can appear on the 3rd, 2nd, or 1st draw:

$$
P(x = 2) = P(R_1 R_2 \bar{R}_3 \text{ or } R_1 \bar{R}_2 R_3 \text{ or } \bar{R}_1 R_2 R_3)
$$

$$
P(x = 2) = \left(\frac{4}{9} \times \frac{3}{8} \times \frac{5}{7}\right) + \left(\frac{4}{9} \times \frac{5}{8} \times \frac{3}{7}\right) + \left(\frac{5}{9} \times \frac{4}{8} \times \frac{3}{7}\right)
$$

$$
P(x = 2) = \frac{60 + 60 + 60}{504} = \frac{180}{504} = \frac{5}{14}
$$

**Case 4: $x = 3$ (all three balls are red)**

$$
P(x = 3) = P(R_1 R_2 R_3) = \frac{4}{9} \times \frac{3}{8} \times \frac{2}{7} = \frac{24}{504} = \frac{1}{21}
$$

**Verification:** Check that the probabilities sum to $1$:

$$
\frac{5}{42} + \frac{10}{21} + \frac{5}{14} + \frac{1}{21} = \frac{5 + 20 + 15 + 2}{42} = \frac{42}{42} = 1
$$

The required probability distribution is:

| $x$ | $0$ | $1$ | $2$ | $3$ |
| :--- | :--- | :--- | :--- | :--- |
| $P(x)$ | $\frac{5}{42}$ | $\frac{10}{21}$ | $\frac{5}{14}$ | $\frac{1}{21}$ |

---

## Mean, Variance, and Standard Deviation

Once we have the probability distribution of a discrete random variable $X$ assuming values $x_1, x_2, \dots, x_n$ with probabilities $p_1, p_2, \dots, p_n$ (where $\sum_{i=1}^n p_i = 1$), we summarize its center and spread using three quantities:

### 1. Mean ($\mu$)

The **mean** $\mu$ is the weighted average of the possible values $x_i$, where each value is weighted by its probability $p_i$:

$$
\mu = \frac{\sum_{i=1}^n p_i x_i}{\sum_{i=1}^n p_i} = \sum_{i=1}^n x_i p_i \quad \left(\text{since } \sum_{i=1}^n p_i = 1\right)
$$

### 2. Variance ($\sigma^2$)

The **variance** $\sigma^2$ measures how spread out the values of $X$ are around the mean $\mu$. It is defined as the probability-weighted average of the squared deviations $(x_i - \mu)^2$:

$$
\sigma^2 = \sum_{i=1}^n p_i (x_i - \mu)^2
$$

**Step-by-Step Derivation of the Shortcut Formula:**
Expanding $(x_i - \mu)^2$:

$$
\sigma^2 = \sum_{i=1}^n p_i \left(x_i^2 - 2\mu x_i + \mu^2\right)
$$

Distributing the summation across the three terms:

$$
\sigma^2 = \sum_{i=1}^n p_i x_i^2 - 2\mu \sum_{i=1}^n p_i x_i + \mu^2 \sum_{i=1}^n p_i
$$

Using $\sum_{i=1}^n p_i x_i = \mu$ and $\sum_{i=1}^n p_i = 1$:

$$
\sigma^2 = \sum_{i=1}^n p_i x_i^2 - 2\mu(\mu) + \mu^2(1) = \sum_{i=1}^n p_i x_i^2 - \mu^2
$$

Notice that $\sigma^2 \ge 0$ always, because it is a sum of non-negative terms $p_i(x_i - \mu)^2$.

### 3. Standard Deviation ($SD$)

The **standard deviation** is the non-negative square root of the variance, bringing the measure of spread back to the original units of $X$:

$$
SD = +\sqrt{\sigma^2}
$$

### Example 4: Tabular Mean Computation (Easy)

**Idea / Strategy:** Set up a table with columns $x_i$, $p_i$, and $p_i x_i$, verify that $\sum p_i = 1$, and sum the $p_i x_i$ column.

Find the mean of the following probability distribution:

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $p_i$ | $0.1$ | $0.2$ | $0.1$ | $0.3$ | $0.2$ | $0.1$ |

**Solution:**
First, check the sum of probabilities:

$$
\sum_{i=1}^6 p_i = 0.1 + 0.2 + 0.1 + 0.3 + 0.2 + 0.1 = 1
$$

Now compute $\sum_{i=1}^6 x_i p_i$:

$$
\text{Mean } (\mu) = \frac{x_1 p_1 + x_2 p_2 + x_3 p_3 + x_4 p_4 + x_5 p_5 + x_6 p_6}{p_1 + p_2 + p_3 + p_4 + p_5 + p_6}
$$

$$
\mu = \frac{1(0.1) + 2(0.2) + 3(0.1) + 4(0.3) + 5(0.2) + 6(0.1)}{1}
$$

$$
\mu = 0.1 + 0.4 + 0.3 + 1.2 + 1.0 + 0.6 = 3.6
$$

### Example 5: Mean and Variance of Bad Eggs Drawn (Medium–JEE Level)

**Idea / Strategy:** Since $3$ eggs are drawn simultaneously, use combinations (${}^nC_r$) to find the probability of drawing $x = 0, 1, 2$ bad eggs, then build a table for $p_i x_i$ and $p_i x_i^2$ to compute $\mu$ and $\sigma^2$.

Two bad eggs are accidentally mixed with $10$ good eggs. $3$ eggs are drawn simultaneously from the basket. Find the mean and variance of the number of bad eggs drawn.

**Solution:**
Total number of eggs $= 2 + 10 = 12$.
Total number of ways to draw $3$ eggs simultaneously is ${}^{12}C_3 = \frac{12 \times 11 \times 10}{3 \times 2 \times 1} = 220$.

Let $x$ denote the number of bad eggs drawn. Since there are only $2$ bad eggs, the possible values of $x$ are $0, 1,$ and $2$.

- **For $x = 0$ (all 3 eggs are good):**

$$
P(0) = \frac{{}^{10}C_3}{{}^{12}C_3} = \frac{10 \times 9 \times 8}{12 \times 11 \times 10} = \frac{6}{11}
$$

- **For $x = 1$ (1 bad egg and 2 good eggs):**

$$
P(1) = \frac{{}^{2}C_1 \times {}^{10}C_2}{{}^{12}C_3} = \frac{2 \times 45}{220} = \frac{90}{220} = \frac{9}{22}
$$

- **For $x = 2$ (2 bad eggs and 1 good egg):**

$$
P(2) = \frac{{}^{2}C_2 \times {}^{10}C_1}{{}^{12}C_3} = \frac{1 \times 10}{220} = \frac{1}{22}
$$

Now construct the computation table:

| $x_i$ | $p_i$ | $p_i x_i$ | $p_i x_i^2$ |
| :--- | :--- | :--- | :--- |
| $0$ | $\frac{6}{11}$ | $0$ | $0$ |
| $1$ | $\frac{9}{22}$ | $\frac{9}{22}$ | $\frac{9}{22}$ |
| $2$ | $\frac{1}{22}$ | $\frac{2}{22}$ | $\frac{4}{22}$ |

**Mean ($\mu$):**

$$
\mu = \sum p_i x_i = 0 + \frac{9}{22} + \frac{2}{22} = \frac{11}{22} = \frac{1}{2}
$$

**Variance ($\sigma^2$):**
First compute $\sum p_i x_i^2$:

$$
\sum p_i x_i^2 = 0 + \frac{9}{22} + \frac{4}{22} = \frac{13}{22}
$$

Now apply $\sigma^2 = \sum p_i x_i^2 - \mu^2$:

$$
\sigma^2 = \frac{13}{22} - \left(\frac{1}{2}\right)^2 = \frac{13}{22} - \frac{1}{4} = \frac{26 - 11}{44} = \frac{15}{44}
$$

*(Check: $\sigma^2 = \frac{15}{44} > 0$, as required. If standard deviation is also asked, $SD = \sqrt{\frac{15}{44}}$.)*

---

## Mathematical Expectation ($P \times M$)

Mathematical expectation connects probability to practical decision-making, games of chance, and fair division of stakes.

If $P$ represents a person's chance of success in any venture and $M$ is the sum of money (or reward) which they will receive in case of success, then the amount denoted by $P \times M$ (or $PM$) is called their **mathematical expectation**:

$$
\text{Expectation} = P \times M
$$

When multiple mutually exclusive outcomes exist with probabilities $P_i$ and corresponding rewards $M_i$, each player's fair share of a prize $M$ is $P(\text{player wins}) \times M$.

### Example 6: 4-Player Tournament Prize Expectation (Easy–Medium)

**Idea / Strategy:** Express each player's winning probability in terms of a single proportionality constant $k$, use $\sum P(P_i) = 1$ to find $k$, and then multiply each probability by the total prize money $M = 10000$.

$4$ players $P_i$ ($i = 1, 2, 3, 4$) take part in a tournament, where there is only one winner and the chance of $P_i$ being the winner is proportional to $i$. If the prize money is Rs. $10,000$, then find the amount which the players can expect.

**Solution:**
Since the probability of $P_i$ winning is proportional to $i$, let:

$$
P(P_i) = k i \quad \text{for } i = 1, 2, 3, 4
$$

where $k > 0$ is a constant of proportionality.

Because there is only one winner, the four events are mutually exclusive and exhaustive, so their probabilities sum to $1$:

$$
P(P_1) + P(P_2) + P(P_3) + P(P_4) = 1
$$

$$
k + 2k + 3k + 4k = 1 \implies 10k = 1 \implies k = \frac{1}{10}
$$

Now compute each player's probability and expected prize money ($P(P_i) \times 10000$):

- **Player $P_1$:** $P(P_1) = \frac{1}{10} \implies \text{Expectation} = \frac{1}{10} \times 10,000 = \text{Rs. } 1000$
- **Player $P_2$:** $P(P_2) = \frac{2}{10} \implies \text{Expectation} = \frac{2}{10} \times 10,000 = \text{Rs. } 2000$
- **Player $P_3$:** $P(P_3) = \frac{3}{10} \implies \text{Expectation} = \frac{3}{10} \times 10,000 = \text{Rs. } 3000$
- **Player $P_4$:** $P(P_4) = \frac{4}{10} \implies \text{Expectation} = \frac{4}{10} \times 10,000 = \text{Rs. } 4000$

*(Check: $1000 + 2000 + 3000 + 4000 = 10,000$, accounting for the entire prize pool.)*

### Example 7: Fair Division of Prize Money in an Interrupted Game (JEE Level)

**Idea / Strategy:** A fair division gives each player their mathematical expectation $P(\text{win}) \times M$ if the game had continued. List all mutually exclusive ways player $A$ can score the needed $3$ points before player $B$ scores $2$ points.

Two players of equal skill $A$ and $B$ are playing a game. They leave off playing (due to some force majeure conditions) when $A$ wants $3$ points and $B$ wants $2$ to win. If the prize money is Rs. $16000$, how can the referee divide the money in a fair way?

**Solution:**
Since $A$ and $B$ have equal skill, in any single round:

$$
P(A \text{ scores a point}) = P(B \text{ scores a point}) = \frac{1}{2}
$$

For $A$ to win the match from this point, $A$ must score $3$ points before $B$ scores $2$ points. Note that the game must end in at most $3 + 2 - 1 = 4$ more rounds.

The mutually exclusive sequences in which $A$ wins are:
1. **$A$ wins in 3 rounds** ($AAA$): probability $= \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$.
2. **$A$ wins in 4 rounds** ($B$ wins $1$ of the first $3$ rounds, and $A$ wins the $4^{\text{th}}$ round):
   - $BAAA$: probability $= \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{16}$
   - $ABAA$: probability $= \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{16}$
   - $AABA$: probability $= \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{16}$

Adding these mutually exclusive probabilities gives the probability that $A$ succeeds:

$$
P(A \text{ wins}) = \frac{1}{8} + \frac{1}{16} + \frac{1}{16} + \frac{1}{16} = \frac{5}{16}
$$

Since either $A$ or $B$ must win:

$$
P(B \text{ wins}) = 1 - \frac{5}{16} = \frac{11}{16}
$$

Now compute each player's mathematical expectation:

- **$A$'s expectation:** $\frac{5}{16} \times 16000 = \text{Rs. } 5000$
- **$B$'s expectation:** $\frac{11}{16} \times 16000 = \text{Rs. } 11000$

Therefore, the referee should give **Rs. $5000$ to $A$** and **Rs. $11000$ to $B$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Discrete Probability Distribution** | $\sum_{i=1}^n p_i = 1$ | $p_i = P(X = x_i) \ge 0$ for all $1 \le i \le n$ |
| **Mean** | $\mu = \sum_{i=1}^n x_i p_i$ | $\sum_{i=1}^n p_i = 1$ |
| **Variance** | $\sigma^2 = \sum_{i=1}^n p_i (x_i - \mu)^2 = \sum_{i=1}^n p_i x_i^2 - \mu^2$ | $\sigma^2 \ge 0$ always |
| **Standard Deviation** | $SD = +\sqrt{\sigma^2}$ | Non-negative square root of variance |
| **Mathematical Expectation** | $E = P \times M$ | $P =$ probability of success, $M =$ reward |

---

## Common Mistakes and JEE Traps

1. **Forgetting to Subtract $\mu^2$ in Variance:**
   - **Wrong:** $\sigma^2 = \sum p_i x_i^2$
   - **Right:** $\sigma^2 = \sum p_i x_i^2 - \mu^2$. Always subtract the square of the mean; otherwise, your variance will be too large (and could even make $\sigma^2$ wrong by $\mu^2$).

2. **Squaring $p_i$ Instead of $x_i$ in $\sum p_i x_i^2$:**
   - **Wrong:** Computing $\sum p_i^2 x_i$ or $(\sum p_i x_i)^2$ for the first term of variance.
   - **Right:** Square only the random variable values $x_i^2$, multiply by $p_i$, sum them up, and then subtract $\mu^2$.

3. **Missing Permutations in Sequential Draws Without Replacement:**
   - **Wrong:** Writing $P(x = 1) = \frac{4}{9} \times \frac{5}{8} \times \frac{4}{7}$ for drawing 1 red ball in 3 sequential draws.
   - **Right:** Account for all positions where the red ball can appear ($R_1\bar{R}_2\bar{R}_3$, $\bar{R}_1 R_2\bar{R}_3$, $\bar{R}_1\bar{R}_2 R_3$), which multiplies the single-sequence probability by $3$.

4. **Including Invalid Ending Sequences in "Points to Win" Problems:**
   - **Wrong:** Counting $AAAB$ as a 4-round sequence where $A$ wins when $A$ already needed only $3$ points.
   - **Right:** The game stops the moment $A$ reaches $3$ points, so the winning player must score their final needed point on the *last* round of that sequence.

---

## Quick Check (Try It Yourself)

1. A discrete random variable $X$ takes values $0, 1, 2$ with probabilities $\frac{1}{4}, \frac{1}{2}, \frac{1}{4}$ respectively. Find its mean $\mu$, variance $\sigma^2$, and standard deviation $SD$.

<details>
<summary>Show Answer & Explanation</summary>

Check sum: $\frac{1}{4} + \frac{1}{2} + \frac{1}{4} = 1$.

$$\mu = 0\left(\frac{1}{4}\right) + 1\left(\frac{1}{2}\right) + 2\left(\frac{1}{4}\right) = 0 + \frac{1}{2} + \frac{1}{2} = 1$$

$$\sum p_i x_i^2 = 0^2\left(\frac{1}{4}\right) + 1^2\left(\frac{1}{2}\right) + 2^2\left(\frac{1}{4}\right) = 0 + \frac{1}{2} + 1 = \frac{3}{2}$$

$$\sigma^2 = \sum p_i x_i^2 - \mu^2 = \frac{3}{2} - 1^2 = \frac{1}{2}$$

$$SD = \sqrt{\frac{1}{2}} = \frac{1}{\sqrt{2}}$$

</details>

2. Three players $P_1, P_2, P_3$ compete in a single-winner tournament where the probability of $P_i$ winning is proportional to $i$. If the prize money is Rs. $12,000$, what is $P_2$'s mathematical expectation?

<details>
<summary>Show Answer & Explanation</summary>

Let $P(P_i) = k i$ for $i = 1, 2, 3$. Since $\sum P(P_i) = 1$:

$$k + 2k + 3k = 1 \implies 6k = 1 \implies k = \frac{1}{6}$$

So $P(P_2) = \frac{2}{6} = \frac{1}{3}$.

$$P_2\text{'s expectation} = P(P_2) \times 12000 = \frac{1}{3} \times 12000 = \text{Rs. } 4000$$

</details>

3. Two players of equal skill $A$ and $B$ stop playing a match when $A$ needs $1$ point and $B$ needs $3$ points to win a prize of Rs. $8000$. How should the referee divide the prize money fairly?

<details>
<summary>Show Answer & Explanation</summary>

Player $B$ can only win if $B$ scores $3$ consecutive points before $A$ scores $1$ point:

$$P(B \text{ wins}) = \frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$$

$$P(A \text{ wins}) = 1 - \frac{1}{8} = \frac{7}{8}$$

- $A$'s expectation $= \frac{7}{8} \times 8000 = \text{Rs. } 7000$
- $B$'s expectation $= \frac{1}{8} \times 8000 = \text{Rs. } 1000$

</details>

