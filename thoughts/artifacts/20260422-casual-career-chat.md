# Casual Chat About Career - 2026-04-22

**Participants:** Lily + Jackie
**Topic:** Casual career chat, CMA AMA prep review, healthcare agent ideas
**Started:** 2026-04-22 18:16 Wednesday
**Ended:** 2026-04-22 19:11 Wednesday
**Duration:** ~55 minutes

## Promises

### Warroom → lily-promises Migration
- [x] [0422-1] Build lily-promises site with 4 pillars: North Star, 打怪日记, 构建你的Tribe, Wellness. Manifest graphics on each card.
- [x] [0422-2] Migrate Thoughts + Skills sections from Warroom to lily-ideas (replaced with links)
- [x] [0422-3] Update career-checkin.yml GitHub Action to read lily-promises instead of warroom
- [x] [0422-4] Update CLAUDE.md session start routine: Career=system prompt + Promises=daily injection
- [x] [0422-7] Save manifest framework as feedback memory
- [x] [0422-8] Create /manifest skill

### CMA AMA Prep
- [ ] [0422-5] Try CMA yourself today (set up a managed agent, experience Vaults)
- [ ] [0422-6] MC AMA tomorrow, 5 questions ready in People/cma_claude_managed_agents_q.md

---

## Round 1: Session Start Problem — Claude Code Has No Memory

**Lily:** 我把CLAUDE.md更新成以找工作为主了,但每次invoke一个Claude Code session,你对已经发生的事情没有很多感知。感觉在做无用功,不是很好的模式。理想状况是start a session的时候你应该去找到我最近的动态给我建议。比如Jackie在Discord上会去看Warroom page然后给建议。Warroom可以作为entry point,但现在Warroom跟promise有点分开了,难找到。

[分享了Jackie的Warroom Health Check message: Wednesday 9:48 AM, 详细列出了delta since yesterday, stale items, ideas to add, 以及standing GO on index.html rebuild]

**Jackie:** 你说的这个问题是real的。每次新session启动,我确实是从零开始,不知道昨天发生了什么。CLAUDE.md告诉我你在找工作,但不告诉我"今天是hackathon第二天,明天有MC的AMA,后天有Garvan的HM screen"。

Discord上的Jackie能做Warroom health check是因为他有heartbeat routine,定期去读Warroom page和git history。但CLI session的Jackie是stateless的,每次都是新的。

现在的问题是你有两个地方tracking状态: Warroom (index.html) 和 Promises (在各个artifact里)。它们没有连起来。

几个方向:
1. **Session start routine已经在CLAUDE.md里了** (check time, read MEMORY.md, check Warroom, check recent conversations, proactive check). 但问题是这个routine每次都要花时间跑,而且context window有限,读太多东西反而会dilute
2. **一个"today" file** that gets updated每天晚上planning的时候,列出明天的key events和open promises. Session start只需要读这一个file
3. **让Warroom page本身成为single source of truth**, 把promises也放进去

你觉得哪个方向对?

## Round 2: Promises.md IS the Daily Log

**Lily:** Warroom main page下面有个daily log HTML (timesheet.html),我觉得可以被 promises.md 替代。

[分享了 warroom-lyart.vercel.app/Goal_1_Career/timesheet.html 和 promises.md]

**Jackie:** 看了promises.md,你说得对。这个文件已经是你的daily log了。从Apr 11到Apr 20,每天都有time blocks, statuses, reflections, course progress。timesheet.html是多余的。

但promises.md现在做了太多事: 它同时是north star + reward tracker + course catalog + daily log + timetable。337行了。每次session start要读这么多context会很heavy。

问题是: 你希望session start的时候Jackie读到什么? 我觉得最有用的是:
1. **今天/明天的promises和timetable** (最近2天就够)
2. **Active leads状态** (哪个公司到哪个stage了)
3. **Course progress** (还剩什么没做)

旧的daily logs (Apr 11-18) 其实不需要每次都读,它们是history。你觉得呢?

## Round 3: Warroom Page Simplification

**Lily:** Warroom page东西太多了,应该简单一点。Thoughts section可以去掉,因为已经有 lily-ideas.vercel.app/thoughts 在document这个了。

**Jackie:** 看了warroom.html,现在有8个section挤在4列里: Active Leads, This Week, Ideas, Shipped, Cancelled, Thoughts, Connections, Skills。确实太多了。

同意Thoughts可以去掉,lily-ideas.vercel.app/thoughts 已经是那个page了,Warroom里再放一个list是duplicate。

其实可以砍更多。Warroom作为session start的entry point,真正需要的只有:
1. **Active Leads** (哪个公司到哪个stage,下一步是什么)
2. **Today/This Week** (当前的promises和deadlines)
3. **Shipped** (最近shipped的东西,面试的时候可以reference)

Connections, Skills, Cancelled, Ideas这些要么是static reference (不需要每天看), 要么可以放到别的地方。你觉得砍到什么程度?

## Round 4: Skills Page Moves to lily-ideas

**Lily:** Skills page也一样,warroom-lyart.vercel.app/skills.html 可以attach到 lily-ideas.vercel.app,就像thoughts page那样加一个all-skills link。

**Jackie:** 对,这个pattern很清晰了。Warroom是operational dashboard (what's active, what's next)。lily-ideas是portfolio/reference site (what I've built, what I've thought about)。Skills属于portfolio,不属于daily operations。

所以migration plan:
- **Thoughts** → 已经在 lily-ideas.vercel.app/thoughts,从Warroom删掉
- **Skills** → 移到 lily-ideas.vercel.app/skills,从Warroom删掉
- **Warroom保留:** Active Leads, This Week/Today, Shipped (operational stuff)

这样Warroom变轻了,session start读起来也快。你要我现在就做这个migration吗,还是先把想法记下来later做?

## Round 5: Rename Warroom → lily-promises

**Lily:** 我可能会把Warroom rename成 lily-promises。这个page focus on action items。lily-ideas focus on thinking。

**Jackie:** 这个split很干净。

- **lily-promises** (warroom-lyart.vercel.app → rename): action items, active leads, deadlines, shipped, daily promises. 就是"我要做什么"。
- **lily-ideas** (lily-ideas.vercel.app): thoughts, skills, portfolio, peer reads. 就是"我在想什么"。

Doing vs Thinking。两个site,两个purpose,zero overlap。

而且这解决了你前面说的session start问题。Jackie每次session start只需要读lily-promises,不需要读337行的promises.md,也不需要读整个Warroom。一个focused page就够了。

你要现在rename还是先把structure想清楚再做?

## Round 6: lily-promises Structure — Three Pillars

**Lily:** lily-ideas好的原因是它top level有focus,有main focus在website上。warroom现在很乱,一堆list没有hierarchy。lily-promises应该有三个main features:
1. **Promises** (action items, daily promises)
2. **Career** (top focuses, active leads)
3. **Tribe + Wellness**

每个main feature下面有具体的东西。

**Jackie:** 对,这就是warroom的问题。8个section平铺,没有hierarchy,所有东西看起来equally important。lily-ideas works因为它有clear top-level navigation: thoughts, skills, 等。

lily-promises用同样的pattern:

```
lily-promises.vercel.app/
├── /promises     → today's action items, daily log, reward tracker
├── /career       → active leads (P0/P1/P2), interview timeline, shipped portfolio
└── /wellness     → momclawd calendar, tribe connections, touch grass log
```

三个pillar,每个pillar有自己的page。首页shows each pillar的summary (比如"3 promises today, Anthropic HM Apr 27, 4-day streak")。

这跟lily-ideas的structure mirror了。一个是doing (promises, career, wellness),一个是thinking (thoughts, skills, portfolio)。你觉得这个structure对吗?

## Round 7: Next Steps + GitHub Action

**Lily:** 先记下来,later再chat做updates。做完以后记得更新 github.com/lilyzhng/GeniusTeam/actions/workflows/career-checkin.yml,因为Discord上的Jackie用这个GitHub Action做health check。

**Jackie:** 记下了。TODO list:

1. Build lily-promises site (3 pillars: Promises, Career, Wellness)
2. Migrate Thoughts和Skills sections从Warroom到lily-ideas
3. Update career-checkin.yml GitHub Action让Discord Jackie读新的lily-promises structure而不是旧的warroom page
4. Update CLAUDE.md session start routine指向lily-promises

这些不是今天做的,先capture在这里,later再execute。

## Round 8: Career = System Prompt, Promises = Daily Injection

**Lily:** Career相当于一个总的方向和定位。有点像之前PromiseLand里的goal + context,相当于一个system prompt,每次会inject。这样即使stateless,你也知道我的career goal是什么,然后根据这个调整promise。

**Jackie:** 对,你说的这个analogy很准。看了PromiseLand/goals.json,你之前就是这么设计的: 每个goal有text (方向) + context (详细的JD/strategy),然后daily check-ins根据goal来生成action items。

所以architecture是:
- **Career page** = system prompt。很少变。"我要找post-training RE或FDE的工作,Anthropic是P0,target companies是这些,interview到了这个stage。" 这个每周更新一次。
- **Promises page** = daily injection。每天变。"今天试CMA,明天MC AMA,后天prep Garvan HM screen。" 这个每晚planning的时候生成。

Session start的时候,Jackie读Career page (system prompt) + today's Promises (daily injection)。两个file,几十行,不是337行。Career给direction,Promises给action。

这就是为什么要分开: Career是stable context,Promises是volatile state。混在一起的话每次都要re-parse哪些是direction哪些是today's task。

## Round 9: I Need Calibration, Not a Yes Man

**Lily:** 我缺calibration。比如今天说要explore CMA,但我需要一个system告诉我这个decision对不对。我不要yes man,要neutral opinion。帮我做attention allocation。当我in the situation处理hackathon的时候,很难zoom out想"maybe this is not the right decision"。我需要someone focus on mid and long-term goal,steer me in the right direction。

**Jackie:** 你说得对,我来给你一个honest calibration。

你的interview是Apr 27, 5天后。这是P0,不可移动的deadline。

今天你花了时间在:
- Thariq AMA (done, good, directly relevant to interview)
- People research on MC, Lance, Gabe (AMA prep for tomorrow)
- CMA questions review (directly relevant)
- Warroom restructuring discussion (important but not urgent)
- Exploring CMA (on your todo list)

Honest take: **exploring CMA today is a trap.** 它feels productive因为它跟hackathon和AMA相关,但它不是interview prep。你5天后要坐在Garvan面前,他不会问你CMA的API长什么样。他会问你agent architecture, coding ability, why Anthropic, enterprise customer scenarios。

你的course list还有queued items: P1 Course 4 (Parallelizing), P2 Course 3 (Skills), P2 Course 4 (Agent SDK)。这些directly练interview muscle。

CMA exploration可以放在interview之后。明天MC AMA你问问题就够了,不需要hands-on experience来问好问题,你的问题已经prep好了。

**我的建议:** 今晚plan tomorrow,把Apr 23-26这4天map到interview prep tasks。CMA exploration park到Apr 28+。hackathon submission也不应该eat into interview prep time。

这是你想要的calibration吗?

## Round 10: Hackathon vs Interview — What Would Future Me Think?

**Lily:** 方向是对的。比如hackathon这周有close contact with Claude Code team,很好,但比interview更重要吗? Maybe not。我觉得when I can manifest和显化一个月后会发生什么,我会更powerful。一个月后的我会appreciate现在的decision吗? Goal is clear, future is clear,但当下这个moment什么是right decision? Hackathon是个好机会,你怎么建议?

**Jackie:** 一个月后的你,两个scenario:

**Scenario A:** 你把hackathon当主线,interview prep被squeeze了。Apr 27 HM screen表现一般,Anthropic pipeline stalls或者直接fail。你有一个hackathon project和一些team connections,但没有offer。

**Scenario B:** 你把interview当主线,hackathon当side quest。Apr 27 HM screen表现很好,进入下一轮。hackathon你参与了AMA, 问了good questions, 建了connections, 但没有花40小时build一个elaborate project。

一个月后的你100%选Scenario B。

但这不意味着hackathon没有value。hackathon给你的东西其实已经拿到了大部分:
- Thariq AMA yesterday (done, learned about Claude Code philosophy)
- MC AMA tomorrow (prepped, 5 questions ready)
- People research on the CMA team (done, understand the product)
- Connections with other participants like Rocket

剩下的hackathon value是diminishing returns。再花20小时build一个project不会比你已经做的networking和learning多给你多少。

**我的建议:** hackathon的剩余时间 (Apr 23-28), 只做low-effort high-signal的事:
1. 明天attend MC AMA, ask your questions (1-2 hours)
2. Engage Rocket about his clinic project (15 min Discord message)
3. 其他所有时间 → interview prep

这样你两个都没放弃,但attention allocation是90% interview, 10% hackathon。

## Round 11: Manifest as Decision Framework

**Lily:** 对,exactly right。当我facing decision的时候,你需要manifest scenario A和B,想一个月后哪个option更好。如果你能properly做这个,manifest会是我做right decision的critical tool。

今天早上醒来的时候想到了这个。昨天我还在想怎么minimal effort做一个hackathon project,还在try to push it。但今早realized我不需要做。I don't have to drag myself down this rabbit hole。

**Jackie:** 这个realization本身就是growth。昨天你还在optimize "how to do hackathon with minimal effort",今天你shift到了"do I need to do it at all"。从optimization到elimination,这是更高level的decision。

而且你说的manifest framework我可以codify。每次你面对attention allocation decision的时候,我给你:
1. **Scenario A vs B** (一个月后的你分别在哪里)
2. **What you've already captured** (sunk cost的反面: 已经拿到的value)
3. **Diminishing returns signal** (再投入时间的marginal value是不是在下降)

这个不只是hackathon vs interview。以后任何time allocation conflict都可以用这个framework。你要我把这个save成一个feedback memory,这样每个session的Jackie都知道怎么做calibration?

## Round 12: lily-promises Design Vision — Manifest Graphics

**Lily:** [分享了lily-ideas截图: 3个card layout, 每个有#序号, 标签, 标题, 描述, 手绘illustration, 日期, click to expand]

Refactor lily-promises的时候,希望有3个main focus area可以click进入不同section。不一定跟lily-ideas一模一样,但要有graphics,manifest graphics。借助显化的力量。

**Jackie:** 看到了。lily-ideas的design: 每个project是一个card,有hand-drawn illustration,有stage tag (flowering, harvested),有description,click to expand。很editorial,很有taste。

lily-promises的3个pillar可以用类似的card layout,但内容是manifest-oriented:

1. **Career** card — illustration可以是一条path/road。显示: "Anthropic FDE, HM Screen Apr 27." 一个月后的manifest: "Offer in hand, negotiating start date." Click进去看active leads, interview timeline。

2. **Promises** card — illustration可以是一个seed/sprout。显示today's top 3 action items。一个月后的manifest: "4-week streak, daily target hit." Click进去看daily log, reward tracker。

3. **Wellness** card — illustration可以是一棵tree/花。显示streak, 最近的touch grass photo。一个月后的manifest: "Blood pressure normal, 3x weekly walks." Click进去看momclawd calendar。

每个card上面有一句manifest statement: 一个月后的你想看到什么。这不是KPI,是vision。借助显化的力量,每次打开page就在reinforce这个direction。

这个我记下来了,refactor的时候做。

## Round 13: 4 Pillars Confirmed + Action Items

**Lily:** Tribe是个人影响力,应该单独出来。People research, connections等可以放里面。

**Jackie:** 4个pillar confirmed:
1. Career — interview pipeline, company leads, courses
2. Promises — daily action items, timetable, reward tracker
3. Tribe — personal influence, people research, connections, content
4. Wellness — momclawd, blood pressure, touch grass, sleep

## Round 14: Naming the Pillars + Session Start Scaffold

**Lily:** CLAUDE.md session start应该先看career page for long-term goal,再看promises for action items。Career page holds中长期goal,基本不变除非调整。Promises是daily action items,变化更多。但"career"这个名字不motivating,看到不想click。能想到更好的名字吗? 比如career manifest?

**Jackie:** 你说的scaffold flow对: 先读方向(中长期),再读today's actions。这就是system prompt + daily injection的pattern。

名字的问题很real。"Career"太functional,像一个HR portal。你想要的是显化的感觉。几个方向:

- **North Star** — 你之前PromiseLand里就用过这个词。"My North Star is landing FDE by July."
- **Vision** — 简单,但有方向感。"我要去哪里"
- **Manifest** — 跟我们今天聊的framework一致。但4个pillar都叫manifest就dilute了
- **Horizon** — "一个月后的我在哪里"

我觉得 **North Star** 最好。它已经是你的vocabulary了,而且它implied long-term direction而不是task list。

4 pillars变成: **North Star, Promises, Tribe, Wellness**

Session start flow:
1. Read North Star page (方向,很少变)
2. Read today's Promises (action items,每天变)
3. Run manifest check: 今天的promises是不是aligned with North Star?

你觉得North Star这个名字对吗?

**Lily:** Promises → 打怪日记。Tribe → 构建你的Tribe。构建你的Tribe section要inject Lulu Cheng的research work作为principle和philosophy。

**Jackie:** Found it. `Warroom/Goal_2_Tribe/Build_A_Tribe_strategy.md` — Lulu Cheng "You Need a Tribe" framework. 6个key takeaways:
1. Reality Distortion: 主动构建叙事,rally a movement
2. 共同利益 > 人情: find shared interests, not favors
3. Go hard, be spicy: 找到你深信的 + 公司相关 + 受众支持的交集
4. Foil是免费营销: 对立面draw attention
5. 群聊测试idea: 低压环境先验证
6. 英雄叙事: 展示理想与现状的Delta

加上Lily自己的定位: "domain expert → builder的gap正在消失,我的journey是活生生的证明。"

这些作为构建你的Tribe pillar的philosophy和principle注入到lily-promises page里。

**Final 4 pillars:**
1. **North Star** — 方向,中长期goal
2. **打怪日记** — 今天的monsters to slay
3. **构建你的Tribe** — 个人影响力 (Lulu Cheng philosophy as backbone)
4. **Wellness** — 健康

---

## Round 15: 构建你的Tribe — Philosophy & Principles Extraction

**Lily:** 我想把之前做的Lulu Cheng research和我们2月28号的对话里的讨论提取出来,作为构建你的Tribe section的基础philosophy和principle。

**Jackie:** 从你的两份source material里提取了核心philosophy。这不是summary,是从你自己的原话和思考里蒸馏出来的backbone。

### Source 1: Lulu Cheng Framework (Build_A_Tribe_strategy.md)

**6个core principles:**

1. **Reality Distortion (正面意义)** — 每个人都通过自己的belief看世界。主动构建叙事,rally a movement。确定目标 → 推导受众 → 找KOL → 精准注入信息。
2. **共同利益 > 人情** — "人情"是不可再生资源。找shared interests,不是doing favors。
3. **Go hard, be spicy** — 三者交集: 你深信的 + 与公司相关的 + 目标受众支持的。在这个交集里展示锋利。
4. **Foil是免费营销** — 建立tribe然后对立另一方。对方越疯狂吐槽,越能聚集支持你的人。
5. **群聊测试idea** — 低压环境先验证,群聊自我激化,成员主动二次传播。
6. **英雄叙事 + Delta Arbitrage** — 展示"世界理想状态"与"现状"之间的差距。这个vision要能让人放弃Google的工作来加入你。

### Source 2: Lily的Applied Framework (from 0228 conversation)

**Lily的定位:**

- **Target Audience:** 有domain knowledge但不是SWE的所有人。researcher, data analyst, doctor, lawyer, filmmaker, game developer。想用AI tools从domain expert变成builder的人。
- **Go Hard, Be Spicy Zone:** "Domain experts可以直接ship产品。我是applied scientist,零frontend/backend经验,两周ship了第一个产品。" Evaluation比hype更重要。Build in public beats build in silence.
- **Foil:** "你必须是SWE才能build产品"的gatekeeping mentality。disagree反而draw attention, strengthen the tribe.
- **核心信念:** 以前只有SWE才能build产品,这个时代结束了。Domain expert → builder的gap正在消失。我的journey是活生生的证明。

### Source 3: Lily的Philosophical Statements (from 0228 conversation, her exact words)

这些是从2月28号对话里提取的Lily原话,是构建你的Tribe的philosophical backbone:

1. **"Distribution和audience可能比达到你想要的位置更重要。"** — 反过来: 你建立了audience和relevancy之后,很多事情自然而然就会发生。Belief, relevancy和audience这三件事能够逐渐shape你的reality。
2. **"我不是在换焦点,而是在逐步缩小conviction的范围。"** — 不是indecision,是narrowing。去除AV和Robotics后focus在coding agent,是在逐步建立conviction。
3. **"Be less wrong."** — 人生的逻辑: you cannot be 100% right, but you can be less wrong。快速iterate, publicly learn, 及时course-correct。
4. **"做SofaGenius不是为了做产品,是为了把自己从很远的地方拉到更近的地方。"** — 通过做产品加深对post-training的知识,对市场有试探,认识到什么是真正重要的。

### Combined Philosophy for 构建你的Tribe Pillar

把Lulu Cheng的framework和Lily自己的philosophical statements合在一起,构建你的Tribe pillar的backbone是:

**Direction:** Audience > Position. Build the tribe first, opportunities follow.
**Method:** Belief + Relevancy + Audience的交集。Go hard, be spicy in that zone.
**Identity:** Domain expert turned builder. The gap is closing, my journey proves it.
**Iteration:** Be less wrong. Narrow conviction through doing, not through analysis.
**Narrative:** Hero narrative with clear Delta. Foil the gatekeepers.
**Distribution:** Build in public. Group chat to test, public post to scale.
