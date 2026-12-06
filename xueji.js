/*
 * 学籍重写 - Loon 脚本
 * 用于重写学信档案接口返回的学籍信息字段
 * 配套插件：学籍重写.plugin
 */

const rules = [
  { pattern: /"rxrq":"(?:\\u[0-9a-fA-F]{4}\\u[0-9a-fA-F]{4}){11}"/g, replacement: '"rxrq":"2026年09月01日"' },
  { pattern: /"byrq":"(?:\\u[0-9a-fA-F]{4}\\u[0-9a-fA-F]{4}){11}"/g, replacement: '"byrq":"2030年06月30日"' },
  { pattern: /"xjzt":"[^"]*"/g, replacement: '"xjzt":"在籍（注册学籍）"' },
  { pattern: /"xz":"[^"]*"/g, replacement: '"xz":"4年"' },
  { pattern: /"yxmc":"[^"]*"/g, replacement: '"yxmc":"清华大学"' },
];

let body = $response.body;
if (body) {
  for (const r of rules) {
    body = body.replace(r.pattern, r.replacement);
  }
  $done({ body });
} else {
  $done({});
}
