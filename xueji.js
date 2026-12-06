/*
 * 学信网学籍重写 - Loon 脚本
 * 同时处理：JSON 字段 + HTML 页面里的同名单元格/文本
 * Loon 日志里搜 xueji 可看到命中情况
 */
const $ = new Env('学籍重写');

// 需要替换的新值
const NEW = {
  rxrq: '2026年09月01日',
  byrq: '2030年06月30日',
  xjzt: '在籍（注册学籍）',
  xz: '4年',
  yxmc: '清华大学',
};

let body = $response.body;
console.log('xueji: url=' + $request.url);
console.log('xueji: bodyLen=' + (body ? body.length : 'null'));
console.log('xueji: head=' + (body ? body.substring(0, 160).replace(/\s+/g, ' ') : ''));

if (!body) {
  console.log('xueji: empty body, skip');
  $done({});
} else {
  const hit = [];

  // 1) JSON 字段："key":"value"  （兼容 \u 转义与普通文本）
  for (const k in NEW) {
    const re = new RegExp('("' + k + '"\\s*:\\s*")((?:\\\\.|[^"\\\\])*)(")', 'g');
    if (re.test(body)) {
      hit.push('json:' + k);
      body = body.replace(re, function (m, p1, p2, p3) { return p1 + NEW[k] + p3; });
    }
  }

  // 2) HTML：<... id="key" ...>旧值</...>
  for (const k in NEW) {
    const re = new RegExp('(id="' + k + '"[^>]*>)([^<]*)(<)', 'g');
    if (re.test(body)) {
      hit.push('html:' + k);
      body = body.replace(re, function (m, p1, p2, p3) { return p1 + NEW[k] + p3; });
    }
  }

  // 3) HTML 表格：<td>标签</td><td>旧值</td>
  const LABEL = {
    '入学日期': 'rxrq', '毕业日期': 'byrq', '学籍状态': 'xjzt',
    '学制': 'xz', '院校名称': 'yxmc', '院校': 'yxmc',
  };
  for (const label in LABEL) {
    const k = LABEL[label];
    const re = new RegExp('(<td[^>]*>\\s*' + label + '\\s*[:：]?\\s*</td>\\s*<td[^>]*>)([^<]*)(</td>)', 'g');
    if (re.test(body)) {
      hit.push('td:' + label);
      body = body.replace(re, function (m, p1, p2, p3) { return p1 + NEW[k] + p3; });
    }
  }

  console.log('xueji: matched=' + (hit.length ? hit.join(',') : 'none'));
  $done({ body });
}

function Env(name) {
  return { name: name };
}
