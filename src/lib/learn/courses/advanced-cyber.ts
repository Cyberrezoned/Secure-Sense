import type { Course } from '../types';

export const advancedCyber: Course = {
  slug: 'advanced-cybersecurity',
  title: 'Advanced Cybersecurity',
  tagline: 'Read network traffic, test with permission, detect attacks and lead a response.',
  summary: 'The next stage after Introduction to Cybersecurity: networks in depth, ethical testing, detection engineering, hardening, incident response and risk management, practised in your own lab.',
  level: 'Advanced',
  audience: 'Learners who finished Introduction to Cybersecurity and want hands-on technical skills.',
  prerequisites: ['Introduction to Cybersecurity completed', 'A computer with 8 GB of memory or more for virtual machines', 'Comfort typing commands in a terminal, or willingness to learn'],
  requires: 'introduction-to-cybersecurity',
  outcomes: [
    'Explain TCP/IP, ports and common protocols and read a packet capture',
    'Plan an authorised test with clear rules of engagement',
    'Find and explain common web vulnerabilities from the OWASP Top 10',
    'Collect logs and write a detection rule for suspicious activity',
    'Harden systems and identities using least privilege',
    'Run an incident through the NIST response lifecycle and record risks',
  ],
  modules: [
    {
      slug: 'networks-in-depth',
      title: 'Networks in depth',
      summary: 'How data moves, what traffic looks like and how networks are divided.',
      lessons: [
        {
          slug: 'tcp-ip-and-ports',
          title: 'TCP/IP, ports and protocols',
          minutes: 14,
          body: `Every attack and every defence happens on a network, so security work starts with how networks move data.

## Addresses and ports
An IP address identifies a device on a network. A port identifies a service on that device. A web server usually listens on port 443 for HTTPS, an SSH server on 22, a database such as PostgreSQL on 5432. An open port is a door: every one you expose to the internet must be needed and protected.

## TCP and UDP
- TCP sets up a connection with a three-way handshake (SYN, SYN-ACK, ACK) and resends lost data. Web, email and SSH use it.
- UDP sends data without a connection. DNS lookups, voice and video calls often use it because speed matters more than resending.

## Protocols you will meet
- DNS turns names into addresses. Attackers abuse it to hide traffic and to point people at fake sites.
- HTTP and HTTPS carry web traffic. TLS provides the encryption in HTTPS.
- SMTP, IMAP and POP move email.
- SSH and RDP give remote administration. Both are attacked constantly when exposed to the internet, so they need strong authentication and should be limited to known addresses.

## Useful commands
~~~
ip addr            # Linux: show your addresses (ipconfig on Windows)
ss -tulpn          # Linux: show listening ports and the programs behind them
nslookup example.com
~~~`,
          activity: 'On your own computer, list the listening ports and identify the program behind each one. Note any you do not recognise and find out what they are.',
          takeaways: ['IP addresses find devices; ports find services.', 'TCP is connection-based; UDP is not.', 'Every exposed port must be needed and protected.'],
        },
        {
          slug: 'reading-packet-captures',
          title: 'Reading packet captures',
          minutes: 14,
          body: `A packet capture records the traffic on a network so you can see exactly what happened. Wireshark is the standard free tool for reading one.

## Capture safely and legally
Only capture traffic on networks you own or have permission to monitor. Captures can contain passwords and personal data, so store them securely and delete them when finished.

## Finding your way
- Use display filters to focus. For example "dns" shows lookups, "http.request" shows web requests, and "ip.addr == 192.168.1.20" shows one device.
- Follow a TCP stream to read a whole conversation in order.
- Statistics, then Conversations, shows which devices talked the most.

## What suspicious traffic looks like
- Many connection attempts to different ports from one address: a port scan
- Regular small connections to the same unknown server at fixed intervals: possible malware checking in, called beaconing
- Long or random-looking DNS names: possible data hidden inside DNS
- Passwords visible in plain text: an unencrypted protocol that should be replaced

> Practise with the sample captures published by the Wireshark project and by malware-traffic-analysis.net rather than live networks.`,
          activity: 'Download a sample capture from the Wireshark sample captures page. Find every DNS lookup and write down the three busiest conversations.',
          takeaways: ['Captures show exactly what crossed the network.', 'Display filters and following streams make captures readable.', 'Scans, beaconing and odd DNS are common warning signs.'],
        },
        {
          slug: 'firewalls-and-segmentation',
          title: 'Firewalls and segmentation',
          minutes: 12,
          body: `A firewall decides which traffic is allowed. Segmentation divides a network so that one compromised device cannot reach everything.

## Firewall rules
Good rule sets start from "deny everything" and allow only what is needed, written as: from this source, to this destination, on this port, allow. Review rules regularly and remove ones nobody can explain.

## Segmentation
Put systems in separate zones by trust and purpose:
- Staff laptops
- Servers and databases
- Guest Wi-Fi
- Devices such as cameras and printers, which are often poorly secured

Traffic between zones passes through a firewall. If a laptop is infected, the attacker still cannot reach the database directly.

## Remote access
Do not expose RDP or database ports to the whole internet. Use a VPN or a zero-trust access service, limit access to known addresses, and require MFA.

## Zero trust in one sentence
Zero trust means no device or user is trusted just because it is inside the network: every request is checked for identity, device health and need.`,
          activity: 'Draw your home or office network. Mark which devices should be in which zone and write three firewall rules you would set between zones.',
          takeaways: ['Firewalls should deny by default and allow only what is needed.', 'Segmentation limits how far an attacker can move.', 'Never expose remote administration directly to the internet.'],
        },
      ],
      quiz: [
        { q: 'Which port does HTTPS normally use?', options: ['22', '443', '5432', '25'], answer: 1, why: 'HTTPS listens on 443 by default.' },
        { q: 'A device makes a small connection to the same unknown server every 60 seconds. What might this be?', options: ['A port scan', 'Malware beaconing', 'A backup', 'A firewall rule'], answer: 1, why: 'Regular check-ins to an unknown server are a sign of beaconing.' },
        { q: 'What is the main purpose of network segmentation?', options: ['Faster downloads', 'Stopping one compromised device from reaching everything', 'Removing the need for passwords', 'Saving electricity'], answer: 1, why: 'Zones limit how far an attacker can move.' },
        { q: 'What is the best starting point for firewall rules?', options: ['Allow everything, then block bad traffic', 'Deny everything, then allow what is needed', 'Allow only port 22', 'Have no rules'], answer: 1, why: 'Default deny keeps unneeded services closed.' },
      ],
    },
    {
      slug: 'ethical-testing',
      title: 'Ethical testing',
      summary: 'Permission, reconnaissance and common web weaknesses.',
      lessons: [
        {
          slug: 'rules-of-engagement',
          title: 'Rules of engagement',
          minutes: 11,
          body: `Penetration testing is legal only with permission. The rules of engagement are the written agreement that defines that permission.

## What the agreement covers
- Scope: the exact systems, addresses and applications you may test, and what is out of scope
- Timing: dates and hours, so the client knows the traffic is expected
- Methods allowed: for example no denial-of-service or social engineering unless agreed
- Contacts: who to call if you find something critical or break something
- Data handling: how you protect, report and delete what you see

## Set up a lab
Practise in a lab you own: a virtual machine of Kali Linux as the tester, and deliberately vulnerable targets such as OWASP Juice Shop, DVWA or Metasploitable, on an isolated virtual network. Free platforms such as TryHackMe and Hack The Box offer legal targets online.

## The testing process
1. Plan and agree scope.
2. Gather information.
3. Find vulnerabilities.
4. Exploit carefully to prove impact, only within scope.
5. Report clearly with evidence, risk and fixes.
6. Retest after fixes.

> The report is the product. A finding nobody understands does not get fixed.`,
          activity: 'Set up an isolated lab with a tester machine and one vulnerable target such as OWASP Juice Shop. Write a one-paragraph scope for testing it.',
          takeaways: ['Written permission and scope are required before any test.', 'Practise in isolated labs and legal platforms.', 'A clear report is the purpose of a test.'],
        },
        {
          slug: 'reconnaissance-and-scanning',
          title: 'Reconnaissance and scanning',
          minutes: 13,
          body: `Reconnaissance means learning about a target before testing it. Done well, it shows the attack surface: everything that can be reached.

## Passive reconnaissance
Information gathered without touching the target: public websites, DNS records, job adverts that name technologies, certificate transparency logs that list subdomains, and staff profiles. Attackers use the same sources, so this also shows what an organisation reveals.

## Active scanning with Nmap
Nmap finds hosts, open ports and services. Run it only against systems in your scope, such as your lab.

~~~
nmap -sn 10.10.10.0/24           # which hosts are up
nmap -sV -p- 10.10.10.5          # all ports, with service versions
nmap -sC -sV 10.10.10.5          # default scripts and versions
~~~

## From scan to findings
For each open service, ask: does it need to be reachable? Is the version current? Are there known vulnerabilities? Public databases of known flaws use CVE identifiers, and a CVSS score estimates severity from 0 to 10.

## Record everything
Keep timestamps, commands and output. If something breaks during a test, records show what you did, and they become evidence in your report.`,
          activity: 'Scan your lab target with Nmap. List each open port, the service and version, and whether a known vulnerability exists for that version.',
          takeaways: ['Passive reconnaissance shows what an organisation reveals publicly.', 'Nmap maps hosts, ports and services, only within scope.', 'CVE identifiers and CVSS scores describe known flaws.'],
        },
        {
          slug: 'web-vulnerabilities',
          title: 'Common web vulnerabilities',
          minutes: 15,
          body: `Most organisations are reached through web applications. The OWASP Top 10 lists the most important categories of web risk.

## Broken access control
Users can reach data or actions they should not. A classic example: changing an address from /invoice/1041 to /invoice/1042 shows someone else's invoice. The fix is a server-side check on every request that this user may see this record.

## Injection
Untrusted input is treated as code. In SQL injection, input such as a quote mark changes the meaning of a database query. The fix is parameterised queries, which keep data separate from the query.

~~~
-- Unsafe: input pasted into the query text
SELECT * FROM users WHERE email = '<input>';
-- Safe: a placeholder filled in by the database driver
SELECT * FROM users WHERE email = $1;
~~~

## Cross-site scripting
An attacker's script runs in other users' browsers because a page shows input without encoding it. Fix it by encoding output, using frameworks that escape by default, and a Content-Security-Policy.

## Other frequent problems
- Security misconfiguration: default passwords, debug pages, open storage
- Vulnerable and outdated components
- Identification and authentication failures: no rate limit on logins, weak password reset

Practise each category in OWASP Juice Shop and write down both the weakness and the fix.`,
          activity: 'In OWASP Juice Shop, find one broken access control and one injection or XSS issue. For each, write the evidence, the risk and the fix.',
          takeaways: ['Broken access control is the most common serious web flaw.', 'Parameterised queries prevent SQL injection.', 'Output encoding and CSP reduce cross-site scripting.'],
        },
      ],
      quiz: [
        { q: 'What must exist before you test a client’s website?', options: ['A fast computer', 'Written permission with an agreed scope', 'A VPN', 'A CVSS score'], answer: 1, why: 'Testing without written permission is illegal.' },
        { q: 'Which is passive reconnaissance?', options: ['Running Nmap against the server', 'Reading certificate transparency logs for subdomains', 'Trying passwords on the login page', 'Sending exploit code'], answer: 1, why: 'Public logs can be read without touching the target.' },
        { q: 'Changing /invoice/1041 to /invoice/1042 shows another customer’s invoice. What is the flaw?', options: ['Cross-site scripting', 'Broken access control', 'Weak encryption', 'Denial of service'], answer: 1, why: 'The server did not check that the user may see that record.' },
        { q: 'What prevents SQL injection?', options: ['Hiding the database name', 'Parameterised queries', 'Longer passwords', 'A faster server'], answer: 1, why: 'Placeholders keep input as data, never as query code.' },
      ],
    },
    {
      slug: 'detection-and-hardening',
      title: 'Detection and hardening',
      summary: 'Logs, detection rules, and making systems harder to attack.',
      lessons: [
        {
          slug: 'logs-and-siem',
          title: 'Logs and SIEM',
          minutes: 13,
          body: `You cannot respond to what you cannot see. Logs record what happened, and a SIEM (security information and event management system) gathers and searches them in one place.

## Logs worth collecting
- Sign-ins: successes, failures and MFA events from identity systems
- Endpoint events: processes started, new services, changes to security settings
- Network: firewall allows and denies, DNS lookups, VPN connections
- Applications: admin actions, permission changes, errors
- Cloud: changes to accounts, keys and storage permissions

## Tools
Wazuh is a free, open-source platform that collects endpoint and log data and raises alerts. Commercial options include Microsoft Sentinel and Splunk. The principles are the same.

## Make logs useful
1. Synchronise clocks so events line up.
2. Keep logs long enough to investigate, often 90 days or more searchable.
3. Protect logs from tampering: attackers try to delete them.
4. Start with a few high-value alerts and tune them so analysts trust them.

## Alert fatigue
Too many noisy alerts train people to ignore all of them. Every alert should have a clear reason and a next step.`,
          activity: 'Install a Wazuh agent on a lab machine, or open the event log on your own computer, and find five failed or successful sign-in events. Note the time, user and source.',
          takeaways: ['Collect sign-in, endpoint, network, application and cloud logs.', 'A SIEM brings logs together for search and alerting.', 'Fewer, well-tuned alerts beat many noisy ones.'],
        },
        {
          slug: 'writing-detections',
          title: 'Writing detection rules',
          minutes: 13,
          body: `A detection rule describes suspicious behaviour so the SIEM can alert when it happens. Sigma is an open format for writing rules once and converting them for many SIEMs.

## Think in behaviour, not single indicators
An IP address or file hash changes easily. Behaviour, such as an office document starting a command shell, is harder for attackers to change. The MITRE ATT&CK framework catalogues attacker techniques and helps you choose what to detect.

## A simple Sigma rule

~~~
title: Many failed sign-ins followed by a success
logsource:
  product: windows
  service: security
detection:
  failed:
    EventID: 4625
  success:
    EventID: 4624
  condition: failed and success
level: medium
~~~

This is a sketch: real rules add time windows and counts, usually in the SIEM's correlation feature.

## Test every rule
1. Reproduce the behaviour in your lab.
2. Confirm the alert fires.
3. Check how often it fires on normal activity.
4. Write what an analyst should do when it fires.`,
          activity: 'Choose one ATT&CK technique, such as brute force. Write a rule for it in plain language and in Sigma, then trigger it in your lab and record the result.',
          takeaways: ['Detect behaviour rather than easily changed indicators.', 'MITRE ATT&CK helps choose what to detect.', 'Test each rule and write the analyst’s next step.'],
        },
        {
          slug: 'hardening-and-identity',
          title: 'Hardening and identity',
          minutes: 12,
          body: `Hardening means reducing the ways a system can be attacked. Identity is now the main perimeter, because people and services sign in from everywhere.

## Hardening checklist
- Remove software, services and accounts that are not needed
- Patch on a schedule, with urgent fixes for actively exploited flaws
- Change every default password
- Turn on disk encryption and host firewalls
- Follow a published baseline, such as the CIS Benchmarks, and record exceptions

## Least privilege
Give each person and service only the access needed, for only as long as needed. Daily work happens in normal accounts; administrator accounts are separate and used only for admin tasks.

## Strong identity
1. MFA everywhere, phishing-resistant methods for administrators.
2. Remove accounts promptly when people leave.
3. Review who has admin rights every quarter.
4. Store service passwords and keys in a secrets manager, never in code.

> Most breaches end with an attacker using legitimate credentials. Protecting identities blocks many attacks at once.`,
          activity: 'Take one lab server or your own computer through five hardening steps from this lesson. Record what you changed and how you checked it.',
          takeaways: ['Hardening removes what is not needed and follows a baseline.', 'Least privilege limits the damage of any compromise.', 'Strong identity protection blocks many attacks at once.'],
        },
      ],
      quiz: [
        { q: 'Why protect logs from tampering?', options: ['They use too much storage', 'Attackers try to delete evidence', 'They slow the network', 'They contain no useful data'], answer: 1, why: 'Logs are evidence that attackers want to erase.' },
        { q: 'Why detect behaviour rather than a single IP address?', options: ['Behaviour is harder for attackers to change', 'IP addresses never change', 'Behaviour is never logged', 'It is required by law'], answer: 0, why: 'Indicators change easily; techniques are more stable.' },
        { q: 'What does least privilege mean?', options: ['Everyone is an administrator', 'Each person and service gets only the access it needs', 'No one has passwords', 'Only managers use computers'], answer: 1, why: 'Limited access limits damage.' },
        { q: 'Where should service passwords and API keys be stored?', options: ['In source code', 'In a shared spreadsheet', 'In a secrets manager', 'In an email draft'], answer: 2, why: 'Secrets managers control and record access.' },
      ],
    },
    {
      slug: 'response-and-risk',
      title: 'Response and risk',
      summary: 'Leading an incident, modelling threats and managing risk.',
      lessons: [
        {
          slug: 'incident-response-lifecycle',
          title: 'The incident response lifecycle',
          minutes: 13,
          body: `The NIST incident handling guide describes a lifecycle that most organisations follow.

## Preparation
Plans, contact lists, logging, backups, tools and practice exercises, all ready before anything happens.

## Detection and analysis
Confirm whether an alert is a real incident, decide its severity, and work out scope: which systems, accounts and data are affected. Build a timeline as you go.

## Containment, eradication and recovery
- Contain: isolate hosts, disable compromised accounts, block malicious addresses. Short-term containment buys time.
- Eradicate: remove malware and attacker access, close the way they got in.
- Recover: restore from clean backups, reset credentials, monitor closely for return.

## Post-incident activity
Hold a blameless review within days. What happened, what worked, what did not, and what will change? Track the actions to completion.

## Communication
Decide early who speaks to staff, customers, regulators and the press. If personal data was affected, check legal reporting duties, such as notifying the Nigeria Data Protection Commission within 72 hours.`,
          activity: 'Run a tabletop exercise with one or two others: a staff member reports a ransom note. Walk through each lifecycle phase and record decisions and gaps.',
          takeaways: ['Preparation decides how well a response goes.', 'Contain, eradicate, then recover from clean backups.', 'Blameless reviews turn incidents into improvements.'],
        },
        {
          slug: 'threat-modelling',
          title: 'Threat modelling',
          minutes: 12,
          body: `Threat modelling asks, before or during building a system: what are we building, what can go wrong, what will we do about it, and did we do a good job?

## Draw the system
Sketch the components, the data flows between them, and trust boundaries: places where data crosses from less trusted to more trusted areas, such as from the internet to your server.

## Use STRIDE to find threats
- Spoofing: pretending to be someone else
- Tampering: changing data or code
- Repudiation: denying an action because nothing proves it
- Information disclosure: exposing data
- Denial of service: making the system unavailable
- Elevation of privilege: gaining more access than allowed

Walk each data flow and boundary and ask which STRIDE threats apply.

## Decide responses
For each threat: reduce it with a control, transfer it (for example insurance), avoid it by changing the design, or accept it with a recorded reason. Prioritise by risk.

## Keep it light
A whiteboard sketch and a list of ten threats with owners is far more useful than a perfect document that nobody updates.`,
          activity: 'Threat model a simple app such as a course sign-up form: draw it, list at least six STRIDE threats and choose a response for each.',
          takeaways: ['Threat modelling finds design problems early.', 'STRIDE gives six categories to check each data flow.', 'Every threat gets a response and an owner.'],
        },
        {
          slug: 'risk-and-compliance',
          title: 'Risk and compliance',
          minutes: 12,
          body: `Security leaders must explain risk in business terms and show that the organisation meets its obligations.

## The risk register
A risk register lists each risk with:
- A description: threat, asset and consequence
- Likelihood and impact, often scored 1 to 5
- Current controls
- The decision: reduce, transfer, avoid or accept
- An owner and a review date

## Frameworks
- ISO/IEC 27001 sets requirements for an information security management system and can be certified.
- The NIST Cybersecurity Framework organises security into functions: govern, identify, protect, detect, respond and recover.
- The CIS Controls give a prioritised list of practical safeguards, useful for smaller organisations.
- Sector rules apply too: for example data protection law, and Central Bank of Nigeria guidance for financial institutions.

## Compliance is not the same as security
Passing an audit shows controls exist on paper. Security depends on whether they work in practice. Test controls, measure them, and report honestly.

## Talking to leaders
Describe risk as impact on money, customers, operations and reputation, give options with costs, and ask for a decision.`,
          activity: 'Create a risk register with five risks for a small organisation. Score each, choose a response and name an owner.',
          takeaways: ['A risk register records risks, scores, decisions and owners.', 'ISO 27001, NIST CSF and CIS Controls organise security work.', 'Compliance shows controls exist; security shows they work.'],
        },
      ],
      quiz: [
        { q: 'In the NIST lifecycle, what comes after containment?', options: ['Preparation', 'Eradication and recovery', 'Ignoring the incident', 'Buying new computers'], answer: 1, why: 'After containing the threat you remove it and recover.' },
        { q: 'In STRIDE, what does the R stand for?', options: ['Ransomware', 'Repudiation', 'Recovery', 'Routing'], answer: 1, why: 'Repudiation means denying an action because nothing proves it.' },
        { q: 'What does a risk register record?', options: ['Only passwords', 'Risks with scores, decisions, owners and review dates', 'Staff birthdays', 'Website colours'], answer: 1, why: 'It tracks each risk and what is being done about it.' },
        { q: 'An organisation passed an audit. What does that prove?', options: ['It cannot be breached', 'Controls exist on paper, not that they always work', 'It needs no monitoring', 'Its staff need no training'], answer: 1, why: 'Compliance and real-world security are different.' },
      ],
    },
  ],
  project: {
    title: 'Attack, detect and report in your own lab',
    brief: 'In an isolated lab you own, attack a deliberately vulnerable target, detect your own attack with logs and a rule, and write the report a client would receive.',
    deliverables: ['Scope and rules of engagement for your lab', 'Findings with evidence, CVSS-style severity and fixes', 'A detection rule with proof it fired during your test', 'An incident timeline and a short risk register'],
    checks: ['All testing stayed inside your own isolated lab', 'Each finding has evidence, impact and a specific fix', 'The detection rule was tested and its false positives considered', 'The report would make sense to a non-technical manager', 'Sensitive data and secrets are removed from screenshots'],
  },
};
