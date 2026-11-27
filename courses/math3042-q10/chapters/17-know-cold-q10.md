---
title: "Know cold for Quiz 10: six lines, one table, the R lines"
minutes: 5
---
<!-- facts: none; a one-page reference sheet of notes 6.4, the six-line layout, the t table rule and the lab's R lines; the two numeric drill answers are computed in scratchpad/w1/check17.py -->
Cover each right-hand column and say it aloud before you look.

## The picture in six lines

1. Take a sample. Its average $\bar{X}$ is your one dot. Repeat, and the dots pile up on the truth μ.
2. The pile's width is $\sigma/\sqrt{n}$. Nobody tells you σ, so you guess the width with $s/\sqrt{n}$.
3. A guessed width is sometimes too small, so the arm must reach further: $t_{\alpha/2}$ widths instead of $z_{\alpha/2}$.
4. The arm is the **margin of error** $E = t_{\alpha/2} \cdot s/\sqrt{n}$.
5. Laid on your dot, the arm is the **confidence interval** $\bar{X} - E < \mu < \bar{X} + E$.
6. The arm rule is valid when X is normal or $n \ge 30$.

The one question behind all of it: **how long must my arm be, when I have to guess the pile's width from my own sample?**

## The six lines of an interval for μ

| Line | What you write | Age example: n = 8, $\bar{X}$ = 21.25, s = 2.416, 95% |
|---|---|---|
| 1. Condition | X normal (given, or a QQ plot), or $n \ge 30$. If neither: the method is not justified; say so | the QQ plot says normal |
| 2. Level | $1 - \alpha$ | 0.95, so α = 0.05 |
| 3. Critical value | $t_{\alpha/2}$: row df = n − 1, column α | df = 7, column 0.05 → 2.3646 |
| 4. Margin of error | $E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$ | 2.3646 × 0.8542 = 2.02 years |
| 5. Limits | $\bar{X} - E$ and $\bar{X} + E$ | 19.23 and 23.27 years |
| 6. Sentence | We are (level) confident that the mean (thing) is between (lower) and (upper) (units). | between 19.23 years and 23.27 years |

The notes also write the sentence as: *The mean ... is between 23.1 months and 41.9 months, at the 95% confidence level.* Either form, with units.

## The t table: row n − 1, column α

```diagram
{"type": "curve", "title": "The column is the area in two tails: α, split α/2 each side", "x": [-4.2, 4.2], "curves": [{"dist": "normal", "mu": 0, "sigma": 1.2}], "shade": [{"to": -2.3646, "label": "α/2 = 0.025", "tone": "dim"}, {"from": -2.3646, "to": 2.3646, "label": "0.95", "tone": "hl"}, {"from": 2.3646, "label": "α/2 = 0.025", "tone": "dim"}], "ticks": [{"x": -2.3646, "label": "−t"}, {"x": 0, "label": "0"}, {"x": 2.3646, "label": "t = 2.3646, df 7"}]}
```

The table's small picture: both tails shaded. A column heading is the two tails together.

| Level $1 - \alpha$ | Column α | Bottom row (∞), the z value |
|---|---|---|
| 80% | 0.2 | 1.2816 |
| 90% | 0.1 | 1.6449, the 1.645 |
| 95% | 0.05 | 1.9600 |
| 98% | 0.02 | 2.3264 |
| 99% | 0.01 | 2.5758, the 2.576 |

- **Row**: df = n − 1. For n = 8, df = 7.
- **A df that is not printed**: read the closest printed row (49 → 50; 74 → 70). Exactly halfway: the smaller df, the longer arm. R's `qt` gives the exact value.
- **Down a column the numbers shrink toward the bottom row.** More data, a better guess, a shorter arm.
- **σ given**: no guess, so use z, the bottom row.

## z or t

| The question gives | Line of the sheet | Critical value |
|---|---|---|
| a standard deviation of the sample: "a sample of 75 had a mean of ... and a standard deviation of ..." | $E = t_{\alpha/2}\, s/\sqrt{n}$ | row n − 1, column α |
| the population standard deviation σ: "is believed to be", "is known to be", "from long experience" | $E = z_{\alpha/2}\, \sigma/\sqrt{n}$ | bottom row: 1.645, 1.96, 2.576 |
| a count of successes out of n, a share | $E = z_{\alpha/2}\sqrt{\hat{p}\hat{q}/n}$ | the z values |

The sheet prints $n > 30$; the notes and the lab write $n \ge 30$.

## Raw data first: n, X-bar and s

| Want | Formula | Calculator key |
|---|---|---|
| $\bar{X}$ | $\dfrac{\sum x}{n}$ | $\bar{x}$ |
| s | $\sqrt{\dfrac{\sum (x - \bar{x})^2}{n - 1}}$ | sx, s, or σn−1: the one that divides by n − 1 |

Not σx or σn: those divide by n and give a value that is too small.

## The two dials and what 95% means

| Change | The arm |
|---|---|
| a higher level (90% → 99%) | longer: a bigger number from the table |
| a bigger n | shorter: a smaller $s/\sqrt{n}$, and a smaller t |
| n times 4 | about half as long |

**It is the interval that is random, not μ.** 95% of intervals from random samples contain μ. You get one and never know if yours does. In the lab's loop, 953 of 1000 intervals contained μ.

Two group intervals that **do not overlap** show a significant difference between the two means, in the lab's words.

## The sample-size line

| Want | Line |
|---|---|
| n for a target E | $n = \left[\dfrac{z_{\alpha/2}\,\sigma}{E}\right]^2$, with σ from an earlier study |
| then | **round UP**: the notes' computers example gives 15.36, so 16 |

z, not t, because before sampling there is no s and no df: the notes call it *a compromise*. Rounding down to 15 computers would leave E above the target.

## The R lines

| Job | R line |
|---|---|
| the interval, 95% by default | `t.test(x)` |
| another level | `t.test(x, conf.level=0.90)` |
| the two limits | `conf.int <- t.test(x, conf.level=0.90)$conf.int`, then `conf.int[[1]]` and `conf.int[[2]]` |
| rounded | `round(conf.int[[1]], 1)` |
| what to read in the printout | the df, the "90 percent confidence interval" line, and "mean of x". Ignore the t and p-value lines on this quiz |
| by formula | `Xbar <- mean(x)`, `s <- sd(x)`, `n <- length(x)` |
| the critical value | `t.crit <- qt(1 - alpha/2, df = n - 1)`: `qt` wants the area to the LEFT |
| the limits by formula | `Xbar - t.crit*s/sqrt(n)` and `Xbar + t.crit*s/sqrt(n)` |
| σ known | `qnorm(1 - alpha/2)` |
| a random sample | `sample(x, n)`: differs on every run |
| one group | `filter(cats, Sex=="F")` or `subset(cats, Sex=="F")$Bwt` |
| the condition | `qqnorm(x)` then `qqline(x)`, same chunk; or `length(x)` against 30 |
| the level stored in the result | `attr(c.int, "conf.level")` |

`t.test` needs the data vector, not the mean. `sd` divides by n − 1, so it is s. `round` drops trailing zeros: 12, not 12.00.

## The five traps

| Trap | The right line |
|---|---|
| halving α twice | 95% reads column 0.05. The 0.025 in $t_{0.025}$ is one tail; the column already counts both |
| df = n | the row is df = n − 1: n = 8 reads row 7 |
| z where t is due | a standard deviation from the sample is s: use t. Only σ given means z |
| σn instead of s | the calculator key that divides by n − 1 gives s |
| rounding n down | a sample size always rounds UP: 81.29 becomes 82 |

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$, with $E = t_{\alpha/2}\,\dfrac{s}{\sqrt{n}}$: σ unknown, X normal or $n > 30$, $\text{df} = n - 1$.
- $E = z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$: σ is known, X normal or $n > 30$.
- $n = \left[\dfrac{z_{\alpha/2}\,\sigma}{E}\right]^2$, the sample size for a confidence interval for μ.

**Not on the sheet, so know it:**

- $\alpha = 1 - \text{confidence level}$; the column is α, the area in two tails.
- df = n − 1; the bottom row is z.
- A sample size is rounded UP.
:::

```quiz
[
  {"q": "A SkyTrain platform team times 15 waits and wants a 98% interval for the mean wait. Read the critical value from the t table.", "type": "numeric", "answer": 2.6245, "tolerance": 0.006, "explain": "98% leaves α = 1 − 0.98 = 0.02, the area in two tails, so the column is 0.02. The row is df = n − 1 = 15 − 1 = 14. Read df = 14, column 0.02 → **2.6245**. R gives the same: `qt(1 - 0.02/2, df = 14)` is 2.624494."},
  {"q": "A coffee shop wants its mean order time within 2.5 seconds at 95% confidence. An earlier study gave σ = 12 seconds. How many orders must it time?", "type": "numeric", "answer": 89, "tolerance": 0.4, "explain": "Before sampling there is no s and no df, so the sheet's line uses z and σ. $$n = \\left[\\dfrac{\\underbrace{1.96}_{z \\text{ for } 95\\%} \\times \\underbrace{12}_{\\sigma \\text{, seconds}}}{\\underbrace{2.5}_{\\text{target } E}}\\right]^2 = 88.51$$ Rounded UP: **89** orders. 88 would leave E a little above 2.5 seconds."},
  {"type": "fill", "q": "The t table's column for a 95% interval. Fill the number.", "code": "column = ___", "answer": ["0.05", ".05"], "explain": "The columns are the area in two tails, so the column is α = 1 − 0.95 = **0.05** itself. Do not halve it again."},
  {"type": "fill", "q": "The row of the t table. Fill the number.", "code": "df = n - ___", "answer": ["1"], "explain": "df = n − 1: a sample of 8 reads row 7."},
  {"type": "fill", "q": "A help desk logs 47 tickets and wants an interval on paper. Fill the printed row of the t table you read.", "code": "row = ___", "answer": ["45"], "explain": "df = n − 1 = 47 − 1 = 46, which is not printed. The printed rows nearby are 45 and 50, and 45 is closer, so read row **45**. R's `qt(0.975, df = 46)` gives the exact value."},
  {"type": "fill", "q": "Pull the interval out of the `t.test` result. Fill the name after the dollar sign.", "code": "conf.int <- t.test(x, conf.level=0.90)$___", "answer": ["conf.int"], "explain": "`$conf.int` holds the two limits. `conf.int[[1]]` is the lower limit and `conf.int[[2]]` the upper."},
  {"type": "fill", "q": "The upper limit from `conf.int`, rounded to 1 decimal. Fill the index.", "code": "lim.high <- round(conf.int[[___]], 1)", "answer": ["2"], "explain": "R counts from 1: `[[1]]` is the lower limit, `[[2]]` the upper."},
  {"q": "On a calculator's statistics mode, the key that divides by n gives the s for the t interval.", "type": "tf", "answer": false, "explain": "s divides by n − 1: the key labelled sx, s or σn−1. The key that divides by n (σx or σn) gives a smaller value and a too-short arm. R's `sd` divides by n − 1."}
]
```
