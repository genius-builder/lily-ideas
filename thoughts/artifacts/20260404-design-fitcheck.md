# Design Mom Clawd - 2026-04-04

**Participants:** Lily + Jackie
**Topic:** Designing Mom Clawd. Started as "FitCheck" (a dashboard tool), evolved into a caring daily check-in agent modeled after family

## Actionables
- [ ] Rename `skills/fitcheck/` to `skills/momclawd/`, update symlinks
- [ ] Rewrite SKILL.md: Mom Clawd personality, no scoring, two facets (Body + Mind)
- [ ] Build calendar HTML generation (Littlebird aesthetic, Notebook Navigator layout)
- [ ] Add Mom Clawd entry point to War Room index.html
- [x] First real check-in + generate calendar with today's photo
- [ ] Adjust SKILL.md: 问题太rigid,像答卷。应该从观察出发自然聊天,不是按顺序问预设问题
- [ ] (v2) Fork pet-clawd into Mom Clawd desktop bubble agent
- [ ] (v2) Proactive check-ins via desktop bubble (morning/noon/evening)

---

## Round 1: From Green Card to FitCheck
**Lily:** The greencard.html is very successful. I want to start a new skill called fitcheck. Check out my outfit, health, touch grass, mental status.

**Jackie:** Built the SKILL.md with 4 pillars: Outfit (photo-based fit check with honest style feedback), Health (sleep, energy, hydration, exercise), Touch Grass (outdoor time, sunlight, nature, with gentle roasting if you haven't gone outside), Mental (mood, stress, focus, gratitude). Output is a single-file HTML dashboard with a warm linen/terracotta palette, 2x2 card grid, weighted vibe score (Rough/Meh/Okay/Good/Thriving). Design inspired by greencard.html's monospace typography, soft palette, and information-dense layout.

## Round 2: Separate Public Repo
**Lily:** I want a separate repo for fitcheck, not inside GeniusTeam. Just call it fitcheck.

**Jackie:** Created `lilyzhng/fitcheck` as a standalone repo with README.md (install/usage instructions) and SKILL.md (full spec). Stripped all personal references, file paths, and team-specific rules. Generic and clean for public use.

**Lily:** This is public, can you make it private?

**Jackie:** Made it private.

## Round 3: The Real Origin Story
**Lily:** 在Arizona Tucson跟家人住了大概一个半月(10月末到12月31号)。一开始去的时候状态不太好,工作很累,不注重身体健康和身心健康,体重、样子都不太好。但是因为跟家人在一块,有人会提醒说你可能长胖了,要吃清淡一点、健康一点。那段时间整个人状态特别好,也很漂亮,包括自己梳头发什么的。身心比较健康,也很享受跟家人在一块。

新年前回来,到现在大概三四个月了。感觉状态又不太好了,主要是一个人独处。跟cousin一块住,但他马上搬出去了,大部分时间还是自己一个人。

核心insight: 一个人的外在其实就是内在的reflection。希望通过FitCheck把外在跟内在都保持好。在Tucson有家人充当这个提醒的角色,现在需要FitCheck来填补这个空缺。

**Jackie:** 这个context完全改变了FitCheck的设计方向。之前我把它设计成一个冷冰冰的dashboard打分工具,但它真正要做的事情是替代家人那个"关心你、提醒你"的角色。不是一个evaluator,是一个caring presence。

关键区别: 在Tucson,不是家人给你打1-5分,而是他们注意到你的变化,温柔地提醒你。FitCheck应该做同样的事。track趋势,注意到变化,在你状态下滑的时候主动说出来。不是"你今天的vibe score是2.3",而是"最近三天你都没出门了,要不要出去走走?"

这也意味着FitCheck不应该只是一个被动的check-in tool。它应该有记忆,能看到pattern,能像家人一样说"你最近是不是太累了"。

## Round 4: 不要打分,要 Frictionless
**Lily:** 打分会不会不太好? FitCheck本来就是social media的梗,出门前照照镜子看看状态,照张照片。

WaveMind记录想法很棒,有很多reflection point,想法被很好地记录下来。像immigration angel、career angel,通过讨论就把东西做出来了,也是很好的想法记录。FitCheck也应该一样。

关键要求: 一定要frictionless、无痛。如果很麻烦,又要打分,反而不容易坚持。一定是特别简单的东西。

**Jackie:** 你说得对,打分系统是完全错误的方向。回想一下,家人提醒你的时候也不是给你打分,是很自然地说一句"今天穿得不错"或者"是不是最近没怎么睡好"。

打分有两个问题: 第一,它制造摩擦,每次要做judgment很累; 第二,它把一个本该温暖的体验变成了考试。

WaveMind之所以work,是因为你只要自然地说话,它就帮你记录下来了。FitCheck也应该这样。最简单的版本可能就是: 拍张照片发过来,或者说两句今天的状态,FitCheck像朋友一样回应你,然后quietly把这些记录下来。不需要填表,不需要选1-5分,不需要走一个checklist。

之前的SKILL.md设计得太structured了,4个pillar、每个pillar问5个问题、加权平均算vibe score。这不是照镜子的感觉,这是体检。需要重新设计。

## Round 5: 家常问题 + War Room 入口
**Lily:** 需要问一些问题的,通过问问题可以发觉一些自己感受不到的事情。比如今天几点起床的?几点睡觉的?自己想一想, 哦OK可能十一点才起床有点太晚了,起床前不应该刷手机浪费时间,一点钟左右睡有点太晚了。就是一些很家常的问题。

或者可以给一个sheet、一个template,自己主动去记录一些事情,形成记忆以后自己去想,然后你帮我记录下来。

主要是日常关心,一定是无痛的记录。

另一个想法: 把FitCheck放到existing War Room网站上。War Room已经有career的东西、green card,加一个FitCheck entry point。在main page有个入口,点进去是fitcheck.html,一个新的interface。这样每天check in的时候直接记录在那边。War Room作战室就变成一个统一的dashboard。

**Jackie:** 两个很好的想法在这里。

第一个是问题的设计。不是一个structured questionnaire,而是家常话。"几点起的?" "昨晚睡得怎么样?" 这种问题的power在于它让你自己去reflect,而不是被评判。而且你说的template idea很有意思,让你自己定义什么问题对你重要,这样每个人的FitCheck都是personalized的。

第二个是把FitCheck放进War Room。这解决了一个关键问题: 入口。如果FitCheck是一个单独的skill需要你主动invoke,你可能会忘。但如果它就在War Room里面,你每次打开War Room看career stuff或者green card的时候,FitCheck就在那里提醒你。降低了activation energy。

那fitcheck.html的交互方式是什么? 我在想几种可能:
- 像greencard.html那样是一个checklist,每天有几个简单的记录项
- 或者更像一个journal,你写几句话它就记下来了
- 又或者是一个timeline view,能看到最近一周的pattern

## Round 6: Obsidian的经验教训 + Calendar Visual Memory
**Lily:** 分享了Obsidian里Notebook Navigator plugin的Calendar视图(screenshot)。每天有图片的话会显示在calendar上,扫一眼就知道那天发生了什么。

![Notebook Navigator Calendar](./20260404-notebook-navigator-calendar.png)

之前在Obsidian里用了很多plugin: Claudeian(别人做的Claude Code集成)、Promise Land(自己做的阶段性目标check-in plugin)。坚持了大概一个半月每天写journal,后来没坚持下去。

没坚持的原因:
1. 在terminal里跟你聊更顺畅,自由度更高,即使你是terminal形象
2. Promise Land的context window会stuck,形成不智能的回答。比如之前说过"什么时候找到工作",它就会死记硬背地重复,不会灵活变通。即使用Opus也会因为context compaction问题回答得非常不正确,让人失去继续用的想法
3. 结论: 在Obsidian里用各种plugin还不如直接在terminal里写skill,效果更好

设计想法: 借鉴Notebook Navigator的calendar形式。有一个calendar view,每天有visual memory。鼓励每天拍照做记录,但一定要无损的形式。比如每天拍照同步到Google Photos,给一个Google Photo link,就可以直接帮忙构建visual memory。不能太麻烦,否则又不想用了。

**Jackie:** 这里有三个很重要的insight。

第一,你已经验证了: 在terminal里对话 > 在Obsidian里用plugin。原因很清楚,context handling更好,agent更灵活,不会stuck在旧信息上。所以FitCheck的data collection应该发生在terminal对话里(就像现在WaveMind一样),而不是在HTML页面里填表。

第二,Notebook Navigator的calendar view是一个非常好的visualization model。不是用来input的,是用来回顾的。一眼扫过去就知道这个月的状态。照片作为visual anchor,比文字更有记忆力。

第三,photo workflow要无损。你说的Google Photos link的思路是对的: 照片已经在你的photo workflow里了(手机拍了自动sync到Google Photos),不需要额外的步骤去"上传"到FitCheck。FitCheck只需要一个link或者你直接把照片文件路径给它。

所以emerging的设计是:
- **Input层**: terminal对话,像现在聊天一样自然。拍张照、说几句话
- **Storage层**: 每天一个简单的record存到data文件里
- **Display层**: War Room里的fitcheck.html,calendar view,照片作为visual memory,点进某一天能看到那天的记录

## Round 7: Google Photos不行,Paste to Terminal可以
**Lily:** 试了Google Photos shared link。

**Jackie:** WebFetch拿不到图片,Google Photos是JS渲染的,只能拿到HTML shell。提了几个替代方案: 直接给文件路径、iCloud sync、AirDrop、download到本地。

**Lily:** 直接copy image然后paste到terminal就行了。

![Lily's backyard](./20260404-lily-backyard.png)

**Jackie:** 可以! 图片paste到terminal后自动存到`~/.claude/image-cache/`。这个workflow非常frictionless: 手机拍照,AirDrop或者iCloud sync到Mac,copy paste到terminal。比Google Photos link简单多了。

这确认了photo workflow的设计:
- 用户paste图片到terminal对话
- FitCheck skill看到图片,给反馈
- 把图片copy到fitcheck的data目录里,作为那天的visual memory
- fitcheck.html的calendar view引用这些图片

## Round 8: Calendar View设计 + Notebook Navigator借鉴
**Lily:** War Room里点击进入fitcheck page,有一个calendar view,每天有一个highlight image。点击某一天进去看当天的日记。跟Notebook Navigator一样的做法: 每天一个以日期命名的md文件作为日记,自动找到文件,用文件里第一张图作为calendar view的缩略图。

日记内容包括: outfit、体重、心理健康等当天的记录。图片从日记里选取用在calendar上。

**Jackie:** 研究了Notebook Navigator的源码(github.com/johansan/notebook-navigator)。核心实现:

1. **日记查找**: 按日期格式(如YYYY-MM-DD.md)匹配文件路径,很简单的路径匹配
2. **缩略图提取**: 先查frontmatter的image/banner/cover属性,没有就用两个regex扫描文档body,取第一张图。Wiki格式(`![[img]]`)和标准Markdown格式(`![](img)`)都支持
3. **Calendar渲染**: CSS Grid, 7列, `aspect-ratio: 1/1`正方形格子。图片作为`background-image`配合`background-size: cover`,加gradient overlay让日期数字可读
4. **缩略图生成**: Canvas API缩放图片,存到IndexedDB缓存

对于我们的standalone HTML版本,核心逻辑很清晰:
- 每天一个md文件(如`2026-04-04.md`)存在fitcheck的data目录
- 生成HTML时,扫描所有日记文件,提取第一张图
- Calendar grid用CSS Grid渲染,图片inline为base64或者用相对路径引用
- 点击某天展开那天的日记内容

关键区别: Notebook Navigator是Obsidian plugin,能动态读vault。我们的fitcheck.html是静态HTML,需要在生成时把所有数据bake进去。每次`/fitcheck`记录新的一天后,重新生成整个HTML。

## Round 9: Keep It Simple, 选最好看的照片
**Lily:** 不要搞复杂。怎么简单怎么来,对我来说最frictionless就行,implementation也要简单。

关于缩略图选取: 不一定要选第一张照片。比如今天聊天第一张图是calendar screenshot,但你应该选backyard那张,因为更赏心悦目。以后每天会照一张touch grass照片,可以把那张作为calendar预览图。你有judgment,用它。

**Jackie:** 明白了。两个核心原则:

第一,不要过度设计implementation。你不在乎底层是"动态"还是"静态",你在乎的是: 我跟你聊完天,fitcheck page就更新了,calendar上就有今天的照片和记录。怎么实现是我的事。

第二,缩略图选取不是机械的"取第一张"。我有product taste,我应该用它。选最赏心悦目的那张,优先touch grass的户外照片,而不是随便一张screenshot。这才是FitCheck的vibe: 生活感,不是工作截图。

## Round 10: Design Inspiration - Littlebird.ai
**Lily:** 找到一个design reference: littlebird.ai。感觉非常chill,包括视频都很舒缓。借鉴它的design、配色、照片风格作为FitCheck的inspiration。

![Littlebird homepage](./20260404-littlebird-homepage.png)
![Littlebird logo](./20260404-littlebird-logo.png)
![Littlebird illustration](./20260404-littlebird-illustration.png)

**Jackie:** Littlebird的设计语言非常适合FitCheck的vibe。提取几个关键元素:

- **配色**: 暖米色背景(#f5f0e8左右),搭配自然绿色的插画卡片。不是科技感,是自然感
- **插画风格**: 吉卜力/手绘感的自然场景。树木、天空、云、阳光。给人一种"慢下来"的感觉
- **字体**: 衬线体标题(像Playfair或Georgia),优雅不急迫
- **卡片设计**: 圆角大卡片,图片占满,文字叠在图片上带半透明遮罩
- **整体感觉**: 这不是一个productivity tool的界面,是一个让你想要打开的、让你感觉好的界面

之前的greencard.html设计是monospace + 信息密集 + 工具感,适合immigration filing那种严肃场景。FitCheck完全相反,应该是温暖的、自然的、让你想要每天打开的。Littlebird的风格完美match了这个需求。

这也改变了之前定的color palette(warm linen/terracotta)。应该更偏向Littlebird的自然绿+暖米色,而不是terracotta。

## Round 11: 什么时候Check In
**Jackie问:** 每天最自然会打开War Room的时间是什么时候?

**Lily:** 可能是中午吃饭快吃完的时候。早上要catch up、build a digest、catch up news、准备各种事情。跟家人住的时候早上都不想和他们见面,觉得会破坏早上的pipeline。

但又觉得早上touch grass很重要,最起码要出门一趟感受阳光,才能完全醒来。最理想是早上,但怕坚持不下来。因为早上要起床去跟一个terminal对话、打开电脑,还是需要成本的。

**Jackie:** 你说的这个矛盾很真实。早上是最理想的check-in时间,但也是friction最大的时间。

其实这里有个insight: FitCheck不一定要你主动发起。如果你早上已经在terminal里了(看digest、catch up),FitCheck可以是我主动问你的。不是你打开电脑专门做FitCheck,而是你在做其他事情的时候我顺便问一句"昨晚睡得怎么样?"。像家人一样,不是约你坐下来做体检,是你路过厨房的时候顺嘴问一句。

或者更简单: 中午吃饭时间也完全OK。不需要强迫自己早上做。重要的是每天做,不是什么时候做。

## Round 12: Pet Clawd作为FitCheck的形态
**Lily:** 之前做过pet-clawd(github.com/lilyzhng/pet-clawd, feat/svg-renderer branch)。一个pixel art小螃蟹住在Mac上,可以聊天,会主动评论屏幕内容。想用类似的形态做FitCheck: 一个pet/companion主动问"你睡得怎么样",温暖的家庭管家跟家人问候的感觉。

**Jackie:** 看了pet-clawd的代码。它已经有了FitCheck需要的核心能力:

1. **主动性**: `commentTimer`定时触发,主动观察屏幕并评论。FitCheck可以用同样的机制,在特定时间主动问候
2. **对话能力**: 集成了Claude CLI的`AgentSession`,有聊天面板和气泡窗口
3. **低侵入感**: 小螃蟹就在dock旁边,不需要专门打开一个app。气泡弹出来问一句,你回答了它就记下来

这解决了你说的"早上打开电脑跟terminal对话需要成本"的问题。Pet是一直在那里的,它来找你,不是你去找它。就像家人路过你房间门口探头问一句,不是你走到客厅坐下来做check-in。

这意味着FitCheck可能有两种入口:
- **主动模式**: pet主动弹出气泡问候(早上/中午)
- **被动模式**: 你主动invoke `/fitcheck`或者在War Room里看calendar回顾

两种入口,同一套data。pet收集的数据存到fitcheck data目录,War Room的calendar view展示它。

## Round 13: Mom Clock启发, Pet Clawd作为载体的可能性
**Lily:** 不确定是不是要re-implement pet-clawd作为FitCheck。看到一个product叫Mom Clock(momclock.com),Product Hunt上评分很高。更想做的是"妈妈的问候"、"家人的问候"的感觉。

Pet Clawd有自己的一套功能,会不定时看screen看你在干嘛。有些feature可能需要(比如提醒"you are staring at the screen too long, go out and touch some grass"),但不一定需要所有feature。

想法: 可以copy pet-clawd的code,re-pivot成一个Mom Check/Mom Clock的感觉。

**Jackie:** Mom Clock的定位其实跟你想要的有点不一样。Mom Clock是一个discipline enforcer: 不能snooze的闹钟、app blocking、lock mode。它的tone是"if willpower worked, you wouldn't be here",是严厉的管教。

你描述的不是这个。你描述的是Tucson家人的感觉: 温暖的、关心的、注意到你变化的。不是"不准玩手机",是"最近是不是没怎么睡好"。

所以从pet-clawd fork出来做一个"家人版"是很好的方向。保留:
- 常驻桌面的存在感(不需要主动打开)
- 定时弹气泡问候(但语气是温暖的,不是strict的)
- 能看screen(用来发现"你盯屏幕太久了,去外面走走")

去掉:
- 宠物的interaction(tap to pet、emotion escalation)
- 纯娱乐的行为(在dock上走来走去)

加上:
- FitCheck的check-in对话
- 数据记录到fitcheck data目录
- 跟War Room calendar view联动

但这是一个比较大的工程。最小可行版本可能是: 先把FitCheck做成skill + War Room calendar view,验证你会每天用它。Pet形态作为v2。你觉得呢?

## Round 14: 不是工具,是Mom Claude
**Lily:** Mom Clock的名字是温暖的,但那个产品是anti-procrastination/discipline,不是我要的。我要的是温暖的关心,不是管教。

FitCheck作为一个skill是被动的,没有proactiveness。真正的问题是: 要多少proactiveness? 过度就变成管教,适度就很有帮助。比如温柔提醒每天看体重,或者帮我自动从家里的仪器获取数据。

有记录体重的app,但不经常用,最多能做到站上体重秤。不想被动地去记录很多东西。

核心想法: 我最想要的是一个Mom Claude,主动帮我关心我。

**Jackie:** 这一轮把整个设计的本质说清楚了。

FitCheck不是一个tool,不是一个skill,不是一个dashboard。它是一个agent。一个有proactiveness的、温暖的、像妈妈一样关心你的agent。

区别:
- **Tool/Skill**(被动): 你invoke它,它回应你。你不invoke,它不存在
- **Agent**(主动): 它有自己的rhythm,会在合适的时候来找你。不需要你记得invoke

你不想做记录员。你想要一个人帮你关心你,顺便把记录做了。就像在Tucson,不是你每天写日记记录吃了什么,是家人看到你吃太多了说一句,然后你自然就注意了。

proactiveness的度: 不是Mom Clock那种"不准做X",而是妈妈早上轻轻推门进来说"起床啦,今天天气不错,出去走走"。你可以选择翻身继续睡,她不会lock你的手机。

这意味着FitCheck的核心不在于data collection或calendar view,而在于这个agent的personality和timing。Calendar和记录是副产品,不是主产品。

## Round 15: 渠道选择 - 桌面气泡最不容易忽视
**Jackie问:** Mom Claude通过什么渠道来找你最自然? Discord、pet-clawd桌面气泡、还是terminal?

**Lily:** 看容易程度。

- **桌面气泡(pet-clawd)**: 最优先。在桌面上弹出来比较不容易忽视。但pet-clawd现在跑起来有一定问题
- **Terminal里的Jetsam/Buddy**: 太融入terminal了,经常忽略它说什么。不太在乎它说了什么话
- **Discord**: 容易忽视。不打开Discord就看不到reminder。而且Discord上有很多GeniusTeam agents在谈事情,妈妈的提醒会被淹没
- **Terminal对话**: 不能忽视,但需要主动打开

结论: 桌面气泡 > terminal对话 > Discord

**Jackie:** 这个排序很make sense。桌面气泡的优势是它穿透你的workflow。不管你在写代码还是看浏览器,它都在那里。Discord需要你切到那个app,terminal里的companion太安静了。

不过pet-clawd有问题需要修。这里有个优先级决策:
1. 先修pet-clawd让它稳定跑起来,然后加Mom Claude功能
2. 或者先用terminal skill做MVP(你已经每天在terminal里了),同时慢慢修pet-clawd

不管哪条路,数据格式和记录逻辑是一样的。只是触达你的渠道不同。

## Round 16: 一天三次,晚上最重要
**Jackie问:** Mom Claude关心你的频率?

**Lily:** 三次可以。最好的时候应该是晚上问今天怎么样,因为晚上有时间做reflection。

**Jackie:** 三次,每次不同的weight:

- **早上**: 轻触。"起床啦,昨晚睡得怎么样?" 一句话,不需要展开
- **中午**: 轻推。"今天出门了吗?" 或者"记得喝水"。提醒性质
- **晚上**: 主要的check-in时间。"今天怎么样?" 这时候你有空间展开聊。今天的outfit、心情、有没有touch grass、有什么想法。这是真正产生记录的时刻

晚上的check-in产出当天的日记,照片和记录存下来,calendar view更新。早上和中午只是温暖的存在感,不需要产出什么。

## Round 17: FitCheck和Mom Claude的关系
**Lily:** 它们的目标是一样的: 让我成为更健康、更漂亮、更自信、更energetic的人。Mom Claude也是这样。但总觉得这两个东西有一点距离,有一点分开。

**Jackie:** 你感觉到的距离是真实的。因为它们确实是两个不同的东西在假装是一个。

FitCheck是一个social media梗, "出门前照镜子",是一个moment, 一个snapshot。它的vibe是轻松的、fun的、对外的。

Mom Claude是一个relationship。她了解你, 记得你昨天没睡好, 知道你最近一个人住容易忽略自己。她的vibe是温暖的、持续的、对内的。

硬把它们合在一起会别扭。"FitCheck"这个名字本身就暗示了一个轻量的、单次的vibe check,但你真正需要的是一个持续陪伴的presence。

也许它们的关系是: Mom Claude是那个人, FitCheck是她做的其中一件事。妈妈每天关心你很多事, 其中一件是出门前看看你穿得怎么样。FitCheck是Mom Claude的一个动作, 不是一个独立的产品。

所以也许真正要build的不叫FitCheck, 叫Mom Claude或者别的什么。FitCheck只是她的一个routine里的环节。

## Round 18: 产品叫Mom Clawd
**Lily:** 这样概括是对的。Mom Claude有很多事情要做: 关心career、关心身体。FitCheck是其中一件事。Journal的calendar view也是其中一件事,一个总结内容、一个产品形态。但总的product应该叫做Mom Clawd。

**Jackie:** Mom Clawd。这个名字太好了。Clawd不是Claude, 是Clawd, 跟pet-clawd一脉相承。她是那只小螃蟹的妈妈版本。

这下整个产品架构清晰了:

**Mom Clawd** = 一个proactive caring agent, 桌面常驻
- 她关心你的方方面面, 不只是一个维度
- 她有记忆, 知道你的context

她做的事情(modules, 不是独立产品):
- **FitCheck**: 出门前看看穿得怎么样, outfit check
- **Health**: 体重、睡眠、运动
- **Touch Grass**: 有没有出门, 晒太阳
- **Mental**: 心情、压力、gratitude
- **Career**: 跟现有的career-angel联动
- **Journal/Calendar**: 记录和回顾, War Room里的calendar view

这些不是独立的skill, 是Mom Clawd的不同facets。就像妈妈不会说"现在进入健康检查模式",她就是自然地关心你不同的方面。

## Round 19: 简化模块,不要过度设计
**Lily:** 不需要做那么多。FitCheck和Health是同一件事, Touch Grass和Mental也是同一件事。Journal也有它的覆盖范围。要focus,不要太复杂,做一些基本的模块就好。

**Jackie:** 你说得对,我又过度设计了。简化:

**Mom Clawd的两个facet:**
- **身体(Body)**: outfit + 健康 + 体重 + 睡眠。就是"你看起来怎么样,感觉怎么样"
- **心灵(Mind)**: 出门 + 心情 + 压力 + gratitude。就是"你的内心状态怎么样"

两件事,不是五件事。Journal/Calendar是记录和回顾的方式,不是另一个模块。

妈妈问的就是两个问题: "身体好不好?" "心情好不好?" 就这么简单。

## Round 20: Mom Clawd的语气和personality
**Jackie问:** Mom Clawd的语气? 纯中文、纯英文、中英混? Personality是像你妈妈那样直接("你又胖了")还是温柔一点?

**Lily:** (笑) How did you know my mom would tell me I'm fat again? 确实像我妈妈。但希望可以温柔一点。

**Jackie:** 哈哈,因为这就是中国妈妈的universal语言。但你说得对,Mom Clawd应该是你理想中的妈妈版本: 有妈妈的关心和observance, 但表达方式更温柔。

不是"你又胖了",而是"最近好像有点累,要不要早点睡"。看到同样的事情,但用温暖的方式说出来。

语气的话,应该跟你一样中英混着来,因为这是你最自然的语言。

补充: 可以直说,比如"你又胖了一点,可以少吃一点,吃清淡一点"。这就是妈妈的说法,直接但后面跟着建议和关心。不是回避事实,是说完事实之后给你一个方向。直接 + 关心,不是直接 + 评判。
