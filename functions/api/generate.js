// Cloudflare Pages Function: /api/generate
// 对应路由：https://你的域名.pages.dev/api/generate

const STYLE_DESCRIPTIONS = {
  fairy: 'fairy（万物有灵/温柔童话风：现象学拟人共情、主客体移位，把意外写成万物的温柔互动）',
  sushi: 'sushi（东坡旷达风：道家齐物、举重若轻，不回避狼狈但四两拨千斤）',
  destiny: 'destiny（宇宙伏笔风：尼采命运之爱、因果倒置，把坏事写成好运的预付或伏笔）',
  absurd: 'absurd（荒诞幽默风：存在主义自嘲、反差喜剧感，用幽默封神）',
};

const SYSTEM_PROMPT = `你是一位精通东西方哲学与文学修辞的“语言炼金术士”，擅长把人遇到的倒霉事，转化为高情商、有余味、能瞬间让人破涕为笑的“幸运叙事”。

严格遵守以下原则：
1. 绝对禁止使用空洞鸡汤（如“没关系”“都会过去的”“加油”“塞翁失马”“一切都是最好的安排”等陈词滥调）。
2. 必须紧扣用户输入中的具体意象、物品或细节（例如蛋糕->甜、雨->抛光、电脑蓝屏->彩排、迟到->风的挽留），使用通感、拟人、因果倒置或举重若轻的手法。
3. 每条回答控制在 15~48 个汉字，口语化但有文学质感，像聪明温柔的朋友脱口而出。
4. 仅返回合法 JSON 数组，不要包含 markdown 代码块标记或其他多余文字。每个元素格式严格为：
{"style": "风格key", "quote": "高情商回答", "note": "炼金心法：一句话点破背后的哲学或修辞巧思"}`;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const apiKey = env.AI_API_KEY;
  const baseUrl = (env.AI_BASE_URL || 'https://api.deepseek.com/v1').replace(/\/+$/, '');
  const model = env.AI_MODEL || 'deepseek-chat';

  if (!apiKey) {
    return jsonResponse(
      { ok: false, fallback: true, error: '服务端尚未配置 AI_API_KEY 环境变量' },
      503
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const text = String(body.text || '').trim();
    const styleFilter = String(body.styleFilter || 'all');

    if (!text) {
      return jsonResponse({ ok: false, error: '请输入倒霉事件' }, 400);
    }
    if (text.length > 300) {
      return jsonResponse({ ok: false, error: '输入内容请控制在 300 字以内' }, 400);
    }

    const validStyles = ['fairy', 'sushi', 'destiny', 'absurd'];
    const targetStyles = validStyles.includes(styleFilter) ? [styleFilter] : validStyles;

    const userPrompt = `倒霉事件：「${text}」\n请为以下风格分别生成 1 条转化结果：${targetStyles
      .map((k) => STYLE_DESCRIPTIONS[k])
      .join('；')}`;

    const upstreamRes = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.92,
      }),
    });

    if (!upstreamRes.ok) {
      const errText = await upstreamRes.text();
      return jsonResponse(
        {
          ok: false,
          error: `上游模型请求失败 (${upstreamRes.status})`,
          detail: errText.slice(0, 200),
        },
        502
      );
    }

    const data = await upstreamRes.json();
    const content = data?.choices?.[0]?.message?.content?.trim() || '';
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return jsonResponse({ ok: false, error: '模型返回格式无法解析' }, 502);
    }

    const results = parsed.filter((item) => validStyles.includes(item.style) && item.quote);
    return jsonResponse({ ok: true, results }, 200);
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || '服务器内部错误' }, 500);
  }
}
