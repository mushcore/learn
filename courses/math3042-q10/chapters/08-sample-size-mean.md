---
title: "How many to sample: the size for a target margin of error"
minutes: 10
---
<!-- facts: none; the computer ages are the notes' page 103 example and the starting salaries are practice problem 5 (its key prints 83; the sheet formula gives 82); every other number is new and checked by script -->
Before anyone collects data, someone has to say how many to collect. This lesson turns a target margin of error into a sample size.

## Choose the arm first, then the sample

Start from the arm. The pink line is the truth, $\mu$. A blue dot is one sample mean, $\bar{X}$ (say "X-bar").

The green arrow is the width of the pile, $\sigma/\sqrt{n}$. The purple critical value times the green arrow is the orange arm, the margin of error E.

n sits under the root, at the bottom of the green arrow. A bigger sample gives a narrower pile and a shorter arm.

**So decide how short the arm must be, then solve for the n that delivers it.** Just like choosing how close a delivery estimate must be ("within 10 minutes"), then working out how many past deliveries you need to time.

## Why z and an old σ: the notes' compromise

The interval itself uses t and the **sample standard deviation s**. But before sampling there is no sample: no s, and no n to give a df.

So the notes write, beside $E = t_{\alpha/2}\cdot s/\sqrt{n}$, the boxed line $E = z_{\alpha/2}\cdot\sigma/\sqrt{n}$ and the words *use this as a compromise*.

**For a sample size, use z for the level and a population standard deviation σ from an earlier study.** For example, "in a previous study the standard deviation was 0.5 years" supplies σ.

## Solve the margin of error for n

The notes call the target accuracy $E_0$ and ask that the arm be no longer than it.

**Step 1: the arm must fit inside the target.**

$$z_{\alpha/2}\cdot\dfrac{\sigma}{\sqrt{n}} \le E_0$$

**Step 2: multiply both sides by $\sqrt{n}$ and divide by $E_0$.**

$$\dfrac{z_{\alpha/2}\,\sigma}{E_0} \le \sqrt{n}$$

**Step 3: square both sides.**

$$n \ge \left(z_{\alpha/2}\cdot\dfrac{\sigma}{E_0}\right)^2$$

- $n$, the sample size needed.
- $z_{\alpha/2}$, the critical value from the bottom row: 1.645 (90%), 1.96 (95%), 2.576 (99%).
- $\sigma$, the population standard deviation, from an earlier study.
- $E_0$, the target margin of error, in the same units as σ.

The sheet prints it as $n = \left[z_{\alpha/2}\cdot\dfrac{\sigma}{E}\right]^2$, sample size for conf int for μ.

E sits at the bottom of the bracket, and the bracket is squared. **Half the arm costs four times the sample.** For example, halving E doubles the bracket, and squaring the double gives $2^2 = 4$ times the n.

```diagram
{"type": "flow", "title": "From a target arm to a sample size", "nodes": [{"id": "e", "label": "Target E", "sub": "how short the arm"}, {"id": "s", "label": "σ", "sub": "an earlier study"}, {"id": "z", "label": "z", "sub": "bottom row, for the level"}, {"id": "n", "label": "(zσ / E)²", "sub": "a decimal"}, {"id": "up", "label": "Round UP", "sub": "the next whole number"}], "edges": [{"from": "e", "to": "s"}, {"from": "s", "to": "z"}, {"from": "z", "to": "n"}, {"from": "n", "to": "up"}], "hi": ["up"], "caption": "The last box is where marks are lost."}
```

## The notes' example: the age of BCIT computers

Find the sample size for estimating the mean age of computers at BCIT. The sample mean should be in error by no more than 0.25 years, with 95% confidence. A previous study gave a standard deviation of 0.5 years.

- $E = 0.25$ years, the target arm.
- $1 - \alpha = 0.95$, so α = 0.05 and $z_{0.025} = 1.96$.
- $\sigma = 0.5$ years, assumed from the previous study.

$$n \ge \left(\underbrace{1.96}_{z_{0.025}} \times \dfrac{\underbrace{0.5}_{\sigma}}{\underbrace{0.25}_{\text{target }E}}\right)^2 = 3.92^2 = \mathbf{15.36}$$

The notes conclude: *Need at least n = 16 computers.*

## Always round up: check the arm at 15 and at 16

You cannot sample 15.36 computers. Rounding to the nearest whole number gives 15. Check what 15 does.

$$E = \underbrace{1.96}_{z_{0.025}} \times \dfrac{\underbrace{0.5}_{\sigma}}{\underbrace{3.8730}_{\sqrt{15}}} = \mathbf{0.253}$$

$$E = \underbrace{1.96}_{z_{0.025}} \times \dfrac{\underbrace{0.5}_{\sigma}}{\underbrace{4}_{\sqrt{16}}} = \mathbf{0.245}$$

```diagram
{"type": "grid", "title": "The arm for each sample size, against the target 0.25", "nodes": [{"id": "h0", "label": "n", "row": 0, "col": 0}, {"id": "h1", "label": "E (years)", "row": 0, "col": 1}, {"id": "h2", "label": "within 0.25?", "row": 0, "col": 2}, {"id": "a0", "label": "14", "row": 1, "col": 0}, {"id": "a1", "label": "0.262", "row": 1, "col": 1}, {"id": "a2", "label": "no", "row": 1, "col": 2}, {"id": "b0", "label": "15", "row": 2, "col": 0}, {"id": "b1", "label": "0.253", "row": 2, "col": 1}, {"id": "b2", "label": "no", "row": 2, "col": 2}, {"id": "c0", "label": "16", "row": 3, "col": 0}, {"id": "c1", "label": "0.245", "row": 3, "col": 1}, {"id": "c2", "label": "yes", "row": 3, "col": 2}, {"id": "d0", "label": "17", "row": 4, "col": 0}, {"id": "d1", "label": "0.238", "row": 4, "col": 1}, {"id": "d2", "label": "yes", "row": 4, "col": 2}], "hi": ["c0", "c1", "c2"], "caption": "16 is the smallest sample whose arm fits inside 0.25 years."}
```

**A sample size always rounds UP, even from .36 or .04.** Rounding down leaves the arm longer than the target. For example, 15.36 becomes 16, and 81.04 would become 82.

:::warn Rounding to the nearest loses the mark
15.36 to the nearest whole number is 15, and 15 computers give an arm of 0.253 years, over the target. The question asked for "no more than 0.25", so only 16 or more answers it.
:::

## Starting salaries of BCIT graduates

We wish to determine the mean starting salary of a BCIT graduate within a \$5000 margin of error with 95% confidence. A previous study of BCIT grads found a standard deviation of \$23000. How large a sample is needed? This is practice problem 5.

:::exam Formula sheet lines for this question
**On the sheet you are given:**

- $n = \left[z_{\alpha/2}\cdot\dfrac{\sigma}{E}\right]^2$, sample size for conf int for μ

**Not on the sheet, so know it:**

- 95% uses $z_{0.025} = 1.96$.
- A sample size always rounds UP.
:::

```quiz
[
  {"q": "Find the sample size for the mean starting salary: target margin of error \\$5000, 95% confidence, standard deviation \\$23000 from a previous study.", "type": "numeric", "answer": 82.5, "tolerance": 0.6, "explain": "$E = 5000$ dollars, $z_{0.025} = 1.96$, $\\sigma = 23000$ dollars. $$n = \\left(\\underbrace{1.96}_{z_{0.025}} \\times \\dfrac{\\underbrace{23000}_{\\sigma}}{\\underbrace{5000}_{\\text{target }E}}\\right)^2 = 9.016^2 = 81.29$$ Round UP: $\\mathbf{82}$ graduates. The practice sheet's answer key prints 83, which also meets the target; the sheet formula gives 82."}
]
```

The working:

- $E$ = \$5000, the target arm.
- $z_{0.025} = 1.96$, for 95%.
- $\sigma$ = \$23000, from the previous study.

$$n = \left(\underbrace{1.96}_{z_{0.025}} \times \dfrac{\underbrace{23000}_{\sigma}}{\underbrace{5000}_{\text{target }E}}\right)^2 = 9.016^2 = 81.29 \to \mathbf{82}$$

The practice sheet's answer key prints 83; the formula on the formula sheet gives 81.29, which rounds up to 82. Both meet the target. 81 does not: its arm is \$5008.89.

## Café waits, downloads, battery life, a fill line

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $n = \left[z_{\alpha/2}\cdot\dfrac{\sigma}{E}\right]^2$, sample size for conf int for μ

**Not on the sheet, so know it:**

- Critical values from the bottom row: 1.645 (90%), 1.96 (95%), 2.576 (99%).
- σ comes from an earlier study; E is the target arm, in σ's units.
- A sample size always rounds UP.
- Half the arm costs four times the sample.
:::

```quiz
[
  {"q": "A campus café wants to estimate its mean wait to within 0.5 minutes with 95% confidence. Last term's study found a standard deviation of 2.4 minutes. How many orders must it time?", "type": "numeric", "answer": 89, "tolerance": 0.4, "explain": "$E = 0.5$ min, $z_{0.025} = 1.96$, $\\sigma = 2.4$ min. $$n = \\left(\\underbrace{1.96}_{z_{0.025}} \\times \\dfrac{\\underbrace{2.4}_{\\sigma}}{\\underbrace{0.5}_{\\text{target }E}}\\right)^2 = 9.408^2 = 88.51$$ Round UP: $\\mathbf{89}$ orders. 88 would give an arm of 0.5014 minutes, just over the target."},
  {"q": "A software team wants the mean size of user downloads to within 3 MB at 95% confidence. An earlier log study found a standard deviation of 12 MB. How many downloads must it sample?", "type": "numeric", "answer": 62, "tolerance": 0.4, "explain": "$E = 3$ MB, $z_{0.025} = 1.96$, $\\sigma = 12$ MB. $$n = \\left(\\underbrace{1.96}_{z_{0.025}} \\times \\dfrac{\\underbrace{12}_{\\sigma}}{\\underbrace{3}_{\\text{target }E}}\\right)^2 = 7.84^2 = 61.47$$ Round UP: $\\mathbf{62}$ downloads."},
  {"q": "A lab wants the mean battery life of a laptop model to within 0.5 hours at 90% confidence. A previous study found a standard deviation of 2 hours. Use $z = 1.645$. How many laptops must it test?", "type": "numeric", "answer": 44, "tolerance": 0.4, "explain": "$E = 0.5$ h, $z_{0.05} = 1.645$ (the 90% value: α = 0.1, half in each tail), $\\sigma = 2$ h. $$n = \\left(\\underbrace{1.645}_{z_{0.05}} \\times \\dfrac{\\underbrace{2}_{\\sigma}}{\\underbrace{0.5}_{\\text{target }E}}\\right)^2 = 6.58^2 = 43.30$$ Round UP: $\\mathbf{44}$ laptops."},
  {"q": "A factory fill line wants the mean fill of its bags to within 1.5 g at 99% confidence. Past records give a standard deviation of 5 g. Use $z = 2.576$. How many bags must it weigh?", "type": "numeric", "answer": 74, "tolerance": 0.4, "explain": "$E = 1.5$ g, $z_{0.005} = 2.576$, $\\sigma = 5$ g. $$n = \\left(\\underbrace{2.576}_{z_{0.005}} \\times \\dfrac{\\underbrace{5}_{\\sigma}}{\\underbrace{1.5}_{\\text{target }E}}\\right)^2 = 8.5867^2 = 73.73$$ Round UP: $\\mathbf{74}$ bags. With the table's 2.5758 or 2.58 the answer is still 74."},
  {"q": "A survey planner has worked out the sample size for a target margin of error E. The manager now wants the margin of error cut in half, with the same σ and confidence level. About how does the required sample size change?", "options": ["About 4 times as large", "About 2 times as large", "About half as large", "About 1.41 times as large"], "answer": 0, "explain": "E sits squared in the denominator of $n = (z\\sigma/E)^2$. Halving E doubles $z\\sigma/E$, and squaring doubles it again: $2^2 = 4$. **Half the arm costs four times the sample.** For example, the download study: E = 3 MB gives 61.47, and E = 1.5 MB gives $4 \\times 61.47 = 245.86$, so 246."},
  {"q": "True or false: a sample-size calculation that gives 88.51 should be reported as 88, because 88.51 is closer to 88 than to 89.", "type": "tf", "answer": false, "explain": "**A sample size always rounds UP.** 88 orders would give an arm a little longer than the target, so 89 is the smallest sample that meets it."}
]
```

## Remember

- **$n = \left[z_{\alpha/2}\cdot\sigma/E\right]^2$, with σ from an earlier study and z for the level.**
- z, not t: before sampling there is no s and no df. The notes call it a compromise.
- **Always round n UP.** 15.36 becomes 16.
- Check by putting n back in: the arm must come out at or under the target.
- Half the arm costs four times the sample.
