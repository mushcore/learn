---
title: "From a list of numbers: get n, x̄ and s first"
minutes: 12
---
<!-- facts: none; the game-play durations are practice problem 7 and the disk access times are the notes' page 102 example, with their printed answers; every other number is new and checked by script -->
Sometimes the question gives a list of raw values instead of a mean and a standard deviation. **What you do with the list: get two numbers from it, x̄ and s, on your calculator, before line 1.** Then the six lines run exactly as before.

## A list is grey dots; the interval needs one blue dot

Start from the arm. The pink line is the truth, $\mu$, the mean of the whole population. You never see it.

A list of raw values is a row of grey dots: your sample. Boil them down to their average and you have the blue dot, $\bar{X}$ (say "X-bar"), the sample mean.

Measure how far the grey dots spread around the blue dot and you have the **sample standard deviation s**. It is your only clue to the **population standard deviation σ**, which nobody gives you here.

Divide s by $\sqrt{n}$ and you have the green arrow: your guess at the width of the pile. The purple critical value times the green arrow is the orange arm, E.

**A list never gives σ. It gives s, so a list always means t.** Just like timing your own commute for a week: you learn your own average and your own spread, not the city's.

```diagram
{"type": "flow", "title": "A list becomes three numbers, then six lines", "nodes": [{"id": "l", "label": "The list", "sub": "grey dots"}, {"id": "n", "label": "n", "sub": "count them"}, {"id": "x", "label": "x̄", "sub": "the blue dot"}, {"id": "s", "label": "s", "sub": "divides by n − 1"}, {"id": "six", "label": "The six lines", "sub": "t, df = n − 1"}], "edges": [{"from": "l", "to": "n"}, {"from": "n", "to": "x"}, {"from": "x", "to": "s"}, {"from": "s", "to": "six"}], "hi": ["s"], "caption": "The calculator gives n, x̄ and s in one go; then line 1 starts."}
```

## Four coffee orders, by hand

Four coffee orders at a campus café take these waits, in minutes: 3, 5, 6, 10.

- $n = 4$, the number of orders.
- $\sum x = 24$, the four waits added.

$$\bar{X} = \dfrac{\underbrace{24}_{\text{sum of waits}}}{\underbrace{4}_{\text{orders}}} = \mathbf{6}$$

Now the spread. Take each wait's distance from 6, square it, and add the squares.

```diagram
{"type": "grid", "title": "Each wait, its distance from the mean, and the square", "nodes": [{"id": "h0", "label": "wait x", "row": 0, "col": 0}, {"id": "h1", "label": "x − x̄", "row": 0, "col": 1}, {"id": "h2", "label": "(x − x̄)²", "row": 0, "col": 2}, {"id": "a0", "label": "3", "row": 1, "col": 0}, {"id": "a1", "label": "−3", "row": 1, "col": 1}, {"id": "a2", "label": "9", "row": 1, "col": 2}, {"id": "b0", "label": "5", "row": 2, "col": 0}, {"id": "b1", "label": "−1", "row": 2, "col": 1}, {"id": "b2", "label": "1", "row": 2, "col": 2}, {"id": "c0", "label": "6", "row": 3, "col": 0}, {"id": "c1", "label": "0", "row": 3, "col": 1}, {"id": "c2", "label": "0", "row": 3, "col": 2}, {"id": "d0", "label": "10", "row": 4, "col": 0}, {"id": "d1", "label": "4", "row": 4, "col": 1}, {"id": "d2", "label": "16", "row": 4, "col": 2}, {"id": "t0", "label": "sum 24", "row": 5, "col": 0}, {"id": "t1", "label": "0", "row": 5, "col": 1}, {"id": "t2", "label": "26", "row": 5, "col": 2}], "hi": ["t2"], "caption": "The distances always add to 0; the squares add to 26."}
```

$$s = \sqrt{\dfrac{\underbrace{26}_{\text{sum of squares}}}{\underbrace{3}_{n - 1}}} = \sqrt{8.6667} = \mathbf{2.94}$$

**s divides by n − 1, not by n.** Dividing by 4 would give 2.55, a spread that is too small. The sample's own mean sits closer to its own dots than the truth does, so n − 1 corrects for that.

## The two formulas, every symbol named

$$\bar{X} = \dfrac{\sum x}{n} \qquad s = \sqrt{\dfrac{\sum (x - \bar{X})^2}{n - 1}}$$

- $x$, one value in the list.
- $\sum$, add over the whole list.
- $n$, how many values there are.
- $x - \bar{X}$, how far one value sits from the mean.

Both are on page 1 of the formula sheet. For example, the four waits above give $\bar{X} = 6$ and $s = 2.94$.

## The calculator's statistics mode does it in one go

On a quiz with 12 values, nobody squares twelve distances by hand. Use the calculator's statistics mode.

Enter the list as one-variable data. Then read off three numbers: n, $\bar{x}$, and the standard deviation labelled `sx` (on some calculators `s` or `σn−1`).

**Read the key that divides by n − 1: `sx`, not `σx`.** `σx` (or `σn`) divides by n. For example, the four coffee waits give `sx` = 2.94 and `σx` = 2.55; only 2.94 is s.

:::warn The wrong key makes every later line wrong
`σx` gives a smaller s, so a shorter arm and limits that are too close together. Check once with a tiny list such as 3, 5, 6, 10: `sx` must read 2.94.
:::

## Twelve durations of game play, in six lines

Twelve randomly selected players were timed; their durations of game play, in seconds, are 4049, 3844, 3859, 4027, 4318, 4813, 4657, 4033, 5004, 4823, 4334, 4317. The data suggest a normally distributed population. Find a 95% interval. This is practice problem 7.

Watch the grey dots become one blue dot and one green arrow before the table comes out.

```widget
ci-mean-play
{"data": [4049, 3844, 3859, 4027, 4318, 4813, 4657, 4033, 5004, 4823, 4334, 4317], "level": 0.95, "unit": "s", "what": "duration of game play", "title": "Twelve grey dots give x̄ = 4339.83 and s = 399.29, then the arm"}
```

From the calculator:

- $n = 12$, the players timed.
- $\bar{X} = 4339.83$ s, the sample mean (sum 52078, divided by 12).
- $s = 399.29$ s, the `sx` key.

**Line 1:** n = 12 is under 30, but X is normal (the data suggest it). **Line 2:** $1 - \alpha = 0.95$, α = 0.05.

**Line 3:** df = 12 − 1 = 11, column 0.05 → **2.2010**.

**Line 4.** Label the guessed width first.

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{399.29}_{\text{sample sd}}}{\underbrace{3.4641}_{\sqrt{12}}} = 115.265$$

$$E = \underbrace{2.2010}_{\text{row 11, column 0.05}} \times \underbrace{115.265}_{\text{guessed width}} = \mathbf{253.7}$$

**Line 5.**

$$\underbrace{4339.83}_{\bar{X}} - \underbrace{253.70}_{E} = \mathbf{4086.1} \qquad \underbrace{4339.83}_{\bar{X}} + \underbrace{253.70}_{E} = \mathbf{4593.5}$$

**Line 6.** We are 95% confident that the mean duration of game play is between 4086.1 seconds and 4593.5 seconds.

## Thirty-five disk access times at 90%

Reading disk storage is slow next to reading memory. The notes time 35 disk accesses, in milliseconds, and ask for a 90% interval. A list of 35 is a job for the calculator, which gives:

- $n = 35$, the accesses timed.
- $\bar{X} = 0.0301$ ms, as the notes write it (0.030143 in full).
- $s = 0.0039$ ms, as the notes write it (0.003874 in full).

**Line 1:** n = 35 ≥ 30. **Line 2:** $1 - \alpha = 0.90$, α = 0.1.

**Line 3:** df = 35 − 1 = 34, column 0.1 → **1.6909**. The notes write 1.691.

**Line 4.**

$$E = \underbrace{1.6909}_{\text{row 34, column 0.1}} \times \dfrac{\underbrace{0.0039}_{\text{sample sd}}}{\underbrace{5.9161}_{\sqrt{35}}} = \mathbf{0.0011}$$

**Line 5.** The notes give (0.0290, 0.0313), from the unrounded values:

$$\underbrace{0.030143}_{\bar{X}} - \underbrace{0.001107}_{E} = \mathbf{0.0290} \qquad \underbrace{0.030143}_{\bar{X}} + \underbrace{0.001107}_{E} = \mathbf{0.0313}$$

**Line 6.** The mean access time is between 0.0290 ms and 0.0313 ms, at the 90% confidence level.

## Keep extra digits in the middle, round at the end

Try the upper limit with the rounded numbers. It comes out one step short of the notes' 0.0313.

$$\underbrace{0.0301}_{\bar{X}\text{ rounded}} + \underbrace{0.0011}_{E\text{ rounded}} = \mathbf{0.0312}$$

The notes' limits come from the full values, which give 0.031250 and round to 0.0313. R's own interval agrees: 0.02903558 to 0.03125014.

**Carry one or two more digits than the data have through x̄, s and E; round only the two limits.** For example, the game-play mean was carried as 4339.83, not 4340, and E as 253.70.

## Downloads, batteries, platform waits, build times

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{x} = \dfrac{\sum x}{n}$, $s = \sqrt{\dfrac{\sum (x - \bar{x})^2}{n - 1}}$ (page 1)
- $\bar{X} - E < \mu < \bar{X} + E$, $E = t_{\alpha/2}\cdot\dfrac{s}{\sqrt{n}}$: σ unknown, X normal or $n > 30$, df $= n - 1$

**Not on the sheet, so know it:**

- A list gives s, never σ: use t.
- The calculator key is `sx` (divides by n − 1), not `σx`.
- α = 1 − level; the t table's column is α itself.
- Carry extra digits; round only the limits.
:::

```quiz
[
  {"q": "A download test times 6 files, in seconds: 12, 15, 11, 14, 18, 14. Download times are normally distributed. Find the sample mean $\\bar{X}$, in seconds.", "type": "numeric", "answer": 14, "tolerance": 0.006, "unit": "s", "explain": "$n = 6$ files. $$\\bar{X} = \\dfrac{\\underbrace{84}_{12+15+11+14+18+14}}{\\underbrace{6}_{\\text{files}}} = \\mathbf{14}$$"},
  {"q": "For the same 6 download times (12, 15, 11, 14, 18, 14 seconds), find the sample standard deviation s. (2 decimals)", "type": "numeric", "answer": 2.45, "tolerance": 0.006, "unit": "s", "explain": "Distances from $\\bar{X} = 14$: −2, 1, −3, 0, 4, 0. Squares: 4, 1, 9, 0, 16, 0, adding to 30. $$s = \\sqrt{\\dfrac{\\underbrace{30}_{\\text{sum of squares}}}{\\underbrace{5}_{n - 1}}} = \\sqrt{6} = \\mathbf{2.45}$$ The calculator's `sx` key gives the same. `σx` would give $\\sqrt{30/6} = 2.24$, which divides by n."},
  {"q": "For the 6 download times ($\\bar{X} = 14$, $s = 2.4495$), find the lower limit of a 95% confidence interval for the mean download time. (2 decimals)", "type": "numeric", "answer": 11.43, "tolerance": 0.006, "unit": "s", "explain": "**Line 1:** n = 6 is under 30, but X is normal (given). **Line 2:** $1 - \\alpha = 0.95$, α = 0.05. **Line 3:** df = 6 − 1 = 5, column 0.05 → 2.5706. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{2.4495}_{\\text{sample sd}}}{\\underbrace{2.4495}_{\\sqrt{6}}} = 1 \\qquad E = \\underbrace{2.5706}_{\\text{row 5}} \\times \\underbrace{1}_{\\text{guessed width}} = 2.5706$$ **Line 5:** $$\\bar{X} - E = \\underbrace{14}_{\\bar{X}} - \\underbrace{2.5706}_{E} = \\mathbf{11.43}$$"},
  {"q": "For the same 6 download times, find the upper limit of the 95% confidence interval. (2 decimals)", "type": "numeric", "answer": 16.57, "tolerance": 0.006, "unit": "s", "explain": "Same E as before, 2.5706 (df = 5, column 0.05 → 2.5706, times the guessed width 1). $$\\bar{X} + E = \\underbrace{14}_{\\bar{X}} + \\underbrace{2.5706}_{E} = \\mathbf{16.57}$$ **Line 6:** We are 95% confident that the mean download time is between 11.43 and 16.57 seconds."},
  {"q": "Eight phones of one model run on a full charge for these hours of screen time: 9.2, 10.4, 8.8, 9.9, 10.3, 9.5, 8.6, 9.7. Screen time is normally distributed. Find s. (2 decimals)", "type": "numeric", "answer": 0.66, "tolerance": 0.006, "unit": "h", "explain": "$n = 8$, sum 76.4, so $\\bar{X} = 9.55$. Distances: −0.35, 0.85, −0.75, 0.35, 0.75, −0.05, −0.95, 0.15; their squares add to 3.02. $$s = \\sqrt{\\dfrac{\\underbrace{3.02}_{\\text{sum of squares}}}{\\underbrace{7}_{n - 1}}} = \\sqrt{0.43143} = \\mathbf{0.66}$$ (0.65683 in full; the `sx` key)."},
  {"q": "For the 8 phones ($\\bar{X} = 9.55$, $s = 0.65683$), find the upper limit of a 90% confidence interval for the mean screen time. (2 decimals)", "type": "numeric", "answer": 9.99, "tolerance": 0.006, "unit": "h", "explain": "**Line 1:** X is normal (given). **Line 2:** $1 - \\alpha = 0.90$, α = 0.1. **Line 3:** df = 8 − 1 = 7, column 0.1 → 1.8946. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{0.65683}_{\\text{sample sd}}}{\\underbrace{2.8284}_{\\sqrt{8}}} = 0.23223 \\qquad E = \\underbrace{1.8946}_{\\text{row 7, column 0.1}} \\times \\underbrace{0.23223}_{\\text{guessed width}} = 0.4400$$ **Line 5:** $$\\bar{X} + E = \\underbrace{9.55}_{\\bar{X}} + \\underbrace{0.4400}_{E} = \\mathbf{9.99}$$ and the lower limit is 9.11."},
  {"q": "Six waits on a SkyTrain platform, in minutes: 3, 8, 4, 7, 5, 9. Waits are normally distributed. Find s. (2 decimals)", "type": "numeric", "answer": 2.37, "tolerance": 0.006, "unit": "min", "explain": "$n = 6$, sum 36, so $\\bar{X} = 6$. Distances: −3, 2, −2, 1, −1, 3; squares 9, 4, 4, 1, 1, 9, adding to 28. $$s = \\sqrt{\\dfrac{\\underbrace{28}_{\\text{sum of squares}}}{\\underbrace{5}_{n - 1}}} = \\sqrt{5.6} = \\mathbf{2.37}$$"},
  {"q": "For the 6 platform waits ($\\bar{X} = 6$, $s = 2.3664$), find the lower limit of a 99% confidence interval for the mean wait. (2 decimals)", "type": "numeric", "answer": 2.1, "tolerance": 0.007, "unit": "min", "explain": "**Line 2:** $1 - \\alpha = 0.99$, α = 0.01. **Line 3:** df = 6 − 1 = 5, column 0.01 → 4.0321. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{2.3664}_{\\text{sample sd}}}{\\underbrace{2.4495}_{\\sqrt{6}}} = 0.96609 \\qquad E = \\underbrace{4.0321}_{\\text{row 5, column 0.01}} \\times \\underbrace{0.96609}_{\\text{guessed width}} = 3.8954$$ **Line 5:** $$\\bar{X} - E = \\underbrace{6}_{\\bar{X}} - \\underbrace{3.8954}_{E} = \\mathbf{2.10}$$ and the upper limit is 9.90. With only 6 values and 99%, the arm is long."},
  {"q": "A COMP lab times 10 builds of one project, in seconds: 31, 28, 35, 30, 33, 29, 34, 32, 27, 31. Build times are normally distributed. Find $\\bar{X}$.", "type": "numeric", "answer": 31, "tolerance": 0.006, "unit": "s", "explain": "$$\\bar{X} = \\dfrac{\\underbrace{310}_{\\text{sum of 10 builds}}}{\\underbrace{10}_{\\text{builds}}} = \\mathbf{31}$$"},
  {"q": "For the 10 build times ($\\bar{X} = 31$; the squared distances add to 60), find the lower limit of a 95% confidence interval for the mean build time. (2 decimals)", "type": "numeric", "answer": 29.15, "tolerance": 0.006, "unit": "s", "explain": "$$s = \\sqrt{\\dfrac{\\underbrace{60}_{\\text{sum of squares}}}{\\underbrace{9}_{n - 1}}} = 2.5820$$ **Line 3:** df = 10 − 1 = 9, column 0.05 → 2.2622. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{2.5820}_{\\text{sample sd}}}{\\underbrace{3.1623}_{\\sqrt{10}}} = 0.81650 \\qquad E = \\underbrace{2.2622}_{\\text{row 9}} \\times \\underbrace{0.81650}_{\\text{guessed width}} = 1.8471$$ **Line 5:** $$\\bar{X} - E = \\underbrace{31}_{\\bar{X}} - \\underbrace{1.8471}_{E} = \\mathbf{29.15}$$ and the upper limit is 32.85."},
  {"q": "After entering a list in the calculator's statistics mode, which reading is the s that goes into $E = t_{\\alpha/2}\\cdot s/\\sqrt{n}$?", "options": ["`sx`, the one that divides by n − 1", "`σx`, the one that divides by n", "$\\bar{x}$, the mean", "$\\sum x^2$, the sum of squares"], "answer": 0, "explain": "**s divides by n − 1, so read `sx` (or `s`, or `σn−1`).** `σx` divides by n and comes out smaller, which makes the arm too short. For example, 3, 5, 6, 10 gives `sx` = 2.94 and `σx` = 2.55."}
]
```

## Remember

- **A list gives n, x̄ and s first, on the calculator; then the six lines.**
- **s divides by n − 1: read `sx`, not `σx`.**
- A list never gives σ, so a list means t with df = n − 1.
- Carry extra digits through x̄, s and E; round only the limits.
