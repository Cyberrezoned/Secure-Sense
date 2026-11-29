import type { Course } from '../types';

export const introSoftware: Course = {
  slug: 'introduction-to-software-development',
  title: 'Introduction to Software Development',
  tagline: 'Write your first programs, build a web page and work like a developer.',
  summary: 'A self-paced beginner course covering how software and the web work, programming basics in Python, HTML, CSS and JavaScript, calling an API, Git, testing and debugging.',
  level: 'Beginner',
  audience: 'Students, career changers and anyone who wants to start programming.',
  prerequisites: ['A computer (a phone is not enough for this course)', 'A free GitHub account', 'No programming experience needed'],
  outcomes: [
    'Explain how a program runs and how a browser talks to a server',
    'Write Python using variables, conditions, loops and functions',
    'Build a web page with HTML, CSS and JavaScript',
    'Fetch data from an API and show it on a page',
    'Use Git and GitHub to track and share your work',
    'Find and fix bugs, and write simple tests',
  ],
  modules: [
    {
      slug: 'how-software-works',
      title: 'How software works',
      summary: 'Programs, the web and the tools developers use.',
      lessons: [
        {
          slug: 'what-programs-are',
          title: 'What programs are',
          minutes: 10,
          body: `A program is a list of precise instructions a computer follows. Computers do exactly what they are told, quickly and without judgement, which is why instructions must be exact.

## From code to running program
You write source code in a programming language that people can read. Then:
- Compiled languages such as Go, Rust and C are translated into machine code before running.
- Interpreted languages such as Python and JavaScript are run by another program, the interpreter or runtime, which reads the code as it goes.

## Inputs, processing, outputs
Almost every program takes input (a form, a file, a tap), processes it (calculates, decides, stores) and produces output (a page, a message, a saved record). When you design a program, describe these three parts first.

## Languages and what they are used for
- Python: data, automation, AI and back-end services
- JavaScript and TypeScript: everything in the browser, and servers with Node.js
- Java and Kotlin: Android apps and large business systems
- Swift: iPhone apps
- SQL: asking questions of databases

> Your first language matters less than finishing small projects. Concepts transfer from one language to the next.`,
          activity: 'Pick an app you use daily. Write its inputs, processing and outputs for one feature, such as sending a payment.',
          takeaways: ['A program is a list of exact instructions.', 'Code is compiled or interpreted before it runs.', 'Design programs as inputs, processing and outputs.'],
        },
        {
          slug: 'how-the-web-works',
          title: 'How the web works',
          minutes: 12,
          body: `Most software today involves the web, so it helps to know what happens when you open a page.

## Clients and servers
Your browser is a client. It sends a request to a server, a computer that waits for requests and sends back responses.

## What happens when you visit a site
1. You type an address such as https://example.com.
2. DNS turns the name into an IP address.
3. The browser connects securely using HTTPS.
4. It sends an HTTP request, such as GET /courses.
5. The server responds with a status code and content, often HTML.
6. The browser reads the HTML, fetches the CSS, JavaScript and images it mentions, and draws the page.

## Status codes
- 200: OK
- 301 or 302: moved somewhere else
- 404: not found
- 500: the server had an error

## Front end and back end
The front end is what runs in the browser: HTML for structure, CSS for appearance, JavaScript for behaviour. The back end runs on servers: it checks permissions, applies business rules and talks to the database. An API is the set of requests the back end accepts.`,
          activity: 'Open your browser’s developer tools, go to the Network tab and load any website. Find the main HTML request, its status code and three other files it loaded.',
          takeaways: ['Browsers are clients that request content from servers.', 'DNS, HTTPS and HTTP work together to load a page.', 'Front ends run in the browser; back ends run on servers.'],
        },
        {
          slug: 'tools-of-the-trade',
          title: 'Tools of the trade',
          minutes: 11,
          body: `Developers rely on a small set of tools. Setting them up properly saves hours later.

## A code editor
Visual Studio Code is free, runs on Windows, macOS and Linux, and has extensions for every language. Install the Python extension for this course.

## The terminal
The terminal lets you run commands by typing. A few you will use often:

~~~
pwd          # where am I? (cd on its own on Windows)
ls           # list files (dir on Windows Command Prompt)
cd projects  # move into a folder
python --version
~~~

## Python
Install Python 3 from python.org or your system's app store. On Windows, tick "Add python.exe to PATH" during installation.

## Git
Git records the history of your code so you can see changes, undo mistakes and work with others. Install it from git-scm.com.

## Practising without installing
If your computer cannot install software, browser-based tools such as GitHub Codespaces or Replit give you an editor and terminal online.

> Keep all course work in one folder, such as "projects", so you always know where things are.`,
          activity: 'Install VS Code, Python and Git. In the terminal, run python --version and git --version and save a screenshot of the results.',
          takeaways: ['An editor, a terminal, a language runtime and Git are the core tools.', 'A few terminal commands go a long way.', 'Browser-based tools work if you cannot install software.'],
        },
      ],
      quiz: [
        { q: 'What does an interpreter do?', options: ['Designs the user interface', 'Runs code by reading it as it goes', 'Stores passwords', 'Draws images'], answer: 1, why: 'Interpreted languages are run by another program.' },
        { q: 'What does HTTP status 404 mean?', options: ['OK', 'Not found', 'Server error', 'Moved'], answer: 1, why: '404 means the requested resource was not found.' },
        { q: 'Which part of a web app usually checks permissions and talks to the database?', options: ['The CSS', 'The back end', 'The browser’s address bar', 'The font'], answer: 1, why: 'Back ends enforce rules and store data.' },
        { q: 'Which tool records the history of your code?', options: ['Git', 'DNS', 'CSS', 'A CDN'], answer: 0, why: 'Git tracks changes over time.' },
      ],
    },
    {
      slug: 'programming-basics',
      title: 'Programming basics',
      summary: 'Variables, decisions, loops and functions in Python.',
      lessons: [
        {
          slug: 'variables-and-types',
          title: 'Variables and types',
          minutes: 13,
          body: `A variable is a name that refers to a value. Values have types that decide what you can do with them.

## Your first program
Create a file called hello.py:

~~~
name = "Amaka"
age = 24
price = 1500.50
is_member = True

print("Hello,", name)
print("Next year you will be", age + 1)
~~~

Run it in the terminal with python hello.py.

## Common types
- str: text, in quotes, such as "Lagos"
- int: whole numbers, such as 24
- float: numbers with decimals, such as 1500.50
- bool: True or False
- list: an ordered collection, such as ["maize", "rice", "beans"]
- dict: named values, such as {"name": "Amaka", "city": "Abuja"}

## Input and conversion
input() always gives text. Convert it before doing maths:

~~~
bags = int(input("How many bags? "))
print("Total weight:", bags * 50, "kg")
~~~

## Naming
Use clear names in lower case with underscores, such as total_price. Code is read far more often than it is written.`,
          activity: 'Write a program that asks for an item name, its price and a quantity, then prints the total cost in a full sentence.',
          takeaways: ['Variables name values.', 'Types such as str, int, float, bool, list and dict decide what you can do.', 'Convert input text before doing calculations.'],
        },
        {
          slug: 'decisions-and-loops',
          title: 'Decisions and loops',
          minutes: 13,
          body: `Programs become useful when they make decisions and repeat work.

## Decisions with if
~~~
score = int(input("Quiz score: "))

if score >= 70:
    print("Passed")
elif score >= 50:
    print("Close. Try again")
else:
    print("Review the lesson first")
~~~

Python uses indentation, four spaces, to show which lines belong to each branch.

## Repeating with for
A for loop runs once for each item in a collection:

~~~
deliveries = [12, 8, 15, 10]
total = 0
for crates in deliveries:
    total = total + crates
print("Total crates:", total)
~~~

## Repeating with while
A while loop runs as long as a condition is true:

~~~
attempts = 0
while attempts < 3:
    print("Attempt", attempts + 1)
    attempts += 1
~~~

Make sure the condition eventually becomes false, or the loop never ends.

## Comparisons
== equal, != not equal, < less than, >= greater than or equal. Combine them with and, or and not.`,
          activity: 'Write a program that goes through a list of five quiz scores, prints pass or fail for each, and at the end prints how many passed.',
          takeaways: ['if, elif and else choose between paths.', 'for loops repeat for each item; while loops repeat while a condition holds.', 'Indentation shows which lines belong together in Python.'],
        },
        {
          slug: 'functions',
          title: 'Functions',
          minutes: 12,
          body: `A function is a named, reusable block of code. Functions let you break a big problem into small parts you can test and reuse.

## Defining and calling
~~~
def delivery_fee(distance_km):
    base = 500
    per_km = 120
    return base + distance_km * per_km

print(delivery_fee(10))   # 1700
print(delivery_fee(25))   # 3500
~~~

- def starts the definition.
- distance_km is a parameter: a value the function receives.
- return sends a result back to whoever called it.

## Good functions
- Do one job, described by the name
- Take what they need as parameters instead of reading global variables
- Return a value rather than printing, so other code can use the result

## Using libraries
Python comes with many ready-made functions in its standard library:

~~~
import random
import datetime

print(random.choice(["red", "green", "blue"]))
print(datetime.date.today())
~~~

Others are installed with pip, such as pip install requests for calling web APIs.`,
          activity: 'Write a function that takes a list of prices and returns the total with 7.5% VAT added. Call it with two different lists.',
          takeaways: ['Functions package reusable steps with a name.', 'Parameters bring values in; return sends results out.', 'Libraries give you tested functions to reuse.'],
        },
      ],
      quiz: [
        { q: 'What type is the value "Lagos"?', options: ['int', 'str', 'bool', 'float'], answer: 1, why: 'Text in quotes is a string.' },
        { q: 'input() returns text. What must you do before multiplying it?', options: ['Nothing', 'Convert it, for example with int()', 'Print it twice', 'Put it in a list'], answer: 1, why: 'Text must be converted to a number first.' },
        { q: 'What does this print? for n in [1, 2, 3]: print(n * 2)', options: ['1 2 3', '2 4 6', '6', 'Nothing'], answer: 1, why: 'Each item is doubled and printed.' },
        { q: 'What does return do in a function?', options: ['Ends the program', 'Sends a result back to the caller', 'Prints to the screen', 'Deletes the function'], answer: 1, why: 'return passes a value back.' },
      ],
    },
    {
      slug: 'building-for-the-web',
      title: 'Building for the web',
      summary: 'HTML, CSS, JavaScript and calling an API.',
      lessons: [
        {
          slug: 'html-and-css',
          title: 'HTML and CSS',
          minutes: 14,
          body: `HTML describes what is on a page. CSS describes how it looks.

## HTML structure
~~~
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Market prices</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <main>
      <h1>Market prices</h1>
      <p>Prices for this week.</p>
      <ul>
        <li>Maize: 45,000 per bag</li>
        <li>Rice: 80,000 per bag</li>
      </ul>
      <a href="about.html">About this page</a>
    </main>
  </body>
</html>
~~~

Use elements for their meaning: one h1 per page, h2 for sections, p for paragraphs, button for actions, and alt text on every img.

## CSS styling
~~~
body { font-family: system-ui, sans-serif; margin: 0; }
main { max-width: 40rem; margin: 0 auto; padding: 1rem; }
h1 { color: #0c5040; }
@media (min-width: 48rem) {
  main { padding: 2rem; }
}
~~~

The viewport tag and media queries make the page work on phones, which is where most Nigerian users browse.`,
          activity: 'Build a one-page site about a topic you know with a heading, two sections, a list, an image with alt text and a link. Style it so it reads well on a phone.',
          takeaways: ['HTML gives meaning and structure; CSS gives appearance.', 'Use the right element for each purpose and add alt text.', 'Design for phones with the viewport tag and media queries.'],
        },
        {
          slug: 'javascript-in-the-browser',
          title: 'JavaScript in the browser',
          minutes: 14,
          body: `JavaScript makes pages respond to people: clicks, typing and new data.

## Adding a script
Put this before the closing body tag, or in a separate file loaded with script src:

~~~
<label for="bags">Bags</label>
<input id="bags" type="number" min="0">
<button id="calc">Calculate</button>
<p id="result"></p>

<script>
  const button = document.getElementById("calc");
  button.addEventListener("click", function () {
    const bags = Number(document.getElementById("bags").value);
    const total = bags * 45000;
    document.getElementById("result").textContent =
      "Total: " + total.toLocaleString("en-NG") + " naira";
  });
</script>
~~~

## The ideas behind it
- The DOM is the browser's model of the page that JavaScript can read and change.
- Events such as click, input and submit run your code at the right moment.
- const and let declare variables; use const unless the value changes.

## Safety habit
Use textContent, not innerHTML, when showing text people typed. innerHTML can run code hidden in the text, a vulnerability called cross-site scripting.

## Debugging
Open the browser's developer tools and use the Console tab. console.log(value) prints values while you work.`,
          activity: 'Add a calculator to your page: two inputs and a button that shows a result. Use console.log to check values while you build it.',
          takeaways: ['JavaScript reacts to events and changes the DOM.', 'Use textContent for text people typed.', 'The browser console is your first debugging tool.'],
        },
        {
          slug: 'talking-to-an-api',
          title: 'Talking to an API',
          minutes: 13,
          body: `An API lets one program ask another for data. Most web APIs send data as JSON, a text format of objects and lists.

## JSON looks like this
~~~
{ "city": "Abuja", "temperature": 31, "conditions": ["sunny", "dry"] }
~~~

## Fetching data in JavaScript
~~~
async function loadQuote() {
  const output = document.getElementById("quote");
  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) throw new Error("Request failed: " + response.status);
    const data = await response.json();
    output.textContent = data.quote + " (" + data.author + ")";
  } catch (error) {
    output.textContent = "Could not load a quote. Try again later.";
  }
}
loadQuote();
~~~

## The pattern
1. Send a request with fetch.
2. Check the response worked.
3. Read the JSON.
4. Show it, using textContent.
5. Handle failure with a clear message, because networks fail, especially on mobile data.

## Keys and limits
Many APIs need a key. Never put a secret key in front-end code: anyone can read it. Keep secret keys on a server. Read each API's documentation for limits and terms of use.`,
          activity: 'Choose a free public API with no key, such as dummyjson.com or a public holiday API, and show three items from it on your page with an error message for failures.',
          takeaways: ['APIs return data, usually as JSON.', 'fetch, check, read, show and handle errors.', 'Never put secret API keys in browser code.'],
        },
      ],
      quiz: [
        { q: 'Which element should hold the main heading of a page?', options: ['p', 'h1', 'li', 'div'], answer: 1, why: 'Each page should have one h1.' },
        { q: 'Why use textContent instead of innerHTML for text people typed?', options: ['It is faster to type', 'It prevents hidden code running (cross-site scripting)', 'It changes colours', 'It is required by HTML'], answer: 1, why: 'innerHTML can execute injected markup.' },
        { q: 'What format do most web APIs return?', options: ['JSON', 'MP3', 'PNG', 'ZIP'], answer: 0, why: 'JSON is the common data format.' },
        { q: 'Where should a secret API key be kept?', options: ['In front-end JavaScript', 'On a server', 'In the page title', 'In a public GitHub file'], answer: 1, why: 'Anything in the browser can be read by anyone.' },
      ],
    },
    {
      slug: 'working-like-a-developer',
      title: 'Working like a developer',
      summary: 'Git, testing, debugging and next steps.',
      lessons: [
        {
          slug: 'git-and-github',
          title: 'Git and GitHub',
          minutes: 13,
          body: `Git tracks every change to your code. GitHub stores Git repositories online so you can back them up, share them and collaborate.

## The basic cycle
~~~
git init                    # start tracking a folder
git status                  # what has changed?
git add index.html          # choose changes to save
git commit -m "Add price list"
git log --oneline           # see history
~~~

A commit is a saved snapshot with a message. Write messages that say what changed and why, such as "Add delivery fee calculator".

## Sharing on GitHub
1. Create an empty repository on GitHub.
2. Connect and upload:

~~~
git remote add origin https://github.com/your-name/market-prices.git
git branch -M main
git push -u origin main
~~~

## Branches
A branch is a separate line of work. Create one for each feature, then merge it when it works:

~~~
git switch -c add-search
~~~

On GitHub, a pull request proposes merging a branch and lets others review the changes.

## Protect secrets
Never commit passwords or keys. List files such as .env in a .gitignore file so Git ignores them.`,
          activity: 'Put your web page in a Git repository, make three commits with clear messages, and push it to GitHub. Add a README describing the project.',
          takeaways: ['Commits are saved snapshots with messages.', 'GitHub hosts repositories for backup and collaboration.', 'Use branches for features and never commit secrets.'],
        },
        {
          slug: 'testing-and-debugging',
          title: 'Testing and debugging',
          minutes: 13,
          body: `Every developer writes bugs. Good developers find them quickly and stop them coming back.

## Reading errors
Error messages tell you what went wrong and where. Read the last line first for the error type, then find the file and line number. Search the exact message online if it is unfamiliar.

## A debugging method
1. Reproduce the bug reliably.
2. Form a guess about the cause.
3. Check it: print values, or use your editor's debugger to pause and inspect.
4. Fix the cause, not just the symptom.
5. Confirm the fix and add a test so it stays fixed.

Explaining the problem out loud, even to an object on your desk, often reveals the answer. Developers call this rubber duck debugging.

## Automated tests
A test is code that checks other code. With Python's pytest:

~~~
# test_fees.py
from fees import delivery_fee

def test_short_trip():
    assert delivery_fee(10) == 1700

def test_zero_distance():
    assert delivery_fee(0) == 500
~~~

Run pytest in the terminal. Tests let you change code with confidence, because they tell you at once if something broke.`,
          activity: 'Write three pytest tests for your VAT function from module 2, including an empty list. Break the function on purpose and watch a test fail.',
          takeaways: ['Read error messages from the last line up.', 'Reproduce, guess, check, fix, then add a test.', 'Automated tests let you change code with confidence.'],
        },
        {
          slug: 'careers-and-next-steps',
          title: 'Careers and next steps',
          minutes: 10,
          body: `Software development offers many paths. You do not need to choose forever now; start with one and build real things.

## Common paths
- Front-end developer: builds what users see in the browser
- Back-end developer: builds APIs, business rules and data storage
- Full-stack developer: works on both
- Mobile developer: builds Android and iPhone apps
- Data or AI engineer: builds pipelines and applications on data and models
- QA or test engineer: designs and automates tests

## How to grow
1. Build small projects that solve problems you understand, such as a price tracker for a local market.
2. Put each one on GitHub with a clear README and screenshots.
3. Read other people's code and contribute small fixes to open-source projects.
4. Learn one framework well after the basics, such as React for front end or FastAPI for back end.
5. Join a community: local meetups, online forums and study groups.

## Using AI assistants
AI coding assistants can explain errors and draft code. Read and test everything they produce, and make sure you understand it. Employers test understanding, not copying.

The Advanced Software Development course, unlocked when you finish this one, covers APIs, databases, authentication, testing, security and deployment.`,
          activity: 'Plan your next project: the problem, who it helps, three features, and the technologies you will use. Create its empty GitHub repository with a README.',
          takeaways: ['Start with one path and build real projects.', 'Public repositories with good READMEs are your portfolio.', 'Use AI assistants, but understand and test everything.'],
        },
      ],
      quiz: [
        { q: 'What does git commit do?', options: ['Uploads to GitHub', 'Saves a snapshot of chosen changes with a message', 'Deletes the repository', 'Installs Python'], answer: 1, why: 'A commit records a snapshot locally.' },
        { q: 'Which file stops Git tracking files such as .env?', options: ['README.md', '.gitignore', 'index.html', 'package.json'], answer: 1, why: '.gitignore lists files Git should ignore.' },
        { q: 'What is the first step in debugging?', options: ['Rewrite everything', 'Reproduce the bug reliably', 'Delete the tests', 'Ask for a new laptop'], answer: 1, why: 'You must see the bug to fix it.' },
        { q: 'How should you treat code from an AI assistant?', options: ['Copy it without reading', 'Read, understand and test it', 'Never use it', 'Only use it for comments'], answer: 1, why: 'You are responsible for code you ship.' },
      ],
    },
  ],
  project: {
    title: 'A small web app that uses real data',
    brief: 'Build a web page that solves a small real problem, fetches data from a public API or a JSON file, and is published with its code on GitHub.',
    deliverables: ['The live address of your page (GitHub Pages, Netlify or similar)', 'The GitHub repository with at least five meaningful commits', 'A README with the problem, how to use it and what you would add next', 'At least three automated tests for any Python or JavaScript logic'],
    checks: ['The page works on a phone screen', 'Data loads, and a clear message shows if it fails', 'Text from users or APIs is shown with textContent', 'No secret keys are in the code', 'The tests run and pass'],
  },
};
