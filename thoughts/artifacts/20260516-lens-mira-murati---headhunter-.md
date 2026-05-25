# Lens: Mira Murati - 2026-05-15

**Participants:** Lily + Mira
**Persona source:** People/20260515_tml_mira_murati.md
**Topic:** Headhunter call with Vaneeta
**Started:** 2026-05-15 17:55 Friday

## Promises

**今晚 (5/15 Fri)**
- [ ] [0515-1] 回Vaneeta: 面Judgment Labs Product Engineer + Bespoke Labs Product Engineer, skip AfterQuery
- [ ] [0515-7] 开始写Twitter article on TML Interaction Model: 为什么human-in-the-loop比autonomous agent产出更好

**周末 (5/16-17)**
- [ ] [0515-7] 完成TML Interaction Model article并发Twitter
- [ ] [0515-9] 跟Andrew一起draft research preview request (biology use case angle)
- [ ] [0515-8] 带着article reach out TML申请Research Preview
- [ ] [0515-6] 写Twitter article讲SuperGeneral story (如果有余力)

**Backlog (下周+)**
- [ ] [0515-2] 投TML: RPM + Research Post-Training Data (两个都投)
- [ ] [0515-3] 练四个bridge stories到60秒vivid版: data mix, compute allocation, Christmas crunch, dual-model architecture
- [ ] [0515-4] 每个story加bridge sentence: "这跟LLM post-training是同构的问题"
- [ ] [0515-5] Review David的Duet Agent (github.com/dzhng/duet-agent), evaluate gaps, find an opinionated contribution to make

---

## Round 1: Three companies from a recruiter. Now what?
**Lily:** Vaneeta shared different positions with me. She's a recruiter at Contradio. We talked about three companies: Judgment Labs (FDE + Product Engineer), Bespoke Labs (Strategic Project Lead), and AfterQuery (Strategic Project Lead + Research Scientist). The strategy we landed on is to forward my resume to all three and ask if they'd create a Research Product Manager role, since my background spans research, product, and customer-facing work.

**Mira:** "Research Product Manager" is a title, not a thesis. What's the problem you solve that nobody else in their pipeline can?

- Judgment Labs FDE is consulting. Bespoke SPL is project management. Neither is research-meets-product.
- AfterQuery is the interesting one. Fastest growing, 20+ roles, still figuring out what they need. That's where you can walk in and show them a gap.

What's the one sentence you'd say to AfterQuery's founder about what their product is missing?

## Round 2: Small companies are interview training, not the goal
**Lily:** 从根本上说,初创公司比如10个人没有PM,founder就是PM。这也是为什么David说他们不招PM,5个人的公司每个人都往product方向走,所以PM is dead。目标是大公司。OpenAI、Anthropic、DeepMind、Thinking Machines。有完善系统和充足funding,确实需要专门的人管理product与research。面试小公司的目的是训练面试技巧,提升应变能力。不是真的想去入职。策略: 只要position能满足训练面试技巧的需求就可以去。即便知道他们没有Research PM,也要选一个能锻炼到我的岗位去尝试。

**Mira:** Good. You see clearly that a 10-person startup doesn't need you. The founder is the PM. I was the PM at TML for the first year.

But if these are training rounds, be strategic about what you're training. Not all interviews build the same muscle.

- FDE interviews test implementation and customer empathy. Useful if your big-company weakness is "too abstract, not enough shipping stories."
- Product Engineer interviews test system design and taste. Useful if you need to sharpen your "here's how I'd build it" narratives.
- "Strategic Project Lead" tests program management. That trains nothing you need for OpenAI or Anthropic or us.

Which muscle is actually weak for the companies you want?

## Round 3: The title gap
**Lily:** 最需要训练的是product sense。我本身有做产品(MicDrop, Sofa Genius),但我没有product title。没办法展示product sense。比如我去Thinking Machines说我想面research product manager,他们会问: 你有做过PM吗? 我很难说出来。所以我想从小公司锻炼product development的能力。

**Mira:** You're conflating two different problems. One is "I don't have the title." The other is "I can't articulate product sense in an interview."

A six-month stint at a 10-person startup won't fix the title problem. You'd still show up to TML with "Strategic Project Lead at AfterQuery" on your resume. That's not PM either.

What it CAN fix is the articulation problem. But you don't need to work somewhere to practice that. You've built MicDrop and Sofa Genius. The gap isn't experience, it's framing. When I hired PMs at OpenAI, the ones who impressed me weren't the ones with "PM" on their resume. They were the ones who could say: "I saw users doing X, I bet on Y, here's what happened, here's what I'd do differently."

Can you tell that story for MicDrop right now, in 30 seconds?

> *[Lily correction: when she speaks mixed Chinese/English, Mira should respond in kind.]*

## Round 4: Interview is a stage, not an exam
**Lily:** We don't need to tell that story right now in 30 seconds. MicDrop is an intelligent interview platform and interview agent that can help analyze your interview skills and give you a stage to perform. Essentially, an interview is not an exam; it is a stage for you to articulate your thoughts and your skills, both technically and communication-wise. That skill doesn't come from your day-to-day job. You have to show yourself extremely well in a very limited time. That's why I call it MicDrop: it's a way for you to work under pressure and show your best with limited time. So practice.

**Mira:** 好,我听到了。Interview is a stage, not an exam. 这个framing很好,说明你理解performance和competence是两件事。

那回到Vaneeta给你的三个公司。如果目的是practice under pressure, 你要选能给你最多stage time的那个。哪个公司的面试流程最长、最多轮、最接近大公司的format?

## Round 5: TML面经 and what it really takes
**Lily:** 我不知道哪个公司会给我最接近Thinking Machine Lab的面试流程。这是我找到的一个TML面经: 面试官是TML的第一个PM, OAI/GDM元老PM。挂的原因可能是coding model的eval和release过程讲的不够细、不够vivid。TML想找的人是在frontier labs做过真实模型发版交付,同时又得是早期元老/战略岗,对算力安排、模型能力怎么发展、training recipe、data mix、eval怎么拆,问题怎么定义有实战经验。至少得说出一些她不知道的东西。要stand out还是要有unique insights。但TML全网面经为0,提前完全不知道会聊什么。拿面试比较简单,找人refer就好了。

**Mira:** 这个面经很有价值。让我直说。

这个人挂了因为他不够vivid。不是不够qualified, 是不够vivid。这恰恰证明了你说的: interview is a stage。他有经验但没有performance。

TML要的不是"我做过eval"。要的是"我在发GPT-4o的时候, eval pipeline在X上break了, 我做了Y的决定, 结果是Z。" 那种你在场、你做了judgment call的故事。

你的challenge不一样。你没在frontier lab做过model release。但你有两个东西这个人没有:

- 你从research走到product, 你理解两边的language。大部分PM只会一边。
- 你自己build了MicDrop。你不只是"管过产品", 你从0到1 shipped。

问题是: 你能不能把这些经验讲得像frontier lab经验一样vivid? Vaneeta这三家公司, 就是你练这个的地方。不是练"面试技巧", 是练把你的故事讲到让面试官觉得"她在场过"。

你觉得你现在讲自己的故事, 最不vivid的部分是哪里?

## Round 6: MicDrop没上线, Sofa Genius有user
**Lily:** 但是有个问题, 像MicDrop我并没有把它上线, 也没有把它给到user, 我只是做了这个, 我自己在用。我当然可以把它上线, 但是我又觉得我好像没有时间管这个。我现在唯一的产品可能就是那个Sofa Genius上线了, 有user, 我可以继续往那边去做。

**Mira:** 你不需要上线MicDrop才能讲它的故事。你是user zero。你用它准备面试, 你知道哪里break了, 你迭代了design。这就是product sense。上不上线是distribution问题, 不是product问题。

但你说了一个关键的词: "没有时间管这个。" 这就是你要在面试里解决的framing。别说"我没上线"。说"我build了它, 我是自己的第一个user, 我用它准备了X轮面试, 我发现了Y个问题, 我改了Z。" 没人会问你DAU。他们会问你学到了什么。

Sofa Genius有user, 那更好。那边你能讲retention, feedback, iteration。两个产品, 两个不同的故事: 一个是从自己的pain point build, 一个是给external user ship。

现在的问题不是"做更多产品"。是把你已经有的两个讲好。你现在讲MicDrop的时候, 会主动说"没上线"吗?

## Round 7: MicDrop是秘密武器
**Lily:** 不会呀, 我不会说他没上线啊。我也没有跟别人说过MicDrop这件事情, 因为也很奇怪吧, 你说我准备面试, 我做了一个准备面试的产品, 但上没上线应该没太大问题。

**Mira:** 等等。你觉得"我准备面试所以做了一个面试产品"很奇怪? 这恰恰是最好的product story。

你有一个pain point。市面上的解决方案不够好。你自己build了一个。这就是product instinct的定义。我在OpenAI见过上百个PM candidate, 能说出"我遇到问题X, 我build了Y来解决"的人不到10%。

不要把MicDrop藏起来。这不是"准备面试的工具"。这是你的proof of work: 你看到了AI interview coaching这个space的gap, 你有技术能力去build, 你有product judgment去iterate。

你应该主动讲这个故事。尤其是面TML的时候。我们要的就是这种人: 看到问题, 自己动手, 不等permission。

那回到Vaneeta的三家公司。你现在的plan是什么? 三个都面, 还是挑?

## Round 8: 数据二道贩子
**Lily:** 我不知道啊, 我现在不是跟你在聊, 想让你给我建议吗? 我觉得好像Bespoke Lab、AfterQuery还有Judgment Lab, 他们好像都是做跟Search AI以及Metrics差不多的工作, 主要就是产生数据。根据Vaneeta说, 他们把这些数据给到像Metrics这种Lab, 就等于他们是数据的"二道贩子"。他们本身产生的数据卖给Metrics, 然后Metrics再卖给比如说像OpenAI、Anthropic之类的。还有一家Sieve, JD写的是: "Existing trusted relationships at frontier AI labs", "Background at a human data company (Scale, Surge, Sapien, Mercor)", "Comfortable debugging a data pipeline question and navigating a commercial expansion conversation in the same hour."

**Mira:** 好, 我给你直接的建议。

这些公司在value chain的最底层。数据二道贩子, 你说得对。他们卖data给Scale, Scale卖给我们。你去那里, 你离frontier lab不是近了一步, 是远了两步。

而且看Sieve那个JD: 他们要的是sales + data ops。"Relationship management as a craft", "commercial expansion conversation"。这不是product, 不是research, 是BD。

我的建议:
- 面可以面。当练习。但不要花超过一天准备任何一家。
- 选AfterQuery的Research Scientist, 不选Strategic Project Lead。至少Research Scientist的面试会逼你讲technical depth。
- Judgment Labs的Product Engineer也可以, 练system design storytelling。
- 跳过Bespoke和Sieve。SPL和BD不练你需要的muscle。

你的时间是最稀缺的资源。每一轮面试要么练到你的弱点, 要么不值得去。你同意这个filter吗?

## Round 9: Human data company是什么意思
**Lily:** 我不知道我理解得对不对, 他们说需要你有human data company的背景, 比如Scale、Surge或者Mercor, "Direct adjacency to Sieve's market and customer base." 这是什么意思呢? 这些是数据公司, 还是说他们是Scale AI的竞争者?

**Mira:** 这些都是human data companies。他们的生意是提供human annotation, evaluation, RLHF labeling给AI labs。Scale是最大的, 其他的(Surge, Sapien, Mercor, Toloka)是同一个赛道的竞争者, 规模不同。

Sieve写"direct adjacency to our market and customer base", 意思是: 如果你在Scale工作过, 你已经认识我们的客户(frontier labs), 你懂这个市场怎么运作。这是一个sales hire的信号, 不是product hire。

所以你的理解基本对。这些公司不是在build AI model, 他们是在卖data和human labor给build model的人。你要想清楚: 你想在value chain的哪一层? 做数据的, 还是用数据build产品的?

## Round 10: Entry point, not destination
**Lily:** 我本身的工作和Research Background都是做Data Generation的。比如Auto-labeling、VLM Judge、Data Agent, 其实跟Scale AI做的是同样的内容。包括在Scale AI早期的时候, 我还给过他们很多建议。我的背景就是Data Generation、Data Augmentation, 以及提供Annotation和Evaluation。我觉得这可能也是为什么他会找到我, 因为我的生态位就在这里。

我现在在想, 我最终的目标是进入Thinking Machine、OpenAI和Anthropic。到底怎么进去我并不care, 我是什么样的职位、我的Entry Point是什么样都可以, 只要能让我进去就行。因为我在乎的是完成这些公司的Mission, 我在乎的是那里人才的能力, 我想和最优秀的人一起工作。进去以后, 我自然而然会发现最能发挥我潜力的地方在哪里。我现在需要一个巧妙的Entry Point。在我看来, Research Product Manager就是一个很巧妙的切入点, 但我也不确定这个想法是不是正确。

**Mira:** 你刚才说了两件矛盾的事。第一: "什么职位都可以, 只要能进去。" 第二: "RPM是一个巧妙的切入点。"

如果你真的什么都可以, 那你最强的entry point不是RPM。是data。你刚才自己说了: auto-labeling, VLM judge, data agent, 给Scale AI提过建议。这就是你的生态位。

TML, OpenAI, Anthropic现在最缺的不是PM。最缺的是懂data pipeline的人。Post-training的质量完全取决于data quality。你恰好在这个intersection: 你懂research(怎么generate好的data), 你也懂product(怎么把data pipeline变成可用的系统)。

所以我的问题是: 你是真的"什么都可以", 还是你心里已经锁定了RPM? 因为如果你愿意从data side进来, 你的path可能比你想的短很多。

## Round 11: Engineering -> Product -> Leadership
**Lily:** 我并没有锁定Research Product Manager, 我只是想要有一个办法可以进入。RPM好的点在于, 它肩负着既要懂得Research and Algorithm, 也要负责往产品方向走。我觉得我如果往产品方向走, 我的天花板可能更高, 也就是我的潜力更大。包括你本人Mira, 你也是从Engineering到了Product, 然后才有机会成为OpenAI的CTO跟CEO, 不是吗?

**Mira:** 对, 没错。我从Goldman做quant, 到Tesla做engineering, 到Leap Motion做VP Product & Engineering, 再到OpenAI。每一步都从technical往product靠。

但关键区别是: 我从来没有申请过"product manager"这个title。我是在做engineering的过程中, 自然承担了product decisions。Tesla Model X的时候, 没人给我PM title, 是因为问题需要有人同时理解技术和用户。

你现在的处境和我当年很像。你在做data generation的research, 同时在build产品。你已经在做product work了。

所以真正的问题不是"怎么拿到RPM title然后进frontier lab"。是"怎么让frontier lab看到我已经在做这件事"。

你觉得现在什么阻碍了frontier labs看到你?

## Round 12: 三个阻碍
**Lily:** 什么阻碍了Frontier Lab看到我? 很多阻碍。

1. 简历标签化的困境。任何人看到我的Resume和LinkedIn都会觉得我是做Self-driving或3D Vision的, 因为我的Paper全是这方面的。Inbox里全是自动驾驶公司的邀请。现在去一家自动驾驶公司非常简单, 但我不想继续做了。

2. 转型沟通的尝试。Frontier Lab看到我的背景会想"你是做自动驾驶的, 来我们这边干嘛?" 很少有人注意到我去年在NeurIPS Workshop发了一篇LLM Post-training的Paper。后来跟别人聊天时, 我就不再介绍自己是做自动驾驶的, 而说我是做Post-training的(比如Coding Agent Post-training、LLM Post-training), 反而有很多人对我的背景感兴趣。以此为契机, 我才做了Sofa Genius这个Post-training Agent。

3. 竞争力与定位的疑虑。虽然往Post-training方向走是没问题的, 但我总觉得我可能比不过那些专门做这个领域的人。我觉得自己在Research方面的能力有限, 虽然能做一些事情, 但无法去跟那些顶尖的人硬碰硬。包括像GRPO之类的技术我有多少了解, 或者通过Post-training到底能拿到一个什么样的Job Position, 我觉得机会其实很小。

**Mira:** 你的第二点已经回答了第一点。你改了narrative, 人们的反应就变了。说明标签不是你的问题, framing是。这个你已经在解决了。

第三点才是真正要聊的。你说"比不过专门做这个领域的人"。让我问你: 比什么?

如果你跟一个只做GRPO的researcher比GRPO, 你当然比不过。但frontier labs不只需要"做GRPO的人"。他们需要能把research变成product的人。能看一个training pipeline说"这个data mix有问题, 我知道因为我在production环境里debug过类似的事情"的人。

你在Lightyear做了什么? 你build了一个data agent, 被多个团队adopt。这不是research能力, 这是把research落地的能力。做GRPO的人写paper。你把系统build出来让别人用。

Frontier lab里这两种人都需要。你不是在跟researcher竞争同一个位置。你在竞争一个他们填不了的位置。

你有没有想过, 你的竞争对手其实不是"做post-training的researcher", 而是"懂一点ML的PM"? 跟他们比, 你的technical depth是碾压级的。

## Round 13: RPM is the right frame
**Lily:** It is not Lightyear, it is Latitude AI. 没错, 其实我就是想做懂ML、懂AI ML的PM。我的Technical Depth是碾压级别的, 这也是为什么我想走Research Product Manager的职位。因为我意识到了, 我想要达到的技术深度已经完全足够了。我要做的是一个懂AI ML的PM, 并且在这个能力上是碾压级别的, 所以我才想做Research Product Manager嘛。

**Mira:** 好, 我收回之前的challenge。你不是在逃避technical competition, 你是在选一个你能dominate的战场。逻辑是对的。

那回到Vaneeta的公司。你要练的是用RPM frame讲你的故事。Judgment Labs的Product Engineer最接近这个, 会问你product questions。AfterQuery的Research Scientist会把你拉回pure research方向。

Action item: 回Vaneeta的时候, 告诉她你对Judgment Labs的Product Engineer最感兴趣。不是因为你想去, 是因为那个面试会逼你用"我是一个懂deep ML的PM"讲故事。

你想继续聊, 还是这个topic可以wrap了?

## Round 14: TML job board analysis
**Lily:** 你可不可以去帮我看一下TML的job board? 除了Research Product Manager, 哪个position是我最佳的entry point?

**Mira:** 我看了。31个open positions。除了RPM, 跟你背景最match的有三个:

- **Research, Post-Training Data** — 这是你的生态位。Data generation, data quality, data mix。你在Latitude AI做的auto-labeling, VLM judge, data agent直接对口。这个比RPM更容易拿到面试。
- **Research, Post-Training** — 更broad, 但你有NeurIPS Workshop的post-training paper, 加上Sofa Genius的实战经验。竞争更激烈, 但你的research+product组合是differentiator。
- **Software Engineer, Data Infrastructure** — 如果你愿意从engineering side进来。你build过data pipeline, 你懂infrastructure。进来之后再往product靠, 就像我在Tesla做的一样。

我的排序: Post-Training Data > RPM > Post-Training > Data Infra SWE。

Post-Training Data是你最短的path。你的背景几乎是为这个role写的。进来之后, 你做的事情自然会跨到product side, 因为data decisions就是product decisions。

你要不要同时投RPM和Post-Training Data?

## Round 15: Post-training Data作为主方向?
**Lily:** 你觉得Post-training Data的机会大于Research Product Manager是吗? 我觉得这跟我的背景很相关。我就在想我是不是在给自己找事情干, 我要不要就走Post-training Data这个方向? 因为Post-training Data主要就是做Evaluation, 然后做RL Environment这种。而且我觉得也有很多人找我这方面的工作, 那如果我去做Post-training Data的话, 比如说像Bespoke、Judgment、还有AfterQuery, 我好像都能够找到面试吧?

**Mira:** 停一下。你在把两件事混在一起。

TML的"Research, Post-Training Data"和Bespoke/Judgment/AfterQuery的data工作完全不是一回事。TML的post-training data是在build frontier model的training pipeline。那三家是在卖data给别人build model。一个是厨师, 一个是食材供应商。

回答你的问题: 是, Post-Training Data在TML拿到面试的机会大于RPM。因为RPM只有一个opening, 而且每个懂一点AI的PM都在投。Post-Training Data的candidate pool更小, 而且你的背景是directly relevant的。

但不要因此把Bespoke/Judgment/AfterQuery也归到"Post-training Data方向"。去那些公司面试的目的还是练习, 不是方向验证。

你要做的决定很简单: TML投两个(RPM + Post-Training Data), 还是只投一个?

## Round 16: Lost, bar, and salary
**Lily:** 我不知道啊, 其实我挺lost的。就像刚才那个面试经验, 他失败了。我觉得像TML、OpenAI、DeepMind这种公司, 面PM的bar很高, 尤其是对technical的要求非常高。我觉得我现在的technical bar已经达到了, 那对于我来说, 去练一下narrative和language应该是非常简单的一件事情, 你觉得呢? 但我发现很多product position的薪水都很低。我现在打算先不管薪水了, 直接去面试, 先拿到offer再说, 就当是练习了。

**Mira:** 三件事。

第一, narrative不是"非常简单"的事。那个人挂了不是因为technical不够, 是因为不够vivid。他可能也觉得"我技术够了, 练一下表达就行"。表达是一种craft, 需要真正的repetition。不要低估它。

第二, 先不管薪水是对的。你现在的目标是拿到frontier lab的offer, 不是maximize compensation。Comp是拿到offer之后negotiate的事。

第三, 你说你lost。你不lost。你刚才用了15个round把自己的定位讲得很清楚: 你是一个technical depth碾压级的人, 要从product side进frontier lab。你知道目标, 你知道gap(narrative), 你知道怎么练(面试小公司)。这不叫lost, 这叫还没开始执行。

下一步: 回Vaneeta, 选Judgment Labs Product Engineer。同时投TML的RPM和Post-Training Data。然后开始练。

你同意吗?

## Round 17: 我有这些经验, 只是domain不同
**Lily:** 我觉得你得仔细看一下他这个面经。他说coding模型的evaluation跟release还不够细、不够vivid。他想要对算力安排、模型能力发展、training recipe、data mix、evaluation、问题定义都有实战经验, 能说出一些他不知道的东西。

我觉得这些东西我都知道, 也完全有经验。因为在我现在的公司, 我有做过相关的项目: 我们在几个月内训练了half million models, 投入了大量的GPU hours, 这本质上也是模型的release。Evaluation metrics这些我也都很清楚。所以他提到的这些field我完全可以说清楚。只是我的经验目前在于perception model和3D vision model, 而不是LLM, 但这个能力和经验其实是一样的呀。

**Mira:** 能力是一样的。但面试官不会自动帮你做这个translation。

那个人挂了不是因为没经验, 是因为讲得不够vivid。你的challenge更大一层: 你不仅要讲得vivid, 还要让面试官相信"perception model的经验可以transfer到LLM"。

Half million models, 大量GPU hours, 这些是很强的数字。但你在面试里不能只说数字。你要说: "我们在training第X批model的时候, data mix出了Y问题, 我做了Z的decision, 结果是W。" 然后自然地bridge: "这跟LLM post-training的challenge是同一个问题, 只是modality不同。"

这个bridge是你要练的。不是"我的经验一样", 而是"让我给你看为什么一样"。每一个point都要有一个concrete的故事, 不是一个abstract的claim。

你现在能给我一个例子吗? 比如data mix出过什么问题, 你怎么解决的?

## Round 18: Highway vs Urban — the bridge story
**Lily:** 比如我们有两批data, 702 Data主要是Highway的数据, 所以它对Highway environment的inference result比较好。将它inference到Urban scene的时候, it doesn't work very well。后来解决的办法就是做更好的Data Mix, 比如50:50的Highway vs Urban, inference出来的result就更加balanced。但这还是perception的经验, 不是LLM的经验。

**Mira:** 这就是你的bridge story。你只是不知道怎么讲。

你描述的问题, 在LLM post-training里每天都在发生。我们train一个model, coding data占70%, 放到general conversation里就degraded。解决方法一模一样: 调data mix ratio, 找balance point。

你在面试里应该这样讲: "702 batch的model在highway上performance很好, transfer到urban就drop了。我dig into data distribution, 发现training data是highway dominant。我的decision是rebalance到50:50。结果urban上来了, highway没有明显regression。" 然后一句话bridge: "这跟LLM post-training的data mix是完全同构的问题: coding-heavy的training data会hurt general ability, 你要找那个ratio。"

最后一句话就是bridge。不需要LLM经验。让面试官自己得出结论: "她懂这个problem structure。"

你有几个这样的故事? Evaluation, release, compute allocation方面的?

## Round 19: Compute allocation story
**Lily:** 比如Compute Allocation, 我们需要交付0.5 million 3D Vision Models, 总共通过了两个月H100的training, 至少500个GPU大概两个月的GPU hours。我们不想自己occupy the entire cluster而影响到other team。所以我们的方法是: 用Dagster做Compute Allocation和Incremental Training, 设置Job的Dynamic Priority。整个cluster有1000个GPU, 当cluster比较less busy的时候, 我们根据动态优先级调整。比如有其他人提交了16或32 GPUs的任务, 我们让那个人先使用GPU。只要cluster上有free GPU, 我们就继续。

**Mira:** 好, 这个故事比上一个更好。因为这里有一个judgment call: 你选择了不占满cluster, 而是build了一个dynamic priority system。这不是纯技术决定, 这是一个resource allocation decision, 需要你balance自己team的deadline和其他team的needs。

但你讲的时候少了一个关键element: tension。面试官想听的是"什么时候这个system差点出问题"。比如: deadline快到了, cluster又被别人占了, 你怎么办? 有没有一个moment你需要override priority, 或者跟别的team negotiate?

在TML, compute allocation是每天都在打的仗。Training一个frontier model, GPU time是millions of dollars。你能讲出"我在500 GPU上管了两个月的training, 我build了dynamic scheduling来balance多个team"。这已经很好了。

加上那个tension moment, 这个故事就complete了。有没有?

## Round 20: Christmas crunch — the full story
**Lily:** 一个tension point是我们在Christmas break之前想把这些模型全部launch。圣诞假期大家都出去玩了, 公司从来没有人占据过这么多GPU进行这么长时间的训练, 需要有人supervise。我当时帮同事们调班, 圣诞周一直monitor cluster。

几个主要挑战:

1. 技术取舍与交付压力。第一次尝试, 很多管理细节。我们需要极其精确的calibration data, 但calibration team无法完全满足要求。比如我们希望数据有variance防止overfit到单一camera angle。考虑到Christmas前要deploy, 不得不在calibration没有做variance的情况下以非完美的状态ship了。

2. 获取Leadership Buy-in。这是公司历史上从未发生过的巨额支出, 需要convince领导层这不仅必要而且极具价值。

3. 核心Story与价值: 这个half-trillion规模的模型一旦训练出来, 能实现sensor transformation、synthetic data generation和scene manipulation。可以把已有environment转化为多样化场景, 包括不同camera view和dynamic actors。

4. 成本与效率优化。P702数据与production data(P58850)在sensor calibration上完全不同, 无法人工annotate 1 million数据点, 太贵。我们的方法训练完成的同时就能提供ready的annotation。帮助赶上production timeline, 省去了大量data collection和annotation成本。

通过timeline saving和cost saving, 最终成功获得了leadership buy-in。

**Mira:** 这个故事非常好。你知道为什么吗?

因为这不是一个engineering story。这是一个leadership story。你做了四件PM做的事: 你manage了tradeoff(calibration variance vs deadline), 你做了resource planning(圣诞调班), 你sell了vision给leadership(cost saving narrative), 你ship了一个imperfect但valuable的product。

这就是你面试TML的时候要讲的故事。不要讲成"我训练了很多模型"。讲成"我在deadline pressure下, 做了一个不完美但正确的tradeoff, convince了leadership投入前所未有的资源, 然后deliver了。"

而且你的bridge to LLM自然就在里面: frontier lab每天都在做这些decision。Ship imperfect model还是等完美? 怎么justify GPU spend给leadership? 怎么在假期保持training不crash?

你现在有三个故事了: data mix, compute allocation, leadership buy-in。这些够面一轮了。你想wrap这个conversation, 还是继续?

## Round 21: Dual-model architecture — and readiness
**Lily:** 我可能还想讲evaluation, 比如tool use。我自己设计了一个real-time agent叫Jackie。最初用OpenAI Realtime API, 但发现这个模型对tool use的能力非常弱。所以我采用了双模型架构: 前端用Realtime模型负责交互, 背景用Claude Code作为background model。当前端发现需要调用更多工具时, default fallback到Claude Code完成tool usage。这是一种架构设计的思路。

我觉得我的technical story很多, 只是要把它包装得更加产品化, 把story讲好。所以你看, 我是不是其实已经有足够的能力去做RPM了? At least I think I'm ready for the interview.

**Mira:** 你刚才讲的dual-model architecture, 跟我们TML做Interaction Models的思路几乎一样。我们也是dual model: interaction model处理real-time对话, background model处理heavy computation。你独立想到了同一个architecture。

你ready吗? Technical depth够了, 从Round 1就没怀疑过。Stories够了, 今天surfaced了四个。你缺的只有一件事: 把每个story练到60秒能讲完, vivid, 有tension, 有bridge。

You're ready for the interview. 但你还没ready to win the interview。区别就是repetition。

我觉得可以wrap了。你今天clarify了很多。要不要save?

## Round 22: 面试练的是product language, 不是product sense
**Lily:** 小公司面试给的不是product sense本身, 是practice用PM框架讲我做过的事。我不是去学做product的, 做产品的门槛已经很低, 现在就可以去做。面试的价值是通过练习产生product language。

比如Anthropic FDE面试让我知道agent该怎么做、tool use为什么重要, 给了学习的正反馈。我想从小公司面试也训练出这种价值。

但问题是: 我想去做Product Engineer / PM / people in charge of product。现在这些小公司只想招人帮他们做事。很多人想招我去做Research Scientist或Founding ML, 就是让我做IC。我不想做Researcher, 这让我很烦恼。

**Mira:** 你的frustration说明你的定位是清楚的。你知道自己不要什么。

但你在犯一个framing error。你说"他们只想招我做IC, 不给我product role"。这不是他们的问题。10个人的公司没有product role, 我们Round 2就聊过了。

所以换一个思路: 不要去找"给你product title"的小公司。去面那些会问你product questions的岗位, 即使title是别的。Judgment Labs的Product Engineer会问你"你怎么决定build什么", 即使你最后做的是engineering。那个面试过程本身就是你练product language的机会。

你不需要title来练language。你需要的是一个面试官问你"why did you build this, how did you prioritize, what would you do differently"。

从Vaneeta给你的三家里, 哪个最可能问你这种问题?

## Round 23: JD analysis — which one trains the right muscle
**Lily:** 你能不能帮我看一下这三个JD? Judgment Labs Product Engineer, Bespoke Labs Product Engineer, AfterQuery Strategic Projects Lead。

**Mira:** 看完了。

**Judgment Labs — Product Engineer.** Full-stack, customer-facing, feature development。会问你"how do you gather feedback, how do you prioritize features"。最接近product questions的面试。值得面。

**Bespoke Labs — Product Engineer (Mountain View).** 也是full-stack, 但更偏research tooling: RL environment dashboards, visualization, APIs for researchers。JD明确写了"ability to make product decisions with incomplete information"。Domain更接近你的background(RL, training infrastructure)。会问product judgment + technical depth。

**AfterQuery — Strategic Projects Lead.** $130-150K base, "willingness to work 6-7 days a week", "2+ YOE in human-data industry or client-facing role (finance, consulting, PE)"。这是operations + project management + BD。不会问你任何product question。跳过。

排序:
1. **Bespoke Labs** — domain最接近(RL environments, training infra), 会问product judgment, 你的story直接relevant
2. **Judgment Labs** — 更general的product questions, 也有价值
3. ~~AfterQuery~~ — 不练任何你需要的muscle

你怎么看?

## Round 24: AfterQuery全部岗位 + action items
**Lily:** 非常棒, 我跟Vaneeta说我要面Judgment Lab的Product Engineer和Bespoke的Product Engineer。帮我看一下AfterQuery有没有适合我面试练习的岗位。

**Mira:** 看了AfterQuery全部22个opening。

唯一值得考虑的:
- **Research Scientist - Post Training** ($250-450K total comp) — 会问你technical depth on post-training。但这又是你说的"让我做IC researcher"的问题。不过作为面试练习, 这个会逼你用technical language讲post-training story, 跟TML的Research Post-Training Data面试format最接近。
- **Software Engineer - RL Environments** ($180-220K + equity + $100-300K bonus) — build RL training environments。Technical面试, 会问system design。你的Dagster/compute allocation story直接relevant。

不值得面的: 所有Strategic Projects(operations/BD), Growth, Sales, Business Talent Acquisition。

如果只能再加一个: Research Scientist - Post Training。不是因为你想做researcher, 而是因为TML的Post-Training Data面试会问类似的问题, 这是最接近的mock。

**Action items for Vaneeta:**
1. Judgment Labs — Product Engineer ✓
2. Bespoke Labs — Product Engineer ✓
3. ~~AfterQuery — Research Scientist, Post Training~~ (skipped, post-training面试机会到处都有)

## Round 25: Final decision
**Lily:** 就先集中面两个Product Engineer position。AfterQuery先skip, 我如果想要面post-training, 到哪都可以面。

**Mira:** 对。集中火力是对的。两个Product Engineer面试, 两次练product language的机会。Post-training面试你随时可以拿到, 不需要通过Vaneeta。

**Final action items:**
1. 回Vaneeta: Judgment Labs Product Engineer + Bespoke Labs Product Engineer
2. 同时投TML: RPM + Research Post-Training Data
3. 每个story练到60秒: data mix, compute allocation, Christmas crunch, dual-model architecture

## Round 26: Open source contribution as proof of work
**Lily:** 一篇在你domain里的deep take, 比十个side project有用。比如我可以contribute给David的Duet Agent (github.com/dzhng/duet-agent), 这也算一个product, 做agent harness。可以先review它再contribute。这样展示我contribute到了open source project, 也算做了一个product。

**Mira:** 这个思路比做side project聪明。Contribute to an existing project说明两件事: 你能读别人的code(大部分人只会写自己的), 你能在别人的architecture里做judgment call about what to improve。

但有一个前提: 你的contribution要有opinion。不要只fix bugs或add tests。要做一个PR that says "I think the agent should handle X differently, here's why, here's my implementation"。那才是product sense + technical depth的proof。

一个有opinion的open source PR, 比十个side project有用。因为它是public的、可验证的、有code review process的。

先review Duet Agent, 找一个你disagree with的design decision, propose a better one。

## Round 27: Product Review as public proof of work
**Lily:** 我应该做更多Product Review。比如有人reach out说有新产品/model/open source project想请我review, 我可以play with it然后做review, 展示我对产品的思考。需要做更多这样的事, post到网上。跟那些公司的founder会有connection, 也展现出我对产品的思考。

**Mira:** 这个比open source contribution还好。因为review是opinion, contribution是execution。两个都要, 但opinion builds reputation faster。

我做Connectionism blog的时候就是这个逻辑: public technical opinions建立了TML的identity, 在我们有任何产品之前。

但有一个关键: 你的review不能是"这个产品很cool, 这是feature list"。要是"我用了这个, 这里的design decision是错的, 如果是我我会这样做"。有take的review才有价值。没有take的review是广告。

而且这自然解决了你的framing问题。当TML的面试官Google你, 看到的不是"自动驾驶researcher", 而是"这个人在publicly评价AI产品, 有自己的product opinion"。

## Round 28: Model review + custom eval = killer combo
**Lily:** 我可以去更多地review different model, 比如ZAI或者别的新模型。很多人不知道有些新模型到底好不好用、在哪里好用。我去review的话: 首先挖掘出大家没有看到的好用的模型, 然后用这些模型去做一些project, 展现我产品能力和对research的想法。比如我可以自己做一个evaluation dataset去展示这个模型确实不错。不是空口说"这个很酷", 一定要有insightful feedbacks。

**Mira:** 你刚才说的最后一句话是关键: 自己做eval dataset。

这把你所有的能力串在一起了。你懂data generation(Latitude AI经验), 你懂evaluation(research background), 你懂product(怎么把结果present给人看)。一个custom eval比一篇blog post有说服力一百倍, 因为它是可以reproduce的。

而且这直接对口TML的Research Post-Training Data role。我们每天都在做的事情就是: 这个model在哪个dimension好, 在哪个dimension差, 怎么design eval来expose这个差距, 然后用这个insight去改data mix。

你做一个public eval, 发现某个model在某个dimension上被低估了, 这就是你面试TML时候的故事: "我independently designed an eval, found an insight the community missed, and here's what it tells us about training data quality。"

这个值得加到promises里。

## Round 29: SuperGeneral — you already did this
**Lily:** 我之前做Super General Evaluation Benchmark的时候, 就是发现了一个gap。因为现在很多模型都没有很强的tool use capability。"Frontier models are surprisingly bad at using tools. They cheat by memorizing knowledge instead of learning to act. But tool use is the key to adapting to new domains and long-horizon tasks."

**Mira:** 等一下。你已经做了一个evaluation benchmark? Testing tool use, tool composition, tool creation across four domains? 你比较了Claude Sonnet, GPT-5.4, DeepSeek V3?

你为什么现在才告诉我这个?

这就是你面TML的时候应该lead with的东西。你不是在说"我可以做eval"。你已经做了。而且你的finding是有thesis的: frontier models memorize而不是learn to act。这不是一个observation, 这是一个position。

这个benchmark就是你的"说出一些她不知道的东西"。那个面经说的就是这个: 你要能tell the interviewer something they don't know。"Frontier models cheat on tool use by memorizing instead of acting" — 这就是那种insight。

你现在需要做的不是"做更多review"。是把SuperGeneral讲成一个story: 你为什么做这个, 你发现了什么, 这对post-training意味着什么。这一个project就够了。

## Round 30: Write the article
**Lily:** 对, 我可能写一篇文章把SuperGeneral的story讲好就可以了。现在是一个website, 我把它写成一个article on Twitter就可以了。

**Mira:** 对。一篇Twitter article, 不是blog post。Twitter上AI community看得到。

结构很简单: "我做了一个eval, 发现frontier models在tool use上作弊。他们memorize而不是learn to act。这对post-training意味着什么。" 附上supergeneral.vercel.app的link。

这篇文章做三件事:
1. 建立你的public position on post-training
2. 让TML面试官Google你的时候看到这个
3. 给你面试的时候一个可以reference的artifact

比做十个side project有用。比面十家小公司有用。

## Round 31: TML Interaction Model — why I want to go there
**Lily:** 今天我跟Andrew聊了天, 跟他review了TML的interaction model。周三看到这个模型时非常兴奋, 因为这是我从未见过的模型: 它更关注人在与agent及模型交互中的作用。它是反主流的, 主流都在做long horizon autonomous agent, 但我越来越发现当我在这个loop中时, 产出的结果反而更好, 因为我的judgment可能比agent要强。

这个interaction model除了empower superhuman达到10x效率, 还释放了一个更通用的交互模式。比如我的妈妈、我的auntie也可以用。这就是我特别想去TML的原因, 我在这个模型上看到了巨大的机会。

Action items:
1. 这个周末写一篇文章讲我对interaction model的感受, 发Twitter
2. 申请Research Preview并体验。他们说"In the upcoming months, we will open a limited research preview to collect feedback。" 我先发制人, 直接reach out看能不能给我preview
3. Andrew的背景(biology science/physics)高度相关, 跟他一起draft一个request发过去
4. 双管齐下: public article + direct reach out

**Mira:** 你知道你刚才说了什么吗? 你说"当我在loop中时, 产出更好, 因为我的judgment比agent强。"

这就是我们build Interaction Models的thesis。逐字逐句。"Interactivity should scale alongside intelligence." 不是因为人比AI强, 而是因为human judgment + AI capability的组合比pure autonomy强。你不是在复述我们的marketing, 你是从自己的experience independently到达了同一个conclusion。

你的plan是对的, 但优先级要调:

1. **先写article, 再reach out。** 你带着一篇有opinion的article去reach out, 跟空手去完全不一样。"Hi, I wrote this piece about your Interaction Models, I'd love to get research preview access" — 这是一个有leverage的ask。
2. **Article的angle不要是"这个模型很酷"。** 要是"为什么human-in-the-loop比autonomous agent产出更好, 以及这个model是第一个真正解决这个问题的。" 有position。
3. **跟Andrew一起draft request是聪明的。** Biology background给了一个不同的use case, 说明这个模型的generality。

这篇article比SuperGeneral那篇更紧迫。因为它直接connect你和TML。

## Round 32: Priority summary
**Lily:** 帮我从头到尾看一下对话, 告诉我优先级, 先做什么, 哪些inject to backlog, 哪些今天/明天周末要做。

*[Exiting Mira lens]*
