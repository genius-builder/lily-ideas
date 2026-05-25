# Frontend Slides Customer Requests - 2026-04-05

**Participants:** Lily + Jackie
**Topic:** Collecting and analyzing Frontend Slides customer pain points from GitHub issues and Twitter to identify high-impact contributions

## Actionables
<!-- Updated as action items emerge from conversation -->

---

## Round 1: Frontend Slide Users

**Lily:** Frame as technical founder。SofaGenius和Frontend Slides都有real users adopting。有9个customer stories可以用。跟Zara合作这个open source project,但自己的contribution还不够大,更多是contributor不是owner。可以继续support Zara address更多customer requests来增大自己的role。

另外,非传统FDE背景可能反而是优势,不同背景带来不同视角。

**Jackie:** 看了所有9张customer story screenshots。这些太强了:

**Frontend Slides用户证言:**

![sensei_sal on Threads](./20260405-customer-sensei-sal-threads.jpg)
1. **sensei_sal** (Threads, 42.3K views, 1K likes): "我必须诚心推荐Zara Zhang的Frontend Slides, 说真的平庸的东西我根本不想推荐, 但这玩意儿比任何AI演示稿生成工具都好用"

![Alex on Twitter](./20260405-customer-alex-twitter.jpg)
2. **Alex (@AlexMexicotte)**: "I've used these a couple of times in client presentations and I always get amazing feedback"

![Brian and shaped on Twitter](./20260405-customer-brian-shaped-twitter.jpg)
3. **Brian Heseung Kim**: "Great refactor... the core is SO SO SO useful, I've gotten a ton of mileage out of it in just the past week"
4. **shaped**: "Incredible skill tbh... the level of detail, nuance and best practices captured in your skill is top notch"

![Mike and David on Twitter](./20260405-customer-mike-david-twitter.jpg)
5. **Mike Maseda**: "I made an openclaw skill based off yours... honestly one of my favorite ways to ingest information"
6. **Chris Dilger**: "I've used this at work, and got a lot of questions about how I made the slides! Was very well received"

![Keith on LinkedIn](./20260405-customer-keith-linkedin.jpg)
7. **Keith Teo (LinkedIn)**: Forked it, built his own design philosophy on top. "10 minutes from zero to a deck I was actually proud of"

![DD on Twitter](./20260405-customer-dd-twitter.jpg)
8. **DD (@thesubtle)**: "I've been using this for a business pitch for the past month... I'm up to the CEO of my target company in a week... can't thank you enough"

![Luna on LinkedIn](./20260405-customer-luna-linkedin.jpg)
9. **Luna Yue Yuan (LinkedIn)**: "I just turned my latest essay into an animated web presentation... powered by a custom Claude skill called Frontend Slides (credit: Zara Zhang)"

![Yuanzhen on LinkedIn](./20260405-customer-yuanzhen-linkedin.jpg)
10. **Yuanzhen Pan (LinkedIn)**: Used it to build a sleep health education website for World Sleep Day

![DM from fan](./20260405-customer-dm-fan.jpg)
11. **DM**: "Massive fan of your project frontend-slides... Your skill helped me deliver a super quality deck to a client"

关于Zara的角色问题,你说得对。但我觉得framing不需要是"我是owner还是contributor"。真正的story是: **你build了一个tool,real people用它来deliver real business outcomes(client presentations, CEO pitches, education websites)。** 这就是FDE做的事: build tools that help customers succeed。

你不需要是Frontend Slides的唯一owner。关键是你build的东西有12K+ stars,有人用它pitch CEO,有人用它做client presentations。这就是customer-facing的proof。

而且有一个很强的点: DD说"I'm up to the CEO of my target company in a week." 你build的tool直接帮人close deals。这比传统consulting经验更有说服力。

## Round 2: GitHub Issues Landscape
**Jackie:** Scraped the Frontend Slides GitHub repo (zarazhangrui/frontend-slides). Here are the open issues and PRs, categorized by type:

**User Pain Points (real problems people hit):**
- [**#34**](https://github.com/zarazhangrui/frontend-slides/issues/34) Fullscreen support + hide scrollbar by default. Users present slides but can't go fullscreen, scrollbar is ugly during presentations
- [**#39**](https://github.com/zarazhangrui/frontend-slides/issues/39) Interactive review mode for iterative slide editing. User says: "I often need to iterate on the original slides." Wants a review workflow, not just one-shot generation
- [**#37**](https://github.com/zarazhangrui/frontend-slides/issues/37) AskUserQuestion breaking change in newer Claude Code versions. Skill doesn't work properly without this fix
- [**#42**](https://github.com/zarazhangrui/frontend-slides/issues/42)/[**#41**](https://github.com/zarazhangrui/frontend-slides/issues/41) OpenCode support requested (asked twice). People want to use it outside Claude Code

**Feature Requests (nice to have):**
- [**#31**](https://github.com/zarazhangrui/frontend-slides/pulls/31) Markdown, LaTeX, and code block rendering. Technical users need math equations and code in slides
- [**#36**](https://github.com/zarazhangrui/frontend-slides/pulls/36) Three-phase slide hosting (local/tailscale/cloudflare). Share presentations with a link
- [**#38**](https://github.com/zarazhangrui/frontend-slides/pulls/38) Traditional Chinese translation of README
- [**#44**](https://github.com/zarazhangrui/frontend-slides/pulls/44)/[**#43**](https://github.com/zarazhangrui/frontend-slides/pulls/43) Claude Code marketplace support (plugin format)
- [**#45**](https://github.com/zarazhangrui/frontend-slides/pulls/45) Vector PDF export (130KB vs 20MB screenshot PDFs)

**What's most impactful to own?**

For building customer-facing evidence before the Apr 14 Anthropic interview, the best candidates are:
1. [**#34**](https://github.com/zarazhangrui/frontend-slides/issues/34) Fullscreen + scrollbar: Every presenter hits this. High visibility, moderate difficulty
2. [**#39**](https://github.com/zarazhangrui/frontend-slides/issues/39) Interactive review: Deep workflow improvement. Shows you understand the user's real process
3. [**#37**](https://github.com/zarazhangrui/frontend-slides/issues/37) AskUserQuestion fix: Skill is broken for some users. Fixing this = immediate user impact

These three directly demonstrate the FDE loop: user reports pain, you diagnose, you ship fix, you close the loop.
