import type { Course } from '../types';

export const introCyber: Course = {
  slug: 'introduction-to-cybersecurity',
  title: 'Introduction to Cybersecurity',
  tagline: 'Protect your accounts, devices and data, and see how security work is done.',
  summary: 'A self-paced beginner course on how attacks happen, how to protect accounts and devices, how to handle personal data and incidents, and what working in security involves.',
  level: 'Beginner',
  audience: 'Students, working people, small business owners and anyone new to security.',
  prerequisites: ['Comfort using a computer or smartphone', 'An email account you can practise securing', 'No technical background needed'],
  outcomes: [
    'Explain confidentiality, integrity and availability with everyday examples',
    'Spot common phishing and scam techniques before you act',
    'Secure an account with a password manager and multi-factor authentication',
    'Keep devices updated, backed up and protected on public networks',
    'Describe what the Nigeria Data Protection Act asks of people who handle personal data',
    'Know the first steps to take when something goes wrong',
  ],
  modules: [
    {
      slug: 'security-basics',
      title: 'Security basics',
      summary: 'What security protects, who attacks and how attacks usually happen.',
      lessons: [
        {
          slug: 'what-security-protects',
          title: 'What security protects',
          minutes: 11,
          body: `Cybersecurity is the work of keeping information and the systems that hold it safe from harm. Security people describe that harm with three words.

## The three goals
- Confidentiality: only the right people can see the information. A leaked customer list breaks it.
- Integrity: the information is accurate and has not been changed without permission. An edited bank account number on an invoice breaks it.
- Availability: people can use the system when they need it. A website knocked offline breaks it.

These are often called the CIA triad. Almost every security decision protects one or more of them.

## Assets, threats and risk
An asset is anything worth protecting: money, customer records, your email account, a delivery system. A threat is something that could harm it. A vulnerability is a weakness a threat could use, such as a reused password. Risk is how likely the harm is, multiplied by how bad it would be.

> Good security does not try to stop everything. It spends effort where the risk is highest.

## Security is people too
Technology matters, but most incidents involve a person being tricked, rushed or careless. Habits such as checking before clicking and locking a phone are as important as any software.`,
          activity: 'List five assets you or your organisation depend on. For each, write which of confidentiality, integrity or availability matters most and why.',
          takeaways: ['Security protects confidentiality, integrity and availability.', 'Risk combines how likely a harm is and how bad it would be.', 'People and habits are part of security, not just software.'],
        },
        {
          slug: 'threats-and-attackers',
          title: 'Threats and attackers',
          minutes: 10,
          body: `Knowing who attacks, and why, helps you guess what they will try.

## Common attackers
- Criminals who want money. They run scams, steal card details and lock files for ransom. They are the most common threat to individuals and small businesses.
- Insiders: staff or contractors who misuse access, on purpose or by mistake.
- Hacktivists who want attention for a cause, often by defacing websites.
- State-backed groups who spy or disrupt. They have more resources but usually pick specific targets.

## Opportunity beats targeting
Most attacks are not personal. Criminals send millions of messages and scan the whole internet for unpatched systems. You become a victim because you were easy, not because you were chosen. That is good news: basic protection removes you from most of these attacks.

## Vulnerabilities
Attackers use weaknesses such as:
- Weak, reused or leaked passwords
- Software that has not been updated
- Settings left open, such as a shared folder anyone can read
- People who can be persuaded to click, pay or share a code`,
          activity: 'Think of a small business you know. Write which kind of attacker is most likely to target it, what they would want and one weakness they might use.',
          takeaways: ['Most attacks are driven by money and are not personal.', 'Attackers look for easy weaknesses first.', 'Basic protection stops most opportunistic attacks.'],
        },
        {
          slug: 'how-attacks-happen',
          title: 'How attacks happen',
          minutes: 12,
          body: `Most attacks follow a similar path. Seeing the steps shows you where to break the chain.

## A typical path
1. Research: the attacker learns about the target from social media, websites and leaked data.
2. First access: a phishing email, a stolen password or an unpatched system lets them in.
3. Establish a foothold: they install tools or create accounts so they can come back.
4. Move and escalate: they explore, find more passwords and gain more control.
5. Act on the goal: steal data, send fake invoices, or encrypt files and demand payment.

## Social engineering
Social engineering means manipulating people rather than breaking technology. Signs include urgency ("act now or lose your account"), authority ("this is the bank"), and secrecy ("do not tell anyone"). A common scam in Nigeria is a caller pretending to be from a bank who asks for the one-time code just sent to your phone. A real bank will never ask for that code.

## Breaking the chain
Each step is a chance to stop the attack. Multi-factor authentication blocks many stolen passwords. Updates close known holes. Monitoring spots unusual logins. Training helps people pause before acting.`,
          activity: 'Describe a scam message or call you or someone you know received. Mark which signs of social engineering it used.',
          takeaways: ['Attacks move through stages, from research to the final goal.', 'Social engineering relies on urgency, authority and secrecy.', 'Every stage is a chance to stop the attack.'],
        },
      ],
      quiz: [
        { q: 'A fraudster changes the bank account number on a supplier invoice. Which goal is broken?', options: ['Availability', 'Integrity', 'Confidentiality', 'None of them'], answer: 1, why: 'The information was changed without permission, which breaks integrity.' },
        { q: 'Why are most individuals and small businesses attacked?', options: ['They were chosen personally', 'They were easy targets found by mass scanning or messages', 'They asked to be tested', 'Attackers only target famous people'], answer: 1, why: 'Most attacks are opportunistic and look for easy weaknesses.' },
        { q: 'A caller says they are from your bank and asks for the code just sent to your phone. What is this?', options: ['A routine security check', 'A software update', 'Social engineering', 'A backup'], answer: 2, why: 'They use authority and urgency to get a code a real bank never asks for.' },
        { q: 'What is a vulnerability?', options: ['A weakness a threat could use', 'An attacker', 'A backup copy', 'A strong password'], answer: 0, why: 'A vulnerability is a weakness; a threat is what might use it.' },
      ],
    },
    {
      slug: 'protecting-accounts',
      title: 'Protecting accounts',
      summary: 'Passwords, multi-factor authentication and spotting phishing.',
      lessons: [
        {
          slug: 'passwords-and-password-managers',
          title: 'Passwords and password managers',
          minutes: 11,
          body: `Passwords still guard most accounts, and attackers have very good ways to guess or steal them.

## How passwords are attacked
- Credential stuffing: passwords leaked from one website are tried on many others. If you reuse a password, one leak opens every account that shares it.
- Guessing: attackers try common choices such as "123456", names and birthdays.
- Phishing: you are tricked into typing your password into a fake page.

## What makes a good password
Length matters more than odd symbols. A passphrase of four or more random words, such as "mango river ladder cloud", is long, hard to guess and easy to type. Every account needs a different one.

## Use a password manager
Nobody can remember dozens of unique passphrases. A password manager stores them in an encrypted vault protected by one strong master passphrase. It can create random passwords and fill them in only on the real website, which also helps against fake login pages. Bitwarden, 1Password and the managers built into Apple and Google devices are common choices.

> Start with your email account. Whoever controls your email can reset most of your other passwords.

## Check for leaks
The website Have I Been Pwned shows whether your email address appeared in a known data breach. If it has, change that password and any account that reused it.`,
          activity: 'Install a password manager, set a strong master passphrase and move your email password into it with a new unique password.',
          takeaways: ['Reused passwords turn one leak into many break-ins.', 'Long passphrases beat short complex passwords.', 'A password manager makes a unique password for every account practical.'],
        },
        {
          slug: 'multi-factor-authentication',
          title: 'Multi-factor authentication',
          minutes: 10,
          body: `Multi-factor authentication, or MFA, asks for a second proof that it is really you, so a stolen password alone is not enough.

## The factors
- Something you know: a password or PIN.
- Something you have: your phone or a security key.
- Something you are: a fingerprint or face.

## Methods from weaker to stronger
1. Codes by SMS. Better than nothing, but vulnerable to SIM swap fraud, where criminals persuade a mobile network to move your number to their SIM.
2. Authenticator apps such as Google Authenticator or Microsoft Authenticator, which make a new code every 30 seconds on your device.
3. Passkeys and hardware security keys. They check the website address themselves, so they resist fake login pages.

## Turn it on in the right order
Start with email, then banking, then social media and work accounts. Save the backup codes the service gives you somewhere safe, such as your password manager, so you can still get in if you lose your phone.

> Never read an MFA code to anyone who calls or messages you. The code is the key.`,
          activity: 'Turn on an authenticator app or passkey for your main email account and store its backup codes safely.',
          takeaways: ['MFA stops most attacks that use stolen passwords.', 'Authenticator apps and passkeys are stronger than SMS codes.', 'Never share a one-time code with anyone.'],
        },
        {
          slug: 'phishing-and-scams',
          title: 'Phishing and scams',
          minutes: 12,
          body: `Phishing is a message designed to make you click a link, open a file, pay money or share details. It arrives by email, SMS, WhatsApp, social media or phone.

## Warning signs
- Pressure to act fast or something bad will happen
- An offer that is too good: a grant, a job, a prize or crypto returns
- A sender address or link that is slightly wrong, such as "zenith-bank-verify.com"
- A request for a password, OTP, BVN, card PIN or payment by an unusual method
- A familiar contact asking for money in an unusual way. Their account may have been taken over

## Check the link before you click
On a computer, hover over a link to see where it really goes. On a phone, press and hold. Look at the part just before the first single slash: in "https://login.example.com.evil.ng/", the real site is "evil.ng".

## What to do
1. Pause. Urgency is the attacker's tool.
2. Verify using a channel you already trust, such as the number on the back of your card or a call to the person.
3. Report the message to your organisation or the platform, then delete it.
4. If you already clicked or shared details, change the password, contact your bank immediately and tell your IT contact.`,
          activity: 'Find two real suspicious messages in your inbox or spam folder. For each, list every warning sign you can see.',
          takeaways: ['Phishing uses urgency, rewards and fake familiarity.', 'Read the real domain in a link before clicking.', 'Verify through a channel you already trust.'],
        },
      ],
      quiz: [
        { q: 'Which password habit causes the most harm when one website is breached?', options: ['Using a long passphrase', 'Reusing the same password on many sites', 'Using a password manager', 'Turning on MFA'], answer: 1, why: 'Credential stuffing tries leaked passwords on other websites.' },
        { q: 'Which MFA method best resists fake login pages?', options: ['SMS codes', 'A security question', 'A passkey or hardware security key', 'An email reminder'], answer: 2, why: 'Passkeys and security keys check the real website address themselves.' },
        { q: 'In the link https://pay.mybank.com.secure-check.ng/login, which site will you actually visit?', options: ['mybank.com', 'secure-check.ng', 'pay.mybank.com', 'login'], answer: 1, why: 'The real domain is the part just before the first single slash.' },
        { q: 'A friend messages asking you to send money urgently to a new account. What should you do first?', options: ['Send it quickly', 'Call them on a number you already know', 'Reply asking for their password', 'Forward it to everyone'], answer: 1, why: 'Their account may be taken over, so verify through a trusted channel.' },
      ],
    },
    {
      slug: 'devices-and-networks',
      title: 'Devices and networks',
      summary: 'Updates, malware, safe connections and backups.',
      lessons: [
        {
          slug: 'updates-and-malware',
          title: 'Updates and malware',
          minutes: 10,
          body: `Malware is software written to cause harm: stealing passwords, spying, showing fraudulent adverts or locking files.

## How malware gets in
- Opening attachments or installing apps from unknown sources
- Cracked or pirated software, which often carries hidden malware
- Unpatched software with known holes that attackers scan for automatically
- Infected USB drives shared between computers

## Updates close known holes
When a vendor fixes a security flaw, the details soon become public and attackers start using them. Updating quickly takes you out of the easy-target group. Turn on automatic updates for your operating system, browser and apps, and restart when asked.

## Basic protection
1. Install apps only from official stores and vendors.
2. Keep the built-in protection on: Microsoft Defender on Windows, Google Play Protect on Android.
3. Use a standard user account for daily work, not an administrator account.
4. Lock devices with a PIN or biometrics and turn on encryption, which most modern phones do by default.
5. Remove apps you no longer use.`,
          activity: 'Check every device you use: is automatic update on, is the screen lock set, and when did it last restart? Fix anything missing.',
          takeaways: ['Unpatched software is a leading way in for attackers.', 'Pirated software often carries malware.', 'Automatic updates, screen locks and built-in protection cover most risk.'],
        },
        {
          slug: 'networks-and-wifi',
          title: 'Networks and Wi-Fi',
          minutes: 11,
          body: `A network carries your data between your device and the services you use. Knowing a little about it helps you judge when a connection is safe.

## HTTPS
When a website address starts with https and the browser shows no warning, the connection between you and that website is encrypted. Others on the same network cannot read what you send. HTTPS does not prove the website is honest: a phishing site can have HTTPS too.

## Public Wi-Fi
On open Wi-Fi in a hotel, airport or café, other users may watch unencrypted traffic or set up a fake hotspot with a convincing name. Reduce the risk:
- Prefer mobile data for banking and work
- Confirm the network name with staff
- Never ignore a browser certificate warning
- Turn off automatic joining of open networks

## Your router at home or work
1. Change the default admin password.
2. Use WPA2 or WPA3 encryption with a long Wi-Fi password.
3. Update the router firmware.
4. Put visitors on a separate guest network.

## What a VPN does and does not do
A VPN encrypts your traffic to the VPN provider, which helps on untrusted networks. It does not stop phishing or malware, and you are trusting the provider with your traffic instead.`,
          activity: 'Log in to your home or office router, or ask whoever manages it, and check the admin password, encryption type and firmware version.',
          takeaways: ['HTTPS encrypts the connection but does not prove a site is honest.', 'Public Wi-Fi can be watched or faked.', 'Secure the router: new admin password, WPA2 or WPA3, updates.'],
        },
        {
          slug: 'backups-and-ransomware',
          title: 'Backups and ransomware',
          minutes: 10,
          body: `Ransomware encrypts your files and demands payment for the key. Paying does not guarantee you get the data back, and it funds more attacks. Good backups are the real defence.

## The 3-2-1 rule
- 3 copies of important data
- on 2 different types of storage
- with 1 copy kept offline or off-site

An external drive that is disconnected after each backup, plus a cloud backup, meets the rule for most people and small businesses.

## Backups must be tested
A backup you have never restored is a hope, not a plan. Every few months, restore a file or folder to check it works and to learn how long it takes.

## Keep backups out of reach
Ransomware encrypts everything it can reach, including drives that stay plugged in and shared folders. Keep at least one copy disconnected, or use a cloud service with version history so you can roll back to before the attack.

> Decide now which data you cannot afford to lose: customer records, accounts, photos, project files. Back those up first.`,
          activity: 'Write down where your most important data lives and how it is backed up. Restore one file from a backup to prove it works.',
          takeaways: ['Backups are the main defence against ransomware.', 'Follow 3-2-1: three copies, two media, one offline or off-site.', 'Test restores regularly.'],
        },
      ],
      quiz: [
        { q: 'Why should you install security updates quickly?', options: ['They change the wallpaper', 'Attackers start using publicly known flaws soon after fixes are released', 'They make devices slower', 'They remove the need for backups'], answer: 1, why: 'Once a fix is public, unpatched systems become easy targets.' },
        { q: 'What does HTTPS on a website prove?', options: ['The website is honest', 'The connection is encrypted between you and the site', 'The website has no malware', 'The website belongs to a bank'], answer: 1, why: 'Phishing sites can use HTTPS too; it only protects the connection.' },
        { q: 'Which backup set follows the 3-2-1 rule?', options: ['One copy on the laptop', 'Two copies on the same USB drive', 'Laptop, an external drive kept disconnected, and a cloud backup', 'Only a cloud folder that syncs deletions instantly'], answer: 2, why: 'Three copies, two media and one off-site or offline.' },
        { q: 'Why keep one backup disconnected?', options: ['Ransomware can encrypt drives and shares it can reach', 'It saves electricity', 'Cloud storage is illegal', 'Disconnected drives are faster'], answer: 0, why: 'An offline copy survives an attack on connected systems.' },
      ],
    },
    {
      slug: 'data-incidents-and-careers',
      title: 'Data, incidents and careers',
      summary: 'Personal data duties, first response, and paths into security work.',
      lessons: [
        {
          slug: 'privacy-and-data-protection',
          title: 'Privacy and data protection',
          minutes: 12,
          body: `Personal data is any information that identifies a living person: a name, phone number, BVN, photo or location. Organisations that collect it have legal duties.

## The Nigeria Data Protection Act 2023
The Act set up the Nigeria Data Protection Commission and sets rules for anyone who handles personal data of people in Nigeria. Its main principles are familiar from laws in other countries:
- Have a lawful reason, such as consent or a contract, to use the data
- Collect only what you need for a clear purpose
- Keep it accurate and no longer than necessary
- Protect it with suitable security
- Respect people's rights to see, correct and delete their data
- Report serious breaches to the Commission, within 72 hours of becoming aware of them

This is a summary, not legal advice. Organisations should read the Act and the Commission's guidance.

## Privacy in practice
1. Do not collect data "just in case".
2. Limit who can see customer records.
3. Never paste personal data into public AI tools or shared spreadsheets without permission.
4. Delete old records you no longer need.

## Your own privacy
Review the privacy settings on your social media accounts, think before sharing your location or children's photos, and be careful with apps that ask for contacts or SMS access they do not need.`,
          activity: 'Pick one form you fill in or run, such as a registration form. List each piece of personal data it collects and whether it is truly needed.',
          takeaways: ['Personal data identifies a living person.', 'The Nigeria Data Protection Act requires a lawful reason, minimal data and good security.', 'Collect less and delete what you no longer need.'],
        },
        {
          slug: 'incident-response-basics',
          title: 'When something goes wrong',
          minutes: 11,
          body: `An incident is any event that harms or threatens your systems or data: a hacked account, a lost laptop, a ransomware attack or a misdirected email full of customer details.

## The first hour
1. Stay calm and write down what you saw and when.
2. Contain the damage. Disconnect an infected computer from the network, but do not switch it off if specialists may need to examine it.
3. Change passwords for affected accounts from a clean device, and sign out other sessions.
4. Tell the right people: your manager or IT contact, and your bank if money is involved.
5. Keep evidence: screenshots, emails and messages. Do not delete them.

## After the first hour
- Find out how it happened and close that gap
- Restore from clean backups
- Check whether personal data was exposed and whether you must report it
- Write down what you learned and what you will change

## Prepare before it happens
A one-page plan with phone numbers, who decides what, and where backups are kept saves time when people are stressed. Small organisations can agree this in a short meeting.`,
          activity: 'Write a one-page incident plan for yourself or a small team: who to call, how to reach them, and the first five actions.',
          takeaways: ['Contain first, then investigate.', 'Keep evidence and write down times and actions.', 'A short plan written in advance saves time under pressure.'],
        },
        {
          slug: 'careers-and-ethics',
          title: 'Careers and ethics in security',
          minutes: 11,
          body: `Security needs people with many different strengths, not only programmers.

## Common roles
- Security analyst: watches alerts and investigates suspicious activity in a security operations centre.
- Penetration tester: tests systems, with written permission, to find weaknesses before criminals do.
- Security engineer: builds and configures protections such as identity systems and firewalls.
- Governance, risk and compliance: writes policies, assesses risk and checks that rules such as data protection law are followed.
- Incident responder and digital forensics: investigates attacks and recovers systems.
- Security awareness: teaches people to recognise and report threats.

## Getting started
Learn networking and operating system basics, practise in legal labs such as TryHackMe or Hack The Box, and write up what you learn. Entry-level certificates such as ISC2 Certified in Cybersecurity or CompTIA Security+ show employers you know the basics.

## Ethics and the law
Testing a system you do not own without written permission is a crime in most countries, including under Nigeria's Cybercrimes Act. Only practise on systems you own or labs built for practice. Handle any data you see with care, and report weaknesses responsibly.

If you want guided training, the SuleZeen Academy cybersecurity track covers these domains in more depth.`,
          activity: 'Choose one role from this lesson. Write down three skills it needs and one free practice resource for each.',
          takeaways: ['Security has technical and non-technical roles.', 'Practise only on systems you own or legal labs.', 'Written permission is required before testing any system.'],
        },
      ],
      quiz: [
        { q: 'Which is personal data?', options: ['The average rainfall in Lagos', 'A customer’s phone number', 'A company’s logo', 'A public holiday date'], answer: 1, why: 'A phone number can identify a living person.' },
        { q: 'A computer shows a ransom note. What is a good first step?', options: ['Pay immediately', 'Disconnect it from the network and tell your IT contact', 'Delete all emails', 'Post about it on social media'], answer: 1, why: 'Containment stops the spread, and the right people need to know.' },
        { q: 'When is it legal to run a penetration test on a website?', options: ['When it looks insecure', 'When you have written permission from the owner', 'When you use a VPN', 'When it belongs to a large company'], answer: 1, why: 'Testing without written permission is a crime.' },
        { q: 'Which principle does data protection law include?', options: ['Collect as much as possible', 'Keep data forever', 'Collect only what you need for a clear purpose', 'Share data with anyone who asks'], answer: 2, why: 'Data minimisation is a core principle.' },
      ],
    },
  ],
  project: {
    title: 'A security check-up for a person or small organisation',
    brief: 'Assess the security of yourself, your family or a small organisation you know, with their permission. Find the biggest risks and fix or plan fixes for them.',
    deliverables: ['A list of key assets and the main risk to each', 'A checklist of accounts showing password manager, unique password and MFA status', 'Device, backup and network findings with what you changed', 'A one-page incident plan'],
    checks: ['You had permission and kept any personal data out of what you share', 'Risks are ranked by likelihood and impact', 'Each finding has a specific fix', 'At least three fixes were actually made, with evidence', 'The incident plan names people and first actions'],
  },
};
