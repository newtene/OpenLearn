---
deckId: "jee-mathematics-differential-equations-variable-separable-and-substitutions-deck-01"
lessonId: "jee-mathematics-differential-equations-variable-separable-and-substitutions"
title: "Separation of Variables and Linear Substitution x + y = t"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Definition, integration rules, singular-solution traps, worked examples, and JEE checks for variable separation and the linear substitution x + y = t."
cardCount: 20
---

# Separation of Variables and Linear Substitution x + y = t

Definition, integration rules, singular-solution traps, worked examples, and JEE checks for variable separation and the linear substitution x + y = t.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** variable-separable, definitions, differential-equations
- **Source:** 1. Separation of Variables

**Front:**
When is a first-order, first-degree differential equation called **variable separable**?

**Hint:**
Think about grouping every $x$-term with $dx$ and every $y$-term with $dy$.

**Solution:**
**Answer:** When it can be rearranged into $A(x)\,dx + B(y)\,dy = 0$, where $A$ depends only on $x$ and $B$ only on $y$.

- The left side contains one pure $x$-term and one pure $y$-term.
- Each term can then be integrated with respect to its own variable.
- Trap: mixed terms such as $f(x+y)$ or $f(xy)$ are not separable without a substitution.

## Card 2

- **Type:** formula
- **Difficulty:** easy
- **Tags:** separation, integration-constant, general-solution
- **Source:** 1. Separation of Variables

**Front:**
After a separable equation is written as $A(x)\,dx + B(y)\,dy = 0$, what is its general integrated form?

**Hint:**
Integrate each separated term with respect to its own variable and include a single arbitrary constant.

**Solution:**
**Answer:** $\int A(x)\,dx + \int B(y)\,dy = c$, where $c$ is an arbitrary constant of integration.

- Integrate $A(x)\,dx$ purely in $x$ and $B(y)\,dy$ purely in $y$.
- One arbitrary constant $c$ represents the family of solution curves.
- Trap: if you divided by $g(y)$ to reach this form, test $g(y)=0$ separately in the original equation.

## Card 3

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** singular-solutions, zero-divisor, domain-check
- **Source:** 1. Separation of Variables

**Front:**
Why must the equation $g(y)=0$ be tested separately after dividing a differential equation by $g(y)$ to separate variables?

**Hint:**
Think about the hidden assumption made whenever both sides are divided by an expression.

**Solution:**
**Answer:** Because division by $g(y)$ assumes $g(y)\neq 0$, so constant solutions satisfying $g(y)=0$ may be lost and must be checked in the original equation.

- Dividing by $g(y)$ is valid only where $g(y)\neq 0$.
- If $g(y_0)=0$, the constant $y=y_0$ has $\frac{dy}{dx}=0$ and must be substituted into the original equation.
- If it satisfies the equation, it is a valid (often singular) solution to report alongside the general family.
- Example: dividing by $(y+1)^{2/3}$ misses the solution $y=-1$.

## Card 4

- **Type:** application
- **Difficulty:** medium
- **Tags:** separation, worked-example, partial-fractions
- **Source:** 1. Separation of Variables

**Front:**
Solve $xy\frac{dy}{dx} = \frac{1+y^2}{1+x^2}(1+x+x^2)$ by separating variables.

**Hint:**
Divide the polynomial numerator by $1+x^2$ before separating the $x$ and $y$ terms.

**Solution:**
**Answer:** $\sqrt{1+y^2} = c\,x\,e^{\tan^{-1}x}$ (for $x\neq 0$).

- Write $\frac{1+x+x^2}{1+x^2} = 1+\frac{x}{1+x^2}$, then separate: $\frac{y}{1+y^2}\,dy = \left(\frac1x+\frac1{1+x^2}\right)dx$.
- Integrate: $\frac12\ln(1+y^2) = \ln|x| + \tan^{-1}x + \ln c$.
- Since $1+y^2>0$ for all real $y$, no real $y$-root is lost; combine logs and exponentiate to get $\sqrt{1+y^2}=c\,x\,e^{\tan^{-1}x}$.
- Trap: forgetting the factor $\frac12$ from the substitution $u=1+y^2$.

## Card 5

- **Type:** application
- **Difficulty:** medium
- **Tags:** fractional-exponent, singular-solution, separation
- **Source:** 1. Separation of Variables

**Front:**
Solve $\frac{dy}{dx} = (x-3)(y+1)^{2/3}$.

**Hint:**
First check whether the factor raised to the fractional power can vanish identically.

**Solution:**
**Answer:** $y=-1$ or $y=\left(\frac{(x-3)^2}{6}+C_0\right)^3-1$.

- Test $y=-1$: then $y'=0$ and the right side is $(x-3)\cdot 0=0$, so $y=-1$ is a solution.
- For $y\neq -1$, separate: $\int \frac{dy}{(y+1)^{2/3}} = \int (x-3)\,dx$.
- Integrate: $3(y+1)^{1/3} = \frac12(x-3)^2 + C$, so $(y+1)^{1/3}=\frac{(x-3)^2}{6}+C_0$.
- Cube both sides and report $y=-1$ separately as well.
- Trap: dropping $y=-1$ because it cannot be obtained from any finite $C_0$.

## Card 6

- **Type:** trap
- **Difficulty:** medium
- **Tags:** lost-solution, separating-divisor, worked-example
- **Source:** 1. Separation of Variables

**Front:**
For $(x^3-y^2x^3)\frac{dy}{dx} + y^3+x^2y^3 = 0$, factoring gives $x^3(1-y^2)y' + y^3(1+x^2)=0$. A student divides by $x^3y^3$ and reports only $\ln\left|\frac{x}{y}\right| = \frac12\left(\frac1{y^2}+\frac1{x^2}\right)+c$. Which valid solution was lost?

**Hint:**
Set the factor you divided out equal to zero and test it in the original equation.

**Solution:**
**Answer:** $y=0$.

- Substituting $y=0$ (so $y'=0$) makes the original equation $0+0=0$, so $y=0$ is valid.
- Dividing by $y^3$ assumed $y\neq 0$, so this constant solution was dropped.
- The complete answer is $y=0$ or the reported logarithmic family.
- Trap: forgetting to check the zero divisor loses this solution.

## Card 7

- **Type:** definition
- **Difficulty:** medium
- **Tags:** singular-solution, general-solution, terminology
- **Source:** Common Mistakes and JEE Traps

**Front:**
In the context of separable differential equations, what is a **singular solution** such as $y=-1$ for $y'=(x-3)(y+1)^{2/3}$?

**Hint:**
Recall why some constant solutions cannot be absorbed into the general family.

**Solution:**
**Answer:** A constant solution lost when dividing by a factor $g(y)$ and not obtainable from the general family for any finite value of the arbitrary constant.

- Here $y=-1$ satisfies the original equation identically.
- The general family $y=\left(\frac{(x-3)^2}{6}+C_0\right)^3-1$ equals $-1$ only if $C_0$ depends on $x$, not for a finite constant $C_0$.
- It must therefore be stated separately alongside the general solution.
- Trap: reporting only the general family and omitting this singular solution.

## Card 8

- **Type:** definition
- **Difficulty:** easy
- **Tags:** linear-substitution, reducible-form, x-plus-y
- **Source:** 2. Reducible Form: Linear Substitution ($x + y = t$)

**Front:**
For a differential equation of the form $\frac{dy}{dx}=f(x+y)$, what substitution reduces it to separable form, and how is $\frac{dy}{dx}$ expressed after substituting?

**Hint:**
Differentiate the combined variable with respect to $x$.

**Solution:**
**Answer:** Put $t=x+y$; then $\frac{dy}{dx}=\frac{dt}{dx}-1$.

- Differentiating $t=x+y$ with respect to $x$ gives $\frac{dt}{dx}=1+\frac{dy}{dx}$.
- Hence $\frac{dy}{dx}=\frac{dt}{dx}-1$.
- Substitution turns $\frac{dy}{dx}=f(x+y)$ into $\frac{dt}{dx}=1+f(t)$.
- Trap: writing $\frac{dy}{dx}=\frac{dt}{dx}$ and forgetting the $-1$.

## Card 9

- **Type:** formula
- **Difficulty:** medium
- **Tags:** linear-substitution, separated-integral, validity
- **Source:** 2. Reducible Form: Linear Substitution ($x + y = t$)

**Front:**
After setting $t=x+y$ in $\frac{dy}{dx}=f(x+y)$, what separable integral is obtained, and what condition is assumed?

**Hint:**
Replace $\frac{dy}{dx}$ using the derivative relation, then move the $1$ to the right side before separating.

**Solution:**
**Answer:** $\frac{dt}{dx}=1+f(t)$, giving $\int \frac{dt}{1+f(t)}=\int dx$ provided $1+f(t)\neq 0$.

- Substituting $\frac{dy}{dx}=\frac{dt}{dx}-1$ gives $\frac{dt}{dx}-1=f(t)$, so $\frac{dt}{dx}=1+f(t)$.
- Separating variables gives $\frac{dt}{1+f(t)}=dx$.
- Condition: $1+f(t)\neq 0$; any roots of $1+f(t)=0$ need separate checking.
- Trap: omitting the $-1$ in $\frac{dy}{dx}=\frac{dt}{dx}-1$ changes the reduced equation.

## Card 10

- **Type:** application
- **Difficulty:** easy
- **Tags:** shifted-substitution, linear-substitution, worked-example
- **Source:** 2. Reducible Form: Linear Substitution ($x + y = t$)

**Front:**
Solve $y' = (x+y+1)^2$ using the substitution $t=x+y+1$.

**Hint:**
Differentiate the entire expression $x+y+1$ with respect to $x$ and simplify before separating.

**Solution:**
**Answer:** $y = \tan(x+C)-x-1$.

- With $t=x+y+1$, $\frac{dt}{dx}=1+\frac{dy}{dx}$, so $\frac{dy}{dx}=\frac{dt}{dx}-1$ and $\frac{dt}{dx}-1=t^2$.
- Thus $\frac{dt}{dx}=1+t^2$, giving $\int \frac{dt}{1+t^2}=\int dx$, so $\tan^{-1}t=x+C$ and $t=\tan(x+C)$.
- Back-substitute $t=x+y+1$: $x+y+1=\tan(x+C)$, hence $y=\tan(x+C)-x-1$.
- Trap: forgetting to back-substitute or losing the constant $+1$ inside $t$.

## Card 11

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** half-angle, trigonometric-substitution, worked-example
- **Source:** 2. Reducible Form: Linear Substitution ($x + y = t$)

**Front:**
For $\frac{dy}{dx}=\cos(x+y)-\sin(x+y)$ with $t=x+y$, how is $\int\frac{dt}{1+\cos t-\sin t}$ reduced using half-angle identities?

**Hint:**
Pair $1$ with $\cos t$ to form a square, then factor the sine term.

**Solution:**
**Answer:** $\int\frac{dt}{1+\cos t-\sin t} = \int\frac{\sec^2(t/2)\,dt}{2\left(1-\tan\frac t2\right)} = -\ln\left|1-\tan\frac t2\right|+C$.

- Using $1+\cos t=2\cos^2\frac t2$ and $\sin t=2\sin\frac t2\cos\frac t2$, the denominator becomes $2\cos^2\frac t2\left(1-\tan\frac t2\right)$.
- Divide by $\cos^2\frac t2$ (assuming $\cos\frac t2\neq 0$) to get $\frac{\sec^2(t/2)}{2(1-\tan(t/2))}\,dt$.
- Let $u=1-\tan\frac t2$, so $du=-\frac12\sec^2\frac t2\,dt$, giving $-\ln|u|$.
- With $t=x+y$, the solution is $-\ln\left|1-\tan\frac{x+y}{2}\right|=x+c$; domain requires $1-\tan\frac{x+y}{2}\neq 0$ and $\cos\frac{x+y}{2}\neq 0$.
- Trap: dropping the minus sign in $du=-\frac12\sec^2(t/2)\,dt$.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** quick-check, linear-substitution, half-angle
- **Source:** Quick Check (Try It Yourself)

**Front:**
Solve $\frac{dy}{dx} = \sin(x+y)+\cos(x+y)$.

**Hint:**
Use $x+y=t$ and pair the cosine with $1$ via a half-angle identity.

**Solution:**
**Answer:** $\ln\left|1+\tan\left(\frac{x+y}{2}\right)\right| = x+c$.

- Let $t=x+y$; then $\frac{dt}{dx}-1=\sin t+\cos t$, so $\frac{dt}{dx}=1+\cos t+\sin t$.
- Separate: $\int\frac{dt}{1+\cos t+\sin t}=\int dx$.
- With $1+\cos t=2\cos^2\frac t2$ and $\sin t=2\sin\frac t2\cos\frac t2$, the integral becomes $\int\frac{\sec^2(t/2)\,dt}{2(1+\tan(t/2))}$.
- Let $u=1+\tan\frac t2$; then $du=\frac12\sec^2\frac t2\,dt$, so $\ln|u|=x+c$, i.e. $\ln\left|1+\tan\frac{x+y}{2}\right|=x+c$.
- Trap: the sign inside the log is $+$ here, unlike the $1-\tan(t/2)$ from the cosine-minus-sine example.

## Card 13

- **Type:** formula
- **Difficulty:** easy
- **Tags:** half-angle, trigonometric-identities, prerequisites
- **Source:** 2. Reducible Form: Linear Substitution ($x + y = t$)

**Front:**
Which half-angle identities are used to integrate linear-substitution equations involving $\cos t$ and $\sin t$?

**Hint:**
Recall the double-angle formulas for $\cos t$ and $\sin t$ in terms of $t/2$.

**Solution:**
**Answer:** $1+\cos t = 2\cos^2\frac t2$ and $\sin t = 2\sin\frac t2\cos\frac t2$.

- These identities convert $1+\cos t\pm\sin t$ into $2\cos^2\frac t2\left(1\pm\tan\frac t2\right)$.
- They are the standard prerequisites used in the linear-substitution examples.
- Trap: mixing up the signs or coefficients in the double-angle forms.

## Card 14

- **Type:** formula
- **Difficulty:** medium
- **Tags:** worked-example, partial-fraction, separation
- **Source:** 1. Separation of Variables

**Front:**
In Example 1, how is $\frac{1+x+x^2}{1+x^2}$ decomposed, and what separated differential equation follows from $xy\frac{dy}{dx}=\frac{1+y^2}{1+x^2}(1+x+x^2)$?

**Hint:**
Split the numerator so one part cancels the denominator, then divide by the remaining factors.

**Solution:**
**Answer:** $\frac{1+x+x^2}{1+x^2}=1+\frac{x}{1+x^2}$, giving $\frac{y}{1+y^2}\,dy = \left(\frac1x+\frac1{1+x^2}\right)dx$.

- Split $1+x+x^2=(1+x^2)+x$, so the fraction equals $1+\frac{x}{1+x^2}$.
- Divide both sides by $x(1+y^2)$ (with $x\neq 0$) and multiply by $dx$.
- This places all $y$-terms with $dy$ and all $x$-terms with $dx$.
- Trap: forgetting the $x$ in the denominator when dividing by $x$.

## Card 15

- **Type:** formula
- **Difficulty:** medium
- **Tags:** standard-integrals, worked-example, integration
- **Source:** 1. Separation of Variables

**Front:**
In Example 1, what are $\int\frac{y}{1+y^2}\,dy$ and $\int\left(\frac1x+\frac1{1+x^2}\right)dx$?

**Hint:**
Use a substitution for the $y$-integral and split the $x$-integral term by term.

**Solution:**
**Answer:** $\frac12\ln(1+y^2)$ and $\ln|x|+\tan^{-1}x$ (plus a single constant).

- Let $u=1+y^2$, so $du=2y\,dy$; hence $\int\frac{y}{1+y^2}\,dy=\frac12\ln(1+y^2)$.
- $\int\frac1x\,dx=\ln|x|$ and $\int\frac1{1+x^2}\,dx=\tan^{-1}x$.
- Combining with a constant: $\frac12\ln(1+y^2)=\ln|x|+\tan^{-1}x+\ln c$.
- Since $1+y^2>0$ for real $y$, no absolute value is needed on that log.

## Card 16

- **Type:** trap
- **Difficulty:** medium
- **Tags:** linear-substitution, derivative-error, common-mistake
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student sets $t=x+y$ in $\frac{dy}{dx}=f(x+y)$ and writes $\frac{dy}{dx}=\frac{dt}{dx}$. What error is being made, and what is the correct relation?

**Hint:**
Differentiate both sides of $t=x+y$ with respect to $x$ carefully.

**Solution:**
**Answer:** The missing term is $1$: the correct relation is $\frac{dy}{dx}=\frac{dt}{dx}-1$, not $\frac{dt}{dx}$.

- Differentiating $t=x+y$ gives $\frac{dt}{dx}=1+\frac{dy}{dx}$.
- Rearranging gives $\frac{dy}{dx}=\frac{dt}{dx}-1$.
- Substituting the wrong relation turns the reduced equation into $\frac{dt}{dx}=f(t)$ instead of $\frac{dt}{dx}=1+f(t)$.
- Trap: treating $x+y$ as a single dependent variable without accounting for the $x$ inside it.

## Card 17

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** classification, separation, linear-substitution
- **Source:** Introduction

**Front:**
Classify each as directly variable separable or reducible by $t=x+y$: (i) $\frac{dy}{dx}=(x-3)(y+1)^{2/3}$; (ii) $\frac{dy}{dx}=\cos(x+y)-\sin(x+y)$.

**Hint:**
Check whether $x$ and $y$ already appear as separate factors or only in the combination $x+y$.

**Solution:**
**Answer:** (i) directly variable separable; (ii) use the linear substitution $t=x+y$.

- In (i), the right side is a product of a function of $x$ and a function of $y$, so variables separate directly.
- In (ii), $x$ and $y$ are coupled inside $\cos(x+y)$ and $\sin(x+y)$, so direct separation is impossible.
- Substituting $t=x+y$ in (ii) converts it to a separable equation in $t$ and $x$.
- Trap: trying to split $f(x+y)$ into $f(x)f(y)$ or $f(x)+f(y)$.

## Card 18

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** summary, separation-vs-substitution, validity
- **Source:** Quick Formula Summary

**Front:**
Compare the integrated forms and validity checks for direct variable separation and the linear substitution $x+y=t$.

**Hint:**
Contrast the differential form you integrate with the separate condition each method requires.

**Solution:**
**Answer:** Direct: $A(x)\,dx+B(y)\,dy=0 \Rightarrow \int A\,dx+\int B\,dy=c$ (check zeros of any divisor in $y$). Linear: $t=x+y \Rightarrow \int\frac{dt}{1+f(t)}=\int dx$ (require $1+f(t)\neq 0$).

- Direct separation works when the equation already splits into an $x$-only term and a $y$-only term.
- Linear substitution first removes the coupling inside $f(x+y)$ via $\frac{dy}{dx}=\frac{dt}{dx}-1$.
- Both finish with one arbitrary constant and require checking excluded divisors separately.
- Trap: forgetting that linear substitution also changes the derivative relation.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** slope-field, solution-curves, arbitrary-constant
- **Source:** 1. Separation of Variables
- **Asset:** assets/slope-field-linear-de.webp

**Front:**
The figure shows the slope field and family of solution curves for $y'=y$. What does the arbitrary constant of integration select in this picture?

**Hint:**
Look at how one solution curve is chosen from the whole family drawn over the slope field.

**Solution:**
**Answer:** The arbitrary constant selects a specific solution curve from the family of curves for $y'=y$.

- The slope field displays the local slope $\frac{dy}{dx}=y$ at each point.
- Every solution curve follows these slope segments, and changing the constant moves to another curve.
- Thus the general solution is a one-parameter family, while a fixed constant gives one particular curve.
- Trap: the slope field alone shows the slope pattern, not a specific member until the arbitrary constant is fixed.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quick-check, separation, exponential
- **Source:** Quick Check (Try It Yourself)

**Front:**
Quick check: A separable equation has been rearranged as $e^y\,dy = (e^x+x^2)\,dx$. Find the implicit general solution.

**Hint:**
Integrate both sides term by term and include one arbitrary constant.

**Solution:**
**Answer:** $e^y = e^x + \frac{x^3}{3} + c$.

- $\int e^y\,dy = e^y$ and $\int(e^x+x^2)\,dx = e^x+\frac{x^3}{3}$.
- Adding one arbitrary constant gives $e^y = e^x + \frac{x^3}{3} + c$.
- This comes from separating $\frac{dy}{dx}=e^{x-y}+x^2e^{-y}=e^{-y}(e^x+x^2)$ and multiplying by $e^y\,dx$.
- Trap: since $e^y>0$, no real $y$ is excluded when separating.
