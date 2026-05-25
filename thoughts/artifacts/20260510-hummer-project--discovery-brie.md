# Hummer Project — Discussion

**Participants:** Lily + Jackie
**Started:** 2026-05-10 17:35 Sunday

## Promises
- [x] [0510-1] 登录 Paymentus 看有没有 usage history tab -- 有! Consumption History 页面，月度数据回溯到 2025-09
- [x] [0510-2] ~~确认灌溉 controller 牌子~~ -- 不相关。Controller 管浇灌时间，跟 leak detection 无关。Leak detection 靠水表 flow data。
- [x] [0510-3] ~~到 Tucson 后蓝牙扫描 Itron 100W+~~ -- 不可行，100W+ 没有 BLE
- [ ] [0510-5] 打电话时额外问：能否导出 100W+ 内部的 40 天 hourly log
- [x] [0510-4] ~~联系 Tucson Water~~ -- 已发邮件到 TWWebAcct1@tucsonaz.gov，问 API access + rollout schedule

---

## Round 1: 这次去 Tucson 能做什么？

**Lily:** 我想跟你聊一聊我们下一步应该干什么。你有什么想问我的问题吗？或者你对这个 project 有什么了解吗？

**Jackie:** 读了 brief 之后我有一个核心问题。你列的所有实时数据获取路径（RTL-SDR、Flume、Temetra API）都需要硬件或者等 Tucson Water 开放权限。但约束是这个周末 + 周一，纯软件，不买硬件。那这次能拿到的数据源其实只有两个：手动读表 + 月账单。你心里想的 MVP 是什么样的？是先把手动基线采集流程建好（每个 zone 的 GPM），加上账单数据的趋势追踪和异常告警？还是有别的数据入口我漏掉了？

## Round 2: 优先级框架 — free > permission > hardware | 三个验证项

**Lily:** 比如说如果我们需要跟 Tucson Water 开放权限，我们可以写 email 去找他，问问看能不能拿到 pilot license。这是比较优的选项，因为我们不想自己用 additional hardware，这样会让事情变得额外复杂。如果软件层面能做到，我们就用 software way to do it。根据优先级来看：1. 最优方案：不用通过任何申请就能达到目的；2. 其次方案：通过软件拿到 permission；3. 最次方案：需要额外的 additional hardware。

**Jackie:** 先想第一层，不用申请就能拿到数据的路径。三个值得验证的：(1) Paymentus billing portal 有些部署其实有 usage history tab，你登录过吗？(2) Itron 100W+ 可能支持本地蓝牙连接读取，你在表旁边试过蓝牙扫描吗？(3) 灌溉 app 的 API，大牌 controller（Rachio、Hunter、Rain Bird）都有公开 API，flow data 可能已经在那里了。你知道灌溉 controller 是什么牌子吗？

## Round 3: Paymentus 有 Consumption History

**Lily:** 找到了 Consumption History。

![Paymentus Consumption History](./hummer-consumption-history.png)

**Jackie:** Brief 里说 Paymentus 是 payments only，但实际上有月度用量数据。数据回溯到至少 2025 年 9 月。能看到明显的季节模式：冬天低（Dec 4 Ccf, Nov 5 Ccf），春天灌溉高峰（Mar 19 Ccf）。这是第一层"free path"的一个数据源。

关键问题：这个页面有没有 API 或者可以程序化抓取？如果 Paymentus 有 session cookie 能 scrape，这就是现成的月度异常检测数据源，不需要任何申请。

还剩两个待验证：灌溉 controller 牌子，蓝牙扫描。

## Round 5: 核心需求 -- 24 小时内发现 leak，不是月底验尸

**Lily:** 我们需要做到的不是等到月底结束之后才发现有 leaking problem。我们需要做到例如 hourly check，当有任何 leaking 的时候，最起码应该在 24 小时之内发现这件事情，而不是等到账单来了之后才察觉。这才是我们做这个 supervising system 的 selling point。

**Jackie:** 那这就回到了核心问题：怎么在不买硬件的情况下拿到 sub-daily 的数据。你的表是 Itron 100W+ AMI pilot meter，Tucson Water 那边已经在收 15 分钟间隔的数据了，只是还没给住户看。最直接的 permission path：(1) 打电话给 Tucson Water，告诉他们你是 pilot meter 住户，问能不能拿到 15-min interval data；(2) 问 Temetra API access。如果走通任何一条，MVP 就是每小时拉数据，跟 baseline 比，异常通过 Jackie 发告警。

## Round 6: Controller ≠ leak detection

**Lily:** 灌溉的 controller 是 control 什么时候应该浇灌，它跟 leaking 是完全不同的系统。Leaking 是指浇灌的时候出现了问题，我们怎么样 catch the problem，所以跟 controller 没有关系。

**Jackie:** 你说得对，我搞混了。Controller 管"什么时候浇"，leak detection 管"浇的时候有没有问题"。Leak detection 需要的是 flow data（水表数据），比如某个 zone 正常 5 GPM 但今天 12 GPM，说明有 leak。这只能从水表拿到，controller 看不到。

## Round 8: Pilot meter 信息需要验证

**Lily:** 你怎么知道我们是 PilotMeter？我们不是 PilotMeter，你在哪里看到这个信息？这是错误信息。我们应该去找他拿到 Pilot License，这不是我们现在已有的东西。

**Jackie:** 这来自你的 discovery brief 原文第 26 行："This is an AMI pilot meter (Tucson Water's pilot was 100 meters; theirs is one)"。但如果这条信息不准确，不应该当已确认事实。需要你确认。

## Round 9: Research -- Tucson Water AMI 项目实际情况

**Lily:** 你有 Tucson Water Pilot 的 email 或 link 吗？帮我找一下。

**Jackie:** 没有专门的 pilot 申请入口。Tucson Water 的 AMI 项目是 2025-12 跟 Itron 签约，2026-03-02 正式开工。不是 opt-in pilot，是全市分阶段部署 250,000 个表（2029 年前完成），初始阶段约 45,000 个。用 Itron Cellular 500W 模块（Uncle Rob 家的 100W+ 可能是更早装的）。Itron 模块本身有异常用量告警功能，但还没有面向住户的 portal。负责人 Silvia Amparano (Tucson Water Deputy Director)。联系方式：520-791-3242。Sources: Itron 新闻稿 (globenewswire 2025-12-09), Utility Partners 开工文章。

## Round 10: 100W+ vs 500W — 需要换表吗？

**Lily:** 我们这个表是 100W，但他们新的表是 500W。我们这个表比较旧，如果想要异常用量警告，就要装一个新的表，是不是？

**Jackie:** 不一定需要自己装。100W+ 是旧的通信模块，500W 是新的 AMI 模块。Tucson Water 的 AMI rollout 是免费给住户换的。关键问题是什么时候轮到你们。打电话最值得问的是 2845 E Mabel St 在哪个 phase。换了 500W 之后，Tucson Water 自动有 15 分钟粒度数据，等 customer portal 上线（大概 2027）就能看到。两条时间线：短期（这次去 Tucson）打电话问 schedule + 现场研究 100W+；中期（换表后）500W + Temetra API = Hummer 的真正数据源。

## Round 11: 行动计划

**Lily:** 等装新表可能要等很久，暂时不等了。计划：1. 给 Tucson Water 发邮件确认 rollout schedule，因为在 Tucson downtown 可能很快轮到。2. 确认现在是否可以直接通过蓝牙或无线电从现有设备获取信息。

**Jackie:** 查了 Itron 100W+ (FCC ID EWQ100WD) 的通信方式。蓝牙：没有，100W+ 没有 BLE。无线电：有，903-927 MHz ERT 协议，每 1-2 分钟广播，数据不加密。RTL-SDR + rtlamr 可以接收（有人用 `rtlamr -msgtype=scm+` 在 922 MHz 成功），但需要 $25-35 SDR dongle（hardware path）。重要发现：100W+ 内部存了 40 天的 hourly log，Tucson Water 可以用设备导出。打电话时可以问能不能导出这 40 天 hourly data。

## Round 12: Email draft to Tucson Water

**Lily:** 帮我起草一下 email，用英文写。

**Jackie:** Draft below.

---

**To:** TWWebAcct1@tucsonaz.gov
**Subject:** Hourly Usage Data Access — Account 1720707-3382, 2845 E Mabel St

Dear Tucson Water,

I'm writing regarding the water service at 2845 E Mabel St, Tucson, AZ 85716 (Account 1720707-3382). Our meter has an Itron 100W+ endpoint (Meter #231136268), and I have two questions:

1. **AMI rollout schedule** — I understand Tucson Water is deploying Itron Cellular 500W modules citywide through 2029. Could you let me know when our neighborhood is scheduled for the upgrade?

2. **Programmatic data access** — We're building a home water monitoring system to detect leaks early and reduce water waste. Is there an API or data feed we can use to programmatically access our meter's consumption data on an ongoing basis? We'd like to catch problems within hours, not discover them on next month's bill.

3. **Interim options** — If API access isn't available yet, is there any other way for us to access interval-level consumption data (e.g., hourly or 15-minute readings)?

We want to be good stewards of water and are happy to work with whatever data access options you can provide.

Thank you for your time.

Best regards,
Robert Carter Jr

## Round 13: 不需要手动 baseline

**Lily:** 为什么要手动去读每个 zone 的正常用量？如果能拿到水表的记录，不就知道正常用量了吗？

**Jackie:** 你说得对。如果能拿到水表历史数据，baseline 就在数据里了。我在想没数据的时候怎么凑合，但正确思路是先打通数据通道，baseline 自然就有。

## Round 14: RTL-SDR 方案详解

**Lily:** 你说要买一个 device？之前别人是怎么做的？

**Jackie:** Itron 100W+ 每 1-2 分钟在 900 MHz 频段广播用水数据，不加密，本来给抄表车用。RTL-SDR dongle（$25-35 USB 设备）+ 开源软件 rtlamr（bemasher/rtlamr）就能接收。命令 `rtlamr -centerfreq=922000000 -msgtype=scm+`，用 meter ID 过滤。数据每小时更新一次，对 leak detection 够用。Home Assistant 社区有人用 100W+ 成功了，但也有人报告没收到（可能跟固件版本有关）。这是唯一不需要 Tucson Water 配合就能拿到 sub-daily 数据的方法。$30，合法（FCC Part 15）。

Links:
- 社区教程: https://community.home-assistant.io/t/get-your-smart-electric-water-and-gas-meter-scm-readings-into-home-assistant-with-a-rtl-sdr/93707
- rtlamr GitHub: https://github.com/bemasher/rtlamr
- 100WD 兼容性 issue: https://github.com/bemasher/rtlamr/issues/299
- RTL-SDR dongle: https://www.amazon.com/NooElec-NESDR-Nano-Enclosure-R820T2-Based/dp/B073JZ8CC2

## Round 15: 给 family 的简单英文解释

**Lily:** 用英文简单解释一下，我可以分享给 family。大概说需要买什么设备。

**Jackie:** 简版：水表每几分钟通过无线电广播读数（不加密），本来给城市抄表车用。我们买一个 $25 的 USB radio receiver (RTL-SDR dongle) 插到小电脑上，就能接收同样的信号，拿到 hourly 用水数据。有了数据就能设自动告警：半夜有水在流、某个 zone 用量异常，马上通知，不用等下个月账单。需要买：RTL-SDR USB dongle (~$25) + 可能需要一个 Raspberry Pi (~$35) 24/7 运行。

## Round 16: 为什么不用 VM？

**Lily:** 为什么需要 radio receiver 和 Raspberry Pi 两个东西？为什么不放在 VM 上跑？

**Jackie:** Radio receiver 必须是物理设备，要在水表附近接收 900 MHz 信号，没办法虚拟化。但 Raspberry Pi 不一定要买，只要家里有任何一直开着的电脑就行，插上 USB dongle 即可。数据接收后的处理（异常检测、告警）可以跑在 VPS 上。架构：[水表] --radio--> [USB dongle + 现场电脑] --internet--> [VPS: 分析 + 告警 + Jackie]。真正要买的只有 RTL-SDR USB dongle ($25)。

## Round 17: ZigBee ≠ RTL-SDR

**Lily:** 这个 ZigBee dongle 能用吗？

**Jackie:** 不行。ZigBee 是智能家居协议（2.4 GHz），不能收水表信号。我们需要的是 RTL-SDR dongle（通用软件定义无线电接收器，能收 900 MHz）。搜 "RTL-SDR" 不是 "ZigBee"。推荐 NooElec NESDR Nano 3 (~$25)。

## Round 18: 找到在售的 RTL-SDR dongle

**Lily:** NooElec NESDR Nano 3 已经下架了。

**Jackie:** 找到替代品。推荐 RTL-SDR Blog V4 (~$30)，目前社区最主流，覆盖 900 MHz。
已验证在售链接：
- RTL-SDR Blog V3 + Dipole Antenna Kit ($47.95): https://www.amazon.com/dp/B0BMKB3L47
- NooElec RTL-SDR v5 Bundle + 3 Antennas ($51.95): https://www.amazon.com/dp/B01GDN1T4S

---

## Round 7: 下一步怎么拿到 flow rate

**Lily:** 我们的问题是怎么看到水表那边的 flow rate。根据之前的 research 以及你对这个问题的理解，下一步应该怎么做？

**Jackie:** 三层建议。Free path（这周末在 Tucson）：去水表旁搞清楚 LCD 的 "84F"/"101F" 是什么，Badger E-Series Ultrasonic 的 LCD 能显示当前 flow rate；手机蓝牙扫描 Itron 100W+。Permission path（周一工作日）：打 Tucson Water，你们是 100 个 pilot meter 之一，这是 leverage point，他们已经在收 15-min interval data，问能不能给住户 access；同时发 email 留书面记录。Hardware path（下次来）：RTL-SDR $30。最高优先级是那个电话。Pilot 用户身份意味着 Tucson Water 主动选了这个表测试 AMI，他们可能愿意让 pilot 用户参与，这是 2027 customer portal 上线前需要的 feedback。

---

## Round 4: Bill statement 里的关键数据

**Lily:** 这是一张 billing statement，看看有没有有用的信息。

![Bill statement PDF](./hummer-bill-statement.pdf)

**Jackie:** 最有价值的是 tiered rate structure。VOL 1 (0-7 Ccf) $2.32, VOL 2 (8-15) $4.25, VOL 3 (16-30) $8.56。那个月 19 Ccf，最后 4 Ccf 在 tier 3，光这 4 Ccf 就花了 $34.24。如果能控制在 15 以下，省很多。

其他有用数据：raw meter reads（register 428→447），固定费用约 $78/月，去年同期 0 Ccf（可能当时没住？）。

这给了 Hummer 一个具体的 value proposition：不只是 leak detection，而是 cost-aware usage alerts。"你已经进了贵的 tier，每多浇一个 zone 要花 $8.56/Ccf。"

---

## Discovery Brief

## 1. What I need to do

Build an at-home AI agent named **Hummer** for Uncle Rob and Auntie Yulan in Tucson. Hummingbird-inspired name (they like hummingbirds).

**Primary use case:** Water management
- Monitor water flow rate / usage
- Detect leaks before they show up on the bill
- Detect bill spikes before they happen, send notification/message
- Eventually: per-zone irrigation leak detection (current app only does on/off, no flow monitoring)
- Stretch: close the loop — auto-shut irrigation valve via existing app when leak confirmed

**Constraints / preferences:**
- Building this weekend + Monday in Tucson
- No additional hardware purchases this trip
- Software-only path preferred if possible

## 2. What information I have

**The meter (Rob & Yulan's house):**
- Body: Badger E-Series Ultrasonic G2, 5/8"×3/4", manufactured 07/2023
- Serial: 23113_268 (matches bill: METER # 231136268)
- Endpoint on top: Itron 100W+ (FCC ID EWQ100WD) — NOT Badger ORION, despite Badger meter body
- Display alternates between flow rate codes ("84F" / "101F")

**The utility:**
- Tucson Water, account 1720707-3382, service address 2845 E Mabel St, Tucson AZ 85716
- Currently mid-AMI rollout via Itron:
  - Spring 2026: 45,000 commercial meters
  - 2027–2029: residential rollout
  - Early 2027: customer portal launches
- Itron Cellular 500W modules going forward, 15-min interval cellular transmission
- Itron Temetra is the MDM backend
- Tucson Water billing portal (Paymentus) = payments only, no usage data
- Tucson Water permits non-invasive third-party monitoring devices on customer side (2021 policy)

**The bill (sample 04/01/26–05/01/26):**
- Current usage: 9 Ccf (6,732 gallons), last year same period: 0 Ccf
- 12-month bar chart on bill shows historical monthly usage
- Tiered rates: VOL 0–7 Ccf, VOL 8–15, VOL 16–30, VOL 31+
- Current charges $126.30, projected next read 06/01/26

**EyeOnWater (Badger BEACON portal):**
- Tried signing up with account 1720707-3382 + 85716 — rejected
- Tucson Water does not participate in EyeOnWater
- Not a path forward

**The irrigation system:**
- Has a connected app, controls valve on/off and per-zone watering volume
- Does NOT monitor flow rate or detect leaks
- Current manual baseline process: walk each zone, turn it on, read GPM from the meter
- No known leaks right now — good time to capture clean baselines

## 3. What devices I have

**At Rob & Yulan's:**
- The Badger meter + Itron 100W+ endpoint (broadcasts cellular to Itron/Tucson Water; possibly also 900 MHz bubble-up, unconfirmed)
- Existing irrigation app + controller (on/off + volume per zone)
- Their phones (for texting photos / receiving alerts)

**What I'd need to add (NOT this trip):**
- RTL-SDR dongle (~$30, NooElec NESDR Nano) — would let me decode Itron ERT directly
- OR Flume sensor on main line (~$200) — real-time GPM via documented API
- A small always-on compute host at the house (Pi, mini PC, or VPS)

## 4. What resources I have

**My existing infrastructure (reusable for Hummer):**
- **Jackie Chan**: custom AI agent on OpenClaw, accessible via Discord + dedicated phone number — alerting pipeline already wired
- **Obsidian vault** synced to GitHub (`github.com/lilyzhng/vault`) — shared memory schema pattern
- Claude Code CLI headless mode on Claude Max, connected to Discord bot
- Hetzner VPS as recommended hosting target
- Familiar with dynamic config loading pattern (no Docker rebuild cycles)

**External APIs / open source available:**
- **Itron Temetra REST API** — documented, JSON, `https://www.temetra.com/api/json/`
  - Endpoints: `/meter`, `/account`, `/meterauth` (by `meter.serial` + auth token)
  - White-label customer portal product exists (Meter.ie)
  - Access depends on Tucson Water enabling it for residential
- **bemasher/rtlamr** — canonical Itron ERT decoder (SCM, SCM+, IDM, R900, R900bcd) — needs SDR
- **allangood/rtlamr2mqtt** — Docker container + Home Assistant Add-On — needs SDR
- **TGSmartHome/home-assistant-rtl-meter** — drop-in HA configs — needs SDR
- Home Assistant officially documents this stack for Itron/Badger meters
- Tucson Water customer service: TWWebAcct1@tucsonaz.gov / 520-791-3242
- High Bill Investigation form (free utility service): tucsonaz.gov/water/high-bill

**Open questions to resolve:**
- Does Rob & Yulan's Itron 100W+ have local 900 MHz bubble-up enabled, or cellular-only?
- Will Tucson Water grant Temetra portal / API access to pilot AMI customers ahead of the 2027 launch?
- Can the irrigation app's API be reverse-engineered to read per-zone schedules and trigger valve shutoff?