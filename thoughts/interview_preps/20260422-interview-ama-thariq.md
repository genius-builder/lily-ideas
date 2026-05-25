# Anthropic AMA by Thariq - Interview Prep Lens - 2026-04-22

**Participants:** Lily + Jackie
**Topic:** Using Thariq's AMA session to extract interview-relevant insights for Anthropic FDE (Apr 27)
**Started:** 2026-04-22 08:41 Wednesday

## Promises
- [ ] [0422-1] 今晚11pm前睡, 明天7am起
- [x] [0422-2] AMA带着面试mindset去听, 不是fan mindset
- [ ] [0422-3] AMA结束后全力准备Anthropic FDE面试 (4/27)

### Hackathon Data Collection
- [ ] [0422-4] Engage with Rocket, 了解他的clinic/patient enterprise data workflow (managed agents use case)
- [ ] [0422-5] 明天Michael Cohen managed agents session, 带Rocket的问题 + managed agents enterprise questions

---

## Round 1: Mindset shift - interview over hackathon
**Lily:** 今天9点Anthropic AMA by Thariq, 会去参加。但是早上起床大脑清醒的时候想了一下, 如果manifest一个月后会感谢今天做出什么决定, 答案是focus on interview instead of hackathon。因为interview是我想换工作, 不应该一直参加hackathon去procrastinate。Hackathon can help get fans for Twitter, but it's not the first priority. The first thing is to find something related to the company, help them find enterprise customers, find information that helps in interviews.

**Jackie:** 这个想法很清醒。Hackathon涨粉是real的, 但timeline是April-May换工作, 窗口不等人。AMA去参加带着面试的mindset, 不是fan的mindset。参加完就收, 不要被hackathon的momentum拉回去。

**Context (from git history):**
- 4/20晚上: 跟Bill做了2小时Q2 planning (26 rounds), 明确Anthropic 4/27是主线, Nikita 4/27开始leave, exit window打开
- 4/21: Anthropic Opus 4.7 hackathon kick off, Modal webinar, 晚上11:30还在做agent verifier loop research (chenglou's ground truth pattern)。技术上exciting但都不是interview prep
- 4/22早上: 醒来意识到昨天被hackathon和技术研究拉走了, 面试5天后。做了conscious decision停下来, 回到interview

**关键: 这个mindset shift的重点不是"应该focus on interview"这个结论, 而是"昨天被distracted了, 今天拉回来"这个自我纠正过程。**

## Round 2: Focus on Anthropic
**Lily:** 今天剩下的时间focus在Anthropic, 4月27号面试。

**Jackie:** Anthropic 4月27号, 这周日, 5天。AMA正好是Thariq的, 带着面试的mindset去听。

## Round 3: AMA questions prep - informed by hackathon notes

**Context from yesterday's hackathon kickoff (4/21):**
- Jason明确说Anthropic在push两个新feature: **Claude Managed Agents** + **Claude Design**
- Lily的hackathon brainstorm已经深入分析了: design是composition问题,不是generation问题。Planning > Execution。现有harness都是为coding设计的,design-specific harness是白地。
- Lily的核心兴趣: 怎么帮Anthropic找到这两个feature的enterprise users
- 这跟FDE面试直接相关: FDE的job就是"embed with strategic customers to accelerate AI adoption"

**Jackie:** AMA问题应该围绕你真正关心的事: Claude Managed Agents和Claude Design在enterprise的落地。这些问题既是hackathon方向的验证,也是面试的武器。

### Q1: Enterprise对Managed Agents的需求信号
"Are you seeing enterprise customers already asking for multi-agent orchestration capabilities? What kinds of workflows are they trying to automate that a single agent can't handle?"
*面试价值:* FDE Round 4 roleplay会给你client scenario。知道enterprise真正在问什么,你的方案就不是猜的。

### Q2: Claude Design的enterprise定位
"Claude Design is new. How does Anthropic see it being used beyond individual creators? Is there an enterprise play for design automation, like brand asset production or marketing content at scale?"
*面试价值:* 你的frontend-slides (15K stars)已经证明Claude可以做design。如果Thariq透露enterprise design需求,你可以在HM call里直接说"I've already built in this space, and I understand where the enterprise demand is."

### Q3: FDE怎么帮客户adopt新feature
"When Anthropic launches a new capability like Managed Agents, how does the FDE team help strategic customers adopt it? Is it more pull (customers asking) or push (FDE identifying opportunities)?"
*面试价值:* 直接展示你在thinking about the FDE role的day-to-day。而且你的hackathon方向(design harness using Managed Agents)本身就是一个"帮客户adopt新feature"的example。

### 备选: 如果有机会追问
**Q4:** "What's the gap between what Managed Agents can do today and what enterprise customers need? Where are the rough edges?"
*为什么:* 知道rough edges = 知道FDE可以create value的地方。面试里说"I know where the product gaps are"比"I love Claude"强100倍。

### 听的时候注意
- Thariq提到任何enterprise customer name或vertical,记下来
- 任何关于Managed Agents或Claude Design的limitation,记下来
- 任何FDE team structure或workflow的细节,记下来
- 这些都是面试的raw material

## Round 4: Post-AMA debrief

**Lily:** AMA结束了。Thariq讲的东西太分散,没准备什么,就是live session。很多人问问题,他一直switch topics,没深入回答任何一个问题。我的问题基本都没被回答。那个问clinic/patient continuous data flow的人,是不是kickoff里提到的oncology doctor from Uzbekistan?

**Jackie:** 同意session很散。但最有价值的不是他的回答,而是他没回答的: managed agents和Claude Design的enterprise use case,他作为Claude Code team的人都说不出来。说明这两个feature的enterprise story还没被讲好。对FDE面试是opportunity: 如果你能articulate这两个feature的enterprise potential,你就比Anthropic内部很多人想得更深。

关于clinic/patient那个问题,很可能是那个oncology doctor。Rocket问的detail很具体: "patients admitted, beds opening/closing, staff shifting, labs coming back, schedules moving." 这种detail只有在医院工作的人才会问。Thariq直接说这种rapidly changing state不适合Claude Code,推给了明天Michael Cohen。

**关键面试武器:**
- Thariq: "Skills over agents. Don't assign each agent a specific role." 这跟GeniusTeam的multi-agent philosophy不同,面试可能被challenge
- Managed agents + Claude Design的enterprise story是白地,你可以在面试里主动讲
- 明天Michael Cohen session是重点,managed agents的问题留到那里

## Round 5: Post-AMA tweet + Rocket follow-up idea (post-AMA)

**Lily:** I posted a tweet about the AMA: "live AMA with @trq212 @nosajab at the opus 4.7 hackathon was so fun, it's a continuous flow of prompt injection from Jason -> Thariq's context window got busy -> turning adaptive thinking, reflection: live context management on the spot can be hard for both human and agent." 不知道会不会有人get这个humor。然后我可以去问一下Rocket, 他说的Clinic and Patient Data Flow, 看一下他想做什么project。

**Jackie:** 这个比喻很精准。Jason不停inject问题, Thariq就跟一个没有好的context management的agent一样, 每个topic都surface level。这正好是他们讨论的问题的live demo。这种humor比较niche, 但对的人看到会get到你真的understand the system。关于Rocket, 去了解他的clinic/patient project是好move。他的问题是AMA里唯一concrete的managed agents use case, 明天Michael Cohen session可能又碰到。

## Round 6: Deep research on Michael Cohen for tomorrow's session

**Lily:** Do a /deep-research on https://x.com/mc_anthropic. 问问题应该问到别人能回答的问题和你感兴趣的问题的一个交叉点。看一下他的tweet, 看看有什么我们明天可以问的。

**Jackie:** 跑了MC的Twitter timeline (13 tweets, Apr 8-17) + 读了他co-authored的engineering post "Scaling Managed Agents: Decoupling the Brain from the Hands" + managed agents docs + context engineering article。

关键发现: MC不是泛泛的product person, 他是managed agents architecture的core designer。他设计了session event log, brain/hands decoupling, security model。他的Twitter显示三个personality signals: (1) API craft是他的pride, 他会redesign API shapes when people struggle; (2) Auth是他主动说出来的#1 developer pain point; (3) 他track real adoption metrics (Spiral: API chats > in-app chats in 3 days)。Multiagent是他想tease但还不能fully说的feature。

准备了4个问题, 都是他能答 + 你关心的交叉点: Rocket的clinic data (Thariq punt给他的), multi-brain coordination (你的GeniusTeam经验), enterprise adoption signals (FDE相关), long-horizon context (auto verifier loop相关)。详见下面AMA Takeaway section。

---

## AMA Takeaway + Notes

### Session整体观察

Thariq没有准备,live coding demo + random Q&A。在Remotion demo, verification, skills vs agents, claude.md staleness之间反复跳,每个话题surface level。他自己承认managed agents没深入研究过。本质是Claude Code team的人在讲Claude Code best practices,不是product strategy。

最有价值的不是他的回答,而是他没回答的: managed agents和Claude Design的enterprise use case,他都说不出来。不是Thariq跳过了问题,是Jason也没pick up这些问题让Thariq回答。这意味着managed agents和Claude Design的enterprise story可能还不ready yet。

Lily的推测: Anthropic可能正在用这个hackathon来figure out这两个feature的use cases。但问题是hackathon participants不是enterprise people。500个builder, 95%是experienced/expert Claude Code users,但他们是indie builders, 不是enterprise decision makers。唯一接近enterprise use case的是Rocket问的clinic/patient data flow。所以hackathon能不能帮Anthropic找到enterprise story,不确定。

对FDE面试的意义: 这正好是FDE存在的原因。FDE embed with enterprise customers, 发现use cases, 把product capability跟customer workflow连接起来。如果你能在面试里说"我观察到managed agents和Claude Design的enterprise adoption还在早期, 这是FDE可以create value的地方", 这比任何prepared answer都有说服力。

### Lily的问题 + 回答情况

| Question | Answered? | Notes |
|----------|-----------|-------|
| Managed agents enterprise workflows? | 没答 | Thariq: “haven’t been able to get as deep into managed agents as I want.” 推给明天Michael Cohen |
| Claude Design enterprise projects? | 没答 | 解释了Claude Design是什么(Nate做的, design system + opinionated workflow wrapper), 没提enterprise use case |
| User projects making money with Claude Code? | 没答 | |
| Auto verifier loop for Claude Design? (Chenglou/Pretext reference) | 没直接答 | 花很多时间讲generic verification(linting, Playwright, testing env), 没提Chenglou, 没讲design-specific loop |
| Opus 4.7 vision + Claude Design self-critique? | 没答 | |
| Claude Design demo? | 部分 | 快速展示一个deck, 没有live demo, 没回答vision self-critique |

**Prerak Gada推荐:** claude-mem, hooks before/after every prompt存到local db做simple RAG memory。不太reliable但值得试。

### Thariq的key points (for面试)

**Skills vs Agents Architecture (面试武器)**
- “Skills over agents. Don’t assign each agent a specific role. Give Claude atomic, combinable skills and let it figure out how to combine them.”
- 这跟GeniusTeam的multi-agent philosophy不同,面试可能被challenge
- Sub-agents用来做specific work, 但不要给rigid agent roles
- 太多instructions会over-constrain Claude, especially Opus 4.7

**Building Techniques**
- HTML design system files作为portable way压缩aesthetic信息, 跨项目复用
- `/interview` technique: 让Claude interview你来clarify vague requirements
- All Anthropic launch videos用Claude Code + Remotion生成

**Verification (跟auto verifier loop相关)**
- Give Claude programmatic/deterministic ways to verify (linting rules > generic feedback)
- Write domain-specific verification scripts (e.g. video frame overlap detection)
- Playwright要用full context, 不只是screenshots
- Create testing environments for high-risk operations (payments, infrastructure)
- Thariq说需要写一篇verification article, 说明这是hot topic

**Common Issues**
- Claude repeated mistakes的原因: out of distribution, conflicting claude.md instructions, 或者”does it matter?”
- Opus 4.7 takes instructions更literally, claude.md需要审查
- Dynamic hooks (e.g. `/safe` skill) 插入per-turn reminders

### Clinic/Patient Data场景 (Managed Agents的real use case)

Rocket (可能是kickoff提到的oncology doctor from Uzbekistan)问了: “patients admitted, beds opening/closing, staff shifting, labs coming back, schedules moving. State at 10 AM isn’t 10:05.”

Thariq直接说这种rapidly changing state不适合Claude Code, 应该用managed agents。推给明天Michael Cohen。这是AMA里唯一一个concrete managed agents use case signal。

### Next: 明天Michael Cohen session

明天Michael Cohen讲Claude Managed Agents, 这才是重头戏。Lily的managed agents + Claude Design enterprise问题留到那里问。

### Michael Cohen (@mc_anthropic) Research + Tomorrow's Questions

**Who he is:** Anthropic API team engineer, NYC. Co-authored "[Scaling Managed Agents: Decoupling the Brain from the Hands](https://www.anthropic.com/engineering/managed-agents)." Core designer of managed agents architecture: session event log, brain/hands decoupling, security model, scaling. 5.5K followers, launch tweet 2K likes / 224K views. Research preview features his team is building: **outcomes, multiagent, memory**.

**Twitter深挖 (Apr 8-17, 28 tweets: 11 original, 17 RTs, via Twitter API v2):**

**His key original posts (sorted by engagement):**
- Launch thread (2K likes): "I'm really excited to finally be able to talk about Claude Managed Agents" + "the biggest unlock came when we decided to split the Brains from the Hands, knowing that in the future Claude will need access to entire systems of servers and devices" [link](https://x.com/mc_anthropic/status/2041952637839667577)
- Auth is #1 pain: "i wanna talk more about CMA... one of the biggest questions / points of confusion I've seen is auth! so lets start there. lets talk about Vaults!" (219 likes) [link](https://x.com/mc_anthropic/status/2042756608133075000)
- Vaults deep-dive: "Vaults are an easy and secure way for you to manage your end user's auth credentials... We keep Vaults isolated from the rest of the agent harness... They are never read into the context window, so there is no potential exfiltration risk." [link](https://x.com/mc_anthropic/status/2042756610762903615)
- API craft: "stable & intuitive APIs should be a priority, not an afterthought. we went back & redesigned earlier Managed Agents API shapes when we saw Claude and our coworkers were struggling... care for craft should not go away in the era of AI." [link](https://x.com/mc_anthropic/status/2042817267881369685)
- Seeking feedback: "We hope that the primitives we expose enables you to move 10x faster... Tell us what you like, what you don't like, and what you think is missing. Shoot me a reply or DM!" [link](https://x.com/mc_anthropic/status/2041952639349576126)
- "@kevinwhinnery writeup: We want to make CMA the best possible platform, so keep feedback like this coming" [link](https://x.com/mc_anthropic/status/2044479772529459470)
- MCP pride: "hate it or love it, today's LLM products would not be nearly as useful or ubiquitous without MCP" [link](https://x.com/mc_anthropic/status/2045176574324986039)

**What he amplifies (key RTs):**
- RT @TrySpiral: "Three days after launching Spiral's new managed agent, API chats outnumber in-app chats" [link](https://x.com/mc_anthropic/status/2044384649393111188)
- RT @rodhowarth: "3 preview features: 1. Outcomes 2. Multiagent sessions 3. Memory" [link](https://x.com/mc_anthropic/status/2042608297661133046)
- RT @rodhowarth: "And Multiagents" with link to [multiagent sessions docs](https://platform.claude.com/docs/en/managed-agents/multi-agent) [link](https://x.com/mc_anthropic/status/2043316250625851881)
- RT @NotionHQ: Notion as orchestration layer for CMA [link](https://x.com/mc_anthropic/status/2042008824438247639)
- RT @michael_chomsky: "Anthropic managed agents is a work of art. It's solving a lot of problems nobody has even come close to solving." [link](https://x.com/mc_anthropic/status/2043768230469099995)
- RT @claudeai: Routines in Claude Code (research preview) [link](https://x.com/mc_anthropic/status/2044164304342003808)

**他能回答什么 (vs Thariq不能):**
- Session/event log architecture (他设计的append-only log)
- Brain vs hands decoupling (为什么time-to-first-token降了60-90%)
- Multi-brain coordination ("brains can pass hands to one another")
- Enterprise security model (credentials never reach sandboxes)
- Context compaction for long-horizon agents
- Research preview: outcomes, multiagent, memory

**Questions for MC (intersection of what he can answer + what Lily cares about):**

**Q1: Rocket的clinic data问题 (Thariq直接punt给MC)**
"Yesterday Thariq said rapidly changing state like clinic patient data isn't suited for Claude Code, and pointed to managed agents. Your engineering post describes the session as an append-only event log. How does compaction handle high-frequency state updates where state at 10am isn't state at 10:05?"
- MC设计了session architecture, 这是他的主场
- Healthcare是real enterprise vertical for FDE

**Q2: Multi-brain coordination (GeniusTeam经验)**
"Your post mentions brains can pass hands to one another. What does multi-brain coordination look like in practice? Coordinator dispatching sub-agents, or peer-to-peer?"
- Thariq说"skills over agents, don't assign rigid roles." MC的team在build multiagent (research preview), perspective可能不同
- GeniusTeam是multi-agent, 面试需要nuanced view

**Q3: Enterprise adoption signals (FDE直接相关)**
"What enterprise use cases are getting the most pull for managed agents? More internal automation like code review, or customer-facing workflows like data processing?"
- Thariq答不出来的问题。MC作为product builder可能有usage data
- 这直接是FDE要知道的

**Q4: Long-horizon context (auto verifier loop相关)**
"You wrote 'it's difficult to know which tokens future turns will need' for compaction. For agents running over hours, like automated testing or verification loops, is the direction better compaction or externalizing state?"
- 他literally写了这句话, 显示你读了engineering post
- 跟Chenglou的auto verifier loop (runs for days) 直接相关

## Raw Meeting Transcription
**Meeting Title:** AMA Thariq
**Date:** Apr 22
**Meeting Participants:** Lily Zhang, Jason Bigman, Thariq, Community

**Jason:** Can't stop, I just... Everyone. It's me, Jason Bigman, again from the community team at Anthropic. Really excited to have our first live session with you all for the hackathon, which, by the way, it's been so cool to see in the Discord all of you guys chatting, sharing with each other, helping each other out. So thank you all for being already super involved participants of this hackathon. But this first session, we are very lucky to have Thariq from the Claude Code team with us here today. You guys probably know him from Twitter or from elsewhere. Maybe you've been, you know, DMed with him or been in the comments with him. But Thariq is gonna be walking us through a live build on Claude Code today. Throughout this, I'm gonna be in the chat in the Discord. So if you guys have questions for Thariq, things you wanna ask him about, whatever, post it there. I'll be keeping a running log, and here and there, I'll throw some questions over to him so we can make this interactive. But otherwise, thanks for joining us.

**Thariq:** Yeah. Of course. Hey, guys. Yeah. It's Thariq. I think I joined for the last hackathon. We did a build week and... or, not a build week, a build hour. And, yeah, I think that the way I like to do these are pretty interactive. I don't plan out this, like, detailed demo, and I think it's more just, like, seeing thought process on the fly of, like, how would we approach this situation. I think I also love to take questions from the audience on just, like, you know, how things... sorry. My hair is crazy today. Okay. Yeah. Questions on how to just, like, honestly, on anything, I think, like, anything that you guys are running into, happy to talk about. I think specifically, what I've been thinking a lot about is, like, how do you build things... like, how do you bring your vision to life? You know? I think that, like, oftentimes with Claude Code, like, you might prompt Claude to do something, and it brings you, like, 80% of the way there, but it's not quite like, the entire way. And so I think this is, like, something that I've been trying to, like, figure out how to talk more about: how do you, like, you know, if you have a really specific vision, how do you bring that to life? So, yeah, I think that what I like to do to start off with is a, like, Figma board, and we can do, like, some brainstorming here. I think some of the questions I like to start off with are, like, "What do you think that you can't do with Claude Code?" You know, this is a... I think a pretty provocative thing that I've had luck with before because I think there are a lot of things that people are not sure about that you actually can do. You know? I think then, like, you know, interesting projects. I think there may be something around, like, how to use channels or loops, not sure if I'll be able to. So yeah, maybe do you have ideas on if we could take specific questions on, like, what do you think... like, impossible things you can do with Claude Code, like, things that you don't think Claude Code can do or that you have tried to do and haven't had very much success. Some examples I've had here in the past are, like, video generation. So, like, how do you do video generation with Claude Code is, I think, an interesting tutorial. And so we could always do something like that. Let's see. "Earn money is crazy." Yeah. Do any custom... live flow of information. That's interesting. Yeah. Like, how do you, like, sort of ingest information on the fly? Voice agents. Okay. Cool. A good one. Then loop to babysit PRs, yeah. This is, like, maybe just more, like, how to set up Claude Code. Right? Use loop to babysit PRs? And deal with, like, overflow. Quick hosting a domain, decompose the process. Now do all the LLM work with continuous flows of data. "Can you walk us through making a managed agent for the demo?" This is a good idea. I actually don't know if I have my, like, Anthropic API key set up here. So like, we would need to do a little bit of digging. But let me just sort of, like, note that as, like, something that we know, to manage agents. And so yeah, an agent verifier loop. Right? Verifier loop. That's a long-running task. Okay. What else do we have? I thought I put an API here. I mean, I'm sure you can get it. It's like, honestly, I haven't been able to get as deep into managed agents as I want, but that could also be, like, a fun way to sort of, like, get started. You know? Information for the crew.

**Jason:** We're gonna have a live session tomorrow specifically on managed agents as well.

**Thariq:** Oh, nice. Okay. Cool. Who's doing that? Is that Lance? Or Michael?

**Jason:** Michael Cohen. Yeah.

**Thariq:** Yeah. MC is great. So he'll be a better managed agents person. So yeah, I think one of the questions I've had a lot about... I'm just checking what I have in my, like, directory here. Is... okay. This is, I think, pretty good. I wanna talk a little bit maybe about how to... you know, this is like a preview of, like, some content that we're doing and, like, something that I think Claude Code is gonna do more and more about is, like, how do you use, like, artifacts and HTML in particular to, like, build, like, more in the loop with Claude Code. So I'm going to do a... So this is a, like, sample app that we did this for, like, a Figma livestream. It's like a recipe box. Right? And so, I think what we'll do is... "How do you improve interactions with the model?" I think, like, a good question. So let's do this. Like, I think what our build will be is, like... for video generation or, like, it's like a video library, and this is something I had a lot of questions about. Videos that we have with Claude Code are built through Remotion. Yeah. Is my video sluggish? I can try and move locations also if that's better. Is it still pretty sluggish? I think it's better now. Let's see if this works. And if I keep chopping up, we can switch rooms.

**Jason:** Prove to y'all that we're actually live with you.

**Thariq:** Yeah. Exactly. Exactly. So okay. So we're... project...

**Jason:** Hey, Thariq. You're chopping up again.

**Thariq:** Using HTML to... let me try taking me off stage maybe or something. Okay. There we go. Cool.

**Jason:** Well, Thariq is moving to a different room in his apartment real quick. Wanna make sure that he's close to the Wi-Fi so we don't get anything chopping up. But there's some really good questions that are coming in in the chat. Thank you all for sharing them. "Backslash don't make mistakes." Exactly. While we wait for Thariq to get repositioned... yeah, as another call out, we'll have another session tomorrow morning, West Coast time, around Claude managed agents. If you have questions about Claude managed agents, bring those tomorrow. Michael Cohen from the team is gonna be here, and he'll do a full rundown of how to use the feature and how you can use it in your builds.

**Thariq:** Maybe. Hopefully, this is better. If not, I just need to, like, upgrade my Internet or something, like, right next to the router. So, cool. Cool. Okay. I think this is a good... just looking at some topics as well. Like, how to set up verification. This is, I think, kind of interesting. I wonder how far we could get today on doing some verification. Okay. Maybe this is, like, the Q&A thing that I will, like, talk about while we do some building. So I think that, like, yeah. What I get a lot of questions about are, like, how do we do videos? Like, all our launch videos are generated by Claude Code. Right? And we use this video library called Remotion. I think what a lot of people have found is that it's hard to use Remotion to get it, like, as detailed as you want, basically. Like, I think people using Remotion find that, like, they look at the stuff that we make and it looks more detailed. And I think this is something that I wanna talk about is, how do you get, you know, just generally Claude to make something that, like, matches the level of polish that you want. Right? And so one of the techniques... how's my video doing now? Is it still kinda choppy, or we might just need to, like...

**Jason:** Doing okay on my side. I'm seeing some folks in the comments... But, yeah, everyone's saying it's good. We're good.

**Thariq:** Okay. Cool. Cool. So what I like to do is say, "Okay, look at the code here and create a design system HTML file that fully represents the Anthropic design system." I'm gonna do this with dangerously skip just so that we have more time for questions and we don't get stuck. "Look at the code here, and create a HTML file that fully represents the Anthropic design system, so that we can use it later in a different project." Okay. So I'm going to do that. This is, like, I think, a hack for, like, if you are not a designer.

**Jason:** Real quick, Thariq. We can't see where you're typing this. We're just...

**Thariq:** Oh, no. Okay. You can't see my... let's see. Does this work? Can you see this? No?

**Jason:** Success. We can see that.

**Thariq:** Okay. Cool. Okay. So the prompt I had here... sorry, I was on Claude. Wait. Can you... oh, it doesn't... sure. It shows, like, one ghosty tab, I think, and not, like, all of... Okay, I'm gonna need to just share my screen, I guess, and then sometimes we'll see the Discord chat when I go check it. Okay. So the prompt I had here was, like, "Look at the code and create an HTML file that fully represents the Anthropic design system." This is sort of like a hack I like to use when starting new projects is, like, okay, usually you have, like, an aesthetic or design from, like, a previous you know, project or inside of your company. How do you get Claude to understand that? I've been using HTML as a very, like, portable way of, like, essentially, Claude compresses all this information into an HTML file, that way you can use it in a different project. And so, here, I'm just gonna say, like, "Can you set up a Remotion project?" Let's see. I'm gonna do dangerously skip again. "Can you set up a Remotion project such that there's a custom player and one basic component terminal?" Okay. While we do that, I think we've got everything here. Okay. While we do that, just gonna check chat. "I see the code." Okay. Great. So... volume. Okay. While we do this, I think I wanna talk a little bit about verification. So, like, how do you get Claude... Why does it not get bigger? How to get Claude to verify its work? Right? I think this is one of the things that we had a couple of questions about. I think it's pretty important to get right, and the ability to... but it can be kind of unintuitive. Right? So give Claude programmatic ways of verifying its work is a really good one. And so here, I can... still checking that we're still going. Use as much metadata as possible to give Claude rules. Right? So e.g., linting is one. Right? But I think the question you want to ask yourself is, like, what is the most specific form of linting you can do? And so in Remotion, for example, a lot of it is around video frames. And how do I make sure that, you know, for example, different frames are not overlapping with the other? If I can build, like, a programmatic way of verifying that, then Claude will get better at doing that sort of verification. So I think, like, write scripts, right? Like specific scripts to help with verifying things that Claude runs into often. Right? And then use tools to give more info. E.g., Playwright. So the things I see are sometimes, like, I see people use Playwright, but I think it's like just using screenshots, which is usually not enough information. I'll see if I can do, like, set up all of Playwright soon. But yeah.

**Jason:** Was one interesting question, Thariq, from Unborn Ferry. They're asking, since you can build so much, how do you decide not to build certain things? Especially from a view of taking it to market. They have constant paralysis with uncountable parallel projects.

**Thariq:** Yeah. Okay. This is good. Like, how do you decide what to build? And I wonder if some of this is also, like, how do you invest the last 20% of the time to figure it out. Right? So I think that, like, it's easier than ever to build something. Right? You can get the first 80, even 90% done quickly. Right? How do you evaluate whether something works? Right, and whether people want it? I think this is, like, you know, the art of product dev. Right? And I think that, like, when people talk about, you know, what are some engineers going to be doing more of in the future? It's probably, like, a little bit more of this. Right? So you have to, like, talk to users. Right? This is something that, like, we all do on the Claude Code team every day. We really don't, like, know if something hits unless we... or if people have questions unless we talk to people directly. And so it should be talking to users specifically. I think, like, I'd say, conviction over testing early on. So I think that, like, when you're doing something from zero to one, it's going to be really hard to get full signal on something. Because it's, like, it's kind of scrappy and you know, you probably haven't done the full work. You know? Like, you haven't brought your vision to life. Right? And so you have to talk to users, but I think you also have to have a conviction when you're talking to them being like, "Okay, like, hey. I really believe in this, and I'm trying to disprove it versus, like, trying to test a bunch of different hypotheses." Right? And then, yeah, get it in people's hands and watch them use it. Like, stand over their shoulder. I think this was something that Boris did with Claude Code, like, the very first time, and it was really, really helpful, and we try and do this more. Like, if you watch someone use something, it's way easier to understand where they're going wrong. So I think this is, like, yeah. I think this is pretty... this is more like general startup advice than Claude Code startup advice, but I think that, like, of course, the building is getting easier and easier. So I'm just going to start looking at... okay. So we've got this design system. Alright. Cool. And so we've got... like, it's looked at my, you know, this site, and it's built up a design system that shows, like, colors, typography, radiuses, buttons, email toggles, things like this. Right? Chips, badges, feedback. And so now I have a single HTML file that I can take and move somewhere. So I'm gonna say, like, "Move this to..." forgot what folder I call this. "Projects / request video." Or copy this.

**Jason:** Oh, while you're doing this, sorry. We had another question here from Ayush asked, "What are some of the custom skills you built on your Claude? Really interested to know. And do you usually ship all the custom skills on the official marketplace?"

**Thariq:** Yeah. Custom skills, I think that we have... here's some example skills I've got. I make most of them, I don't ship, I think. I read my Twitter DMs. I actually do have one which, like, reads my Twitter DMs and notifications to figure out, like, when there are bugs and then also correlates them with things on Slack. And so a lot of my skills are, like, business workflow oriented or, like, sort of automating stuff I do in my day to day. So I think I have another one that's, like, status report. Like, "Read Slack and build a weekly status report on what I did this week." So I can just send that to my manager or just, like, even post it on my personal SOC channel so that people can see what I'm up to. I think I have, like, a demo video skill. Like, "Reads code for a new feature and builds a demo using Remotion." So that is something that, like, yeah, we use all the time. Let's see. There are a few more. Just checking the questions.

**Jason:** There's a question here, Thariq, from Nomad. They asked, "Can we instruct Claude to review the work repeatedly done that might be converted to skills? Will it be a good idea to create such a feedback optimization loop?"

**Thariq:** Mhmm. Like, automatically making skills? Yeah. Or I think it's interesting. Like, how can you get feedback from Claude maybe on how to do better? This is something that, like, I'm not sure if people are aware, but all your conversations exist in `.claude/projects`. Claude can read those files. And so, oops. Claude can read those files. You can prompt Claude to read it and give you tips. But you need to be very specific. So I think that this is like, you can also ask it to make you skills. I think Claude is okay at doing this, but you can definitely end up with just, like, a 100 skills that are not very useful. You know? And so you still need to, like... I would still think of this as, like, a visualization or an in-the-loop problem with Claude where Claude might propose something based on reading your transcripts, but it's not going to be perfect. And I think that, like, you should make sure that you're reviewing everything. Right? And we can maybe try and see if we can get Claude to do a skill here. So okay. Now just going to get the next set of the build going. Where we've got this video setup. We've got our design system. We're now gonna start implementing some of the design system. Okay. Cool. So this is, like, a custom player that's built in code, has a terminal. What I'm gonna say now is, "I want to create a bunch of components for a web app built in Remotion using the..." I'm actually gonna start a new session here. "...using the Anthropic design system HTML file. They should be native to Remotion and take in frames to display. Interview me in-depth about this using the ask user question tool." So this is, like, the type of prompt I like to do really often is asking Claude to interview me. This is sort of, like, my version of planning, basically. Where I know there's some vagueness in my prompt. Like, I asked it to make a bunch of components. But yeah, I still don't know exactly what I want, but I don't want to, like... I want Claude to help me think through it. So I ask it to interview me. So, this is, like, maybe a skill I do as well. So, like, `/interview`, I've been trying to figure out the right way to put this in product, but it's a little bit tricky because not everyone wants to be interviewed.

**Jason:** Another question, Thariq. This one is from Vincenzo. "How do you prevent Claude from writing more code than necessary? He easily expands the code bases but rarely knows how to pair it down properly."

**Thariq:** K. Yeah. How do you correct Claude writing more code? So I think this is, like, sometimes plan mode. Right? Like, plan mode, ask Claude to make a plan. And review it carefully. I think it can be `/simplify`, which is a skill that Claude reads your existing Git changes and tries to simplify them. And so this could be a pretty good way of, like... it works pretty well at shrinking down unnecessary code. I think, obviously, `claude.md`s and just being specific, I think, is important. Like, you'll note that a lot of times here, like, the reason I... even in this prompt, I'm like, "Okay, I'm trying to be specific about, like, I wanted to build a bunch of components, use Remotion, take in frames." And I think the more specific you can be for Claude, the better. Right? And so let's see. So we're going to start answering some of these questions. This all seems good. How should the API shape be? And, yeah, Claude will sometimes give little previews. Yeah. So this is, I think, that being very specific, asking questions, building a spec is a great way of making sure that Claude doesn't do too much. I think a lot of times when it does too much, it just doesn't know exactly what you need and needs to infer or guess things. So yeah. Okay. So...

**Jason:** Another great question here, Thariq. From Sim, going back to the conversation around skills. How do you see the relationship between tools, skills, memory, and the workflow engine? Which layer should be responsible for decision making and which should be responsible only for execution?

**Thariq:** Tools, skills. I think decision making versus execution... I'm not sure if I fully understand the question, so feel free to send a follow-up. I think at a high level, we write more and more skills now than we used to. And so I think that, like, when people ask me, "By default, how do I make Claude more custom to what I want?" I suggest making a skill. And there's a lot you can do with a skill. You can package scripts and things like that. So that's my high-level take: you should use skills to be the primary extension point with Claude Code, I think. And then sometimes you might also do MCPs or agents or something like that, but skills are one of the primary ways of doing it. I think you can roll your own form of memory as well through a skill. And this is like a... oh, yeah. I have a skill here. CRM. It's something I was working on open sourcing. So it stores contacts, to-dos, events from reading my email plus iMessage. And so this is an example of something where I'm essentially creating another memory layer for Claude Code. And the way I do it is I have it on a loop being like, "Okay, check if I have any new messages or emails. And if so, update my contacts, my to-dos, and my events." And, yeah, this is, I think, a way of augmenting memory in a more structured way, and this is... Claude has some memory, but it's a pretty generic way of doing memory. And you can create your own opinionated abstractions on top of it, usually using skills. Okay. Let me try and get through this real quick. Atomic components. Sure. Let's do that. I'm really just taking all the recommended ones. Yeah. That's cool. Yeah. I like when it's... one of the cool things about interviewing is that it will come up with new ideas. Like, should it have a mouse component? Do you know? Cool. Okay.

**Jason:** Thariq, another question from the chat. This is from Kirk Rock who's one of our community mentors, one of the folks that was in the last hackathon who's helping out this time. They asked, "As Claude Design generates code for displaying the prototypes, of course, it would have the same guardrails and rules. How is it different from using Opus 4.7 with a really well defined skill for generating such prompts?"

**Thariq:** Yeah. Yeah. It's not too different. I think that, like, Nate, who made Claude Design, I actually... like, he was asking about how I made videos, and I would sort of show him. And I think this helped inspire the video of Claude Design. So, ultimately, you know, it's just a wrapper on the model. The great thing about Claude Design, and we could also do some Claude Design stuff really quick, is that it has a very opinionated workflow in particular of getting your design system into a way that Claude Code or, I guess, Claude can understand it. And that is, like, you connect your GitHub repo. We basically did that today. Where we came up with this design system. Roughly, you can think of Claude Design as doing something like this and then having a bunch of skills, etc., to do it. So, I think I tend to use Claude Code for this sort of stuff because I can point it at the codebase, and it's a little bit harder to point Claude Design at the codebases I want. But the benefit of Claude Design is that it has a lot of these small design things sprinkled in, like Nate is an incredible designer, and the rest of the team. And so the designs tend to look better out of the box, but when you're doing it in Claude Code, it has a little bit more context. So but, yeah, Claude Design is great. Yeah. Yeah. Similar to using... let's see. Better defaults. Less codebase context. Yeah. Let's see where things are going. Okay. Great. Let's see. I'm checking questions here.

**Jason:** Lot of folks interested in seeing Claude Design. If you have space to do some walkthroughs of that. In the meantime, there's an interesting question here from Rocket. They asked, "For an agent that's supposed to reevaluate state every time new information arrives, what's the recommended pattern? Fresh context each turn, rolling summary, something else?"

**Thariq:** Reevaluate state each turn. Can you give an example of what that... I'll just ask in chat, if they could give an example, that would be helpful. "Continue to..." Yeah. Yeah. Like, I think I know what you mean, I'd love to be more specific. You know? So, yeah, this Claude Design, we can probably... some examples, like this was a deck that I made recently. On writing, which I was pretty happy with. Let me... Okay. So let's see. Let's talk about continuous flow of data. I think I understand. For example, like, I want Claude Code to take in information from a data source like my events or read my Twitter timeline or something. Right? Where my message is? How do I do this? Like, do you keep it in the event loop? Do you spawn sub-agents? Do you use the agent SDK or `claude -p`? So what I would do here is I would do a prompt, like, I would set up a script. So, "Set up a script to get the data and then get new data since the last fetch." Right? So e.g., "Get messages since" or something. Right? Then create, like, a `/loop`. Right? So and then say, like, "Every 20 minutes, check for new messages using 'get messages since' and do x," like, maybe use the process messages skill. Right? So this is roughly what I would do is I keep it in the agent loop, have a `/loop` or something going, and then reprocess it. You wanna make sure that this script is pretty tight so that if there's nothing happening, the loop doesn't really do anything. And this can take up some amount of tokens, so you wanna be careful. But this is how you do continuous data. Yeah. So okay. We gotta just power through this. Okay. Hopefully, almost done. Okay. Other questions? Continuous flow injection.

**Jason:** Had a question here earlier on from 37. "How do you manage your docs, like architecture, claude.md, conventions not going stale while you continue building?"

**Thariq:** You mentioned that docs go stale. I see. Yeah. How to manage `claude.md`s and key conventions from going stale is actually, I think, pretty hard. Like, this is one of the challenges here. Like, at large companies, this is someone's job. Honestly, to make sure that the `claude.md` or everything is up to date. Every model you need to revisit a little. Something we've seen, e.g., Opus 4.7 takes instructions more literally. And so sometimes when you ask it to do something, like, if you find Opus 4.7 is over-triggering on something, it usually means you need to edit your `claude.md` to give it a little bit more... you know, if you were saying, like, "Caps Lock never do this," it might be really, like, sort of... not obsessed is the right word, but, like, it might over-index on that. And so I think you have to do it pretty continuously. You can ask Claude to audit your setup. Your skills, `claude.md`, etc., I think check for the amount of times skills trigger. And, again, this is related to how you get feedback from Claude Code. Right? So you can ask it to read your projects and check how many times a skill has triggered. And you can also ask it to read your skills and simplify them. We have an Opus 4.7 prompt guide and, I believe, a migration skill. So you can point those at your skills and have it look at that as well. So yeah. But it is tricky. It's not easy. I don't think Claude is amazing at this. But if you work with it closely, you can definitely get a good amount. So okay. So Claude is building our Remotion thing. These are kind of questions we've had.

**Jason:** On the continuous flow of data question, Rocket followed up. The example was they have a clinic or patient data as a continuous live data flow. Patients being admitted, beds opening and closing, staff shifting, labs coming back, schedules moving. State at 10 AM isn't the state at 10:05. Would you take this approach? Especially when PAS data is super interrelated to future data.

**Thariq:** Yeah. I mean, I think when you get to something that specific, I think you do need to probably build your own agent instead of using Claude Code, and it's probably what managed agents is best for. Because yeah. Claude Code is ultimately a coding harness, and coding harnesses tend to be, like, information is not changing quite so rapidly. I think you probably wanna do a managed agent. I think it is still a tricky agent design problem on, you know, how do you have the right context between, like, saving the context throughout the day, also updating. I'm not sure. I need to think about that a little bit more, but it might be a good question for Michael Cohen tomorrow on managed agents. So, yeah. Let's see.

**Jason:** Have another question here from Sri. They asked, "For using agents on Claude Code, should we assign each agent a specific role, like one backend software developer, frontend agent, ML agent, research agent? Do you think that this will help in context management?"

**Thariq:** I think you probably shouldn't do it is my high-level, I think. I think skills over agents and ask agents to combine skills, I think, is more valuable. I don't think it used to be like, that prompting it made sense to be like, "You're an expert designer" or something. "Don't make any mistakes." Like, I think a lot of that sort of prompting has gone away. Like, you don't have to tell Claude that, like, "Hey. You're a designer, so make sure you make good designs." Or, "You're a software engineer, so write good code." But I think that the more specific you make skills, so, e.g., instead of a software engineering agent, you have, like, a debugging skill, a code quality skill, like, maybe a feature design/interview skill. And I think you can use sub-agents to do specific work. Right? Like, I think one of the patterns people like is Claude Code only spins off sub-agents, and everything else is just responding to you. And so you can do something like that where, if you have a very opinionated workflow, you might spin off a sub-agent to do this work, curate the skills, and it will assemble those skills into the right agent at the right time. I think oftentimes when people are talking about agents, or sub-agents, they have more of a... it can become very rigid. Right? Like, if you have a lot of instructions for the agent, you over-constrain Claude, and this kind of goes back to keeping conventions from going stale when you have a huge set of instructions, sometimes it can end up being overly constraining, especially to Opus 4.7. So I think giving it a bunch of skills that it can combine lets it figure out, "Okay, for this specific task, how do I do it best?" Yeah. I can see it is still going. We can do some design stuff. We can do more questions. Yeah.

**Jason:** Got some more questions. We have a question here from Moe, Mau. They asked, "In your experience with Claude Code and customer teams, is the most reliable way you build a verification script that forces the agent to test its own outputs against hard physical infrastructure constraints before it sends the payload?"

**Thariq:** Physical infrastructure constraint. So we had a thing on verifying its work. Right? How do I get Claude to verify its work? I think that creating a testing environment is important. So I think that the way I'm interpreting that question is that there is some risk to sending this payload. Right? And I think that you don't really want to put Claude in a place where it can't make any mistakes. I think you really want to, especially in the first shot. You know? I think you want to be able to let it sort of iterate. And so if you're doing something like payments, right, where you're like, "Okay. Claude really needs to get this right." You want to create a testing environment, I think, where Claude can run a bunch of tests to verify its work, and then at the end, once it's really run through the verification, make sure that it sends a test. Just because, yeah, I think if you're asking Claude to one-shot, it might be kind of hard. I think we could sort of write it... it's very dependent on the particular thing that you're doing. So, we could write out an example verification flow for a specific case, but it might take some time. So good questions. I think that we probably just need to do more talking about verification. I think this is a question that's come up a bunch. So maybe I'll write an article about this.

**Jason:** Got a question from before from Gil Caspi. They asked, "How do you deal with Claude repeating the same mistakes over and over again? How do you improve its learning from your reviews? Do you have a skill or mechanism for that?"

**Thariq:** Yeah. Okay. Claude making the same mistakes. So reasons it happens are Claude is doing something that is out of distribution for Claude. So, I think that, for example, if you ask Claude to write TypeScript, but then tell it some very, very specific rules about the types you want, like, "Always use these complex unions" or something. This might be something that Claude is not very used to. Right? And so Claude is not used to this. And I think a lot of times when I see this, I'm like, "Does it really matter?" Like, sometimes you might have a preference for the code, but oftentimes, code style is somewhat arbitrary. You know? And so, like, if Claude has a way of working that maybe doesn't hurt the codebase, you might first ask, "Does it matter?" Right? And if not, it's easier to work with what's in distribution with Claude than to work out of distribution. And so, for example, we've seen some larger customers maybe port... like, you might do two steps. Like, maybe you have a codebase that's in an older language. You port it to a newer language, and then you can use Claude in that more effectively. Right? So Claude is maybe worse at COBOL or Fortran or something. But if you port this to Java or Python or something, then it knows a lot more about it. And that is a good thing to remember. I think sometimes when I look at people sort of telling Claude it is wrong, it's not clear to me that those are just... you're making, I think. Right? So not to say that it's always the case, but I think it is something that I end up doing a decent amount. Like, existing instructions. Right? So e.g. in `claude.md`, can conflict. I think this happens a surprising amount of time. When you look at, especially layered Claude identities or skills or something, you might forget that there's something in your `claude.md` that's pointing in a conflicting way. And making sure that Claude... you know, if you give it conflicting information, it tends to do different things. Yeah. Making skills for things that it misses often, and then adding verification scripts for this. E.g., linting rules. I think linting rules are a really, really good example. So if you're like, you know, in TypeScript, "Hey. Never have an interface which is more than 10 properties" or something. Like, you probably wouldn't have something else, but it's something that is very specific to you. If you can express this as a linting rule, then Claude has a deterministic way of checking it. Right? And so the more deterministic you can be, the better that Claude can make sure it's not making the same mistakes, and you don't need to give it feedback. Right? So using hooks is another way. E.g., inserting reminders. You can use skills that create dynamic hooks. So for example, and this is in the skills article I wrote, but worth checking out is, let's say you wanted to do something like `/safe` or something. Where every turn, Claude gets reminded that it's doing something dangerous and needs to check its work more or something. This is like a dynamic skill. So once you run this skill, then Claude will get this hook that's inserted, and you can insert it after every turn or after every few turns. And this is a good way of inserting a reminder dynamically if that's what you want. Right? So yeah. I think there is a lot more here. We definitely need to make a verification post or article, I think. Yeah. So let's say we did finish our build. Okay. Cool. So this is here. We've got Claude making a video of our Anthropic domain. Right? It's got a little mouse. It clicks on it. Oh, that's great. Really nice. Button showcase. Cursor showcase. Cool. This is great. So I think you... this is the high-level question I've been asked a lot. Right? It's, how do we make, for example, videos? And I think a lot of it is giving Claude all the information you need. And in this case, what I did was I ported it into a design system file, and then I gave it that design file when making a new project. And this ends up looking a lot like the Anthropic style, right, which wasn't... I'm glad it turned out this way. So, yeah. Final question.

**Jason:** That looks so good, Thariq. And word to the wise. This might be a great thing to plug into your demo video at the end of the week if you're trying to create a slick demo of your build, Thariq just showed you how to do it with Claude Code.

**Thariq:** Yeah. Yeah. True, actually. Yeah. Use Remotion. Point it at your codebase. Yeah.

**Jason:** Well, I think we're just about at time. Thariq, this is awesome. Thank you so much for joining and sharing all this. I know some folks in the chat were saying, "Hey. Can we get this Figma board?" There's a lot of good nuggets here. I'll follow up afterwards and make sure that these tips and tricks from Thariq are shared in a doc. So you all can continue to review it. And, again, if you wanna refer back to this, this video will be in the resources channel. So if you wanna watch it again, maybe if you're asleep right now, someone you're building with is in a different time zone. They can go access it there then. Yeah, Thariq, thank you again so much. Everyone, thank you for tuning in. Again, reminder tomorrow, we're gonna have a session with Michael Cohen on Claude managed agents. We're getting deep into that feature, how you can use it, and all that. Until then, thank you again, Thariq. Happy building, everyone, and see you on the Discord.
