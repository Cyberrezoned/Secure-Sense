import type { Course } from '../types';

// All sales, farm and market figures in this course are made up for practice.
export const dataScience: Course = {
  slug: 'data-science-and-analytics-with-ai',
  title: 'Introduction to Data Science and Data Analytics with AI',
  tagline: 'Turn raw data into answers with spreadsheets, SQL, Python and an AI assistant you check.',
  summary: 'A self-paced beginner course covering how to frame questions, work with spreadsheets, query with SQL, analyse with Python, read statistics, build clear charts, use AI as an assistant and make a first prediction.',
  level: 'Beginner',
  audience: 'Students, graduates, working people and business owners who want to make decisions with data.',
  prerequisites: ['Comfort using a computer and a web browser', 'Basic arithmetic and percentages', 'A laptop is strongly recommended for the spreadsheet, SQL and Python practice', 'No programming experience needed'],
  outcomes: [
    'Turn a vague concern into a question that data can answer',
    'Organise, clean and summarise data in a spreadsheet',
    'Write SQL to filter, group and join tables',
    'Load, clean, analyse and chart data with Python and pandas',
    'Use averages, spread, correlation and sampling without overclaiming',
    'Use an AI assistant to speed up analysis while checking its work and protecting data',
  ],
  modules: [
    {
      slug: 'getting-started',
      title: 'Getting started with data',
      summary: 'The roles, the workflow and the questions that make analysis useful.',
      lessons: [
        {
          slug: 'data-science-and-data-analytics',
          title: 'Data science and data analytics',
          minutes: 12,
          body: `Both turn data into something a person can act on. They overlap, and job titles are used loosely.

## Data analytics
Analytics mostly asks what happened and why. Which products sold most last quarter? Where do deliveries run late? The usual tools are spreadsheets, SQL, dashboards and clear writing.

## Data science
Data science often adds prediction and experimentation. How much stock will we need next month? Which customers may stop buying? It uses programming, statistics and machine learning as well as the analytics tools.

## Four kinds of question
- Descriptive: what happened?
- Diagnostic: why did it happen?
- Predictive: what is likely to happen?
- Prescriptive: what should we do?

Each step is harder and needs more evidence than the one before. Most organisations get a great deal of value from answering the first two well.

## Roles you may hear about
A data analyst answers business questions. A data scientist builds models and tests ideas. A data engineer moves and stores data reliably. In a small team one person may do parts of all three.

> You do not need to choose a title now. Start by answering one real question carefully.`,
          activity: 'Think of a shop, school or club you know. Write one descriptive, one diagnostic and one predictive question about it.',
          takeaways: ['Analytics explains what happened and why; data science often adds prediction.', 'Harder questions need stronger evidence.', 'Roles overlap, especially in small teams.'],
        },
        {
          slug: 'asking-good-questions',
          title: 'Asking good questions',
          minutes: 12,
          body: `A clear question saves more time than any tool.

## From worry to question
"Sales are bad" is a worry. "Did revenue from maize at each market fall between January and March, compared with the same months last year?" is a question. It names what is measured, for whom, over what period and compared with what.

## Check before you start
- Who will use the answer, and what decision will it change?
- What exactly is being measured? Does "customer" mean a person, an account or an order?
- What period and place?
- Compared with what?
- What answer would make you act differently?

## Measures
A metric is a number you track, such as weekly revenue. Define it in one sentence so two people calculate it the same way. Say whether revenue includes discounts, returns and delivery fees.

## Avoid vanity numbers
Total downloads only ever goes up and rarely guides a decision. The share of new users still active after a month tells you more.

## Write it down
Keep a short brief: the question, the decision, the definitions, the data needed and the date it is due. Show it to the person who asked before you analyse anything.`,
          activity: 'Rewrite "customers are unhappy" as a measurable question with a definition, a period and a comparison.',
          takeaways: ['Say what is measured, for whom, when and compared with what.', 'Define every metric.', 'Agree the question before analysing.'],
        },
        {
          slug: 'the-data-workflow',
          title: 'The data workflow',
          minutes: 10,
          body: `Most projects follow the same loop.

## Seven steps
1. Ask: agree the question.
2. Collect: find or gather the data.
3. Clean: fix errors and inconsistencies.
4. Explore: look at distributions, groups and oddities.
5. Analyse or model: answer the question.
6. Communicate: say what you found and how sure you are.
7. Act and check: see what happens after the decision.

You will often go back a step. Finding that half the dates are missing may change the question.

## Where data comes from
- Business records: sales, stock, attendance.
- Surveys and forms.
- Sensors and phones.
- Public sources, such as the National Bureau of Statistics in Nigeria and the World Bank.

## Before you use a dataset
Ask who collected it, how, when and why. Check whether you are allowed to use it. Look for who or what is left out. A survey done only online misses people who are not online.

## Keep it repeatable
Never overwrite the original file. Save raw data separately and record each change, so you or a colleague can run the same steps again.`,
          activity: 'Find one public dataset. Note who collected it, when, how, what is missing and what you are permitted to do with it.',
          takeaways: ['The workflow is a loop, not a straight line.', 'Know the source and its gaps.', 'Keep raw data untouched.'],
        },
      ],
      quiz: [
        { q: '"What is likely to happen next month?" is which kind of question?', options: ['Descriptive', 'Diagnostic', 'Predictive', 'Clerical'], answer: 2, why: 'It asks about a future outcome.' },
        { q: 'Which is the best defined question?', options: ['Are we doing well?', 'How did weekly maize revenue at each market change from January to March?', 'Why is business bad?', 'Show me all the data'], answer: 1, why: 'It names the measure, groups and period.' },
        { q: 'Why keep the raw data file unchanged?', options: ['So your steps can be checked and repeated', 'Because computers cannot edit it', 'To make files larger', 'To hide errors'], answer: 0, why: 'You can always return to the original and rerun your work.' },
        { q: 'A survey shared only on social media will most likely:', options: ['Represent everyone', 'Miss people who do not use that platform', 'Contain no errors', 'Prove cause and effect'], answer: 1, why: 'Who can respond shapes what you can conclude.' },
      ],
    },
    {
      slug: 'spreadsheets',
      title: 'Spreadsheets',
      summary: 'Organise, calculate, summarise and clean in the tool most workplaces already use.',
      lessons: [
        {
          slug: 'organising-data',
          title: 'Organising data properly',
          minutes: 14,
          body: `A well organised sheet makes everything after it easier.

## Tidy rules
- One row for each record, such as one sale.
- One column for each field, such as market or price.
- One header row with clear, unique names.
- One value in each cell. Do not write "50 kg" where 50 will do; put the unit in the header.
- No blank rows, merged cells or totals inside the data.

## Practice data
Type this into a new sheet, starting in cell A1. The figures are made up.

~~~
date        market   product  quantity_kg  price_per_kg
2026-01-05  Mile 12  Maize    500          620
2026-01-05  Bodija   Maize    320          600
2026-01-06  Mile 12  Rice     200          1450
2026-01-12  Bodija   Rice     150          1400
2026-01-12  Mile 12  Maize    450          640
2026-01-19  Bodija   Maize    300          610
~~~

## Types matter
Dates should be real dates and numbers real numbers. A number stored as text is often aligned to the left and left out of totals without warning.

## Helpful features
Freeze the header row, turn on filters and use data validation to limit a column to a list, such as your market names. Validation stops many errors before they happen.`,
          activity: 'Enter the practice data, add a filter, freeze the header and add validation so the market column accepts only your two markets.',
          takeaways: ['One record per row, one field per column.', 'Check that numbers and dates are the right type.', 'Prevent errors with validation.'],
        },
        {
          slug: 'formulas-and-pivot-tables',
          title: 'Formulas and pivot tables',
          minutes: 18,
          body: `Use the practice data from the previous lesson, with headers in row 1.

## A calculated column
In F1 type revenue. In F2 enter this and fill it down.

~~~
=D2*E2
~~~

## Summaries with conditions
~~~
=SUM(F2:F7)
=SUMIFS(F2:F7, B2:B7, "Mile 12")
=AVERAGEIFS(E2:E7, C2:C7, "Maize")
=COUNTIFS(B2:B7, "Bodija")
~~~

The first adds all revenue. The second adds revenue only for Mile 12. The third averages maize prices. The fourth counts Bodija records.

## Fixed references
A dollar sign keeps a reference still when you copy a formula. $F$2 never moves; $B2 keeps the column but lets the row change.

## Pivot tables
Select the data and insert a pivot table. Put market in rows, product in columns and sum of revenue in values. You now have a cross-table without writing a formula.

## Check your totals
The pivot total should match your SUM. When they differ, look for rows outside the selected range or numbers stored as text.

> A weighted average price is total revenue divided by total quantity. It differs from the simple average of the price column when quantities differ.`,
          activity: 'Calculate total revenue by market with SUMIFS and again with a pivot table. Confirm they match, then compute the weighted average maize price.',
          takeaways: ['SUMIFS, AVERAGEIFS and COUNTIFS summarise by condition.', 'Pivot tables cross-summarise quickly.', 'Always reconcile totals.'],
        },
        {
          slug: 'cleaning-in-a-spreadsheet',
          title: 'Cleaning in a spreadsheet',
          minutes: 14,
          body: `Work on a copy of the raw sheet.

## Text problems
~~~
=TRIM(B2)
=PROPER(TRIM(B2))
~~~

TRIM removes extra spaces. PROPER capitalises each word, so "mile 12 " becomes "Mile 12". Check the result: PROPER can spoil abbreviations such as NGO.

## Duplicates
Use the remove duplicates feature, choosing the columns that together identify a record. Two sales with the same date and market may both be real, so choose carefully.

## Missing values
Filter for blanks. Decide whether to find the true value, leave it empty, or exclude the row from a particular calculation. Do not type zero for unknown: zero means none.

## Odd values
Sort each numeric column and look at both ends. Use conditional formatting to highlight values far outside the normal range, then investigate them.

## Keep a log
Add a sheet listing each change: what, why, how many rows and who did it. This small habit lets people trust your numbers.`,
          activity: 'Make a messy copy of the practice data with extra spaces, a duplicate and a blank. Clean it and write the change log.',
          takeaways: ['TRIM and PROPER fix common text issues.', 'Unknown is not zero.', 'Record every change.'],
        },
      ],
      quiz: [
        { q: 'Which layout is tidy?', options: ['Totals mixed between data rows', 'One row per record and one column per field', 'Merged cells for headings inside data', 'Units typed next to every number'], answer: 1, why: 'Tools can filter and summarise a consistent table.' },
        { q: 'What does SUMIFS do?', options: ['Adds values that meet conditions', 'Counts all cells', 'Sorts text', 'Draws a chart'], answer: 0, why: 'It sums only rows matching the criteria.' },
        { q: 'A price is unknown. What should you enter?', options: ['0', 'Leave it empty or mark it missing', 'The largest price', 'Any guess'], answer: 1, why: 'Zero would be treated as a real value and distort results.' },
        { q: 'What does TRIM remove?', options: ['Duplicate rows', 'Extra spaces', 'Negative numbers', 'Formulas'], answer: 1, why: 'Stray spaces make identical names look different.' },
      ],
    },
    {
      slug: 'sql',
      title: 'SQL',
      summary: 'Ask a database for exactly the rows and summaries you need.',
      lessons: [
        {
          slug: 'selecting-and-filtering',
          title: 'Selecting and filtering',
          minutes: 18,
          body: `SQL is the common language for asking questions of databases. You can practise in a free browser-based SQLite playground.

## Make a practice table
~~~
CREATE TABLE sales (date TEXT, market TEXT, product TEXT, quantity_kg INTEGER, price_per_kg INTEGER);
INSERT INTO sales VALUES
 ('2026-01-05','Mile 12','Maize',500,620),
 ('2026-01-05','Bodija','Maize',320,600),
 ('2026-01-06','Mile 12','Rice',200,1450),
 ('2026-01-12','Bodija','Rice',150,1400),
 ('2026-01-12','Mile 12','Maize',450,640),
 ('2026-01-19','Bodija','Maize',300,610);
~~~

## Choose columns and rows
~~~
SELECT date, market, quantity_kg
FROM sales
WHERE product = 'Maize' AND quantity_kg >= 400
ORDER BY quantity_kg DESC;
~~~

SELECT names the columns, FROM the table, WHERE the condition and ORDER BY the sorting.

## Useful conditions
- Comparison: =, <>, >, >=.
- Combine: AND, OR, with brackets to make the meaning clear.
- A list: market IN ('Bodija', 'Mile 12').
- A pattern: product LIKE 'Ma%'.
- Missing values: column IS NULL. Writing = NULL does not work.

## Be careful
Add LIMIT 10 when looking at an unfamiliar table. In real systems, use read-only access for analysis so a mistake cannot change data.`,
          activity: 'Write queries for all rice sales, and for Bodija sales above 200 kg sorted by date.',
          takeaways: ['SELECT, FROM, WHERE and ORDER BY form the basic query.', 'Use IS NULL for missing values.', 'Analyse with read-only access.'],
        },
        {
          slug: 'grouping-and-summarising',
          title: 'Grouping and summarising',
          minutes: 18,
          body: `Using the sales table, summarise many rows into a few.

## Group by market
~~~
SELECT market,
       COUNT(*) AS sales_count,
       SUM(quantity_kg) AS total_kg,
       SUM(quantity_kg * price_per_kg) AS revenue
FROM sales
GROUP BY market
ORDER BY revenue DESC;
~~~

## Filter groups
~~~
SELECT product, SUM(quantity_kg) AS total_kg
FROM sales
GROUP BY product
HAVING SUM(quantity_kg) > 500;
~~~

WHERE filters rows before grouping. HAVING filters groups afterwards.

## Weighted price
~~~
SELECT product,
       1.0 * SUM(quantity_kg * price_per_kg) / SUM(quantity_kg) AS price_per_kg
FROM sales
GROUP BY product;
~~~

Multiplying by 1.0 avoids whole-number division, which would drop the decimal part in many databases.

## Missing values in totals
SUM and AVG skip missing values, and COUNT(column) counts only filled ones while COUNT(*) counts every row. Compare the two to see how much is missing.`,
          activity: 'Find revenue by product and market together, then keep only combinations above 300,000.',
          takeaways: ['GROUP BY creates one row per group.', 'WHERE filters rows; HAVING filters groups.', 'Watch whole-number division and missing values.'],
        },
        {
          slug: 'joining-tables',
          title: 'Joining tables',
          minutes: 16,
          body: `Databases split information into tables to avoid repeating it. A join puts it back together.

## Add a second table
~~~
CREATE TABLE markets (market TEXT, state TEXT);
INSERT INTO markets VALUES ('Mile 12','Lagos'), ('Bodija','Oyo');
~~~

## Join on the shared column
~~~
SELECT m.state, SUM(s.quantity_kg * s.price_per_kg) AS revenue
FROM sales AS s
JOIN markets AS m ON m.market = s.market
GROUP BY m.state;
~~~

## Kinds of join
- JOIN (inner): only rows that match in both tables.
- LEFT JOIN: every row from the left table, with empty values where there is no match.

## The two classic mistakes
Lost rows: a spelling difference means an inner join silently drops sales. Check with a left join for rows where the market table side is NULL.

Multiplied rows: if the markets table lists Bodija twice, each Bodija sale appears twice and revenue is inflated. Compare the row count and total before and after every join.

## Keys
A key is a column that identifies a record. Joining on a stable identifier is safer than joining on names typed by hand.`,
          activity: 'Insert a sale for a market that is not in the markets table. Run an inner join and a left join and explain the difference.',
          takeaways: ['Joins combine tables through shared keys.', 'Inner joins can lose rows; duplicates can multiply them.', 'Check counts and totals after joining.'],
        },
      ],
      quiz: [
        { q: 'Which clause filters rows before grouping?', options: ['HAVING', 'WHERE', 'ORDER BY', 'SELECT'], answer: 1, why: 'WHERE applies to individual rows.' },
        { q: 'How do you test for a missing value?', options: ['= NULL', 'IS NULL', '== empty', 'HAVING 0'], answer: 1, why: 'NULL is not equal to anything, so IS NULL is required.' },
        { q: 'A LEFT JOIN returns:', options: ['Only matching rows', 'All rows from the left table, matched where possible', 'All rows from the right table only', 'No rows'], answer: 1, why: 'Unmatched right-side values appear empty.' },
        { q: 'Revenue doubles after a join. A likely cause is:', options: ['Duplicate keys in the joined table', 'Using ORDER BY', 'Too few columns', 'A lower price'], answer: 0, why: 'Each row matched more than once.' },
      ],
    },
    {
      slug: 'python',
      title: 'Analysis with Python',
      summary: 'Load, clean, analyse and chart data in a notebook with pandas.',
      lessons: [
        {
          slug: 'first-notebook-with-pandas',
          title: 'Your first notebook with pandas',
          minutes: 20,
          body: `Open Google Colab and create a notebook. pandas is already installed there.

## Load data
This cell includes a small, deliberately messy dataset, so you do not need to upload anything. The figures are made up.

~~~
import io
import pandas as pd

csv = """date,market,product,quantity_kg,price_per_kg
2026-01-05,Mile 12,Maize,500,620
2026-01-05,Bodija,Maize,320,600
2026-01-06,Mile 12,Rice,200,1450
2026-01-12,Bodija,Rice,150,1400
2026-01-12,Mile 12,Maize,450,640
2026-01-19,Bodija,Maize,,610
2026-01-19,mile 12 ,Maize,480,650
2026-01-19,mile 12 ,Maize,480,650
"""

sales = pd.read_csv(io.StringIO(csv))
sales.head()
~~~

## Look before you work
~~~
print(sales.shape)
sales.info()
print(sales.isna().sum())
print(sales["market"].unique())
~~~

shape gives rows and columns. info shows types and filled counts. isna().sum() counts missing values. unique reveals spelling differences.

## DataFrames
The table is a DataFrame and each column is a Series. sales["market"] picks a column. sales[sales["product"] == "Rice"] picks matching rows.

To load your own file later, upload it to Colab and use pd.read_csv with its name. Do not upload personal or confidential data without permission.`,
          activity: 'Run both cells and write down three problems you can see in the data before fixing anything.',
          takeaways: ['read_csv loads tabular data.', 'Inspect shape, types, missing values and unique values first.', 'Be careful what you upload.'],
        },
        {
          slug: 'cleaning-with-pandas',
          title: 'Cleaning with pandas',
          minutes: 18,
          body: `Continue in the same notebook.

## Clean step by step
~~~
clean = sales.copy()
clean["date"] = pd.to_datetime(clean["date"])
clean["market"] = clean["market"].str.strip().str.title()
clean = clean.drop_duplicates()
clean = clean.dropna(subset=["quantity_kg"])
clean["revenue"] = clean["quantity_kg"] * clean["price_per_kg"]

print(len(sales), "rows before,", len(clean), "rows after")
clean
~~~

## What each line does
1. copy keeps the original untouched.
2. to_datetime turns text into real dates.
3. strip and title make "mile 12 " match "Mile 12".
4. drop_duplicates removes rows that are identical in every column.
5. dropna removes the row with no quantity.
6. A new column calculates revenue.

## These are decisions
Dropping a row with a missing quantity is reasonable for a revenue total, but you should report it. Two identical rows might be two real sales; here we assume an entry error, and you should say so.

## Check your work
Count rows before and after each step. If a step removes far more than expected, stop and look.`,
          activity: 'Add the cleaning cell, then write two sentences explaining each decision that removed a row.',
          takeaways: ['Clean a copy, not the original.', 'Standardise text before removing duplicates.', 'Report what you removed and why.'],
        },
        {
          slug: 'analysing-and-charting',
          title: 'Analysing and charting',
          minutes: 20,
          body: `Using the cleaned table, answer questions.

## Group and summarise
~~~
by_market = clean.groupby("market")["revenue"].sum().sort_values(ascending=False)
print(by_market)

summary = clean.groupby("product").agg(
    total_kg=("quantity_kg", "sum"),
    revenue=("revenue", "sum"),
)
summary["price_per_kg"] = summary["revenue"] / summary["total_kg"]
print(summary)
~~~

## Chart it
~~~
import matplotlib.pyplot as plt

by_market.plot(kind="bar", title="Revenue by market (practice data)")
plt.ylabel("Revenue in naira")
plt.xlabel("")
plt.xticks(rotation=0)
plt.tight_layout()
plt.show()
~~~

## Read the result honestly
With six clean rows you can describe these records. You cannot conclude that one market is generally better. Say what the data covers and what it does not.

## Over time
For dated data, clean.set_index("date")["revenue"].resample("W").sum() gives weekly totals. Check for weeks with no records before calling something a fall.`,
          activity: 'Chart total quantity by product, then write a three-sentence finding that includes one limitation.',
          takeaways: ['groupby and agg summarise by category.', 'Label charts and units.', 'State what your data cannot show.'],
        },
      ],
      quiz: [
        { q: 'What does sales.isna().sum() show?', options: ['Total revenue', 'Missing values in each column', 'Duplicate rows', 'Column names only'], answer: 1, why: 'It counts empty values per column.' },
        { q: 'Why call str.strip() on market names?', options: ['To delete the column', 'To remove surrounding spaces so names match', 'To sort them', 'To convert to numbers'], answer: 1, why: 'Extra spaces create false categories.' },
        { q: 'Which method totals revenue for each market?', options: ['groupby then sum', 'dropna', 'head', 'to_datetime'], answer: 0, why: 'Grouping splits rows by market before adding.' },
        { q: 'With only a handful of records you should:', options: ['Claim a general trend', 'Describe them and state the limits', 'Delete outliers until a pattern appears', 'Hide the row count'], answer: 1, why: 'Small samples cannot support broad conclusions.' },
      ],
    },
    {
      slug: 'statistics-and-communication',
      title: 'Statistics and communication',
      summary: 'Describe data, avoid false conclusions and show results clearly.',
      lessons: [
        {
          slug: 'describing-data',
          title: 'Describing data',
          minutes: 15,
          body: `## Centre
- Mean: the total divided by the count.
- Median: the middle value when sorted.
- Mode: the most frequent value.

Take monthly incomes of 60, 70, 75, 80 and 700 thousand. The mean is 197 thousand, but the median is 75 thousand. One large value pulls the mean far from what is typical. For skewed data, report the median.

## Spread
- Range: largest minus smallest.
- Quartiles: the values that split sorted data into four parts. The middle half is the interquartile range.
- Standard deviation: roughly how far values usually sit from the mean.

Two markets can have the same average price while one swings far more than the other. The spread is often the important part.

## Percentages
A rise from 10 to 15 percent is 5 percentage points, and a 50 percent increase. Say which you mean. Always give the base: "50 percent" of 4 people is 2 people.

## Look at the shape
A histogram shows where values cluster and whether there are two groups hiding in one average. In pandas, describe() gives the count, mean, spread and quartiles at once.`,
          activity: 'For the values 12, 14, 14, 15, 90, calculate the mean and median and say which you would report and why.',
          takeaways: ['The median resists extreme values.', 'Report spread as well as centre.', 'Give the base behind every percentage.'],
        },
        {
          slug: 'correlation-sampling-and-uncertainty',
          title: 'Correlation, sampling and uncertainty',
          minutes: 16,
          body: `## Correlation
Correlation measures how two numbers move together, from -1 to 1. Near zero means no straight-line relationship, though another shape may exist.

## Not causation
Ice cream sales and swimming accidents may rise together because both rise in hot weather. A third factor is called a confounder. The direction can also run the other way, or the match can be chance.

## Finding causes
A randomised experiment gives stronger evidence: assign people by chance to two versions, such as two message wordings, and compare. Decide the measure and the size of the test before you look.

## Sampling
You usually see only part of the whole. A random sample is far more reliable than whoever is easiest to reach. A large biased sample is still biased.

## Uncertainty
Another sample would give a slightly different answer. A confidence interval expresses that range. Smaller samples give wider ranges.

## Traps
- Checking many things until something looks significant.
- Stopping a test the moment it favours you.
- Ignoring those who dropped out, known as survivorship bias.`,
          activity: 'A study finds that people who use a savings app save more. Give two explanations other than "the app causes saving".',
          takeaways: ['Correlation alone does not show cause.', 'Random sampling and experiments give stronger evidence.', 'Say how uncertain you are.'],
        },
        {
          slug: 'charts-dashboards-and-stories',
          title: 'Charts, dashboards and stories',
          minutes: 16,
          body: `## Choose by purpose
- Compare categories: bar chart.
- Change over time: line chart.
- Relationship between two numbers: scatter plot.
- Distribution: histogram.
- Exact values: a small table.

Pie charts become hard to read beyond a few slices.

## Be honest
Start bar charts at zero, because length shows size. Label axes and units. Use the same scale when comparing charts. Show the period and the source.

## Be readable
Sort bars. Use colour to point at something, not to decorate. Do not rely on colour alone, since some readers cannot tell certain colours apart.

## Dashboards
A dashboard answers a few repeated questions. Put the most important number first, show it against a target or past period, and say when the data was updated. Tools include spreadsheets, Looker Studio and Power BI.

## Tell what it means
Structure a short report as: the answer, the evidence, how sure you are, what you recommend, and what to check next. Lead with the answer. Your reader may stop after the first lines.`,
          activity: 'Turn your market analysis into one chart and a five-line summary beginning with the answer.',
          takeaways: ['Pick the chart that fits the question.', 'Honest axes and clear labels build trust.', 'Lead with the answer and state confidence.'],
        },
      ],
      quiz: [
        { q: 'Incomes include one extremely high value. Which best shows the typical income?', options: ['Mean', 'Median', 'Maximum', 'Range'], answer: 1, why: 'The median is not pulled by extreme values.' },
        { q: 'Two measures rise together. What follows?', options: ['One definitely causes the other', 'They are related in the data, and cause needs more evidence', 'There can be no third factor', 'The data is wrong'], answer: 1, why: 'Confounders, reverse direction or chance may explain it.' },
        { q: 'Which chart best shows change over time?', options: ['Line chart', 'Pie chart', 'Single number', 'Word cloud'], answer: 0, why: 'A line shows direction and pace across time.' },
        { q: 'A bar chart’s value axis should usually start at:', options: ['The smallest value', 'Zero', 'Any convenient number', 'The average'], answer: 1, why: 'Bar length represents size.' },
      ],
    },
    {
      slug: 'ai-and-prediction',
      title: 'AI, prediction and responsibility',
      summary: 'Work with an AI assistant, make a first prediction and use data fairly.',
      lessons: [
        {
          slug: 'analysing-with-an-ai-assistant',
          title: 'Analysing with an AI assistant',
          minutes: 18,
          body: `An AI assistant can draft formulas and code, explain errors, suggest checks and help word findings. It can also be wrong while sounding sure.

## Give it what it needs
Describe the columns, types, a few made-up example rows, your question and the tool you use.

"I use pandas. Columns: date (datetime), market (text), quantity_kg (number), price_per_kg (number). Give code for weekly weighted average price by market. Explain each line and say how missing values are handled."

## Protect data
Do not paste customer, staff or confidential records into a tool you are not authorised to use. Share structure and made-up rows. Check your organisation's rules first.

## Verify
1. Read the code before running it.
2. Test it on a tiny table where you already know the answer.
3. Reconcile totals with a second method.
4. Check that filters, joins and groups mean what you intended.
5. Never accept a number it states without running the calculation.

## Ask it to challenge you
"List reasons this conclusion could be wrong." "What data would change your answer?"

## You remain responsible
If you cannot explain how a figure was produced, do not present it.`,
          activity: 'Ask an assistant for the weighted price code, test it on three rows you calculate by hand, and record any differences.',
          takeaways: ['Describe structure, not sensitive records.', 'Test AI code on data with known answers.', 'Only report what you can explain.'],
        },
        {
          slug: 'your-first-prediction',
          title: 'Your first prediction',
          minutes: 20,
          body: `Linear regression fits a straight line through points. Here it relates farm size to bags harvested, using made-up figures.

~~~
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

hectares = np.array([1, 2, 3, 4, 5, 6, 7, 8]).reshape(-1, 1)
bags = np.array([22, 41, 63, 79, 104, 118, 142, 160])

model = LinearRegression()
model.fit(hectares[:6], bags[:6])

predicted = model.predict(hectares[6:])
print("Predicted:", predicted.round(1))
print("Actual:", bags[6:])
print("Typical error in bags:", mean_absolute_error(bags[6:], predicted))
print("Extra bags per hectare:", model.coef_[0].round(1))
~~~

## What happened
The model learned from six farms and was tested on two it had not seen. The coefficient is the estimated change in bags for one more hectare.

## Limits
- Two test points tell you very little.
- Soil, rain, seed and care are missing.
- Predicting a 100-hectare farm would go far outside the data, which is called extrapolation.
- A relationship here does not show that adding land alone raises yield per hectare.

For a deeper look at training, testing and measuring models, take the Introduction to AI course.`,
          activity: 'Run the code, change one training value to something extreme and describe how the predictions change.',
          takeaways: ['Fit on some data and test on data held back.', 'Report typical error in real units.', 'Do not predict far outside what you observed.'],
        },
        {
          slug: 'responsible-data-and-careers',
          title: 'Using data responsibly and next steps',
          minutes: 14,
          body: `## Personal data
In Nigeria, the Data Protection Act 2023 sets duties for handling personal information. Collect what you need, state why, secure it, limit access and delete it when it is no longer needed. Removing names does not always make people unidentifiable.

## Fairness
Ask who is missing from the data and who could be disadvantaged by a decision. Report results for groups that matter, not only the overall figure.

## Integrity
Do not remove inconvenient results, change definitions after seeing the answer or present a guess as a finding. Say what you do not know.

## Where to go next
- Analyst path: deeper SQL, spreadsheets, a dashboard tool, statistics and writing.
- Scientist path: Python, statistics, machine learning and experiments.
- Engineer path: databases, pipelines, cloud and reliability.

## Build a portfolio
Two or three finished projects are enough to start. For each: the question, the source and permission, your cleaning decisions, the analysis, the finding, its limits and what you would do next. Use public or made-up data, never an employer's data without permission.`,
          activity: 'Plan your portfolio project: choose a public dataset and write the question, the decision it informs and one ethical risk.',
          takeaways: ['Handle personal data lawfully and minimally.', 'Report honestly, including limits.', 'A few well explained projects make a strong start.'],
        },
      ],
      quiz: [
        { q: 'What is safest to share with an unapproved AI tool?', options: ['The full customer list', 'Column names and made-up example rows', 'Staff salaries', 'Login details'], answer: 1, why: 'It gets the structure without real personal or confidential data.' },
        { q: 'How should you check AI-written analysis code?', options: ['Trust it if it runs', 'Test it on data where you know the answer', 'Make it longer', 'Run it twice'], answer: 1, why: 'Running without error does not mean it is correct.' },
        { q: 'Predicting far beyond the range of your data is called:', options: ['Extrapolation', 'Grouping', 'Joining', 'Cleaning'], answer: 0, why: 'The relationship may not hold outside what was observed.' },
        { q: 'A result contradicts what your manager hoped. You should:', options: ['Delete it', 'Report it clearly with its limits', 'Change the definition until it agrees', 'Hide the source'], answer: 1, why: 'Honest reporting is what makes analysis useful.' },
      ],
    },
  ],
  project: {
    title: 'Answer a real question with data',
    brief: 'Choose a question about a public or made-up dataset, or data you have permission to use. Clean it, analyse it with at least two of spreadsheets, SQL and Python, and communicate the answer.',
    deliverables: ['A short brief: question, decision, definitions and data source', 'Your spreadsheet, queries or notebook, with a log of cleaning decisions', 'One page of findings with no more than three charts, a recommendation and limitations', 'A note on how you used AI and how you checked it'],
    checks: ['The question is specific and the metrics are defined', 'Cleaning steps are recorded and repeatable', 'Totals reconcile and joins have been checked', 'Charts are labelled and honest', 'Conclusions do not claim more than the data supports, and personal data is protected'],
  },
};
