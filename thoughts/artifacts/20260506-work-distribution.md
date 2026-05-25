# Work Distribution - 2026-05-06

**Participants:** Lily + Bill
**Topic:** Discussing work distribution
**Started:** 2026-05-06 12:49 Wednesday

## Promises
- [ ] [0506-1] Write README for PAD team (Hong) on traffic light flow
- [ ] [0506-2] Follow up with Marius on mapping dataset
- [ ] [0506-3] 1:1 with Akash: propose he picks up LLL hands-on work

---

## Round 1: Three workstreams, too much visibility
**Lily:** 现在我身上有三个 main work stream: LLL (Lane Line Auto Labeling), Map Based Satellite Image Segmentation, 和 Alpha. 我觉得太多了，毕竟不打算在这个公司待太久，不想太出风头。想把一些工作分出去，比如 MSM.

我现在算是 Team Lead，大家都找我做 PR review，问项目方向。比较烦的是需要 guide 他们，但好在不需要太多 hands-on work.

问题是 Akash，他是 staff，技术能力不太行，反而喜欢做 people management. 他想 support 我做 PR review，但我更希望他做 hands-on work. 原来跟我做 LLL 的 Yukai 休假了，我们 short-handed，想让 Akash 接手一部分 Lane Line 工作，但他似乎不太愿意.

今天 1:1 我会跟他梳理我手头的事：
1. 我在做 spline fitting，准备 PR landing
2. PAD team lead Hong request 增加 traffic light 功能，我要写个 README 让他 follow
3. Mapping work behind schedule，dataset 还没拿到，Marius 还没做完，需要再跟进

**Bill:** 你的策略方向很清楚: 减少 visibility, 把工作往外推, 保持 lead 的 influence 但不做太多 hands-on. 这个节奏对你现阶段很合理.

Akash 的情况有点微妙. 他是 staff 但偏 people management, 你需要他做 IC work. 今天 1:1 的关键不是"请你帮忙", 而是 frame 成"这是 staff 该 own 的 scope". 具体建议:

1. **LLL delegation to Akash:** 不要说"我忙不过来, 你能帮忙吗", 而是说"Yukai 休假, LLL 这块需要一个 staff-level owner 来 drive spline fitting 的后续工作和 review". 把它包装成 ownership, 不是 favor.

2. **MSM 的 offload:** 这个 behind schedule 不是你的问题, 是 data dependency. 跟进 Marius 一次之后, 考虑把 ongoing tracking 也交给 Akash 或者另一个人. "你来 own 跟 Marius 的 data readiness tracking" 这种.

3. **ALFA Traffic light README:** 这个写完就 hand off, 不要变成你 ongoing support PAD 的入口. README 写清楚, 让 Hong 自己跑.

一个问题: Akash 不愿意做 hands-on, 你觉得他是能力不够怕露短, 还是单纯觉得 people management 才是他的 career path?

## Round 2: Akash wants the easy path
**Lily:** 不是能力问题. 本来 LLL 就应该他负责, 但他更倾向做轻松的工作. 他认为 people management 是他的 career path, 但他职级是 Staff, 理应承担更多 technical work, 只是主观上不愿意.

**Bill:** 这就很清楚了. 他不是"不能", 是"不想". 这其实让你的 1:1 更简单, 因为你不需要 coach 他的技术能力, 你需要 reset expectations.

关键点: 你不需要改变他的 career aspiration. 你需要让他明白, 作为 Staff, technical contribution 不是 optional, 是 baseline. People management 可以是他的 long-term direction, 但现在团队 short-handed, 他的 Staff title 意味着他需要 step up on IC work.

今天 1:1 的 framing 建议:

1. **先铺背景:** "Yukai 休假, 我们 LLL 这边 short-handed, 我需要你 pick up 一些 hands-on work." 不是 request, 是 statement of need.

2. **给他一个具体的 scope:** 不要说"帮我做点 LLL 的事", 而是给他一个明确的 deliverable. 比如 spline fitting 之后的下一个 milestone, 让他 own 从头到尾.

3. **如果他推回来:** 你可以直接说 "As a staff engineer, I expect you to be able to context-switch into hands-on work when the team needs it. This is one of those moments." 不需要 aggressive, 但要 firm.

你打算在 1:1 里先聊工作梳理, 还是直接切入 Akash 的 role?

## Round 3: A week with no progress on geometry association
**Lily:** 上周已经跟他说了, 需要他 own geometry association work. 让他 land Yukai 没 land 的 PR. 一周了, 还没 land. 要么忘了, 要么不想做.

**Bill:** 一周没动, 这已经不是 "忘了" 的问题了. 一个 Staff 被 assign 了一个具体的 PR to land, 一周没做, 这就是 passive resistance. 他在用拖延来表达 "我不想做这个".

这给了你今天 1:1 一个很好的 opening. 不要绕弯子, 直接 address:

"上周我们聊过 geometry association, 你 own landing Yukai 的 PR. 一周了, status 是什么?" 让他自己解释. 不管他说忘了还是别的原因, 你的 follow-up 是: "这个 PR 需要本周 land. 什么 blocking 你?"

这比讲道理有用. 你不是在 debate 他该不该做 IC work, 你是在 follow up 一个已经 assigned 的 deliverable. 他已经 agree 了, 只是没执行. 这让 conversation 从 "你愿不愿意" 变成 "你答应了但没做, 为什么".

如果他今天又给模糊回答, 你可能需要考虑: 要不要 escalate 给你的 manager, 还是再给他一次机会 with a hard deadline?

## Round 4: Manager on parental leave, Akash filling the gap
**Lily:** 问题是 manager on parental leave, Akash 在 play the role of manager. 所以他的 responsibility 变 blurry 了. 他觉得既然在代理 manager, 就应该做 management work, 不需要做 hands-on work.

**Bill:** 这就是 root cause 了. Manager 不在, Akash 把 "acting manager" 当成了全职身份, 而不是临时帽子. 他在用这个真空期 redefine 自己的 role.

这让情况更棘手, 因为你没有上级可以 escalate, 而 Akash 认为他就是那个上级. 但反过来想, 这也意味着你们俩现在是 peer relationship, 不是 report relationship. 他不是你的 manager, 他是在 cover manager 的一部分职责.

你需要在 1:1 里把这条线画清楚:

1. **Acting manager ≠ full-time manager.** 他代理的是 people process (1:1s, approvals, admin), 不是说他的 IC responsibility 就消失了. Manager on leave 不意味着团队少了一个 IC contributor.

2. **用团队 capacity 说话.** "我们现在 Yukai OOO, manager on leave, 团队实际能 write code 的人就你和我. 如果你只做 management, 那 IC work 全压在我一个人身上, 这不 sustainable."

3. **不要挑战他的 acting manager 身份.** 这会触发 defensive reaction. 相反, acknowledge 他在 cover management, 然后加一句: "but we still need your IC contribution, especially with Yukai out."

说白了, 他想趁 manager 不在把自己 position 成 manager, 但他的 title 是 Staff Engineer, 不是 Engineering Manager. 你不需要说破这一点, 但你的 framing 要让他无法用 "我在做 management" 来 dodge IC work.

你觉得他会怎么 react? 会直接推回来, 还是表面答应又拖?

## Round 5: The play - show capacity, then re-align
**Lily:** 我就跟他说我现在非常 occupied, 不可能再做任何其他工作. 然后 re-align: 上周你说要 land 的 PR, we need to do it this week to unblock other workstreams. Is there anything blocking you?

**Bill:** 这个 play 很好. 两步走: 先建立事实 (我已经满了), 再 follow up 具体 deliverable (你答应的 PR). 这样他没有空间说 "你来做吧" 或者 "我们以后再说".

而且 "is there anything blocking you" 这个问法很聪明. 它不是在问 "你愿不愿意做", 而是假设他会做, 只是在问有没有 blocker. 如果他说没有 blocker, 那就是 commit 了本周 land. 如果他说有 blocker, 你可以帮他 unblock, 但 ownership 还是他的.

一个小建议: 当你列你的 workload 时, 要具体. 不要只说 "我很忙", 而是说 "我这周要 land spline fitting, 写 traffic light README for PAD, 还要 follow up mapping dataset with Marius. 这些已经把我的 bandwidth 占满了." 具体的列表比抽象的 "很忙" 更有说服力, 也让他看到你不是在推脱, 是真的每一块都有 deliverable.

你准备好了, 这个 approach 很 solid. 还有什么想 rehearse 的吗?

