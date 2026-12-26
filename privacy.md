# miyagi privacy policy

**beta** · last updated Dec 24, 2026

This policy covers the beta of miyagi. It may change before our public launch, and when it does, the date above will change too.

## Who we are

miyagi is made by the miyagi team. Write to us at [support@miyagi.study](mailto:support@miyagi.study) about anything in this policy.

## The short version

- miyagi is a Mac app that follows along while you learn from a coding tutorial.
- During a lesson, miyagi sends screenshots of your screen, text on your screen, your code and your questions to Anthropic, the company that makes Claude, so it can check your work and help. Anything visible on your screen can be in a screenshot.
- Anthropic is the only AI company miyagi sends your data to. These calls always go through our server, which passes them on and keeps counts, not your work.
- Videos play in YouTube's own player, so YouTube sees what you watch.
- Signing in is optional. If you sign in with Google, our server links this Mac's install to your account ID. Your lesson history and skills stay on this Mac, not in your account.
- Crash reports and usage counts are off unless you turn them on.
- You can delete your account and everything miyagi keeps from Settings.
- We don't sell your data, we don't use it for ads, and we don't train AI on it.

## What miyagi sees and where it goes

miyagi needs to see your work to help with it. Here is what it reads, and where each thing goes.

| What | What happens | Where it goes |
| --- | --- | --- |
| Your screen | During a lesson, screenshots and screen text. Text from password apps dropped. | To Anthropic |
| Your code | The step's code, when miyagi checks your work or helps. | To Anthropic |
| Your editor | miyagi reads VS Code here to follow your step. | Read on this Mac, then sent as your code |
| Your questions | What you type to miyagi, and code you pick for Explain this. | To Anthropic |
| Your searches | What you ask to learn goes to search sites and the AI. | To search sites and Anthropic |
| Lesson videos | The video's text and what you want to learn, to Anthropic. | To Anthropic |
| Video player | Videos play in YouTube's player, which sees what you watch. | To YouTube |
| Your sign-in | Google sign-in through Supabase. The session stays encrypted here. | To Supabase |
| Account link | When you sign in, miyagi's server ties this Mac to your account. | To miyagi |
| miyagi's server | Passes AI calls on. Keeps counts and cost, never your work. | To miyagi |
| Lesson progress | Lesson folders and progress, kept in ~/miyagi on this Mac. | On this Mac |
| Crash reports | Only the kind of error, never its text. Off unless you share. | To miyagi, if on |
| Usage counts | Lesson and step counts. Never your code or screen. | To miyagi, if on |

### Your screen

- **When.** miyagi reads your screen only while a lesson step is active. When no step is running, it stops.
- **What.** Screenshots of your screen, made smaller before they're sent. The text on your screen, which miyagi reads on this Mac with macOS text recognition and accessibility features. The name of the app in front.
- **How often.** While a step is active and your screen changes, miyagi sends a screenshot to Anthropic about every 5 seconds to see how you're doing. It also sends one when it points at something on your screen or answers a question.
- **What is removed first.** In text read from your screen, miyagi replaces email addresses, card numbers, US phone numbers and US social security numbers. It drops text from password managers (1Password, Bitwarden, Dashlane, LastPass, Keychain Access, Passwords) and from Messages. It also replaces text that looks like an API key, a token or a password, and blacks out the rows of the screen where it found one in the screenshots it sends. miyagi finds these by their shape, so it can miss some.
- **Password apps in screenshots.** In the regular screenshots during a step, miyagi blacks out the windows of those password managers and Messages, and it skips the screenshot while one of them is the app in front. Screenshots taken to point at something or to answer a question don't black them out.
- **What is not removed.** miyagi sends your whole screen, not just your work. It doesn't remove names, addresses, other chat or email apps, or browser tabs. **Anything on your screen, including other people's messages, can be in a screenshot.** Close or hide anything private before a lesson.
- **Why.** To tell whether you've done a step, to point at the right place, and to answer when you ask for help.

### Your code and VS Code

miyagi's companion extension for VS Code lets it follow your step. On this Mac, it reads the file you're working on (including changes you haven't saved), your open tabs, where you're typing and what you've selected, and the commands you run in VS Code's terminal with the last lines of their output.

miyagi sends to Anthropic:

- the step's code and the files a step checks, when it checks your work or helps;
- error messages and recent output from commands you ran, when it helps you with an error;
- the questions you type to miyagi;
- text you select for "Explain this", with up to 12 lines around it and the file's name and location;
- when it builds a lesson, to fit the lesson's checks to your lesson folder: the list of files in that folder, up to 60,000 characters of their contents, and the folder's path, which includes your Mac username. Files and folders whose names start with a dot (such as `.env`) are skipped, and so are folders like `node_modules`. Keys or passwords written inside the other files are not removed from this scan.

Before your code, "Explain this" text and your questions are sent, miyagi replaces text that looks like an API key, a token or a password, and it hides the values in files like `.env`. As on screen, it finds these by their shape and can miss some. The lesson folder scan above is sent as it is.

### Building a lesson

- **From a video.** miyagi reads the video's public YouTube page and its captions from your Mac. It sends the video's title, description, chapters and captions, with what you want to learn, to Anthropic, which writes the lesson's steps.
- **Without a video** ("Just teach me"). miyagi sends what you want to learn to Anthropic, which may search the web to research the lesson.

### Finding tutorials

When you ask miyagi to find something to learn, the words you type go straight from your Mac to search sites (YouTube, DuckDuckGo, GitHub and arXiv), and to Anthropic, which may use its web search to find and rank what comes back.

### Videos and YouTube

miyagi plays tutorials in YouTube's embedded player. YouTube, which is part of Google, gets your IP address, the videos you watch and how you play them, and can keep its own cookies in the miyagi app.

miyagi uses YouTube API Services. Google's Privacy Policy applies to what YouTube collects: [policies.google.com/privacy](https://policies.google.com/privacy). Watching YouTube in miyagi is also covered by the [YouTube Terms of Service](https://www.youtube.com/t/terms).

### Signing in (optional)

You can use miyagi without an account. If you sign in with Google, Google shares your name, email address and basic profile with Supabase, the service we use for sign-in. Supabase keeps your account and a record of your sign-ins. On this Mac, your session is stored encrypted with a key from your Keychain.

### miyagi's server

- On first launch, the app gets an install token from our server. It sends the app version, the macOS version and the chip type. The token is stored encrypted on this Mac.
- **If you sign in, our server links this install to your account.** The app sends your install token and your sign-in token. Our server checks the sign-in and keeps your account ID (not your name or email) next to this install. Signing out does not undo the link. If someone else signs in on this Mac, the link moves to their account.
- Our server passes your screenshots, code and questions to Anthropic and returns the answer. **It does not store them.**
- It stores, for each install: a fingerprint of the install token (not the token), the app version, the platform and the day it started; daily counts of requests, with their size and cost, by AI model and kind of request; and the account link, if you signed in. If you turn on crash reports and usage counts, it also keeps daily counts of those. Daily counts tied to an install are kept for 35 days, then merged into totals that aren't tied to anyone.
- While you're signed in, it also keeps a fingerprint of your sign-in email (a keyed one-way hash, never the address), so that a block or a daily limit can't be reset by making a new account.
- Its request logs show the time, the kind of request, the AI model, sizes, a short install ID and whether the install is signed in. They never hold your account ID, your IP address or what you sent.
- It never stores your IP address. To limit how many installs and how much free use one network gets, it keeps a keyed fingerprint of your network that can't be turned back into the address.
- Our server runs on Render.

### Crash reports and usage counts

These are off for everyone unless you turn on "Share crash reports and usage" in Settings › Privacy. Nothing is sent before you're past sign-in and setup. When it's on, miyagi sends:

- that the app was installed (with the app version, the system and the chip type) and that setup finished;
- lesson counts: a lesson was built (how many steps, how it was built), a step passed or failed its check, a hint was used, a lesson was finished (steps passed and skipped, minutes) or left (a one-word reason);
- for each crash, only what kind of error it was and the app version. The error text stays on this Mac;
- if you're signed in, the first time each of these happened: the first launch, signing in, granting the permissions, the first lesson started, the first step passed and the first lesson finished.

They never include your code, files, screen text, file paths or anything you typed. They go to our server with your install token, so they're tied to this install, and to your account if you signed in. Turning the switch off stops sending right away and drops anything not yet sent.

### Other connections

- **Updates.** About every 6 hours, the app checks GitHub for a new version. GitHub sees your IP address. The check sends nothing about you.
- **Setup.** miyagi installs its companion extension in VS Code, and Microsoft's Python and Jupyter extensions from the VS Code Marketplace. Those extensions follow VS Code's own settings, including its telemetry setting.
- **Starter files.** If a tutorial links starter files (on GitHub or Google Drive, for example), miyagi may download them into your lesson folder.

### What stays on this Mac

Your sign-in session and your install token, which are encrypted. Your settings and your age step's result. Your lesson folders, lesson history, progress and skills in ~/miyagi. Cached searches, lessons and video captions. Logs, the local error log and crash reports. We don't receive any of these. If you turn on crash sharing, we get only the kind of each error.

## Who receives your data

| Who | What they get | Why | How long |
| --- | --- | --- | --- |
| Anthropic | Screenshots, screen text, code, files, questions, video captions and what you want to learn, through our server | To check your work, coach you, and build and find lessons | Under Anthropic's commercial terms, which don't let it train its models on this data |
| Supabase | Your Google name, email address and basic profile, and a record of your sign-ins | Sign-in | Until you delete your account |
| Render | What passes through our server, while it passes, and our server's stored counts and logs | Hosts our server | Stored data until it's deleted; logs under Render's log retention |
| Loops | Your email address, the page you joined from and whether you want the Mac or Windows version, if you join the waitlist on this website | Our mailing list | Until you ask us to delete it |
| PostHog | The pages you open on this website, the site you came from, your browser, system and device type, clicks on the download button, and your IP address | To count visits and downloads on this website | 1 year |
| YouTube (Google) | Your IP address, your searches and the videos you watch | Plays videos and finds tutorials | Under Google's Privacy Policy |
| GitHub | Your IP address, and your searches when miyagi looks for tutorials | Update checks, downloads and finding tutorials | Under GitHub's Privacy Statement |
| Amazon Web Services | Your IP address, when you download miyagi from this website | Hosts the Mac download | Under AWS's Privacy Notice |
| DuckDuckGo and arXiv | Your IP address and your searches | Finding tutorials | Under their own privacy policies |
| Microsoft | Your IP address | VS Code extensions during setup | Under Microsoft's privacy terms |

Anthropic, Supabase, Render, Loops, PostHog and Amazon Web Services handle this data to run miyagi for us. YouTube, GitHub, DuckDuckGo, arXiv and Microsoft act on their own.

## What we don't do

- We don't sell your data or share it for advertising. Nothing in miyagi tracks you across other sites or apps. Because we don't track you, we don't change anything when your browser or system sends a Do Not Track or Global Privacy Control signal.
- We don't train AI models on your screen, your code or your questions.
- We don't look for health, money or other sensitive information. If a screenshot catches some, it's used only to answer that request, and our server doesn't keep it.

## How long we keep it

| Where | What | How long |
| --- | --- | --- |
| Your Mac | Everything in "What stays on this Mac" | Until you delete it (see below) |
| Our server | Install record, account link, email fingerprint | Until you delete your account and data |
| Our server | Daily counts tied to your install | 35 days, then merged into totals not tied to anyone |
| Our server's logs, at Render | Request log lines | As long as Render keeps logs for our plan |
| Supabase | Your account | Until you delete your account |
| Loops | Your waitlist email address | Until you ask us to delete it |
| Anthropic | What the AI calls carried | Under Anthropic's terms |

## Deleting your data

In Settings › Privacy, Delete account and data says:

> Deletes your account and everything miyagi keeps. Cannot be undone.

It asks once more before it deletes:

> Deletes your account, what our server keeps, and this Mac's data. Cannot be undone.

with a box, unticked each time, that says "Also delete my lesson folders in ~/miyagi".

- **Our server goes first.** miyagi asks our server to delete this install and, if you're signed in, your account, every install linked to it and your account at Supabase. If our server can't be reached, nothing is deleted, and you can try again.
- **Then this Mac.** miyagi erases everything it keeps here: your sign-in, the install token, your settings, the age step's result (unless it says you're under 13: that stays), your lesson history, progress and skills, cached searches, lessons and captions, logs, the error log and crash reports, and YouTube's cookies in the app. Your lesson folders in ~/miyagi go only if you ticked the box. Then miyagi starts again from its first screen.
- **What stays.** VS Code and its extensions, including miyagi's companion extension, and a small file that says which engine miyagi runs. If Supabase can't delete your account right away, the app says your account goes within 30 days, and we finish it.

A few things on our server aren't tied to you after a delete. Today's usage counts move into that day's total. If you were signed in, today's usage stays counted against your email fingerprint for up to two days, so a new account can't reset the day's limit. If we blocked an account for abuse, its email fingerprint stays on the block list.

You can also email [support@miyagi.study](mailto:support@miyagi.study) to delete your account. We'll confirm when it's done. If you never signed in, our server doesn't know who you are: it only holds counts tied to an install token.

To remove the rest from your Mac after a delete: move the app to the Trash and uninstall the miyagi companion extension in VS Code.

## Children and teens

<!-- OPEN (MIC-96): the age rule waits on Michael's decision. This text matches the app on main today (13+, a parent or guardian step for 13 to 17). Change it here, in terms section 1 and section 14 if the decision differs. -->

- miyagi is for people 13 and older. If you're under 13, please don't use miyagi. We don't knowingly collect personal information from children under 13.
- **The age step.** Before you sign in or go on without an account, miyagi asks for your birthday. If you're under 13, miyagi stops there. If you're 13 to 17, a parent or guardian has to tick a box to agree. miyagi keeps only your age group and the day you answered, on this Mac, never your birthday, and doesn't send it anywhere. If you're under 13, it keeps only the date you can come back.
- **Parents:** if you believe a child under 13 used miyagi, email [support@miyagi.study](mailto:support@miyagi.study) and we'll delete what we hold about them.
- If you're under 18, a parent or guardian needs to agree to our [terms](https://miyagi.study/terms/) for you. Parents and guardians can ask us to see or delete their teen's data.
- Everyone gets the same privacy defaults: crash and usage sharing off, no public profile, no ads.
- miyagi's coach is an AI. It can be wrong.

## Your choices and rights

Anyone can ask us what we hold about them, ask us to correct it, or ask us to delete it. Email [support@miyagi.study](mailto:support@miyagi.study). We answer within 30 days.

We offer miyagi in the United States for now. Our providers may process data in the United States and other countries.

## Security

Secrets on your Mac (your sign-in session and your install token) are encrypted with macOS's secure storage. The app talks to our server over HTTPS. Our server stores only a fingerprint of your install token, not the token itself, and it doesn't store your screenshots, code or answers. No system is perfectly secure. If a breach affects your personal information, we'll tell you as the law requires.

## The miyagi.study website

The website sets no cookies and has no ads. If you enter a download code, your browser remembers it for this site until you clear the site's data.

**Counting visits.** We count visits and clicks on the download button with PostHog, an analytics service. For each page you open, PostHog gets the page's address, the site you came from, any campaign name in the link, and your browser, system and device type. It also sees your IP address, as any server you connect to does. We never send it anything you type, such as your email address or a download code. It keeps nothing in your browser, so it can't recognize you when you come back. If you block PostHog, the site works the same.

**The waitlist.** If you join the waitlist, the site sends your email address, the page you joined from and whether you want the Mac or Windows version to Loops, the service we use for our mailing list. Loops sends you a welcome email from support@miyagi.study, and we'll use your address to tell you when miyagi opens. Every email has an unsubscribe link. To be taken off the list completely, email [support@miyagi.study](mailto:support@miyagi.study).

The site is hosted on GitHub Pages, so GitHub sees your IP address when you visit. Parts of the home page load from other servers, which also see your IP address: jsDelivr (code for the 3D bonsai and smooth scrolling) and YouTube's image server (video thumbnails). The Mac download comes from Amazon Web Services. Every page also loads PostHog's counting code from PostHog's servers.

## Changes

If this policy changes, we'll update the date at the top. If a change would let us use your data in a new way, we'll ask you first, and it won't apply to data we collected before.

## Contact

[support@miyagi.study](mailto:support@miyagi.study), for privacy questions, deletion requests, support and copyright notices. Our [terms](https://miyagi.study/terms/) cover the rest.
