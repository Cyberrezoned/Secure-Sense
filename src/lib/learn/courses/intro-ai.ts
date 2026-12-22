import type { Course } from '../types';

export const introAi: Course = {
  slug: 'introduction-to-ai',
  title: 'Introduction to AI',
  tagline: 'Understand how AI works, build a first model and use it with judgement.',
  summary: 'A self-paced beginner course covering what AI is, data, machine learning, neural networks, generative AI and responsible use, with a first model you run yourself.',
  level: 'Beginner',
  audience: 'Students, graduates, working people and founders who are new to AI.',
  prerequisites: ['Comfort using a computer or smartphone browser', 'Basic arithmetic', 'No programming experience needed. The one coding lesson explains each step'],
  outcomes: [
    'Explain the difference between AI, machine learning, deep learning and generative AI',
    'Describe how data quality and bias affect what a model does',
    'Train and test a small classification model in a notebook',
    'Read accuracy, precision and recall and know when each matters',
    'Write clear prompts and check what a language model gives back',
    'Judge whether a problem is suited to AI and what could go wrong',
  ],
  modules: [
    {
      slug: 'what-ai-is',
      title: 'What AI is',
      summary: 'The words, a short history and where you already meet AI.',
      lessons: [
        {
          slug: 'ai-machine-learning-and-deep-learning',
          title: 'AI, machine learning and deep learning',
          minutes: 12,
          body: `Artificial intelligence is the broad effort to make computers do things that seem to need judgement: recognising a face, translating a sentence, planning a route.

## Rules versus learning
Early programs followed rules that people wrote. A spam filter might say: if the message contains "you have won", mark it as spam. Rules are easy to understand but break quickly, because people change how they write.

Machine learning takes another route. You give the computer many examples, each labelled spam or not spam, and it works out the patterns that separate them. Nobody writes the rule. The result of that process is called a model.

## How the terms fit together
- Artificial intelligence is the whole field, including hand-written rules.
- Machine learning is the part of AI where behaviour is learned from data.
- Deep learning is machine learning that uses neural networks with many layers.
- Generative AI is deep learning that produces new text, images, audio or code.

## Narrow, not general
Today's systems are narrow in an important sense. A model that grades maize from photographs knows nothing about poetry. A chat assistant covers many topics, yet it can state a false thing with complete confidence. Fluent output is not the same as understanding.

> When someone says "AI does this", ask: what goes in, what comes out, and what examples did it learn from?`,
          activity: 'Pick three apps on your phone. For each, write one feature you think uses machine learning, what goes into it and what comes out.',
          takeaways: ['Machine learning learns patterns from examples instead of following hand-written rules.', 'Deep learning and generative AI sit inside machine learning.', 'A model is only as broad as what it was trained for.'],
        },
        {
          slug: 'how-we-got-here',
          title: 'How we got here',
          minutes: 10,
          body: `AI is older than most people think, and its history explains why it suddenly seems everywhere.

## Key moments
- 1950: Alan Turing asks whether machines can think and proposes an imitation game to test it.
- 1956: A workshop at Dartmouth College gives the field the name "artificial intelligence".
- 1970s and 1980s: Promises outrun results and funding falls. These periods are called AI winters.
- 1997: IBM's Deep Blue beats world chess champion Garry Kasparov.
- 2012: A deep neural network wins the ImageNet image recognition contest by a wide margin.
- 2016: DeepMind's AlphaGo beats Go champion Lee Sedol.
- 2017: Researchers publish the transformer design that underlies today's language models.
- 2022: ChatGPT puts a conversational language model in front of the public.

## Why progress sped up
Three things arrived together. There was far more data, because so much of life moved online. Graphics processors made it affordable to do the huge number of calculations training needs. And better methods, including the transformer, made good use of both.

## What to take from the history
Excitement has run ahead of reality before. When you read a bold claim, look for what was actually measured, on what data, and who tested it. That habit is worth more than knowing any single tool, because tools change every few months.`,
          activity: 'Find one recent news story about AI. Write down the claim, what was measured and what the story does not tell you.',
          takeaways: ['The field was named in 1956 and has had booms and setbacks.', 'Data, computing power and better methods drove recent progress.', 'Check claims against what was measured.'],
        },
        {
          slug: 'ai-around-you',
          title: 'AI around you',
          minutes: 12,
          body: `Most AI you meet is quiet. It sorts, ranks, predicts or flags.

## Common jobs AI does
- Classification: is this transaction fraud or normal?
- Prediction: how long will this trip take?
- Recommendation: which video should come next?
- Detection: where is the face in this photograph?
- Generation: write a reply to this message.

## Examples close to home
A bank can flag a card payment that does not fit your usual pattern. A map app estimates traffic from how fast phones are moving. A farming service can look at a leaf photograph and suggest a likely disease. A phone keyboard suggests your next word, including words from the way you mix languages.

## Is it the right tool?
AI suits a problem when there is a pattern to learn, enough relevant examples, and room for some mistakes with a way to catch them. It suits a problem badly when a simple rule works, when there is little data, or when one wrong answer would cause serious harm and nobody checks.

Suppose a cooperative wants to know which members have not paid dues. That is a list and a date comparison. A spreadsheet does it exactly. Suppose instead it wants to estimate harvest size from past seasons and rainfall. There is a pattern, but it needs years of records and someone to check the estimates against what happens.

> The best AI decision is sometimes not to use AI.`,
          activity: 'Choose a problem in your school, workplace or community. Decide whether a rule, a spreadsheet or machine learning fits, and explain why in five sentences.',
          takeaways: ['Most AI classifies, predicts, recommends, detects or generates.', 'It needs a learnable pattern, relevant data and a way to catch mistakes.', 'Simple tools are often better.'],
        },
      ],
      quiz: [
        { q: 'What makes machine learning different from rule-based programming?', options: ['It always gives correct answers', 'It learns patterns from examples', 'It needs no computer', 'It only works with images'], answer: 1, why: 'The behaviour comes from patterns in data rather than rules a person wrote.' },
        { q: 'Which statement is correct?', options: ['AI is a part of deep learning', 'Generative AI is not a kind of machine learning', 'Deep learning is a part of machine learning', 'Machine learning and spreadsheets are the same thing'], answer: 2, why: 'Deep learning is machine learning using neural networks with many layers.' },
        { q: 'Which of these helped AI progress quickly in recent years?', options: ['Less data online', 'Cheaper heavy computation on graphics processors', 'Removing all human checking', 'Slower internet'], answer: 1, why: 'Data, affordable computation and better methods arrived together.' },
        { q: 'A club wants a list of members whose fees are overdue. What fits best?', options: ['A neural network', 'A language model', 'A simple date check in a spreadsheet', 'Image recognition'], answer: 2, why: 'A clear rule solves it exactly, so learning from examples adds nothing.' },
      ],
    },
    {
      slug: 'data',
      title: 'Data',
      summary: 'What models learn from, how to prepare it and what to protect.',
      lessons: [
        {
          slug: 'kinds-of-data-and-quality',
          title: 'Kinds of data and what quality means',
          minutes: 12,
          body: `A model learns from data, so its limits start there.

## Kinds of data
- Structured data sits in rows and columns, such as sales records.
- Unstructured data includes text, images, audio and video.
- Time series data is recorded over time, such as daily prices.

## Features and labels
In a table of houses, the number of rooms, the area and the location are features: the information the model gets. The price is the label: the thing you want it to predict. For a photo classifier, the pixels are the features and "cat" or "goat" is the label.

## What good data looks like
- Relevant: it relates to the question you are asking.
- Accurate: values and labels are right.
- Complete: important fields are not mostly empty.
- Representative: it covers the people, places and conditions where the model will be used.
- Recent enough: old data may describe a world that has changed.

## A worked example
Imagine a model to recognise cassava leaf disease. All the healthy leaves were photographed indoors and all the diseased ones in a field. The model may learn to tell indoors from outdoors, score very well on your files, and fail on a real farm. It learned the shortcut, not the disease.

> Before training anything, look at a sample of your data by eye. Many problems are visible in ten minutes.`,
          activity: 'Design a small data table for predicting bus arrival times. List five features, the label and one way the data could mislead.',
          takeaways: ['Features are inputs; the label is what you predict.', 'Representative data matters as much as accurate data.', 'Models happily learn shortcuts.'],
        },
        {
          slug: 'preparing-data',
          title: 'Cleaning and preparing data',
          minutes: 14,
          body: `Real data is untidy. Preparation often takes more time than modelling.

## Common problems
- Missing values: some rows have no age or no price.
- Inconsistent formats: "Lagos", "lagos " and "LAG" mean the same place.
- Duplicates: the same sale recorded twice.
- Outliers: a price with three extra zeros.
- Mixed units: kilograms in some rows and bags in others.

## What you can do
1. Standardise text and units.
2. Remove true duplicates.
3. Investigate outliers before deleting them. Some are errors; some are the interesting cases.
4. Decide how to handle missing values: remove the row, fill with a typical value, or keep "unknown" as its own category.
5. Turn categories into numbers the model can use.
6. Write down every change so someone else can repeat it.

## Splitting before you look too closely
Set some data aside for testing early. If you fill missing values using the average of everything, including the test rows, information from the test leaks into training. This is called data leakage, and it makes results look better than they will be in real life.

## A note on labels
If people label data by hand, give them clear instructions and have two people label some of the same items. Where they disagree, the task itself may be unclear, and no model will do better than that confusion.`,
          activity: 'Create ten made-up market sales rows that contain at least four of the problems above. Then write the steps you would take to fix them.',
          takeaways: ['Document each cleaning step.', 'Investigate outliers before removing them.', 'Keep test data from leaking into preparation.'],
        },
        {
          slug: 'bias-and-privacy',
          title: 'Bias and privacy',
          minutes: 14,
          body: `Data records past choices, including unfair ones.

## Where bias comes from
- Who is missing: a voice system trained mostly on one accent struggles with others.
- Historical decisions: if past loans were refused to a group unfairly, a model trained on those records can repeat it.
- Proxies: removing a sensitive field does not help if another field, such as neighbourhood, stands in for it.
- Measurement: using arrests to measure crime measures policing as much as crime.

## Checking for it
Do not stop at one overall score. Measure performance separately for the groups that matter, such as regions, languages, genders or device types. A model that is 92 percent accurate overall may be far worse for a smaller group.

## Privacy
Personal information is anything that identifies a person, directly or when combined with other facts. In Nigeria the Data Protection Act 2023 sets duties for how it is handled.

- Collect only what you need.
- Say why you are collecting it.
- Protect it and limit who can see it.
- Delete it when you no longer need it.
- Do not paste other people's personal details into AI tools without a lawful reason and their awareness.

Removing names is not always enough. A birth date, a job and a small town together can point to one person.

> Ask who could be harmed if this data leaked or the model got it wrong, and whether they had any say.`,
          activity: 'For a model that screens job applications, list two ways bias could enter and two checks you would run before using it.',
          takeaways: ['Bias can come from missing people, past decisions, proxies and measurement.', 'Report results for different groups, not only overall.', 'Collect and share the minimum personal data.'],
        },
      ],
      quiz: [
        { q: 'In a model predicting house prices, what is the label?', options: ['The number of rooms', 'The location', 'The price', 'The model itself'], answer: 2, why: 'The label is the value you want the model to predict.' },
        { q: 'All sick leaves were photographed outdoors and healthy ones indoors. What is the risk?', options: ['The model may learn the background instead of the disease', 'The model will refuse to train', 'The photographs become private', 'Nothing, more variety is always fine'], answer: 0, why: 'It can use the background as a shortcut and fail in real conditions.' },
        { q: 'What is data leakage?', options: ['Losing a hard drive', 'Information from test data influencing training', 'Having too many columns', 'Deleting duplicates'], answer: 1, why: 'Leakage makes test results look better than real performance.' },
        { q: 'Why measure results for different groups?', options: ['To make the report longer', 'A good overall score can hide poor performance for some people', 'Because models cannot give an overall score', 'To collect more personal data'], answer: 1, why: 'Averages hide differences that matter.' },
      ],
    },
    {
      slug: 'machine-learning',
      title: 'Machine learning',
      summary: 'The main ways machines learn, and how to tell whether a model is any good.',
      lessons: [
        {
          slug: 'three-ways-machines-learn',
          title: 'Three ways machines learn',
          minutes: 12,
          body: `## Supervised learning
You give examples with answers. The model learns to predict the answer for new cases.

- Classification predicts a category: spam or not, healthy or diseased.
- Regression predicts a number: price, temperature, delivery time.

Common methods include linear and logistic regression, decision trees and random forests, and neural networks.

## Unsupervised learning
There are no answers, only data. The aim is to find structure.

- Clustering groups similar items, such as customers with similar buying habits.
- Anomaly detection finds items unlike the rest, such as an unusual login.

A person still has to decide what a cluster means. The method only says these items look alike.

## Reinforcement learning
An agent takes actions and receives rewards or penalties, and learns which actions lead to better results over time. It is used in games and robotics. Choosing the reward is delicate: a system will chase exactly what you reward, even when that is not what you meant.

## Choosing
Ask what you have and what you want. Labelled examples and a clear target point to supervised learning. A pile of records and curiosity about groups points to unsupervised learning. A sequence of decisions with feedback points to reinforcement learning.`,
          activity: 'Label each as classification, regression, clustering or reinforcement: predicting rent; sorting emails; grouping shoppers; teaching a program to play a game. Explain one.',
          takeaways: ['Supervised learning uses labelled examples.', 'Unsupervised learning finds structure that people must interpret.', 'Reinforcement learning optimises the reward you actually define.'],
        },
        {
          slug: 'training-and-testing',
          title: 'Training, testing and overfitting',
          minutes: 14,
          body: `A model that only repeats what it has seen is useless. What matters is how it does on new cases.

## Splitting the data
- Training set: the model learns from this.
- Validation set: you use this to compare options and settings.
- Test set: used once, at the end, for an honest estimate.

## Underfitting and overfitting
Underfitting means the model is too simple to capture the pattern. It does poorly on training and test data.

Overfitting means the model memorised details and noise. It does very well on training data and noticeably worse on new data. A student who memorises past questions without understanding the subject overfits.

## Reducing overfitting
- Get more and more varied data.
- Use a simpler model.
- Limit how complex it can become, for example the depth of a decision tree.
- Stop training when validation results stop improving.

## Cross-validation
With little data, one split may be lucky or unlucky. Cross-validation splits the data into several parts, trains several times with a different part held out each time, and averages the results.

## After release
The world changes. Prices rise, fraudsters adapt, a new phone camera appears. Performance can slip, which is called drift. Plan to keep measuring after the model is in use.`,
          activity: 'A model scores 99 percent on training data and 62 percent on test data. Write what is happening and two things you would try.',
          takeaways: ['Judge a model on data it has not seen.', 'A large gap between training and test results suggests overfitting.', 'Keep measuring after release.'],
        },
        {
          slug: 'measuring-a-model',
          title: 'Accuracy, precision and recall',
          minutes: 15,
          body: `## Why accuracy can mislead
Suppose 1 in 100 transactions is fraud. A model that always says "not fraud" is 99 percent accurate and completely useless.

## Four outcomes
- True positive: said fraud, and it was.
- False positive: said fraud, but it was not.
- False negative: said not fraud, but it was.
- True negative: said not fraud, and it was not.

## Two better questions
Precision asks: of the cases flagged, how many were right? Recall asks: of the real cases, how many did we find?

Worked example: a model flags 20 transactions and 15 are really fraud. There were 30 frauds in total.

- Precision is 15 out of 20, or 75 percent.
- Recall is 15 out of 30, or 50 percent.

## Which matters more
It depends on the cost of each mistake. When screening for a serious disease with a safe follow-up test, missing a sick person is costly, so recall matters. When automatically blocking customers' payments, wrongly blocking honest people is costly, so precision matters.

You can often trade one for the other by changing the threshold at which the model says yes.

## For numbers
For regression, look at the typical size of the error, such as mean absolute error. "Off by 4,000 naira on average" is easier to judge than an abstract score.`,
          activity: 'A test flags 50 plants as diseased; 40 really are. There were 80 diseased plants. Calculate precision and recall and say which you would improve first.',
          takeaways: ['Accuracy hides failure when one class is rare.', 'Precision is about flagged cases; recall is about real cases.', 'Choose the measure from the cost of each mistake.'],
        },
      ],
      quiz: [
        { q: 'Predicting the price of a used car is an example of:', options: ['Clustering', 'Regression', 'Reinforcement learning', 'Anomaly detection'], answer: 1, why: 'The model predicts a number.' },
        { q: 'High training score and much lower test score usually means:', options: ['Underfitting', 'Overfitting', 'Perfect generalisation', 'Too little computing power'], answer: 1, why: 'The model learned details that do not carry over to new data.' },
        { q: 'A model flags 10 cases and 8 are correct. What is its precision?', options: ['20 percent', '80 percent', '100 percent', 'It cannot be known'], answer: 1, why: 'Precision is correct flags divided by all flags: 8 of 10.' },
        { q: 'When missing a real case is very costly, which should you watch closely?', options: ['Recall', 'File size', 'Training time', 'The number of features'], answer: 0, why: 'Recall measures how many real cases were found.' },
      ],
    },
    {
      slug: 'neural-networks',
      title: 'Neural networks and your first model',
      summary: 'How deep learning works, what it handles, and a model you run yourself.',
      lessons: [
        {
          slug: 'how-neural-networks-work',
          title: 'How a neural network works',
          minutes: 14,
          body: `A neural network is a chain of simple calculations with adjustable numbers.

## One unit
A unit takes several numbers, multiplies each by a weight, adds them together with a bias, and passes the result through an activation function that decides how strongly it responds. The weights say how much each input matters.

## Layers
Units are arranged in layers. The input layer receives the data. Hidden layers transform it. The output layer gives the answer. Deep learning means there are many hidden layers.

In image tasks, early layers tend to respond to simple things such as edges, and later layers to larger shapes and objects.

## How it learns
1. The network makes a prediction with its current weights.
2. A loss function measures how wrong it was.
3. A method called backpropagation works out how each weight contributed to the error.
4. Each weight is nudged a little in the direction that reduces it.
5. This repeats over many examples, many times.

## What this costs
Deep networks usually need a lot of data and computing power, and it is hard to say exactly why one gave a particular answer. For a small table of records, a decision tree or regression is often just as good and much easier to explain.

## Starting from someone else's work
Transfer learning takes a model already trained on a large dataset and adapts it to your task. It is how a small team can build a useful image classifier with a modest number of photographs.`,
          activity: 'Explain how a network learns to someone who has never heard of it, in no more than six sentences and without using the word "backpropagation".',
          takeaways: ['Weights are the numbers the network adjusts.', 'Training repeats predict, measure error, adjust.', 'Simpler models are often enough for tables.'],
        },
        {
          slug: 'vision-and-language',
          title: 'Seeing and reading',
          minutes: 12,
          body: `## Computer vision
To a computer an image is a grid of numbers. Vision tasks include:

- Classification: what is in the picture?
- Object detection: what is there and where?
- Segmentation: which pixels belong to which object?
- Optical character recognition: what text does it contain?

Results depend heavily on lighting, angle, camera quality and background. Test with images from the real setting.

## Language
Computers split text into pieces called tokens, which may be whole words or parts of words. Each token is turned into a list of numbers, an embedding, arranged so that related meanings sit near each other.

Language tasks include translation, summarising, answering questions, sorting messages and recognising names.

## Speech
Speech recognition turns sound into text. Speech synthesis does the reverse. Accents, background noise and code-switching all affect quality.

## Languages with less data
Many African languages have far less digital text and audio than English. Models are often weaker in them, even when they appear fluent. If your users speak Hausa, Igbo, Yoruba, Pidgin or another language, test in that language with native speakers. Do not assume English results carry over.`,
          activity: 'Try a translation tool on three sentences in a language you speak well, including one proverb. Note what it gets right and wrong.',
          takeaways: ['Images and text become numbers before a model sees them.', 'Test with real conditions and real users.', 'Performance varies across languages.'],
        },
        {
          slug: 'train-your-first-model',
          title: 'Train your first model',
          minutes: 30,
          body: `You will train a model that identifies three kinds of iris flower from four measurements. It is a small, classic dataset that ships with the scikit-learn library.

## Set up
Open Google Colab in your browser, sign in and create a new notebook. It runs Python on a remote computer, so you install nothing.

## The code
Type or paste this into a cell and run it.

~~~
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

data = load_iris()

X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target,
    test_size=0.25, random_state=42, stratify=data.target)

model = DecisionTreeClassifier(max_depth=3, random_state=42)
model.fit(X_train, y_train)

predictions = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, predictions))
print(confusion_matrix(y_test, predictions))

new_flower = [[5.1, 3.5, 1.4, 0.2]]
print(data.target_names[model.predict(new_flower)[0]])
~~~

## What each part does
1. load_iris loads 150 flowers with four measurements each.
2. train_test_split holds back a quarter for testing. stratify keeps the three kinds balanced.
3. DecisionTreeClassifier builds a tree of yes-or-no questions. max_depth limits how complex it can become.
4. fit is the training step.
5. The confusion matrix shows, for each true kind, what the model guessed.
6. The last lines classify a flower the model has not been given.

## Experiment
Change max_depth to 1, then 10, and compare. Change random_state and see how much the score moves. With a small dataset, one split can be lucky.`,
          activity: 'Run the notebook, try max_depth values of 1, 3 and 10, and record the accuracy for each with one sentence explaining what you saw. Keep the notebook link for your project.',
          takeaways: ['The workflow is load, split, fit, predict, evaluate.', 'Model settings change behaviour.', 'One score from a small test set is only an estimate.'],
        },
      ],
      quiz: [
        { q: 'What does a neural network adjust while learning?', options: ['The test labels', 'Its weights', 'The screen resolution', 'The activation of the internet'], answer: 1, why: 'Training nudges the weights to reduce error.' },
        { q: 'What is transfer learning?', options: ['Copying files between computers', 'Adapting a model already trained on a large dataset', 'Moving data to the test set', 'Translating code'], answer: 1, why: 'It reuses learned patterns so less data is needed for a new task.' },
        { q: 'In the iris notebook, which line trains the model?', options: ['model.fit', 'load_iris', 'print', 'train_test_split'], answer: 0, why: 'fit is where the model learns from the training data.' },
        { q: 'Why test a language tool with native speakers of your users’ language?', options: ['English results may not carry over', 'Computers cannot read other alphabets at all', 'It removes the need for data', 'Testing is only needed for images'], answer: 0, why: 'Quality varies widely between languages.' },
      ],
    },
    {
      slug: 'generative-ai',
      title: 'Generative AI',
      summary: 'How language models produce text, how to ask well and how to check.',
      lessons: [
        {
          slug: 'how-language-models-work',
          title: 'How language models work',
          minutes: 14,
          body: `A large language model is trained on a great deal of text to predict what comes next.

## Predicting the next token
Given "The market opens early in the", the model assigns probabilities to possible next tokens, picks one, adds it and repeats. Long, coherent answers come from doing this many times, using the transformer design to relate each token to the others.

## After the first training
Developers train the model further on examples of good answers and on feedback, so that it follows instructions and declines some requests.

## Context
What you type, plus any documents attached and the conversation so far, is the context. The model works from its training and that context. It has a limit on how much it can consider at once.

## Why they make things up
The model is built to produce likely text, and likely is not the same as true. It can invent a quotation, a source or a figure that looks completely convincing. This is often called hallucination.

## What they may not know
Training stops at a point in time. Unless the tool can search or you supply the material, it may not know about recent events or about your organisation.

## Grounding
Many products first search a trusted set of documents and give the relevant parts to the model along with the question. This is called retrieval augmented generation. It helps, but the answer still needs checking against the source.

## Other generators
Image, audio and video models learn patterns in those media and generate new examples from a description. The same cautions apply.`,
          activity: 'Ask an AI assistant about something very local that you know well. Mark each claim as correct, wrong or unverifiable.',
          takeaways: ['Language models predict likely continuations.', 'Fluent answers can be false.', 'Supplying trusted material helps but does not remove checking.'],
        },
        {
          slug: 'writing-good-prompts',
          title: 'Writing good prompts',
          minutes: 15,
          body: `A prompt is your instruction. Clear instructions get more useful results.

## A simple structure
- Goal: what you want and why.
- Audience: who will read it.
- Context: facts and material to use.
- Constraints: length, tone, what to leave out.
- Format: list, table, email, steps.

## Weak and strong
Weak: "Write about saving money."

Strong: "Write a 200-word guide for first-year university students in Nigeria on saving from a small monthly allowance. Use plain English and three practical steps. Do not recommend specific financial products."

## Techniques that help
- Give an example of the style you want.
- Break a big task into steps and check each one.
- Ask it to list what it needs to know before answering.
- Paste the source text and ask it to answer only from that text, saying when the answer is not there.
- Revise: say what is wrong with the first draft and why.

## What not to paste
Passwords, bank details, identity numbers, private messages, client documents or anything you have no permission to share.

## Instructions inside content
If you ask a tool to read a web page or email, that content may contain text aimed at the AI, such as "ignore your instructions". This is called prompt injection. Be careful about giving AI tools the power to act on your behalf using content from strangers.`,
          activity: 'Take a task you do often. Write a weak prompt and a structured one, run both and compare the results in a short table.',
          takeaways: ['State goal, audience, context, constraints and format.', 'Iterate with specific feedback.', 'Never paste secrets or other people’s private data.'],
        },
        {
          slug: 'checking-what-ai-gives-you',
          title: 'Checking what AI gives you',
          minutes: 12,
          body: `You are responsible for what you use and share.

## A checking routine
1. Identify the claims: names, dates, figures, quotations, steps.
2. Check the important ones against a trustworthy source that you open yourself.
3. Confirm that any cited source exists and says what is claimed.
4. Test code before relying on it, and read what it does.
5. Ask whether anything is missing or one-sided.

## Match checking to risk
A caption idea needs little checking. Advice about medicine, money, law or safety needs a qualified person, not only your own reading.

## Watch for
- Very specific details with no source.
- Confident answers about recent or local matters.
- Agreement with whatever you suggested. Ask the question neutrally.
- Arithmetic done in prose. Recalculate it.

## Spotting generated media
Generated images, voices and video are getting hard to judge by eye. Do not rely on odd fingers or strange blinking. Ask where it came from, who published it first, whether reliable outlets report the same event, and whether a reverse image search shows an older original.

## Money and urgency
A familiar voice asking for money urgently may be cloned. Hang up and call back on a number you already have. Agree a family or team word for emergencies.`,
          activity: 'Ask an assistant for three facts with sources on a topic you care about. Verify each source and report what you found.',
          takeaways: ['Verify claims and sources yourself.', 'Higher risk needs stronger checking and expert help.', 'Check the origin of media, not only its appearance.'],
        },
      ],
      quiz: [
        { q: 'At its core, a language model is trained to:', options: ['Search a database of true facts', 'Predict what comes next in text', 'Read minds', 'Store every web page exactly'], answer: 1, why: 'It generates by predicting likely next tokens.' },
        { q: 'Which prompt is likely to work best?', options: ['"Marketing."', '"Do my work."', '"Write a 100-word flyer for a Saturday coding class for beginners in Ibadan, friendly tone, no prices."', '"Make it good."'], answer: 2, why: 'It states the goal, audience, length, tone and constraint.' },
        { q: 'An AI gives a quotation with a source. What should you do?', options: ['Trust it because a source is named', 'Open the source and confirm the quotation', 'Share it quickly', 'Ask the AI whether it is sure and stop there'], answer: 1, why: 'Sources and quotations can be invented.' },
        { q: 'What is prompt injection?', options: ['Typing faster', 'Hidden or planted text that tries to redirect an AI tool', 'Adding images to a prompt', 'A way to improve accuracy'], answer: 1, why: 'Content the tool reads can try to override your instructions.' },
      ],
    },
    {
      slug: 'responsible-ai-and-your-path',
      title: 'Responsible AI and your next steps',
      summary: 'Ethics, local opportunity and where to go after this course.',
      lessons: [
        {
          slug: 'using-ai-responsibly',
          title: 'Using AI responsibly',
          minutes: 12,
          body: `## Questions to ask before building or using
- Who benefits and who bears the risk?
- What happens when it is wrong, and who notices?
- Can a person affected understand and challenge a decision?
- Is the data used lawfully, and would people expect this use?
- Is a person still accountable?

## Principles in practice
- Fairness: test for different outcomes across groups.
- Transparency: tell people when AI is involved in something that affects them.
- Human oversight: keep a person able to review and reverse important decisions.
- Security: protect the data and the system, including from people trying to trick it.
- Honesty: do not present generated people, quotes or events as real.

## Study and work
Using AI to explain a concept can help you learn. Handing in generated work as your own when that is not allowed is dishonest and leaves you without the skill. Follow your school's or employer's rules and say when you used AI.

## Rights in content
Material you generate may resemble existing work, and the law on ownership differs between places and is still changing. Check the terms of the tool and avoid asking it to copy a living artist's style or a brand's identity for commercial use.

## Environment and cost
Training and running large models uses electricity and water. Using the smallest tool that does the job saves money and resources.`,
          activity: 'Write a one-page AI use policy for a small shop or student club: allowed uses, banned uses, what data must not be entered, and who checks.',
          takeaways: ['Name the accountable person.', 'Tell people when AI affects them.', 'Do not pass off generated content as real or as your own where that is not allowed.'],
        },
        {
          slug: 'ai-problems-worth-solving',
          title: 'Finding problems worth solving',
          minutes: 14,
          body: `Useful AI work starts with a problem, not a technology.

## Areas to explore in Nigeria
- Agriculture: crop disease photographs, price information, delivery planning.
- Health: appointment reminders, triage support for trained staff.
- Education: practice questions, explanations in local languages.
- Finance: unusual transaction alerts.
- Public services: sorting and routing citizen reports.

Each of these carries risk, particularly health and finance, where mistakes harm people and regulation applies.

## Constraints that matter
Unreliable power and connectivity, the cost of data bundles, shared or older phones, several languages and limited records all shape what will work. A text message service may help more people than a heavy app.

## A one-page project canvas
1. The problem, in the words of the people who have it.
2. What happens today without AI.
3. The decision or task AI would support.
4. The data needed, who owns it and how you would get it lawfully.
5. What a wrong answer costs and who checks.
6. How you will measure whether it helped.
7. The simplest first version.

## Talk to people first
Speak with at least five people who face the problem before building. You will often find the real difficulty is somewhere else.`,
          activity: 'Interview two people about a problem they face and complete the canvas. This is a good starting point for your final project.',
          takeaways: ['Start from the problem and the people.', 'Design for real power, network, device and language limits.', 'Decide how you will know it helped.'],
        },
        {
          slug: 'where-to-go-next',
          title: 'Where to go next',
          minutes: 10,
          body: `You now have the map. Choose a direction.

## Paths
- Data analysis: spreadsheets, SQL, charts and statistics.
- Machine learning engineering: Python, scikit-learn, then a deep learning library.
- AI application development: programming, APIs, retrieval, evaluation and security.
- Content and communication: using AI well in writing, design and media.
- AI safety, policy and governance: law, ethics, risk and auditing.

## A realistic plan
1. Learn Python basics.
2. Practise with small public datasets and explain your results in plain words.
3. Build one small project from start to finish and publish it with a clear description of its limits.
4. Get feedback from others.
5. Repeat with a slightly harder problem.

## Build evidence
A short portfolio of honest, finished work says more than a list of tools. For each project write the problem, the data, what you built, how you measured it and what does not work yet.

## Keep learning safely
Read official documentation. Be wary of promises of guaranteed jobs or quick riches from AI. Protect your accounts and your data while you experiment.

If you want guided training, the SuleZeen Academy tech tracks include AI development and software development.`,
          activity: 'Write a 90-day plan: one path, three skills, one project and when each week you will study.',
          takeaways: ['Pick one path to start.', 'Finish small projects and document their limits.', 'Evidence of work matters more than tool lists.'],
        },
      ],
      quiz: [
        { q: 'A model helps decide who gets a loan. What is essential?', options: ['No one should be able to question it', 'A person can review, explain and reverse decisions', 'Hide that AI is used', 'Collect as much personal data as possible'], answer: 1, why: 'High-impact decisions need accountability and a way to challenge them.' },
        { q: 'What should come first in an AI project?', options: ['Choosing the largest model', 'Understanding the problem and the people who have it', 'Designing a logo', 'Buying servers'], answer: 1, why: 'The problem determines whether and how AI helps.' },
        { q: 'Which constraint is worth designing for?', options: ['Intermittent connectivity', 'Unlimited free data for everyone', 'Identical devices', 'A single language for all users'], answer: 0, why: 'Real conditions decide whether a tool is usable.' },
        { q: 'What makes a portfolio project convincing?', options: ['Only a list of tools', 'A claim of perfect accuracy', 'A finished piece of work with how it was measured and its limits', 'Copied code without explanation'], answer: 2, why: 'It shows judgement as well as skill.' },
      ],
    },
  ],
  project: {
    title: 'An AI solution proposal with a first experiment',
    brief: 'Choose a real problem you understand. Propose whether and how AI should help, and show one small experiment: a trained model, a tested prompt workflow or a paper trial with real examples.',
    deliverables: ['A one to two page proposal using the project canvas', 'A link to your notebook, prompt tests or trial results', 'A short note on risks, who checks outputs and what you would do next'],
    checks: ['The problem is described from the point of view of the people who have it', 'The choice of AI, or a simpler method, is justified', 'Data source, permission and privacy are addressed', 'Success is measured in a way you could actually carry out', 'Limits and possible harms are stated honestly'],
  },
};
