/*
 * 学信网学籍重写 - 调试版（只打印，不改）
 * 目的：确认 Loon 是否真的抓到了带学籍字段的响应
 */
const body = $response.body;
console.log('=== xueji DEBUG ===');
console.log('url: ' + $request.url);
console.log('status: ' + ($response.status || 'n/a'));
console.log('bodyLen: ' + (body ? body.length : 'null'));
if (body) {
  const cut = body.substring(0, 400).replace(/\s+/g, ' ');
  console.log('head: ' + cut);
  ['rxrq', 'byrq', 'xjzt', 'xz', 'yxmc'].forEach(function (k) {
    console.log('has:' + k + ' => ' + body.indexOf('"' + k + '"'));
  });
} else {
  console.log('body 为空（可能是页面 HTML / 被压缩 / 未解密）');
}
$done({});
