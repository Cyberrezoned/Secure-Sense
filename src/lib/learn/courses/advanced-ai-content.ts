import type { Course } from '../types';

export const advancedAiContent: Course = {
  slug: 'advanced-ai-for-content-creation',
  title: 'Advanced AI for Content Creation',
  tagline: 'Run a content system: strategy, production, analytics and income, with AI used responsibly.',
  summary: 'The next stage after AI for Content Creation: content strategy, audience research, repeatable AI production workflows, quality control, analytics and experiments, search and discovery, income and the rules on disclosure and rights.',
  level: 'Advanced',
  audience: 'Creators, social media managers and small brands who finished AI for Content Creation.',
  prerequisites: ['AI for Content Creation completed', 'At least one active social media account or channel', 'Access to an AI assistant and a basic design or video tool'],
  requires: 'ai-for-content-creation',
  outcomes: [
    'Write a content strategy with pillars, audience and goals',
    'Research an audience with data and AI, and check what AI suggests',
    'Build a prompt library and style guide for consistent output',
    'Run a quality check that catches errors before publishing',
    'Read platform analytics and run simple content experiments',
    'Plan income streams and disclose sponsorship and AI use correctly',
  ],
  modules: [
    {
      slug: 'strategy',
      title: 'Strategy',
      summary: 'Goals, pillars, audience research and a working calendar.',
      lessons: [
        {
          slug: 'content-strategy-and-pillars',
          title: 'Content strategy and pillars',
          minutes: 12,
          body: `Posting often without a strategy produces a lot of content and little result. A strategy decides who you serve, what you help them with and what success looks like.

## Start with goals
Pick one or two main goals for the next three months, measured in numbers:
- Grow an audience: followers or subscribers who return
- Build trust: saves, shares and replies
- Drive action: sign-ups, enquiries or sales

## Content pillars
Pillars are three to five recurring themes your audience values and you can sustain. A cybersecurity awareness creator might choose:
1. Scams of the week: real examples and how to spot them
2. Account protection: step-by-step settings guides
3. Career stories: interviews with people in security
4. Behind the scenes: how the creator researches and works

Each post should fit a pillar. If an idea fits none, ask whether it belongs.

## Formats per platform
Match each pillar to formats that suit each platform: short vertical video, carousels, long YouTube videos, newsletters or articles. One strong idea can become several formats, which you will systemise later in this course.

## Write it down
A one-page strategy with audience, goals, pillars, platforms, posting rhythm and measures keeps a team, or your future self, consistent.`,
          activity: 'Write a one-page strategy for your channel: audience, two measurable goals, four pillars with an example post each, platforms and posting rhythm.',
          takeaways: ['Strategy sets audience, goals and measures.', 'Three to five pillars keep content focused and sustainable.', 'A written one-page strategy keeps work consistent.'],
        },
        {
          slug: 'audience-research-with-ai',
          title: 'Audience research with AI',
          minutes: 13,
          body: `Good content answers real questions in your audience's words. AI can speed up research, but it must start from real evidence.

## Sources of real evidence
- Comments, replies and direct messages on your own posts
- Questions in forums, WhatsApp and Telegram communities you belong to (respect their rules and privacy)
- Search suggestions and "people also ask" results
- Your platform analytics: who watches, from where, and when
- Short surveys or polls

## Using AI to organise, not invent
Paste anonymised comments or questions into an AI assistant and ask it to group them into themes, count how often each appears, and quote examples. For example:

> "Here are 60 anonymised viewer questions. Group them into themes, give the count for each theme and two exact quotes. Do not add themes that are not in the data."

Then check the result against the original list. AI can merge themes wrongly or invent quotes.

## Audience profiles
Turn the themes into two or three short profiles: who they are, what they want, what they struggle with, and where they spend time online. Base each profile on evidence, not stereotypes.

## Privacy
Remove names, phone numbers and usernames before pasting anything into an AI tool.`,
          activity: 'Collect at least 40 real questions or comments from your audience, anonymise them, group them with AI, and check every theme against the originals.',
          takeaways: ['Start research from real audience evidence.', 'Use AI to group and count, then verify against the source.', 'Anonymise data before using AI tools.'],
        },
        {
          slug: 'editorial-calendar-and-workflow',
          title: 'Editorial calendar and workflow',
          minutes: 11,
          body: `A calendar turns strategy into a schedule you can keep. A workflow turns ideas into published posts without last-minute panic.

## The calendar
A shared spreadsheet or tool such as Notion or Trello with columns for:
- Publish date and platform
- Pillar and format
- Working title and hook
- Owner and status: idea, scripted, recorded, edited, checked, scheduled, published
- Link to the final post and its results

## Batching
Group similar tasks: write four scripts in one session, record them in another, edit in a third. Batching reduces switching and keeps quality steady.

## A simple weekly rhythm
1. Monday: review last week's results and choose this week's topics.
2. Tuesday: research and scripts.
3. Wednesday: recording and design.
4. Thursday: editing and quality check.
5. Friday: schedule and engage with comments.

## Leave room for news
Reserve some slots for timely topics, such as a new scam circulating, so the calendar does not stop you responding.

> A realistic rhythm you keep for six months beats an ambitious one you abandon in three weeks.`,
          activity: 'Build a four-week calendar for your channel using your pillars, with owners and statuses, and batch the tasks for the first week.',
          takeaways: ['A calendar makes strategy schedulable.', 'Batching similar tasks saves time and keeps quality steady.', 'Leave space for timely topics.'],
        },
      ],
      quiz: [
        { q: 'What are content pillars?', options: ['Random trending topics', 'Three to five recurring themes your audience values', 'Paid adverts', 'Hashtags'], answer: 1, why: 'Pillars keep content focused and sustainable.' },
        { q: 'What is the right role for AI in audience research?', options: ['Inventing audience opinions', 'Grouping and counting real evidence, then being checked', 'Replacing all research', 'Writing fake comments'], answer: 1, why: 'AI organises evidence; it must not invent it.' },
        { q: 'What should you do before pasting comments into an AI tool?', options: ['Add more names', 'Remove names, numbers and usernames', 'Translate them', 'Nothing'], answer: 1, why: 'Anonymising protects people’s privacy.' },
        { q: 'Why batch tasks such as scripting or recording?', options: ['It reduces switching and keeps quality steady', 'Platforms require it', 'It increases costs', 'It avoids planning'], answer: 0, why: 'Batching is more efficient.' },
      ],
    },
    {
      slug: 'production-systems',
      title: 'Production systems',
      summary: 'Prompt libraries, repurposing and quality control.',
      lessons: [
        {
          slug: 'prompt-libraries-and-style-guides',
          title: 'Prompt libraries and style guides',
          minutes: 13,
          body: `Consistent quality comes from reusable instructions, not from writing a new prompt every time.

## The style guide
Write a short guide that both people and AI tools follow:
- Voice: three words that describe it, with examples of what it is and is not
- Audience and reading level
- Words to use and avoid, including brand names spelt correctly
- Formatting rules for each platform
- Facts that must always be checked, such as figures, names and laws

## The prompt library
Keep tested prompts in a shared document, each with its purpose, the prompt, an example of good output and notes. A script prompt might be:

> "You are writing a 45-second vertical video script for [audience]. Topic: [topic]. Pillar: [pillar]. Use the style guide below. Structure: hook in the first 2 seconds, three short points, one clear action. Use only the facts provided. Mark anything uncertain as [CHECK]. Style guide: [paste]. Facts: [paste]."

## Give AI your facts
Provide the facts, sources and examples you want used. Ask it to mark uncertainty rather than fill gaps.

## Improve the library
When a prompt produces poor output, change the prompt, test it on three topics, and save the new version with a date.`,
          activity: 'Write a one-page style guide and three tested prompts for your most common formats. Run each on two topics and save the best outputs as examples.',
          takeaways: ['A style guide keeps voice consistent across people and tools.', 'Tested, versioned prompts beat improvised ones.', 'Give AI the facts and ask it to mark uncertainty.'],
        },
        {
          slug: 'batch-production-and-repurposing',
          title: 'Batch production and repurposing',
          minutes: 12,
          body: `One well-researched idea can feed a week of content across platforms.

## A repurposing chain
Start with one long piece, such as a 10-minute YouTube video or a detailed article, then derive:
1. Three to five short vertical clips of the strongest moments
2. A carousel summarising the steps
3. A newsletter section or blog post with links
4. Several text posts quoting key lines
5. A poll or question to start conversation

## Using AI in the chain
- Transcribe the long piece automatically.
- Ask AI to suggest clip moments with timestamps and why each works, then review them yourself.
- Draft carousel text and captions from the transcript using your prompt library.
- Generate alt text and subtitles, then correct names and terms.

## Adapt, do not copy
Each platform rewards different things: the first seconds on short video, a strong first slide on carousels, a clear subject line in email. Adjust the hook, length and format for each.

## Keep a master file
Store the source, transcript, approved facts and all derived pieces together, so corrections reach every version.`,
          activity: 'Take one long piece of your content and produce at least four derived pieces for different platforms using your prompt library. Track the time it took.',
          takeaways: ['One strong idea can feed many formats.', 'AI speeds transcription, clipping and drafting, with human review.', 'Adapt the hook and format to each platform.'],
        },
        {
          slug: 'quality-control-and-fact-checking',
          title: 'Quality control and fact-checking',
          minutes: 12,
          body: `AI makes producing content fast. That also makes it fast to publish mistakes. A quality check protects your audience and your reputation.

## A pre-publish checklist
- Facts: every figure, name, date, law and quote traced to a reliable source
- Claims: nothing promises results you cannot back, such as guaranteed income or security
- Visuals: no distorted hands, wrong logos or text errors in AI images
- Rights: you own or have permission for music, footage, images and fonts
- People: consent from anyone shown or quoted, especially children
- Accessibility: captions, alt text and readable contrast
- Disclosure: sponsorship labelled, and AI use disclosed where platforms or audiences expect it
- Links: working and pointing to the right place

## Fact-checking AI output
Language models can produce confident, false statements, called hallucinations, including invented sources. Check every factual sentence against a primary source: the organisation's own website, the law itself, or the original research.

## Two-person rule
For important posts, have a second person check before publishing. If you work alone, wait a few hours and check again with fresh eyes.

## Corrections
When you get something wrong, correct it visibly and quickly. Audiences forgive honest corrections more than silence.`,
          activity: 'Turn the checklist into a form you use for every post. Apply it to your last five posts and record what you would have caught.',
          takeaways: ['A checklist catches errors before they spread.', 'Verify every AI-produced fact against a primary source.', 'Correct mistakes quickly and openly.'],
        },
      ],
      quiz: [
        { q: 'What makes a prompt library useful?', options: ['Prompts are rewritten every time', 'Tested, versioned prompts with example outputs', 'Only one prompt for everything', 'Keeping prompts secret from the team'], answer: 1, why: 'Tested prompts give consistent quality.' },
        { q: 'Why give AI the facts to use?', options: ['It reduces invented or wrong details', 'It makes the output longer', 'AI cannot read', 'Platforms require it'], answer: 0, why: 'Supplied facts reduce hallucination.' },
        { q: 'What is a hallucination in AI output?', options: ['A creative image filter', 'A confident but false statement or invented source', 'A long caption', 'A trending sound'], answer: 1, why: 'Models can state falsehoods convincingly.' },
        { q: 'You find an error in a published post. What should you do?', options: ['Delete it quietly', 'Correct it visibly and quickly', 'Ignore it', 'Blame the AI tool publicly'], answer: 1, why: 'Open corrections protect trust.' },
      ],
    },
    {
      slug: 'growth-and-analytics',
      title: 'Growth and analytics',
      summary: 'Reading analytics, running experiments and being found.',
      lessons: [
        {
          slug: 'reading-platform-analytics',
          title: 'Reading platform analytics',
          minutes: 12,
          body: `Platform analytics tell you what your audience actually does, which is often different from what they say.

## The numbers that matter
- Reach and impressions: how many people saw it
- Retention or watch time: how long they stayed; the first three seconds matter most on short video
- Engagement: saves, shares, comments and replies. Saves and shares usually signal more value than likes
- Click-through rate: how many clicked a thumbnail, link or call to action
- Follows or subscribers from a post: whether it built your audience
- Conversions: sign-ups or sales, tracked with UTM links or codes

## Compare fairly
Compare posts of the same format, on the same platform, over the same time after posting. A video at 48 hours cannot be compared with one at 30 days.

## Look for patterns, not single posts
Use a monthly review: top five and bottom five posts by your main measure. What do the top ones share: pillar, hook, length, time, format? Write down three lessons and one change for next month.

## Vanity metrics
Large view counts feel good but may not serve your goal. If your goal is enquiries, a post with fewer views and ten enquiries beats a viral post with none.`,
          activity: 'Export or record the numbers for your last 20 posts. Find your top and bottom five by your main goal and write three patterns you notice.',
          takeaways: ['Retention, saves, shares and conversions show real value.', 'Compare like with like over the same time period.', 'Measure against your goal, not vanity numbers.'],
        },
        {
          slug: 'experiments-and-ab-tests',
          title: 'Experiments and A/B tests',
          minutes: 12,
          body: `Guessing what works is slow. Small, deliberate experiments teach you faster.

## One change at a time
Choose one thing to test: the hook, the thumbnail, the length, the posting time or the call to action. Keep everything else as similar as possible. If you change three things at once, you cannot tell which one mattered.

## Write a hypothesis
"If I open with the scam message on screen instead of my face, then three-second retention will rise, because viewers see the problem immediately."

## Built-in tests
Some platforms offer A/B testing: YouTube can test several thumbnails and titles on one video, and email tools can test subject lines. Use them where available.

## Run enough tests
One result can be luck. Repeat the change over at least five posts before deciding. Keep a simple log: date, hypothesis, what changed, result, decision.

## AI's role
AI can suggest variations to test, such as ten hooks for one script. You still choose which to test, and the audience decides which works.

> Treat each month as a set of experiments. Over a year, small gains add up.`,
          activity: 'Plan and run one experiment over at least five posts with a written hypothesis. Record results and your decision in an experiment log.',
          takeaways: ['Change one thing at a time with a written hypothesis.', 'Repeat over several posts before deciding.', 'Use built-in A/B tools where platforms offer them.'],
        },
        {
          slug: 'search-and-discoverability',
          title: 'Search and discoverability',
          minutes: 11,
          body: `People search on YouTube, TikTok, Instagram and Google for answers. Content that matches their searches keeps being found long after posting.

## Find the words people use
Use search bar suggestions on each platform, Google Trends and your audience research. Note the exact phrases, such as "how to recover hacked WhatsApp".

## Put the words where they count
- Titles and the first lines of descriptions and captions
- Spoken words and on-screen text, which many platforms now read and transcribe
- File names, alt text and chapters on long videos
- Article headings and page titles for blog posts

Write for people first. Stuffing keywords makes content worse and platforms notice.

## Evergreen and timely
Evergreen content, such as a guide to setting up two-step verification, is found for years. Timely content gets a short burst. A healthy mix uses both.

## Your own website
Platforms can change their rules overnight. A website and an email list are channels you control. Link to them from your profiles and content, and publish your best guides there too.`,
          activity: 'Find 10 search phrases your audience uses. Update the titles and descriptions of three existing posts and plan two new evergreen pieces around them.',
          takeaways: ['Match the exact phrases your audience searches for.', 'Place keywords in titles, captions, speech and on-screen text naturally.', 'Build channels you control: a website and an email list.'],
        },
      ],
      quiz: [
        { q: 'Which signal usually shows more value than a like?', options: ['Saves and shares', 'Impressions only', 'Number of hashtags', 'Posting time'], answer: 0, why: 'Saving or sharing shows the content was useful.' },
        { q: 'You want to know if a new hook works. What should you change?', options: ['Hook, length and thumbnail together', 'Only the hook, keeping everything else similar', 'Nothing', 'The platform'], answer: 1, why: 'One change at a time shows its effect.' },
        { q: 'How many posts should you test a change on before deciding?', options: ['One', 'Several, such as five or more', 'None', 'Only viral ones'], answer: 1, why: 'Single results can be luck.' },
        { q: 'Why build a website and email list?', options: ['Platforms can change rules; these channels you control', 'They replace all social media', 'They are required by law', 'They make videos load faster'], answer: 0, why: 'Owned channels protect your audience relationship.' },
      ],
    },
    {
      slug: 'business-and-ethics',
      title: 'Business and ethics',
      summary: 'Income streams, sponsorship rules and responsible AI use.',
      lessons: [
        {
          slug: 'income-models',
          title: 'Income models',
          minutes: 12,
          body: `Relying on one income source is risky. Most sustainable creators combine several.

## Common income streams
- Platform revenue: YouTube Partner Program, creator funds and bonuses. Check eligibility rules and payout methods available in Nigeria.
- Brand partnerships: paid posts, ambassador deals and affiliate links
- Services: social media management, video editing or content strategy for businesses
- Digital products: templates, guides, presets and short courses
- Community and memberships: paid groups, subscriptions or patron support
- Training and speaking: workshops for schools, companies and events

## Price your services
Calculate your costs and time, research what others charge, and price by the value to the client. Put scope, deliverables, revisions, deadlines and payment terms in writing before you start.

## Track money properly
Keep income and expenses in a spreadsheet or accounting app, keep invoices and receipts, and set aside money for tax. Speak to an accountant about your obligations as you grow.

## Protect yourself
Be careful with deals that ask you to pay first, promise guaranteed earnings, or ask you to promote investments you do not understand. Your audience's trust is your most valuable asset.`,
          activity: 'List your current and possible income streams. Choose two to develop in the next three months and write the first three steps for each.',
          takeaways: ['Combine several income streams to reduce risk.', 'Agree scope and payment in writing.', 'Track money and protect your audience’s trust.'],
        },
        {
          slug: 'brand-deals-and-disclosure',
          title: 'Brand deals and disclosure',
          minutes: 11,
          body: `When you are paid or given something to promote a product, your audience has a right to know.

## Disclose clearly
- Use the platform's paid partnership label where it exists.
- Say it in the content too, early and in plain words: "This video is sponsored by..." or "Ad".
- Disclose affiliate links, free products and family or business relationships with the brand.
- Do not hide disclosure among hashtags or at the end of a long caption.

## Rules in Nigeria
The Advertising Regulatory Council of Nigeria (ARCON) regulates advertising, including adverts on social media, and requires certain adverts to be vetted before they are published. The Federal Competition and Consumer Protection Commission (FCCPC) acts against misleading claims. Check current requirements, especially for regulated products such as finance, health and alcohol.

## Choose partners carefully
Only promote products you have used or checked. Be especially careful with investment platforms, loan apps and crypto schemes: promoting a scam can harm your audience and expose you to legal risk.

## The contract
Agree deliverables, deadlines, usage rights (how long the brand may reuse your content), exclusivity, payment and approval steps in writing.`,
          activity: 'Write a short partnership policy for your channel: which brands you will and will not work with, how you disclose, and what must be in every contract.',
          takeaways: ['Disclose paid, gifted and affiliate content clearly and early.', 'Advertising rules apply to social media in Nigeria.', 'Check partners carefully and agree terms in writing.'],
        },
        {
          slug: 'rights-ethics-and-ai-disclosure',
          title: 'Rights, ethics and AI disclosure',
          minutes: 12,
          body: `AI tools raise new questions about ownership, consent and honesty. Clear habits keep you on the right side of them.

## Copyright and AI
- Read each tool's terms: who owns the output and whether you may use it commercially.
- Do not prompt for copies of other creators' work, characters or styles that imitate a living artist's distinctive work.
- Music, footage and fonts still need licences, even in AI-assisted edits.
- Laws on AI and copyright are still changing in many countries. Keep records of how you made each piece.

## Consent and likeness
Never clone a real person's voice or face without their written consent. Do not make content that puts words in real people's mouths, and never create sexual or harmful images of anyone.

## Disclosing AI use
YouTube, TikTok and Meta ask creators to label realistic AI-generated or altered content. Beyond the rules, tell your audience when a voice, image or person is synthetic. A short line, such as "Voice generated with AI", is enough.

## Your responsibility
You are responsible for what you publish, whoever or whatever drafted it. Use AI to work faster, and keep the judgement, checking and care that your audience trusts you for.`,
          activity: 'Write an AI use statement for your channel: which tools you use, for what, how you check output and how you label AI-generated content. Publish it on your profile or website.',
          takeaways: ['Check tool terms and license all music, footage and fonts.', 'Never clone voices or faces without written consent.', 'Label realistic AI content and take responsibility for what you publish.'],
        },
      ],
      quiz: [
        { q: 'Why combine several income streams?', options: ['Platforms require it', 'One source alone is risky', 'It avoids tax', 'It needs no planning'], answer: 1, why: 'Diversifying protects your income.' },
        { q: 'Where should sponsorship disclosure appear?', options: ['Hidden among hashtags', 'Clearly and early in the content and with the platform label', 'Only in a private message', 'Nowhere'], answer: 1, why: 'Audiences must see it easily.' },
        { q: 'Which body regulates advertising, including on social media, in Nigeria?', options: ['ARCON', 'NIPOST', 'NNPC', 'WAEC'], answer: 0, why: 'The Advertising Regulatory Council of Nigeria regulates adverts.' },
        { q: 'When may you clone a real person’s voice?', options: ['Whenever it is for fun', 'Only with their written consent', 'If they are famous', 'If you credit them'], answer: 1, why: 'Consent is required for someone’s likeness.' },
      ],
    },
  ],
  project: {
    title: 'A 30-day content system with results',
    brief: 'Plan, produce and publish 30 days of content using a written strategy, a prompt library and a quality checklist, then analyse the results and run at least one experiment.',
    deliverables: ['A one-page strategy and four-week calendar', 'Your style guide and prompt library with examples', 'Links to at least 12 published pieces across two formats', 'A results report with your experiment log and three decisions for next month'],
    checks: ['Every piece fits a pillar and passed the quality checklist', 'Facts are sourced and AI use is disclosed where needed', 'Any sponsored or affiliate content is clearly labelled', 'The experiment changed one thing and ran over several posts', 'Decisions are based on your main goal, not vanity numbers'],
  },
};
