/*
 * 学信网学籍重写 - Loon 脚本（带调试日志）
 * 在 Loon → 日志 里可以看到 [xueji] 字样
 */
const $ = new Env('学籍重写');

const rules = [
  { key: 'rxrq', re: /("rxrq"\s*:\s*")((?:\\.|[^"\\])*)(")/g, val: 'rxrq', out: '2026年09月01日' },
  { key: 'byrq', re: /("byrq"\s*:\s*")((?:\\.|[^"\\])*)(")/g, val: 'byrq', out: '2030年06月30日' },
  { key: 'xjzt', re: /("xjzt"\s*:\s*")((?:\\.|[^"\\])*)(")/g, val: 'xjzt', out: '在籍（注册学籍）' },
  { key: 'xz', re: /("xz"\s*:\s*")((?:\\.|[^"\\])*)(")/g, val: 'xz', out: '4年' },
  { key: 'yxmc', re: /("yxmc"\s*:\s*")((?:\\.|[^"\\])*)(")/g, val: 'yxmc', out: '清华大学' },
];

let body = $response.body;
console.log('xueji: url=' + $request.url);
console.log('xueji: bodyLen=' + (body ? body.length : 'null'));
console.log('xueji: head=' + (body ? body.substring(0, 200).replace(/\s+/g,' ') : ''));

if (!body) {
  console.log('xueji: empty body, skip');
  $done({});
} else {
  let hit = [];
  for (const r of rules) {
    r.re.lastIndex = 0;
    if (r.re.test(body)) {
      hit.push(r.key);
      body = body.replace(r.re, function (m, p1, p2, p3) {
        console.log('xueji: ' + r.key + ' old=' + p2.substring(0,40));
        return p1 + r.out + p3;
      });
    }
  }
  console.log('xueji: matched=' + (hit.length ? hit.join(',') : 'none'));
  $done({ body });
}

function Env(name) {
  return { name: name };
}
