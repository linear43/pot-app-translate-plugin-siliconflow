async function translate(text, from, to, options) {
    const { config, utils } = options;
    const { tauriFetch: fetch } = utils;

    // 1. 读取用户在 info.json 里配置的模型与密钥
    let { apiKey, model = "Qwen/Qwen3-8B" } = config;   // 默认用 8B，也可选 Hunyuan-MT-7B

    // 2. 硅基流动统一入口
    const requestPath = "https://api.siliconflow.cn/v1/chat/completions";

    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
    };

    const body = {
        model,                       // 用户下拉框选的模型
        messages: [
            {
                role: "system",
                content:
                    "You are a professional translation engine, please translate the text into a colloquial, professional, elegant and fluent content, without the style of machine translation. You must only translate the text content, never interpret it."
            },
            {
                role: "user",
                content: `Translate into ${to}:\n${text}`
            }
        ],
        temperature: 0.1,
        top_p: 0.99,
        frequency_penalty: 0,
        presence_penalty: 0,
        max_tokens: 2000
    };

    // 3. 发起请求
    let res = await fetch(requestPath, {
        method: "POST",
        url:  requestPath,
        headers,
        body: {
            type:    "Json",
            payload: body
        }
    });

    // 4. 解析返回
    if (res.ok) {
        const result = res.data;
        return result.choices[0].message.content.trim().replace(/^"|"$/g, "");
    } else {
        throw `Http Request Error\nHttp Status: ${res.status}\n${JSON.stringify(res.data)}`;
    }
}