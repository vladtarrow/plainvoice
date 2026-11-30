import { cjk } from '../text';
import type { LanguagePack } from '../types';

/**
 * Chinese. Catalogue: skills/plainvoice-zh/tells.md.
 * Weights: 3 = near-certain machine habit, 2 = clear tell, 1 = weak alone (often with minCount).
 * Patterns use cjk() (no word boundaries); hand-written regexes use \p{Script=Han}.
 */

const HAN = '\\p{Script=Han}';

/** Characters that exist only in simplified script, and their traditional counterparts. */
const SIMPLIFIED = '这们个说时为对发会来过还进没现开关见问题间学长东车门马书区应经边结数据软网络视频认设读请样传让给钱';
const TRADITIONAL = '這們個說時為對發會來過還進沒現開關見問題間學長東車門馬書區應經邊結數據軟網絡視頻認設讀請樣傳讓給錢';

/** Adjectives that machine copy strings together in threes. */
const ADJ = '(?:高效|便捷|安全|专业|可靠|贴心|简单|易用|强大|智能|稳定|灵活|快速|舒适|极致|优质|全面|精准|实用|美观)';

const zh: LanguagePack = {
  code: 'zh',
  name: '中文',
  englishName: 'Chinese',
  variants: ['zh-CN', 'zh-SG', 'zh-TW', 'zh-HK', 'zh-MO'],
  units: 'cjk',
  detect: {
    stopwords: ['的', '了', '是', '在', '和', '有', '就', '不', '都', '这', '也', '你', '我们', '他们', '一个'],
    hints: /[的了是在和]/u,
  },
  rules: [
    // ── phrases ──────────────────────────────────────────────────────────────
    {
      id: 'zh.phrases.era-opener',
      category: 'phrases',
      weight: 3,
      message: '时代式开头“{match}”只交代人人都知道的背景；直接从具体事实或问题写起。',
      patterns: [
        cjk([
          '在当今…时代', '在当今…社会', '在这个…的时代', '当今社会', '随着…的不断发展', '随着…的快速发展', '随着…的飞速发展',
          '随着…的日益普及', '随着…日新月异', '在…飞速发展的今天', '在…日益发展的今天',
        ]),
      ],
    },
    {
      id: 'zh.phrases.background-frame',
      category: 'phrases',
      weight: 1,
      minCount: 2,
      message: '“{match}”这类背景框架用多了显得空泛；背景真有用，就用一个事实交代。',
      patterns: [cjk(['在…的大背景下', '在…的背景下', '近年来，随着', '近年来随着'])],
    },
    {
      id: 'zh.phrases.attention-marker',
      category: 'phrases',
      weight: 3,
      message: '“{match}”只是在提醒“下面很重要”，没有信息量；删掉，直接说那句话。',
      patterns: [cjk(['值得注意的是', '需要指出的是', '值得一提的是', '需要强调的是', '值得关注的是', '不难发现', '需要注意的是'])],
    },
    {
      id: 'zh.phrases.certainty-booster',
      category: 'phrases',
      weight: 2,
      message: '“{match}”用语气代替论证；删掉加强词，让依据自己说话。',
      patterns: [cjk(['毋庸置疑', '不可否认', '显而易见', '毫无疑问', '众所周知', '不言而喻'])],
    },
    {
      id: 'zh.phrases.wrap-up',
      category: 'phrases',
      weight: 2,
      message: '总结式收尾“{match}”往往只是把前文再说一遍；短文直接删，长文写新的结论或下一步。',
      patterns: [cjk(['总而言之', '综上所述', '总的来说', '归根结底', '一言以蔽之', '总结一下'])],
    },
    {
      id: 'zh.phrases.crucial-role',
      category: 'phrases',
      weight: 3,
      message: '“{match}”说了重要却没说做了什么；写出它具体起什么作用、影响多大。',
      patterns: [
        /扮演(?:着|了)?[^。！？\n]{0,12}?(?:重要|关键|核心|至关重要|不可或缺|举足轻重)[^。！？\n]{0,4}?角色/u,
        /发挥(?:着|了)?[^。！？\n]{0,8}?(?:重要|关键|不可替代|核心|巨大|积极)的?作用/u,
        cjk(['起到了至关重要的作用', '举足轻重的地位', '不可或缺的一部分', '具有重要意义', '具有深远意义']),
      ],
    },
    {
      id: 'zh.phrases.buzz-verbs',
      category: 'phrases',
      weight: 2,
      minCount: 2,
      message: '黑话动词“{match}”听着响，动作却看不清；换成具体动作，比如做、建、帮……做到。',
      patterns: [cjk(['赋能', '助力', '深耕', '打造', '沉淀'])],
    },
    {
      id: 'zh.phrases.buzz-nouns',
      category: 'phrases',
      weight: 2,
      minCount: 2,
      message: '黑话名词“{match}”把具体的事抽象掉了；说回原意，比如切入点、做完、细到哪一步。',
      patterns: [cjk(['抓手', '闭环', '赛道', '底层逻辑', '颗粒度', '护城河', '方法论', '组合拳', '顶层设计'])],
    },
    {
      id: 'zh.phrases.all-dimensions',
      category: 'phrases',
      weight: 2,
      message: '“{match}”修饰什么都行，等于什么也没说；列出实际涉及的方面，列不出就删。',
      patterns: [cjk(['全方位', '多维度', '全链路', '深层次', '多层次', '全流程'])],
    },
    {
      id: 'zh.phrases.lets-together',
      category: 'phrases',
      weight: 2,
      message: '“{match}”像主持人串场；删掉，直接进入下一部分。',
      patterns: [cjk(['让我们一起', '一起来看看', '让我们来看看', '接下来让我们', '下面我们就来', '让我们共同', '一起来探索'])],
    },
    {
      id: 'zh.phrases.chatbot-closer',
      category: 'phrases',
      weight: 3,
      message: '“{match}”是对话窗口的客套，搬进文章就露馅；删掉，或写明具体的联系方式和时间。',
      patterns: [
        cjk([
          '希望对你有所帮助', '希望对您有所帮助', '希望对你有帮助', '希望对您有帮助', '希望以上内容', '如有任何问题', '如果你还有其他问题',
          '如果您还有其他问题', '欢迎随时', '随时告诉我',
        ]),
      ],
    },
    {
      id: 'zh.phrases.chatbot-opener',
      category: 'phrases',
      weight: 3,
      message: '“{match}”是模型回答提问的开场白；整句删掉，从正文第一句开始。',
      patterns: [
        cjk(['好的，以下是', '当然可以！', '这是一个很好的问题', '这是一个非常好的问题', '以下是为您', '以下是为你', '以下是我为你']),
        /作为一(?:个|款)\s?AI|作为\s?AI\s?语言模型/u,
      ],
    },
    {
      id: 'zh.phrases.inflated-milestone',
      category: 'phrases',
      weight: 2,
      message: '“{match}”把普通进展写成了历史事件；写事实本身，让读者判断分量。',
      patterns: [cjk(['意义深远', '令人瞩目', '新篇章', '迈上新台阶', '注入新动能', '注入新的活力', '里程碑式', '迈向新高度'])],
    },
    {
      id: 'zh.phrases.stacked-intensifier',
      category: 'phrases',
      weight: 2,
      message: '程度词叠加“{match}”，什么都不突出；留最准的一个，或用数字说明程度。',
      patterns: [cjk(['非常至关重要', '十分至关重要', '极其至关重要', '非常非常', '真正意义上', '无比重要'])],
    },
    {
      id: 'zh.phrases.future-closer',
      category: 'phrases',
      weight: 2,
      message: '展望式结尾“{match}”放在哪篇文章末尾都成立；停在最后一个有信息的句子上。',
      patterns: [cjk(['未来可期', '让我们拭目以待', '相信在不久的将来', '必将迎来', '更加美好的明天', '必将成为'])],
    },
    {
      id: 'zh.phrases.connectors',
      category: 'phrases',
      weight: 1,
      minCount: 3,
      message: '过渡词“{match}”一再出现，像把清单缝成文章；关系清楚时直接删。',
      patterns: [cjk(['此外', '与此同时', '另一方面', '不仅如此', '更重要的是', '除此之外'])],
    },

    // ── structures ───────────────────────────────────────────────────────────
    {
      id: 'zh.structures.not-x-but-y',
      category: 'structures',
      weight: 2,
      minCount: 2,
      message: '“不是……而是……”式的假对比反复出现；直接说后半句，只在纠正真实误解时保留。',
      patterns: [cjk(['不是…而是', '不在于…而在于', '与其说是…不如说是'])],
    },
    {
      id: 'zh.structures.not-only-more',
      category: 'structures',
      weight: 3,
      message: '“不仅……更是……”的递进拔高冲淡了前面的事实；拆成平实的句子，空洞的后半句删掉。',
      patterns: [cjk(['不仅仅是…更是', '不仅是…更是', '不只是…更是', '不仅…更是', '不仅仅是…而是'])],
    },
    {
      id: 'zh.structures.first-second-last',
      category: 'structures',
      weight: 2,
      message: '“首先……其次……最后”的骨架套在并列内容上；真有步骤用编号列表，否则直接说。',
      patterns: [/首先[，,][\s\S]{0,200}?其次[，,][\s\S]{0,200}?(?:最后|再次)[，,]/u],
    },
    {
      id: 'zh.structures.jinxing',
      category: 'structures',
      weight: 2,
      minCount: 2,
      per100: 1,
      message: '“{match}”把动词拆成“进行”加名词，句子变虚；还原成动词本身，比如“分析”“处理数据”。',
      patterns: [
        /进行(?:了|着)?[^，。！？\n]{0,6}?(?:分析|讨论|研究|处理|优化|评估|调查|调整|测试|沟通|核实|验证|操作|改进|管理|升级|整理|汇报|审核|检查|部署|配置|监控|探讨|总结|更新|培训|修改)/u,
        /对[^。！？，\n]{1,20}?进行/u,
      ],
    },
    {
      id: 'zh.structures.empty-verbs',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: '虚动词撑名词“{match}”说得更绕；改成直接的动词，比如“提高效率”“支持”。',
      patterns: [
        cjk(['做出贡献', '作出贡献', '给予支持', '加以改进', '加以解决', '予以解决', '予以支持']),
        /实现(?:了)?[^。，！？\n]{1,12}?的(?:提升|增长|突破|优化|飞跃)/u,
      ],
    },
    {
      id: 'zh.structures.passive-bei',
      category: 'structures',
      weight: 1,
      minCount: 2,
      per100: 0.8,
      message: '中性或积极的事用“被”字句（“{match}”）是英语被动的直译；改成主动句或意念被动。',
      patterns: [
        /被(?:广泛|大量|普遍|很多|许多|众多|用户|人们|大家|业界)?(?:所)?(?:喜爱|称为|视为|评为|应用|使用|用于|安排|设计|推荐|采用|接受|欢迎|誉为|看作|定义|加密|存储|部署)/u,
      ],
    },
    {
      id: 'zh.structures.yige-calque',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: '“{match}”里的“一个”是英语冠词的硬译；删掉，或换成更直接的说法。',
      patterns: [
        /(?:提供|打造|拥有|带来|创造|营造)(?:了)?一个(?:更加?|全新的?|良好的?|非常|极致的?|优质的?|完美的?)/u,
        cjk(['做出一个决定', '作出一个决定', '是一个很好的', '是一个非常好的']),
      ],
    },
    {
      id: 'zh.structures.dang-shihou',
      category: 'structures',
      weight: 1,
      minCount: 2,
      message: '“当……的时候”照搬英语 when 从句；去掉“当”和“的时候”，或换成“……后”。',
      patterns: [/当[^。！？，\n]{1,20}?的时候/u],
    },
    {
      id: 'zh.structures.zuowei-yige',
      category: 'structures',
      weight: 1,
      message: '“{match}”开头是 as a… 的直译，像自我介绍；身份和观点无关就删，有关就自然带出。',
      patterns: [cjk(['作为一个', '作为一名'], { start: true })],
    },
    {
      id: 'zh.structures.de-stack',
      category: 'structures',
      weight: 2,
      message: '一句里“的”字层层堆叠，读者得倒着拆；删掉可省的“的”，或拆成短句。',
      patterns: [/(?:[^的，。！？；：、\s]{1,8}的){4}/u],
    },
    {
      id: 'zh.structures.stock-idioms',
      category: 'structures',
      weight: 1,
      minCount: 3,
      message: '四字格成语“{match}”成串出现，节奏像口号；留最贴切的一个，其余换成具体描述。',
      patterns: [
        cjk([
          '精益求精', '追求卓越', '砥砺前行', '匠心独运', '别具一格', '日新月异', '突飞猛进', '化繁为简', '事半功倍', '与时俱进', '独树一帜',
          '锐意进取', '蓬勃发展', '应运而生', '层出不穷', '息息相关', '行之有效', '脱颖而出', '一应俱全', '淋漓尽致', '无缝衔接', '无缝对接',
        ]),
      ],
    },
    {
      id: 'zh.structures.parallelism',
      category: 'structures',
      weight: 2,
      message: '三个同样开头的分句连用（“{match}”）是演讲腔排比；拆开，留下有信息的部分。',
      patterns: [
        new RegExp(`(${HAN}{2})[^，。！？；\\n]{1,15}?[，、；]\\1[^，。！？；\\n]{1,15}?[，、；]\\1`, 'u'),
        new RegExp(`([有用更以])${HAN}{1,3}[、，]\\1${HAN}{1,3}[、，]\\1${HAN}{1,3}`, 'u'),
      ],
    },
    {
      id: 'zh.structures.rhetorical-qa',
      category: 'structures',
      weight: 2,
      message: '设问自答（“{match}”）只是在拖延；把答案直接写成陈述句。',
      patterns: [/[？?]\s*(?:答案|原因)(?:其实)?(?:很简单|就是|是)/u, cjk(['那么，问题来了', '这意味着什么？', '为什么会这样？'])],
    },
    {
      id: 'zh.structures.adjective-triad',
      category: 'structures',
      weight: 1,
      message: '形容词三连“{match}”像产品手册模板，读者一个也记不住；留下能证明的那个，配上事实。',
      patterns: [new RegExp(`${ADJ}、${ADJ}(?:、|和|与)${ADJ}`, 'u')],
    },

    // ── rhythm ───────────────────────────────────────────────────────────────
    {
      id: 'zh.rhythm.paragraph-moral',
      category: 'rhythm',
      weight: 2,
      message: '段末升华“{match}”让每段都落到一个道理上；删掉，让段落停在最后一个事实上。',
      patterns: [cjk(['这也提醒我们', '这正是…的意义所在', '由此可见', '这充分说明', '这无疑为', '这也充分说明', '这也说明了'])],
    },
    {
      id: 'zh.rhythm.three-points',
      category: 'rhythm',
      weight: 1,
      minCount: 2,
      message: '处处凑三点（“{match}”）；有几点写几点，空的那一点删掉。',
      patterns: [cjk(['三个好处', '三个方面', '三大优势', '三点建议', '三个原因', '以下三点', '三大理由', '三件事'])],
    },

    // ── punctuation ──────────────────────────────────────────────────────────
    {
      id: 'zh.punctuation.halfwidth',
      category: 'punctuation',
      weight: 2,
      message: '中文句子里用了半角标点“{match}”；中文语境一律用全角，，：；？！。',
      patterns: [
        new RegExp(`(?<=${HAN})[,;:!?](?=\\s?${HAN})`, 'u'),
        new RegExp(`(?<=${HAN})\\.(?=\\s|$)`, 'u'),
      ],
    },
    {
      id: 'zh.punctuation.halfwidth-parens',
      category: 'punctuation',
      weight: 2,
      message: '中文内容用了半角括号“{match}”；改成全角（）。',
      patterns: [new RegExp(`\\((?=[^()\\n]{0,40}${HAN})[^()\\n]{1,40}\\)`, 'u')],
    },
    {
      id: 'zh.punctuation.ellipsis',
      category: 'punctuation',
      weight: 2,
      message: '省略号写成了“{match}”；中文省略号是两个三连点“……”，后面一般不加句号。',
      patterns: [
        new RegExp(`(?<=${HAN}|[、，])\\.{3,}`, 'u'),
        /。{2,}/u,
        /…{3,}/u,
        new RegExp(`(?<=${HAN})…(?!…)`, 'u'),
        /……。/u,
      ],
    },
    {
      id: 'zh.punctuation.space-before-fullwidth',
      category: 'punctuation',
      weight: 2,
      message: '全角标点前多了空格；全角标点已占一个字宽，两侧不加空格。',
      patterns: [new RegExp(`(?<=[${HAN}A-Za-z0-9]) [，。：；？！、]`, 'u')],
    },
    {
      kind: 'mix',
      id: 'zh.punctuation.latin-spacing',
      category: 'punctuation',
      weight: 1,
      message: '中英文、数字之间的空格时有时无（这里{side}，全文多为{other}）；选一种规则全文统一。',
      sides: [
        { label: '加空格', patterns: [new RegExp(`${HAN} [A-Za-z0-9]|[A-Za-z0-9%] ${HAN}`, 'u')] },
        { label: '不加空格', patterns: [new RegExp(`${HAN}[A-Za-z0-9]|[A-Za-z0-9%]${HAN}`, 'u')] },
      ],
    },
    {
      id: 'zh.punctuation.serial-comma',
      category: 'punctuation',
      weight: 2,
      message: '“{match}”是英文 Oxford comma 的习惯；最后两项用“和”连接时，前面不加顿号。',
      patterns: [/、\s?(?:和|与|及|以及)(?=\s?[\p{Script=Han}A-Za-z])/u],
    },
    {
      id: 'zh.punctuation.colon-reveal',
      category: 'punctuation',
      weight: 1,
      minCount: 2,
      message: '“{match}”用冒号制造悬念；大多可以连成一句，冒号留给列举和引语。',
      patterns: [cjk(['原因很简单：', '答案很简单：', '结果是：', '答案就是：', '秘诀就是：', '关键在于：', '我的建议：', '道理很简单：'])],
    },
    {
      id: 'zh.punctuation.book-title-misuse',
      category: 'punctuation',
      weight: 1,
      message: '书名号用在了产品或活动名上（“{match}”）；书名号只给作品、报刊和法规，其余直接写。',
      patterns: [/《[^《》\n]{0,20}?(?:解决方案|训练营|大促|峰会|活动|大会|平台|服务|系统)》/u],
    },

    // ── register ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'zh.register.ni-nin',
      category: 'register',
      weight: 2,
      message: '称呼混用：这里用“{side}”，全文其余多用“{other}”；按场合定一个，全文统一。',
      sides: [
        { label: '您', patterns: [/您/u] },
        { label: '你', patterns: [/你(?!们)/u] },
      ],
    },
    {
      id: 'zh.register.xiaohongshu',
      category: 'register',
      weight: 3,
      message: '小红书腔“{match}”堆得太密；正式文本全删，社交帖子最多留作者本人常用的一个。',
      patterns: [cjk(['家人们', '宝子们', '宝子', '绝绝子', 'yyds', 'YYDS', '谁懂啊', '狠狠爱住', '集美们', '谁用谁知道', '冲鸭', '爱了爱了'])],
    },
    {
      id: 'zh.register.officialese',
      category: 'register',
      weight: 1,
      minCount: 2,
      message: '汇报腔“{match}”放在文章和邮件里显得空；写出做了什么、做到哪一步。',
      patterns: [cjk(['高度重视', '稳步推进', '扎实开展', '取得了阶段性成果', '进一步加强', '持续深化', '全面推进', '积极推动', '有序推进'])],
    },
    {
      id: 'zh.register.hype',
      category: 'register',
      weight: 2,
      message: '最高级“{match}”用多了读者就不信；换成可以核实的事实。',
      patterns: [cjk(['颠覆性', '革命性', '史无前例', '天花板级', '遥遥领先', '前所未有', '划时代', '极致体验'])],
    },
    {
      id: 'zh.register.servile',
      category: 'register',
      weight: 2,
      minCount: 2,
      message: '感谢和道歉层层叠加（“{match}”），反而像模板；各留一句，直接说处理结果。',
      patterns: [
        cjk([
          '您的满意是我们最大的动力', '深表歉意', '竭诚为您服务', '感谢您的耐心等待', '非常感谢您的耐心', '感谢您的宝贵意见', '给您带来的不便',
          '敬请谅解', '诚挚的歉意',
        ]),
      ],
    },
    {
      id: 'zh.register.hedge-stack',
      category: 'register',
      weight: 2,
      message: '模糊限定层层叠加（“{match}”），看不出作者怎么判断；只留一个最准确的限定词。',
      patterns: [
        /(?:在一定程度上|某种程度上|或许|也许|可能|通常来说|一般来说|相对而言)[^。！？；\n]{0,6}?(?:在一定程度上|某种程度上|或许|也许|可能会?有所|有所|一般情况下|相对)/u,
      ],
    },
    {
      id: 'zh.register.preachy',
      category: 'register',
      weight: 2,
      message: '说教句“{match}”替读者下结论；删掉，或用第一人称说明是自己的看法。',
      patterns: [cjk(['我们每个人都应该', '这提醒我们', '请记住，', '让我们共同努力', '每个人都应该', '我们都应该'])],
    },

    // ── quotes ───────────────────────────────────────────────────────────────
    {
      id: 'zh.quotes.straight',
      category: 'quotes',
      weight: 3,
      message: '中文里用了英文直引号 {match}；简体稿用“”，繁体稿用「」。',
      patterns: [new RegExp(`"(?=[^"\\n]{0,60}${HAN})[^"\\n]{1,60}"`, 'u'), new RegExp(`(?<=${HAN})"[^"\\n]{1,60}"`, 'u')],
    },
    {
      kind: 'mix',
      id: 'zh.quotes.curly-vs-corner',
      category: 'quotes',
      weight: 2,
      message: '引号体系混用：这里用了{side}，本文应统一为{other}。',
      sides: [
        { label: '“”', variants: ['zh-CN', 'zh-SG'], patterns: [/“[^”\n]{1,200}”/u] },
        { label: '「」', variants: ['zh-TW', 'zh-HK', 'zh-MO'], patterns: [/「[^」\n]{1,200}」/u] },
      ],
    },
    {
      id: 'zh.quotes.nested',
      category: 'quotes',
      weight: 1,
      message: '引号嵌套用错（“{match}”）；内层换成‘’或『』。',
      patterns: [/“[^”\n]{0,60}“|「[^」\n]{0,60}「/u],
    },
    {
      id: 'zh.quotes.emphasis',
      category: 'quotes',
      weight: 1,
      minCount: 2,
      message: '引号连串用来强调普通词语（“{match}”），容易读出反讽；删掉引号，确需特指时只引一次。',
      patterns: [/“[^”\n]{2,6}”“[^”\n]{2,6}”|「[^」\n]{2,6}」「[^」\n]{2,6}」/u],
    },
    {
      id: 'zh.quotes.period-outside',
      category: 'quotes',
      weight: 1,
      message: '冒号后的完整引语把句末标点放在了引号外（“{match}”）；完整引语的标点放在引号内。',
      patterns: [/：[“「][^”」\n]{2,80}?[^。！？…”」][”」][。！？]/u],
    },

    // ── variants ─────────────────────────────────────────────────────────────
    {
      kind: 'mix',
      id: 'zh.variants.script-mix',
      category: 'variants',
      weight: 3,
      message: '简繁混用：这里是{side}，本文应统一为{other}；按变体全文转换并逐字检查。',
      sides: [
        { label: '简体字', variants: ['zh-CN', 'zh-SG'], patterns: [new RegExp(`[${SIMPLIFIED}]+`, 'u')] },
        { label: '繁体字', variants: ['zh-TW', 'zh-HK', 'zh-MO'], patterns: [new RegExp(`[${TRADITIONAL}]+`, 'u')] },
      ],
    },
    {
      kind: 'mix',
      id: 'zh.variants.cn-tw-vocabulary',
      category: 'variants',
      weight: 2,
      exceptVariants: ['zh-HK', 'zh-MO'],
      message: '两岸用语混杂：“{match}”是{side}说法，本文应统一为{other}用语。',
      sides: [
        {
          label: '大陆',
          variants: ['zh-CN', 'zh-SG'],
          patterns: [
            cjk([
              '软件', '軟件', '视频', '視頻', '信息', '网络', '網絡', '质量', '質量', '默认', '默認', '鼠标', '鼠標', '打印', '服务器', '服務器',
              '内存', '內存', '硬盘', '硬盤', '数据库', '數據庫', 'U盘', '短信', '出租车', '出租車', '博客',
            ]),
          ],
        },
        {
          label: '台湾',
          variants: ['zh-TW'],
          patterns: [
            cjk([
              '軟體', '软体', '資訊', '網路', '网路', '品質', '預設', '预设', '滑鼠', '列印', '伺服器', '记忆体', '記憶體', '硬碟', '随身碟',
              '隨身碟', '资料库', '資料庫', '簡訊', '计程车', '計程車', '部落格', '專案', '专案',
            ]),
          ],
        },
      ],
    },
    {
      id: 'zh.variants.conversion-errors',
      category: 'variants',
      weight: 3,
      message: '“{match}”是简转繁一对多时选错了字；按词义确认繁体字形。',
      patterns: [
        cjk([
          '頭發', '理發', '發型', '白發', '皇後', '幹淨', '乾部', '乾活', '麵對', '麵向', '麵臨', '聯係', '係統', '鍾表', '隻有', '隻是', '製定',
          '復雜', '曆史', '鬆樹',
        ]),
      ],
    },
    {
      kind: 'mix',
      id: 'zh.variants.tw-hk-glyphs',
      category: 'variants',
      weight: 1,
      message: '港台字形混用：“{match}”是{side}字形，本文应统一为{other}字形。',
      sides: [
        { label: '台湾', variants: ['zh-TW'], patterns: [/[裡衛]/u] },
        { label: '香港', variants: ['zh-HK', 'zh-MO'], patterns: [/[裏衞綫]/u] },
      ],
    },
    {
      id: 'zh.variants.cantonese-in-formal',
      category: 'variants',
      weight: 1,
      minCount: 2,
      message: '书面稿里夹了粤语字“{match}”；正式文本用标准书面语，粤语字只留在引语和口语帖子里。',
      patterns: [cjk(['嘅', '咗', '冇', '啲', '嚟', '唔該', '唔好', '唔係'])],
    },

    // ── formatting ───────────────────────────────────────────────────────────
    {
      id: 'zh.formatting.summary-heading',
      category: 'formatting',
      weight: 2,
      message: '文末“总结”类小标题把前文再列一遍；短文删掉，长文只写新的判断或下一步。',
      patterns: [/^[ \t]*#{1,6}[ \t]*(?:总结|小结|写在最后|要点回顾|一句话总结|结语|總結|寫在最後|結語)[ \t]*$/u],
    },
    {
      id: 'zh.formatting.heading-end-punct',
      category: 'formatting',
      weight: 2,
      message: '中文标题末尾加了句号或感叹号；标题一般不带句末标点。',
      patterns: [new RegExp(`^[ \\t]*#{1,6}[ \\t](?=[^\\n]{0,80}${HAN})[^\\n]{0,80}?[。！!][ \\t]*$`, 'u')],
    },
    {
      id: 'zh.formatting.colon-subtitle-heading',
      category: 'formatting',
      weight: 2,
      message: '“主标题：宏大副标题”是模型取标题的套路；标题直接说内容。',
      patterns: [
        /^[ \t]*#{1,6}[ \t][^\n：:]{2,20}[：:][^\n]{0,30}?(?:时代|革命|重塑|之道|全解析|新范式|新篇章|新纪元|新未来|新引擎)/u,
      ],
    },
  ],
  checks: {
    rhythm: { message: '连续 {count} 句长度相近（约 {min}–{max} 词）；长短句交替着写。' },
    paragraphs: { message: '连续 {count} 段长短几乎一样；篇幅应跟着内容的轻重走。' },
    openers: { message: '连续 {count} 句都以“{word}”开头；换个开头，从关键信息写起。' },
    transitions: {
      message: '这一段 {total} 句里有 {count} 句以连接词开头（{list}）；只留逻辑真正需要的。',
      words: cjk([
        '此外', '与此同时', '同时', '另外', '然而', '因此', '首先', '其次', '最后', '总之', '综上所述', '值得注意的是', '不仅如此', '更重要的是',
        '除此之外', '总的来说', '另一方面',
      ]),
    },
    dashes: { message: '{count} 个破折号，约 {units} 词的篇幅；多数改成逗号、冒号或括号。', pattern: /——|(?<![—])—(?![—])/u, per100: 1 },
    exclamations: { message: '{count} 个感叹号，约 {units} 词的篇幅；默认用句号，最多留一个。', pattern: /[!！]+/u },
    bold: { message: '加粗用了 {count} 次，约 {units} 词的篇幅；只给读者扫读时不能错过的信息加粗。' },
    boldLead: { message: '连续 {count} 个列表项都以加粗标签开头；改成普通句子往往更好读。' },
    emoji: { message: 'emoji 当列表符号或装饰；正式文本改用文字或普通列表。' },
  },
};

export default zh;
