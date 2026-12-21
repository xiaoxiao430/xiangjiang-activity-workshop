// Offline Word export. The ZIP contains editable WordprocessingML, with no remote resources.
(() => {
  'use strict';
  const ns = 'http://schemas.openxmlformats.org';
  const w = ns + '/wordprocessingml/2006/main';
  const rel = ns + '/officeDocument/2006/relationships';
  const docType = 'application/vnd.openxmlformats-officedocument.wordprocessingml';
  const blue = '2359EA', navy = '142C59', muted = '526680', ink = '203651';
  const font = '<w:rFonts w:ascii="Microsoft YaHei" w:hAnsi="Microsoft YaHei" w:eastAsia="Microsoft YaHei" w:cs="Microsoft YaHei"/>';
  const sections = [
    ['目的意义', '学生遇到了什么困难？希望有什么改变？'],
    ['可量化目标', '到什么时候，多少人交出什么成果，怎样算达标？'],
    ['组织架构', '谁总负责？各项任务分别交给谁？'],
    ['执行计划', '从活动日往前推，每个节点要交付什么？'],
    ['操作流程', '当天每个环节用几分钟？谁带着学生做什么？'],
    ['物资后勤保障', '场地、设备、材料和经费由谁在何时落实？'],
    ['风险应急预案', '哪些情况最可能发生？谁来处理，怎么调整？'],
    ['复盘考核评价', '谁来核对目标、整理作品、跟进下一次改进？']
  ];
  const xml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  // Match XML 1.0 Char by Unicode code point, preserving valid surrogate pairs.
  const clean = value => String(value ?? '')
    .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '')
    .replace(/\r\n?|[\u2028\u2029]/g, '\n').trim();
  const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const number = i => String(i + 1).padStart(2, '0');

  function format(size = 22, color = ink, bold = false) {
    return `<w:rPr>${font}<w:b w:val="${+bold}"/><w:bCs w:val="${+bold}"/><w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/><w:lang w:val="zh-CN" w:eastAsia="zh-CN"/></w:rPr>`;
  }

  function run(text, size, color, bold) {
    const content = escape(text).replace(/\t/g, '</w:t><w:tab/><w:t xml:space="preserve">')
      .replace(/\n/g, '</w:t><w:br/><w:t xml:space="preserve">');
    return `<w:r>${format(size, color, bold)}<w:t xml:space="preserve">${content}</w:t></w:r>`;
  }

  function p(runs, { style = 'Normal', before = 0, after = 0, height = 360,
      keep = false, page = false, center = false, tabs = '' } = {}) {
    return `<w:p><w:pPr><w:pStyle w:val="${style}"/>${keep ? '<w:keepNext/>' : ''}${page ? '<w:pageBreakBefore/>' : ''}
      ${tabs}<w:wordWrap w:val="0"/><w:spacing w:before="${before}" w:after="${after}" w:line="${height}" w:lineRule="atLeast"/>
      ${center ? '<w:jc w:val="center"/>' : ''}</w:pPr>${runs}</w:p>`;
  }

  const width = 9506;
  const tabStop = (pos, leader = 'none') => `<w:tabs><w:tab w:val="right" w:leader="${leader}" w:pos="${pos}"/></w:tabs>`;
  const writingLine = (n = 1) => Array.from({ length: n }, (_, i) =>
    p(run('\t', 20, '9DB1CF'), { height: 400, tabs: tabStop(width - 80, 'underscore'), keep: i < n - 1 })
  ).join('');
  const body = text => text.split('\n').map(line => p(run(line))).join('');

  function plan({ title, team, items, status, count }) {
    const intro = p(run('学科组活动方案', 42, '000000', true), { style: 'Title', height: 600, after: 180, keep: true });
    const field = (label, value) => p(run(label + '    ', 21, blue, true) + run(clean(value) || '\t', 22, clean(value) ? navy : 'B3C3DA'),
      { height: 420, keep: true, tabs: tabStop(width - 80, 'underscore') });
    return intro + p(run('八要素已填写 '+count+' / 8 项    ·    '+status,21,blue,true),{height:375,after:80}) + field('活动名称', title) + field('负责组别', team) +
      sections.map(([label, prompt], i) => {
        const text = clean(items[i]);
        const heading = run(number(i) + '    ', 24, blue, true) + run(label, 25, navy, true) +
          (text ? '' : run('      ' + prompt, 19, muted));
        return p(heading, { style: 'Heading1', height: 390, before: text ? 165 : 130, after: 40, keep: true }) +
          (text ? body(text) : writingLine(2));
      }).join('');
  }

  function review({ questions, checks, comment, reviewer, tests, verifyTests, status }) {
    const rows = Array.from({ length: 10 }, (_, i) => [number(i), clean(questions[i]), checks[i] === true ? '已核对' : '待核对']);
    const count = rows.filter(row => row[2] === '已核对').length;
    const title = p(run('提交前自查', 38, '000000', true), { style: 'Heading1', height: 580, after: 120, keep: true, page: true });
    const summary = p(run(`已核对 ${count} 项`, 22, blue, true) + run(`      待核对 ${10 - count} 项`, 22, muted),
      { height: 400, after: 220, keep: true });
    const widths = [1000, width - 2680, 1680];
    const grid = widths.map(n => `<w:gridCol w:w="${n}"/>`).join('');
    const borders = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(side =>
      `<w:${side} w:val="single" w:sz="4" w:color="D9D9D9"/>`).join('');
    const margins = ['top', 'left', 'bottom', 'right'].map((side, i) =>
      `<w:${side} w:w="${i % 2 ? 180 : 135}" w:type="dxa"/>`).join('');
    const table = [['序号', '自查项目', '核对结果'], ...rows].map((row, i) => {
      const fill = i === 0 ? navy : (i % 2 ? 'FFFFFF' : 'F4F7FD');
      const cells = row.map((text, j) => {
        const color = i === 0 ? 'FFFFFF' : j === 1 ? ink : j === 2 && text === '已核对' ? blue : muted;
        const para = p(run(text, 21, color, !i || j === 2), { center: j !== 1, height: 345 });
        return `<w:tc><w:tcPr><w:tcW w:w="${widths[j]}" w:type="dxa"/><w:shd w:val="clear" w:fill="${fill}"/><w:vAlign w:val="center"/></w:tcPr>${para}</w:tc>`;
      }).join('');
      return `<w:tr><w:trPr>${row[1].length < 300 ? '<w:cantSplit/>' : ''}${i ? '' : '<w:tblHeader/>'}</w:trPr>${cells}</w:tr>`;
    }).join('');
    const notes = p(run('邻组意见与本组修改办法', 26, navy, true), { style: 'Heading1', before: 360, after: 120, height: 420, keep: true }) +
      (clean(comment) ? body(clean(comment)) : writingLine(3));
    const inspection=p(run('学科组长验收记录',36,navy,true),{style:'Heading1',page:true,keep:true,after:160,height:550})+
      p(run('验收状态    '+status+'        复核人    '+(clean(reviewer)||'待填写'),21,blue,true),{height:400,after:160})+
      verifyTests.map(([name,hint],i)=>p(run(number(i)+'    '+name,25,navy,true),{style:'Heading1',height:450,before:200,keep:true})+p(run(hint,20,muted),{height:360,after:90,keep:true})+(clean(tests[i])?body(clean(tests[i])):writingLine(3))).join('')+
      p(run('未通过的项目由执笔人修改，组长复核后再报送。',21,muted),{before:300,height:380});
    return title + summary + `<w:tbl><w:tblPr><w:tblW w:w="${width}" w:type="dxa"/><w:tblBorders>${borders}</w:tblBorders>
      <w:tblLayout w:type="fixed"/><w:tblCellMar>${margins}</w:tblCellMar></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${table}</w:tbl>` + notes + inspection;
  }

  function styles() {
    const paragraph = (id, name, props, rPr) =>
      `<w:style w:type="paragraph" ${id === 'Normal' ? 'w:default="1"' : ''} w:styleId="${id}"><w:name w:val="${name}"/>
       ${id === 'Normal' ? '' : '<w:basedOn w:val="Normal"/>'}<w:next w:val="Normal"/><w:qFormat/><w:pPr>${props}</w:pPr>${rPr}</w:style>`;
    return `<w:styles xmlns:w="${w}"><w:docDefaults><w:rPrDefault>${format()}</w:rPrDefault></w:docDefaults>
      ${paragraph('Normal', 'Normal', '<w:widowControl/>', format())}
      ${paragraph('Title', 'Title', '<w:keepNext/>', format(42, '000000', true))}
      ${paragraph('Heading1', 'heading 1', '<w:keepNext/><w:outlineLvl w:val="0"/>', format(25, navy, true))}</w:styles>`;
  }

  function footer() {
    const page = '<w:fldSimple w:instr="PAGE">' + run('1', 18, blue, true) + '</w:fldSimple>';
    const label = run('赣州经开区厚德外国语学校    香江路校区    教科研处\t', 18, muted);
    return `<w:ftr xmlns:w="${w}">${p(label + page, { height: 300, tabs: tabStop(width - 40) })}</w:ftr>`;
  }

  function packageDraft(data) {
    const { zipSync, strToU8 } = window.fflate;
    const parts = { document: 'document.main', styles: 'styles', footer1: 'footer' };
    const relationships = entries => `<Relationships xmlns="${ns}/package/2006/relationships">${entries.map(([id, kind, file]) =>
      `<Relationship Id="${id}" Type="${rel}/${kind}" Target="${file}"/>`).join('')}</Relationships>`;
    const files = {
      '[Content_Types].xml': `<Types xmlns="${ns}/package/2006/content-types">
        <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
        <Default Extension="xml" ContentType="application/xml"/>
        ${Object.entries(parts).map(([file, type]) => `<Override PartName="/word/${file}.xml" ContentType="${docType}.${type}+xml"/>`).join('')}</Types>`,
      '_rels/.rels': relationships([['rId1', 'officeDocument', 'word/document.xml']]),
      'word/_rels/document.xml.rels': relationships([['rId1', 'styles', 'styles.xml'], ['rId2', 'footer', 'footer1.xml']]),
      'word/styles.xml': styles(),
      'word/footer1.xml': footer(),
      'word/document.xml': `<w:document xmlns:w="${w}" xmlns:r="${rel}"><w:body>${plan(data)}${review(data)}
        <w:sectPr><w:footerReference w:type="default" r:id="rId2"/><w:pgSz w:w="11906" w:h="16838"/>
        <w:pgMar w:top="970" w:right="1200" w:bottom="1120" w:left="1200" w:header="480" w:footer="530" w:gutter="0"/></w:sectPr></w:body></w:document>`
    };
    const bytes = {};
    for (const [name, source] of Object.entries(files)) bytes[name] = strToU8(xml + source);
    return new Blob([zipSync(bytes, { level: 6 })], { type: docType + '.document' });
  }

  window.exportDraft = ({ title = '', team = '', items = [], checks = [], questions = [], comment = '', reviewer='',tests=[],verifyTests=[],status='草稿',count=0 } = {}) => {
    const blob = packageDraft({ title, team, items, checks, questions, comment,reviewer,tests,verifyTests,status,count });
    const stem = clean(title).replace(/[\\/:*?"<>|\t\n]+/g, ' ').trim();
    const link = document.createElement('a');
    link.download = (stem ? Array.from(stem).slice(0, 48).join('') + '－' : '') + '学科组活动方案－'+status+'.docx';
    link.href = URL.createObjectURL(blob);
    document.body.appendChild(link);
    try { link.click(); } finally {
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }
    return blob;
  };
})();
