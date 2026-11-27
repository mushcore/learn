---
title: "The same interval by formula: mean, sd, qt"
minutes: 10
---
<!-- facts: none; the qt values and Task 2 lines and sentences are the notes' (pp. 99, 100) and Lab 10's, quoted as printed; every other number is computed with tq.py in scratchpad/w4/check.py -->
Sometimes a Part 2 slot says "do not use `t.test`". Lab 10 did exactly that. Then you build the arm yourself, from three R functions.

## The arm from its three parts

Start from the picture. One sample, one blue dot: X-bar. An orange arm each side: the margin of error E.

The arm has two factors. The purple number is the critical value from the t table. The green arrow is the guessed width of the pile, $s/\sqrt{n}$, where s is the sample standard deviation. The population standard deviation σ is unknown, so s stands in for it.

**Each part of the arm has its own R function: `mean` for the blue dot, `sd` and `sqrt` for the green arrow, `qt` for the purple number.** Multiply the last two and you have the arm.

Just like a recipe card: three ingredients, measured one at a time, then put together in a fixed order.

```diagram
{"type": "flow", "title": "Three functions, one arm", "nodes": [{"id": "m", "label": "mean(x)", "sub": "X-bar, the blue dot"}, {"id": "s", "label": "sd(x) / sqrt(n)", "sub": "the guessed width"}, {"id": "q", "label": "qt(1 - alpha/2, df=n-1)", "sub": "the critical value"}, {"id": "e", "label": "t.crit * s/sqrt(n)", "sub": "E, the arm"}, {"id": "l", "label": "Xbar - E, Xbar + E", "sub": "the two limits"}], "edges": [{"from": "s", "to": "e"}, {"from": "q", "to": "e"}, {"from": "m", "to": "l"}, {"from": "e", "to": "l"}], "hi": ["e"], "caption": "The same pieces as line 3 to line 5 on paper, each one a function call."}
```

## qt: the table's number, from R

On paper the critical value comes from the t table. In R it comes from `qt(p, df)`.

**`qt` wants the area to the LEFT of the cut-off.** The t table's column is the area in the two tails together. So the two are asked differently.

Take a 95% interval. The middle holds 95%. Each tail holds half of the rest, 2.5%. The right cut-off has the middle and the left tail to its left: 97.5%.

```diagram
{"type": "curve", "title": "qt(0.975, df = 9) is the cut-off with 0.975 of the area to its left", "panels": [{"title": "what qt is asked: area to the left", "x": [-4, 4], "xlabel": "t (a picture, df = 9)", "curves": [{"dist": "normal", "mu": 0, "sigma": 1.1}], "shade": [{"to": 2.262, "label": "0.975", "tone": "hl"}, {"from": 2.262, "label": "0.025", "tone": "dim"}], "ticks": [0, {"x": 2.262, "label": "2.262"}]}, {"title": "what the table's column means: two tails", "x": [-4, 4], "xlabel": "t (a picture, df = 9)", "curves": [{"dist": "normal", "mu": 0, "sigma": 1.1}], "shade": [{"to": -2.262, "label": "0.025", "tone": "dim"}, {"from": -2.262, "to": 2.262, "label": "0.95", "tone": "hl"}, {"from": 2.262, "label": "0.025", "tone": "dim"}], "ticks": [{"x": -2.262, "label": "−2.262"}, 0, {"x": 2.262, "label": "2.262"}]}]}
```

**So R's first argument is always $1 - \alpha/2$.** For example, at 95%, α = 0.05: half of it is 0.025, and one minus that is 0.975.

The tiny case is the notes' phone example: a 95% interval from a sample of n = 10.

- $1 - \alpha = 0.95$, the confidence level.
- $\alpha = 0.05$, the area left outside the middle.
- $n = 10$, the sample size, so $\text{df} = 9$.

$$p = 1 - \dfrac{\underbrace{0.05}_{\alpha}}{2} = \mathbf{0.975}$$

$$\text{df} = \underbrace{10}_{n} - 1 = \mathbf{9}$$

```r
qt(1 - 0.05/2, df = 10 - 1)
qt(1 - 0.1/2, df = 50 - 1)
```

:::info R syntax
| Code | What it does |
|---|---|
| `qt(p, df)` | The t value with area `p` to its left, on the t curve with `df` degrees of freedom. |
| `1 - 0.05/2` | `/` divides first, then `-` subtracts: 0.975. This fills `p`. |
| `df = 10 - 1` | Names the second argument: df = 9. |
| `qt(1 - 0.1/2, df = 50 - 1)` | The notes' second example: 90%, so p = 0.95, and n = 50, so df = 49. |

**Left to right**

- `qt(1 - 0.05/2, df = 10 - 1)`: "The t cut-off (`qt`) with one minus half of 0.05 (`1 - 0.05/2`) to its left, with 10 minus 1 degrees of freedom (`df = 10 - 1`)."
- `qt(1 - 0.1/2, df = 50 - 1)`: "The t cut-off (`qt`) with 0.95 to its left (`1 - 0.1/2`) and 49 degrees of freedom (`df = 50 - 1`)."

**Right to left**, the order R runs it

- `qt(1 - 0.05/2, df = 10 - 1)`: "Work out 0.975 and 9, then find the cut-off (`qt`) and print it."
- `qt(1 - 0.1/2, df = 50 - 1)`: "Work out 0.95 and 49, then find the cut-off (`qt`) and print it."
:::

R prints 2.262157 and 1.676551. The table gives 2.2622 (row 9, column 0.05) and 1.6759 (row 50, the closest printed row to 49, column 0.1).

**R gives the exact value; the table rounds to 4 decimals and has gaps in its rows.** Either one is right on paper; in R, use `qt`.

```diagram
{"type": "grid", "title": "Level to qt call, beside the table", "nodes": [{"id": "h0", "label": "level", "row": 0, "col": 0}, {"id": "h1", "label": "α", "row": 0, "col": 1}, {"id": "h2", "label": "first argument", "row": 0, "col": 2}, {"id": "h3", "label": "table column", "row": 0, "col": 3}, {"id": "a0", "label": "90%", "row": 1, "col": 0}, {"id": "a1", "label": "0.10", "row": 1, "col": 1}, {"id": "a2", "label": "0.95", "row": 1, "col": 2}, {"id": "a3", "label": "0.1", "row": 1, "col": 3}, {"id": "b0", "label": "95%", "row": 2, "col": 0}, {"id": "b1", "label": "0.05", "row": 2, "col": 1}, {"id": "b2", "label": "0.975", "row": 2, "col": 2}, {"id": "b3", "label": "0.05", "row": 2, "col": 3}, {"id": "c0", "label": "99%", "row": 3, "col": 0}, {"id": "c1", "label": "0.01", "row": 3, "col": 1}, {"id": "c2", "label": "0.995", "row": 3, "col": 2}, {"id": "c3", "label": "0.01", "row": 3, "col": 3}], "hi": ["b2", "b3"], "caption": "The table's column is α itself. R's first argument is 1 − α/2."}
```

:::warn qt(0.025, df = 9) is the LEFT cut-off: −2.262157
Typing α/2 instead of 1 − α/2 gives the negative cut-off. The arm then comes out negative and the limits swap places.
:::

### The table and the R line side by side

Set a level and a sample size. Watch the highlighted cell, and the `qt` line under it giving the same number to more decimals.

```widget
t-table-lookup
{"level": 0.95, "n": 10, "mode": "level", "presets": true, "title": "Row n − 1, column α: the same number qt(1 − α/2, df = n − 1) prints"}
```

## The eight lines, from a race's net times

Lab 10 works with a 10-mile race. The column `TenMileRace$net` holds every runner's net time, in seconds. Task 2 asks for a 95% interval from a random sample of 50, without `t.test`.

- `n <- 50`, the sample size.
- `alpha <- 0.05`, one minus the 95% level.

```r
n <- 50
alpha <- 0.05
net.vals <- sample(TenMileRace$net, n)
Xbar <- mean(net.vals)
s <- sd(net.vals)
t.crit <- qt(1 - alpha/2, df=n-1)
lim.low50 <- round(Xbar - t.crit*s/sqrt(n),1)
lim.high50 <- round(Xbar + t.crit*s/sqrt(n),1)
```

:::info R syntax
| Code | What it does |
|---|---|
| `n <- 50`, `alpha <- 0.05` | Store the sample size and α. |
| `sample(TenMileRace$net, n)` | Picks `size` = 50 net times at random from the column `x`, without replacement. |
| `mean(net.vals)` | The sample mean: the blue dot. |
| `sd(net.vals)` | The sample standard deviation s, dividing by n − 1. |
| `qt(1 - alpha/2, df=n-1)` | The critical value: p = 0.975, df = 49. |
| `t.crit*s/sqrt(n)` | `*` multiplies, `/` divides, `sqrt` takes the root: E = t × s/√n. R does `*` and `/` left to right. |
| `Xbar - …`, `Xbar + …` | The lower and the upper limit. |
| `round(…,1)` | `round(x, digits)`: each limit to `digits` = 1 decimal. |

**Left to right**

- `n <- 50`, `alpha <- 0.05`: "Store under n (`n <-`) 50 and under alpha (`alpha <-`) 0.05."
- `net.vals <- sample(TenMileRace$net, n)`: "Store under net.vals a random pick (`sample`) of n values from the net column (`$net`)."
- `Xbar <- mean(net.vals)`: "Store under Xbar the mean (`mean`) of the sample."
- `s <- sd(net.vals)`: "Store under s the standard deviation (`sd`) of the sample."
- `t.crit <- qt(1 - alpha/2, df=n-1)`: "Store under t.crit the t cut-off (`qt`) with 1 − α/2 to its left (`1 - alpha/2`) and n − 1 degrees of freedom (`df=n-1`)."
- `lim.low50 <- round(Xbar - t.crit*s/sqrt(n),1)`: "Store under lim.low50 the rounded (`round`, `1`) value of Xbar minus (`-`) t.crit times (`*`) s over (`/`) root n (`sqrt(n)`)."
- `lim.high50 <- round(Xbar + t.crit*s/sqrt(n),1)`: "The same with plus (`+`): the upper limit."

**Right to left**, the order R runs it

- `n <- 50`, `alpha <- 0.05`: "Take each number, store it."
- `net.vals <- sample(TenMileRace$net, n)`: "Pull out the column (`$`), pick 50 at random (`sample`), store them."
- `Xbar <- mean(net.vals)`: "Average the sample (`mean`), store it."
- `s <- sd(net.vals)`: "Find the spread (`sd`), store it."
- `t.crit <- qt(1 - alpha/2, df=n-1)`: "Work out 0.975 and 49, find the cut-off (`qt`), store it."
- `lim.low50 <- round(Xbar - t.crit*s/sqrt(n),1)`: "Take the root of n (`sqrt`), multiply and divide (`*`, `/`) to get E, subtract it from Xbar (`-`), round (`round`), store."
- `lim.high50 <- round(Xbar + t.crit*s/sqrt(n),1)`: "The same, adding E (`+`)."
:::

The lab's run printed: *We are 95% confident that the mean net time,* μ *is between 5445.1 and 5985.5 seconds.* **The sample is random, so your limits will differ.**

Here `t.crit` is 2.009575, the exact value for df = 49. The lab repeats the block with n = 100 and n = 150, and the arm gets shorter each time. That story is [the level and n lesson](#/math3042-q10/ci-level-and-n).

## n from the data: length

In the lab, n is typed in. When the data are already a vector, **`length(x)` counts its values, so n never has to be typed.** For example, `length` of the 35 disk times is 35.

The disk times are the notes' example: 35 measured disk access times, in ms, stored as `X.vals`, at 90%.

```r
n <- length(X.vals)
alpha <- 0.10
Xbar <- mean(X.vals)
s <- sd(X.vals)
t.crit <- qt(1 - alpha/2, df=n-1)
c(Xbar - t.crit*s/sqrt(n), Xbar + t.crit*s/sqrt(n))
```

:::info R syntax
| Code | What it does |
|---|---|
| `length(X.vals)` | The number of values in the vector: n. |
| `alpha <- 0.10` | α for a 90% level. |
| `mean`, `sd`, `qt` lines | As in the block above: the blue dot, s, and the critical value with p = 0.95, df = 34. |
| `c(…, …)` | `c()` joins the two limits into one vector, so both print on one line after `[1]`, the position of the first value. |

**Left to right**

- `n <- length(X.vals)`: "Store under n (`n <-`) the count (`length`) of the times."
- `alpha <- 0.10`: "Store under alpha 0.10."
- `Xbar <- mean(X.vals)`, `s <- sd(X.vals)`: "Store the mean (`mean`) as Xbar and the standard deviation (`sd`) as s."
- `t.crit <- qt(1 - alpha/2, df=n-1)`: "Store the cut-off (`qt`) with 0.95 to its left and n − 1 degrees of freedom."
- `c(Xbar - …, Xbar + …)`: "Join (`c`) Xbar minus E and Xbar plus E (`t.crit*s/sqrt(n)`)."

**Right to left**, the order R runs it

- `n <- length(X.vals)`: "Count the values (`length`), store the count."
- `alpha <- 0.10`: "Take 0.10, store it."
- `Xbar <- mean(X.vals)`, `s <- sd(X.vals)`: "Average, find the spread, store each."
- `t.crit <- qt(1 - alpha/2, df=n-1)`: "Work out 0.95 and 34, find the cut-off, store it."
- `c(Xbar - …, Xbar + …)`: "Compute E, subtract and add it, join the two results (`c`), print them."
:::

It prints `[1] 0.02903558 0.03125014`. **These are exactly the two numbers `t.test` printed for the same data at 90%.** The formula and `t.test` are the same arm.

The pieces, as R holds them:

- `Xbar` = 0.03014286 ms, the blue dot.
- `s` = 0.003874068 ms, the sample standard deviation.
- `t.crit` = 1.690924, the purple number.

$$E = \underbrace{1.690924}_{t_{\alpha/2},\ \text{df} = 34} \times \underbrace{0.000654837}_{s/\sqrt{n},\ \text{guessed width}} = \mathbf{0.00110728}$$

The `t.test` version is [the previous lesson](#/math3042-q10/r-t-test).

## When σ is given: qnorm

If a slot gives the population standard deviation σ, the width of the pile is known, not guessed. Then the purple number is z, the bottom row of the t table. **For σ known, swap `qt` for `qnorm`, with the same first argument and no df, and swap s for σ.**

A café's machine fills cups. The maker states σ = 4 mL. Twenty-five cups average 248.6 mL. Find a 95% interval.

- $\sigma = 4$ mL, the population standard deviation, given.
- $n = 25$, the cups measured.
- $\bar{X} = 248.6$ mL, the sample mean.

```r
z.crit <- qnorm(1 - 0.05/2)
E <- z.crit*4/sqrt(25)
c(248.6 - E, 248.6 + E)
```

:::info R syntax
| Code | What it does |
|---|---|
| `qnorm(1 - 0.05/2)` | `qnorm(p, mean, sd)` with only `p` = 0.975 given: `mean` and `sd` default to 0 and 1, the Z curve. |
| `z.crit*4/sqrt(25)` | E = z × σ/√n. |
| `c(248.6 - E, 248.6 + E)` | The two limits on one line. |

**Left to right**

- `z.crit <- qnorm(1 - 0.05/2)`: "Store under z.crit the Z cut-off (`qnorm`) with 0.975 to its left."
- `E <- z.crit*4/sqrt(25)`: "Store under E z.crit times (`*`) 4 over (`/`) root 25 (`sqrt(25)`)."
- `c(248.6 - E, 248.6 + E)`: "Join (`c`) the mean minus E and the mean plus E."

**Right to left**, the order R runs it

- `z.crit <- qnorm(1 - 0.05/2)`: "Work out 0.975, find the Z cut-off (`qnorm`), store it."
- `E <- z.crit*4/sqrt(25)`: "Take root 25, multiply and divide, store E."
- `c(248.6 - E, 248.6 + E)`: "Subtract and add E, join them (`c`), print."
:::

Here `z.crit` is 1.959964, the table's 1.9600.

$$E = \underbrace{1.959964}_{z_{\alpha/2}} \times \dfrac{\underbrace{4}_{\sigma}}{\underbrace{\sqrt{25}}_{\sqrt{n}}} = \mathbf{1.568}$$

It prints 247.032 and 250.168: between 247.03 mL and 250.17 mL, at 95% confidence.

## A help desk's call lengths

A campus help desk logs 40 calls. R has already printed the summaries of the column of call lengths, in minutes. The lengths are skewed, but n is 30 or more. Find a 95% interval by formula.

- $n = 40$, the calls logged.
- `mean` printed 7.85, X-bar in minutes.
- `sd` printed 2.6, the sample standard deviation in minutes.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$ : σ unknown, X normal or $n > 30$, $\text{df} = n - 1$.
- $E = z_{\alpha/2} \cdot \sigma/\sqrt{n}$ : σ is known.

**Not on the sheet, so know it:**

- $\alpha = 1 -$ the confidence level.
- R's critical value takes the area to the left: the first argument is $1 - \alpha/2$.
- Every R function, argument and operator: nothing in RStudio is on the sheet.
:::

```quiz
[
  {"type": "fill", "q": "The critical value line for the calls. Type the number that goes in the blank for these 40 calls.", "code": "alpha <- 0.05\nt.crit <- qt(1 - alpha/2, df=___)", "answer": ["39"], "explain": "The degrees of freedom are $\\text{df} = n - 1 = 40 - 1 = 39$. Writing `n-1` with `n <- 40` stored gives the same and keeps working when n changes."},
  {"q": "`qt(1 - 0.05/2, df=39)` prints 2.022691. What is the margin of error E, in minutes? Give 2 decimals.", "type": "numeric", "answer": 0.83, "tolerance": 0.006, "unit": "min", "explain": "First the guessed width: $$\\dfrac{\\underbrace{2.6}_{s}}{\\underbrace{\\sqrt{40}}_{\\sqrt{n}}} = \\mathbf{0.4111}$$ Then the arm: $$E = \\underbrace{2.022691}_{t_{\\alpha/2},\\ \\text{df} = 39} \\times \\underbrace{0.4111}_{s/\\sqrt{n}} = \\mathbf{0.83}$$ The table's 2.0227 at row 39 gives the same."},
  {"q": "What is the lower limit, `Xbar - t.crit*s/sqrt(n)`, in minutes? Give 2 decimals.", "type": "numeric", "answer": 7.02, "tolerance": 0.006, "unit": "min", "explain": "$$\\underbrace{7.85}_{\\bar{X}} - \\underbrace{0.8315}_{E} = \\mathbf{7.02}$$"},
  {"q": "What is the upper limit, `Xbar + t.crit*s/sqrt(n)`, in minutes? Give 2 decimals.", "type": "numeric", "answer": 8.68, "tolerance": 0.006, "unit": "min", "explain": "$$\\underbrace{7.85}_{\\bar{X}} + \\underbrace{0.8315}_{E} = \\mathbf{8.68}$$ So the mean call length is between 7.02 and 8.68 minutes, at 95% confidence."},
  {"q": "Predict to 2 decimals, using the t table: what does `qt(0.995, df=24)` print?", "type": "numeric", "answer": 2.8, "tolerance": 0.006, "explain": "0.995 to the left leaves 0.005 in each tail, so α = 0.01 in two tails: a 99% level. Row 24, column 0.01: 2.7969, which is **2.80** to 2 decimals. R prints 2.79694."},
  {"q": "Predict to 2 decimals, using the t table: what does `qt(0.9, df=9)` print?", "type": "numeric", "answer": 1.38, "tolerance": 0.006, "explain": "0.9 to the left leaves 0.1 in the right tail, so α = 0.2 in two tails: an 80% level. Row 9, column 0.2: 1.3830, which is **1.38** to 2 decimals. R prints 1.383029."},
  {"q": "A student types `t.crit <- qt(0.025, df=11)` for a 95% interval. What happens?", "options": ["t.crit is negative, −2.200985, so the arm is negative and the limits swap", "t.crit is 2.200985, the same as qt(0.975, df=11)", "R stops with an error because 0.025 is too small", "t.crit is 0.025"], "answer": 0, "explain": "`qt` takes the area to the LEFT. 0.025 to the left is the left cut-off, $-2.200985$. The right one is `qt(1 - 0.05/2, df=11)` = 2.200985, the table's 2.2010 at row 11."}
]
```

## Remember

- The arm by hand in R: `mean(x)`, `sd(x)`, `sqrt(n)`, and `qt(1 - alpha/2, df=n-1)`.
- `qt` wants the area to the LEFT: 0.975 for 95%, 0.95 for 90%, 0.995 for 99%.
- R's `qt` is exact; the table's value is the same to about 4 decimals.
- `length(x)` gives n from the data.
- The formula's limits equal `t.test`'s limits, digit for digit.
- σ given: `qnorm(1 - alpha/2)` and σ in place of s.
