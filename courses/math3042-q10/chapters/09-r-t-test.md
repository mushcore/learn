---
title: "t.test: the whole interval from one line of R"
minutes: 10
---
<!-- facts: none; the disk-time printout (notes p. 102) and the race-time printout and lines (Lab 10) are quoted as printed; the download printout and every other number are computed with tq.py in scratchpad/w4/check.py -->
On paper a confidence interval takes six lines. In RStudio you type one line and read two numbers.

## One line builds the whole arm

Start from the picture. You have one sample. Its average is the blue dot, X-bar.

Around the dot you draw the orange arm, the margin of error E. Its length is the purple critical value from the t table times the green arrow, the guessed width $s/\sqrt{n}$.

On paper you build that arm piece by piece. **`t.test` builds the whole arm from the raw data and prints its two ends.** You give it the list of numbers. It works out n, X-bar, the sample standard deviation s, the degrees of freedom, the critical value, E and both limits.

Just like a calculator's statistics mode: you key in the list once, and it hands back every summary at the press of a key.

```diagram
{"type": "flow", "title": "What t.test does with your data", "nodes": [{"id": "d", "label": "data vector", "sub": "the raw numbers"}, {"id": "t", "label": "t.test(x)", "sub": "one line"}, {"id": "p", "label": "printout", "sub": "about ten lines"}, {"id": "l", "label": "two limits", "sub": "the ends of the arm"}], "edges": [{"from": "d", "to": "t"}, {"from": "t", "to": "p"}, {"from": "p", "to": "l", "label": "read"}], "hi": ["l"], "caption": "You type one line. You read two numbers off the printout."}
```

## The disk times, typed into R

Reading from disk storage is slow next to reading from memory. A system's disk access time is measured 35 times, in milliseconds. The notes want a 90% interval for the mean access time μ. This is the notes' example.

- `X.vals`, the 35 measured times, in ms.
- `conf.level=0.90`, the confidence level: 90%.

```r
X.vals <- c(0.028, 0.022, 0.034, 0.033, 0.025, 0.029, 0.030,
            0.028, 0.036, 0.033, 0.028, 0.029, 0.025, 0.029,
            0.032, 0.028, 0.032, 0.035, 0.029, 0.029, 0.024,
            0.030, 0.036, 0.028, 0.027, 0.034, 0.030, 0.030,
            0.028, 0.037, 0.027, 0.027, 0.036, 0.029, 0.038)
t.test(X.vals, conf.level=0.90)
```

```text
	One Sample t-test

data:  X.vals
t = 46.031, df = 34, p-value < 2.2e-16
alternative hypothesis: true mean is not equal to 0
90 percent confidence interval:
 0.02903558 0.03125014
```

:::info R syntax
| Code | What it does |
|---|---|
| `c(0.028, 0.022, …)` | `c()` joins the 35 numbers into one vector. A call may run over several lines; R reads on until the bracket closes. |
| `X.vals <- …` | `<-` stores the vector under the name `X.vals`. The dot is just part of the name. |
| `t.test(X.vals, …)` | The first argument, `x`, is the data vector. |
| `conf.level=0.90` | A named argument: the confidence level as a decimal, here 90%. |

**Left to right**

- `X.vals <- c(…)`: "Store under X.vals (`X.vals <-`) the 35 times joined into one vector (`c`)."
- `t.test(X.vals, conf.level=0.90)`: "Run the t procedure (`t.test`) on the times (`X.vals`) at 90% confidence (`conf.level=0.90`)."

**Right to left**, the order R runs it

- `X.vals <- c(…)`: "Join the 35 numbers (`c`), then store them (`<-`)."
- `t.test(X.vals, conf.level=0.90)`: "Fetch the vector (`X.vals`), build the 90% interval (`t.test`, `conf.level=0.90`), print the report."
:::

The 35 values are the notes' raw data, in the notes' own R vector.

## Reading the printout line by line

Most of the printout belongs to a later topic. Read three things and skip three.

```diagram
{"type": "grid", "title": "The t.test printout: read three things, skip three", "nodes": [{"id": "h0", "label": "line", "row": 0, "col": 0}, {"id": "h1", "label": "on this quiz", "row": 0, "col": 1}, {"id": "h2", "label": "what it is", "row": 0, "col": 2}, {"id": "a0", "label": "t = 46.031", "row": 1, "col": 0}, {"id": "a1", "label": "skip", "row": 1, "col": 1}, {"id": "a2", "label": "a test statistic", "row": 1, "col": 2}, {"id": "b0", "label": "df = 34", "row": 2, "col": 0}, {"id": "b1", "label": "read", "row": 2, "col": 1}, {"id": "b2", "label": "n − 1: the table row", "row": 2, "col": 2}, {"id": "c0", "label": "p-value", "row": 3, "col": 0}, {"id": "c1", "label": "skip", "row": 3, "col": 1}, {"id": "c2", "label": "hypothesis testing", "row": 3, "col": 2}, {"id": "d0", "label": "alternative hypothesis", "row": 4, "col": 0}, {"id": "d1", "label": "skip", "row": 4, "col": 1}, {"id": "d2", "label": "hypothesis testing", "row": 4, "col": 2}, {"id": "e0", "label": "90 percent confidence interval", "row": 5, "col": 0}, {"id": "e1", "label": "read", "row": 5, "col": 1}, {"id": "e2", "label": "the level you asked for", "row": 5, "col": 2}, {"id": "f0", "label": "0.02903558 0.03125014", "row": 6, "col": 0}, {"id": "f1", "label": "read", "row": 6, "col": 1}, {"id": "f2", "label": "lower and upper limit", "row": 6, "col": 2}], "hi": ["f0", "f1", "f2"], "caption": "The two numbers under the level line are the ends of the orange arm."}
```

**The two numbers under the "percent confidence interval" line are the lower limit and the upper limit.** For example, here μ lies between 0.02903558 ms and 0.03125014 ms, at 90% confidence.

Rounded as the notes round them, that is 0.0290 ms and 0.0313 ms: the paper answer exactly.

:::warn Ignore the t and p-value lines on this quiz
They belong to the next unit. The t = 46.031 is not a critical value from the table.
:::

The arm sits evenly around the blue dot. So the midpoint of the two limits is the sample mean:

$$\bar{X} = \dfrac{\underbrace{0.02903558}_{\text{lower limit}} + \underbrace{0.03125014}_{\text{upper limit}}}{2} = \mathbf{0.03014286}$$

Half the gap between them is the arm, the margin of error:

$$E = \dfrac{\underbrace{0.03125014}_{\text{upper limit}} - \underbrace{0.02903558}_{\text{lower limit}}}{2} = \mathbf{0.00110728}$$

On paper the notes found E = 0.0011, using 1.6909 from the table at df = 34, column 0.1. R uses the exact critical value, 1.690924, so its limits differ only in far decimals.

### The same interval, built on the stage

Watch the grey dots become one blue dot, then the arm grow from the table's purple number.

```widget
ci-mean-play
{"data": [0.028, 0.022, 0.034, 0.033, 0.025, 0.029, 0.030, 0.028, 0.036, 0.033, 0.028, 0.029, 0.025, 0.029, 0.032, 0.028, 0.032, 0.035, 0.029, 0.029, 0.024, 0.030, 0.036, 0.028, 0.027, 0.034, 0.030, 0.030, 0.028, 0.037, 0.027, 0.027, 0.036, 0.029, 0.038], "level": 0.90, "unit": "ms", "what": "time to access disk storage", "title": "35 disk times: an arm of 0.0011 ms each side of 0.0301 ms, at 90%"}
```

## The level is 0.95 unless you say otherwise

**With no `conf.level`, `t.test` gives a 95% interval.** For any other level, name it as a decimal.

```r
t.test(X.vals)
t.test(X.vals, conf.level=0.99)
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test(X.vals)` | No `conf.level` given, so R uses its default, 0.95. |
| `conf.level=0.99` | Asks for 99%. The value is a decimal, never `99`. |

**Left to right**

- `t.test(X.vals)`: "The t procedure (`t.test`) on the times (`X.vals`) at the default 95%."
- `t.test(X.vals, conf.level=0.99)`: "The t procedure (`t.test`) on the times (`X.vals`) at 99% (`conf.level=0.99`)."

**Right to left**, the order R runs it

- `t.test(X.vals)`: "Fetch the times, build the 95% interval, print the report."
- `t.test(X.vals, conf.level=0.99)`: "Fetch the times, build the 99% interval, print the report."
:::

For example, the 95% interval for the disk times runs from 0.02881207 to 0.03147365. **A higher level gives a longer arm around the same blue dot.**

## Pulling out the two limits

Lab 10 works with a 10-mile race. The column `TenMileRace$net` holds every runner's net time, in seconds. The whole population is in the data, so its mean μ = 5599.065308 s is known. The lab builds intervals as if it were not.

It draws a random sample of 15 times and runs `t.test`:

```r
n.sample <- 15
racetimes.sample <- sample(TenMileRace$net, n.sample)
t.test(racetimes.sample)
```

```text
	One Sample t-test

data:  racetimes.sample
t = 23.053, df = 14, p-value = 1.555e-12
alternative hypothesis: true mean is not equal to 0
95 percent confidence interval:
 5202.630 6270.037
sample estimates:
mean of x 
 5736.333 
```

:::info R syntax
| Code | What it does |
|---|---|
| `n.sample <- 15` | Stores the sample size. |
| `TenMileRace$net` | `$` picks the column `net` from the data frame `TenMileRace` (from the `mosaic` package). |
| `sample(TenMileRace$net, n.sample)` | Picks `size` = 15 values at random from `x`, the column, without replacement. |
| `t.test(racetimes.sample)` | The 95% interval for the sample: the default level. |

**Left to right**

- `n.sample <- 15`: "Store under n.sample (`n.sample <-`) the number 15."
- `racetimes.sample <- sample(TenMileRace$net, n.sample)`: "Store under racetimes.sample a random pick (`sample`) of n.sample values from the net column (`$net`) of TenMileRace."
- `t.test(racetimes.sample)`: "The t procedure (`t.test`) on the sample."

**Right to left**, the order R runs it

- `n.sample <- 15`: "Take 15, store it."
- `racetimes.sample <- sample(TenMileRace$net, n.sample)`: "Pull out the column (`$`), pick 15 at random (`sample`), store them (`<-`)."
- `t.test(racetimes.sample)`: "Fetch the sample, build the interval, print the report."
:::

**The sample is random, so your printout will differ from this one.** This is one run's result.

The last two lines are new: under "sample estimates", **"mean of x" is X-bar**, the blue dot. Check it as before: the midpoint of 5202.630 and 6270.037 is 5736.3335.

The lab then pulls the limits out into names, so a sentence can use them:

```r
conf.int <- t.test(racetimes.sample)$conf.int
lim.low  <- conf.int[[1]]
lim.high <- conf.int[[2]]

lim.low <- round(lim.low, 1)
lim.high <- round(lim.high, 1)

in.interval <- (mu >= lim.low) & (mu <= lim.high)
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test(…)$conf.int` | `$` takes one part of the result: `conf.int`, the two limits. Nothing else prints. |
| `conf.int[[1]]` | `[[ ]]` takes one item by position. Item 1 is the lower limit. |
| `conf.int[[2]]` | Item 2 is the upper limit. |
| `round(lim.low, 1)` | `round(x, digits)`: the value `x` to `digits` = 1 decimal. |
| `(mu >= lim.low) & (mu <= lim.high)` | `>=` and `<=` compare and give TRUE or FALSE. `&` is TRUE only when both sides are TRUE. `mu` was stored earlier as the population mean. |

**Left to right**

- `conf.int <- t.test(racetimes.sample)$conf.int`: "Store under conf.int (`conf.int <-`) the interval part (`$conf.int`) of the t procedure (`t.test`) on the sample."
- `lim.low <- conf.int[[1]]`, `lim.high <- conf.int[[2]]`: "Store item 1 (`[[1]]`) as lim.low and item 2 (`[[2]]`) as lim.high."
- `lim.low <- round(lim.low, 1)`, `lim.high <- round(lim.high, 1)`: "Replace each limit by itself rounded (`round`) to 1 decimal."
- `in.interval <- …`: "Store under in.interval whether mu is at least the lower limit (`>=`) and (`&`) at most the upper limit (`<=`)."

**Right to left**, the order R runs it

- `conf.int <- t.test(racetimes.sample)$conf.int`: "Run the t procedure, take its interval part (`$conf.int`), store it."
- `lim.low <- conf.int[[1]]`, `lim.high <- conf.int[[2]]`: "Take item 1 and item 2 (`[[ ]]`), store each."
- `lim.low <- round(lim.low, 1)`, `lim.high <- round(lim.high, 1)`: "Round each (`round`), store it back under the same name."
- `in.interval <- …`: "Do both comparisons (`>=`, `<=`), combine them (`&`), store the TRUE or FALSE."
:::

**`$conf.int` is the two limits; `[[1]]` is the lower, `[[2]]` the upper.** Just like a two-seat car: seat 1 is always the driver.

Here `lim.low` is 5202.6 and `lim.high` is 6270. **`round` drops trailing zeros: 6270.037 to one decimal prints 6270, not 6270.0.**

`in.interval` is TRUE: the arm touched the pink line, the truth μ, this time. On the quiz you never know μ, so this line is for the lab's experiment only.

## The sentence

The lab's conclusion, with the rounded limits and the unit: *The population mean* μ *for variable net is between 5202.6 and 6270 seconds, with 95% confidence.*

**A conclusion names the mean in words, both limits, the unit and the level.** For example, for the disk times: "We are 90% confident that the mean access time μ is between 0.0290 ms and 0.0313 ms."

## t.test needs the data, not the mean

**`t.test` needs the raw data: it works out X-bar and s itself.** Give it one number and it has nothing to measure a spread from.

```r
t.test(0.0301)
```

:::info R syntax
| Code | What it does |
|---|---|
| `t.test(0.0301)` | One number as `x`. R stops with the error "not enough 'x' observations": no spread, no arm. |

**Left to right**

- `t.test(0.0301)`: "The t procedure (`t.test`) on a single number (`0.0301`)."

**Right to left**, the order R runs it

- `t.test(0.0301)`: "Take the one number, find it cannot measure a spread, stop with an error."
:::

:::warn Give t.test the whole data vector, never X-bar
When a question gives only n, X-bar and s, there is no vector to give. Build the arm by formula instead.
:::

That formula version is [the next lesson](#/math3042-q10/r-ci-by-formula). The paper version is [the six lines](#/math3042-q10/ci-mean-six-lines).

## A download log at the campus library

A student times the same file download 12 times on the library Wi-Fi, in seconds. The times look like a bell on a QQ plot. They store the times as `dl` and run `t.test` on them at the default level.

- `dl`, the 12 download times, in seconds.
- The printout below is what that line prints.

```text
	One Sample t-test

data:  dl
t = 54.402, df = 11, p-value = 9.979e-15
alternative hypothesis: true mean is not equal to 0
95 percent confidence interval:
 39.21330 42.52003
sample estimates:
mean of x 
 40.86667 
```

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$ : σ unknown, X normal or $n > 30$, $\text{df} = n - 1$.

**Not on the sheet, so know it:**

- The two numbers under "percent confidence interval" are the limits; "mean of x" is X-bar.
- The default level is 95%; a level goes in as a decimal.
- Every R function, argument and operator: nothing in RStudio is on the sheet.
:::

```quiz
[
  {"q": "From the printout, what is the lower limit of the 95% interval, in seconds? Give 2 decimals.", "type": "numeric", "answer": 39.21, "tolerance": 0.006, "unit": "s", "explain": "The two numbers under **95 percent confidence interval** are the limits. The first, 39.21330, is the lower limit: 39.21 s to 2 decimals. Check with the centre: $$\\dfrac{\\underbrace{39.21330}_{\\text{lower}} + \\underbrace{42.52003}_{\\text{upper}}}{2} = \\mathbf{40.866665}$$ which is the **mean of x**, 40.86667."},
  {"q": "The printout says `df = 11`. Where does 11 come from?", "options": ["The number of downloads, 12, minus the level", "It is the t value rounded down", "n − 1 = 12 − 1: the row of the t table", "The upper limit minus the lower limit"], "answer": 2, "explain": "The degrees of freedom are $\\text{df} = n - 1 = 12 - 1 = 11$. On paper that is the row you read in the t table."},
  {"q": "Which lines of this printout does an interval for μ on this quiz not use? Select all.", "options": ["the two numbers under 95 percent confidence interval", "t = 54.402 and the p-value", "mean of x", "alternative hypothesis: true mean is not equal to 0"], "answer": [1, 3], "explain": "The t statistic, the p-value and the alternative hypothesis belong to hypothesis testing, the next unit. The interval uses the two limits, and **mean of x** is X-bar, the centre of the arm."},
  {"type": "fill", "q": "The same data at 99% confidence. Type the value that goes in the blank.", "code": "t.test(dl, conf.level=___)", "answer": ["0.99", ".99"], "explain": "`conf.level` takes the level as a decimal: 99% is `0.99`. With no `conf.level`, R uses 0.95."},
  {"q": "Which of these is the 99% interval from the same 12 download times, in seconds?", "options": ["39.53 to 42.20", "40.03 to 43.70", "38.53 to 43.20", "39.21 to 42.52"], "answer": 2, "explain": "A higher level means a longer orange arm around the **same** blue dot, 40.87. Only 38.53 to 43.20 is centred on 40.87 and wider than the 95% interval: $$\\dfrac{\\underbrace{38.53}_{\\text{lower}} + \\underbrace{43.20}_{\\text{upper}}}{2} = \\mathbf{40.865}$$ 39.53 to 42.20 is narrower; 39.21 to 42.52 is the 95% interval itself; 40.03 to 43.70 has the wrong centre."},
  {"q": "What prints?", "code": "ci <- t.test(dl)$conf.int\nround(ci[[2]], 1)", "options": ["[1] 42.52", "[1] 42.5", "[1] 39.2", "[1] 40.9"], "answer": 1, "explain": "`$conf.int` holds the two limits. `ci[[2]]` is item 2, the upper limit 42.52003, and `round(…, 1)` keeps 1 decimal: 42.5."},
  {"type": "text", "q": "You must find a 90% interval for μ from the vector `dl`. Write the full line on paper, then type the name of the function you used.", "answer": ["t.test", "t.test()"], "explain": "The full line: `t.test(dl, conf.level=0.90)`. Read the two numbers under **90 percent confidence interval**."}
]
```

## Remember

- `t.test(x)` builds the whole arm from the raw data; read the two numbers under the "percent confidence interval" line.
- Default level 0.95; any other: `conf.level=0.90`, a decimal.
- Skip the t, p-value and alternative hypothesis lines on this quiz.
- `t.test(x)$conf.int` is the two limits; `[[1]]` lower, `[[2]]` upper; `round(…, 1)` for the sentence.
- The midpoint of the limits is X-bar, "mean of x".
- `t.test` needs the data vector, never a mean.
