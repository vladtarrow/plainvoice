import { describe, expect, test } from 'bun:test';
import { check } from '../src/engine';
import { findings, fixture, ids, pack, testRuleCases, type RuleCase } from './helpers';

const L = 'zh';

describe('zh fixtures', () => {
  test('the AI-style fixture scores low, with tells in several categories', () => {
    const r = check(fixture(L, 'ai.md'), pack(L));
    expect(r.score).toBeLessThan(40);
    expect(Object.values(r.byCategory).filter((n) => n > 0).length).toBeGreaterThanOrEqual(4);
  });

  test('the human fixture reads human', () => {
    const r = check(fixture(L, 'human.md'), pack(L));
    expect(r.score).toBeGreaterThanOrEqual(85);
    expect(r.findings.length).toBeLessThanOrEqual(1);
  });

  test('findings point at the right lines', () => {
    const f = findings(fixture(L, 'ai.md'), L);
    const at = (rule: string) => f.filter((x) => x.rule === rule).map((x) => x.line);
    expect(at('zh.formatting.heading-end-punct')).toEqual([1]);
    expect(at('zh.phrases.era-opener')).toEqual([3]);
    expect(at('zh.phrases.attention-marker')).toEqual([3]);
    expect(at('zh.structures.not-only-more')).toEqual([5]);
    expect(at('zh.formatting.emoji-bullets')).toEqual([7, 8, 9]);
    expect(at('zh.structures.first-second-last')).toEqual([11]);
    expect(at('zh.quotes.straight')).toEqual([11]);
    expect(at('zh.formatting.summary-heading')).toEqual([13]);
    expect(at('zh.phrases.chatbot-closer')).toEqual([15, 15, 15]);
  });
});

const CASES: RuleCase[] = [
  // phrases
  { rule: 'zh.phrases.era-opener', hit: '在当今数字化的时代，企业都在转型。', miss: '今天我们发布了 2.0 版。' },
  { rule: 'zh.phrases.era-opener', hit: '随着人工智能技术的不断发展，客服也变了。' },
  { rule: 'zh.phrases.background-frame', hit: '在疫情的背景下，门店关了。在降息的大背景下，房价没涨。', miss: '在疫情的背景下，门店关了三家。' },
  { rule: 'zh.phrases.attention-marker', hit: '值得注意的是，该接口每分钟最多调用 60 次。', miss: '该接口每分钟最多调用 60 次。' },
  { rule: 'zh.phrases.certainty-booster', hit: '毋庸置疑，远程办公提高了效率。', miss: '远程办公后，交付周期从 9 天缩到 7 天。' },
  { rule: 'zh.phrases.wrap-up', hit: '综上所述，这个方案可行。', miss: '这个方案可行。' },
  { rule: 'zh.phrases.crucial-role', hit: '缓存层在系统中扮演着至关重要的角色。', miss: '缓存层挡掉了八成的读请求。' },
  { rule: 'zh.phrases.crucial-role', hit: '数据在决策中发挥着不可替代的作用。' },
  { rule: 'zh.phrases.buzz-verbs', hit: '我们用 AI 赋能客服，助力企业成长。', miss: '我们打造了一个新团队。' },
  { rule: 'zh.phrases.buzz-nouns', hit: '找准抓手，形成闭环。', miss: '我们先从退款流程改起。' },
  { rule: 'zh.phrases.all-dimensions', hit: '对需求做了全方位的分析。', miss: '分析了购买频次和退货原因。' },
  { rule: 'zh.phrases.lets-together', hit: '让我们一起来看看安装步骤。', miss: '安装分三步。' },
  { rule: 'zh.phrases.chatbot-closer', hit: '以上就是报销流程，希望对你有所帮助。', miss: '报销单周五前交给财务。' },
  { rule: 'zh.phrases.chatbot-opener', hit: '好的，以下是为您整理的产品介绍。', miss: '产品介绍见下表。' },
  { rule: 'zh.phrases.chatbot-opener', hit: '作为一个 AI 语言模型，我无法上网。' },
  { rule: 'zh.phrases.inflated-milestone', hit: '新版本的发布开启了新篇章。', miss: '新版本把启动时间降到 1.5 秒。' },
  { rule: 'zh.phrases.stacked-intensifier', hit: '这一步非常非常关键。', miss: '这一步很关键。' },
  { rule: 'zh.phrases.future-closer', hit: '相信在不久的将来，这项技术会普及。', miss: '厂商计划明年第二季度量产。' },
  { rule: 'zh.phrases.connectors', hit: '此外，它便宜。此外，它快。与此同时，它稳定。', miss: '此外，它便宜。' },
  // structures
  { rule: 'zh.structures.not-x-but-y', hit: '这不是更新，而是重构。问题不在于钱，而在于人。', miss: '报错不是网络问题，而是证书过期。' },
  { rule: 'zh.structures.not-only-more', hit: '这不仅仅是一款笔记应用，更是你的第二大脑。', miss: '这款应用不仅免费，而且不用注册。' },
  { rule: 'zh.structures.first-second-last', hit: '首先，音质好。其次，续航长。最后，戴着舒服。', miss: '首先，打开设置。然后点击保存。' },
  { rule: 'zh.structures.jinxing', hit: '我们对反馈进行了整理，并进行分析。', miss: '比赛正在进行，第三轮还没开始。' },
  { rule: 'zh.structures.empty-verbs', hit: '新系统实现了效率的提升，也给予支持。', miss: '新系统让审批快了很多。' },
  { rule: 'zh.structures.passive-bei', hit: '这个功能被广泛使用，并被评为年度最佳。', miss: '我的钱包被偷了。' },
  { rule: 'zh.structures.yige-calque', hit: '我们提供一个更好的体验，这是一个很好的开始。', miss: '我们想让用户买东西更方便。' },
  { rule: 'zh.structures.dang-shihou', hit: '当你打开应用的时候，会看到提示。当你关闭的时候，数据会保存。', miss: '打开应用后会看到提示。' },
  { rule: 'zh.structures.zuowei-yige', hit: '作为一个热爱咖啡的人，我想说几句。', miss: '我只是旁观，作为一个外人不好多说。' },
  { rule: 'zh.structures.de-stack', hit: '这是我们公司的客户的隐私的数据的保护方案。', miss: '这份方案讲的是怎么保护客户隐私数据。' },
  { rule: 'zh.structures.stock-idioms', hit: '团队精益求精、追求卓越、砥砺前行。', miss: '团队精益求精，外壳改了六版。' },
  { rule: 'zh.structures.parallelism', hit: '我们倾听声音，我们回应期待，我们兑现承诺。', miss: '我们每周汇总一次意见，能改的下个版本就改。' },
  { rule: 'zh.structures.parallelism', hit: '这是一本有温度、有深度、有态度的杂志。' },
  { rule: 'zh.structures.rhetorical-qa', hit: '如何提高转化率？答案很简单，优化落地页。', miss: '要提高转化率，先改落地页。' },
  { rule: 'zh.structures.adjective-triad', hit: '我们的平台高效、便捷、安全。', miss: '支持 Windows、macOS 和 Linux。' },
  // rhythm
  { rule: 'zh.rhythm.paragraph-moral', hit: '续约率提高到 92%。这也充分说明，服务是关键。', miss: '续约率提高到 92%。' },
  { rule: 'zh.rhythm.three-points', hit: '这样做有三个好处。下面从三个方面说。', miss: '这样做有三个好处。' },
  // punctuation
  { rule: 'zh.punctuation.halfwidth', hit: '截止时间:周五,逾期不候.', miss: '截止时间：周五，逾期不候。' },
  { rule: 'zh.punctuation.halfwidth-parens', hit: '请在三天内(含周末)完成。', miss: '调用 f(x) 即可。' },
  { rule: 'zh.punctuation.ellipsis', hit: '我们还要考虑预算、人手、时间...', miss: '我们还要考虑预算、人手、时间……' },
  { rule: 'zh.punctuation.ellipsis', hit: '我想想。。。还是算了。' },
  { rule: 'zh.punctuation.space-before-fullwidth', hit: '我们重写了前端 ，性能提升了。', miss: '我们重写了前端，性能提升了。' },
  { rule: 'zh.punctuation.space-before-fullwidth', hit: '版本号是 2.0 。', miss: '- **快**：启动只要一秒' },
  { rule: 'zh.punctuation.latin-spacing', hit: '我们用 React 重写了前端，又用 Vue 写了后台，最后用Python写脚本。', miss: '我们用 React 重写了前端，用 Vue 写了后台。' },
  { rule: 'zh.punctuation.serial-comma', hit: '支持 Windows、macOS、和 Linux。', miss: '支持 Windows、macOS 和 Linux。' },
  { rule: 'zh.punctuation.colon-reveal', hit: '原因很简单：缓存失效了。答案就是：重启。', miss: '原因是缓存失效了。' },
  { rule: 'zh.punctuation.book-title-misuse', hit: '欢迎报名《春季产品训练营》。', miss: '这条规定写在《数据安全法》里。' },
  // register
  { rule: 'zh.register.ni-nin', hit: '您好，您的退款已提交，你的账户会收到通知。', miss: '您好，您的退款已提交。' },
  { rule: 'zh.register.xiaohongshu', hit: '家人们谁懂啊，这个保温杯绝绝子。', miss: '这个保温杯能保温 12 个小时。' },
  { rule: 'zh.register.officialese', hit: '项目组高度重视反馈，稳步推进优化。', miss: '项目组每周看一次反馈。' },
  { rule: 'zh.register.hype', hit: '这是一款颠覆性的产品。', miss: '这款路由器能覆盖 150 平方米。' },
  { rule: 'zh.register.servile', hit: '感谢您的耐心等待，对于给您带来的不便，我们深表歉意。', miss: '抱歉让您久等了。' },
  { rule: 'zh.register.hedge-stack', hit: '这种方法在一定程度上或许能改善。', miss: '这种方法可能有改善。' },
  { rule: 'zh.register.preachy', hit: '这提醒我们，每个人都应该早睡。', miss: '我后来每天 11 点前睡。' },
  // quotes
  { rule: 'zh.quotes.straight', hit: '在弹窗中点击"保存"即可。', miss: '在弹窗中点击“保存”即可。' },
  { rule: 'zh.quotes.curly-vs-corner', hit: '他说「好」，她说“行”，我说“走”。', miss: '他说“好”，她说“行”。' },
  { rule: 'zh.quotes.curly-vs-corner', hit: '他說“好”。', miss: '他說「好」。', variant: 'zh-TW' },
  { rule: 'zh.quotes.nested', hit: '他说：“这个方案“基本可行”。”', miss: '他说：“这个方案‘基本可行’。”' },
  { rule: 'zh.quotes.emphasis', hit: '我们提供“一站式”“全流程”服务，坚持“用户第一”“品质至上”。', miss: '我们提供“一站式”服务。' },
  { rule: 'zh.quotes.period-outside', hit: '经理说：“下周上线”。', miss: '经理说：“下周上线。”' },
  // variants
  { rule: 'zh.variants.script-mix', hit: '這个版本修复了登錄问題。', miss: '这个版本修复了问题。' },
  { rule: 'zh.variants.script-mix', hit: '这个版本修复了问题。', miss: '這個版本修復了問題。', variant: 'zh-TW' },
  { rule: 'zh.variants.cn-tw-vocabulary', hit: '请在默认设置中关闭视频播放，再用滑鼠点击。', miss: '请在默认设置中关闭视频播放。' },
  { rule: 'zh.variants.cn-tw-vocabulary', hit: '請在默認設定中關閉影片。', miss: '請在預設設定中關閉影片。', variant: 'zh-TW' },
  { rule: 'zh.variants.conversion-errors', hit: '理發店今天麵向會員開放。', miss: '理髮店今天面向會員開放。' },
  { rule: 'zh.variants.tw-hk-glyphs', hit: '我們在店裡見面，再到店裏取貨，裏面很擠。', miss: '我們在店裡見面。' },
  { rule: 'zh.variants.tw-hk-glyphs', hit: '我們在店裡見面。', miss: '我們在店裏見面。', variant: 'zh-HK' },
  { rule: 'zh.variants.cantonese-in-formal', hit: '我哋已經上載咗，冇問題。', miss: '我們已將檔案上載至網絡。' },
  // formatting
  { rule: 'zh.formatting.summary-heading', hit: '## 总结\n\n本文介绍了三种方法。', miss: '## 结果\n\n三种方法都试过了。' },
  { rule: 'zh.formatting.heading-end-punct', hit: '# 我们的新功能来了！', miss: '# 我们的新功能' },
  { rule: 'zh.formatting.colon-subtitle-heading', hit: '# 效率革命：AI 时代的工作方式重塑', miss: '# 我们怎样用 AI 写周报' },
];

describe('zh rules', () => {
  testRuleCases(L, CASES);
});

describe('zh built-in checks', () => {
  test('uniform sentence lengths', () => {
    const t = '该工具支持多种文件格式的导入。该工具提供丰富的模板供人选择。该平台可以一键导出各类文档。用户能够随时查看历史版本。';
    expect(ids(t, L)).toContain('zh.rhythm.uniform-sentences');
    expect(ids('坏了。我们花了整个周二下午才查出来，原来是升级时一个配置项被悄悄改掉了。修好了。补丁在 2.3.1 里。', L)).not.toContain('zh.rhythm.uniform-sentences');
  });
  test('repeated openers use the first two Han characters', () => {
    expect(ids('我们计划。我们开发。我们上线。然后休息。', L)).toContain('zh.rhythm.repeated-openers');
    expect(ids('我计划。我们开发。他们上线。然后休息。', L)).not.toContain('zh.rhythm.repeated-openers');
  });
  test('connector chains', () => {
    expect(ids('此外，它很慢。然而，它便宜。因此，我们留下了。那是五月。', L)).toContain('zh.rhythm.connector-chain');
    expect(ids('它很慢。但它便宜，我们就留下了。那是五月。', L)).not.toContain('zh.rhythm.connector-chain');
  });
  test('dash habit', () => {
    expect(ids('它能用——大体上。旧接口——就是那个——很慢。修复——很快。', L)).toContain('zh.punctuation.dash-habit');
    expect(ids('它能用——大体上。', L)).not.toContain('zh.punctuation.dash-habit');
  });
  test('exclamations', () => {
    expect(ids('太棒了！真好！哇！完成。', L)).toContain('zh.punctuation.exclamations');
    expect(ids('太棒了！完成。', L)).not.toContain('zh.punctuation.exclamations');
  });
  test('bold sprinkled through prose', () => {
    expect(ids('一款 **快速**、**便宜**、**简单** 又 **安全** 的工具。', L)).toContain('zh.formatting.bold-sprinkle');
  });
  test('bold-lead lists', () => {
    expect(ids('- **快**：启动一秒\n- **稳**：一月不重启\n- **省**：内存不到百兆', L)).toContain('zh.formatting.bold-lead-list');
  });
  test('emoji bullets', () => {
    expect(ids('- 🚀 更快\n- ✅ 更稳', L)).toContain('zh.formatting.emoji-bullets');
    expect(ids('- 更快\n- 更稳', L)).not.toContain('zh.formatting.emoji-bullets');
  });
});

describe('zh variants', () => {
  test('zh-TW and zh-HK expect 「」; zh-CN expects “”', () => {
    expect(ids('他說「好」。', L, 'zh-CN')).toContain('zh.quotes.curly-vs-corner');
    expect(ids('他說“好”。', L, 'zh-HK')).toContain('zh.quotes.curly-vs-corner');
    expect(ids('他說「好」。', L, 'zh-HK')).not.toContain('zh.quotes.curly-vs-corner');
  });
  test('zh-CN flags traditional characters, zh-TW flags simplified ones', () => {
    expect(ids('這個版本修復了問題。', L, 'zh-CN')).toContain('zh.variants.script-mix');
    expect(ids('这个版本修复了问题。', L, 'zh-CN')).not.toContain('zh.variants.script-mix');
  });
  test('mainland vocabulary is flagged for zh-TW but not for zh-HK', () => {
    expect(ids('請用軟件打印。', L, 'zh-TW')).toContain('zh.variants.cn-tw-vocabulary');
    expect(ids('請用軟件打印，再看資訊。', L, 'zh-HK')).not.toContain('zh.variants.cn-tw-vocabulary');
  });
  test('Taiwan vocabulary is flagged for zh-CN', () => {
    expect(ids('点击滑鼠右键，打开预设设定。', L, 'zh-CN')).toContain('zh.variants.cn-tw-vocabulary');
  });
});
