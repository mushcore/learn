---
title: "A thousand intervals in a loop: does 95% mean 95%?"
minutes: 12
---
<!-- facts: none; the TenMileRace loop and its printed table (FALSE 47, TRUE 953) are Lab 10 Task 1b, quoted exactly; mu = 5599.065308 s is the lab's; the three-pass traces, the expected counts and their usual ranges are computed in w5/check.py -->
On paper you build one arm and never learn whether it touched the truth. In R you can build a thousand arms and count.

## A thousand arms around a line you can see

Start with the picture. **The pink line** is the truth, $\mu$, the population mean. **The blue dot** is one sample's mean, $\bar{X}$ (say "X-bar"). **The orange arm** is the margin of error E, reaching out on each side of the dot.

A 95% confidence level makes a promise about the method. **95 arms in 100 touch the pink line.** Your own arm either touches it or misses, and on paper you never find out which.

R can check the promise, because a lab file can hold a whole population. Then $\mu$ is known. Draw a sample, build its arm, ask "does it touch the line?", and repeat a thousand times.

Just like a scale maker who weighs a known 500 g block a thousand times: the true weight is known, so every reading can be scored right or wrong.

## Forty arms, a few misses

Each row is one sample and its arm. Watch the arms that miss the pink line turn red. Then watch the level drop to 75%: every arm gets shorter and more of them miss.

```widget
ci-cover-play
{ "mu": 100, "sigma": 15, "n": 10, "level": 0.95, "count": 40, "title": "Forty 95% arms around the pink line: most touch it, a few miss" }
```

Two samples never give the same arm. **Each arm has its own centre and its own length, because each sample has its own $\bar{X}$ and its own sample standard deviation s.** The pink line never moves.

## The population: 10-mile race times

The lab's population is every runner in a 10-mile race. X is the net time one runner took, in seconds. The data set `TenMileRace` comes with the `mosaic` package, so $\mu$ is one line away.

```r
library(mosaic)
data(TenMileRace)
mu <- mean(TenMileRace$net)
```

:::info R syntax
| Code | What it does |
|---|---|
| `library(mosaic)` | Loads the `mosaic` package, which holds the `TenMileRace` data. |
| `data(TenMileRace)` | Puts the data frame `TenMileRace` in your workspace. |
| `TenMileRace$net` | `$` picks the column named `net`: every runner's net time. |
| `mu <- mean(…)` | `<-` stores the average of the whole column under the name `mu`. |

**Left to right**

- `library(mosaic)`: "Load the package (`library`) named mosaic (`mosaic`)."
- `data(TenMileRace)`: "Load the data set (`data`) named TenMileRace."
- `mu <- mean(TenMileRace$net)`: "Store under mu (`mu <-`) the average (`mean`) of the net column (`$net`) of TenMileRace."

**Right to left**, the order R runs it

- `library(mosaic)`: "Find the package mosaic, attach it (`library`)."
- `data(TenMileRace)`: "Find the data set, load it (`data`)."
- `mu <- mean(TenMileRace$net)`: "Pull out the net column (`$`), average it (`mean`), store the result (`<-`)."
:::

- $\mu = 5599.07$ seconds, the mean net time of every runner: the pink line.
- $n = 10$, the runners in one sample.
- 95%, the confidence level of every arm.
- 1000, the number of samples, called `m.trials` in the code.

## Three passes by hand

Before a thousand passes, take three. Each pass gives one interval. Each interval gets one question: is $\mu$ above the lower limit AND below the upper limit?

- Pass 1: from 5120.4 to 6011.8 seconds.
- Pass 2: from 5650.2 to 6301.5 seconds.
- Pass 3: from 5302.9 to 5874.6 seconds.

```diagram
{"type": "grid", "title": "Three intervals tested against μ = 5599.07", "nodes": [{"id": "h0", "label": "pass", "row": 0, "col": 0}, {"id": "h1", "label": "lim.low", "row": 0, "col": 1}, {"id": "h2", "label": "lim.high", "row": 0, "col": 2}, {"id": "h3", "label": "mu > lim.low", "row": 0, "col": 3}, {"id": "h4", "label": "mu < lim.high", "row": 0, "col": 4}, {"id": "h5", "label": "both: &", "row": 0, "col": 5}, {"id": "a0", "label": "1", "row": 1, "col": 0}, {"id": "a1", "label": "5120.4", "row": 1, "col": 1}, {"id": "a2", "label": "6011.8", "row": 1, "col": 2}, {"id": "a3", "label": "TRUE", "row": 1, "col": 3}, {"id": "a4", "label": "TRUE", "row": 1, "col": 4}, {"id": "a5", "label": "TRUE", "row": 1, "col": 5}, {"id": "b0", "label": "2", "row": 2, "col": 0}, {"id": "b1", "label": "5650.2", "row": 2, "col": 1}, {"id": "b2", "label": "6301.5", "row": 2, "col": 2}, {"id": "b3", "label": "FALSE", "row": 2, "col": 3}, {"id": "b4", "label": "TRUE", "row": 2, "col": 4}, {"id": "b5", "label": "FALSE", "row": 2, "col": 5}, {"id": "c0", "label": "3", "row": 3, "col": 0}, {"id": "c1", "label": "5302.9", "row": 3, "col": 1}, {"id": "c2", "label": "5874.6", "row": 3, "col": 2}, {"id": "c3", "label": "TRUE", "row": 3, "col": 3}, {"id": "c4", "label": "TRUE", "row": 3, "col": 4}, {"id": "c5", "label": "TRUE", "row": 3, "col": 5}], "hi": ["b5"], "caption": "Pass 2 starts above the truth: its arm misses the pink line, so the whole test is FALSE."}
```

**`&` gives TRUE only when both sides are TRUE.** Just like a door with two locks: it opens only when both keys turn.

Three passes give two TRUE and one FALSE. The loop keeps that list, then counts it.

## The loop, one pass per sample

This is the lab's code for the thousand passes. The last line, `f.tab`, is added here so the table prints: storing it with `<-` prints nothing.

```r
m.trials <- 1000
n <- 10
mu.in.interval <- logical(m.trials)

for (i.trial in 1:m.trials){
  net.vals <- sample(TenMileRace$net, n, replace=TRUE)
  conf.int <- t.test( net.vals,
                      conf.level=0.95)$conf.int
  lim.low <- conf.int[[1]]
  lim.high <- conf.int[[2]]

  mu.in.interval[i.trial] <- (mu > lim.low & mu < lim.high)
}

f.tab <- table(mu.in.interval)
f.tab
```

```text
mu.in.interval
FALSE  TRUE 
   47   953 
```

:::info R syntax
| Code | What it does |
|---|---|
| `m.trials <- 1000`, `n <- 10` | Store the number of samples and the size of each sample. The dot is just part of the name. |
| `logical(m.trials)` | Makes a vector of 1000 `FALSE` values: one empty slot per sample, waiting for its answer. |
| `for (i.trial in 1:m.trials){ … }` | Runs the lines in the braces once for each `i.trial` = 1, 2, …, 1000. `:` makes that run of whole numbers. |
| `sample(TenMileRace$net, n, replace=TRUE)` | Picks `size` = 10 values from the column `x`. `replace=TRUE` lets the same runner be picked twice. |
| `t.test( net.vals, conf.level=0.95)` | Builds the 95% interval from the 10 values. One call is split over two lines; R reads on until the bracket closes. |
| `$conf.int` | Keeps only the two limits from everything `t.test` returns. |
| `conf.int[[1]]`, `conf.int[[2]]` | `[[ ]]` takes one element by position: the lower limit, then the upper limit. |
| `mu > lim.low & mu < lim.high` | Two comparisons, each `TRUE` or `FALSE`. `&` is TRUE only when both are. |
| `mu.in.interval[i.trial] <- …` | `[ ]` picks slot number `i.trial`; R counts from 1. This pass's answer goes in its own slot. |
| `table(mu.in.interval)` | Counts how many slots hold `FALSE` and how many hold `TRUE`. |
| `f.tab` | Typing a name alone prints it. The printed lines are the name, the values, then the counts. |

**Left to right**

- `m.trials <- 1000`, `n <- 10`: "Store under m.trials (`m.trials <-`) 1000, and under n (`n <-`) 10."
- `mu.in.interval <- logical(m.trials)`: "Store under mu.in.interval (`mu.in.interval <-`) a row of m.trials FALSE values (`logical`)."
- `for (i.trial in 1:m.trials){ … }`: "For each pass from 1 to m.trials (`for`, `1:m.trials`), draw 10 times (`sample`, `replace=TRUE`), build the 95% interval (`t.test`, `conf.level=0.95`), keep its limits (`$conf.int`, `[[1]]`, `[[2]]`), and write in slot i.trial (`[i.trial] <-`) whether mu is above the low limit and (`&`) below the high one."
- `f.tab <- table(mu.in.interval)`: "Store under f.tab (`f.tab <-`) the counts (`table`) of FALSE and TRUE in mu.in.interval."
- `f.tab`: "Print f.tab."

**Right to left**, the order R runs it

- `m.trials <- 1000`, `n <- 10`: "Take 1000, store it; take 10, store it."
- `mu.in.interval <- logical(m.trials)`: "Make 1000 FALSE values (`logical`), store them (`<-`)."
- `for (i.trial in 1:m.trials){ … }`: "Each time round: draw the sample (`sample`), run `t.test` on it, pull out the limits (`$conf.int`, `[[ ]]`), test both comparisons (`>`, `<`), combine them (`&`), write the answer in this pass's slot (`[i.trial] <-`)."
- `f.tab <- table(mu.in.interval)`: "Take the 1000 answers, count each value (`table`), store the counts (`<-`)."
- `f.tab`: "Look up f.tab, print it."
:::

```diagram
{"type": "flow", "title": "One pass of the loop", "nodes": [{"id": "s", "label": "sample(...)", "sub": "10 race times"}, {"id": "t", "label": "t.test(...)$conf.int", "sub": "one arm"}, {"id": "l", "label": "[[1]], [[2]]", "sub": "two limits"}, {"id": "q", "label": "mu > low & mu < high", "sub": "TRUE or FALSE"}, {"id": "w", "label": "slot i.trial", "sub": "the answer is kept"}], "edges": [{"from": "s", "to": "t"}, {"from": "t", "to": "l"}, {"from": "l", "to": "q"}, {"from": "q", "to": "w"}], "hi": ["q"], "caption": "The loop runs this chain 1000 times; table() counts the 1000 answers."}
```

**The slot `[i.trial]` is what keeps every answer.** Without it, each pass would overwrite the last, and `table` would count one value.

The lab's earlier demo writes `>=` and `<=`. Here it is `>` and `<`. The count does not change: $\mu$ almost never lands exactly on a limit.

## 953 arms touched the line

The lab's run printed 47 FALSE and 953 TRUE. What did 95% promise?

$$\underbrace{1000}_{\text{intervals built}} \times \underbrace{0.95}_{\text{confidence level}} = \mathbf{950}$$

The lab's answer: *We would expect 950 of the samples to contain* $\mu$. 953 is three away. **The count lands near 950, not on it, and your own run prints a different count.** For example, a run that prints 941 TRUE or 962 TRUE also agrees with 95%: most runs land between about 936 and 964.

This is the notes' sentence, made visible. *It is the confidence interval that is random, not* $\mu$*!* The pink line sat still at 5599.07 for all 1000 passes. The arms moved.

So "95% confident" means: **the method catches $\mu$ in about 95% of samples.** One finished interval does not have a 95% chance of anything. It touched the line or it missed. The longer story is in [the level and n lesson](#/math3042-q10/ci-level-and-n).

## Another level, another n

Change `conf.level=0.95` to another level, and the expected count moves with it.

```diagram
{"type": "grid", "title": "Expected counts in 1000 intervals", "nodes": [{"id": "h0", "label": "conf.level", "row": 0, "col": 0}, {"id": "h1", "label": "expected TRUE", "row": 0, "col": 1}, {"id": "h2", "label": "expected FALSE", "row": 0, "col": 2}, {"id": "h3", "label": "arm length", "row": 0, "col": 3}, {"id": "a0", "label": "0.75", "row": 1, "col": 0}, {"id": "a1", "label": "750", "row": 1, "col": 1}, {"id": "a2", "label": "250", "row": 1, "col": 2}, {"id": "a3", "label": "shortest", "row": 1, "col": 3}, {"id": "b0", "label": "0.90", "row": 2, "col": 0}, {"id": "b1", "label": "900", "row": 2, "col": 1}, {"id": "b2", "label": "100", "row": 2, "col": 2}, {"id": "b3", "label": "short", "row": 2, "col": 3}, {"id": "c0", "label": "0.95", "row": 3, "col": 0}, {"id": "c1", "label": "950", "row": 3, "col": 1}, {"id": "c2", "label": "50", "row": 3, "col": 2}, {"id": "c3", "label": "long", "row": 3, "col": 3}, {"id": "d0", "label": "0.99", "row": 4, "col": 0}, {"id": "d1", "label": "990", "row": 4, "col": 1}, {"id": "d2", "label": "10", "row": 4, "col": 2}, {"id": "d3", "label": "longest", "row": 4, "col": 3}], "hi": ["c1"], "caption": "Expected TRUE = 1000 × level. A higher level buys more hits with a longer arm."}
```

**The level sets the count. The sample size n sets the length.** For example, raise `n` from 10 to 40: every arm comes out a little under half as long, because $\sqrt{40}$ is twice $\sqrt{10}$. The count still lands near 950.

That promise rests on the condition: X normal, or n is 30 or more. The race times are close to normal, so it holds even for n = 10. On a strongly skewed file with a small n, the count falls short of 950; [Part 2 on new data](#/math3042-q10/part2-any-data) shows one.

## A coffee shop's cups, and a broken loop

A coffee shop's machine fills cups. The owner knows the true mean fill from the maker's test.

- $\mu = 350$ mL, the true mean fill: the pink line.
- First pass: from 346.2 to 352.9 mL.
- Second pass: from 351.1 to 357.4 mL.
- Third pass: from 344.8 to 350.6 mL.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\overline{X} - E < \mu < \overline{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$: $\sigma$ unknown, X normal or $n > 30$, df $= n - 1$.

**Not on the sheet, so know it:**

- Expected number of intervals that contain $\mu$ = number of intervals × confidence level.
- The count lands near that number, never exactly on it every time.
- Every R function, argument and operator: nothing in RStudio is on the sheet.
:::

```quiz
[
  {"type": "numeric", "q": "The loop runs the three cup passes above and tests `mu > lim.low & mu < lim.high` with `mu <- 350`. How many TRUE does `table` count?", "answer": 2, "tolerance": 0.5, "explain": "Test each pass against $\\mu = 350$. First pass: 350 > 346.2 is TRUE and 350 < 352.9 is TRUE, so TRUE. Second pass: 350 > 351.1 is FALSE, so the `&` is FALSE: the arm starts above the truth. Third pass: 350 > 344.8 is TRUE and 350 < 350.6 is TRUE, so TRUE. $$\\underbrace{1}_{\\text{first}} + \\underbrace{0}_{\\text{second}} + \\underbrace{1}_{\\text{third}} = \\mathbf{2}$$"},
  {"type": "numeric", "q": "The race loop is run with `conf.level=0.90` and `m.trials <- 1000`. How many TRUE do you expect `table` to count?", "answer": 900, "tolerance": 0.5, "explain": "Each 90% interval catches $\\mu$ for 90% of samples. $$\\underbrace{1000}_{\\text{intervals}} \\times \\underbrace{0.90}_{\\text{confidence level}} = \\mathbf{900}$$ A real run prints a count near 900, usually between about 881 and 919, with about 100 FALSE."},
  {"type": "numeric", "q": "A loop builds `m.trials <- 500` intervals at `conf.level=0.99`. How many FALSE do you expect?", "answer": 5, "tolerance": 0.5, "explain": "A 99% interval misses $\\mu$ for 1% of samples, the share $1 - 0.99 = 0.01$. $$\\underbrace{500}_{\\text{intervals}} \\times \\underbrace{0.01}_{1 - \\text{level}} = \\mathbf{5}$$"},
  {"q": "A student's loop prints `table` with one count only: `TRUE 1`. The line inside the loop reads `mu.in.interval <- (mu > lim.low & mu < lim.high)`. What is wrong?", "options": ["`&` should be `|`", "`logical(m.trials)` should be `numeric(m.trials)`", "The slot `[i.trial]` is missing, so each pass overwrites the whole vector with one value", "`table` cannot count TRUE and FALSE"], "answer": 2, "explain": "Without `[i.trial]`, the name `mu.in.interval` is replaced on every pass by a single TRUE or FALSE. After the loop it holds only the last pass's answer, so `table` counts one value. The fix: `mu.in.interval[i.trial] <- (mu > lim.low & mu < lim.high)`."},
  {"q": "The test is typed as `mu > lim.low | mu < lim.high`, with `|` (or) in place of `&`. What does `table` print after 1000 passes?", "options": ["About 950 TRUE and 50 FALSE, the same as before", "TRUE 1000: every interval passes", "FALSE 1000: every interval fails", "About 500 TRUE and 500 FALSE"], "answer": 1, "explain": "`|` is TRUE when at least one side is TRUE. The lower limit is always below the upper limit, so $\\mu$ is always above the low one or below the high one, often both. Every pass gives TRUE: the test no longer checks anything."},
  {"type": "tf", "q": "In the race loop, raising `n` from 10 to 40 raises the expected TRUE count above 950.", "answer": false, "explain": "The sample size changes the arm's length, not the promise. With $n = 40$ each arm is about half as long, because the width of the pile is $s/\\sqrt{n}$. The share of arms that touch $\\mu$ stays about 95%, so the count still lands near 950."}
]
```

```quiz
[
  {"type": "fill", "q": "Type the function that makes 1000 empty TRUE/FALSE slots before the loop.", "code": "mu.in.interval <- ___(m.trials)", "answer": ["logical"], "explain": "`logical(m.trials)` makes a vector of `m.trials` FALSE values. Each pass writes its own answer into slot `i.trial`."},
  {"type": "fill", "q": "Type the function that counts the FALSE and TRUE answers after the loop.", "code": "f.tab <- ___(mu.in.interval)", "answer": ["table"], "explain": "`table` counts how often each value appears: here how many FALSE and how many TRUE."}
]
```

## Remember

- 95% is a promise about the method: about 950 of 1000 intervals touch $\mu$.
- The loop: `logical(m.trials)`, then `for`, then `sample`, `t.test(...)$conf.int`, `[[1]]` and `[[2]]`, the test with `&`, the slot `[i.trial]`.
- `table` counts the answers. Expected TRUE = number of intervals × level.
- Your count differs from run to run. Near the expected number is the right answer.
- The level sets the count; n sets the arm's length.
- The promise needs the condition: X normal, or n is 30 or more.
