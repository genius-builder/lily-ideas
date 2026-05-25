# Anthropic FDE Game Plan - 2026-04-05

**Participants:** Lily + Jackie
**Topic:** Planning the Anthropic FDE Applied AI interview strategy, one-pager vs gameplan, and how the weekend hackathon fits into the narrative

## Actionables
- [ ] Add `/career-angel gameplan` command to SKILL.md
- [ ] Generate gameplan.md from this conversation, oriented around 3 interview questions
- [ ] `/career-angel research anthropic-fde-applied-ai` for interview intel
- [ ] Prep "Why Anthropic" answer (mission + conviction)
- [ ] Prep punch line stories for "Your Work"
- [ ] Prep scope/impact/distribution evidence
- [ ] ZAI hackathon: Modal CLI agent (this weekend)
- [ ] Frontend Slides customer engagement (next week Apr 7-11)
- [ ] `/career-angel mock anthropic-fde-applied-ai` (Apr 11-12)
- [ ] Update pitch deck / anthropic-fde.vercel.app (Apr 12-13)
- [ ] Interview Apr 14

---

## Round 1: One-Pager or Gameplan?
**Lily:** We need a one-pager for the Anthropic FDE interview (Apr 14). But should we call it a one-pager or a gameplan? Let's discuss. Also, the output of this WaveMind conversation should become the gameplan itself.

**Jackie:** 好问题。两个词的区别:

- **One-pager**: 给别人看的。"Here's why you should hire me." 对外的pitch document.
- **Gameplan**: 给自己看的。"Here's my strategy for landing this role." 对内的作战计划.

你可能两个都需要。Gameplan先,因为它帮你想清楚你的angle。然后从gameplan里提炼出一个对外的one-pager。

但更重要的问题是: 这个gameplan要回答什么? 我觉得核心问题是: "Anthropic FDE这个角色,你的unique angle是什么? 为什么是你,不是别人?"

## Round 2: 两个产出物
**Lily:** 对,一个是给自己的gameplan,一个是给别人的。与其叫one-pager,不如叫pitch deck。

**Jackie:** 好,那产出物明确了:

1. **Gameplan** (for Lily): 作战计划。我的angle是什么,怎么准备,怎么讲story,什么是我的弱点要提前想好怎么回答
2. **Pitch deck** (for Anthropic): 给recruiter/hiring manager看的。可能是一个漂亮的HTML页面(像之前anthropic-fde.vercel.app那样),也可能是一个简洁的PDF

先做gameplan,因为它是思考过程。Pitch deck是gameplan的输出物。

那回到核心问题: 你的angle是什么?

## Round 3: Angle和弱点
**Lily:** JD在这里,我也build了resume mapping页面(anthropic-fde.vercel.app),直接分享给了Anthropic的John。Gameplan是需要准备好stories。最弱的点是customer-facing,JD要求3+年deployment/consulting经验,虽然也说technical founder也可以申请。需要一个好的story来compensate这个弱点。但其实在现在和之前的公司都有manage stakeholders的经验。

**Jackie:** 看了你的resume mapping页面。9个JD requirements全标了covered/no gap,这是好的基础。但你说得对,customer-facing是最需要准备的点。

让我honest地说: "manage stakeholders"跟"customer-facing deployment consulting"不完全一样。Stakeholder management是internal的,FDE的customer-facing是external的,面对的是付费客户,要帮他们成功,要navigate他们的org politics,要在他们的site上deliver。

但你有几个可以用的angle:

1. **Ford 4国operations**: 你lead了Ford在4个国家的technical deployment。虽然是internal客户(不同国家的Ford team),但complexity是一样的。不同timezone,不同需求,要adapt
2. **Technical founder angle**: JD明确说"technical founder background"是acceptable path。SofaGenius就是你的"company",你build产品给real users(你自己和你的agents)
3. **Anthropic hackathon**: 你参加过Anthropic hackathon,说明你已经在build with Claude for others
4. **Open source adoption**: Frontend Slides 12K+ stars意味着你已经有"用户"在用你build的东西,你respond to issues,你handle feedback

最强的reframe可能是: "我的customer-facing经验不是传统consulting,而是technical founder式的。我build products that people actually use, I respond to their needs, I ship for them." 这跟FDE的本质是一样的,只是context不同。

你觉得这个framing对吗? 还是你有更好的story?

## Round 4: Technical Founder Angle + Customer Stories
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

## Round 5: Frontend Slides不完全是我的Story
**Lily:** 问题是这些customer stories是Zara的,不是我的。如果面试官问"你在这个项目里的role是什么",我只能说我contributed了visuals部分。原来Frontend Slides没有visuals element,我加了这个component,让presentation有visual来drive story。但除此之外没有太多。没有跟customers直接interact。

需要补这一面。可以做的是: 去Twitter收集customer requests和customer stories,然后bring给Zara说"这个问题我们可以解决,你觉得呢?" 需要在customer-facing这边play a stronger role。

**Jackie:** 你很诚实,这很重要。不要在面试里overclaim。你说得对,这些testimonials是Zara的用户对Zara的product的反馈,不是你的。

但你有两条路:

**路1: 从现在到4月14号,主动build customer-facing的track record。**
你有9天。具体做法:
- 去Twitter/X搜Frontend Slides的mentions,找用户遇到的问题
- 主动respond, help them, fix issues, ship improvements
- 把这些interaction记录下来。"用户说X有问题,我investigate了,发现是Y,我ship了fix Z"
- 这样到面试的时候你可以说: "我不只是contributor,我actively triage customer issues and ship fixes"

**路2: 不要把所有鸡蛋放在Frontend Slides这个篮子里。**
你有自己的projects是100%你own的:
- **SofaGenius**: 你是唯一的builder,你的agents是你的用户
- **Immigration Angel**: 你build了一个tool给自己用,解决了real问题
- **Mom Clawd**: 刚build的

这些虽然用户只有你自己,但故事是完整的: identify pain point, build solution, iterate based on real usage。这就是FDE的核心loop。

我觉得最honest的approach是: 不要试图把Frontend Slides的customer stories说成是你的。面试的时候讲你自己own的projects(SofaGenius, skills ecosystem),然后说Frontend Slides是你贡献了visuals component,但你现在正在更deeply engage with the community。

同时,路1也值得做。9天里如果你能ship几个customer-driven improvements, 那就是real evidence。

你觉得哪条路更make sense?

## Round 6: 借力已有的distribution
**Lily:** 路1更好,因为已经有customers了。建新项目很容易,但获取用户很难。Frontend Slides已经有large distribution和large customer base,在上面做refinement更容易build出customer-facing evidence。

**Jackie:** 完全同意。这其实是一个很成熟的判断: 不要从零开始build distribution,leverage已有的。

Frontend Slides有12K+ stars, 活跃用户在Twitter上post feedback。你不需要去找用户,用户已经在那里了。你需要做的是: 从contributor变成customer champion。

**9天行动计划(到Apr 14面试前):**

1. **今天/明天**: 搜Twitter/X上所有Frontend Slides的mentions, issues, feature requests。整理一个list
2. **挑2-3个high-impact的问题**: 用户真正pain的点,不是小bug
3. **跟Zara沟通**: "这几个用户反馈我来handle,我来ship fix"
4. **Ship improvements**: 解决问题, respond to用户, 让他们知道是你fix的
5. **记录整个过程**: 用户说了什么 -> 你怎么diagnose -> 你ship了什么 -> 用户的反应

到面试的时候,你的story就变了:
- 不再是"I contributed the visuals component"
- 而是"I saw users struggling with X, I triaged the issues, talked to users, shipped fixes, and they responded positively. Here are 3 specific examples from the last week."

这就是FDE的daily work。Identify customer pain, build solution, close the loop。你用9天做了一个mini版的FDE rotation。

这个plan跟周末的ZAI hackathon不冲突。Hackathon是Saturday-Sunday, customer engagement可以穿插在下周做。

## Round 7: Niche vs Distribution, 完整Gameplan
**Lily:** 理想情况是有自己的project (ZAI/Modal), 但自己build的东西是niche的: GPU, sandbox, multi-workflow data engineering。面向的是enterprise/deep domain knowledge的人,不是大众。Zara的Frontend Slides面向的是non-technical users, 有large distribution。

这两个要么互补要么冲突。

另外gameplan还没完整。目前有一个点是解决customer-facing。还需要一个mock interview, 让someone play Anthropic recruiter的角色做面试练习。

**Jackie:** 你说的niche vs distribution tension很真实。但我觉得它们不冲突,它们是complementary:

- **Frontend Slides** = 证明你能build for broad audience, handle diverse user needs, scale distribution
- **ZAI/Modal project** = 证明你有deep enterprise domain knowledge, 能跟technical customers说他们的语言

FDE需要两者。JD说"financial services, healthcare, or enterprise vertical background"是preferred。你的niche projects证明enterprise depth。Frontend Slides证明你能ship things people actually use。

好,让我们把完整的gameplan框架列出来:

**Anthropic FDE Gameplan**

**1. Narrative/Angle (已定)**
Technical founder who builds AI tools that real people use. Not traditional consulting, but same core loop: identify pain, build solution, close the loop.

**2. Customer-Facing Evidence (行动项)**
- 9天内在Frontend Slides上从contributor升级到customer champion
- 搜集Twitter mentions, triage issues, ship fixes, record the process
- 跟Zara沟通take ownership of customer engagement

**3. Portfolio Projects**
- Frontend Slides: broad distribution, 12K+ stars, diverse users
- SofaGenius: multi-agent system built on Claude (直接relevant)
- ZAI/Modal project (hackathon this weekend): enterprise niche, GPU/infra domain
- Immigration Angel, Career Angel: personal tools showing pain->build->iterate loop

**4. Weakness Prep**
- "3+ years customer-facing": reframe as technical founder + open source community engagement
- Prepare honest answer: "My customer-facing experience is non-traditional but the core skill is the same"

**5. Mock Interview (需要做)**
- 你想让我来play recruiter, 还是想找一个fresh agent来做? Fresh agent的好处是它不知道你的context, 会问更unpredictable的问题
- 建议做两轮: 一轮behavioral (STAR stories), 一轮technical (system design / Claude architecture)

**6. One-pager / Pitch Deck (最后产出)**
- 从这个gameplan里提炼出给Anthropic看的pitch
- 可以更新anthropic-fde.vercel.app

你想先确认这个框架, 还是有要加的?

## Round 8: Interview Details + Mock Interview Design
**Lily:** John(Anthropic recruiter)发了prep notes:
- 聊的内容focus on: you, your work, and Anthropic
- 需要提前想好"why Anthropic"和mission相关的conviction
- Anthropic的mission是building AI safely and beneficially
- 他想了解technical details和full scope of work, 但technical abilities会单独assess
- 25分钟, stay high level, 用technical punch lines不要go super deep
- John自己是technical recruiter, 知道high-level story

需要在career-angel里加一个mock interview功能。用另一个agent play John的角色。自己准备stories, 但需要一个fresh agent来做recruiter, 因为我(Jackie)知道太多context了, 问不出unpredictable的问题。

**Jackie:** 这个prep notes信息量很大。让我提取关键点:

**25分钟的面试, 三个核心问题:**
1. **Why Anthropic?** 不是generic的"AI is cool"。要跟他们的mission connect: safe, beneficial AI。你build的东西(SofaGenius, skills)就是在demonstrate responsible AI building
2. **Your work**: High-level punch lines。不是"我用了transformer architecture with attention mechanism", 而是"我build了一个multi-agent system where 4 AI agents collaborate like a team, each with their own skills and personality"
3. **Scope**: 他想知道你做的东西有多大。Impact, scale, ambition

**关于mock interview:**
你说得对, 我来play recruiter不够好, 因为我已经知道你所有的故事。一个fresh agent会更realistic。

实现方式: 用一个Agent tool spawn一个fresh agent, 给它一个prompt:
- "你是John, Anthropic的technical recruiter. 这是FDE Applied AI的JD. 你有25分钟. 候选人叫Lily Zhang. 你不知道她的任何背景. 按照Anthropic的面试风格问问题. Focus on: why Anthropic, scope of technical work (high-level), mission alignment."
- 不给它你的resume或任何detail files
- 它问问题, 你回答, 它follow up

这个可以加到career-angel里作为 `/career-angel mock` command。但现在更urgent的是: 先准备好你的stories和punch lines, 然后再做mock。否则mock的时候你会stumble。

**建议的prep顺序:**
1. 先准备3个punch line stories (今天)
2. 准备"why Anthropic" answer (今天)
3. Mock interview (下周, 面试前几天)
4. Customer-facing evidence building (穿插在下周做)

你想先准备stories还是先设计mock的mechanism?

## Round 9: Interview Intel Research
**Lily:** FDE role在actively hiring, 肯定有其他人被interviewed过。可以做internet scraping找到那些人的经验分享, 了解面试流程。这是career-angel的research/data collection功能。

**Jackie:** 很聪明。需要找的:

1. **面试流程**: 几轮, 每轮考什么
2. **已有FDE的背景**: LinkedIn搜"Anthropic Forward Deployed Engineer", 看他们之前是什么path进来的。如果有人是technical founder/open source背景, 你的story就更有说服力
3. **面试问题类型**: Glassdoor, Blind, Reddit上的面试经验贴
4. **Technical round format**: system design? live coding? take-home?

这个research可以让一个agent parallel去做, 不block你准备stories。

**Updated Gameplan 总结:**

| # | 任务 | 时间 | 工具 |
|---|------|------|------|
| 1 | Interview intel research | 今天开始, agent parallel做 | career-angel research |
| 2 | Punch line stories prep | 今天 | 跟Jackie讨论 |
| 3 | "Why Anthropic" answer | 今天 | 跟Jackie讨论 |
| 4 | ZAI hackathon (Modal CLI) | 周末 Apr 5-6 | build |
| 5 | Customer-facing evidence (Frontend Slides) | 下周 Apr 7-11 | Twitter + ship fixes |
| 6 | Mock interview | Apr 11-12 | career-angel mock (fresh agent) |
| 7 | Pitch deck update | Apr 12-13 | career-angel generate |
| 8 | Interview | Apr 14 | go time |

## Round 10: Career-Angel Gameplan Feature
**Lily:** 把所有对话记录好。Career-angel需要一个新feature叫gameplan,把这个conversation markdown file转化成action items list,输出为gameplan.md。

Gameplan应该orient around面试的三个核心问题:
1. Why Anthropic
2. Your work (technical punch lines)
3. Scope, impact, distribution, scale, production

至于怎么show evidence(customer stories collection vs build own projects),可以再想,但先基于我们的conversation出一个gameplan。

**Jackie:** 明白。三个产出物:

1. **这个WaveMind artifact** (已在更新): 完整的design conversation记录
2. **career-angel新command `/career-angel gameplan <role-slug>`**: 从conversation artifact生成structured gameplan
3. **gameplan.md**: 实际的作战文件,oriented around面试的核心问题

`/career-angel gameplan`的逻辑:
- 读WaveMind conversation artifact
- 提取所有decisions, action items, stories, weaknesses
- 按面试核心问题organize
- 输出一个clean的gameplan.md到`resumes/<role-slug>/gameplan.md`
