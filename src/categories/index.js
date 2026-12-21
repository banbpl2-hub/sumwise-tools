// Category hubs. Tool lists are filled in by the build from each tool's `category` field.
export const categories = [
  {
    slug: 'retirement-calculators',
    navLabel: 'Retirement & FIRE',
    name: 'Retirement and FIRE Calculators',
    title: 'Retirement Calculators: Coast FIRE, Annuities and More',
    description: 'Free retirement calculators for financial independence: Coast FIRE numbers, annuity payouts and safe withdrawal rate math, with formulas shown.',
    intro: 'Plan when you can stop saving, how much income a lump sum can pay and what your retirement target really is. Every tool shows its formula, so you can check the math yourself.',
    content: `
<h2>What retirement planning really comes down to</h2>
<p>Retirement planning sounds complicated, but nearly every question reduces to three numbers: how much you will spend each year, how much you need invested to support that spending, and how fast your money can grow between now and then. The calculators in this section turn those three ideas into concrete figures you can act on. They are built for people in the United States, the United Kingdom, Canada and Australia. The math is the same everywhere, and you can switch currencies where it matters.</p>
<p>We focus on transparency. Each calculator lists its inputs, explains its assumptions and prints the formula it uses. Retirement projections run for decades, so a small change in one assumption, especially the return rate, can move the answer a lot. Seeing the formula helps you understand why.</p>

<h2>The FIRE movement in one paragraph</h2>
<p>FIRE stands for <strong>Financial Independence, Retire Early</strong>. The idea is to save and invest a large share of income until your investments can cover your living costs indefinitely. That target is called your <strong>FIRE number</strong>, and it is usually your annual spending divided by a safe withdrawal rate. At a 4% withdrawal rate, the FIRE number is 25 times annual spending. The 4% figure traces back to financial planner William Bengen’s 1994 research, which tested withdrawals against historical U.S. market returns over 30-year retirements. People planning longer retirements often use 3% to 3.5% to leave a wider safety margin.</p>
<p>FIRE has several variations. <strong>Lean FIRE</strong> targets a frugal budget. <strong>Fat FIRE</strong> targets a generous one. <strong>Barista FIRE</strong> means leaving full-time work while part-time income covers part of your costs. <strong>Coast FIRE</strong> means you have already invested enough that, with no further contributions, growth alone should reach your FIRE number by a traditional retirement age. Coast FIRE is popular because it is reachable much earlier than full FIRE, and it frees you to take a lower-paying or lower-stress job.</p>

<h2>Annuities: turning savings into income</h2>
<p>An annuity is a series of equal payments over time. In everyday retirement language, “buying an annuity” means giving an insurance company a lump sum in exchange for guaranteed income, either for a fixed period or for life. Annuities appeal to retirees who worry about outliving their savings, because they move longevity and market risk to the insurer. The trade-offs are less flexibility, possible surrender charges for early withdrawals, fees, and in many cases no protection against inflation unless you pay for it.</p>
<p>Under every annuity, from a pension to a lottery payout, sits the same time-value-of-money math. If you know the balance, the interest rate and the number of payments, you can work out the payment. Our annuity calculator does exactly that, for immediate and deferred annuities, and also runs it in reverse to show how regular deposits grow. It is a mathematical estimate. A real insurer’s quote also prices in life expectancy, costs and current interest rates. Use the calculator to understand an offer and to compare it with what your savings could pay on their own.</p>

<h2>Key ideas that affect every result</h2>
<h3>Real vs. nominal returns</h3>
<p>A nominal return is what your account statement shows. A real return subtracts inflation. If investments earn 7% while prices rise 3%, your purchasing power grows only about 3.9% a year. Our Coast FIRE calculator works in real terms, so every result is in today’s money and easy to compare with your current budget.</p>
<h3>Withdrawal rate</h3>
<p>The withdrawal rate is the share of your portfolio you take out in the first year of retirement, usually adjusted for inflation afterwards. A lower rate needs a bigger portfolio but is more resilient. Moving from 4% to 3.5% raises the target by about 14%.</p>
<h3>Sequence-of-returns risk</h3>
<p>Two retirees with the same average return can have very different results if one hits a market crash early in retirement. Calculators that assume a constant return, including ours, cannot show this risk directly. Build in a margin of safety, and consider flexible spending rules.</p>
<h3>Government pensions</h3>
<p>Social Security in the U.S., the State Pension in the UK, CPP and OAS in Canada and the Age Pension in Australia can cover a meaningful share of retirement spending. Subtract your expected benefit from your spending before you calculate your FIRE number. Your portfolio then only has to fund the gap.</p>
<h3>Taxes and account types</h3>
<p>Money in tax-deferred accounts, such as a traditional 401(k), IRA, RRSP or UK pension, is usually taxed when withdrawn, while Roth, ISA and TFSA withdrawals generally are not. Access ages also differ by account and country. Your spending input should be the amount you need <em>before</em> tax if most of your savings sit in tax-deferred accounts.</p>

<h2>Which calculator should you use?</h2>
<div class="table-scroll"><table><thead><tr><th>Your question</th><th>Best tool</th><th>What you get</th></tr></thead><tbody>
<tr><td>Have I saved enough to stop contributing?</td><td><a href="/coast-fire-calculator">Coast FIRE calculator</a></td><td>Coast FIRE number, the age you could stop saving, a projection chart</td></tr>
<tr><td>What will my full retirement target be?</td><td><a href="/coast-fire-calculator">Coast FIRE calculator</a> (FIRE number line)</td><td>Spending ÷ withdrawal rate, in today’s money</td></tr>
<tr><td>How much monthly income can a lump sum pay?</td><td><a href="/annuity-calculator">Annuity calculator</a>, income mode</td><td>Level payment, total paid, interest earned</td></tr>
<tr><td>What if payouts start in 10 years?</td><td><a href="/annuity-calculator">Annuity calculator</a>, deferral setting</td><td>Balance at payout start and the higher payment</td></tr>
<tr><td>What will regular deposits grow to?</td><td><a href="/annuity-calculator">Annuity calculator</a>, growth mode</td><td>Future value and present value of the deposits</td></tr>
</tbody></table></div>

<h2>A simple retirement planning routine</h2>
<ol>
<li><strong>Estimate spending.</strong> Start from your current budget, remove costs that will end (commuting, mortgage, saving for retirement itself) and add costs that may grow (travel, healthcare).</li>
<li><strong>Subtract guaranteed income.</strong> Take off any pension or government benefit you expect.</li>
<li><strong>Set your target.</strong> Divide the remaining spending by a withdrawal rate you are comfortable with.</li>
<li><strong>Check your trajectory.</strong> Use the Coast FIRE calculator to see whether today’s portfolio can reach the target on its own, and when.</li>
<li><strong>Decide on income products.</strong> If guaranteed income matters to you, compare annuity quotes with what the annuity calculator says your savings could pay at a given rate.</li>
<li><strong>Revisit once a year.</strong> Update balances and assumptions. Small course corrections early are far cheaper than big ones late.</li>
</ol>

<h2>How we keep these calculators accurate</h2>
<p>Retirement math uses standard, well-documented formulas such as compound growth, present value and annuity payments. We test each calculator against textbook examples before publishing, and we show the formulas on every page. Where a figure depends on research or regulation, we link to the original source. Read our <a href="/editorial-policy">editorial policy</a> to see how pages are reviewed and updated.</p>
<p class="small muted">These tools are educational and do not provide personalised financial advice. For decisions about your retirement, consider a qualified, fee-only financial planner.</p>`,
    faqs: [
      { q: 'What is a good retirement calculator to start with?', a: 'Start with the Coast FIRE calculator. It shows your full retirement target (FIRE number), what you need invested today to coast to it, and the age at which you could stop saving.' },
      { q: 'How much do I need to retire?', a: 'A common rule of thumb is 25 times your annual spending after subtracting pensions and government benefits, which matches a 4% withdrawal rate. A longer retirement or a lower risk tolerance points to 28–33 times.' },
      { q: 'Are annuities a good idea?', a: 'They can be for people who value guaranteed lifetime income, but they reduce flexibility and can carry fees and surrender charges. Compare quotes and read the contract. Our calculator helps you understand the math, not choose a product.' },
      { q: 'Do these calculators work outside the US?', a: 'Yes. The formulas are universal, and the Coast FIRE calculator supports USD, GBP, CAD, AUD and EUR. Adjust for your country’s pension ages and tax rules.' },
    ],
  },
  {
    slug: 'payroll-calculators',
    navLabel: 'Payroll & Time',
    name: 'Payroll and Time Card Calculators',
    title: 'Payroll Calculators: Paychecks, Hours and Overtime',
    description: 'Free payroll calculators for US employers and workers: weekly time cards, overtime under the FLSA, decimal hours and gross pay. Print or export, with no sign-up.',
    intro: 'Accurate hours are the foundation of accurate pay. These tools help small businesses and hourly workers total time cards, apply overtime rules and estimate gross pay, without spreadsheets or sign-ups.',
    content: `
<h2>Why time tracking matters</h2>
<p>For hourly employees, every paycheck starts with a count of hours worked. Mistakes are common. People forget to subtract an unpaid lunch, mishandle a shift that crosses midnight or convert minutes to decimals incorrectly. Each error can mean underpaying a worker, which carries legal risk, or overpaying, which hurts a small business’s margins. Clear, consistent time records also protect both sides if a pay dispute ever arises.</p>
<p>The calculators in this section are designed for <strong>United States</strong> rules, starting with the federal Fair Labor Standards Act (FLSA). They run entirely in your browser. Nothing you type is uploaded, and you can print or export the results for your records or your payroll provider.</p>

<h2>The federal rules in plain English</h2>
<h3>Who is covered</h3>
<p>The FLSA sets the federal minimum wage, overtime pay, record-keeping and youth employment standards for most private and public employers. Employees are either <strong>non-exempt</strong>, meaning entitled to overtime, or <strong>exempt</strong>, typically salaried executive, administrative and professional staff who meet specific salary and duties tests. Most hourly workers are non-exempt.</p>
<h3>Overtime</h3>
<p>Covered non-exempt employees must receive at least one and one-half times their regular rate of pay for hours worked over 40 in a workweek. The workweek is any fixed, regularly recurring period of 168 hours (seven consecutive 24-hour periods). It does not have to match the calendar week, but it cannot be changed to avoid overtime. Federal law does not require premium pay for weekends, holidays or nights, unless those hours take the week past 40. Each workweek stands alone, so hours cannot be averaged across two weeks.</p>
<h3>The federal overtime deduction</h3>
<p>For tax years 2025 through 2028, employees can deduct the FLSA-required overtime premium, the extra half of time-and-a-half, on their federal income tax return, up to $12,500 ($25,000 for joint filers). It does not change Social Security or Medicare, and withholding continues unless the employee updates Form W-4. Our <a href="/no-tax-on-overtime-calculator">no tax on overtime calculator</a> estimates the deduction and the tax it saves.</p>
<h3>State rules can be stricter</h3>
<p>Many states set a higher minimum wage, and some require <strong>daily overtime</strong>. California, for example, generally requires overtime after 8 hours in a day and double time after 12. When federal and state law differ, employers must follow whichever is more generous to the employee. Our time card calculator lets you add daily overtime and double-time thresholds for exactly this reason.</p>
<h3>What counts as hours worked</h3>
<p>Short rest breaks, generally 5 to 20 minutes, are normally counted as working time under federal rules. Bona fide meal periods, typically 30 minutes or more when the employee is completely relieved from duty, usually do not need to be paid. Time spent on duty, on the premises or at a prescribed workplace generally counts. When you enter breaks in a time card calculator, include only the unpaid meal time.</p>

<h2>Turning hours into pay</h2>
<p>Payroll systems need hours in <strong>decimal</strong> form. Divide the minutes by 60: 7 hours 45 minutes is 7.75 hours, not 7.45. Gross pay for an hourly worker is then regular hours × rate, plus overtime hours × rate × 1.5, plus any double time at 2×. Gross pay is before deductions. Net pay is what remains after federal and state income tax withholding, Social Security and Medicare (FICA), and benefits such as health insurance or 401(k) contributions. Our <a href="/paycheck-calculator">paycheck calculator</a> works out net pay for 2027. To see how much the same salary nets in different states, read our <a href="/take-home-pay-by-state-2027">2027 take-home pay by state</a> comparison.</p>
<div class="table-scroll"><table><thead><tr><th>Minutes</th><th class="num">Decimal hours</th><th>Minutes</th><th class="num">Decimal hours</th></tr></thead><tbody>
<tr><td>5</td><td class="num">0.08</td><td>35</td><td class="num">0.58</td></tr>
<tr><td>10</td><td class="num">0.17</td><td>40</td><td class="num">0.67</td></tr>
<tr><td>15</td><td class="num">0.25</td><td>45</td><td class="num">0.75</td></tr>
<tr><td>20</td><td class="num">0.33</td><td>50</td><td class="num">0.83</td></tr>
<tr><td>25</td><td class="num">0.42</td><td>55</td><td class="num">0.92</td></tr>
<tr><td>30</td><td class="num">0.50</td><td>60</td><td class="num">1.00</td></tr></tbody></table></div>

<h2>Pay frequencies at a glance</h2>
<p>How often you run payroll changes how hours and overtime appear on each paycheck, but not the weekly overtime test itself:</p>
<ul>
<li><strong>Weekly:</strong> 52 paychecks a year. Overtime lines up neatly with each check.</li>
<li><strong>Biweekly:</strong> 26 paychecks a year. Each check covers two separate workweeks, and overtime must be calculated for each week on its own.</li>
<li><strong>Semi-monthly:</strong> 24 paychecks a year, often on the 15th and the last day of the month. Workweeks split across pay periods, so careful tracking is essential.</li>
<li><strong>Monthly:</strong> 12 paychecks a year. Less common for hourly staff, and some states restrict it.</li>
</ul>

<h2>Our payroll tools</h2>
<p>The <a href="/time-card-calculator">time card calculator</a> totals a full week of shifts, including split shifts, unpaid breaks and overnight work. It applies weekly and, optionally, daily overtime, and shows hours in both h:mm and decimal formats with an estimated gross pay. It is built for owners of small businesses such as restaurants, retail shops, salons, cleaning companies and trades, and for employees who want to check their own paychecks.</p>
<div class="table-scroll"><table><thead><tr><th>Task</th><th>Tool</th><th>Output</th></tr></thead><tbody>
<tr><td>Add up a week of clock-in and clock-out times</td><td><a href="/time-card-calculator">Time card calculator</a></td><td>Total hours, h:mm and decimal</td></tr>
<tr><td>Check overtime for a 40+ hour week</td><td><a href="/time-card-calculator">Time card calculator</a></td><td>Regular, overtime and double-time split</td></tr>
<tr><td>Estimate gross pay before deductions</td><td><a href="/time-card-calculator">Time card calculator</a> with hourly wage</td><td>Regular pay, overtime pay, total</td></tr>
<tr><td>Work out PTO per paycheck and what unused hours are worth</td><td><a href="/pto-calculator">PTO calculator</a></td><td>Accrual per pay period and per hour, balance with a cap, payout value</td></tr>
<tr><td>Keep a record for payroll</td><td>Print or CSV export</td><td>Printable time card, spreadsheet file</td></tr>
<tr><td>See take-home pay after taxes</td><td><a href="/paycheck-calculator">Paycheck calculator</a></td><td>Net pay after federal, FICA and state tax</td></tr>
<tr><td>Take-home pay in a specific state</td><td>State paycheck calculators: <a href="/paycheck-calculator/alabama">Alabama</a>, <a href="/paycheck-calculator/florida">Florida</a>, <a href="/paycheck-calculator/georgia">Georgia</a>, <a href="/paycheck-calculator/illinois">Illinois</a>, <a href="/paycheck-calculator/massachusetts">Massachusetts</a>, <a href="/paycheck-calculator/michigan">Michigan</a>, <a href="/paycheck-calculator/new-jersey">New Jersey</a>, <a href="/paycheck-calculator/ohio">Ohio</a>, <a href="/paycheck-calculator/pennsylvania">Pennsylvania</a>, <a href="/paycheck-calculator/texas">Texas</a>, <a href="/paycheck-calculator/utah">Utah</a>, <a href="/paycheck-calculator/virginia">Virginia</a>, <a href="/paycheck-calculator/washington">Washington</a></td><td>State withholding with official formulas</td></tr>
</tbody></table></div>

<h2>Record-keeping best practices for small employers</h2>
<ol>
<li><strong>Record actual times.</strong> Note the real clock-in and clock-out times each day, not just the planned schedule.</li>
<li><strong>Define your workweek in writing</strong> and keep it the same.</li>
<li><strong>Get sign-off.</strong> Have employees review and confirm their weekly hours. A printed time card works well for this.</li>
<li><strong>Keep records</strong> for at least as long as federal and state law require. Exported CSV files make storage easy.</li>
<li><strong>Review edge cases</strong> such as overnight shifts, split shifts, travel time and on-call time against Department of Labor guidance.</li>
</ol>
<p class="small muted">Our payroll tools estimate hours and gross pay. They are not legal advice and do not calculate tax withholding. For complex situations, check with the U.S. Department of Labor, your state labor agency or a payroll professional.</p>`,
    faqs: [
      { q: 'Is overtime calculated daily or weekly?', a: 'Under federal law it is weekly: hours over 40 in a workweek. Some states, such as California, also require daily overtime, which our time card calculator can apply.' },
      { q: 'Do salaried employees get overtime?', a: 'Salaried employees who meet the FLSA exemption tests for salary level and duties are exempt. Salaried employees who do not meet those tests are non-exempt and must receive overtime.' },
      { q: 'How do I convert hours and minutes to decimal?', a: 'Divide the minutes by 60 and add the result to the hours. 8 hours 20 minutes is 8 + 20/60 = 8.33 hours.' },
      { q: 'Are lunch breaks paid?', a: 'Under federal rules, bona fide meal periods, usually 30 minutes or more with the employee completely relieved of duty, are generally unpaid. Short rest breaks are usually paid. State law may add requirements.' },
    ],
  },
  {
    slug: 'education-calculators',
    navLabel: 'Education',
    name: 'Education and Test Score Calculators',
    title: 'Education and Test Score Calculators: SAT Scores and More',
    description: 'Free education calculators: total and understand SAT section scores, check College Board benchmarks and estimate practice-test results honestly.',
    intro: 'Make sense of standardized test scores and plan your next step. These calculators explain exactly what is official and what is an estimate, because test scoring is often misunderstood.',
    content: `
<h2>Understanding test scores before you rely on them</h2>
<p>Standardized tests such as the SAT play a role in college admissions, scholarships and course placement in the United States. Students and parents often want to know where a practice score is heading, what a score means, or how two section scores combine. The calculators in this section answer those questions and say clearly which parts are exact and which are estimates.</p>
<p>That distinction matters more than ever. Since the SAT went digital, the old method of converting a raw score to a scaled score with a printed table no longer applies. Many websites still offer a “conversion chart” for the digital SAT, but College Board has not published one, because the test is adaptive and scored with Item Response Theory. We would rather tell you that plainly than give you a falsely precise number.</p>

<h2>How the digital SAT is built</h2>
<p>The SAT has two sections, <strong>Reading and Writing</strong> and <strong>Math</strong>, each scored from 200 to 800. The total score runs from 400 to 1600. The test takes about 2 hours and 14 minutes and is taken in College Board’s Bluebook app. Each section has two modules, and each module contains scored questions plus two unscored pretest questions. Reading and Writing has 54 questions in all and Math has 44.</p>
<p>The test is <strong>multistage adaptive</strong>. Your performance in the first module of a section decides whether the second module is easier or harder. A range of scores is possible on either path. Your final section score is calculated with Item Response Theory, which considers the difficulty of each question you answered correctly or incorrectly. Two students with the same number of correct answers can therefore receive different scores.</p>

<h2>Exact results vs. estimates</h2>
<div class="table-scroll"><table><thead><tr><th>What you know</th><th>What our calculator gives</th><th>How reliable</th></tr></thead><tbody>
<tr><td>Both section scores (from a score report or Bluebook practice test)</td><td>Total score and benchmark check</td><td>Exact</td></tr>
<tr><td>Number of correct answers per section</td><td>Rough score range for each section and the total</td><td>Unofficial estimate, ±50 per section</td></tr>
</tbody></table></div>
<p>For the most reliable practice scores, take College Board’s full-length practice tests in Bluebook. They are adaptive like the real exam and produce a scaled score. Use our estimate mode for quick checks, such as a partial practice set or a printed question bank, where no scaled score is available.</p>

<h2>Benchmarks, percentiles and what counts as a good score</h2>
<p>College Board publishes <strong>college and career readiness benchmarks</strong> of 480 for Reading and Writing and 530 for Math. Meeting a benchmark suggests a student has a good chance of succeeding in related first-year college courses. Benchmarks are not admission cut-offs. A “good” score depends on the colleges you are considering. Most colleges publish the middle 50% SAT range of their admitted students: a score in or above that range makes your application competitive on testing.</p>
<p>Score reports also include <strong>percentiles</strong>, which show the share of test takers who scored at or below your score. Percentiles change over time and depend on the comparison group, so use the figures on your official score report instead of numbers from older tables.</p>

<h2>Superscoring and test-optional policies</h2>
<p>Many colleges <strong>superscore</strong> the SAT. They take your highest Reading and Writing score and your highest Math score from different test dates and add them together. If your schools superscore, our calculator can give you that combined total: just enter your best section from each sitting. Policies vary, so check each college’s admissions page. Testing requirements also vary widely. Some colleges require scores, some are test-optional and some do not consider scores at all, and several have changed their policies in recent years.</p>

<h2>SAT or ACT?</h2>
<p>Nearly all U.S. colleges that consider test scores accept either the SAT or the ACT and do not prefer one over the other. The tests differ in format and pacing. The digital SAT is shorter and adaptive, and the ACT has its own section structure and timing. Many students take an official practice test of each and focus on the one where they score relatively higher. College Board and ACT have published concordance tables that relate scores on the two tests. Use those official tables, not unofficial converters, if you need to compare results.</p>

<h2>Our education tools</h2>
<ul>
<li><a href="/sat-score-calculator">SAT score calculator</a>: adds section scores, checks College Board benchmarks and gives a clearly labelled estimate from correct answers.</li>
<li><a href="/act-score-calculator">ACT score calculator</a>: works out the ACT Composite and STEM score from section scores.</li>
<li><a href="/gpa-calculator-high-school">High school GPA calculator</a>: weighted and unweighted GPA, with honors and AP/IB bonuses.</li>
<li><a href="/uf-gpa-calculator">UF GPA calculator</a>: estimates the core, weighted GPA the University of Florida recalculates for applicants, and works out a UF college GPA on its plus/minus scale.</li>
<li><a href="/parallel-resistor-calculator">Parallel resistor calculator</a>: equivalent resistance, branch currents and power for physics and electronics homework, checked against an OpenStax textbook example.</li>
</ul>

<h2>Math and statistics homework</h2>
<p>Two calculators help with the algebra and statistics that come up in high school and college courses. Both show their working, so they are useful for checking an answer, not only for getting one.</p>
<ul>
<li><a href="/radical-calculator">Radical calculator</a>: simplifies square roots, cube roots and higher roots to simplest radical form by prime factorisation, with each step and the decimal value.</li>
<li><a href="/standard-error-calculator">Standard error calculator</a>: the standard error of a mean from raw data or from a standard deviation and sample size, or of a proportion, with the formula and a confidence interval.</li>
</ul>

<h2>A smarter SAT prep routine</h2>
<ol>
<li><strong>Take a baseline test</strong> in Bluebook under timed conditions.</li>
<li><strong>Record section scores</strong>, not just raw counts, and use the calculator to track your total.</li>
<li><strong>Find your target</strong> from the middle 50% ranges of the colleges on your list.</li>
<li><strong>Work on the weaker section first.</strong> Gains are usually quicker where you have more room to improve.</li>
<li><strong>Retest every few weeks</strong> with a full adaptive practice test to measure real progress.</li>
<li><strong>Plan test dates</strong> so you have time for a retake before application deadlines.</li>
</ol>

<h2>AP exam score estimates</h2>
<p>Our <a href="/ap-score-calculator">AP score calculator</a> estimates a 1–5 score from practice-test results. College Board combines weighted multiple-choice and free-response scores into a composite and converts it with cut points it sets for each exam, but it does not publish current conversion tables. The calculator therefore lets you set the section weight from your course’s exam description and adjust the cut points, and labels every result as an estimate.</p>

<h2>Our approach to accuracy</h2>
<p>For every education tool we separate official rules from our own estimates. We link to College Board’s published explanations and label any approximation on the page itself. When testing organizations change their formats or scoring, we review and update the affected calculators. You can see each page’s last-updated date under its title, and our <a href="/editorial-policy">editorial policy</a> explains the review process.</p>
<p class="small muted">We are independent and not affiliated with or endorsed by College Board. SAT and Bluebook are trademarks of College Board.</p>`,
    faqs: [
      { q: 'Is there an official SAT raw score conversion chart?', a: 'Not for the digital SAT. College Board scores it with Item Response Theory and has not published a universal raw-to-scaled table. Our raw-answer mode is a clearly labelled estimate.' },
      { q: 'What is the highest SAT score?', a: '1600, made up of 800 in Reading and Writing and 800 in Math.' },
      { q: 'What are the SAT benchmarks?', a: '480 for Reading and Writing and 530 for Math, according to College Board.' },
      { q: 'Can I calculate my superscore here?', a: 'Yes. Enter your best Reading and Writing score and your best Math score from different test dates into the section-score mode.' },
    ],
  },
  {
    slug: 'mortgage-calculators',
    navLabel: 'Mortgage & Loans',
    name: 'Mortgage and Loan Calculators',
    title: 'Mortgage Calculators: Recast, Blended Rate and More',
    description: 'Free mortgage and loan calculators that show their formulas: blended interest rates, refinance comparisons and the true cost of borrowing.',
    intro: 'Compare loans on the numbers that matter: interest cost, monthly payment and total cost over time. Each calculator explains its formula, so you can check a lender’s quote yourself.',
    content: `
<h2>Borrowing decisions are interest-rate decisions</h2>
<p>For most households, a mortgage is the largest debt they will ever take on, and small differences in rate add up to large sums. On a $350,000 balance, one percentage point is about $3,500 of interest in the first year alone. The calculators in this section help you compare borrowing options on a like-for-like basis. They use standard amortisation and weighted-average maths and show every formula, so you can understand an offer before you sign it.</p>

<h2>Key ideas behind every loan comparison</h2>
<h3>Interest rate vs. APR</h3>
<p>The <strong>interest rate</strong> is what the lender charges on the balance. The <strong>annual percentage rate (APR)</strong> folds in certain fees and points, so it is usually higher and is the better number for comparing offers from different lenders. When you compare loans, check whether you are looking at rates or APRs, and compare like with like.</p>
<h3>Amortisation</h3>
<p>Most mortgages and installment loans are <em>amortising</em>: each payment covers that month's interest first, and the rest reduces the balance. Early payments are mostly interest, later payments mostly principal. The standard payment formula is:</p>
<div class="formula">Monthly payment = balance × i ÷ (1 − (1 + i)^−n)
where i = annual rate ÷ 12 and n = number of monthly payments</div>
<p>A $200,000 loan at 6% over 30 years costs $1,199.10 a month. That formula sits behind every payment figure in this section.</p>
<h3>Term length</h3>
<p>A longer term lowers the monthly payment but raises total interest, because the balance stays high for longer. Refinancing into a new 30-year loan can make a payment look cheaper while costing more over the life of the debt. Always compare both the monthly payment and the total interest.</p>
<p>For example, the same $200,000 at 6% costs $1,687.71 a month over 15 years instead of $1,199.10 over 30, but total interest falls from about $231,676 to about $103,788.</p>
<h3>Blended rates</h3>
<p>When you hold more than one loan, such as a first mortgage and a home equity line of credit, the <strong>blended rate</strong> is the balance-weighted average of their rates. It is the fairest single number to compare against a refinance that would replace them all. Our <a href="/blended-rate-calculator">blended rate calculator</a> works it out for up to eight loans.</p>

<h2>HELOC, home equity loan or cash-out refinance?</h2>
<p>Homeowners who need cash usually choose between three routes:</p>
<div class="table-scroll"><table><thead><tr><th>Option</th><th>How it works</th><th>Rate type</th><th>Best when</th></tr></thead><tbody>
<tr><td>Home equity line of credit (HELOC)</td><td>A revolving line secured on your home that you draw and repay</td><td>Usually variable</td><td>You have a low first-mortgage rate and need flexible amounts</td></tr>
<tr><td>Home equity loan</td><td>A lump-sum second mortgage repaid in fixed instalments</td><td>Often fixed</td><td>You need a known amount and want predictable payments</td></tr>
<tr><td>Cash-out refinance</td><td>A new, larger first mortgage that pays off the old one and gives you the difference</td><td>Fixed or adjustable</td><td>Today's rate is close to or below your current rate</td></tr>
</tbody></table></div>
<p>The deciding question is usually whether replacing your existing mortgage rate is worth it. If your first mortgage carries a low rate, a cash-out refinance re-prices the <em>whole</em> balance at today's rate. A second loan only re-prices the new money. A blended-rate comparison shows which costs less interest, and closing costs and terms complete the picture.</p>

<h2>Costs beyond the interest rate</h2>
<ul>
<li><strong>Closing costs:</strong> appraisal, origination and title fees can run to thousands of dollars on a refinance or home equity loan. Divide them by your monthly saving to estimate the break-even point.</li>
<li><strong>Property taxes and insurance:</strong> many mortgage payments include escrow for these. Our <a href="/property-tax-calculator">property tax calculator</a> estimates the tax part.</li>
<li><strong>Variable-rate risk:</strong> a HELOC that looks cheap today can become expensive if rates rise. Test a higher rate before relying on the savings.</li>
<li><strong>Your home is the collateral:</strong> secured loans carry the risk of foreclosure if payments are missed, so borrow only what you can comfortably repay.</li>
</ul>

<h2>Our mortgage and loan tools</h2>
<div class="table-scroll"><table><thead><tr><th>Question</th><th>Tool</th><th>What you get</th></tr></thead><tbody>
<tr><td>What is my overall rate across several loans?</td><td><a href="/blended-rate-calculator">Blended rate calculator</a></td><td>Weighted average rate and first-year interest</td></tr>
<tr><td>Is a cash-out refinance cheaper than adding a HELOC?</td><td><a href="/blended-rate-calculator">Blended rate calculator</a>, comparison field</td><td>First-year interest difference</td></tr>
<tr><td>Should I consolidate debts into one loan?</td><td><a href="/blended-rate-calculator">Blended rate calculator</a></td><td>Your current weighted rate to compare with the offer</td></tr>
</tbody></table></div>

<h2>A sensible way to compare loan offers</h2>
<ol>
<li><strong>List what you owe now:</strong> each balance, rate and remaining term.</li>
<li><strong>Find your blended rate</strong> so you know the number a new loan has to beat.</li>
<li><strong>Get written quotes</strong> with the APR and an itemised list of closing costs.</li>
<li><strong>Compare three things:</strong> first-year interest, monthly payment, and total interest over the time you expect to keep the loan.</li>
<li><strong>Stress-test variable rates</strong> by re-running the numbers at a rate one or two points higher.</li>
</ol>
<p>The Consumer Financial Protection Bureau publishes free, plain-English guides to HELOCs, home equity loans and refinancing that are worth reading before you apply.</p>

<h2>How we build these calculators</h2>
<p>Loan maths is well established: weighted averages and the standard amortisation formula. We test each calculator against textbook examples before publishing and show the formula on every page. Where a rule depends on regulation, we link to official sources such as the CFPB. See our <a href="/editorial-policy">editorial policy</a> for how pages are reviewed.</p>
<p class="small muted">These calculators are educational and do not replace a lender’s official Loan Estimate or advice from a qualified professional.</p>`,
    faqs: [
      { q: 'What is the best way to compare two mortgage offers?', a: 'Compare APRs, which include certain fees, plus the monthly payment and the total interest over the time you expect to keep the loan. Get closing costs in writing.' },
      { q: 'What is a blended mortgage rate?', a: 'The balance-weighted average rate across a first mortgage and any second mortgage or HELOC. It is the rate a single refinance would need to beat.' },
      { q: 'Does a longer loan term save money?', a: 'It lowers the monthly payment but usually increases total interest, because the balance is repaid more slowly.' },
      { q: 'Are HELOC rates fixed?', a: 'Usually not. Most HELOCs have variable rates, though some let you lock part of the balance at a fixed rate, typically a higher one.' },
    ],
  },
  {
    slug: 'tax-calculators',
    navLabel: 'Tax',
    name: 'Tax Calculators',
    title: 'Tax Calculators: Property Tax Estimates and More',
    description: 'Free US tax calculators that show their work, starting with property tax: assessed value, exemptions, mill rates and effective rates compared with national data.',
    intro: 'Estimate the taxes that shape your housing and household budget. We show every formula and source, and we never invent rates: you enter the figures from your own bill or local government.',
    content: `
<h2>Tax estimates you can trust</h2>
<p>Tax rules are detailed, local and frequently updated, which is exactly why many online tax calculators get them wrong. They hide outdated rates or quietly assume averages that do not match your bill. Our tax calculators take a different approach. We show the formula, explain every input, cite official or research sources for any figure we provide, and let you enter the specific rate that applies to you. Each tax page carries a last-updated date and is reviewed on a regular schedule.</p>

<h2>Property tax: the local tax on your home</h2>
<p>In the United States, property tax is the main way local governments pay for schools, police and fire services, roads, parks and libraries. Unlike income tax, it is not set nationally. Your bill is the combined result of rates from your county, city or town, school district and sometimes special districts, for example for water, hospitals or community colleges. Two homes of equal value in neighboring towns can pay very different amounts.</p>
<h3>How a property tax bill is built</h3>
<ol>
<li><strong>Valuation.</strong> The local assessor estimates your property’s market value, usually on a regular cycle.</li>
<li><strong>Assessment.</strong> Some states tax the full market value. Others apply an <em>assessment ratio</em>, so only a percentage of value is taxed. Some cap annual increases in assessed value.</li>
<li><strong>Exemptions.</strong> Homestead, senior, veteran and disability exemptions can lower taxable value, often only if you apply.</li>
<li><strong>Rates.</strong> Each taxing district sets a rate, expressed as a percentage or in <em>mills</em> (dollars per $1,000 of taxable value).</li>
<li><strong>Bill.</strong> Taxable value × combined rate, plus any special assessments or flat fees.</li>
</ol>

<h3>Nominal rate vs. effective rate</h3>
<p>The rate on your bill is the <strong>nominal</strong> rate. It applies to the taxed portion of value. The <strong>effective</strong> rate is your annual tax divided by the home’s market value. It is the fairest way to compare places, because it accounts for assessment ratios, caps and exemptions. A town with a 3% nominal rate but a 35% assessment ratio has an effective rate of only about 1.05%.</p>
<h3>How states compare</h3>
<p>The National Association of Home Builders’ analysis of the 2025 American Community Survey found an average effective rate of about <strong>0.89%</strong>, or $8.90 per $1,000 of home value. Illinois (about 1.77%) and New Jersey (about 1.60%) had the highest effective rates, while Hawaii had the lowest (about 0.30%), helped by very high home values. New Jersey also had the highest average tax actually paid, around $10,114 a year. Averages hide big differences within each state, though, which is why our calculator asks for your local rate.</p>

<h2>When and how property tax is paid</h2>
<p>Payment schedules are set locally. Some counties bill once a year and others in two or four instalments, and due dates differ from place to place. Homeowners with a mortgage often pay through an <strong>escrow account</strong>: the lender collects about one-twelfth of the estimated annual tax with each monthly payment and pays the bill when it is due. Lenders review escrow accounts regularly, so if your assessment or rate rises, your monthly payment can rise too, sometimes with a catch-up amount for any shortfall. Homeowners without escrow should set money aside each month so a large bill is not a surprise.</p>

<h2>Practical ways to manage property tax</h2>
<ul>
<li><strong>Claim your exemptions.</strong> Homestead and similar exemptions are among the easiest savings, but many require a one-time application.</li>
<li><strong>Read your assessment notice.</strong> Check square footage, bedroom count and lot size. Factual errors are common and easy to correct.</li>
<li><strong>Appeal when it’s justified.</strong> If comparable homes are assessed lower, you can usually appeal. Deadlines are often short.</li>
<li><strong>Budget monthly.</strong> If your lender escrows taxes, your mortgage payment includes about one-twelfth of the annual bill, and a reassessment can change it.</li>
<li><strong>Before you buy,</strong> estimate taxes at the purchase price, not the seller’s current bill. In some states a sale triggers reassessment.</li>
</ul>

<h2>Our tax tools</h2>
<div class="table-scroll"><table><thead><tr><th>Question</th><th>Tool</th><th>What you get</th></tr></thead><tbody>
<tr><td>What will my yearly property tax be?</td><td><a href="/property-tax-calculator">Property tax calculator</a></td><td>Annual and monthly estimate</td></tr>
<tr><td>How do assessment ratios and exemptions change my bill?</td><td><a href="/property-tax-calculator">Property tax calculator</a></td><td>Assessed value and taxable value</td></tr>
<tr><td>My rate is in mills. What does that mean?</td><td><a href="/property-tax-calculator">Property tax calculator</a>, mills mode</td><td>Automatic mills-to-percent conversion</td></tr>
<tr><td>How much will the overtime deduction save me?</td><td><a href="/no-tax-on-overtime-calculator">No tax on overtime calculator</a></td><td>Qualified overtime, deduction after the cap and phase-out, tax saved</td></tr>
<tr><td>Is my tax high or low?</td><td><a href="/property-tax-calculator">Property tax calculator</a>, comparison</td><td>Your effective rate vs. the US average</td></tr>
<tr><td>How much sales tax will I pay in Texas?</td><td><a href="/texas-sales-tax-calculator">Texas sales tax calculator</a></td><td>State and local tax, total, or the price before tax</td></tr>
<tr><td>How much VA disability back pay am I owed?</td><td><a href="/va-back-pay-calculator">VA back pay calculator</a></td><td>Months owed at VA’s rate for each year, with dependents</td></tr>
<tr><td>Is a muni bond or Treasury better than a taxable bond for me?</td><td><a href="/tax-equivalent-yield-calculator">Tax-equivalent yield calculator</a></td><td>The taxable yield needed to match it after tax</td></tr>
</tbody></table></div>

<h2>Taxes on investment income</h2>
<p>Tax also decides which investments pay best. Municipal bond interest is generally free of federal income tax, Treasury interest is free of state income tax, and high earners pay an extra 3.8% net investment income tax on taxable interest. Comparing yields without adjusting for tax can point you to the wrong choice. Our <a href="/tax-equivalent-yield-calculator">tax-equivalent yield calculator</a> converts a tax-advantaged yield into the taxable yield that would match it.</p>

<h2>Keeping tax pages current</h2>
<p>Tax figures change. Local rates are reset every year, exemption amounts are adjusted and national studies are updated when new Census data is released. Every tax calculator on this site has a review date. When a source publishes new data, we update the figures, note the change and refresh the page’s last-updated date. If you spot something out of date, please <a href="/contact">tell us</a>. Corrections are a priority, as our <a href="/editorial-policy">editorial policy</a> explains.</p>

<h2>Related concepts</h2>
<p>Property tax interacts with other parts of your finances. Your mortgage payment often includes escrowed taxes and insurance, so a higher tax bill raises your monthly housing cost. In the U.S., state and local taxes, including property tax, may be deductible on a federal return if you itemize, within the federal cap on that deduction. Rules change, so check current IRS guidance. In retirement, property tax is a recurring cost to include in your spending estimate. Our <a href="/retirement-calculators">retirement calculators</a> can help you see how it fits into a long-term plan.</p>
<p class="small muted">Our tax calculators provide estimates for education and planning. They are not tax or legal advice. For a binding figure, contact your local assessor or tax collector, or a qualified tax professional.</p>`,
    faqs: [
      { q: 'How is property tax calculated in the US?', a: 'Assessed value (market value × assessment ratio) minus exemptions, multiplied by the combined local tax rate, plus any special assessments.' },
      { q: 'What is the average property tax rate?', a: 'About 0.89% of home value nationally in 2025, according to NAHB’s analysis of Census American Community Survey data. Local rates vary widely.' },
      { q: 'Why do you ask me to enter my tax rate?', a: 'Because property tax rates are set locally and change every year, any default rate could be far from your real bill. Your tax bill or county website has the exact figure.' },
      { q: 'Can I deduct property taxes?', a: 'In the US, state and local taxes may be deductible if you itemize on your federal return, subject to a cap. Check current IRS guidance or a tax professional.' },
    ],
  },
  {
    slug: 'timers',
    navLabel: 'Timers',
    name: 'Online Timers',
    title: 'Online Timers: Free Countdown Timers With Alarm',
    description: 'Free online countdown timers with alarm: 15, 30 and 45 minute timers and more. Full screen, big digits, keyboard shortcuts and no sign-up.',
    intro: 'Free countdown timers that start with one click, stay accurate in a background tab and ring a clear alarm when time is up. Full screen mode, big digits and keyboard shortcuts make them easy to use in a classroom, a meeting, a kitchen or a gym.',
    relatedTitle: 'Related timers and tools',
    browseLabel: 'Browse all online timers',
    note: 'Timers run in your browser and depend on your device. Keep the tab open and the sound on. For safety-critical timing, such as medication or cooking food to a safe temperature, use a dedicated device as well.',
    content: `
<h2>How our online timers work</h2>
<p>Every timer on this site is a simple countdown. You open the page for the length of time you need, press <strong>Start</strong> or the space bar, and the clock counts down to zero. When it gets there, an alarm plays, the display flashes and, on phones that support it, the device vibrates. There is nothing to install and no account to create. The timer runs entirely in your browser, so it keeps working on slow connections once the page has loaded.</p>
<p>Many free timers drift when you switch tabs, because browsers slow down background pages to save battery. Ours avoids that problem. When you press Start, the timer records the exact clock time at which it should finish, and every update compares the current time with that finish time. Even if your browser pauses the animation in a background tab, the remaining time is recalculated from the real clock as soon as it runs again, and the alarm still fires on time.</p>

<h2>Features on every timer page</h2>
<ul>
<li><strong>One-click start.</strong> The timer is ready the moment the page loads. Press Start, or tap the space bar on a keyboard.</li>
<li><strong>Big, readable digits.</strong> The countdown is sized to be read from across a room, and full screen mode makes it even larger for projectors and shared screens.</li>
<li><strong>Progress ring.</strong> A ring around the time shrinks as the countdown runs, so you can judge how much time is left at a glance.</li>
<li><strong>Alarm choices.</strong> Pick a chime, a beep or a bell, or choose silent mode with a flashing display for libraries, exams and sleeping babies.</li>
<li><strong>Start sound and mute button.</strong> A short tone confirms the timer has started. One tap on <em>Mute</em>, or the M key, silences every sound, and the setting is remembered next time.</li>
<li><strong>Add time on the fly.</strong> Press <em>+1 min</em> or the plus key to extend a running timer without restarting it.</li>
<li><strong>Custom times and labels.</strong> Type any duration, such as 7:30, 90s or 1h 15m, and add a label like “Quiz” or “Tea”. The label shows above the countdown and in the browser tab.</li>
<li><strong>Share button.</strong> Send a link by WhatsApp, Facebook, X or email, or copy it. On phones, Share opens your phone’s own share menu. The link opens the timer with your custom time and label already set, so teachers and meeting hosts can send it to a whole group.</li>
<li><strong>Screen stays on.</strong> On supported browsers the timer asks your device not to dim the screen while it runs, so you can always see the time left.</li>
</ul>

<h2>Keyboard shortcuts</h2>
<div class="table-scroll"><table><thead><tr><th>Key</th><th>Action</th></tr></thead><tbody>
<tr><td>Space</td><td>Start, pause or resume the timer</td></tr>
<tr><td>R</td><td>Reset to the starting time</td></tr>
<tr><td>F</td><td>Enter or leave full screen</td></tr>
<tr><td>M</td><td>Mute or unmute all sounds</td></tr>
<tr><td>+ or =</td><td>Add one minute</td></tr>
<tr><td>−</td><td>Remove one minute</td></tr>
</tbody></table></div>

<h2>Choosing the right length of timer</h2>
<p>Different tasks suit different lengths of time. Short timers of one to five minutes are ideal for quick, repeated tasks: brushing teeth, resting between exercise sets, steeping tea or giving students a fast brain break. Timers of ten to twenty minutes fit focused activities with a clear end, such as a reading session, a short quiz, a power nap or a burst of tidying. Longer timers of thirty minutes to <a href="/timers/60-minute-timer">an hour</a> work well for study blocks, baking and meetings, where you want a firm stop without watching the clock.</p>
<p>If you are trying to build a habit, start shorter than you think you need. A five-minute timer feels easy to begin, and once you have started, it is often easy to keep going. If you are trying to limit something, such as screen time or a meeting that tends to overrun, set the timer before you start and agree in advance what happens when it rings.</p>

<h2>Timers for focus and productivity</h2>
<p>Working in timed blocks is one of the most widely used productivity techniques. The best known is the <strong>Pomodoro Technique</strong>, created by Francesco Cirillo in the late 1980s. It uses 25 minutes of focused work followed by a five-minute break, with a longer break after four rounds. The point is not the exact number. A visible deadline makes it easier to start, discourages switching between tasks and builds in regular rest. Many people adapt the idea with <a href="/timers/15-minute-timer">15</a>, <a href="/timers/45-minute-timer">45</a> or <a href="/timers/50-minute-timer">50</a> minute work blocks depending on the task and their attention span.</p>
<p>A few practical tips make timed work more effective:</p>
<ol>
<li><strong>Decide the task before you start the clock.</strong> Write it down in one line.</li>
<li><strong>Remove obvious distractions</strong>, such as notifications and open chat windows, for the length of the timer.</li>
<li><strong>Stop when the alarm rings</strong>, even if you are mid-flow, and take the break. Short, regular breaks help you keep going for longer.</li>
<li><strong>Adjust the length</strong> after a few days. If you keep finishing early, lengthen the block. If you keep drifting, shorten it.</li>
</ol>

<h2>Timers in classrooms and meetings</h2>
<p>A countdown that everyone can see changes how a group uses time. In a classroom, a visible timer tells students exactly how long an activity will last, which reduces “how much longer?” questions and helps them pace their work. Full screen mode on a projector or interactive whiteboard works well, and the silent flash option is useful during tests. In meetings, a timer keeps agenda items and presentations to their slot. Speakers can see the time left without checking a phone, and the host does not need to interrupt.</p>

<h2>Timers for exercise and the kitchen</h2>
<p>For workouts, short timers help with rest periods between sets, planks and other timed holds, and interval training. Keep your phone or laptop where you can see it, and use the beep sound, which cuts through background music. In the kitchen, timers help with steeping tea, boiling eggs, resting dough and timing side dishes. The repeating alarm keeps ringing for up to about a minute until you stop it, so you will not miss it if you step away.</p>

<h2>Accuracy and limitations</h2>
<p>The countdown is calculated from your device clock, so it is as accurate as your computer or phone. Sound depends on your device volume and settings, and some phones mute web audio in silent mode. Browsers may also block sound until you have interacted with the page, which is why the alarm is prepared when you press Start. For anything where a missed alarm could cause harm, such as medication schedules or food safety, use a dedicated timer or your phone’s built-in clock app as a backup.</p>`,
    faqs: [
      { q: 'Do these timers work when I switch tabs?', a: 'Yes. The timer stores the exact time it should finish and checks the real clock, so it stays accurate in a background tab and the alarm still rings on time. Keep the tab open and your sound on.' },
      { q: 'Can I use the timers on a phone?', a: 'Yes. The pages work on phones and tablets. On many phones the device also vibrates when time is up. Check that your phone is not in silent mode if you want to hear the alarm.' },
      { q: 'How do I set a custom time?', a: 'Open Settings under the timer, type a time such as 7:30, 90s or 1h 15m, and press Enter. A plain number like 12 means 12 minutes.' },
      { q: 'Is there a silent timer option?', a: 'Yes. Choose “Silent (flash only)” as the alarm sound. When time is up, the display flashes instead of playing a sound.' },
      { q: 'Do I need to sign up or install anything?', a: 'No. The timers are free, need no account and run in your browser. Your sound and alarm settings are remembered on your device only.' },
    ],
  },
  {
    slug: 'marketing-calculators',
    navLabel: 'Marketing',
    name: 'Marketing Calculators',
    title: 'Marketing Calculators: CTR, CPC, CPM and Campaign Math',
    description: 'Free marketing calculators that show their formulas: click-through rate, cost per click, cost per thousand impressions and the clicks you need to hit a target.',
    intro: 'Turn raw campaign numbers into the rates that tell you what is working. Each calculator shows its formula and the definition it uses, so your numbers match the reports you get from ad platforms and analytics tools.',
    content: `
<h2>Marketing runs on a handful of ratios</h2>
<p>Every ad platform, analytics tool and email service reports dozens of metrics, but most of them are built from a few raw counts: how many times something was shown, how many people clicked, how many went on to do what you wanted, and how much it all cost. Once you know those counts, the rates follow from simple division. The calculators in this section do that division for you, show the formula, and explain what the result does and does not tell you.</p>
<p>We keep the definitions identical to the ones the major platforms publish. Click-through rate, for example, is clicks divided by impressions in both Google Ads and Google Search Console, and that is how our CTR calculator works. If our answer differs from your dashboard, the cause is almost always the inputs: a different date range, a filter, or numbers taken from two different reports.</p>

<h2>The marketing funnel in numbers</h2>
<p>A simple way to think about any campaign is as a series of steps, each smaller than the last:</p>
<ol>
<li><strong>Impressions:</strong> the number of times your ad, search listing, post or email was shown.</li>
<li><strong>Clicks:</strong> the number of times someone acted on it and came to your page.</li>
<li><strong>Conversions:</strong> the number of those visits that ended in a sale, sign-up, call or other goal.</li>
</ol>
<p>The rate between each step tells you where the campaign is strong or weak. <strong>Click-through rate</strong> (clicks ÷ impressions) measures whether people notice and choose you. <strong>Conversion rate</strong> (conversions ÷ clicks) measures whether the page and offer deliver on the promise. Multiply them together and you get the share of impressions that turn into results. A campaign with a strong CTR and a weak conversion rate needs work on the landing page or offer. A campaign with a weak CTR and a strong conversion rate needs better targeting or a better ad.</p>

<h2>Cost metrics: CPC, CPM and cost per conversion</h2>
<p>When money is involved, the same counts give you cost metrics:</p>
<div class="formula">Cost per click (CPC)             = cost ÷ clicks
Cost per 1,000 impressions (CPM) = cost ÷ impressions × 1,000
Cost per conversion (CPA)        = cost ÷ conversions
Return on ad spend (ROAS)        = revenue ÷ cost</div>
<p>These metrics are linked. If you pay a fixed CPM, your cost per click is CPM ÷ (CTR × 1,000), so improving CTR lowers CPC. Your cost per conversion is CPC ÷ conversion rate, so improving the landing page lowers it too. Seeing these links is the main reason to work the numbers yourself instead of reading each metric in isolation. It shows which change would move the result you care about most.</p>

<h2>Paid and organic click-through rate</h2>
<p>CTR means the same thing for paid ads and for unpaid (organic) search results, but the levers are different. For ads, you control the copy, the targeting, the bid and the ad extensions. For organic results, you control the title tag, the meta description, the URL and any structured data, while Google decides your position and sometimes rewrites your snippet. In both cases, position has a large effect: results near the top of the page are clicked much more often than those further down. When you compare CTRs, compare pages or ads in similar positions, or you will mistake a ranking difference for a copy difference.</p>
<p>Google Search Console reports organic clicks, impressions, CTR and average position for every query and page. It is the best place to find pages that appear often but are rarely clicked, because those are the cheapest wins: a clearer title can raise clicks without any change in ranking.</p>

<h2>Reading results honestly</h2>
<h3>Watch the sample size</h3>
<p>Rates from small numbers are unreliable. Ten clicks from 200 impressions is a 5% CTR, but one more or one fewer click moves it by half a point. Before you declare a winner between two ads or two titles, make sure each has enough impressions for the difference to be more than noise, and compare equal time periods.</p>
<h3>Compare like with like</h3>
<p>Platforms count differently. Some filter invalid or accidental clicks; some count an email "impression" as a delivery and others as an open; some count a video view after two seconds and others after thirty. Use one platform's definitions consistently, and be careful when you combine numbers from different tools.</p>
<h3>Optimise for the outcome, not the ratio</h3>
<p>Every ratio can be gamed. A sensational headline lifts CTR while bringing visitors who leave at once. Cutting your audience to only the most eager people lifts conversion rate while shrinking total sales. Use the rates to diagnose, but judge a campaign by its outcome: conversions, revenue and profit for what you spent.</p>

<h2>Lead scoring and Amazon FBA profit</h2>
<p>Two of our tools go beyond the funnel. The <a href="/lead-score-calculator">lead score calculator</a> scores a lead out of 100 from fit rules (who the lead is) and engagement rules (what they did), the same structure CRM lead-scoring tools use, with group caps and negative points. The <a href="/fba-calculator">Amazon FBA calculator</a> turns a selling price, product cost and the fees Amazon shows for your item into profit, margin, return on cost and a break-even price. Amazon changes its fees, so the calculator uses the figures you enter rather than built-in rates.</p>

<h2>How we build these calculators</h2>
<p>Each calculator states its formula above or beside the result, uses the definitions published by the major platforms, and lists its sources at the bottom of the page. We do not publish "industry average" benchmarks unless we can cite where they come from and when they were measured, because published averages vary widely by industry, platform, country and year, and an outdated benchmark is worse than none. Your own history is the most useful comparison: track the same metric over time and judge changes against it.</p>
<p>All calculations run in your browser. Nothing you enter is sent to us or stored.</p>`,
    faqs: [
      { q: 'What is the difference between CTR and conversion rate?', a: 'CTR is clicks divided by impressions: how many people who saw your ad or listing clicked it. Conversion rate is conversions divided by clicks: how many of those visitors completed your goal.' },
      { q: 'What is the difference between CPC and CPM?', a: 'CPC is cost per click, total cost divided by clicks. CPM is cost per thousand impressions, total cost divided by impressions and multiplied by 1,000.' },
      { q: 'Where can I find my organic click-through rate?', a: 'In the Performance report of Google Search Console, which shows clicks, impressions, CTR and average position for each query and page.' },
      { q: 'Why does my calculated CTR differ from my dashboard?', a: 'Usually because the clicks and impressions come from different date ranges, filters or reports. Use both numbers from the same report and period.' },
    ],
  },
  {
    slug: 'construction-calculators',
    navLabel: 'Construction',
    name: 'Construction and Landscaping Calculators',
    title: 'Construction Calculators: Yards, Tons, Board Feet and More',
    description: 'Free construction and landscaping calculators: cubic yards, dirt and topsoil, asphalt tonnage, bitumen quantities and board feet, each with its formula shown.',
    intro: 'Estimate materials before you order: volume in cubic yards, weight in tons, lumber in board feet. Every calculator shows its formula and the assumptions behind it, so you can check a supplier’s quote.',
    content: `
<h2>Measure twice, order once</h2>
<p>Material estimates go wrong in predictable ways. Someone measures in feet and inches but mixes them up, forgets that depth is in inches while length is in feet, orders by volume when the supplier sells by weight, or forgets that loose material settles. The calculators in this section take care of the unit conversions and show the formula behind every number. You can check the arithmetic, and you can see which assumption to change when your supplier quotes something different.</p>
<p>They are built for homeowners, gardeners and small contractors in the United States, so most inputs are in feet, inches, cubic yards and US tons. Where a material is usually specified in metric, such as bitumen, the calculator works in metric, and every result also shows a metric equivalent.</p>

<h2>Volume, weight and the units in between</h2>
<p>Bulk materials are sold in two ways:</p>
<ul>
<li><strong>By volume</strong>, usually the cubic yard. Mulch, topsoil, gravel and ready-mix concrete are typically priced per yard. One cubic yard is 27 cubic feet: a cube 3 feet on every side.</li>
<li><strong>By weight</strong>, usually the US ton of 2,000 pounds, or the metric tonne of 1,000 kilograms (about 2,205 pounds). Hot mix asphalt, crushed stone from a quarry and many trucked materials are priced by the ton.</li>
</ul>
<p>Converting between them needs a <strong>density</strong>: how much a cubic foot or cubic yard of the material weighs. Densities vary with moisture, compaction and the exact product, so our calculators show the density they use and let you change it. When it matters, ask your supplier for the figure for their product. It is the single biggest source of difference between estimates.</p>
<div class="formula">Cubic feet  = length (ft) × width (ft) × depth (in) ÷ 12
Cubic yards = cubic feet ÷ 27
Tons        = cubic feet × density (lb/ft³) ÷ 2,000
Board feet  = thickness (in) × width (in) × length (ft) ÷ 12</div>

<h2>The calculators</h2>
<h3>Cubic yards for any bulk material</h3>
<p>The cubic yard calculator handles rectangular and round areas and returns cubic yards, cubic feet and cubic meters, with a 10% extra figure for ordering. Use it for mulch, gravel, sand, decorative stone or a small concrete pour.</p>
<h3>Mulch</h3>
<p>The <a href="/mulch-calculator">mulch calculator</a> counts cubic yards and bags for beds, round areas and tree rings, works out a top-up over old mulch, and compares bag and bulk prices.</p>
<h3>Gravel and stone</h3>
<p>The <a href="/gravel-calculator">gravel calculator</a> converts area and depth into tons and cubic yards of gravel, crushed stone or rock for driveways, paths and paver bases, with an editable weight per cubic foot.</p>
<h3>Dirt, topsoil and fill</h3>
<p>The dirt calculator adds what soil projects need: an allowance for settling and compaction, an editable weight per cubic yard so you can check a trailer's payload, and a bag count for small jobs.</p>
<h3>Asphalt tonnage</h3>
<p>The asphalt calculator turns a paving area and compacted thickness into tons of hot mix, using 145 pounds per cubic foot by default, the value in the Federal Highway Administration's estimating table, or your plant's own density.</p>
<h3>Bitumen</h3>
<p>The bitumen calculator works out the binder inside an asphalt mix from its binder content, or the litres needed for a sprayed tack or prime coat from the specified spray rate.</p>
<h3>Board feet</h3>
<p>The board feet calculator totals a whole lumber list, row by row, and prices it at your cost per board foot.</p>
<h3>Bricks and mortar</h3>
<p>The <a href="/brick-calculator">brick calculator</a> uses the Brick Industry Association's bricks-per-square-foot figures for common brick sizes, subtracts doors and windows, and estimates mortar with the waste allowances BIA recommends.</p>
<h3>Linear feet</h3>
<p>The <a href="/linear-feet-calculator">linear feet calculator</a> adds up trim, fencing or lumber in any unit, and converts a deck or floor area into linear feet of boards.</p>
<h3>Tank volume</h3>
<p>The <a href="/tank-volume-calculator">tank volume calculator</a> finds the gallons in vertical, horizontal, rectangular and capsule tanks, including how much is left in a partly filled horizontal tank, where the depth on a dipstick is not proportional to the volume.</p>
<h3>Wire size and voltage drop</h3>
<p>The <a href="/wire-gauge-calculator">wire gauge calculator</a> finds the smallest copper or aluminum conductor that keeps voltage drop within your limit on a long run. It is one of two checks: the wire must also meet the electrical code's ampacity rules.</p>
<h3>Rafters</h3>
<p>The <a href="/rafter-calculator">rafter calculator</a> turns a building span and roof pitch into common rafter length, deducting half the ridge board and adding the overhang tail. Pair it with the <a href="/roof-pitch-calculator">roof pitch calculator</a> if you only know rise and run.</p>
<h3>Rebar</h3>
<p>The <a href="/rebar-calculator">rebar calculator</a> counts reinforcing bars for a slab grid at your spacing and edge cover, then converts the total to 20-foot sticks and pounds using ASTM A615 bar weights.</p>

<h2>Measuring tips</h2>
<p>Measure in feet for length and width and in inches for depth, and write each number down as you go. Break odd shapes into rectangles and circles and add them up. For a bed or path with uneven depth, measure the depth in several places and use the average. Round measurements up slightly rather than down: a few extra inches on a large area costs little, while a shortfall means a second delivery charge.</p>
<h2>How much extra to allow</h2>
<p>Almost every job needs more material than the exact geometric volume. Ground is rarely perfectly flat, loose materials settle, gravel compacts, and some material is lost to spillage and offcuts. Common allowances are around 5% to 10% for gravel, mulch and concrete, 10% to 20% for loose soil you will firm down, and 15% to 30% for lumber, depending on grade and how much you will cut and plane. Each calculator includes an extra or waste field, or shows an order quantity, so you can see the effect.</p>
<p>For concrete and hot mix asphalt, running short in the middle of a pour or a paving run causes real problems, so contractors lean toward ordering extra. For cheap, easy-to-store materials like gravel, a little over is rarely wasted. For expensive hardwood, careful planning of cuts saves more money than a large waste allowance.</p>

<h2>Checking a quote</h2>
<p>Use these calculators to sense-check a supplier's or contractor's numbers, not just to order. If a paving quote lists more tons than the area and thickness justify, ask why. The answer might be a thicker design, a base course, or a generous waste factor. If a soil delivery seems light, compare the volume you paid for with the space it filled, remembering that loose soil settles. Most differences have a sensible explanation, and seeing the formula makes the conversation easier.</p>

<h2>Safety and the limits of an estimate</h2>
<p>These are quantity estimates, not designs. Pavement thickness, structural fill, retaining walls and anything that carries a load should be specified by a qualified contractor or engineer, and many projects need a permit. Two everyday safety points are worth repeating. First, bulk materials are heavy: a pickup or trailer can be overloaded by a single cubic yard of wet soil or gravel, so check the weight against your vehicle's payload rating. Second, call 811 in the United States before you dig, so underground utility lines can be marked.</p>
<p>All calculations run in your browser. Nothing you enter is sent to us or stored.</p>`,
    faqs: [
      { q: 'How many cubic feet are in a cubic yard?', a: '27. A cubic yard is 3 feet long, 3 feet wide and 3 feet high.' },
      { q: 'How do I convert cubic yards to tons?', a: 'Multiply cubic yards by the material’s weight per cubic yard. Weight varies with the material and its moisture, so ask your supplier for their figure.' },
      { q: 'How much extra material should I order?', a: 'Commonly 5% to 10% for gravel, mulch and concrete, 10% to 20% for loose soil, and 15% to 30% for lumber.' },
      { q: 'Are these calculators a substitute for an engineer?', a: 'No. They estimate quantities. Load-bearing work, pavement design and structural fill should be specified by a qualified professional.' },
    ],
  },
  {
    slug: 'health-calculators',
    navLabel: 'Health',
    name: 'Health and Fitness Calculators',
    title: 'Health Calculators: FFMI, Water, Pregnancy and More',
    description: 'Free health calculators based on published research and official guidance: FFMI, water intake, implantation, dog pregnancy and sobriety, with sources on every page.',
    intro: 'Simple, transparent health and fitness calculators. Each one is based on published research or official guidance, shows its formula and lists its sources. They are for information, not diagnosis.',
    content: `
<h2>Numbers with their sources attached</h2>
<p>Health calculators are everywhere online, and many give confident answers with no indication of where they came from. Ours work differently. Every calculator in this section is based on a specific published study or an official guideline, names it, shows the formula, and explains what the result can and cannot tell you. If the science is uncertain or a number is only a rough guide, we say so.</p>
<p>These tools give general information for healthy adults and teenagers. They are not medical advice, they cannot diagnose anything, and they do not replace a doctor, registered dietitian or other qualified professional. If you have a medical condition, are pregnant, take medicines that affect fluid balance, or have concerns about your weight or eating, talk to a professional before acting on any calculator result.</p>

<h2>Body composition and FFMI</h2>
<p>Body mass index (BMI) is the most familiar body measure: weight divided by height squared. It is quick and useful for populations, but it cannot tell muscle from fat, so it misclassifies many athletes. <strong>Fat-free mass index (FFMI)</strong> uses only fat-free mass, which is everything except body fat, and so reflects muscularity.</p>
<div class="formula">Fat-free mass (kg) = weight (kg) × (1 − body fat % ÷ 100)
FFMI               = fat-free mass ÷ height (m)²
Normalized FFMI    = FFMI + 6.3 × (1.8 − height in m)</div>
<p>The measure became well known through a 1995 study of 157 male athletes by Kouri, Pope and colleagues. The normalized FFMI of athletes who had not used anabolic steroids reached up to about 25, which is why that number is often quoted as a rough natural ceiling for men. Our FFMI calculator explains what the study did and did not show, gives rough reference bands, and points out that FFMI is only as good as your body fat estimate. A small error in body fat percentage moves the result noticeably.</p>

<h2>Hydration and daily water intake</h2>
<p>"Drink eight glasses a day" is the best-known hydration rule, but it is not an official recommendation. The official reference values for the United States and Canada come from the National Academies, which in 2004 set <strong>Adequate Intakes</strong> for total water based on what healthy, well-hydrated people actually consume. For adults aged 19 and over, they are 3.7 liters a day for men and 2.7 liters for women, from all drinks and food combined. About 80% typically comes from drinks and 20% from food.</p>
<p>Our water intake calculator starts from those Adequate Intakes for your age, sex, pregnancy or breastfeeding status, takes off the share that usually comes from food, and adds an allowance for water lost in sweat during exercise. It also explains the report's main conclusion: most healthy people meet their needs by drinking when thirsty and with meals. It covers the important exceptions too, including people whose doctors have asked them to limit fluids, and the danger of drinking very large amounts quickly.</p>

<h2>Pregnancy timing, for people and dogs</h2>
<p>The <a href="/implantation-calculator">implantation calculator</a> estimates when implantation is likely, 6 to 12 days after ovulation and most often 8 to 10 days, from the NIH Early Pregnancy Study, and shows when a home pregnancy test becomes most reliable. The <a href="/dog-pregnancy-calculator">dog pregnancy calculator</a> gives a whelping window from the breeding date, the LH surge or the start of diestrus, using the Merck Veterinary Manual’s gestation ranges. Both estimate dates only; they cannot confirm a pregnancy.</p>

<h2>Counting sober time</h2>
<p>The <a href="/sobriety-calculator">sobriety calculator</a> counts sober time in days, weeks, months and years, shows the next milestone and adds up money not spent. It runs entirely in your browser, and the page lists SAMHSA’s free, confidential National Helpline (1-800-662-4357) for anyone looking for support.</p>

<h2>Who these calculators are for</h2>
<p>The calculators are designed for healthy adults, and the water calculator also covers older children and teenagers using the National Academies' values for those ages. They are a starting point for understanding a measurement or a guideline, and a way to see how the numbers are built.</p>
<p>They are not designed for anyone managing a medical condition. Heart failure and some kidney and liver conditions change how much fluid a person should drink, sometimes dramatically. Some medicines affect fluid balance. Pregnancy and breastfeeding change needs, which is why the water calculator has separate options for them. Body composition targets are not appropriate for everyone, and focusing on them can be unhelpful for people with a history of disordered eating. In any of these situations, a doctor or registered dietitian can give advice that fits you.</p>
<h3>Units</h3>
<p>Each calculator accepts both US and metric units where it matters: pounds, feet and inches or kilograms and centimeters for body measurements, and liters alongside fluid ounces and cups for water. One US cup is 8 fluid ounces, and one liter is about 33.8 US fluid ounces.</p>
<h2>How to use health numbers well</h2>
<h3>Track trends, not single readings</h3>
<p>Body measurements vary from day to day with hydration, food, sleep and the time of day. One reading tells you little; a trend over weeks tells you much more. Measure under the same conditions each time, with the same method and equipment.</p>
<h3>Know the error in your inputs</h3>
<p>Home body-fat scales, calipers and tape-measure formulas can each be several percentage points off. A calculator cannot be more accurate than the numbers you put in. Where an input is uncertain, our calculators tell you how much it matters.</p>
<h3>Reference ranges are not targets</h3>
<p>Reference values describe populations. They are a starting point for a conversation, not a goal you must hit. Your own needs depend on your body, your health, your activity and your environment.</p>

<h2>Our editorial approach</h2>
<p>We base health calculators on peer-reviewed research or official guidance from bodies such as the National Academies, and we link to those sources on every page. We avoid unsourced benchmarks, we do not make claims about diagnosing or treating conditions, and we review these pages on a regular schedule. You can read more about how we build and check our calculators in our editorial policy.</p>
<p>All calculations run in your browser. Nothing you enter, including your weight or body measurements, is sent to us or stored.</p>`,
    faqs: [
      { q: 'Are these health calculators medical advice?', a: 'No. They give general information based on published research and official guidance. Talk to a doctor or registered dietitian about your own health.' },
      { q: 'What is the difference between FFMI and BMI?', a: 'BMI uses total body weight, so it cannot separate muscle from fat. FFMI uses only fat-free mass, so it reflects muscularity.' },
      { q: 'How much water should an adult drink?', a: 'The National Academies’ Adequate Intakes for total water are 3.7 L a day for men and 2.7 L for women, from drinks and food. About 80% usually comes from drinks.' },
      { q: 'Do you store my measurements?', a: 'No. All calculations run in your browser and nothing you enter is sent to us.' },
    ],
  },
  {
    slug: 'investing-calculators',
    navLabel: 'Investing',
    name: 'Investing and Precious Metals Calculators',
    title: 'Investing Calculators: Silver Value, Yields and More',
    description: 'Free investing calculators that show their formulas: silver melt value for coins, bars and sterling, and tax-equivalent yields for bonds, with sources on every page.',
    intro: 'Value what you own and compare what you could buy. These calculators show their formulas, use official unit definitions, and never rely on a stale price: where a market price is needed, you enter today’s figure.',
    content: `
<h2>Clear math for investment decisions</h2>
<p>Investing involves a lot of jargon, but many of the calculations behind it are simple once the units and definitions are clear. The calculators in this section focus on those calculations: what a piece of silver is actually worth at today's price, or what a tax-free bond yield is equivalent to in a fully taxable account. Each one shows its formula, explains the assumptions, and lists its sources.</p>
<p>They are educational tools, not investment advice. We are not financial advisers, and nothing here recommends buying or selling any investment. Prices, tax rules and your own circumstances all matter, so check important decisions with a qualified professional.</p>

<h2>Precious metals: price, purity and weight</h2>
<p>Gold, silver and other precious metals are quoted at a <strong>spot price</strong> per troy ounce of pure metal. To value an item, you need three numbers: its weight, its purity, and the spot price.</p>
<div class="formula">Pure metal (g) = weight (g) × purity
Troy ounces    = pure metal (g) ÷ 31.1035
Melt value     = troy ounces × spot price per troy ounce</div>
<h3>Troy ounces are not ordinary ounces</h3>
<p>The troy ounce, used for precious metals, is 31.1035 grams. The ordinary avoirdupois ounce used for food and parcels is 28.3495 grams. A troy ounce is therefore about 10% heavier. Mixing them up is one of the most common valuation mistakes, especially when weighing items on a kitchen scale set to ounces.</p>
<h3>Purity marks</h3>
<p>Silver purity is shown as a decimal fraction or in thousandths: .999 for fine silver bars and bullion coins, .925 for sterling jewelry and flatware, .900 for pre-1965 US coins and older "coin silver". Silver-plated items carry only a thin surface layer and have almost no melt value.</p>
<h3>Melt value is not a sale price</h3>
<p>Melt value is the value of the metal content at spot. Dealers and refiners pay less than melt for scrap, to cover testing, refining and profit. Bullion products sell for more than melt, because buyers pay a premium for minting and distribution. Collectible coins can be worth far more than their metal. Our silver calculator gives melt value and explains how to use it when you get quotes.</p>
<h3>Why we do not show a live price</h3>
<p>Metal prices move all day. A calculator that quietly uses yesterday's price can be badly wrong in a volatile market, so ours asks you to enter the current spot price from a live quote. The result is then exactly as current as your price.</p>

<h3>Authenticity and storage</h3>
<p>Counterfeit bars and coins exist, and purity stamps can be wrong. Buy from established dealers, keep receipts and assay cards, and have valuable items tested before selling or buying privately. Physical metal also has to be stored and insured somewhere safe, which is a real cost that paper investments do not carry. Factor it in when you compare holding metal with other ways of saving.</p>
<h2>Bonds and taxes: tax-equivalent yield</h2>
<p>Municipal bonds and US Treasuries pay interest that is partly exempt from tax, so their headline yields are not directly comparable with CDs, corporate bonds or savings accounts. The <strong>tax-equivalent yield</strong> converts a tax-advantaged yield into the fully taxable yield that would leave you with the same income after tax. Our tax-equivalent yield calculator, which sits in our tax section, handles in-state and out-of-state municipal bonds, Treasuries' state-tax exemption and the 3.8% net investment income tax. It is the right tool when you are choosing between a muni fund and a high-yield savings account.</p>

<h2>Dividend ETFs and reinvestment</h2>
<p>Dividend funds pay out part of their return as cash, usually every quarter. Reinvesting those payments buys more shares, which pay dividends of their own, so income grows faster than the dividend rate alone. The <a href="/schd-dividend-calculator">SCHD dividend calculator</a> projects this for the Schwab U.S. Dividend Equity ETF using the price, yield and growth assumptions you enter, with or without reinvestment.</p>

<h2>Comparing investments fairly</h2>
<p>Most mistakes in comparing investments come from comparing unlike things. A few habits help:</p>
<ul>
<li><strong>Compare after tax.</strong> A 4% taxable yield and a 3% tax-free yield are not what they seem until you apply your own tax rates. The tax-equivalent yield calculator does this for bonds.</li>
<li><strong>Compare similar risk and term.</strong> A ten-year bond and a savings account carry very different risks, even at the same yield.</li>
<li><strong>Include all costs.</strong> Dealer premiums on bullion, fund expense ratios, storage and insurance all reduce what you actually keep.</li>
<li><strong>Use current prices.</strong> Yields and metal prices change. An analysis built on last month's numbers can point the wrong way.</li>
</ul>
<p>None of this requires complex software. It requires using the right inputs in a simple, transparent formula, which is what these calculators are for.</p>
<h2>Principles behind every investing calculator</h2>
<h3>Use official definitions</h3>
<p>Unit conversions come from official sources such as the US National Institute of Standards and Technology, and tax rules from the IRS. Where a figure comes from industry practice rather than law, such as the silver content of coins by denomination, we say so and link to the source.</p>
<h3>Show the assumptions</h3>
<p>Every result depends on inputs: a price, a tax bracket, a purity. We show them next to the result, so you can see what would change the answer.</p>
<h3>Remember taxes and costs</h3>
<p>Returns and values before tax and costs can mislead. In the United States, for example, the IRS treats gains on bullion and coins as gains on collectibles, which can be taxed at a higher maximum rate than gains on stocks. Dealer spreads, storage and insurance also reduce what you keep. Our pages point these out where they matter.</p>

<h2>Privacy</h2>
<p>All calculations run in your browser. Nothing you enter, including what you own or what you paid, is sent to us or stored.</p>`,
    faqs: [
      { q: 'What is a troy ounce?', a: 'A unit used for precious metals, equal to 31.1035 grams. An ordinary avoirdupois ounce is 28.3495 grams.' },
      { q: 'What is melt value?', a: 'The value of the pure metal in an item at the current spot price. Dealers usually pay less than melt for scrap, and collectible coins can be worth more.' },
      { q: 'Why do I have to enter the silver price myself?', a: 'Prices change throughout the day. Entering a current quote means the result is never based on a stale price.' },
      { q: 'Are these calculators investment advice?', a: 'No. They are educational tools that show the math. Check important decisions with a qualified professional.' },
    ],
  },
  {
    slug: 'home-calculators',
    navLabel: 'Home',
    name: 'Home, Pool and Car Calculators',
    title: 'Home Calculators: Pool, Rent and Wheel Offset',
    description: 'Free home calculators with formulas shown: pool volume and salt, prorated rent for a partial month, and wheel offset and backspacing for new car wheels.',
    intro: 'Everyday household math, done properly: how much water your pool holds, how much salt to add, what you owe for part of a month’s rent, and whether new wheels will fit your car. Each calculator shows its formula, so you can check it.',
    content: `
<h2>Household numbers that are easy to get wrong</h2>
<p>Some of the most common household calculations are also the easiest to get slightly wrong. A pool's volume is guessed instead of measured, so every chemical dose is off. A landlord and a tenant use different methods to prorate rent and both believe they are right. The calculators in this section handle these everyday jobs. Each one shows the formula it uses, explains the common variations, and lists its sources, so you can check the result and understand any difference from someone else's number.</p>

<h2>Pool care starts with volume</h2>
<p>Every pool chemical dose depends on how many gallons of water you have. Labels for chlorine, pH increaser and reducer, alkalinity increaser, stabilizer, algaecide and salt all give amounts per 10,000 gallons or similar. If you think your pool holds 15,000 gallons but it really holds 20,000, every dose is a quarter too weak.</p>
<p>The pool volume calculator handles rectangular, round, oval and kidney-shaped pools, and pools with a shallow and a deep end. It uses the exact conversion of 7.48 US gallons per cubic foot, and explains where the common shortcut multipliers such as 7.5 and 5.9 come from, and why some guides use a larger factor for racetrack-shaped "oval" above-ground pools.</p>
<div class="formula">Gallons = surface area (sq ft) × average depth (ft) × 7.48
Average depth = (shallow end + deep end) ÷ 2</div>

<h2>Saltwater pools</h2>
<p>A saltwater pool uses a salt chlorine generator to make chlorine from dissolved salt. The generator only works within a salinity range set by its manufacturer. The pool salt calculator converts the gap between your current reading and your target into pounds and bags of salt, and, if the water is too salty, works out how much water to replace instead, since salt does not evaporate.</p>
<div class="formula">Salt (lb) = gallons × 8.34 × (target ppm − current ppm) ÷ 1,000,000</div>
<h3>Safe pool chemistry</h3>
<p>Calculators help with quantities, but they do not replace testing. Test the water before and after adding chemicals, add one chemical at a time, never mix chemicals together, and follow the product label. Store pool chemicals cool, dry and apart from each other, out of reach of children. For salt chlorinators, follow the manufacturer's manual for target levels and cell care.</p>

<h2>Renting: prorated rent</h2>
<p>When a lease starts or ends in the middle of a month, rent is usually prorated: you pay only for the days you have the home. There are three common methods, which can differ by tens of dollars on the same dates:</p>
<ul>
<li><strong>Days in the month:</strong> monthly rent ÷ the number of days in that month.</li>
<li><strong>Yearly:</strong> monthly rent × 12 ÷ 365, so every day of the year costs the same.</li>
<li><strong>30-day month:</strong> monthly rent ÷ 30.</li>
</ul>
<p>The prorated rent calculator shows all three side by side, so tenants and landlords can see which method a figure uses and agree on it before money changes hands. Your lease and local law decide which method applies, and whether rent must be prorated at all when you move out.</p>

<h2>What "ppm" means</h2>
<p>Pool chemistry is measured in parts per million. One ppm is one pound of a substance in a million pounds of water. Because a US gallon of water weighs about 8.34 pounds, 10,000 gallons weighs about 83,400 pounds, so raising it by 1 ppm takes about 0.083 pounds of the active chemical. Every pool dosing formula is built on that idea, adjusted for the strength of the product you are adding.</p>
<h2>Putting rent terms in writing</h2>
<p>Most rent disputes at move-in or move-out come from assumptions that were never written down. A short written note covering the first and last day of the tenancy, the prorating method, which fees are prorated, and the notice period for leaving avoids most of them. Keep receipts for every payment, including the prorated first month.</p>
<h2>Measuring tips</h2>
<p>Good results start with good measurements. For a pool, measure the water surface, not the outside of the coping or deck, and measure water depth rather than wall height. For sloping bottoms, measure at the shallow end, the deep end and, if the slope changes, points in between. For rent, count the move-in or move-out day as a day of occupancy unless your lease says otherwise, and check the number of days in the actual month and year: February has 29 days in a leap year.</p>

<h2>Keeping records</h2>
<p>A simple log makes household math easier next time. For a pool, note the volume once you have measured it, and record each test result and chemical addition with the date. Patterns such as salt slowly dropping after heavy rain or pH rising after refills become obvious, and you dose less by guesswork. For a rental, keep the lease, every receipt and photos of the unit at move-in and move-out. If a question comes up later about a prorated charge or a deposit deduction, the paperwork settles it quickly.</p>
<h2>Cars: wheel offset</h2>
<p>New wheels change more than looks. A different width or offset moves the wheel in toward the suspension or out toward the fender, and a few millimeters can decide whether it rubs. The <a href="/wheel-offset-calculator">wheel offset calculator</a> compares your current wheel with the one you are considering, converts offset in millimeters to backspacing in inches, and shows how far each edge moves. Confirm fitment for your exact vehicle with the wheel retailer before you buy.</p>

<h2>Lighting: recessed light layouts</h2>
<p>Recessed lights are hard to move once the holes are cut, so the layout is worth planning on paper. The <a href="/recessed-lighting-calculator">recessed lighting calculator</a> spaces lights using the common ceiling-height ÷ 2 rule, shows how far the outer row sits from the walls, and checks the total lumens against recommended footcandle ranges for each type of room, so you can see whether to choose brighter fixtures, dimmer ones or a different count.</p>

<h2>Related calculators</h2>
<p>Planning a project around the house? The construction section covers cubic yards of mulch or soil, gravel and stone for paths and bases, concrete slabs, roof pitch and lumber in board feet. Our property tax calculator estimates the tax on a home from its assessed value and your local rate.</p>
<p>All calculations run in your browser. Nothing you enter is sent to us or stored.</p>`,
    faqs: [
      { q: 'How do I find out how many gallons my pool holds?', a: 'Multiply the surface area in square feet by the average depth in feet, then by 7.48. Our pool volume calculator does this for common pool shapes.' },
      { q: 'How much salt does a saltwater pool need?', a: 'Pounds of salt = gallons × 8.34 × (target ppm − current ppm) ÷ 1,000,000. Many salt chlorinators target about 3,200 ppm; check your manual.' },
      { q: 'How is prorated rent calculated?', a: 'Usually monthly rent ÷ days in the month × days occupied. Some leases use rent × 12 ÷ 365 or a 30-day month instead.' },
      { q: 'Do you store what I enter?', a: 'No. All calculations run in your browser and nothing is sent to us.' },
    ],
  },
];
