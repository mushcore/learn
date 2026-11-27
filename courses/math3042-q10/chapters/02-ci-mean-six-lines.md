---
title: "A confidence interval for μ in six lines"
minutes: 12
---
<!-- facts: none; the student ages (n = 8) and the phone months (n = 10) are the notes' pages 96 and 99; every other number is new and checked by script -->
You hold one sample: how many values, their average, their spread. You want to say where the average of everyone sits.

## One dot, one arm, and the truth somewhere under it

Take a random sample of eight BCIT students. Ask each one their age. Add the ages and divide by eight.

That one number is the sample mean, $\bar{X}$ (say "X-bar"). On the number line it is **the blue dot**.

**The pink line** is the truth, $\mu$: the mean age of every BCIT student. Nobody hands it to you.

The truth is near the dot. How near? That distance is **the orange arm**, the margin of error E.

**A confidence interval for μ is the stretch from $\bar{X} - E$ to $\bar{X} + E$.** Just like a delivery app that says "arriving 6:10 to 6:25": one best guess, with a reach on each side of it.

The arm is built from two pieces. **The green arrow** is the width of the pile, guessed from your own sample. **The purple number** is the critical value from the t table: how many green widths the arm must reach.

**The arm is the purple number times the green arrow.** It is not a new rule. It is Quiz 9's arm, with a guessed width.

## One interval built from nothing

Watch the purple number. It is bigger than 1.96, because the green width is only a guess. [Why t and not z](#/math3042-q10/why-t) tells that story.

```widget
ci-mean-play
{ "n": 8, "xbar": 21.25, "s": 2.416, "level": 0.95, "unit": "years", "what": "age of a BCIT student", "title": "Eight ages give one dot and an arm of 2.02 years on each side" }
```

## The formula, each symbol named

$$\bar{X} - E < \mu < \bar{X} + E \qquad E = t_{\alpha/2} \cdot \dfrac{s}{\sqrt{n}}$$

- $n$, the sample size.
- $\bar{X}$, the sample mean: the blue dot.
- $s$, the **sample standard deviation**: the spread of your own data. It stands in for the **population standard deviation σ**, which you are not given.
- $s/\sqrt{n}$, the guessed width of the pile: the green arrow.
- $1 - \alpha$, the **confidence level**, such as 0.95. $\alpha$ is what is left over, such as 0.05.
- $\text{df} = n - 1$, the **degrees of freedom**: the row of the t table.
- $t_{\alpha/2}$, the **critical value**: the purple number, at row df and column α of [the t table](#/math3042-q10/t-table).
- $E$, the **margin of error**: the orange arm.

**The formula needs X normal, or n of 30 or more.** For example, a QQ plot whose points follow the line, or a sample of 40 values. [z or t?](#/math3042-q10/z-or-t) has the condition line in full.

## The six lines

**A confidence interval answer has six lines: condition, confidence level, critical value, margin of error, limits, one-sentence conclusion.** The practice sheet asks for exactly these steps on every interval question.

```diagram
{"type": "flow", "title": "The six lines of a confidence interval for μ", "nodes": [{"id": "c", "label": "1. Condition", "sub": "X normal or n ≥ 30"}, {"id": "l", "label": "2. Level", "sub": "1 − α"}, {"id": "t", "label": "3. Critical value", "sub": "row n − 1, column α"}, {"id": "e", "label": "4. Margin of error", "sub": "E = t · s/√n"}, {"id": "lim", "label": "5. Limits", "sub": "X̄ − E, X̄ + E"}, {"id": "s", "label": "6. Conclusion", "sub": "one sentence"}], "edges": [{"from": "c", "to": "l"}, {"from": "l", "to": "t"}, {"from": "t", "to": "e"}, {"from": "e", "to": "lim"}, {"from": "lim", "to": "s"}], "hi": ["t", "e"], "caption": "Lines 3 and 4 carry the arithmetic; the other four are short."}
```

| Line | What you write | Where the number comes from |
|---|---|---|
| 1. Condition | "X is normal (QQ plot)" or "n = 40 ≥ 30" | the question's wording, or n |
| 2. Confidence level | $1 - \alpha = 0.95$ | the question |
| 3. Critical value | df = 7, column 0.05 → 2.3646 | the t table |
| 4. Margin of error | $E = 2.3646 \times 2.416/\sqrt{8} = 2.02$ | t, s and n |
| 5. Limits | $\bar{X} - E$ and $\bar{X} + E$ | the blue dot and the arm |
| 6. Conclusion | "We are 95% confident that ..." | level, the mean in words, both limits, units |

## The notes' student ages in six lines

A random sample of eight BCIT students gives these statistics. A QQ plot of the eight ages follows its line.

- $n = 8$, the number of students asked.
- $\bar{X} = 21.25$ years, the sample mean age.
- $s = 2.416$ years, the sample standard deviation.
- 95%, the confidence level asked for.

**Line 1, condition.** The QQ plot follows the line, so the population of ages is approximately normal.

**Line 2, confidence level.**

$$1 - \alpha = \mathbf{0.95}$$

**Line 3, critical value.** The leftover is $\alpha = 0.05$, so df = n − 1 = 7, column 0.05 → **2.3646**.

**Line 4, margin of error.** The green width first, then the arm.

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{2.416}_{s}}{\underbrace{2.8284}_{\sqrt{8}}} = \mathbf{0.8542}$$

$$E = \underbrace{2.3646}_{t,\ \text{df } 7} \times \underbrace{0.8542}_{s/\sqrt{n}} = 2.0198 = \mathbf{2.02} \text{ years}$$

**Line 5, limits.**

$$\bar{X} - E = \underbrace{21.25}_{\bar{X}} - \underbrace{2.02}_{E} = \mathbf{19.23} \qquad \bar{X} + E = \underbrace{21.25}_{\bar{X}} + \underbrace{2.02}_{E} = \mathbf{23.27}$$

**Line 6, conclusion.** The notes write: *We are 95% confident that the mean age μ of a BCIT student is between 19.23 years and 23.27 years.*

The notes draw it on a number line. The pink line is somewhere under the arm, and you cannot see where.

```diagram
{"type": "flow", "title": "The arm laid on the number line", "nodes": [{"id": "lo", "label": "19.23", "sub": "lower limit, X̄ − E"}, {"id": "xb", "label": "21.25", "sub": "X̄, the blue dot"}, {"id": "hi", "label": "23.27", "sub": "upper limit, X̄ + E"}], "edges": [{"from": "xb", "to": "lo", "label": "E = 2.02"}, {"from": "xb", "to": "hi", "label": "E = 2.02"}], "hi": ["xb"], "caption": "μ? μ? μ? The truth is somewhere in the stretch, with 95% confidence."}
```

## Phone months: your turn before the reveal

The notes' second example: how many months a BCIT student keeps a phone before replacing it. The QQ plot of the sample looks normal.

- $n = 10$, the number of students asked.
- $\bar{X} = 32.5$ months, the sample mean.
- $s = 13.2$ months, the sample standard deviation.
- 95%, the confidence level.

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$, with $E = t_{\alpha/2} \cdot s/\sqrt{n}$: σ unknown, X normal or n > 30, df = n − 1

**Not on the sheet, so know it:**

- $\alpha = 1 - \text{confidence level}$; df = n − 1.
- The t table's column is α itself, the area in two tails.
:::

```quiz
[
  {"q": "Phone months: $n = 10$, $\\bar{X} = 32.5$ months, $s = 13.2$ months, X normal. Find the margin of error E for a 95% confidence interval for μ. (2 decimals)", "type": "numeric", "answer": 9.44, "tolerance": 0.006, "unit": "months", "explain": "**Line 3:** df = 10 − 1 = 9, column 0.05 → 2.2622. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{13.2}_{s}}{\\underbrace{3.1623}_{\\sqrt{10}}} = 4.1742$$ $$E = \\underbrace{2.2622}_{t,\\ \\text{df } 9} \\times \\underbrace{4.1742}_{s/\\sqrt{n}} = \\mathbf{9.44} \\text{ months}$$"},
  {"q": "Phone months again ($\\bar{X} = 32.5$, E from the item above). Find the lower limit of the 95% confidence interval. (2 decimals)", "type": "numeric", "answer": 23.06, "tolerance": 0.051, "unit": "months", "explain": "**Line 5:** $$\\bar{X} - E = \\underbrace{32.5}_{\\bar{X}} - \\underbrace{9.44}_{E} = \\mathbf{23.06} \\text{ months}$$ The notes round it to 23.1 months, also accepted. The upper limit is $32.5 + 9.44 = 41.94$."}
]
```

## The phone months revealed

**Line 1, condition.** The QQ plot shows X is approximately normal.

**Line 2, confidence level.**

$$1 - \alpha = \mathbf{0.95}$$

**Line 3, critical value.** df = n − 1 = 9, column 0.05 → **2.2622**. R's exact value is 2.262157, the same to four decimals.

**Line 4, margin of error.**

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{13.2}_{s}}{\underbrace{3.1623}_{\sqrt{10}}} = \mathbf{4.1742}$$

$$E = \underbrace{2.2622}_{t,\ \text{df } 9} \times \underbrace{4.1742}_{s/\sqrt{n}} = 9.4429 = \mathbf{9.44} \text{ months}$$

**Line 5, limits.**

$$\bar{X} - E = \underbrace{32.5}_{\bar{X}} - \underbrace{9.44}_{E} = 23.06 = \mathbf{23.1} \qquad \bar{X} + E = \underbrace{32.5}_{\bar{X}} + \underbrace{9.44}_{E} = 41.94 = \mathbf{41.9}$$

**Line 6, conclusion.** The notes write: *The mean time a BCIT student uses their phone is between 23.1 months and 41.9 months, at the 95% confidence level.*

## The sentence names the level, the mean, both limits and the units

The notes use both of these forms.

- "We are 95% confident that the mean [variable] of [population] is between [lower] and [upper] [units]."
- "The mean [variable] of [population] is between [lower] and [upper] [units], at the 95% confidence level."

**Say "the mean", and put the units on both limits.** For example, "between 19.23 years and 23.27 years", not "between 19.23 and 23.27".

:::warn The interval is about everyone's mean, not about the sample
"95% of the sampled students are between 19.23 and 23.27" is wrong twice. The interval is about μ, the mean of all students, and individual ages spread much wider than the arm.
:::

## Help desk calls, batteries, coffee waits, build times, downloads

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$, with
  - $E = z_{\alpha/2} \cdot \sigma/\sqrt{n}$: σ is known, X normal or n > 30
  - $E = t_{\alpha/2} \cdot s/\sqrt{n}$: σ unknown, X normal or n > 30, df = n − 1

**Not on the sheet, so know it:**

- $\alpha = 1 - \text{confidence level}$; df = n − 1.
- The t table's columns are the area in two tails: the column is α (0.05 for 95%), not α/2.
- The six lines: condition, level, critical value, E, limits, one-sentence conclusion.
:::

```quiz
[
  {"q": "A help desk times 12 randomly chosen calls: mean 7.4 minutes, sample standard deviation 2.1 minutes. Call times are normally distributed. Find the margin of error E for a 95% confidence interval for the mean call time μ. (2 decimals)", "type": "numeric", "answer": 1.33, "tolerance": 0.006, "unit": "minutes", "explain": "$n = 12$ calls, $\\bar{X} = 7.4$ minutes, $s = 2.1$ minutes. **Line 1:** call times are normal (given). **Line 2:** $1 - \\alpha = 0.95$. **Line 3:** df = 12 − 1 = 11, column 0.05 → 2.2010. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{2.1}_{s}}{\\underbrace{3.4641}_{\\sqrt{12}}} = 0.6062$$ $$E = \\underbrace{2.2010}_{t,\\ \\text{df } 11} \\times \\underbrace{0.6062}_{s/\\sqrt{n}} = \\mathbf{1.33} \\text{ minutes}$$ **Line 5:** $(6.07, 8.73)$. **Line 6:** We are 95% confident that the mean call time at the desk is between 6.07 minutes and 8.73 minutes."},
  {"q": "A battery maker tests 40 randomly chosen batteries: mean life 18.6 hours, sample standard deviation 2.4 hours. Nothing is said about the shape of the population. Find the lower limit of a 95% confidence interval for the mean life μ. (2 decimals)", "type": "numeric", "answer": 17.83, "tolerance": 0.006, "unit": "hours", "explain": "$n = 40$ batteries, $\\bar{X} = 18.6$ hours, $s = 2.4$ hours. **Line 1:** $n = 40 \\ge 30$. **Line 2:** $1 - \\alpha = 0.95$. **Line 3:** df = 40 − 1 = 39, column 0.05 → 2.0227. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{2.4}_{s}}{\\underbrace{6.3246}_{\\sqrt{40}}} = 0.3795$$ $$E = \\underbrace{2.0227}_{t,\\ \\text{df } 39} \\times \\underbrace{0.3795}_{s/\\sqrt{n}} = 0.77$$ **Line 5:** $$\\bar{X} - E = \\underbrace{18.6}_{\\bar{X}} - \\underbrace{0.77}_{E} = \\mathbf{17.83} \\text{ hours}$$ and the upper limit is 19.37 hours. **Line 6:** We are 95% confident that the mean battery life is between 17.83 hours and 19.37 hours."},
  {"q": "A coffee shop times 15 randomly chosen waits for a drink: mean 4.2 minutes, sample standard deviation 1.3 minutes. Waits are normally distributed. Find the upper limit of a 90% confidence interval for the mean wait μ. (2 decimals)", "type": "numeric", "answer": 4.79, "tolerance": 0.006, "unit": "minutes", "explain": "$n = 15$ waits, $\\bar{X} = 4.2$ minutes, $s = 1.3$ minutes. **Line 1:** waits are normal (given). **Line 2:** $1 - \\alpha = 0.90$, so $\\alpha = 0.10$. **Line 3:** df = 15 − 1 = 14, column 0.1 → 1.7613. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{1.3}_{s}}{\\underbrace{3.8730}_{\\sqrt{15}}} = 0.3357$$ $$E = \\underbrace{1.7613}_{t,\\ \\text{df } 14} \\times \\underbrace{0.3357}_{s/\\sqrt{n}} = 0.59$$ **Line 5:** $$\\bar{X} + E = \\underbrace{4.2}_{\\bar{X}} + \\underbrace{0.59}_{E} = \\mathbf{4.79} \\text{ minutes}$$ and the lower limit is 3.61 minutes. **Line 6:** We are 90% confident that the mean wait for a drink is between 3.61 minutes and 4.79 minutes."},
  {"q": "A lab times 10 randomly chosen builds of a project: mean 146 seconds, sample standard deviation 18 seconds. Build times are normally distributed. Find the margin of error E for a 99% confidence interval for the mean build time μ. (2 decimals)", "type": "numeric", "answer": 18.50, "tolerance": 0.011, "unit": "seconds", "explain": "$n = 10$ builds, $\\bar{X} = 146$ seconds, $s = 18$ seconds. **Line 1:** build times are normal (given). **Line 2:** $1 - \\alpha = 0.99$, so $\\alpha = 0.01$. **Line 3:** df = 10 − 1 = 9, column 0.01 → 3.2498. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{18}_{s}}{\\underbrace{3.1623}_{\\sqrt{10}}} = 5.6921$$ $$E = \\underbrace{3.2498}_{t,\\ \\text{df } 9} \\times \\underbrace{5.6921}_{s/\\sqrt{n}} = 18.4982 = \\mathbf{18.50} \\text{ seconds}$$ **Line 5:** $(127.50, 164.50)$. **Line 6:** We are 99% confident that the mean build time is between 127.50 seconds and 164.50 seconds."},
  {"q": "A download server logs 36 randomly chosen downloads of an update: mean 52.4 seconds, sample standard deviation 9.6 seconds. Find the upper limit of a 95% confidence interval for the mean download time μ. (2 decimals)", "type": "numeric", "answer": 55.65, "tolerance": 0.006, "unit": "seconds", "explain": "$n = 36$ downloads, $\\bar{X} = 52.4$ seconds, $s = 9.6$ seconds. **Line 1:** $n = 36 \\ge 30$. **Line 2:** $1 - \\alpha = 0.95$. **Line 3:** df = 36 − 1 = 35, column 0.05 → 2.0301. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{9.6}_{s}}{\\underbrace{6}_{\\sqrt{36}}} = 1.6$$ $$E = \\underbrace{2.0301}_{t,\\ \\text{df } 35} \\times \\underbrace{1.6}_{s/\\sqrt{n}} = 3.25$$ **Line 5:** $$\\bar{X} + E = \\underbrace{52.4}_{\\bar{X}} + \\underbrace{3.25}_{E} = \\mathbf{55.65} \\text{ seconds}$$ and the lower limit is 49.15 seconds. **Line 6:** We are 95% confident that the mean download time is between 49.15 seconds and 55.65 seconds."},
  {"q": "On a SkyTrain platform, 25 randomly chosen waits for a train have mean 6.8 minutes and sample standard deviation 2.5 minutes; waits are normal. The 95% interval works out to $(5.77, 7.83)$. Which conclusion sentence is right?", "options": ["95% of the 25 sampled waits are between 5.77 minutes and 7.83 minutes.", "We are 95% confident that the mean wait for a train is 6.8 minutes.", "We are 95% confident that the mean wait for a train on the platform is between 5.77 minutes and 7.83 minutes.", "There is a 95% chance that the next rider waits between 5.77 minutes and 7.83 minutes."], "answer": 2, "explain": "df = 25 − 1 = 24, column 0.05 → 2.0639; $s/\\sqrt{n} = 2.5/5 = 0.5$; $E = 2.0639 \\times 0.5 = 1.03$; limits $6.8 \\pm 1.03$. The sentence names the level, the mean of all waits, both limits and the units. The interval is about μ, not about the sampled waits or one rider's wait, and a single number drops the arm."},
  {"q": "True or false: for a sample of 25 at 95%, line 3 reads row 25 of the t table.", "type": "tf", "answer": false, "explain": "**The row is df = n − 1.** $$\\text{df} = \\underbrace{25}_{n} - 1 = \\mathbf{24}$$ Row 24, column 0.05 gives 2.0639. Row 25 would give 2.0595, a slightly short arm."}
]
```

## Remember

- **The interval is the arm laid around your own dot: $\bar{X} - E < \mu < \bar{X} + E$.**
- **The arm is the purple number times the green width: $E = t_{\alpha/2} \cdot s/\sqrt{n}$.**
- **Six lines: condition, level, critical value, E, limits, conclusion.**
- Line 3: df = n − 1, column α. For example, n = 8 at 95%: row 7, column 0.05, 2.3646.
- The sentence says "the mean", the level, both limits, and the units.
