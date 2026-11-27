---
title: "z or t? Read the question for σ or s"
minutes: 12
---
<!-- facts: none; the toner, strut, sprinkler and iPhone examples are practice problems 3, 4a, 6 and 1 with the key's numbers; every other number is new and checked by script -->
Every interval question hides one choice before line 1. The arm needs a width, and the question decides whose width you use.

## The arm needs a width, and the question says whose

Start from the arm. The pink line is the truth, $\mu$, the mean of the whole population. A blue dot is your one sample mean, $\bar{X}$ (say "X-bar").

The green arrow is the width of the pile. The orange arm is the margin of error, E. **The arm is a number from a table times the green arrow.** That number is the purple critical value.

Sometimes the question gives the **population standard deviation σ**, the true spread of the population. Then the green arrow, $\sigma/\sqrt{n}$, is known, and the purple number is z.

Sometimes it gives only the **sample standard deviation s**, the spread of your own data. Then the green arrow, $s/\sqrt{n}$, is a guess, and the arm must be longer: t, from row $n - 1$.

**σ given: use z. Only s from the sample: use t with df = n − 1.** Just like a recipe that says "bake 30 minutes" against one that says "until golden": a known time needs no margin, a guess needs you to watch longer.

## Three questions, three lines of the sheet

A third road: the question is about a share. That is Quiz 9's interval for p, always z.

```diagram
{"type": "tree", "title": "Pick the line of the sheet before line 1", "nodes": [{"id": "q", "label": "What is the interval about?"}, {"id": "p", "label": "A share p", "sub": "z, √(p̂q̂/n)", "parent": "q"}, {"id": "m", "label": "A mean μ", "parent": "q"}, {"id": "zs", "label": "σ is given", "sub": "z, σ/√n", "parent": "m"}, {"id": "ts", "label": "only s is given", "sub": "t, s/√n, df = n − 1", "parent": "m"}], "hi": ["ts"], "caption": "Most Quiz 10 questions end at the highlighted box."}
```

| The question gives | Line of the sheet | Critical value from |
|---|---|---|
| a mean, and σ for the population | $E = z_{\alpha/2}\cdot\sigma/\sqrt{n}$ | the bottom row, `inf` |
| a mean, and s from the sample | $E = t_{\alpha/2}\cdot s/\sqrt{n}$ | row df = n − 1, column α |
| a count or a share | $E = z_{\alpha/2}\sqrt{\hat{p}\hat{q}/n}$ | the bottom row, `inf` |

## The words that mean σ, and the words that mean s

Questions rarely print the symbol. They signal it with words.

**σ arrives from outside your sample.** Look for "the population standard deviation is believed to be", "is known to be", "from long experience", "a previous study found". For example, "the population standard deviation of the struts is believed to be 223 kN" gives σ.

**s arrives with your sample's mean.** Look for "a sample of 75 produced a mean of … and a standard deviation of …". For example, "the mean is 0.12 with a standard deviation of 0.045" gives s: both come from the same measurements.

A list of raw data gives s too; you compute it in [the next lesson](#/math3042-q10/ci-from-raw-data).

:::warn A big n does not turn s into σ
With n = 75 the t value is close to z, but it is still t. Use z only when the question hands you the population's σ.
:::

## The condition line: is the pile a bell?

Both mean lines share one condition. The pile of $\bar{X}$ values must be a bell, or the table's number is wrong.

**Write "X is normal" or "n ≥ 30", whichever the question supports.** The formula sheet prints $n > 30$; the notes and the lab write $n \ge 30$. n = 30 or more is enough.

- Large sample: write "n = 75 ≥ 30".
- Small sample, normal population: write "X is normal (given)", or "(QQ plot)" when a plot shows it.

**If n is under 30 and nothing says the population is normal, the method is not justified.** Say so in line 1 and stop. For example, 12 delivery times with no plot and no statement: no interval.

### A QQ plot is the evidence for "X is normal"

Watch the points land along the straight line. That is what "normal (QQ plot)" means in line 1. The long version is [the QQ plot lesson](#/math3042-q9/qq-plot).

```widget
qq-build-play
{"shape": "normal", "n": 12, "title": "Twelve values from a bell fall close to a straight line"}
```

## Toner cartridges: s from the sample, so t

A sample of 75 toner cartridges produced a mean of 19300 copies and a standard deviation of 2900 copies. Find a 95% interval for the mean. This is practice problem 3.

- $n = 75$, the cartridges tested.
- $\bar{X} = 19300$ copies, the sample mean.
- $s = 2900$ copies, the spread of these 75: a sample standard deviation, so t.

**Line 1:** n = 75 ≥ 30. **Line 2:** $1 - \alpha = 0.95$, so α = 0.05.

**Line 3.** df = 75 − 1 = 74 is not a printed row, so use the closest one, 70: df = 74 (70), column 0.05 → **1.9944**.

**Line 4.** Label the guessed width first.

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{2900}_{\text{sample sd}}}{\underbrace{8.6603}_{\sqrt{75}}} = 334.86$$

$$E = \underbrace{1.9944}_{\text{row 70, column 0.05}} \times \underbrace{334.86}_{\text{guessed width}} = \mathbf{667.9}$$

**Line 5.**

$$\underbrace{19300}_{\bar{X}} - \underbrace{667.9}_{E} = \mathbf{18632} \qquad \underbrace{19300}_{\bar{X}} + \underbrace{667.9}_{E} = \mathbf{19968}$$

**Line 6.** We are 95% confident that the mean number of copies produced by a toner cartridge is between 18632 and 19968.

The key prints 1.9925, R's exact value for df = 74, and gets E = 667.2 and (18633, 19967). Row 80, 1.9901, gives (18634, 19966). **All three are full marks:** only the table reading differs.

## Struts with a known σ: z

100 struts are measured; the average breaking force is 2000 kN. *The population standard deviation of the struts is believed to be 223 kN.* Find a 95% interval. This is practice problem 4a.

- $n = 100$, the struts measured.
- $\bar{X} = 2000$ kN, the sample mean.
- $\sigma = 223$ kN, "the population standard deviation": known, so z.

Watch line 3: the width is known, so the purple number comes from the bottom row.

```widget
ci-mean-play
{"n": 100, "xbar": 2000, "sigma": 223, "level": 0.95, "unit": "kN", "what": "breaking force of a strut", "title": "σ is known, so the arm uses z = 1.96"}
```

**Line 1:** n = 100 ≥ 30. **Line 2:** $1 - \alpha = 0.95$. **Line 3:** $z_{0.025} = 1.96$.

**Line 4.**

$$\dfrac{\sigma}{\sqrt{n}} = \dfrac{\underbrace{223}_{\sigma}}{\underbrace{10}_{\sqrt{100}}} = 22.3$$

$$E = \underbrace{1.96}_{z_{0.025}} \times \underbrace{22.3}_{\text{true width}} = \mathbf{43.7}$$

**Line 5.**

$$\underbrace{2000}_{\bar{X}} - \underbrace{43.7}_{E} = \mathbf{1956.3} \qquad \underbrace{2000}_{\bar{X}} + \underbrace{43.7}_{E} = \mathbf{2043.7}$$

**Line 6.** We are 95% confident that the mean breaking force is between 1956.3 kN and 2043.7 kN.

## Sprinkler flow: a small normal sample at 99%

Water flow is measured at 18 locations: mean 0.12 m³/s, standard deviation 0.045 m³/s, *assuming that the measurements indicated a normally distributed population*. Find a 99% interval. This is practice problem 6.

- $n = 18$, the locations.
- $\bar{X} = 0.12$ m³/s, the sample mean.
- $s = 0.045$ m³/s, from the same 18 measurements: t.

**Line 1:** n = 18 is under 30, but X is normal (given). **Line 2:** $1 - \alpha = 0.99$, α = 0.01.

**Line 3:** df = 18 − 1 = 17, column 0.01 → **2.8982**.

**Line 4.**

$$\dfrac{s}{\sqrt{n}} = \dfrac{\underbrace{0.045}_{\text{sample sd}}}{\underbrace{4.2426}_{\sqrt{18}}} = 0.010607$$

$$E = \underbrace{2.8982}_{\text{row 17, column 0.01}} \times \underbrace{0.010607}_{\text{guessed width}} = \mathbf{0.0307}$$

**Line 5.**

$$\underbrace{0.12}_{\bar{X}} - \underbrace{0.0307}_{E} = \mathbf{0.0893} \qquad \underbrace{0.12}_{\bar{X}} + \underbrace{0.0307}_{E} = \mathbf{0.1507}$$

The key rounds these to (0.089, 0.151). **Line 6.** We are 99% confident that the mean water flow in the sprinkler system is between 0.089 m³/s and 0.151 m³/s.

## A share is the third road: z with p-hat

A question that counts successes is Quiz 9's interval. 65 of 100 random BCIT students use an iPhone; 90% interval. This is practice problem 1.

- $\hat{p} = 0.65$ and $\hat{q} = 0.35$, the two sample shares.
- Conditions: $n\hat{p} = 65 \ge 5$ and $n\hat{q} = 35 \ge 5$.
- $z_{0.05} = 1.645$, from the bottom row.

$$E = \underbrace{1.645}_{z_{0.05}} \times \underbrace{\sqrt{0.002275}}_{\sqrt{0.65 \times 0.35/100},\ 0.047697} = \mathbf{0.0785}$$

$$\underbrace{0.65}_{\hat{p}} - \underbrace{0.0785}_{E} = \mathbf{0.5715} \qquad \underbrace{0.65}_{\hat{p}} + \underbrace{0.0785}_{E} = \mathbf{0.7285}$$

The long version is [the interval for p](#/math3042-q9/ci-for-p).

## Coffee cups, train trips, laptops, help desk tickets, lunches

:::exam Formula sheet lines for these questions
**On the sheet you are given:**

- $\bar{X} - E < \mu < \bar{X} + E$
- $E = z_{\alpha/2}\cdot\dfrac{\sigma}{\sqrt{n}}$: σ is known, X normal or $n > 30$
- $E = t_{\alpha/2}\cdot\dfrac{s}{\sqrt{n}}$: σ unknown, X normal or $n > 30$, df $= n - 1$
- $\hat{p} - E < p < \hat{p} + E$, $E = z_{\alpha/2}\sqrt{\dfrac{\hat{p}\hat{q}}{n}}$, $n\hat{p} \ge 5$, $n\hat{q} \ge 5$

**Not on the sheet, so know it:**

- σ given means z; s from the sample means t with df = n − 1.
- α = 1 − level; the t table's column is α itself (0.05 for 95%).
- The bottom row is z: 1.6449, 1.9600, 2.5758.
- n under 30 with no sign of a normal population: the method is not justified.
:::

```quiz
[
  {"q": "A coffee shop's machine fills cups; from long experience, the population standard deviation of the fill is 8.4 mL. A sample of 49 cups has a mean fill of 352 mL. Find the upper limit of a 95% confidence interval for the mean fill, in mL. (2 decimals)", "type": "numeric", "answer": 354.35, "tolerance": 0.006, "unit": "mL", "explain": "\"From long experience, the population standard deviation\" gives σ = 8.4 mL, so z. **Line 1:** $n = 49 \\ge 30$. **Line 2:** $1 - \\alpha = 0.95$. **Line 3:** $z_{0.025} = 1.96$. **Line 4:** $$E = \\underbrace{1.96}_{z_{0.025}} \\times \\dfrac{\\underbrace{8.4}_{\\sigma}}{\\underbrace{7}_{\\sqrt{49}}} = 2.352$$ **Line 5:** $$\\bar{X} + E = \\underbrace{352}_{\\bar{X}} + \\underbrace{2.352}_{E} = \\mathbf{354.35}$$ and the lower limit is 349.65. **Line 6:** We are 95% confident that the mean fill is between 349.65 mL and 354.35 mL."},
  {"q": "A sample of 15 SkyTrain trips from one station to downtown took a mean of 23.4 minutes with a standard deviation of 3.1 minutes. Trip times are known to be normally distributed. Find the lower limit of a 95% confidence interval for the mean trip time, in minutes. (2 decimals)", "type": "numeric", "answer": 21.68, "tolerance": 0.006, "unit": "min", "explain": "The 3.1 comes from the same 15 trips, so it is s: t. **Line 1:** n = 15 is under 30, but X is normal (given). **Line 2:** $1 - \\alpha = 0.95$, α = 0.05. **Line 3:** df = 15 − 1 = 14, column 0.05 → 2.1448. **Line 4:** $$\\dfrac{s}{\\sqrt{n}} = \\dfrac{\\underbrace{3.1}_{\\text{sample sd}}}{\\underbrace{3.8730}_{\\sqrt{15}}} = 0.80042 \\qquad E = \\underbrace{2.1448}_{\\text{row 14}} \\times \\underbrace{0.80042}_{\\text{guessed width}} = 1.7167$$ **Line 5:** $$\\bar{X} - E = \\underbrace{23.4}_{\\bar{X}} - \\underbrace{1.7167}_{E} = \\mathbf{21.68}$$ and the upper limit is 25.12. **Line 6:** We are 95% confident that the mean trip time is between 21.68 and 25.12 minutes."},
  {"q": "A sample of 40 laptops from a BCIT lab gave a mean battery life of 7.9 hours and a standard deviation of 1.2 hours. Which margin of error belongs in line 4 of a 95% interval?", "options": ["$E = t_{0.025}\\cdot 1.2/\\sqrt{40}$ with df = 39", "$E = z_{0.025}\\cdot 1.2/\\sqrt{40}$, because n is at least 30", "$E = t_{0.025}\\cdot 1.2/\\sqrt{40}$ with df = 40", "$E = z_{0.025}\\sqrt{0.79 \\times 0.21/40}$"], "answer": 0, "explain": "The 1.2 hours is the spread of these 40 laptops: a sample standard deviation s. **Only s from the sample: use t with df = n − 1 = 39.** A large n settles the condition line (40 ≥ 30); it does not turn s into σ. The p-hat line is for a share, and 7.9 hours is a mean."},
  {"q": "A help desk records the resolution times of 12 tickets: mean 41 minutes, standard deviation 18 minutes. Nothing is said about the shape of the population, and no plot is given. What goes in line 1?", "options": ["The method is not justified: n = 12 is under 30 and nothing shows X is normal.", "n = 12 ≥ 5, so the condition passes.", "The condition passes because s is given.", "Use z instead of t, because the population shape is unknown."], "answer": 0, "explain": "**Both mean lines need X normal or n ≥ 30.** Here n = 12 and there is no statement or QQ plot showing a normal population, so the pile of X-bar values may not be a bell and the table's number would be wrong. The 5 belongs to the proportion conditions. Switching to z does not repair the shape."},
  {"q": "A sample of 30 phone batteries is tested; the sample standard deviation of their life is used to build a 99% confidence interval for the mean life. Read the critical value from the t table. (4 decimals)", "type": "numeric", "answer": 2.7564, "tolerance": 0.0006, "explain": "s from the sample, so t. $1 - \\alpha = 0.99$, α = 0.01. df = 30 − 1 = 29, column 0.01 → $\\mathbf{2.7564}$. R's `qt(0.995, 29)` gives 2.756386, the same to 4 decimals. The bottom row would give 2.5758, the z value, which is too short an arm for a guessed width."},
  {"q": "A campus survey finds that 132 of 220 randomly chosen students bring lunch from home. Which margin of error belongs in a 95% confidence interval for the share of all students who bring lunch?", "options": ["$E = 1.96\\sqrt{0.6 \\times 0.4/220}$", "$E = t_{0.025}\\cdot s/\\sqrt{220}$ with df = 219", "$E = 1.96 \\times 132/\\sqrt{220}$", "$E = t_{0.025}\\sqrt{0.6 \\times 0.4/220}$"], "answer": 0, "explain": "The question counts successes, so it is a share: $\\hat{p} = 132/220 = 0.6$, $\\hat{q} = 0.4$. **A share always uses z with $\\sqrt{\\hat{p}\\hat{q}/n}$.** The conditions pass: $n\\hat{p} = 132 \\ge 5$ and $n\\hat{q} = 88 \\ge 5$. The t table belongs only to a mean with s."},
  {"q": "True or false: \"The standard deviation of the 25 parts measured was 0.8 mm\" gives you σ, so the interval uses z.", "type": "tf", "answer": false, "explain": "The 0.8 mm is the spread of the 25 parts in your own sample: s, not σ. **Only s from the sample: use t with df = n − 1**, here df = 24. σ arrives from outside the sample, with words such as \"the population standard deviation is known to be\"."}
]
```

## Remember

- **σ given: z from the bottom row. Only s from the sample: t from row n − 1.**
- σ arrives from outside the sample ("believed to be", "known to be", "a previous study"); s arrives with the sample's mean.
- **Line 1 for a mean: "n ≥ 30" or "X is normal". Neither: the method is not justified.**
- A large n does not turn s into σ.
- A count or a share is the p-hat line, always z.
