import type { Course } from '../types';

export const advancedSoftware: Course = {
  slug: 'advanced-software-development',
  title: 'Advanced Software Development',
  tagline: 'Build, test, secure and ship a full-stack application.',
  summary: 'The next stage after Introduction to Software Development: building APIs, databases and authentication, automated testing, secure coding, front-end applications with React, deployment and teamwork.',
  level: 'Advanced',
  audience: 'Learners who finished Introduction to Software Development and want to build production-quality applications.',
  prerequisites: ['Introduction to Software Development completed', 'Comfort with Git, the terminal and basic JavaScript', 'Node.js 22 or later installed'],
  requires: 'introduction-to-software-development',
  outcomes: [
    'Build a REST API with validation and proper status codes',
    'Design a relational schema and query it safely',
    'Add authentication and authorisation that protect each record',
    'Write unit, integration and end-to-end tests',
    'Apply secure coding practices from the OWASP guidance',
    'Deploy with environment configuration, logging and error tracking',
  ],
  modules: [
    {
      slug: 'back-end',
      title: 'Back end',
      summary: 'APIs, databases and authentication.',
      lessons: [
        {
          slug: 'building-an-api',
          title: 'Building an API',
          minutes: 15,
          body: `A REST API exposes resources, such as courses or orders, at addresses, and uses HTTP methods to act on them.

## Methods and status codes
- GET /courses lists courses; GET /courses/42 reads one. Success is 200.
- POST /courses creates one. Success is 201 Created.
- PATCH /courses/42 updates part of one; DELETE /courses/42 removes it.
- Errors: 400 bad input, 401 not signed in, 403 not allowed, 404 not found, 409 conflict, 500 server error.

## A small API with Express

~~~
import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const NewCourse = z.object({ title: z.string().min(3).max(120), level: z.enum(["Beginner", "Advanced"]) });
const courses = [];

app.get("/courses", (req, res) => res.json(courses));

app.post("/courses", (req, res) => {
  const parsed = NewCourse.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid course", details: parsed.error.issues });
  const course = { id: courses.length + 1, ...parsed.data };
  courses.push(course);
  res.status(201).json(course);
});

app.listen(3000);
~~~

## Design habits
- Validate every input on the server, even if the front end already did.
- Return consistent error shapes so clients can handle them.
- Paginate lists: GET /courses?page=2&limit=20.
- Version breaking changes, for example /v2/courses.`,
          activity: 'Build this API, add GET /courses/:id with a 404 for missing courses, and test every route with curl or a REST client.',
          takeaways: ['Use HTTP methods and status codes consistently.', 'Validate every input on the server.', 'Paginate lists and keep error shapes consistent.'],
        },
        {
          slug: 'databases-and-sql',
          title: 'Databases and SQL',
          minutes: 15,
          body: `Data in memory disappears when the server restarts. A database keeps it safely and lets many users work at once.

## Designing tables
~~~
create table learners (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

create table enrolments (
  learner_id uuid not null references learners(id) on delete cascade,
  course_slug text not null,
  progress int not null default 0 check (progress between 0 and 100),
  primary key (learner_id, course_slug)
);
~~~

- Primary keys identify each row.
- Foreign keys link tables and keep them consistent.
- Constraints such as unique and check stop bad data at the source.

## Querying safely
Always use parameters. Never build SQL by joining strings with user input:

~~~
const { rows } = await pool.query(
  "select course_slug, progress from enrolments where learner_id = $1",
  [learnerId]
);
~~~

## Migrations
Change the schema through migration files kept in Git, applied in order by a tool such as Prisma, Drizzle or node-pg-migrate. Everyone's database then matches the code.

## Indexes
Add an index on columns you filter or join by often. Check slow queries with EXPLAIN.`,
          activity: 'Create these tables in PostgreSQL (locally or a free Supabase project), connect your API to them, and replace the in-memory list.',
          takeaways: ['Keys and constraints keep data correct.', 'Always use parameterised queries.', 'Manage schema changes with migrations in Git.'],
        },
        {
          slug: 'authentication',
          title: 'Authentication and authorisation',
          minutes: 14,
          body: `Authentication answers "who are you?". Authorisation answers "what may you do?". Most serious bugs live in the second.

## Authentication options
- Use a proven service or library: Supabase Auth, Auth0, Clerk, or your framework's auth library. Do not write password storage yourself.
- If you store passwords, hash them with a slow algorithm built for passwords, such as Argon2 or bcrypt. Never store them in plain text or with fast hashes such as MD5.
- Offer MFA and passwordless options such as email links or passkeys.

## Sessions and tokens
After sign-in, the server issues a session cookie or a token. Cookies should be HttpOnly, Secure and SameSite so scripts cannot read them and other sites cannot misuse them. Sessions should expire.

## Authorisation on every request
Check on the server that this user may act on this record, every time:

~~~
const enrolment = await getEnrolment(req.params.id);
if (!enrolment) return res.status(404).end();
if (enrolment.learner_id !== req.user.id) return res.status(403).end();
~~~

Databases can enforce this too. PostgreSQL row level security, used by Supabase, adds a rule such as "a learner can only read rows where learner_id equals their user id", so a missed check in code does not leak data.`,
          activity: 'Add sign-in to your API using a hosted auth service, then make each learner able to read only their own enrolments. Prove another user gets 403 or no rows.',
          takeaways: ['Use proven auth services; never store plain passwords.', 'Cookies should be HttpOnly, Secure and SameSite.', 'Check ownership on every request, ideally also in the database.'],
        },
      ],
      quiz: [
        { q: 'Which status code fits a successful POST that created a record?', options: ['200', '201', '404', '500'], answer: 1, why: '201 Created signals a new resource.' },
        { q: 'Why validate input on the server when the front end already does?', options: ['It is not needed', 'Anyone can send requests that skip the front end', 'It makes pages prettier', 'It reduces storage'], answer: 1, why: 'Requests can be crafted directly.' },
        { q: 'How should passwords be stored?', options: ['Plain text', 'MD5 hashes', 'With a slow password hash such as Argon2 or bcrypt', 'In a cookie'], answer: 2, why: 'Slow hashes resist cracking.' },
        { q: 'A signed-in user requests another learner’s enrolment. What should the API return?', options: ['The record', '403 or 404', '201', 'A redirect to the homepage'], answer: 1, why: 'Authorisation must block access to others’ records.' },
      ],
    },
    {
      slug: 'quality-and-security',
      title: 'Quality and security',
      summary: 'Testing, clean code and secure coding.',
      lessons: [
        {
          slug: 'automated-testing',
          title: 'Automated testing',
          minutes: 14,
          body: `Automated tests let teams change code quickly without breaking what works.

## Kinds of test
- Unit tests check one function in isolation. Fast, many of them.
- Integration tests check parts working together, such as an API route with a real test database.
- End-to-end tests drive the real application in a browser, as a user would. Slow, a few of them for key journeys.

This shape, many unit tests and few end-to-end tests, is often called the testing pyramid.

## A unit test with Vitest
~~~
import { describe, it, expect } from "vitest";
import { progressPercent } from "./progress";

describe("progressPercent", () => {
  it("rounds to a whole number", () => {
    expect(progressPercent(1, 3)).toBe(33);
  });
  it("handles a course with no steps", () => {
    expect(progressPercent(0, 0)).toBe(0);
  });
});
~~~

## An end-to-end test with Playwright
~~~
test("learner completes a lesson", async ({ page }) => {
  await page.goto("/learn/introduction-to-ai");
  await page.getByRole("link", { name: "Start the course" }).click();
  await page.getByRole("button", { name: "Mark complete and continue" }).click();
  await expect(page.getByText("Step 2 of")).toBeVisible();
});
~~~

## What to test
Test behaviour that matters to users and edge cases: empty lists, zero, very long input, missing permissions. Run tests in CI on every pull request.`,
          activity: 'Write five unit tests and one integration test for your API, including at least two edge cases. Run them in a GitHub Actions workflow.',
          takeaways: ['Unit, integration and end-to-end tests cover different risks.', 'Keep many fast tests and a few end-to-end tests.', 'Test edge cases and run tests in CI.'],
        },
        {
          slug: 'clean-code-and-review',
          title: 'Clean code and code review',
          minutes: 12,
          body: `Code is read many more times than it is written. Clear code is cheaper to change and has fewer bugs.

## Habits that keep code clear
- Names say what things are: overdueInvoices, not list2.
- Functions do one thing and stay short.
- Avoid deep nesting: return early when a check fails.
- Remove dead code instead of commenting it out; Git keeps the history.
- Comments explain why, not what. The code already shows what.
- Use a formatter (Prettier) and a linter (ESLint) so style is automatic.

## Before and after
~~~
// Hard to follow
function f(u) { if (u) { if (u.active) { if (u.paid) { return true } } } return false }

// Clear
function canStartAdvancedCourse(learner) {
  if (!learner) return false;
  return learner.active && learner.paid;
}
~~~

## Code review
A pull request is a chance to catch bugs and share knowledge.
- Keep pull requests small and focused, with a description of what and why.
- Reviewers check correctness, security, tests and readability before style.
- Comment on the code, not the person, and suggest alternatives.
- Authors respond to every comment, even with "done".`,
          activity: 'Refactor one messy function from your earlier work using these habits. Open a pull request with a description and ask someone to review it.',
          takeaways: ['Clear names and small functions make code easy to change.', 'Formatters and linters handle style automatically.', 'Small, well-described pull requests get better reviews.'],
        },
        {
          slug: 'secure-coding',
          title: 'Secure coding',
          minutes: 14,
          body: `Security is part of writing code, not a later step. The OWASP Top 10 and the OWASP Cheat Sheet Series are free, practical guides.

## Core practices
1. Validate input on the server with an allow-list of what is acceptable.
2. Use parameterised queries for every database call.
3. Encode output: let your framework escape text, and never insert user input into HTML with innerHTML or similar.
4. Check authorisation on every request, for every record.
5. Keep secrets in environment variables or a secrets manager, never in Git.
6. Keep dependencies updated: run npm audit or use Dependabot.
7. Return generic error messages to users and log details on the server.
8. Rate-limit sign-in, password reset and other sensitive routes.

## Security headers
Set headers such as Content-Security-Policy, Strict-Transport-Security and X-Content-Type-Options. Many frameworks and hosts can add them for you.

## File uploads
Check type and size, store uploads outside the web root or in object storage, give them random names, and never run them.

## Logging safely
Log who did what and when, but never log passwords, tokens or full card numbers.

> Ask of every feature: what happens if someone sends something I did not expect?`,
          activity: 'Review your own API against the eight core practices. Fix at least three gaps and record each fix in a commit message.',
          takeaways: ['Validate input, parameterise queries and encode output.', 'Check authorisation and protect secrets.', 'Update dependencies and rate-limit sensitive routes.'],
        },
      ],
      quiz: [
        { q: 'Which tests should you have the most of?', options: ['End-to-end tests', 'Unit tests', 'Manual tests', 'None'], answer: 1, why: 'Unit tests are fast and cheap.' },
        { q: 'What should comments mainly explain?', options: ['What each line does', 'Why the code is written this way', 'The author’s name', 'Nothing'], answer: 1, why: 'The code shows what; comments explain why.' },
        { q: 'Where should API secrets live?', options: ['In the Git repository', 'In environment variables or a secrets manager', 'In front-end code', 'In error messages'], answer: 1, why: 'Secrets must stay out of code and logs.' },
        { q: 'Which route most needs rate limiting?', options: ['The about page', 'Sign-in and password reset', 'The logo image', 'The privacy policy'], answer: 1, why: 'Attackers try passwords and resets repeatedly.' },
      ],
    },
    {
      slug: 'front-end-apps',
      title: 'Front-end applications',
      summary: 'Components, forms, accessibility and performance.',
      lessons: [
        {
          slug: 'components-and-state',
          title: 'Components and state',
          minutes: 14,
          body: `Modern front ends are built from components: small, reusable pieces of interface. React is the most widely used library.

## A component
~~~
import { useState } from "react";

export function LessonCounter({ total }) {
  const [done, setDone] = useState(0);
  const percent = total ? Math.round((done / total) * 100) : 0;
  return (
    <section>
      <p>{done} of {total} lessons complete ({percent}%)</p>
      <button onClick={() => setDone(Math.min(done + 1, total))}>Mark next lesson done</button>
    </section>
  );
}
~~~

## Props and state
- Props are inputs passed in by the parent, such as total.
- State is data the component owns and changes, such as done. Changing state re-renders the component.
- Derive values such as percent from state instead of storing them separately.

## Where state should live
Keep state in the lowest component that needs it. When several components need the same data, move it to their shared parent. Data from the server is best handled by your framework's data loading or a library such as TanStack Query, which handles caching and refreshing.

## Frameworks
Next.js, Remix and similar frameworks add routing, server rendering and data loading on top of React. Server rendering sends ready HTML, which helps speed and search engines.`,
          activity: 'Build a React component that shows a list of courses from your API, with loading and error states, and a filter by level.',
          takeaways: ['Interfaces are built from reusable components.', 'Props come in; state is owned and triggers re-renders.', 'Keep state as low as possible and derive what you can.'],
        },
        {
          slug: 'forms-and-validation',
          title: 'Forms and validation',
          minutes: 12,
          body: `Forms are where users give you data, and where many frustrations and bugs happen.

## Good form habits
- Every input has a visible label connected to it.
- Use the right input type: email, tel, number, date. Phones then show the right keyboard.
- Mark required fields and explain formats before people type, not after.
- Validate as people finish a field, and again on submit.
- Show errors next to the field in plain words: "Enter an email address like name@example.com".
- Keep what people typed when there is an error.
- Disable the submit button while sending, and confirm success clearly.

## Share the rules
Define validation once, for example with a Zod schema, and use it in both the browser and the server. The browser check is for convenience; the server check is for safety.

~~~
const Enrolment = z.object({
  email: z.string().email("Enter a valid email address"),
  course: z.enum(["introduction-to-ai", "advanced-cybersecurity"]),
});
~~~

## Network failures
On unstable connections, requests fail. Tell the user what happened, keep their input, and let them retry.`,
          activity: 'Build an enrolment form with labelled inputs, field-level errors and a shared Zod schema used by both the form and your API.',
          takeaways: ['Labels, input types and clear errors make forms usable.', 'Define validation once and use it on both sides.', 'Keep input and allow retry when the network fails.'],
        },
        {
          slug: 'accessibility-and-performance',
          title: 'Accessibility and performance',
          minutes: 13,
          body: `An application works only if people can use it, whatever their abilities, devices or connection.

## Accessibility essentials
- Use semantic HTML: button for actions, a for navigation, headings in order.
- Everything works with a keyboard, and focus is always visible.
- Images have alt text; icons that act as buttons have accessible names.
- Text has enough contrast: at least 4.5 to 1 for normal text.
- Do not rely on colour alone to show meaning.
- Respect prefers-reduced-motion for animation.
The Web Content Accessibility Guidelines (WCAG) 2.2 are the standard reference. Test with a keyboard and a screen reader such as NVDA or VoiceOver.

## Performance essentials
Many users browse on mid-range Android phones and mobile data, so performance is a feature.
- Ship less JavaScript; render on the server where possible.
- Compress and correctly size images, using modern formats such as WebP or AVIF.
- Lazy-load content below the fold.
- Cache static files with long lifetimes.

## Measure
Lighthouse in Chrome developer tools reports performance and accessibility. Google's Core Web Vitals measure loading (LCP), responsiveness (INP) and layout stability (CLS) for real users.`,
          activity: 'Run Lighthouse on your app. Fix the two biggest accessibility issues and the two biggest performance issues, and record the scores before and after.',
          takeaways: ['Semantic HTML, keyboard access and contrast are the basics.', 'Performance matters for mobile users on limited data.', 'Measure with Lighthouse and Core Web Vitals.'],
        },
      ],
      quiz: [
        { q: 'In React, what are props?', options: ['Data a component owns and changes', 'Inputs passed in by the parent', 'CSS files', 'Database tables'], answer: 1, why: 'Props come from the parent; state is owned.' },
        { q: 'Why validate in the browser as well as the server?', options: ['For convenience and fast feedback; the server check is for safety', 'Because the server cannot validate', 'To hide errors', 'It replaces the server check'], answer: 0, why: 'Browser checks help users; server checks protect data.' },
        { q: 'What is the minimum contrast ratio for normal text in WCAG?', options: ['1.5 to 1', '3 to 1', '4.5 to 1', '10 to 1'], answer: 2, why: 'WCAG AA requires 4.5 to 1 for normal text.' },
        { q: 'Which change most helps users on slow mobile data?', options: ['Adding more JavaScript', 'Shipping less JavaScript and optimised images', 'Larger images', 'Disabling caching'], answer: 1, why: 'Less to download means faster pages.' },
      ],
    },
    {
      slug: 'shipping',
      title: 'Shipping',
      summary: 'Deployment, observability and teamwork.',
      lessons: [
        {
          slug: 'deployment-and-environments',
          title: 'Deployment and environments',
          minutes: 13,
          body: `Shipping means getting working code to users safely and repeatedly.

## Environments
- Development: your machine
- Preview or staging: a copy of production for testing each change
- Production: what real users see
Each environment has its own database and secrets. Never test with real users' data in development.

## Configuration
Follow the twelve-factor principle: store configuration in environment variables, not code. Keep a .env.example file listing every variable without values, so others know what to set.

## Hosting options
- Platforms such as Vercel, Netlify, Render and Railway deploy from Git and give a preview address for every pull request.
- Containers on cloud services such as Google Cloud Run or AWS App Runner.
- Virtual machines when you need full control, with more to manage.

## Safe database changes
Deploy schema changes that work with both the old and new code, then the code, then clean up. For example, add a new column first, start writing to it, and only later remove the old one.

## Rollback
Know how to return to the previous version within minutes, and practise it.`,
          activity: 'Deploy your full-stack app with a preview environment for pull requests and production from main. Document every environment variable in .env.example.',
          takeaways: ['Separate environments each with their own data and secrets.', 'Configuration belongs in environment variables.', 'Make schema changes backwards compatible and know how to roll back.'],
        },
        {
          slug: 'observability-and-errors',
          title: 'Observability and errors',
          minutes: 12,
          body: `Once real people use your app, you need to know when it breaks before they tell you.

## Error tracking
Tools such as Sentry capture errors from the browser and server with the stack trace, the browser and the steps that led there. Group errors, fix the most frequent first, and remove personal data before sending.

## Structured logs
Log in JSON with consistent fields so logs can be searched:

~~~
logger.info({ event: "lesson_completed", course: "introduction-to-ai", step: "how-we-got-here", ms: 182 });
~~~

Include a request ID so you can follow one request through the system. Never log passwords, tokens or full personal records.

## Health checks and uptime
Add a health endpoint that checks the app and its database, and use an uptime monitor to call it every minute and alert you if it fails.

## Product analytics
Measure whether features are used, for example how many learners finish module one. Collect only what you need, explain it in your privacy policy, and respect consent.

## Handling errors in code
Catch errors where you can do something useful, show users a helpful message, and let unexpected errors reach your error tracker rather than hiding them.`,
          activity: 'Add error tracking and structured logging to your app. Trigger a test error and find it in your dashboard with its request ID.',
          takeaways: ['Error tracking shows what broke and where.', 'Structured logs with request IDs make problems traceable.', 'Health checks and uptime monitors alert you first.'],
        },
        {
          slug: 'working-in-a-team',
          title: 'Working in a team',
          minutes: 11,
          body: `Most software is built by teams. How a team works decides how well it ships.

## Agile in practice
Teams work in short cycles, often one or two weeks. They plan a small set of work, build it, show it to users or stakeholders, and adjust. The point is fast feedback, not ceremonies.

## Writing good tickets
A good ticket states the problem, who it helps, what done looks like, and how to test it. For example: "As a learner, I can see my quiz scores on my account page. Done when each quiz shows my best score and pass or fail, tested on mobile."

## Estimating
Break work into pieces small enough to finish in a day or two. Uncertainty shrinks as pieces get smaller. Say early when something is bigger than expected.

## Communication
- Write things down: decisions, designs and how to run the project.
- Ask for help after a reasonable effort, with what you tried.
- Give and receive review feedback with respect.

## Documentation
Keep a README with how to install, run, test and deploy. Record significant decisions in short architecture decision records.

Teams that communicate clearly and ship small changes often outperform teams of stronger individuals who do not.`,
          activity: 'Write five tickets for the next features of your final project, each with a problem, done criteria and test steps. Estimate each in days.',
          takeaways: ['Short cycles give fast feedback.', 'Good tickets define done and how to test it.', 'Clear writing and small changes make teams effective.'],
        },
      ],
      quiz: [
        { q: 'Where should configuration such as database addresses live?', options: ['Hard-coded in source files', 'In environment variables', 'In the page title', 'In commit messages'], answer: 1, why: 'Environment variables keep config out of code.' },
        { q: 'How should you remove an old database column safely?', options: ['Drop it first, then change code', 'Add the new column, switch code to it, then remove the old one later', 'Never change the schema', 'Rename tables randomly'], answer: 1, why: 'Backwards-compatible steps avoid downtime.' },
        { q: 'What should never be written to logs?', options: ['Event names', 'Request IDs', 'Passwords and tokens', 'Timings'], answer: 2, why: 'Secrets in logs can be stolen.' },
        { q: 'What makes a ticket useful?', options: ['Only a title', 'The problem, who it helps, done criteria and test steps', 'The developer’s salary', 'A deadline only'], answer: 1, why: 'Clear done criteria prevent misunderstandings.' },
      ],
    },
  ],
  project: {
    title: 'A deployed full-stack application',
    brief: 'Build and deploy a small full-stack application, such as a course progress tracker or a market price board, with sign-in, a database, tests and monitoring.',
    deliverables: ['The live application address', 'The repository with README, .env.example, tests and CI workflow', 'A short security review against the secure coding practices', 'A Lighthouse report and a screenshot of error tracking (with personal data hidden)'],
    checks: ['Users can only see and change their own data', 'Inputs are validated on the server and queries are parameterised', 'Tests run in CI and pass', 'No secrets are in the repository', 'The app works with a keyboard and on a phone'],
  },
};
