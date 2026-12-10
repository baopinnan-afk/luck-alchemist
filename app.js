// 倒霉转运炼金术 · 核心引擎与交互逻辑

const STYLES = {
  fairy: {
    id: 'fairy',
    name: '🌿 万物有灵',
    philosophy: '现象学拟人 · 主客体移位',
    tagClass: 'style-fairy',
  },
  sushi: {
    id: 'sushi',
    name: '🎋 东坡旷达',
    philosophy: '道家齐物 · 举重若轻',
    tagClass: 'style-sushi',
  },
  destiny: {
    id: 'destiny',
    name: '🔮 宇宙伏笔',
    philosophy: '命运之爱 · 因果倒置',
    tagClass: 'style-destiny',
  },
  absurd: {
    id: 'absurd',
    name: '🕶️ 荒诞幽默',
    philosophy: '存在主义 · 解构自嘲',
    tagClass: 'style-absurd',
  },
};

// 场景意象知识库：针对高频倒霉事件提供文学级多变体转化
const SCENARIO_RULES = [
  {
    keywords: ['蛋糕', '甜品', '冰淇淋', '奶茶', '咖啡', '美食', '饭', '菜', '洒', '撒', '掉地上', '打翻'],
    variants: {
      fairy: [
        {
          quote: '就当请大地吃一顿下午茶，以后脚下的路都是甜的。',
          note: '炼金心法：用“馈赠”替代“损失”，通过通感把地上的狼狈置换成未来的甜度。',
        },
        {
          quote: '大概是地面也馋这口好滋味了，先替你尝个鲜，剩下的好运归你。',
          note: '炼金心法：把意外拟人化为自然界的撒娇，消解懊恼。',
        },
      ],
      sushi: [
        {
          quote: '人间至味往往留一半给风尘，吃进嘴里是福，洒在地上是度。',
          note: '炼金心法：借东坡式的旷达，把失手写成一种风雅的留白。',
        },
        {
          quote: '热量被大地温柔接管了，这叫零卡路里的浪漫分享。',
          note: '炼金心法：举重若轻地把失去的食物转化为“轻盈的免罪”。',
        },
      ],
      destiny: [
        {
          quote: '这一口没吃成，其实是宇宙在帮你预存一份更值得庆祝的甜头。',
          note: '炼金心法：因果倒置，将当下的遗憾改写为未来的伏笔。',
        },
        {
          quote: '今天的糖分额度提前派发给土地公公了，明天起轮到你走甜蜜花路。',
          note: '炼金心法：利用“损益守恒”的东方叙事，把坏事变成预付的幸运押金。',
        },
      ],
      absurd: [
        {
          quote: '恭喜成功解锁“大地米其林首席投喂官”成就，蚂蚁今晚为你开香槟。',
          note: '炼金心法：用荒诞的仪式感封神，狼狈瞬间变成喜剧名场面。',
        },
        {
          quote: '地心引力今天KPI没达标，只好拿你的美食亲自做个重力实验。',
          note: '炼金心法：把物理意外推给“地心引力”，用科学幽默解构严肃。',
        },
      ],
    },
  },
  {
    keywords: ['洗车', '下雨', '淋湿', '雨伞', '没带伞', '大雨', '暴雨', '淋雨'],
    variants: {
      fairy: [
        {
          quote: '天空看你把车洗得太亮眼，忍不住也想亲手替它再抛一次光。',
          note: '炼金心法：把恼人的天气拟人成偏爱你的老朋友。',
        },
        {
          quote: '这场雨不是来捣乱的，是云朵攒了好久的温柔，专门挑你路过时拆封。',
          note: '炼金心法：重新命名“淋雨”的动机，赋予冷冰冰的雨水以诗意。',
        },
      ],
      sushi: [
        {
          quote: '竹杖芒鞋轻胜马，谁怕？刚洗完的车正好借一场雨洗去人间浮尘。',
          note: '炼金心法：直接化用苏轼《定风波》的心境，把狼狈升华为从容。',
        },
        {
          quote: '晴天有晴天的体面，雨天有雨天的潇洒，老天免费赠你一场天然水洗。',
          note: '炼金心法：不与天争，顺势而为，化被动为主动享受。',
        },
      ],
      destiny: [
        {
          quote: '别急着嫌雨烦，说不定正因为这几分钟的躲雨，你刚好避开前面某个路口的小麻烦。',
          note: '炼金心法：斯多葛与因果律的结合——把受阻理解为一种隐形的保护。',
        },
        {
          quote: '这叫“遇水则发”的物理显化，刚收拾利索就来一场透雨，是财神爷在给你做满水仪式。',
          note: '炼金心法：把“水”的意象顺滑转接到民间吉祥隐喻。',
        },
      ],
      absurd: [
        {
          quote: '你果然拥有气象局都不敢签字的隐藏技能：局部人工降雨触发器。',
          note: '炼金心法：用超能力自嘲，瞬间把“真倒霉”变成“我好厉害”。',
        },
        {
          quote: '就当花几十块体验了一次露天免费精洗，还附赠环绕立体声白噪音。',
          note: '炼金心法：荒诞经济学视角，把沉没成本算成超值赠品。',
        },
      ],
    },
  },
  {
    keywords: ['ppt', '电脑', '蓝屏', '死机', '没保存', '文档', '代码', '文件', '崩溃', '加班'],
    variants: {
      fairy: [
        {
          quote: '电脑大概是心疼你熬太久了，偷偷帮你按下强制喘息键，先喝口热茶吧。',
          note: '炼金心法：把冷酷的硬件故障，翻译成机器对主人的笨拙体贴。',
        },
        {
          quote: '刚才的灵感只是先去云端散了个步，等它回来时，会带上更漂亮的措辞。',
          note: '炼金心法：用温柔的意象安抚失落感，重建继续创作的信心。',
        },
      ],
      sushi: [
        {
          quote: '就当刚才是在脑子里做了一次完美彩排，真正落笔的正式版只会比草稿惊艳十倍。',
          note: '炼金心法：将“归零”重构为“彩排”，承认过程价值，轻装再出发。',
        },
        {
          quote: '文章本天成，妙手偶得之——第一遍是探路，第二遍才是封神之作。',
          note: '炼金心法：把重复劳动定义为精品打磨的必经之路。',
        },
      ],
      destiny: [
        {
          quote: '刚才那个版本里一定藏着个你自己没察觉的小漏洞，命运直接帮你一键重开高配版了。',
          note: '炼金心法：目的论修辞，把崩溃解释成系统替你拦截了一次隐患。',
        },
        {
          quote: '真正属于你的好东西不会因为一次蓝屏就消失，它们只是在脑海里完成了一次压缩升级。',
          note: '炼金心法：把载体丢失转化为内在能力的沉淀。',
        },
      ],
      absurd: [
        {
          quote: '恭喜解锁当代数字游民最高勋章：“纯手工二次创作大师”，第二遍打字速度直接翻倍。',
          note: '炼金心法：用职场黑色幽默给崩溃加冕，笑出来就没那么痛了。',
        },
        {
          quote: '你的创意太锋利了，连系统内存都觉得承受不住，只好当场晕倒表示敬意。',
          note: '炼金心法：荒诞归因——不是电脑烂，是你的才华太猛。',
        },
      ],
    },
  },
  {
    keywords: ['地铁', '公交', '高铁', '火车', '飞机', '迟到', '错过', '差一秒', '赶不上', '堵车'],
    variants: {
      fairy: [
        {
          quote: '不是你慢了一步，是下一班车厢里正藏着今天的好心情，这班车只是懂事地没耽误你。',
          note: '炼金心法：把“错过”写成“被成全”，赋予时间以温柔的秩序。',
        },
        {
          quote: '风在站台轻轻拉了你一下衣角：别跑这么急，今天的天空值得多看两秒。',
          note: '炼金心法：用诗意意象把焦急的赶路变成短暂的散步。',
        },
      ],
      sushi: [
        {
          quote: '快一步是赶路，慢一步是行旅。既然门已经关上，不如坦然享受这多出来的三分钟自由。',
          note: '炼金心法：斯多葛控制二分法——门关了不可控，但这三分钟怎么过归你。',
        },
        {
          quote: '人生哪能班班都踩点？偶尔落空一趟，正好看看身边平时掠过的风景。',
          note: '炼金心法：用平静的散文感消解时间焦虑。',
        },
      ],
      destiny: [
        {
          quote: '差一秒没赶上，往往是命运在精确微调你的时间轴，好让你在下一站刚好撞见对的人或事。',
          note: '炼金心法：浪漫主义的时间哲学，把误差变成精密的缘分校准。',
        },
        {
          quote: '这多出来的几分钟，是宇宙专门从繁忙日程里偷出来塞给你的空白支票。',
          note: '炼金心法：把等待时长置换成意外获赠的时间礼物。',
        },
      ],
      absurd: [
        {
          quote: '别慌，这是城市公共交通免费为你提供的“下一班头等座优先候补权”。',
          note: '炼金心法：用一本正经的荒诞命名，把憋屈变成好笑。',
        },
        {
          quote: '你刚刚完成了一次极佳的短跑心肺测试，顺便目送铁皮盒子替你去前方探路。',
          note: '炼金心法：自我解嘲，把没赶上的尴尬转化为健康打卡。',
        },
      ],
    },
  },
  {
    keywords: ['手机', '屏幕', '碎了', '摔', '玻璃', '杯子', '碗', '盘子', '眼镜'],
    variants: {
      fairy: [
        {
          quote: '它用自己的一道裂痕，替你把本来要落到你身上的磕碰稳稳接住了。',
          note: '炼金心法：万物有灵的守护感，把物品损坏转化为“替主挡灾”。',
        },
        {
          quote: '别责怪它脆，它只是想用这种方式提醒你：该换个更清晰的视角看世界啦。',
          note: '炼金心法：把物理损伤转化为温柔的生活提示。',
        },
      ],
      sushi: [
        {
          quote: '岁岁（碎碎）平安，旧物完成了它的使命，正催着你迎一桩崭新的好气象呢。',
          note: '炼金心法：借谐音与物尽其用的旷达，化破损为辞旧迎新。',
        },
        {
          quote: '器物有形总有尽时，人安然无恙，便是今天最大的便宜。',
          note: '炼金心法：区分轻重缓急，用道家齐物观稳住情绪。',
        },
      ],
      destiny: [
        {
          quote: '破财免灾是老祖宗留下的能量守恒定律——这点小碎裂，已经帮你把更大的坎提前平掉了。',
          note: '炼金心法：损益守恒视角，让小损失承担起“消灾”的心理意义。',
        },
        {
          quote: '屏幕碎出的纹路像极了冰裂纹瓷器，这是生活给你颁发的“破茧前奏”。',
          note: '炼金心法：审美化重构，将裂痕比作宋代冰裂纹美学。',
        },
      ],
      absurd: [
        {
          quote: '恭喜免费升级为“限量版赛博朋克裂纹限定皮肤”，别人想贴都贴不出这艺术感。',
          note: '炼金心法：把故障包装成潮流定制，瞬间拉满幽默感。',
        },
        {
          quote: '它刚刚以身试法向你证明了万有引力依然工作正常，真是敬业的好伙计。',
          note: '炼金心法：用荒诞的敬业叙事消解心疼。',
        },
      ],
    },
  },
  {
    keywords: ['鞋', '泥', '脏', '衣服', '白衬衫', '裤子', '溅', '油渍', '水坑'],
    variants: {
      fairy: [
        {
          quote: '大地太喜欢你这双新鞋了，忍不住在上面盖了个属于今天的亲笔签名。',
          note: '炼金心法：将污渍置换成“大地的签名”，把厌恶感转为被偏爱的错觉。',
        },
        {
          quote: '其实衣服本来也有点拘束，现在沾了点人间烟火气，反而显得你真实又可爱。',
          note: '炼金心法：消解完美主义焦虑，接纳烟火气。',
        },
      ],
      sushi: [
        {
          quote: '白衣胜雪固然好看，染上几滴泥点才算真正走过红尘路，回家一洗又是好汉。',
          note: '炼金心法：大开大合的江湖气，不因衣衫微瑕而败坏兴致。',
        },
        {
          quote: '泥点不过是路途的勋章，说明你今天脚步生风，走得比平时更飒。',
          note: '炼金心法：将狼狈痕迹重新定义为行动力的证明。',
        },
      ],
      destiny: [
        {
          quote: '新东西总要有一点“破相”才算真正属于你，这下你终于可以彻底放开手脚去闯了。',
          note: '炼金心法：打破“新物小心翼翼魔咒”，把弄脏转化为自由的起点。',
        },
        {
          quote: '今天把所有不体面的小插曲都浓缩在这一点污渍里了，接下来全是体面顺遂。',
          note: '炼金心法：局部代偿心理，让一个小污点吸走全天的霉运。',
        },
      ],
      absurd: [
        {
          quote: '普通纯色太单调了，老天爷顺手帮你点缀了一枚独一无二的印象派泼墨印花。',
          note: '炼金心法：把事故当成高定设计，用艺术史词汇制造反差笑点。',
        },
        {
          quote: '这叫“大地亲吻痕”，一般人走路太飘还得不到泥坑的青睐呢。',
          note: '炼金心法：荒诞反转，把踩坑说成接地气的荣耀。',
        },
      ],
    },
  },
  {
    keywords: ['丢', '忘带', '找不到', '钥匙', '钱包', '耳机', '雨伞', '身份证'],
    variants: {
      fairy: [
        {
          quote: '它大概是替你去某个角落提前探路了，说不定正等着你循着线索遇见意外的惊喜。',
          note: '炼金心法：把丢失写成一次小小的寻宝游戏。',
        },
      ],
      sushi: [
        {
          quote: '身外之物聚散有时，旧的不去，兴许正腾出位置让更顺手的宝贝走进你生活。',
          note: '炼金心法：道家与禅宗式的放下，不被身外物绑架情绪。',
        },
      ],
      destiny: [
        {
          quote: '这叫“轻装简行”的宇宙提示——把不必要的重量卸掉一点，接下来跑得更快。',
          note: '炼金心法：把遗失转化为减负与轻盈。',
        },
      ],
      absurd: [
        {
          quote: '它不是丢了，只是觉得你平时太辛苦，决定自己出去免费旅游一趟，祝它一路顺风。',
          note: '炼金心法：赋予物品独立人格和旅游权，荒诞又好笑。',
        },
      ],
    },
  },
  {
    keywords: ['头发', '剪坏', '理发', '刘海', '发型'],
    variants: {
      fairy: [
        {
          quote: '头发只是想提前帮你换个轻快的心情，反正它们很快又会带着新故事长回来。',
          note: '炼金心法：用生长的动态感安慰静止的遗憾。',
        },
      ],
      sushi: [
        {
          quote: '三千烦恼丝去了一半，剩下的都是清爽和自由，全靠颜值硬撑才是真本事。',
          note: '炼金心法：自嘲又自信的东坡式豁达。',
        },
      ],
      destiny: [
        {
          quote: '每一次发型失控，往往都是人生要开启新剧本的前兆——毕竟主角换造型从来不按套路。',
          note: '炼金心法：把造型翻车包装成电影主角的转折点。',
        },
      ],
      absurd: [
        {
          quote: 'Tony老师今天发挥出了超现实主义水准，成功帮你省下了未来三个月的洗发水预算。',
          note: '炼金心法：用实用主义荒诞账本化解理发店惨案。',
        },
      ],
    },
  },
];

// 通用智能实体提取与炼金模板（应对任何冷门或自定义输入）
function extractCoreSubject(text) {
  const cleaned = text
    .replace(/[，。！？、,.!?~～…\s]+/g, ' ')
    .replace(/^(今天|刚刚|刚才|昨天|不小心|居然|竟然|真是|太倒霉了|好烦啊|我|我的)\s*/g, '')
    .trim();

  // 尝试抓取常见名词或核心短语
  const shortPhrase = cleaned.length > 14 ? cleaned.slice(0, 14) + '…' : cleaned;
  return shortPhrase || '这件事';
}

function buildGenericVariants(rawText, seedIndex = 0) {
  const subject = extractCoreSubject(rawText);

  const pool = {
    fairy: [
      {
        quote: `就当是生活悄悄递来的一张折角书签，“${subject}”不过是在提醒你：该慢下来抱抱自己了。`,
        note: '炼金心法：将突发状况拟人化为温柔的提醒，用书签意象赋予停顿以美感。',
      },
      {
        quote: `万物偶尔也会走神打个盹，这次的小插曲，是世界用笨拙的方式在跟你打招呼。`,
        note: '炼金心法：打破“世界针对我”的敌意感，重建人与环境的温柔联结。',
      },
    ],
    sushi: [
      {
        quote: `莫听穿林打叶声，“${subject}”不过是漫长岁月里一粒微尘，笑一笑，风就把它吹散了。`,
        note: '炼金心法：把视角拉高到整个人生尺度，用“一蓑烟雨”的格局消解局部狼狈。',
      },
      {
        quote: `人生哪能处处工整？正是这些意料之外的笔误，才让日子读起来不像流水账。`,
        note: '炼金心法：把失误写成文章里的神来之笔，化遗憾为趣味。',
      },
    ],
    destiny: [
      {
        quote: `别把“${subject}”当成句号，在命运的草稿本里，所有看似倒霉的转折，往往都是好运的伏笔。`,
        note: '炼金心法：尼采“命运之爱”与目的论修辞——夺回对事件意义的命名权。',
      },
      {
        quote: `宇宙的能量讲究守恒：今天在这里预付了一点小郁闷，很快就会在另一处连本带利还给你。`,
        note: '炼金心法：道家损益守恒视角，把坏事重新定义为“幸运押金”。',
      },
    ],
    absurd: [
      {
        quote: `恭喜成功触发今日份隐藏剧情！普通人只配平平淡淡，而你刚经历了一场免费的行为艺术。`,
        note: '炼金心法：加缪式荒诞幽默——承认它的离谱，然后给它颁个奖。',
      },
      {
        quote: `这波不算倒霉，这叫老天爷怕你今天过得太无聊，亲自下场给你加了一段高能反转戏。`,
        note: '炼金心法：主客体戏谑反转，把自己从受害者变成主角。',
      },
    ],
  };

  return {
    fairy: pool.fairy[seedIndex % pool.fairy.length],
    sushi: pool.sushi[seedIndex % pool.sushi.length],
    destiny: pool.destiny[seedIndex % pool.destiny.length],
    absurd: pool.absurd[seedIndex % pool.absurd.length],
  };
}

// 本地引擎生成主函数
function generateLocalResults(inputText, styleFilter, variantOffset = 0) {
  const lower = inputText.toLowerCase();
  const matchedRule = SCENARIO_RULES.find((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  );

  const styleKeys = styleFilter === 'all' ? ['fairy', 'sushi', 'destiny', 'absurd'] : [styleFilter];
  const generic = buildGenericVariants(inputText, variantOffset);

  return styleKeys.map((key) => {
    let picked = generic[key];
    if (matchedRule && matchedRule.variants[key] && matchedRule.variants[key].length > 0) {
      const list = matchedRule.variants[key];
      picked = list[variantOffset % list.length];
    }
    return {
      style: key,
      quote: picked.quote,
      note: picked.note,
    };
  });
}

// 调用同源后端代理 /api/generate（部署到 Vercel 后自动生效，无需用户填 Key）
async function generateServerProxyResults(inputText, styleFilter) {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: inputText, styleFilter }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok || !Array.isArray(data.results)) {
    const err = new Error(data.error || `服务端代理不可用 (${res.status})`);
    err.isFallback = Boolean(data.fallback) || res.status === 404 || res.status === 503;
    throw err;
  }
  return data.results.filter((item) => STYLES[item.style] && item.quote);
}

// 可选：调用用户自定义 OpenAI 兼容 API 生成
async function generateAIResults(inputText, styleFilter, apiConfig) {
  const targetStyles =
    styleFilter === 'all'
      ? ['fairy', 'sushi', 'destiny', 'absurd']
      : [styleFilter];

  const styleDescriptions = {
    fairy: 'fairy（万物有灵/温柔童话风：拟人化共情、主客体移位，把意外写成万物的温柔互动）',
    sushi: 'sushi（东坡旷达风：道家齐物、举重若轻，不回避狼狈但四两拨千斤）',
    destiny: 'destiny（宇宙伏笔风：尼采命运之爱、因果倒置，把坏事写成好运的预付或伏笔）',
    absurd: 'absurd（荒诞幽默风：存在主义自嘲、反差喜剧感，用幽默封神）',
  };

  const systemPrompt = `你是一位精通东西方哲学与文学修辞的“语言炼金术士”，擅长把人遇到的倒霉事，转化为高情商、有余味、能瞬间让人破涕为笑的“幸运叙事”。
严格遵守以下原则：
1. 绝对禁止使用空洞鸡汤（如“没关系”“都会过去的”“加油”“塞翁失马”等陈词滥调）。
2. 必须紧扣用户输入中的具体意象或物品（例如蛋糕->甜、雨->抛光、电脑蓝屏->彩排），使用通感、拟人、因果倒置或举重若轻的手法。
3. 每条回答控制在 15~45 个汉字，口语化但有文学质感，像聪明温柔的朋友脱口而出。
4. 仅返回合法 JSON 数组，不要包含 markdown 代码块或其他多余文字。每个元素格式为：
{"style": "风格key", "quote": "高情商回答", "note": "炼金心法：一句话点破背后的哲学或修辞巧思"}`;

  const userPrompt = `倒霉事件：「${inputText}」\n请为以下风格分别生成 1 条转化结果：${targetStyles
    .map((k) => styleDescriptions[k])
    .join('；')}`;

  const endpoint = apiConfig.baseUrl.replace(/\/+$/, '') + '/chat/completions';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiConfig.apiKey}`,
    },
    body: JSON.stringify({
      model: apiConfig.model || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.9,
    }),
  });

  if (!res.ok) {
    throw new Error(`API 请求失败 (${res.status})`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('模型未返回有效内容');

  // 提取 JSON 数组
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('返回格式无法解析');
  }
  return parsed.filter((item) => STYLES[item.style] && item.quote);
}

// 状态管理
const STORAGE_FAVS = 'luck_alchemist_favorites_v1';
const STORAGE_API = 'luck_alchemist_api_v1';

let currentStyle = 'all';
let currentEvent = '';
let shuffleCount = 0;
let favorites = JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]');
let apiConfig = JSON.parse(localStorage.getItem(STORAGE_API) || 'null');

// DOM 元素
const unluckyInput = document.getElementById('unluckyInput');
const clearInputBtn = document.getElementById('clearInputBtn');
const presetChips = document.getElementById('presetChips');
const stylePills = document.getElementById('stylePills');
const generateBtn = document.getElementById('generateBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const modeIndicator = document.getElementById('modeIndicator');
const resultsSection = document.getElementById('resultsSection');
const resultsContext = document.getElementById('resultsContext');
const cardsGrid = document.getElementById('cardsGrid');
const favCount = document.getElementById('favCount');
const favoritesDrawer = document.getElementById('favoritesDrawer');
const favoritesList = document.getElementById('favoritesList');
const favoritesToggleBtn = document.getElementById('favoritesToggleBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBackdrop = document.getElementById('modalBackdrop');
const apiBaseUrlInput = document.getElementById('apiBaseUrl');
const apiKeyInput = document.getElementById('apiKey');
const apiModelInput = document.getElementById('apiModel');
const saveApiBtn = document.getElementById('saveApiBtn');
const clearApiBtn = document.getElementById('clearApiBtn');
const toastEl = document.getElementById('toast');
const shareCanvas = document.getElementById('shareCanvas');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function updateModeIndicator(activeSource) {
  if (apiConfig && apiConfig.apiKey && apiConfig.baseUrl) {
    modeIndicator.textContent = `当前引擎：自定义 AI 炼金 (${apiConfig.model || '自定义模型'})`;
  } else if (activeSource === 'server') {
    modeIndicator.textContent = '当前引擎：云端 AI 智能炼金（已连接）';
  } else if (window.location.protocol.startsWith('http')) {
    modeIndicator.textContent = '当前引擎：云端 AI 优先（自动兜底本地引擎）';
  } else {
    modeIndicator.textContent = '当前引擎：本地哲学意象库（离线可用）';
  }
}

function updateFavCount() {
  favCount.textContent = String(favorites.length);
}

function isSaved(quote) {
  return favorites.some((f) => f.quote === quote);
}

function saveFavorites() {
  localStorage.setItem(STORAGE_FAVS, JSON.stringify(favorites));
  updateFavCount();
}

function renderResults(eventText, items) {
  resultsSection.hidden = false;
  resultsContext.textContent = `原事件：「${eventText}」`;
  cardsGrid.innerHTML = '';

  items.forEach((item, idx) => {
    const meta = STYLES[item.style] || STYLES.fairy;
    const saved = isSaved(item.quote);

    const card = document.createElement('article');
    card.className = 'quote-card';
    card.style.animationDelay = `${idx * 0.06}s`;

    card.innerHTML = `
      <div>
        <div class="card-meta">
          <span class="style-tag ${meta.tagClass}">${meta.name}</span>
          <span class="philosophy-label">${meta.philosophy}</span>
        </div>
        <p class="quote-text">“${escapeHtml(item.quote)}”</p>
        <p class="alchemy-note">${escapeHtml(item.note)}</p>
      </div>
      <div class="card-actions">
        <button type="button" class="card-btn copy-btn">📋 复制</button>
        <button type="button" class="card-btn save-btn ${saved ? 'saved' : ''}">
          ${saved ? '★ 已收藏' : '☆ 收藏'}
        </button>
        <button type="button" class="card-btn img-btn">🖼️ 存图卡片</button>
      </div>
    `;

    card.querySelector('.copy-btn').addEventListener('click', () => {
      copyText(item.quote);
    });

    const saveBtn = card.querySelector('.save-btn');
    saveBtn.addEventListener('click', () => {
      if (isSaved(item.quote)) {
        favorites = favorites.filter((f) => f.quote !== item.quote);
        saveBtn.classList.remove('saved');
        saveBtn.textContent = '☆ 收藏';
        showToast('已从幸运口袋移除');
      } else {
        favorites.unshift({
          event: eventText,
          quote: item.quote,
          styleName: meta.name,
          createdAt: Date.now(),
        });
        saveBtn.classList.add('saved');
        saveBtn.textContent = '★ 已收藏';
        showToast('已收入幸运口袋 ✨');
      }
      saveFavorites();
    });

    card.querySelector('.img-btn').addEventListener('click', () => {
      downloadQuoteCard(eventText, item.quote, meta.name);
    });

    cardsGrid.appendChild(card);
  });

  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('已复制到剪贴板，快去发朋友圈/安慰朋友吧！');
  } catch {
    showToast('复制失败，请手动选中复制');
  }
}

// 使用 Canvas 绘制并下载高颜值金句卡片
function downloadQuoteCard(eventText, quote, styleName) {
  const ctx = shareCanvas.getContext('2d');
  const w = shareCanvas.width;
  const h = shareCanvas.height;

  // 背景
  ctx.fillStyle = '#FAF6EF';
  ctx.fillRect(0, 0, w, h);

  // 外框装饰
  ctx.strokeStyle = '#E2D6C3';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  // 顶部标签
  ctx.fillStyle = '#C55D3D';
  ctx.font = 'bold 22px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(`✦ 倒霉转运炼金术 · ${styleName}`, 64, 92);

  // 原事件
  ctx.fillStyle = '#8A7F74';
  ctx.font = '20px "PingFang SC", "Microsoft YaHei", sans-serif';
  const eventLine = `原事件：${eventText.length > 28 ? eventText.slice(0, 28) + '…' : eventText}`;
  ctx.fillText(eventLine, 64, 140);

  // 分割线
  ctx.strokeStyle = '#EAE0D2';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, 168);
  ctx.lineTo(w - 64, 168);
  ctx.stroke();

  // 核心金句（自动换行）
  ctx.fillStyle = '#2A2521';
  ctx.font = 'bold 34px "Songti SC", "Noto Serif SC", Georgia, serif';
  const lines = wrapText(ctx, `“${quote}”`, w - 128);
  let y = 245;
  lines.forEach((line) => {
    ctx.fillText(line, 64, y);
    y += 54;
  });

  // 底部落款
  ctx.fillStyle = '#9A8F84';
  ctx.font = '18px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('把倒霉事，翻译成生活的伏笔', 64, h - 64);

  const link = document.createElement('a');
  link.download = `luck-alchemist-${Date.now()}.png`;
  link.href = shareCanvas.toDataURL('image/png');
  link.click();
  showToast('已生成并下载分享卡片 🖼️');
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let current = '';
  for (const ch of text) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = ch;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function handleGenerate(isShuffle = false) {
  const text = unluckyInput.value.trim();
  if (!text) {
    showToast('先输入一件倒霉事，或者点击上方示例试试~');
    unluckyInput.focus();
    return;
  }

  if (!isShuffle) {
    shuffleCount = 0;
  } else {
    shuffleCount += 1;
  }
  currentEvent = text;

  generateBtn.disabled = true;
  generateBtn.querySelector('.btn-text').textContent = '✦ 炼金转化中...';

  try {
    let results;
    if (apiConfig && apiConfig.apiKey && apiConfig.baseUrl) {
      try {
        results = await generateAIResults(text, currentStyle, apiConfig);
        updateModeIndicator('custom');
      } catch (err) {
        console.warn('自定义 AI API 调用失败，自动回退到本地引擎:', err);
        showToast('自定义 AI 接口暂不可用，已切换本地哲学引擎生成');
        results = generateLocalResults(text, currentStyle, shuffleCount);
        updateModeIndicator('local');
      }
    } else if (window.location.protocol.startsWith('http')) {
      try {
        results = await generateServerProxyResults(text, currentStyle);
        updateModeIndicator('server');
      } catch (err) {
        console.warn('服务端代理暂不可用，自动回退到本地引擎:', err);
        if (!err.isFallback) {
          showToast('云端 AI 暂时繁忙，已切换本地哲学引擎');
        }
        results = generateLocalResults(text, currentStyle, shuffleCount);
        updateModeIndicator('local');
      }
    } else {
      results = generateLocalResults(text, currentStyle, shuffleCount);
      updateModeIndicator('local');
    }
    renderResults(text, results);
  } finally {
    generateBtn.disabled = false;
    generateBtn.querySelector('.btn-text').textContent = '✦ 点石成金';
  }
}

// 渲染幸运口袋
function renderFavorites() {
  favoritesList.innerHTML = '';
  if (favorites.length === 0) {
    favoritesList.innerHTML = '<div class="empty-state">口袋还是空的。<br/>遇到喜欢的转运金句，点一下“☆ 收藏”吧！</div>';
    return;
  }

  favorites.forEach((fav, idx) => {
    const el = document.createElement('div');
    el.className = 'fav-item';
    el.innerHTML = `
      <div class="fav-event">${escapeHtml(fav.styleName)} · ${escapeHtml(fav.event)}</div>
      <p class="fav-quote">“${escapeHtml(fav.quote)}”</p>
      <div class="fav-actions">
        <button type="button" class="card-btn fav-copy">复制</button>
        <button type="button" class="card-btn fav-del">移除</button>
      </div>
    `;
    el.querySelector('.fav-copy').addEventListener('click', () => copyText(fav.quote));
    el.querySelector('.fav-del').addEventListener('click', () => {
      favorites.splice(idx, 1);
      saveFavorites();
      renderFavorites();
    });
    favoritesList.appendChild(el);
  });
}

// 事件绑定
unluckyInput.addEventListener('input', () => {
  clearInputBtn.hidden = unluckyInput.value.length === 0;
});

unluckyInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    handleGenerate(false);
  }
});

clearInputBtn.addEventListener('click', () => {
  unluckyInput.value = '';
  clearInputBtn.hidden = true;
  unluckyInput.focus();
});

presetChips.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  unluckyInput.value = chip.dataset.text;
  clearInputBtn.hidden = false;
  handleGenerate(false);
});

stylePills.addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill) return;
  stylePills.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');
  currentStyle = pill.dataset.style;
  if (currentEvent && !resultsSection.hidden) {
    handleGenerate(false);
  }
});

generateBtn.addEventListener('click', () => handleGenerate(false));
shuffleBtn.addEventListener('click', () => handleGenerate(true));

// 抽屉开关
function toggleDrawer(open) {
  favoritesDrawer.setAttribute('aria-hidden', String(!open));
  if (open) renderFavorites();
}

favoritesToggleBtn.addEventListener('click', () => toggleDrawer(true));
closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
drawerBackdrop.addEventListener('click', () => toggleDrawer(false));

// 设置弹窗开关
function toggleModal(open) {
  settingsModal.setAttribute('aria-hidden', String(!open));
  if (open && apiConfig) {
    apiBaseUrlInput.value = apiConfig.baseUrl || '';
    apiKeyInput.value = apiConfig.apiKey || '';
    apiModelInput.value = apiConfig.model || '';
  }
}

settingsBtn.addEventListener('click', () => toggleModal(true));
closeModalBtn.addEventListener('click', () => toggleModal(false));
modalBackdrop.addEventListener('click', () => toggleModal(false));

saveApiBtn.addEventListener('click', () => {
  const baseUrl = apiBaseUrlInput.value.trim();
  const apiKey = apiKeyInput.value.trim();
  const model = apiModelInput.value.trim();
  if (!baseUrl || !apiKey) {
    showToast('请填写完整的 Base URL 和 API Key');
    return;
  }
  apiConfig = { baseUrl, apiKey, model };
  localStorage.setItem(STORAGE_API, JSON.stringify(apiConfig));
  updateModeIndicator();
  toggleModal(false);
  showToast('已启用 AI 实时炼金模式 ✨');
});

clearApiBtn.addEventListener('click', () => {
  apiConfig = null;
  localStorage.removeItem(STORAGE_API);
  apiBaseUrlInput.value = '';
  apiKeyInput.value = '';
  apiModelInput.value = '';
  updateModeIndicator();
  toggleModal(false);
  showToast('已恢复本地哲学意象引擎');
});

// 初始化
updateModeIndicator();
updateFavCount();
