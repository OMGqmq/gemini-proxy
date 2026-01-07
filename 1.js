export default {
  async fetch(request, env, ctx) {
    // 1. 解析原始请求的 URL
    const url = new URL(request.url);

    // 2. 将目标域名修改为 Google Gemini 的官方 API 地址
    url.hostname = 'generativelanguage.googleapis.com';

    // 3. 构建新的请求
    // 注意：我们要把原始请求的所有信息（包括 Method, Headers, Body）都转发过去
    const newRequest = new Request(url, request);

    // 4. 发送请求给 Google，并等待响应
    const response = await fetch(newRequest);

    // 5. 将 Google 的响应原封不动地返回给你的机器人
    return response;
  },
};
