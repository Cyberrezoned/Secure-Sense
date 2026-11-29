import type { Course } from '../types';

export const advancedData: Course = {
  slug: 'advanced-data-analytics-with-ai',
  title: 'Advanced Data Analytics with AI',
  tagline: 'Answer harder business questions with advanced SQL, statistics, machine learning and AI assistants.',
  summary: 'The next stage after Introduction to Data Science and Data Analytics with AI: window functions and data modelling, hypothesis tests and A/B tests, regression, classification and forecasting, and using AI assistants safely in real analysis work.',
  level: 'Advanced',
  audience: 'Learners who finished the introductory data course and analysts who want to go further.',
  prerequisites: ['Introduction to Data Science and Data Analytics with AI completed', 'Comfort with SQL SELECT, GROUP BY and JOIN', 'Python with pandas in a notebook (Google Colab is fine)'],
  requires: 'data-science-and-analytics-with-ai',
  outcomes: [
    'Write window functions and common table expressions for analysis',
    'Model data in fact and dimension tables for reporting',
    'Run and interpret hypothesis tests and A/B tests correctly',
    'Build and evaluate regression, classification and forecasting models',
    'Use AI assistants to speed up analysis while checking their work',
    'Design metrics and present findings that lead to decisions',
  ],
  modules: [
    {
      slug: 'advanced-sql',
      title: 'Advanced SQL',
      summary: 'Window functions, readable queries and data models.',
      lessons: [
        {
          slug: 'window-functions',
          title: 'Window functions',
          minutes: 15,
          body: `Window functions calculate across related rows without collapsing them, as GROUP BY does. They answer questions such as running totals, rankings and changes from the previous period.

## Running total and ranking
~~~
SELECT
  delivery_date,
  depot,
  crates,
  SUM(crates) OVER (PARTITION BY depot ORDER BY delivery_date) AS running_crates,
  RANK() OVER (PARTITION BY delivery_date ORDER BY crates DESC) AS rank_that_day
FROM deliveries;
~~~

- PARTITION BY splits rows into groups, like GROUP BY, but keeps every row.
- ORDER BY inside OVER sets the order for running calculations.

## Comparing with the previous row
~~~
SELECT
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) AS last_month,
  ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
        / LAG(revenue) OVER (ORDER BY month), 1) AS pct_change
FROM monthly_revenue;
~~~

## Moving averages
~~~
AVG(crates) OVER (ORDER BY delivery_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)
~~~
gives a 7-day moving average that smooths daily noise.

## Other useful functions
ROW_NUMBER for picking the latest record per customer, NTILE for splitting into quartiles, and FIRST_VALUE for comparing with the start of a period.`,
          activity: 'Using a sample sales or delivery table, write queries for a running total per region, the top three products per month, and month-on-month percentage change.',
          takeaways: ['Window functions calculate across rows without collapsing them.', 'LAG and LEAD compare with previous and next rows.', 'Moving averages smooth noisy daily data.'],
        },
        {
          slug: 'ctes-and-query-structure',
          title: 'CTEs and readable queries',
          minutes: 12,
          body: `Analysis queries grow long. Common table expressions (CTEs) break them into named steps that read top to bottom.

## A query in steps
~~~
WITH completed AS (
  SELECT learner_id, course, MIN(completed_at) AS finished_at
  FROM lesson_events
  WHERE event = 'course_completed'
  GROUP BY learner_id, course
),
enrolled AS (
  SELECT learner_id, course, MIN(created_at) AS started_at
  FROM enrolments
  GROUP BY learner_id, course
)
SELECT
  e.course,
  COUNT(*) AS learners,
  COUNT(c.learner_id) AS finished,
  ROUND(100.0 * COUNT(c.learner_id) / COUNT(*), 1) AS completion_rate
FROM enrolled e
LEFT JOIN completed c USING (learner_id, course)
GROUP BY e.course
ORDER BY completion_rate DESC;
~~~

## Habits for trustworthy queries
- Name each step for what it means, not how it works.
- Check row counts after each step to catch duplicate rows from joins.
- Use LEFT JOIN when you need to keep rows that have no match, as above.
- Be explicit about time zones and date boundaries.
- Comment the business rules, such as "completed means passed every quiz".

## Test with known answers
Run the query on a small sample where you know the answer by hand. If it disagrees, find out why before using it.`,
          activity: 'Rewrite one long query from your earlier work as CTEs. Check row counts after each step and note any duplicates you find.',
          takeaways: ['CTEs make long queries readable in named steps.', 'Check row counts to catch join duplicates.', 'Test queries on samples with known answers.'],
        },
        {
          slug: 'data-modelling',
          title: 'Data modelling for analysis',
          minutes: 13,
          body: `Operational databases are designed for running the business. Analysis is easier on data reshaped for questions.

## Facts and dimensions
A star schema has:
- Fact tables of events with numbers: deliveries, payments, lesson completions. Each row is one event at a stated grain, such as "one delivery".
- Dimension tables that describe the events: dates, customers, products, depots, courses.

Facts link to dimensions through keys. Reporting tools such as Power BI and Looker Studio work well with this shape.

## Declare the grain
The grain is exactly what one row means. "One row per delivery" and "one row per delivery item" give different totals. Write the grain at the top of every fact table.

## A date dimension
A table with one row per day and columns such as week, month, quarter, holiday and market day makes time analysis simple and consistent.

## Slowly changing dimensions
When a customer moves region, do past sales count under the old region or the new one? Decide and record history if needed, for example with valid-from and valid-to dates.

## Tools
dbt is widely used to build these models in SQL with tests and documentation, so definitions stay consistent across reports.`,
          activity: 'Design a star schema for a produce marketplace: one fact table with its grain and at least four dimensions with their main columns.',
          takeaways: ['Star schemas separate events (facts) from descriptions (dimensions).', 'Always declare the grain of a fact table.', 'Decide how to treat history when dimensions change.'],
        },
      ],
      quiz: [
        { q: 'How do window functions differ from GROUP BY?', options: ['They delete rows', 'They calculate across rows while keeping every row', 'They only work on text', 'They are slower to write'], answer: 1, why: 'Windows keep rows and add calculations.' },
        { q: 'Which function gives the previous month’s value on the same row?', options: ['LAG', 'SUM', 'COUNT', 'ROUND'], answer: 0, why: 'LAG reads the previous row in the window order.' },
        { q: 'After a join, row counts double unexpectedly. What is the likely cause?', options: ['A many-to-one join creating duplicates', 'The database is full', 'A typo in a comment', 'Too few columns'], answer: 0, why: 'Joins on non-unique keys multiply rows.' },
        { q: 'What is the grain of a fact table?', options: ['Its colour in the report', 'Exactly what one row represents', 'Its file size', 'The number of dimensions'], answer: 1, why: 'The grain defines what totals mean.' },
      ],
    },
    {
      slug: 'statistics-for-decisions',
      title: 'Statistics for decisions',
      summary: 'Hypothesis tests, A/B tests and regression.',
      lessons: [
        {
          slug: 'hypothesis-testing',
          title: 'Hypothesis testing',
          minutes: 14,
          body: `A difference between two groups may be real or may be chance. Hypothesis tests help you judge which.

## The idea
1. The null hypothesis says there is no real difference.
2. You collect data and calculate how surprising your result would be if the null were true. That probability is the p-value.
3. If the p-value is below a threshold chosen in advance, often 0.05, you call the difference statistically significant.

## A t-test in Python
~~~
from scipy import stats

lagos = df[df.city == "Lagos"]["delivery_hours"]
abuja = df[df.city == "Abuja"]["delivery_hours"]
result = stats.ttest_ind(lagos, abuja, equal_var=False)
print(result.statistic, result.pvalue)
~~~

## What p-values do not mean
- A p-value is not the probability that your idea is true.
- Significant does not mean large or important. With huge samples, tiny differences become significant. Always report the size of the difference with a confidence interval.
- Not significant does not prove there is no difference; you may need more data.

## Avoid fooling yourself
Decide the test and threshold before looking. If you test 20 things, about one will look significant by chance at 0.05. Report every test you ran, not just the ones that worked.`,
          activity: 'Compare a numeric measure between two groups in a dataset you have. Report the difference, a 95% confidence interval and the p-value, and explain the result in plain words.',
          takeaways: ['A p-value measures how surprising data would be with no real difference.', 'Report effect size and confidence intervals, not just significance.', 'Decide tests in advance and report all of them.'],
        },
        {
          slug: 'ab-test-analysis',
          title: 'A/B test analysis',
          minutes: 13,
          body: `An A/B test randomly splits people between two versions and compares an outcome. Randomisation is what lets you say the change caused the difference.

## Before the test
- Choose one primary metric, such as course sign-up rate.
- Estimate the sample size needed to detect the smallest change worth acting on. Online calculators do this from your current rate and the change you want to detect.
- Fix the test length in advance, covering full weeks so weekday patterns balance out.

## Analysing conversion rates
~~~
from statsmodels.stats.proportion import proportions_ztest, proportion_confint

signups = [412, 468]      # version A, version B
visitors = [5100, 5050]
stat, p = proportions_ztest(signups, visitors)
print(p)
print(proportion_confint(468, 5050))
~~~

## Common mistakes
- Peeking: stopping as soon as the result looks significant inflates false positives. Wait for the planned sample.
- Sample ratio mismatch: if a 50/50 split produced 60/40, something is broken; do not trust the result.
- Too many metrics: pick the primary one in advance; treat others as supporting.
- Novelty effects: users may react to change itself; longer tests reduce this.

## Decide
Combine the estimated effect, its confidence interval, the cost of the change and the risk. A small but certain gain can be worth shipping; an uncertain one may need a longer test.`,
          activity: 'Using the numbers above or your own, calculate each version’s conversion rate, the difference, its confidence interval and the p-value. Write a one-paragraph recommendation.',
          takeaways: ['Randomisation lets A/B tests show cause and effect.', 'Fix the metric, sample size and length in advance.', 'Avoid peeking and check the split ratio.'],
        },
        {
          slug: 'regression',
          title: 'Regression',
          minutes: 14,
          body: `Regression estimates how an outcome changes as other variables change. Linear regression is the starting point.

## A simple model
~~~
import statsmodels.formula.api as smf

model = smf.ols("delivery_hours ~ distance_km + rainy_day + C(depot)", data=df).fit()
print(model.summary())
~~~

## Reading the output
- Each coefficient estimates the change in the outcome for one unit more of that variable, holding the others constant. A distance coefficient of 0.04 means about 0.04 more hours per extra kilometre.
- Confidence intervals show the uncertainty around each coefficient.
- R-squared shows how much of the variation the model explains. A low value is common with real-world data and is not automatically bad.

## Check the assumptions
Plot residuals (actual minus predicted). They should look like random noise. Patterns suggest missing variables or a curved relationship. Watch for outliers with a large influence.

## Correlation is not causation
Regression on observational data shows association. Rainy days may be linked to longer deliveries because of rain, or because rainy days fall in a season with other changes. Only randomised experiments, or careful causal methods, support causal claims.

## Prediction versus explanation
For prediction, judge the model on new data. For explanation, focus on coefficients, uncertainty and whether the variables make sense.`,
          activity: 'Fit a linear regression on a dataset of your choice with at least three predictors. Interpret each coefficient in a sentence and plot the residuals.',
          takeaways: ['Coefficients estimate change holding other variables constant.', 'Check residuals and influential outliers.', 'Observational regression shows association, not cause.'],
        },
      ],
      quiz: [
        { q: 'What does a p-value of 0.03 mean?', options: ['There is a 3% chance the idea is true', 'Data this extreme would occur about 3% of the time if there were no real difference', 'The effect is 3% large', 'The test failed'], answer: 1, why: 'It is the probability of such data under the null hypothesis.' },
        { q: 'Why is stopping an A/B test as soon as it looks significant a mistake?', options: ['It inflates false positives', 'It saves money', 'It is required', 'It improves accuracy'], answer: 0, why: 'Peeking increases the chance of false results.' },
        { q: 'A planned 50/50 split produced 60/40. What should you do?', options: ['Trust the result', 'Investigate the setup before trusting anything', 'Double the traffic', 'Ignore version B'], answer: 1, why: 'Sample ratio mismatch signals a broken test.' },
        { q: 'Regression on sales data shows ads are associated with higher sales. What can you conclude?', options: ['Ads definitely cause sales', 'There is an association; causation needs an experiment or careful causal method', 'Ads reduce sales', 'Nothing at all'], answer: 1, why: 'Observational data shows association.' },
      ],
    },
    {
      slug: 'machine-learning-for-analysts',
      title: 'Machine learning for analysts',
      summary: 'Classification, forecasting and avoiding leakage.',
      lessons: [
        {
          slug: 'classification-and-evaluation',
          title: 'Classification and evaluation',
          minutes: 15,
          body: `Classification predicts a category, such as whether a learner will finish a course or a delivery will arrive late.

## A first model with scikit-learn
~~~
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, roc_auc_score

X = df[["lessons_done_week1", "quiz_avg", "days_since_signup"]]
y = df["finished"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
print(classification_report(y_test, model.predict(X_test)))
print(roc_auc_score(y_test, model.predict_proba(X_test)[:, 1]))
~~~

## Choosing the right measure
- Accuracy misleads when classes are unbalanced: if 95% finish, predicting "finishes" for everyone is 95% accurate and useless.
- Precision: of those flagged, how many were right.
- Recall: of all real cases, how many were flagged.
- ROC AUC: how well the model ranks cases across thresholds.

## Pick a threshold for the decision
If a support team can contact 50 learners a week, choose the threshold that flags about 50 with the best precision. The threshold is a business decision.

## Compare with a baseline
Always compare with a simple rule, such as "flag anyone with no lessons in week one". A complex model must beat it clearly to be worth it.`,
          activity: 'Train a classifier on a dataset with an unbalanced outcome. Report precision, recall and AUC, compare with a simple rule, and choose a threshold for a stated capacity.',
          takeaways: ['Accuracy misleads with unbalanced classes.', 'Precision, recall and AUC answer different questions.', 'Thresholds are business decisions; always compare with a baseline.'],
        },
        {
          slug: 'forecasting',
          title: 'Forecasting',
          minutes: 14,
          body: `Forecasting predicts future values from past patterns: next month's deliveries, demand before a festive season, or course sign-ups after a campaign.

## Look at the series first
Plot it. Look for:
- Trend: a long-term rise or fall
- Seasonality: patterns that repeat by week, month or year, such as harvest seasons and holidays
- Unusual events: strikes, fuel scarcity, outages

## Start simple
Simple baselines are hard to beat and easy to explain:
- Naive: next period equals this period
- Seasonal naive: next Monday equals last Monday
- Moving average

## Better models
- Exponential smoothing (ETS) and ARIMA from statsmodels handle trend and seasonality.
- Prophet and similar libraries handle holidays and several seasonal patterns.
- Gradient boosting with lag features works when you have many related series and extra drivers.

## Evaluate correctly
Never split time series at random. Train on the past and test on the period after it, then roll forward and repeat (backtesting). Measure error with MAE or MAPE and compare with the seasonal naive baseline.

## Communicate uncertainty
Give a range, such as an 80% prediction interval, not a single number. Plans should work across the range.`,
          activity: 'Forecast eight weeks ahead for a weekly series. Compare seasonal naive with one other method using backtesting, and present the forecast with an interval.',
          takeaways: ['Plot the series for trend, seasonality and unusual events.', 'Beat simple baselines before using complex models.', 'Backtest in time order and report a range, not a point.'],
        },
        {
          slug: 'features-and-leakage',
          title: 'Features and data leakage',
          minutes: 12,
          body: `Most gains in applied machine learning come from better features and honest evaluation, not fancier algorithms.

## Useful features
- Aggregates over time: lessons in the last 7 days, average order value over 90 days
- Ratios and differences: quiz score versus course average
- Time features: day of week, days since last activity, holidays
- Encoded categories: one-hot encoding for small sets, target or frequency encoding for large ones, applied carefully

## Data leakage
Leakage happens when the model sees information during training that would not be available when making a real prediction. It produces excellent test scores and useless real-world models.

Examples:
- Predicting course completion using "certificate issued", which only exists after completion
- Filling missing values or scaling with statistics calculated on the whole dataset, including the test set
- Random splits that put the same customer in both training and test sets

## Prevent it
1. For each feature, ask: would I know this at prediction time?
2. Split first, then fit all preprocessing on the training data only, ideally using scikit-learn pipelines.
3. Split by time or by customer when the real use requires it.
4. Be suspicious of results that look too good.`,
          activity: 'Review the features of your classification model. For each, write when its value becomes known. Remove any leaking feature and compare scores before and after.',
          takeaways: ['Good features and honest evaluation matter most.', 'Leakage uses information unavailable at prediction time.', 'Split first, fit preprocessing on training data and distrust perfect scores.'],
        },
      ],
      quiz: [
        { q: '95% of learners finish. A model predicts everyone finishes. Its accuracy is 95%. What is wrong?', options: ['Nothing', 'Accuracy hides that it never finds non-finishers', 'The data is too small', 'It should be 100%'], answer: 1, why: 'Unbalanced classes make accuracy misleading.' },
        { q: 'Which measure answers "of all real late deliveries, how many did we catch?"', options: ['Precision', 'Recall', 'Accuracy', 'R-squared'], answer: 1, why: 'Recall measures how many real cases were flagged.' },
        { q: 'How should you split time series data for testing?', options: ['Randomly', 'Train on the past and test on the later period', 'Alphabetically', 'Test on the training data'], answer: 1, why: 'Real forecasts always predict the future from the past.' },
        { q: 'Which feature leaks information when predicting course completion?', options: ['Lessons done in week one', 'Certificate issued', 'Days since sign-up', 'Average quiz score in module one'], answer: 1, why: 'A certificate only exists after completion.' },
      ],
    },
    {
      slug: 'analytics-at-work',
      title: 'Analytics at work',
      summary: 'AI assistants, metrics design and communicating decisions.',
      lessons: [
        {
          slug: 'ai-assisted-analysis',
          title: 'AI-assisted analysis, safely',
          minutes: 13,
          body: `AI assistants can write queries, explain errors, suggest charts and draft summaries. They can also be confidently wrong. Use them as a fast junior colleague whose work you always check.

## Good uses
- Drafting SQL or pandas code from a clear description of tables and the question
- Explaining unfamiliar code or error messages
- Suggesting checks, edge cases and alternative analyses
- Drafting plain-language summaries of results you have already verified

## Give context, not data
Describe the schema, column meanings and business rules. Use synthetic or anonymised sample rows. Do not paste personal or confidential data into tools your organisation has not approved, in line with the Nigeria Data Protection Act and your employer's policy.

## Verify everything
1. Read the generated code line by line before running it.
2. Run it on a small sample with a known answer.
3. Check row counts, totals and edge cases.
4. Recalculate key numbers another way.
5. Never let AI write conclusions from numbers it calculated without your checking.

## Keep a record
Save prompts and generated code with your analysis, so others can review how results were produced.

> The analyst remains responsible for every number, whoever or whatever wrote the code.`,
          activity: 'Ask an AI assistant to write a query or pandas code for a question you have already answered by hand. Compare results, find any differences and explain them.',
          takeaways: ['Treat AI as a fast assistant whose work you check.', 'Share schema and context, not personal data.', 'Verify code on samples and recalculate key numbers.'],
        },
        {
          slug: 'metrics-and-dashboards',
          title: 'Metrics and dashboards',
          minutes: 12,
          body: `A dashboard is only useful if it changes what people do. That starts with choosing the right metrics.

## Good metrics
- Tied to a goal someone owns
- Clearly defined: exact formula, filters, time period and data source
- Hard to game: on-time delivery rate is better paired with delivery volume, so nobody improves it by delivering less
- Leading and lagging: lagging metrics, such as monthly revenue, show results; leading ones, such as weekly active learners, give earlier warning

## A metric definition card
For each metric record: name, purpose, formula, source tables, owner, refresh frequency and known caveats. Store these where everyone can find them.

## Dashboard design
1. Start from the questions the audience asks, not from the data available.
2. Put the most important number at top left, with comparison to target or last period.
3. Use the simplest chart that answers the question: lines for time, bars for comparison.
4. Limit each dashboard to one audience and purpose.
5. Show data freshness and definitions.

## Check usage
Look at which dashboards are opened. Retire ones nobody uses, and talk to users about what decisions they make.`,
          activity: 'Write metric definition cards for three metrics in an organisation you know, then sketch a one-page dashboard for one audience.',
          takeaways: ['Metrics must be owned, defined and hard to game.', 'Combine leading and lagging measures.', 'Design dashboards from the audience’s questions.'],
        },
        {
          slug: 'communicating-to-decision-makers',
          title: 'Communicating to decision-makers',
          minutes: 12,
          body: `Analysis creates value only when it changes a decision. Communicate for the person who must decide.

## Lead with the answer
Use the pyramid principle: start with the recommendation, then the two or three reasons, then the evidence. Busy leaders may only read the first paragraph.

> "We should move Saturday deliveries from the Ikeja depot to Ikorodu. It would cut average delivery time by about 1.5 hours (range 1.1 to 1.9) at no extra cost. Details below."

## Show uncertainty honestly
Give ranges and say what could make the conclusion wrong. Decision-makers trust analysts who are clear about limits.

## A one-page memo
1. Decision needed and recommendation
2. Key findings with one chart each
3. Options considered, with costs and risks
4. Uncertainty and what further data would change the answer
5. Next steps, owners and dates

## Charts that explain
Title each chart with its message, such as "Late deliveries doubled when rain exceeded 20 mm", not just "Late deliveries by day". Highlight the important line or bar and grey out the rest.

## Follow up
After the decision, measure the result and report back. That closes the loop and builds trust in future analysis.`,
          activity: 'Turn one of your analyses from this course into a one-page memo with a recommendation first, one titled chart and a clear statement of uncertainty.',
          takeaways: ['Lead with the recommendation, then reasons, then evidence.', 'State uncertainty and what would change the answer.', 'Give charts message titles and follow up after decisions.'],
        },
      ],
      quiz: [
        { q: 'What is the safest way to use an AI assistant on a customer dataset?', options: ['Paste all customer records', 'Describe the schema and use anonymised or synthetic samples', 'Let it write the conclusions unchecked', 'Avoid checking its code'], answer: 1, why: 'Context helps; personal data must stay protected.' },
        { q: 'Why pair on-time delivery rate with delivery volume?', options: ['To make the dashboard colourful', 'So nobody improves one metric by harming the other', 'It is required by law', 'Volume is always more important'], answer: 1, why: 'Paired metrics reduce gaming.' },
        { q: 'Which is a good chart title?', options: ['Chart 3', 'Late deliveries by day', 'Late deliveries doubled when rain exceeded 20 mm', 'Data'], answer: 2, why: 'A message title tells the reader the point.' },
        { q: 'How should a memo to a busy director start?', options: ['With the full methodology', 'With the recommendation', 'With a list of tools used', 'With raw data tables'], answer: 1, why: 'Lead with the answer.' },
      ],
    },
  ],
  project: {
    title: 'An end-to-end analysis that supports a decision',
    brief: 'Choose a real or public dataset and a decision someone must make. Model the data, analyse it with advanced SQL and statistics, build one predictive model or forecast, and present a recommendation.',
    deliverables: ['A notebook or repository with your SQL, Python and a README', 'A star schema diagram with the grain of each fact table', 'A statistical test or A/B analysis, and a model or forecast compared with a baseline', 'A one-page decision memo with charts and stated uncertainty'],
    checks: ['The question and decision are stated before the analysis', 'Queries were checked for duplicates and tested on known answers', 'The model shows no leakage and beats a simple baseline', 'Any AI-generated code was verified and is noted', 'Personal data is removed or anonymised'],
  },
};
