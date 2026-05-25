# Mom Clawd Rebuild - 2026-04-04

**Participants:** Lily + Jackie (Mom Clawd)
**Topic:** 重构Mom Clawd的架构和设计系统。从月历单页变成7天strip + 独立day page,集成WaveMind对话,删除Journal skill,建立glassmorphism视觉风格。

## Actionables
- [x] 7天strip替代月历
- [x] 每天独立的day page HTML
- [x] WaveMind capture深层对话,Mom Clawd渲染
- [x] 删除Journal skill (WaveMind是superset)
- [x] 添加Bonding section + 周末提醒
- [x] Photo background + glassmorphism设计
- [x] 对话中embed照片
- [ ] `/momclawd visualize` 命令自动化生成所有页面

---

## Round 1: 月历太满,改成7天

**Lily:** 它现在有一整个月的。我觉得我们需要一整个月的吗?还是说14天就可以了?或者甚至一周的感觉就可以了? 我在想说是不是可以下面有一个list,就是我的journal list或者是reflection list这样。

**Jackie:** 7天就够了。Mom Clawd是日常check-in,不是月度回顾。看最近一周的pattern就是她最核心的能力。下面加一个reflection list是个好想法。

**Lily:** 對,對,對。我上面想要看到這個七天,然後下面有一個notes list。然後我應該點進去就可以進入一個新的界面,然後有我的詳細的日誌啊什麼之類的。不是要所有的東西都在這一個頁面裡展示出來。

## Round 2: 独立day page,不是单页JS切换

**Lily:** 我在想说是不是可以下面有一个list,就是我的journal list或者是reflection list这样。点进去有detailed view。

**Jackie:** 每天生成一个独立的HTML page。Calendar上点击直接跳过去。这样每天有自己的URL。

## Round 3: Mom Clawd调用WaveMind,但用自己的layout

**Lily:** 现在有个问题,我觉得Mom Clawd可以去调用WaveMind,但是WaveMind的layout不是设计为Mom Clawd的。我们是不是要考虑在WaveMind里面生成一个新的mode?

**Jackie:** Mom Clawd自己渲染,WaveMind只负责capture。WaveMind是通用的思考记录工具,它不应该知道Mom Clawd长什么样。

**Lily:** 对,你要不要再给一个command,例如momclawd visualize,它去把所有东西都生成了。

## Round 4: 删除Journal skill

**Lily:** 我觉得所有的journal都应该通过WaveMind来记录。我很讨厌summarization。Journal可以删掉吗?

**Jackie:** Journal就是lossy summarization。WaveMind保留真实对话,是Journal的superset。同意删除。

**Lily:** yes, delete it.

## Round 5: Littlebird/Ghibli温暖风格

**Lily:** 还有一个问题是,现在它生成的样式是根据WaveMind style,但如果是跟家人相关的话,我希望是更多的是一种温暖的色调。[分享了Littlebird网站截图和Ghibli插画]

**Jackie:** Mom bubble从深色charcoal改成柔和的叶绿色。整体用Ghibli warm, Littlebird风格。cream + 自然绿 + 天空蓝。

## Round 6: 照片做background + glassmorphism

**Lily:** 我在想能不能用我照的这张照片作为background,加上一些translucency?

**Jackie:** 照片做fixed background,加cream overlay + blur。卡片用半透明白色backdrop-filter。

**Lily:** [看了效果] 我并没有看到你所说的透过窗户看backyard。

**Jackie:** 背景太模糊了,overlay太厚。降到55%透明度,12px blur。

**Lily:** [看了新效果] 你觉得这个是你想要的效果吗?

**Jackie:** Hero photo和背景重复了。去掉hero photo,让照片只作为背景,字体加深。

**Lily:** 可以,非常非常漂亮。

## Round 7: Embed照片在对话bubble里

**Lily:** 给Auntie发hummingbird照片,那个image是不是要embed进去?像WaveMind那样,你在聊天的时候有说到照片的话,应该放进去对不对?

**Jackie:** 对。在Round 4的Lily bubble里加了backyard照片。

**Lily:** 可以,非常非常好看。
