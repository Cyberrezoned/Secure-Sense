import type { Course } from '../types';

export const aiContent: Course = {
  slug: 'ai-for-content-creation',
  title: 'AI for Content Creation',
  tagline: 'Use AI to plan, write, design and edit, while keeping your own voice.',
  summary: 'A self-paced course for creators covering ideas, scripts, images, audio, video, publishing workflow, rights, disclosure and measuring what works.',
  level: 'Beginner to intermediate',
  audience: 'Content creators, social media managers, small business owners and students who want to publish consistently.',
  prerequisites: ['A phone or computer with a browser', 'Access to at least one AI writing assistant', 'A topic or business you can make content about'],
  outcomes: [
    'Define an audience and a voice that AI drafts can be checked against',
    'Turn one idea into scripts, posts and an article without repeating yourself',
    'Write image prompts and finish designs that stay consistent and readable',
    'Plan audio and video production with captions and clean sound',
    'Handle consent, copyright, disclosure and deepfake risks',
    'Run a weekly workflow and improve it using real results',
  ],
  modules: [
    {
      slug: 'foundations',
      title: 'Foundations for creators',
      summary: 'What AI can do, which tools to use and what makes your work yours.',
      lessons: [
        {
          slug: 'what-ai-can-and-cannot-do',
          title: 'What AI can and cannot do for you',
          minutes: 10,
          body: `AI can speed up the middle of your work. It cannot supply the part that makes people follow you.

## Good uses
- Generating many angles on a topic.
- Outlining and first drafts.
- Shortening, restructuring and translating drafts for review.
- Transcribing audio and creating captions.
- Removing backgrounds and cleaning noisy sound.

## Weak uses
- Inventing experience you have not had.
- Stating facts it has not been given.
- Knowing what your community laughed at last week.
- Deciding what is worth saying.

## The sameness problem
Ask a general question and you get an average answer, the kind everyone else gets too. Your material makes the difference: your stories, your examples, your photographs, your opinion, the questions your audience actually asks.

## A working rule
Put something in that only you could, and check everything that comes out.

> If you would not say it to a follower's face, do not publish it just because it was easy to generate.`,
          activity: 'List five things you know from experience that a general AI tool could not. These are your raw material.',
          takeaways: ['Use AI to speed production, not to invent experience.', 'Generic prompts give generic content.', 'Your material and judgement are the advantage.'],
        },
        {
          slug: 'choosing-your-tools',
          title: 'Choosing your tools',
          minutes: 10,
          body: `Tools change quickly, so choose by job rather than by brand.

## Jobs and tool types
- Ideas and writing: a chat assistant.
- Images: an image generator and a design editor.
- Audio: a recorder with noise reduction and transcription.
- Video: an editor with automatic captions.
- Planning: a calendar or simple spreadsheet.

## Questions before you adopt one
- Does it work on your device and connection?
- What does it cost after any free allowance, and in what currency?
- Does the licence allow commercial use of what you make?
- What happens to the files and text you upload? Can they be used for training?
- Can you export your work if you leave?

## Start small
One writing assistant, one design editor and one video editor are enough. Learn them well before adding more.

## Protect accounts
Use a separate strong password for each tool and turn on two-step verification, especially for accounts connected to your channels. Fake "AI tool" downloads are a common way to steal social accounts. Install only from official sites and app stores.`,
          activity: 'Pick your three core tools and read the terms for commercial use and uploaded data for each. Record what you found in a table.',
          takeaways: ['Choose tools by the job.', 'Check licence, cost and data use before relying on one.', 'Secure the accounts connected to your channels.'],
        },
        {
          slug: 'audience-and-voice',
          title: 'Your audience and your voice',
          minutes: 14,
          body: `AI follows direction. Write the direction down once and reuse it.

## Describe one person
Instead of "young people", describe someone: a second-year student in Enugu with a low-cost phone who wants to earn from design and distrusts get-rich claims.

## Write a channel promise
"I help [audience] achieve [outcome] through [format]." If you cannot fill it in, the content will drift.

## Make a voice card
- Three words for how you sound.
- Phrases you use and phrases you never use.
- How formal you are, and which languages you mix.
- Two short samples of your best writing.
- Things you will not do, such as fake urgency.

## Use it in prompts
Paste the voice card and ask: "Draft in this voice. Do not add claims or experiences I have not given you."

## Check the draft
Read it aloud. Cut anything you would not say. Replace general statements with a specific example from your own life or your audience.

## Common signs of lazy AI writing
Openings that announce the topic instead of starting it, three-part lists everywhere, empty words such as "unlock" and "elevate", and endings that repeat the beginning. Remove them.`,
          activity: 'Write your channel promise and voice card. Generate one post with and without them and compare.',
          takeaways: ['Write the audience and voice down.', 'Tell the tool not to invent.', 'Edit by reading aloud.'],
        },
      ],
      quiz: [
        { q: 'What most distinguishes your content from generic AI output?', options: ['Longer sentences', 'Your own experience, examples and judgement', 'More hashtags', 'Using more tools'], answer: 1, why: 'Only you can supply your experience and knowledge of your audience.' },
        { q: 'Before using a tool for paid work, what should you check?', options: ['Its logo colour', 'Whether the licence allows commercial use', 'How many people follow it', 'Whether it has a dark theme'], answer: 1, why: 'Terms decide what you may do with the output.' },
        { q: 'What is a voice card for?', options: ['Recording voice notes', 'Describing how you sound so drafts can match it and be checked', 'Replacing your audience', 'Paying for tools'], answer: 1, why: 'It gives the tool direction and gives you a standard to edit against.' },
        { q: 'A new "free AI video tool" arrives by direct message as a download. What should you do?', options: ['Install it quickly', 'Share it with your audience', 'Ignore the file and use only official sources', 'Log in with your channel password'], answer: 2, why: 'Fake tools are used to steal accounts.' },
      ],
    },
    {
      slug: 'writing',
      title: 'Ideas and writing',
      summary: 'Research, scripts and turning one idea into many pieces.',
      lessons: [
        {
          slug: 'ideas-and-research',
          title: 'Finding ideas and checking facts',
          minutes: 12,
          body: `## Start from questions
Collect real questions from comments, messages and conversations. They beat any list a tool can invent.

## Expand with AI
Give the assistant a question and ask for:

- Ten angles for different levels of experience.
- Objections or misunderstandings people may have.
- A comparison, a how-to, a story and a checklist version.

Then choose the one you can actually deliver well.

## Research honestly
Use AI to learn what to look up, then go to primary sources: official sites, original reports, people with direct knowledge. Keep a note of each source and the date you checked it.

## Never publish an unchecked
- Statistic.
- Quotation.
- Claim about a real person or company.
- Health, money or legal instruction.

## Score your ideas
Give each idea 1 to 5 for usefulness to the audience, your ability to show it, and effort required. Make the high-value, low-effort ones first.`,
          activity: 'Gather ten real questions, expand three of them into angles and score the results. Choose your next four pieces.',
          takeaways: ['Real questions are the best source.', 'Verify against primary sources.', 'Prioritise by value and effort.'],
        },
        {
          slug: 'scripts-that-hold-attention',
          title: 'Scripts that hold attention',
          minutes: 15,
          body: `## A short-video structure
1. Hook: the problem or surprising point in the first seconds.
2. Context: why it matters, in one line.
3. Value: the steps or story.
4. Next step: one clear action.

## A longer-video structure
Promise what the viewer will get, deliver it in clear sections, recap and point to one next video or resource.

## A prompt to start from
"Write a 45-second script for [audience] about [question]. Use only the facts below. Open with the problem, give three steps with an example for each, end with one action. Conversational voice from my voice card. Mark anything you are unsure of."

## Hooks without deception
A hook should be a true preview. "Check this before you accept a brand deal" is fair if the video shows the check. A hook that promises money or shock you do not deliver loses trust.

## Read for speech
Short sentences. One idea each. Words you would really say. Time yourself reading aloud, because people speak at different speeds.

## Add what is on screen
Make two columns: what you say and what viewers see. Planning visuals early saves editing later.`,
          activity: 'Write a two-column script for a 45-second video. Read it aloud, time it and cut until it fits.',
          takeaways: ['State the problem early.', 'Hooks must be honest.', 'Script what is seen as well as what is said.'],
        },
        {
          slug: 'editing-and-repurposing',
          title: 'Editing and repurposing',
          minutes: 14,
          body: `One good idea can become several pieces if each is shaped for its place.

## Start with a source piece
Write or record the fullest version first, such as a longer video or article that you have fact-checked.

## Adapt, do not copy
- Short video: one point, shown.
- Carousel: one point per slide, readable on a phone.
- Article: the detail, sources and examples people can return to.
- Newsletter: why it matters to you this week.
- Caption: context the visual does not carry.

## Editing prompts that help
- "Cut this to 120 words without removing any fact."
- "List claims in this draft that need a source."
- "Which sentences would confuse a beginner?"

Ask for problems, not praise. Assistants tend to agree with you.

## Translation
AI translation is a draft. Have a fluent speaker check it, especially idioms, names and anything sensitive.

## Accessibility
Add captions to video, descriptive alternative text to images and enough contrast to read in sunlight. It helps everyone.`,
          activity: 'Take one source piece and make a short script, a five-slide carousel outline and a caption. Check that facts match across all three.',
          takeaways: ['Build from a checked source piece.', 'Reshape for each format.', 'Get translations checked and add captions and alternative text.'],
        },
      ],
      quiz: [
        { q: 'Where should content ideas come from first?', options: ['Real questions from your audience', 'Random generation only', 'Copying a competitor exactly', 'Trending claims you cannot check'], answer: 0, why: 'Real questions show what people need.' },
        { q: 'Which hook is honest?', options: ['"You will be rich by Friday"', '"Check this before accepting a brand deal", followed by the check', '"Banks hate this", with no explanation', '"Shocking!" with unrelated content'], answer: 1, why: 'It previews what the content actually delivers.' },
        { q: 'An assistant drafts a statistic. What next?', options: ['Publish it', 'Find the original source or remove it', 'Round it up', 'Ask followers to check after posting'], answer: 1, why: 'Unchecked figures damage trust and may mislead.' },
        { q: 'Repurposing well means:', options: ['Posting identical text everywhere', 'Shaping the same checked idea for each format', 'Never reusing an idea', 'Removing captions'], answer: 1, why: 'Each format has its own needs.' },
      ],
    },
    {
      slug: 'visuals',
      title: 'Images and design',
      summary: 'Prompting images, finishing designs and respecting rights.',
      lessons: [
        {
          slug: 'prompting-images',
          title: 'Prompting for images',
          minutes: 12,
          body: `## Describe the picture
- Subject: who or what, doing what.
- Setting: where and when.
- Composition: close-up, wide, from above, space left for a title.
- Light and colour.
- Style: photograph, flat illustration, paper collage.

Example: "Flat illustration of a young woman packing vegetables at a market stall, morning light, wide composition with empty space at the top, limited palette of green, cream and orange."

## Iterate
Change one thing at a time so you learn what each part does. Save prompts that work.

## Check the result
Look for distorted hands and objects, nonsense lettering, wrong cultural details and stereotyped people. Ask for the people and places you actually mean.

## Text in images
Generated lettering is often unreliable. Create the picture without text, then add words in a design editor where you control spelling and font.

## When to use a real photograph
Use real photographs for real events, products you sell, testimonials and anything where viewers would assume it happened. A generated "customer" or "event" is misleading.`,
          activity: 'Make three variations of one image, changing only composition, then only colour, then only style. Note the effect of each.',
          takeaways: ['Describe subject, setting, composition, light and style.', 'Add text in a design editor.', 'Use real photographs for real things.'],
        },
        {
          slug: 'design-and-thumbnails',
          title: 'Design, thumbnails and carousels',
          minutes: 14,
          body: `A picture becomes a post when people can read it at a glance.

## Basics
- One focal point.
- Large text, few words.
- Strong contrast between text and background.
- Consistent margins.
- No more than two typefaces.

## Thumbnails
Make the subject clear at small size. Use a few words that add to the title instead of repeating it. Check how it looks on a phone.

## Carousels
1. Cover: the question or promise.
2. One point per slide.
3. A recap.
4. One action.

## A small brand kit
Save two or three colours, one or two fonts, a logo and two layout templates. Consistency helps people recognise you and saves time.

## Using AI design features
Background removal, resizing and layout suggestions are useful. Check every resized version, because automatic cropping often cuts faces or words.`,
          activity: 'Create a brand kit and a five-slide carousel from it. Show it to one person on their phone and ask what they understood.',
          takeaways: ['Readable at a glance beats decorative.', 'A brand kit keeps work consistent.', 'Check every automatic resize.'],
        },
        {
          slug: 'consistency-and-rights',
          title: 'Consistency, consent and rights',
          minutes: 12,
          body: `## Keeping a series consistent
Reuse the same prompt skeleton, palette and layout. Some tools let you supply a reference image. Review the set side by side.

## People's likeness
Do not create or alter images of a real person in ways they have not agreed to. Never create sexual or humiliating images of anyone. Be especially careful with children's images and get a parent or guardian's consent.

## Other people's work
- Do not upload another creator's artwork and ask for a near copy.
- Do not imitate a brand's logo, characters or packaging.
- Check licences for stock photographs, fonts and music.

## Ownership is unsettled
Rules about who owns AI-generated material differ between countries and continue to change. Read your tool's terms. For work a client pays for, tell them what was generated and agree usage rights in writing.

## Keep records
Save your source files, prompts, licences and permissions. If someone challenges a piece, you can show how it was made.`,
          activity: 'Write a release or consent note you would use before featuring someone, and a one-line record format for asset licences.',
          takeaways: ['Get consent for real people’s likeness.', 'Do not copy others’ work or brands.', 'Keep records of sources and permissions.'],
        },
      ],
      quiz: [
        { q: 'The most reliable way to add a headline to a generated image is:', options: ['Ask the generator to spell it repeatedly', 'Add it in a design editor', 'Leave misspellings', 'Use very small text'], answer: 1, why: 'You control spelling and layout in an editor.' },
        { q: 'Which is acceptable?', options: ['A generated photo presented as a real customer', 'An illustration clearly used as an illustration', 'Copying a brand’s mascot', 'Editing a stranger into an advert'], answer: 1, why: 'It does not mislead or use someone’s identity.' },
        { q: 'A good thumbnail:', options: ['Has many tiny words', 'Has a clear focal point readable on a phone', 'Repeats the whole title', 'Uses low contrast'], answer: 1, why: 'Most people see it small and briefly.' },
        { q: 'For a paid client project using AI images, you should:', options: ['Say nothing', 'Tell the client and agree usage rights in writing', 'Claim exclusive ownership without checking', 'Delete the licences'], answer: 1, why: 'Terms and ownership need to be clear.' },
      ],
    },
    {
      slug: 'audio-and-video',
      title: 'Audio and video',
      summary: 'Clean sound, a repeatable video workflow and short-form edits.',
      lessons: [
        {
          slug: 'voice-and-sound',
          title: 'Voice and sound',
          minutes: 12,
          body: `People forgive an average picture sooner than bad sound.

## Record well
- Choose a quiet, soft-furnished room.
- Keep the microphone close and consistent.
- Record a few seconds of silence to help noise removal.
- Do a short test and listen with earphones.

## AI audio tools
Noise reduction, levelling and removing filler words can save time. Listen afterwards: heavy processing can sound metallic or cut syllables.

## Generated voices
Synthetic narration can help when you cannot record. Tell your audience when a voice is generated where it matters. Never clone a person's voice without their clear permission, and never use a voice to imitate a public figure saying something they did not say.

## Music and effects
Use music you are licensed to use on that platform. "Found online" is not a licence. Keep music well below the speech.

## Transcripts
Generate a transcript, then correct names, places and terms. It becomes captions, an article draft and searchable notes.`,
          activity: 'Record 60 seconds, clean it with one tool and compare before and after on earphones and a phone speaker.',
          takeaways: ['Fix sound at the source first.', 'Never clone a voice without permission.', 'Correct transcripts before using them.'],
        },
        {
          slug: 'a-video-workflow',
          title: 'A repeatable video workflow',
          minutes: 14,
          body: `## Six steps
1. Brief: audience, question, one outcome.
2. Script: two columns, said and seen.
3. Shot list: what you must record.
4. Record: batch similar shots, keep files named.
5. Edit: cut for clarity, add captions and visuals.
6. Review and publish: check facts, rights and sound.

## Where AI helps
Outlining the brief, drafting the script, suggesting a shot list, transcribing, rough-cutting by editing the transcript and generating caption files.

## Where you decide
What to keep, the pacing, whether a joke lands, and whether anything could mislead or harm.

## Phone production
Clean the lens, face a window, use a stable support and record in the orientation your platform needs. A clear screen recording often beats an elaborate set for teaching.

## Save your work
Keep original footage and the project file until you are sure you will not need them, and back up important work.`,
          activity: 'Complete a brief, script and shot list for a two-minute tutorial. Record and edit it, noting the time each step took.',
          takeaways: ['A repeatable process beats inspiration.', 'Let AI handle transcription and drafts.', 'You own the final review.'],
        },
        {
          slug: 'short-form-and-captions',
          title: 'Short-form editing and captions',
          minutes: 12,
          body: `## Editing for short video
- Start where the point starts.
- Remove pauses that add nothing, but let important moments breathe.
- Change the visual when it helps explain, not just to keep moving.
- Keep one idea per video.

## Captions
Automatic captions make mistakes, especially with names, accents and mixed languages. Correct them. Keep lines short and away from the app's buttons. Use a readable font with a background or outline.

## Clipping longer video
AI tools can suggest highlights. Check that each clip still means what it meant in context. A cut that reverses someone's point is dishonest.

## Flashing and comfort
Avoid rapid flashing, which can be harmful to some people. Keep text on screen long enough to read twice.

## Export and check
Watch the exported file on a phone with sound off, then with sound on. Both should make sense.`,
          activity: 'Cut a longer recording into one 30-second clip. Correct its captions and watch it with the sound off.',
          takeaways: ['Correct automatic captions.', 'Clips must keep their original meaning.', 'Check with sound off and on.'],
        },
      ],
      quiz: [
        { q: 'What improves audio the most before any AI tool?', options: ['A quiet room and a close microphone', 'Louder music', 'A bigger file name', 'Speaking from far away'], answer: 0, why: 'A clean source needs less processing.' },
        { q: 'When may you clone someone’s voice?', options: ['Whenever it is funny', 'Only with their clear permission', 'If they are famous', 'If you do not tell anyone'], answer: 1, why: 'A voice is part of a person’s identity.' },
        { q: 'Automatic captions should be:', options: ['Left as they are', 'Checked and corrected', 'Removed', 'Placed over the platform buttons'], answer: 1, why: 'They often get names and accents wrong.' },
        { q: 'A suggested clip makes a speaker seem to say the opposite of what they meant. You should:', options: ['Publish it for views', 'Not use it, or restore the context', 'Add louder music', 'Remove the speaker’s name'], answer: 1, why: 'Editing must not reverse meaning.' },
      ],
    },
    {
      slug: 'publishing',
      title: 'Publishing, trust and income',
      summary: 'A weekly system, disclosure, deepfakes and learning from results.',
      lessons: [
        {
          slug: 'calendar-and-workflow',
          title: 'Your calendar and workflow',
          minutes: 12,
          body: `## Choose a rhythm you can keep
One good piece every week for three months beats ten in one week and then silence.

## Three themes
Pick three recurring themes tied to audience needs, for example: how-to, behind the scenes and questions answered.

## Batch the work
Research on one day, script on another, record together, then edit. Switching tasks constantly is slow.

## A simple calendar
Columns: date, theme, working title, format, status, owner, sources, publish link.

## Approval
For client or team accounts, agree who approves before anything is posted, who may reply to comments and what gets escalated. Do not let a tool post or reply automatically without limits and review.

## Templates
Save your prompts, script structure, caption style and checklist. Improve them when something goes wrong.

The Academy's content planner can help you draft a brief and a weekly plan.`,
          activity: 'Fill a four-week calendar with realistic hours for each step.',
          takeaways: ['Consistency beats bursts.', 'Batch similar tasks.', 'Decide who approves before automating anything.'],
        },
        {
          slug: 'disclosure-and-deepfakes',
          title: 'Disclosure, copyright and deepfakes',
          minutes: 14,
          body: `Trust is your most valuable asset.

## Disclose
Many platforms require a label for realistic generated or altered content. Check the current rule where you publish. Even without a rule, say so when viewers could believe something happened that did not.

Label paid partnerships and affiliate links clearly. That is separate from disclosing AI use.

## Pre-publish check
1. Are facts verified?
2. Do you have rights to every asset?
3. Do people shown consent?
4. Could anyone be misled about what is real?
5. Is private information visible in screenshots or backgrounds?
6. Would this harm someone if shared without context?

## Deepfakes
Do not create fake endorsements, fake news footage or fake statements by real people. These can break platform rules and the law, and can cause real harm.

If someone fakes you: save evidence and links, report on the platform, tell your audience through your official channels, and seek legal or law enforcement help where money or safety is involved.

## Correct mistakes openly
If you get something wrong, fix it, say what changed and keep the correction visible.`,
          activity: 'Turn the pre-publish check into a saved checklist and apply it to your last three posts.',
          takeaways: ['Label realistic generated content and paid relationships.', 'Never fake real people or events.', 'Correct errors visibly.'],
        },
        {
          slug: 'measuring-and-earning',
          title: 'Measuring results and earning',
          minutes: 14,
          body: `## Measure what matches your goal
- Understanding: completion rate, saves, good questions.
- Reach: views from people who do not follow you.
- Trust: returning viewers, replies, referrals.
- Income: enquiries, sales, money actually received.

Followers alone do not pay bills.

## Learn from a series
Look at several pieces, not one. Change one thing at a time, such as the opening, and compare over a few posts. One viral video may be luck.

## Ways creators earn
Services, social media management, digital products, sponsorships, affiliate commissions and platform revenue. Each has its own requirements and none is guaranteed.

## Price with costs in mind
Count your time, tools, data, revisions, payment fees and tax. A job that costs more than it pays is not income. The Academy's offer worksheet helps with the arithmetic.

## Avoid traps
Purchased followers, engagement schemes and mass auto-generated posts can get accounts restricted and teach you nothing. Be suspicious of anyone asking you to pay to receive a brand deal.`,
          activity: 'Choose one goal and two measures for the next four weeks. Write what result would make you change your approach.',
          takeaways: ['Match measures to goals.', 'Judge patterns across several posts.', 'No earning route is guaranteed.'],
        },
      ],
      quiz: [
        { q: 'Which publishing rhythm is better?', options: ['Ten posts once, then nothing', 'One you can sustain with quality', 'Automatic posts with no review', 'Copying others daily'], answer: 1, why: 'Sustainable consistency builds trust and skill.' },
        { q: 'When should you disclose generated content?', options: ['Never', 'When platform rules require it or viewers could think it is real', 'Only if someone complains', 'Only for text'], answer: 1, why: 'People should not be misled about what happened.' },
        { q: 'If your goal is income, which measure is closest to it?', options: ['Follower count only', 'Money actually received and genuine enquiries', 'Number of hashtags', 'Hours spent scrolling'], answer: 1, why: 'Followers do not equal revenue.' },
        { q: 'A "brand" asks you to pay a fee to receive a sponsorship. What is wise?', options: ['Pay quickly', 'Treat it as a likely scam and verify independently', 'Send your password', 'Open any attached file'], answer: 1, why: 'This is a common fraud pattern.' },
      ],
    },
  ],
  project: {
    title: 'One idea, a complete content pack',
    brief: 'Choose one question your audience has. Produce a checked source piece and adapt it into a content pack that follows your voice card and brand kit.',
    deliverables: ['Audience description, channel promise and voice card', 'One source piece (video or article) with a list of sources', 'Three adaptations, such as a short video, a carousel and a caption', 'A note saying what AI helped with, what you changed and which rights you hold'],
    checks: ['The content answers a real question for a named audience', 'Facts are sourced and consistent across formats', 'It sounds like you rather than a generic draft', 'Captions, alternative text and readability are handled', 'Consent, licences and disclosure are addressed'],
  },
};
