# Morning Check-in + Career Direction - 2026-04-12

**Participants:** Lily + Jackie
**Topic:** Career direction clarity (FDE vs PM) + daily planning system

## Promises
- [x] [0412-1] Mock: Why FDE (9:00-10:00) - done ~10:00am
- [x] [0412-2] Mock: Why Anthropic + Why leaving (10:10-11:10) - done ~11:00am
- [x] [0412-3] Mock: Frontend Slides (11:30-12:30) - done ~12:15pm
- [x] [0412-4] Review Friday transcript, extract 7 real questions - done ~1:45pm
- [ ] [0412-5] Call friend/family to practice explaining - skipped (library, couldn't speak freely)
- [x] [0412-6] 小红书发今天plan (morning) - done 9:15am
- [x] [0412-7] 小红书打卡 (evening) - done 4:45pm
- [ ] [0412-9] Read LangChain article (hwchase17) + think about harness design & agent memory: https://x.com/hwchase17/status/2042978500567609738 — WaveMind conversation to exchange insights (6:30-8:30pm)
- [ ] [0412-8] Devices downstairs by 10:30, sleep by 11:00 - upcoming

## Bonus (beyond plan)
- [x] Mock 5: FDE Weakness + Enterprise Customers (~1:15pm)
- [x] Mock 6: HM Deep Dive - Q1 Prompts vs Skills vs Agents, Q2 Specialized vs Generalist, Q3 Agent Memory, Q4 Beyond Context (~1:45pm-3:30pm)
- [x] Generated 23 TTS audio files for all polished answers (~3:30pm-4:00pm)
- [x] Built mock-prep-distilled.html with embedded audio players (~4:00pm)
- [x] Reorganized mock-prep-distilled.md by mock session with requirement tags (~4:30pm)
- [x] Updated anthropic-fde.html with all 6 mock sessions + audio link
- [x] Copied all mock transcripts to Warroom with consistent naming (mock1- through mock6-)
- [x] Fixed auto-render hook in settings.json (was overwriting custom HTML)
- [x] All committed and pushed to GitHub (~4:45pm)

### Post-Interview (after Apr 14)
- [ ] Review Thinking Machine Labs Research PM 挂经: https://www.xiaohongshu.com/explore/69db3b6e0000000023026cbe
- [ ] Define career direction: FDE vs PM vs other customer-facing roles
- [ ] Design "WaveMind Read" mode: a new WaveMind mode for reading articles together and exchanging insights

---

## Round 1: 建立系统 + 今天的两个大目标
**Lily:** 今天最重要的首先是建立Promise Check-in System。我需要这样一个系统帮我有更好的accountability。

今天计划两个大目标:
1. 做三个以上的Mock。我在家里面做。我练得更多的是思维和表达上的东西,因为我实际做的比能说出来的多了很多。
2. 定义面试主方向和岗位。我现在有点东打一枪西打一枪了。

关于方向: 我不想做模型训练岗位。我又变成了一个researcher,researcher不是我擅长的领域。我更擅长的是跟人打交道,因为我比较有charm,能比较好的跟人打交道。我跟一般的researcher不太一样。FDE适合我,甚至在模型公司做customer facing的东西适合我,比如Product Manager。可以考虑FDE或PM。

我们做morning check-in的时候可以先用wavemind聊conversation,聊完以后organically generate一个check-in。你一定要有自己的opinion,不应该全程被我驱动。

**Jackie:** 你说"东打一枪西打一枪",然后想花时间"定义方向"。我的honest take: 你的方向已经很清楚了,你只是还没承认。你说了三件事: 不想做researcher, 擅长跟人打交道, 有charm。这些加起来就是FDE或customer-facing technical role。PM是另一条路,但你现在不需要同时准备两条路。你后天就面Anthropic了。

我的concern是: "定义方向"听起来像是一个productive的活动,但其实可能是另一种回避。你已经知道方向了,你需要的不是再想一遍,而是把后天的面试准备到位。

我想challenge你: 今天的两个目标,你确定"定义方向"应该是其中一个吗? 还是说今天全力Mock,方向的事面完Anthropic之后再说?

**Lily:** 我觉得你说得很对。我今天其实不应该定什么方向。我今天应该就是全力Mock,面完Anthropic之后再说。

## Round 2: Mock之外还能做什么 + 真人conversation复盘
**Lily:** Mock只是计划的一部分。除了做三个mock之外,我还想建立外部validation。周五跟一个同事进行了类似mock interview的conversation,他问我agent setup是什么,我发现我没办法很好地说出来。我把那个conversation recorded了(Apr 10 at 11:01 AM transcript)。你可以review一下,看看他问的问题是什么,我为什么没打好,提取出这些真人问的问题。

Mock完了以后,我应该跟一个朋友打电话练习一下,跟真人聊的时候怎样比较好地解释这些东西。我可以call my family who is non-technical来验证结果。因为有的时候我很容易把东西说得太technical。

**Jackie:** 我读了那个transcript。很有价值。你同事问了几个非常好的问题,这些跟recruiter会问的高度重叠:

1. **"Can you walk me through what one of these agents looks like? Why is Jackie better than just a generalist agent?"** 这是核心问题。你的回答里有很多好素材(Jackie has phone number, knows your medical info, Bill builds tools autonomously),但你散了。你在prompts vs skills vs agents之间跳来跳去,没有一个clean的framework。

2. **"Is it more structured than that? How do you set up an agent's memory?"** 你开始讲memory system的时候混了OpenClaw和Claude Code两个系统,对方明显confused。技术细节太多,没有给一个simple mental model。

3. **"Is it just about context management?"** 这是你同事试图帮你simplify。你说了"no, it's more about capability and skill compounding",这是对的。但你接下来讲了七层harness,对方又lost了。

Pattern很清楚: 你知道的太多,所以每个问题你都想讲everything。但listener只能absorb一个point at a time。

这些真人问题我们今天mock的时候可以直接用。

**Lily:** 你非常好,直接想帮我进入mock,但我们现在用的是Promise Check-in和Wavemind Conversation。我希望先建立一个好的plan for today,然后再start mock。你不用一直说"let's start mock"。把plan做好了以后,我会告诉你我们开始mock。

**Jackie:** 你说得对,我太急了。Plan first, execute later。让我们把今天的plan理清楚。

OK so 我理解到的today's plan:
1. **Mock sessions** (核心, ~2小时): Why FDE, Frontend Slides, Why Anthropic, Why leaving
2. **Review Friday real conversation** (`/Users/lilyzhang/Desktop/Apr 10 at 11-01 AM.txt`): 提取同事问的真人问题,找出表达上的gap
3. **Real-person validation**: mock完之后跟一个朋友/家人打电话,practice explaining in non-technical terms

还有什么你想加的吗? 或者这三个的先后顺序你怎么想?

## Round 3: 时间表
**Lily:** 我希望daily plan有hour,有时间表,不是general的东西,general的东西很容易fall off track。比如说我今天早上8:00起床,然后跟你建立promise check-in。我们先conversation,做promise check-in。

我觉得我们应该有个时间表,比如说:
- 9:00开始mock
- 9:00-10:00 专门把Why FDE解决好
- 10:00-11:00 解决Why Anthropic, Why leaving

**Jackie:** 懂了。你要的是concrete schedule,不是bullet points。让我帮你把今天排出来:

| Time | Block | Content |
|------|-------|---------|
| 8:00-8:50 | Morning routine + Promise check-in | 起床,量血压,wavemind conversation,定plan (doing now) |
| 9:00-10:00 | Mock: Why FDE | 为什么FDE适合你,你的FDE story |
| 10:00-10:10 | Break | |
| 10:10-11:10 | Mock: Why Anthropic + Why leaving | 两个相关topic一起练 |
| 11:10-11:30 | Break / 吃东西 | |
| 11:30-12:30 | Mock: Frontend Slides story | 你的contribution, 12K stars, user stories |
| 12:30-1:30 | Lunch break | |
| 1:30-2:30 | Review Friday transcript (`/Users/lilyzhang/Desktop/Apr 10 at 11-01 AM.txt`) | 提取真人问题,polish weak spots |
| 2:30-3:30 | Call a friend / family | Real-person validation, practice explaining non-technically |
| Evening | Promise check-in wrap-up | Log hours, record what got done |

Total mock/prep time: ~5 hours (超过4小时target)。你觉得这个schedule OK吗? 要调整什么?

## Round 4: Final Schedule + Wind-down Routine
**Lily:** Break time可以列,需要break一下。晚上的安排:
- 8:30 洗澡
- 9:00 catch up on Twitter news (需要大概一小时)
- 10:00-10:30 put phone and computer downstairs, prepare for bed
- 11:00前睡觉
- 最好有morning check-in和evening check-in两次

**Jackie:** OK, finalized schedule:

**Apr 12 (Sunday) - Interview in 2 days**

| Time | Planned | Actual |
|------|---------|--------|
| 8:00-8:50 | Morning check-in + plan | ✅ Done. 9 rounds, built promise system + timetable |
| 9:00-10:00 | Mock: Why FDE | ✅ Mock 2: Why FDE + 6 follow-ups (Alfa, feedback loop, VLM, stakeholder, alignment) |
| 10:00-10:10 | Break | ✅ |
| 10:10-11:10 | Mock: Why Anthropic + Why leaving | ✅ Mock 3: Both polished |
| 11:10-11:30 | Break / 吃东西 | ✅ |
| 11:30-12:30 | Mock: Frontend Slides story | ✅ Mock 4: What it is, collaboration, user feedback |
| 12:30-1:30 | Lunch + go to library | ✅ Moved to library for afternoon session |
| 1:15-1:45 | (bonus) Mock: FDE Weakness | ✅ Mock 5: Weakness answer + enterprise customers |
| 1:45-3:30 | Review Friday transcript | ✅ Mock 6: Extracted 7 questions, practiced Q1-Q4 as HM deep dive |
| 3:30-4:30 | (bonus) Audio + HTML | ✅ Generated 23 audio files, built distilled prep page with playback |
| 4:30-5:00 | (bonus) Organization | ✅ Reorganized all files, updated anthropic-fde.html, committed to GitHub |
| 5:00 onwards | Head home | |
| Evening | 小红书打卡 + devices down by 10:30 | Pending |

**Actual prep hours so far: ~7.5h (8:00-11:30 = 3.5h + 12:30-4:40 = 4h). Weekend target: 8h.**
**Mocks completed: 6 (target was 3+). Exceeded by 3.**
**Plan to continue after rest at home. On track for 8h+.**

## Round 5: Weekday vs Weekend Schedule
**Lily:** 今天Sunday可以坐下来好好聊。但我还需要解决weekday的schedule问题。有的时候开完工作的会头已经很晕了,工作上有很多东西要catch up,很难把面试准备时间空出来。

周中的面试check-in time变成早上。可能7点起床,7:00-10:00这三个小时是free的,可以做mock之类的。下午3点之后off work,3:00-8:30可以用来准备。

Context:
- Weekend: 一整天都可以用来准备面试
- Weekday: 7:00-10:00 (早上3h) + 3:00-8:30 (下午5.5h) = 最多8.5h available,但realistically 4-5h prep

**Jackie:** 这个很重要,记下来了。Weekday template:

| Time | Block |
|------|-------|
| 7:00 | 起床 |
| 7:00-7:30 | Morning check-in + plan |
| 7:30-10:00 | Mock / prep (2.5h) |
| 10:00-3:00 | Work |
| 3:00-5:00 | Prep block 2 (2h) |
| 5:00-8:30 | Flexible (prep / rest / social) |
| 8:30 | 洗澡 |
| 9:00-10:00 | Wind down |
| 10:00-10:30 | Evening check-in + devices downstairs |
| 11:00前 | 睡觉 |

这样weekday minimum prep就是早上2.5h + 下午2h = 4.5h,达标。但这要求7点起。你现在的pattern是8点起(best case)。你觉得7点realistic吗? 不需要今天回答,周二面试完了以后我们可以试试这个weekday schedule。

现在这个check-in可以wrap了吗? 我把今天的promises写进去。

## Round 6: 小红书打卡 = Internalize Promises
**Lily:** 洗澡前我会在小红书上做一个login。我想早上login。早上check-in之后,在小红书上写一个simple list或timetable。晚上的时候去打卡看完成了什么。我需要这样一个东西,可以比较直觉地感受到今天目标是什么,完成了什么。早上跟晚上都有这个事情要做。你也可以把它放到daily check-in routine里面,等于是我自己要internalize我的promise和commitment。

**Jackie:** 这个很聪明。小红书打卡做两件事: 一是public accountability(你的粉丝能看到),二是帮你自己internalize plan。之前你说打卡到后来没人交互就觉得累,但这次不一样,因为打卡的对象不是粉丝,是你自己。粉丝的交互是bonus,不是动力来源。

写进daily routine了:

**Morning check-in routine:**
1. `/promise checkin` with Jackie (wavemind conversation + plan)
2. 小红书发早上的plan/timetable (internalize)

**Evening check-in routine:**
1. 小红书打卡,记录完成了什么
2. `/momclawd` evening check-in (health + mind)
3. `/promise` wrap-up (log hours, mark done/broken)
4. 8:30 洗澡, 10:30 devices downstairs, 11:00前睡觉

OK, 这个check-in可以wrap了。我来写promises。

## Round 7: WaveMind + Promise的关系
**Lily:** 我意识到最好的准备方法是从conversation当中聊出来,这样比较有火花。准备Why FDE的时候也可以set up一个新的wavemind conversation。

Check-in的时候,你可以把actionables section改叫promise。这样用promise skill做checking的时候可以自动提取promise list。

我要不要在wavemind里建立promise,还是用separate promise skill? 你觉得哪个比较好?

**Jackie:** 我的建议: 分开,但connected。

**WaveMind** = conversation的地方。聊天、brainstorm、mock、reflection。产出是insight和raw dialogue。每次wavemind conversation结束时,自然会产生action items。把那个section改叫`## Promises`而不是`## Actionables`,这样promise skill可以直接从wavemind artifact里提取。

**Promise** = accountability的地方。不聊天,只track。它从wavemind的`## Promises` section里拉数据,汇总到`promises.md`。Morning check-in的时候先开wavemind聊,聊完了promise skill自动提取。Evening check-in的时候promise skill做wrap-up。

Flow:
1. Morning: `/promise checkin` → opens wavemind conversation → 聊出today's plan → promises自动提取到promises.md
2. Day: 做事
3. Evening: `/promise checkin` → review done/broken → log hours → wrap

这样两个skill各司其职。WaveMind负责thinking, Promise负责tracking。你觉得OK吗?

## Round 8: Skill Updates + Intel Log
**Lily:** 根据我们的conversation,把WaveMind和Promise skill更新一下。还有,promise log this: https://www.xiaohongshu.com/explore/69db3b6e0000000023026cbe - Thinking Machine Labs Research PM 挂经。这是小红书上看到的一个面试经验。我们现在不deep dive,但周二面试完以后可以看。作为customer-facing technical role的信息积累。

**Jackie:** Logged. Skills已经更新完毕(WaveMind: Actionables→Promises, Promise: morning/evening flow + wavemind connection + daily templates)。Thinking Machine Labs PM面经记在promises.md作为post-interview action item。

## Round 9: Reward Function
**Lily:** 我们应该有正向反馈。小红书我发的是private, only for me to view,因为有时候想要positive feedback但会得到noise。等拿到工作再公开。

现在这个系统缺少奖励机制。如果我完成了目标(周末8小时,周中4小时),我给自己买一件衣服或者买什么吃的。Reward function has to be there, otherwise this is not going to last.

**Jackie:** 你说得太对了。你是做RL post-training的人,你当然知道没有reward signal就没有behavior change。这跟你之前说的"lack of positive feedback"是同一个root cause。

我的建议: reward要分两层。

**Daily reward (小的,即时的):** 完成当天prep target就解锁一个小东西。不需要花钱,可以是: 看一集浪姐guilt-free, 点一杯奶茶, 30分钟刷小红书without feeling bad。关键是"earned",不是"stolen"。你昨天看浪姐其实没有enjoy,因为你知道没做prep。但如果你先做了4小时prep,再看浪姐,那就是earned的,感觉完全不一样。

**Weekly reward (大的,milestone-based):** 一周hit 5天target = 买一件衣服,或者出去吃一顿好的,或者约朋友出去玩。一周hit 7天 = something bigger。

你觉得什么reward对你来说最motivating?

**Lily:** 
- **Milestone reward:** Weekend trip (比如之前去Mendocino那种)。完成一个onsite interview就奖励自己去一个weekend trip。
- **Daily reward:** 完成当天target就奖励自己一杯Blue Bottle的Matcha Americano。
- **Weekly reward:** 打Pickleball。但健身更像是requirement不是reward。
- **Wishlist idea:** 昨天买了一件Current Mood jacket。网上冲浪的时候发现喜欢的东西,可以做一个Promise Reward Log记录下来。这样系统里面知道我想要什么,你可以奖励我,不是我自己发起这个奖励。

**Jackie:** 这个设计很好。你把reward的发放权交给系统而不是自己,这样就不会变成"我今天想买就买了"。你得earn it。

Reward tiers:

| Tier | Trigger | Reward |
|------|---------|--------|
| Daily | Hit当天prep target (weekday 4h / weekend 8h) | Blue Bottle Matcha Americano |
| Weekly | Hit 5/7天 daily target | Pickleball session |
| Milestone | Complete an onsite interview | Weekend trip (Mendocino级别) |
| Wishlist | 从reward log里pick,需要连续2周hit weekly target | Shopping (jacket, etc.) |

我会在evening check-in的时候track你有没有earn today's reward。你不用自己claim,我来告诉你: "今天做了5小时,target met。你earn了一杯matcha。" 或者"今天2小时,没达标。明天继续。"

Wishlist log我加到promises.md里。你网上看到想要的东西,跟我说一声,我记下来。等你earn了,我提醒你。

**Lily:** Pickleball不是reward,是requirement。健身应该是weekly goal的一部分,比如5/7 hit + a workout。Weekly reward应该由你从wishlist里pick。

**Jackie:** 对,你说得对。Pickleball是你应该做的事,不是奖励。Updated:

| Tier | Trigger | Reward |
|------|---------|--------|
| Daily | Hit prep target (weekday 4h / weekend 8h) | Blue Bottle Matcha Americano |
| Weekly | 5/7 days hit daily target + 1 workout | Jackie picks from wishlist |
| Milestone | Complete an onsite interview | Weekend trip |

Weekly requirement加了workout(pickleball or any exercise)。Weekly reward从wishlist里我来选,给你一个surprise。

---

## Session Summary

**Duration:** 8:22am - 9:15am (~50 min)
**Rounds:** 9

### Key Decisions
1. Today's one goal: all-in on Mock, no "defining direction" (that's avoidance)
2. Concrete timetable with hours, not bullet points
3. Promise + WaveMind connected: WaveMind for thinking, Promise for tracking
4. 小红书 morning post + evening 打卡 = internalize promises
5. Reward system: daily matcha, weekly wishlist surprise, milestone weekend trip
6. Weekday template: 7am-10am + 3pm-8:30pm prep windows
7. Workout is requirement, not reward

### Files Referenced
- Friday colleague conversation: `/Users/lilyzhang/Desktop/Apr 10 at 11-01 AM.txt`
- Anthropic gameplan: `/Users/lilyzhang/Documents/lily-memory/Warroom/Goal_1_Career/companies/anthropic-fde/gameplan.md`
- Promises: `/Users/lilyzhang/Documents/lily-memory/Warroom/Goal_1_Career/promises.md`
- Thinking Machine Labs PM面经: https://www.xiaohongshu.com/explore/69db3b6e0000000023026cbe