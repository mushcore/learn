# math3042-q10 — sources

Scoped and built 2026-11-26 for Quiz 10 (the lab session of 2026-11-27). The design is `spec/math3042/q10/OUTLINE.md`; the writer brief is `spec/math3042/q10/WRITER-BRIEF.md`; the animation brief is `spec/math3042/q10/WIDGET-BRIEF.md`; every number is recomputed by `spec/math3042/q10/verify.py` using `tq.py` (a t distribution and the printed t table in plain Python; all gitignored).

## Scope

No announcement for this quiz was on file when the module was built. The scope is an inference, and the lessons say "expected":

- The topic was reported as confidence intervals for μ with the t table.
- Unit 7 (hypothesis testing) had only just started, so it is left out.
- Every quiz so far has been Part 1 on paper on the previous unit's material and Part 2 in RStudio on the previous lab. The lab on confidence intervals for a mean is Lab 10.
- Quiz 9 (module `math3042-q9`) already covered sampling distributions, the interval for a proportion and QQ plots.

So the module teaches lecture notes section 6.4 (printed pages 96 to 103), practice problems 3 to 7 of the confidence-interval practice sheet, Lab 10, and the two lines for a mean on formula sheet page 4. The proportion interval appears only as a recap in lesson 05.

## Format

Part 1 on paper with a calculator, 10 marks; Part 2 in RStudio, 10 marks; the formula sheet and the Students' t-table are expected as handouts. No Part 2 template was posted for this quiz. Lesson 14 teaches the Lab 10 moves as a template with blanks and practises them on three made-up files; none of their answers are the quiz's answers.

## Sources (raw material in `D:\BCIT\MATH3042`)

- `MATH_3042_Lecture_Unit_06 (filled).pdf`, printed pages 96 to 103 (`pages/u6-filled-11.png` to `-18.png`, the instructor's handwritten fill-ins).
- `Lab_10_Notebook_Solutions.pdf` and `Lab_Assignment_10/Lab 10/Lab_10_Notebook.Rmd`.
- `Unit_07_Practice_Problems.pdf` (titled "Unit 7 – Confidence Intervals"; re-posted on 2026-11-26 as `Unit_06_More_Practice_Problems.pdf`, an identical file), problems 3 to 7 with their answers.
- The formula sheet page 4 and `t-table.pdf` ("Students' t-table, Area (α) in two tails").
- For the layout of a real quiz: Quiz 8 Part 1 and Part 2 solutions (added 2026-11-26) and the Quiz 9 Part 2 template.

## Decisions

- **The opening example's mean.** Page 96 prints the data 21, 20, 20, 18, 25, 24, 19, 22 and the statistics x̄ = 21.25, s = 2.416. The eight values sum to 169, so their mean is 21.125 (s = 2.4165 does match). The lessons work the example from the printed statistics, as the notes do (E = 2.02, 19.23 to 23.27), and never ask the reader to compute x̄ from that list. The raw-data lesson uses practice problem 7 instead.
- **Practice problem 5.** The sheet formula gives (1.96 × 23000 / 5000)² = 81.29, so n = 82. The printed key says 83. Lesson 08 works it to 82 and states the key's 83 once; a numeric item accepts both.
- **A df that is not printed.** The notes' own example (page 100) needs df = 49, writes "df = 49 (50)" and reads the df = 50 row. The lessons teach "use the closest printed row", and accept the next row down and R's exact value. The practice key for problem 3 uses R's 1.9925 for df = 74; row 70 gives 1.9944; both are shown.
- **The shape rule** is taught as "n is 30 or more", as the notes and Lab 10 write it; the formula sheet prints `n > 30`, which lesson 05 states once.
- **The t table's columns** are the area in two tails, so the column is α, not α/2. Every look-up is written "df = n − 1 = …, column α = … → …".
- Page 102 part b (a z value used by mistake) is crossed out in the notes ("ignore this") and is not used.
- Lab 10 draws random samples, so its printed intervals are one run's; lessons say so where they quote them. The Lab 10 solutions print the male heart sentence for both Conclusion 2 and Conclusion 3; only Conclusion 1 and the male heart sentence are quoted.
- The module continues Quiz 9's organising picture ("the pile") as "the arm": the interval is an arm from the sample mean, and the t table gives its length when the pile's width has to be guessed from s. Purple is added to the colour code for the critical value.
- R was not run. Values of `qt` and `t.test` limits were computed with `tq.py` (checked against all 468 printed table cells and the notes' two R values; the handwritten 2.26157 on page 99 drops a digit, R prints `qt(0.975, 9)` as 2.262157, which is what the lessons show; 1.676551 on page 100 is right).

## Practice data for Part 2

The three practice files are the ones made for the Quiz 9 module, copied into `practice/`:

- `commute.csv` (1500 rows: `minutes`, `mode`, `campus`), right skewed.
- `battery.csv` (800 rows: `hours`, `os`, `size`), a bell.
- `wait.csv` (2000 rows: `seconds`, `queue`, `tier`).

Their keys in lesson 14 and the mocks were computed in Python from the files.
