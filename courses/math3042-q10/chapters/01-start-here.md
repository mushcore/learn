---
title: "Quiz 10: the format, the marks, and the shortest path"
minutes: 5
---
<!-- facts: none; a reference page about the quiz format, the expected scope and the lessons to open first; the age numbers in the six-line grid are the notes', quoted from the OUTLINE -->
Quiz 10 is in your next lab session. This page says what it is expected to cover, what each part can ask, and which lessons to open first.

## What the quiz is expected to cover

:::quiz Quiz 10, in the lab session
The quiz is expected to cover confidence intervals for a population mean μ with the t table:

- Lecture notes section 6.4, pages 96 to 103.
- The confidence-interval practice problems 3 to 7.
- The confidence-interval lab: `t.test`, `qt`, intervals at several levels and sample sizes.

Part 1 is paper and pencil with a calculator (10 marks). Part 2 is RStudio (10 marks). The formula sheet and the t table are expected to be handed out. Hypothesis testing is not expected. No makeups.
:::

In this module's words: your one dot, an arm reaching out each side, and the t table that says how long the arm must be. All of it is one picture, drawn in [Everything on Quiz 10 is one arm on a number line](#/math3042-q10/one-picture).

## Two parts, 20 marks

| Part | What you do | Marks |
|---|---|---|
| Part 1 | Paper and pencil with a calculator. The formula sheet and the t table are expected on the desk | 10 |
| Part 2 | Answer lettered slots in an RStudio notebook, then knit it | 10 |

**Part 1 marks the working, not only the final interval.** Write every line, with units, so each line can earn its mark.

## Part 1 asks one of four shapes

The notes and the practice problems ask four shapes of question. Each one is a fact about the arm.

1. **A full interval from given statistics, in six lines.** For example, "a help desk times 20 calls: mean 6.4 minutes, standard deviation 2.1 minutes; give a 95% interval for the mean call length".
2. **The same, from a short list of raw data.** First get n, X-bar and the sample standard deviation s from the list. Then the six lines.
3. **A critical value read from the t table.** For example, "the critical value for 99% with a sample of 18": df = 17, column 0.01 → 2.8982.
4. **A sample size for a target margin of error.** For example, "how many to sample for a 95% margin of error under 2 seconds", rounded UP.

Short one-line questions can sit beside these. Two are expected: "what happens to the width if n grows or the level drops", and "z or t here, and why".

```diagram
{"type": "grid", "title": "The four paper shapes", "nodes": [{"id": "h0", "label": "", "row": 0, "col": 0}, {"id": "h1", "label": "Interval, given stats", "row": 0, "col": 1}, {"id": "h2", "label": "Interval, raw list", "row": 0, "col": 2}, {"id": "h3", "label": "Critical value", "row": 0, "col": 3}, {"id": "h4", "label": "Sample size", "row": 0, "col": 4}, {"id": "g0", "label": "You are given", "row": 1, "col": 0}, {"id": "g1", "label": "n, X̄, s or σ, level", "row": 1, "col": 1}, {"id": "g2", "label": "5 to 12 values", "row": 1, "col": 2}, {"id": "g3", "label": "n and a level", "row": 1, "col": 3}, {"id": "g4", "label": "target E, σ, level", "row": 1, "col": 4}, {"id": "w0", "label": "You write", "row": 2, "col": 0}, {"id": "w1", "label": "the six lines", "row": 2, "col": 1}, {"id": "w2", "label": "n, X̄, s first", "sub": "then the six lines", "row": 2, "col": 2}, {"id": "w3", "label": "row, column, value", "row": 2, "col": 3}, {"id": "w4", "label": "n, rounded UP", "row": 2, "col": 4}, {"id": "k0", "label": "Key fact", "row": 3, "col": 0}, {"id": "k1", "label": "E = t · s/√n", "row": 3, "col": 1}, {"id": "k2", "label": "s divides by n − 1", "row": 3, "col": 2}, {"id": "k3", "label": "df = n − 1, column α", "row": 3, "col": 3}, {"id": "k4", "label": "n = (zσ/E)²", "row": 3, "col": 4}], "hi": ["w1", "w2", "w3", "w4"], "caption": "What each Part 1 shape hands you, and what earns the marks."}
```

### The six lines of a confidence interval

The practice sheet asks for these steps in every interval answer. This module calls them **the six lines**.

1. Verify the condition: X is normal, or n is 30 or more.
2. Record the confidence level $1 - \alpha$.
3. Calculate the critical value $t_{\alpha/2}$, or $z_{\alpha/2}$ when σ is given.
4. Calculate the margin of error E.
5. Calculate the lower and upper limits.
6. Write a one-sentence conclusion, with units.

Just like a receipt with the items listed: the total alone gives the marker nothing to award part marks for. [A confidence interval for μ in six lines](#/math3042-q10/ci-mean-six-lines) drills them.

```diagram
{"type": "grid", "title": "The six lines on the notes' age example", "nodes": [{"id": "h0", "label": "Line", "row": 0, "col": 0}, {"id": "h1", "label": "You write", "row": 0, "col": 1}, {"id": "h2", "label": "Age, n = 8", "row": 0, "col": 2}, {"id": "h3", "label": "Typical mark", "row": 0, "col": 3}, {"id": "r1", "label": "1. Condition", "row": 1, "col": 0}, {"id": "r1b", "label": "X normal or n ≥ 30", "row": 1, "col": 1}, {"id": "r1c", "label": "QQ plot: normal", "row": 1, "col": 2}, {"id": "r1d", "label": "about 1", "row": 1, "col": 3}, {"id": "r2", "label": "2. Level", "row": 2, "col": 0}, {"id": "r2b", "label": "1 − α", "row": 2, "col": 1}, {"id": "r2c", "label": "0.95, α = 0.05", "row": 2, "col": 2}, {"id": "r2d", "label": "with line 3", "sub": "about 1", "row": 2, "col": 3}, {"id": "r3", "label": "3. Critical value", "row": 3, "col": 0}, {"id": "r3b", "label": "row n − 1, column α", "row": 3, "col": 1}, {"id": "r3c", "label": "df 7 → 2.3646", "row": 3, "col": 2}, {"id": "r3d", "label": "", "row": 3, "col": 3}, {"id": "r4", "label": "4. Margin of error", "row": 4, "col": 0}, {"id": "r4b", "label": "E = t · s/√n", "row": 4, "col": 1}, {"id": "r4c", "label": "2.02 years", "row": 4, "col": 2}, {"id": "r4d", "label": "about 1", "row": 4, "col": 3}, {"id": "r5", "label": "5. Limits", "row": 5, "col": 0}, {"id": "r5b", "label": "X̄ − E, X̄ + E", "row": 5, "col": 1}, {"id": "r5c", "label": "19.23, 23.27", "row": 5, "col": 2}, {"id": "r5d", "label": "about 1", "row": 5, "col": 3}, {"id": "r6", "label": "6. Sentence", "row": 6, "col": 0}, {"id": "r6b", "label": "95% confident ...", "row": 6, "col": 1}, {"id": "r6c", "label": "19.23 to 23.27 years", "row": 6, "col": 2}, {"id": "r6d", "label": "about 1", "row": 6, "col": 3}], "hi": ["r3c", "r4c", "r5c"], "caption": "An expected split for a 5-mark interval question. The real split is printed on the quiz."}
```

## Part 2 is the lab's moves in a notebook

The lab built intervals for the mean net time of runners in a 10-mile race (`TenMileRace`), and for the mean body and heart weights of cats (`cats`). A Part 2 notebook is expected to ask the same moves on its own data, built in or loaded from a CSV.

| The slot asks | You type | Lesson |
|---|---|---|
| Is the method valid? | `qqnorm(x)` and `qqline(x)`, or n from `length(x)` or `nrow(df)` against 30 | [z or t?](#/math3042-q10/z-or-t) |
| Take a sample of size n | `sample(x, n)` | [One interval per group](#/math3042-q10/r-groups-and-overlap) |
| A 95% or 90% interval | `t.test(x, conf.level=0.90)` | [t.test](#/math3042-q10/r-t-test) |
| The two limits, rounded | `$conf.int`, then `[[1]]`, `[[2]]`, `round` | [t.test](#/math3042-q10/r-t-test) |
| The interval without `t.test` | `mean`, `sd`, `qt(1 - alpha/2, df = n - 1)` | [By formula](#/math3042-q10/r-ci-by-formula) |
| The conclusion with its numbers | typed, inline r code, or `paste0` | [The conclusion with its numbers](#/math3042-q10/r-sentence-in-notebook) |
| What the level or n does to the width | two intervals, then one sentence | [Longer arm or shorter](#/math3042-q10/ci-level-and-n) |
| Two groups compared | `filter` or `subset`, one interval each, overlap or not | [One interval per group](#/math3042-q10/r-groups-and-overlap) |
| How often the interval holds μ | a `for` loop and `table` | [A thousand intervals](#/math3042-q10/r-coverage-loop) |

The data, the column and the numbers are known only on the day. So learn the moves and the rule for each answer, not one file's numbers. [Part 2 on data you have never seen](#/math3042-q10/part2-any-data) gives the moves with blanks and three practice files.

**A sample drawn with `sample` differs on every run.** Two students' intervals from random samples will not match, and both can be right.

## The shortest path

The core lessons come first: they cover the shapes that carry most of the marks per minute. Then the rest.

| Order | Lesson | What it earns | Minutes |
|---|---|---|---|
| 0 | [Everything on Quiz 10 is one arm](#/math3042-q10/one-picture) | the picture every answer comes from | 15 |
| Core 1 | [A confidence interval for μ in six lines](#/math3042-q10/ci-mean-six-lines) | the biggest Part 1 question | 12 |
| Core 2 | [The t table](#/math3042-q10/t-table) | line 3: row n − 1, column α | 10 |
| Core 3 | [z or t?](#/math3042-q10/z-or-t) | σ given or s from the sample; the condition line | 10 |
| Core 4 | [t.test](#/math3042-q10/r-t-test) | the whole interval in R, and its two limits | 10 |
| Core 5 | [The same interval by formula](#/math3042-q10/r-ci-by-formula) | `mean`, `sd`, `qt` when `t.test` is not allowed | 10 |
| Core 6 | [Part 2 on data you have never seen](#/math3042-q10/part2-any-data) | every Part 2 move on a new file | 15 |
| Then | [From a list of numbers](#/math3042-q10/ci-from-raw-data) | X-bar and s from raw data | 10 |
| Then | [Longer arm or shorter](#/math3042-q10/ci-level-and-n) | the width questions; what 95% means | 10 |
| Then | [How many to sample](#/math3042-q10/sample-size-mean) | n for a target E, rounded up | 8 |
| Then | [One interval per group](#/math3042-q10/r-groups-and-overlap) | two groups and the overlap verdict | 10 |
| Then | [The conclusion with its numbers](#/math3042-q10/r-sentence-in-notebook) | the sentence, three ways | 8 |
| Then | [A thousand intervals in a loop](#/math3042-q10/r-coverage-loop) | the coverage loop | 8 |
| Then | [Why t and not z](#/math3042-q10/why-t) | why the arm is longer when the width is a guess | 8 |
| Mock | [Mock Quiz 10 A](#/math3042-q10/mock-quiz-10-a) | the whole quiz, timed | 25 |
| Sheet | [Know cold for Quiz 10](#/math3042-q10/know-cold-q10) | everything above on one page | 5 |
| Mock | [Mock Quiz 10 B](#/math3042-q10/mock-quiz-10-b) | when there is time | 25 |

## How answers are rounded

- A critical t value: as the table prints it, 4 decimals (2.3646).
- E and the limits: as the notes do, usually 2 decimals, or one more digit than the data (2.02; 9.44; 253.7).
- Keep more digits in the middle of a calculation. Round on the last line.
- **A sample size is a whole number, rounded UP**, so the arm is at least as short as asked.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$, with
  - $E = z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$: σ is known, X normal or $n > 30$.
  - $E = t_{\alpha/2}\,\dfrac{s}{\sqrt{n}}$: σ unknown, X normal or $n > 30$, $\text{df} = n - 1$.
- $n = \left[\dfrac{z_{\alpha/2}\,\sigma}{E}\right]^2$, the sample size for a confidence interval for μ.

**Not on the sheet, so know it:**

- $\alpha = 1 - \text{confidence level}$, and df = n − 1.
- The t table's column is α itself, the area in two tails: 0.05 for 95%.
- The bottom row (∞) is z: 1.6449, 1.9600, 2.5758.
- A sample size is rounded UP.
:::

```quiz
[
  {"q": "A help desk times 20 calls: mean 6.4 minutes, standard deviation 2.1 minutes. The times look normal on a QQ plot. You want a 95% interval for the mean call length. Which margin of error do you compute?", "options": ["$E = z_{\\alpha/2}\\, \\sigma/\\sqrt{n}$ with $\\sigma = 2.1$", "$E = t_{\\alpha/2}\\, s/\\sqrt{n}$ with df = 20", "$E = t_{\\alpha/2}\\, s/\\sqrt{n}$ with df = 19", "$E = z_{\\alpha/2}\\sqrt{\\hat{p}\\hat{q}/n}$"], "answer": 2, "explain": "The 2.1 minutes is the spread of these 20 calls, the sample standard deviation s, so the width of the pile is a guess: the t line. Its row is df = n − 1 = 20 − 1 = 19. The z line needs the population standard deviation σ, which nobody gave. The $\\hat{p}$ line is for a share, not a mean."},
  {"q": "A factory line fills bags of rice. From long experience, the population standard deviation of a bag's weight is known to be 8 g. A sample of 40 bags is weighed. Which line of the formula sheet gives the margin of error for the mean weight?", "options": ["$E = t_{\\alpha/2}\\, s/\\sqrt{n}$ with df = 39", "$E = z_{\\alpha/2}\\, \\sigma/\\sqrt{n}$, the bottom row of the t table", "$E = t_{\\alpha/2}\\, \\sigma/\\sqrt{n}$ with df = 40", "$E = z_{\\alpha/2}\\sqrt{\\hat{p}\\hat{q}/n}$"], "answer": 1, "explain": "\"Known to be\" and \"from long experience\" mark the population standard deviation σ. The true width of the pile is known, so there is no guess and no price: the purple number is z, the bottom row. n = 40 is 30 or more, so the condition holds."},
  {"q": "For a 95% interval, the column to read in the t table is 0.025.", "type": "tf", "answer": false, "explain": "The table's columns are the area in TWO tails. 95% leaves α = 0.05 split over two tails, so the column is 0.05 itself. Halving again to 0.025 finds no such column, and grabbing the nearby 0.02 column reads the 98% value: a wrong, longer arm."},
  {"q": "A Part 2 slot says: give a 90% interval for the mean of the column `wait`, without using `t.test`. Which set of R functions does the job?", "options": ["`t.test(wait, conf.level=0.90)`", "`mean`, `sd`, `sqrt` and `qt(0.90, df = n)`", "`qnorm(0.95)` with `sd` as if it were σ", "`mean`, `sd`, `sqrt` and `qt(1 - 0.10/2, df = n - 1)`"], "answer": 3, "explain": "Without `t.test`, build the six lines by hand: `mean` for X-bar, `sd` for s, `sqrt` for $\\sqrt{n}$, and `qt(1 - alpha/2, df = n - 1)` for the critical value. `qt` wants the area to the LEFT of the cut, so 90% asks for 0.95, and the row is n − 1. `qnorm` is for σ known; here the width is a guess."}
]
```
