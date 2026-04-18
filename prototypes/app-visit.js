/* ===== 拜访模块 ===== */
let visitRendered = false;
function renderVisitPage() {
  if (visitRendered) return; visitRendered = true;
  const visits = [
    {company:'华鑫化工有限公司',date:'2025-04-18',status:'进行中',statusColor:'var(--primary)',industry:'化工制造',contact:'王总'},
    {company:'长江钢铁集团',date:'2025-04-15',status:'已完成',statusColor:'var(--success)',industry:'钢铁冶金',contact:'李经理'},
    {company:'东方物流股份有限公司',date:'2025-04-12',status:'已完成',statusColor:'var(--success)',industry:'工业物流',contact:'赵总'},
    {company:'绿源环保科技',date:'2025-04-10',status:'待跟进',statusColor:'var(--warning)',industry:'环保服务',contact:'陈经理'}
  ];

  let html = `<div style="padding:12px 16px">
    <div style="background:#fff;border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:8px;box-shadow:var(--shadow);margin-bottom:12px">
      <svg width="16" height="16" fill="none" stroke="var(--gray-400)" stroke-width="2"><circle cx="7" cy="7" r="5.5"/><path d="M12 12l3.5 3.5"/></svg>
      <input type="text" placeholder="搜索企业名称..." style="border:none;background:none;outline:none;font-size:14px;width:100%;color:var(--gray-800)"></div></div>`;

  // 统计卡片
  html += `<div style="display:flex;gap:10px;padding:0 16px;margin-bottom:12px">
    ${[{n:'本月拜访',v:'12',c:'var(--primary)'},{n:'待跟进',v:'3',c:'var(--warning)'},{n:'已收集',v:'28',c:'var(--success)'}].map(s=>
      `<div style="flex:1;background:#fff;border-radius:10px;padding:12px;text-align:center;box-shadow:var(--shadow)">
        <div style="font-size:22px;font-weight:700;color:${s.c}">${s.v}</div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:2px">${s.n}</div></div>`
    ).join('')}</div>`;

  // 拜访列表
  html += `<div class="section-title">拜访记录</div>`;
  html += visits.map(v=>
    `<div class="card" onclick="showVisitProfile('${v.company}')" style="cursor:pointer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div><div style="font-size:15px;font-weight:600">${v.company}</div>
          <div style="display:flex;gap:6px;margin-top:6px"><span class="tag tag-blue">${v.industry}</span><span style="font-size:12px;color:var(--gray-400)">联系人：${v.contact}</span></div></div>
        <span class="tag" style="background:${v.statusColor}20;color:${v.statusColor}">${v.status}</span></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:1px solid var(--gray-100)">
        <span style="font-size:11px;color:var(--gray-400)">${v.date}</span>
        <svg width="16" height="16" fill="none" stroke="var(--gray-300)" stroke-width="2"><path d="M6 12l4-4-4-4"/></svg></div></div>`
  ).join('');
  html += `<div style="height:20px"></div>`;

  document.getElementById('visitContent').innerHTML = html;
}

/* ===== 企业画像页 ===== */
function showVisitProfile(company) {
  let html = `<div style="padding:16px">
    <!-- 企业搜索 -->
    <div style="background:#fff;border-radius:10px;padding:10px 14px;display:flex;align-items:center;gap:8px;box-shadow:var(--shadow);margin-bottom:16px">
      <svg width="16" height="16" fill="none" stroke="var(--gray-400)" stroke-width="2"><circle cx="7" cy="7" r="5.5"/><path d="M12 12l3.5 3.5"/></svg>
      <input type="text" value="${company||'输入企业名称或信用代码'}" style="border:none;background:none;outline:none;font-size:14px;width:100%;color:var(--gray-800)">
      <div style="background:var(--primary);color:#fff;font-size:11px;padding:4px 10px;border-radius:6px;white-space:nowrap;cursor:pointer">AI生成</div></div></div>`;

  // 企业基本信息
  html += `<div class="card">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
      <div class="avatar" style="width:48px;height:48px;font-size:18px">华</div>
      <div><div style="font-size:16px;font-weight:700">华鑫化工有限公司</div>
        <div style="display:flex;gap:4px;margin-top:4px"><span class="tag tag-blue">化工制造</span><span class="tag tag-green">规上企业</span><span class="tag tag-orange">高新技术</span></div></div></div>
    ${[{l:'统一社会信用代码',v:'91320000MA1XXXXX'},{l:'成立日期',v:'2008-03-15'},{l:'注册资本',v:'5,000万元'},{l:'法定代表人',v:'张某某'},{l:'员工规模',v:'500-999人'},{l:'经营范围',v:'化工原料及产品的生产、销售...'}].map(r=>
      `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--gray-100)">
        <span style="font-size:12px;color:var(--gray-500)">${r.l}</span><span style="font-size:12px;font-weight:500;max-width:180px;text-align:right">${r.v}</span></div>`
    ).join('')}</div>`;

  // 风险提示
  html += `<div class="card" style="border-left:3px solid var(--warning)">
    <div style="font-size:14px;font-weight:600;margin-bottom:8px;display:flex;align-items:center;gap:6px">
      <svg width="16" height="16" fill="var(--warning)"><path d="M8 1L1 14h14L8 1zm0 4v4m0 2v1"/></svg>风险提示</div>
    <div style="font-size:12px;color:var(--gray-600);line-height:1.6">
      · 近6个月新增 <b style="color:var(--warning)">2条</b> 司法涉诉信息<br>
      · 环保处罚记录 <b style="color:var(--danger)">1条</b>（2024年12月）<br>
      · 经营状态正常，无失信/限高记录</div></div>`;

  // 行业数据摘要
  html += `<div class="card">
    <div style="font-size:14px;font-weight:600;margin-bottom:10px">行业数据摘要（AI生成）</div>
    <div style="font-size:12px;color:var(--gray-600);line-height:1.8">
      该企业所在的<b>精细化工</b>行业，当前行业开工率约 <b style="color:var(--primary)">72.3%</b>，较上月提升2.1个百分点。主要原料甲醇价格近一周上涨 <b style="color:var(--danger)">3.8%</b>，丙烯价格持平。华东地区同行业企业约 <b>1,200家</b>，该企业产能规模处于行业 <b style="color:var(--primary)">前15%</b>。</div></div>`;

  // 底部双场景入口
  html += `<div style="padding:0 16px 20px">
    <div style="font-size:14px;font-weight:600;margin-bottom:10px">拜访操作</div>
    <div style="display:flex;gap:10px">
      <div onclick="showPushData()" style="flex:1;background:linear-gradient(135deg,#2563EB,#1D4ED8);border-radius:12px;padding:16px;cursor:pointer">
        <div style="font-size:28px;margin-bottom:6px">📤</div>
        <div style="color:#fff;font-size:15px;font-weight:600">向客户推数据</div>
        <div style="color:rgba(255,255,255,.7);font-size:11px;margin-top:4px">AI 推荐该企业可能需要的数据产品，生成销售方案</div>
      </div>
      <div onclick="showPage('page-visit-interview')" style="flex:1;background:linear-gradient(135deg,#10B981,#059669);border-radius:12px;padding:16px;cursor:pointer">
        <div style="font-size:28px;margin-bottom:6px">📥</div>
        <div style="color:#fff;font-size:15px;font-weight:600">从客户收数据</div>
        <div style="color:rgba(255,255,255,.7);font-size:11px;margin-top:4px">收集企业的生产、销售、库存等数据资产信息</div>
      </div>
    </div></div>`;

  document.getElementById('visitProfileContent').innerHTML = html;
  showPage('page-visit-profile');
}

/* ===== 访谈清单页 ===== */
function renderInterviewPage() {
  const sections = [
    {title:'企业数据资产摸底',icon:'💾',questions:[
      {q:'企业目前有哪些数字化系统？',hint:'如：ERP、MES、WMS、SCM等',type:'text'},
      {q:'是否有自有的生产/销售数据积累？',hint:'',type:'radio'},
      {q:'数据存储方式？',hint:'数据库/Excel/纸质',type:'select'},
      {q:'是否愿意将数据上架到可信空间交易？',hint:'',type:'radio'}
    ]},
    {title:'原料采购信息',icon:'📦',questions:[
      {q:'主要原料品种有哪些？',hint:'如：甲醇、乙烯、丙烯等',type:'text'},
      {q:'年采购量大约多少？',hint:'按品种填写',type:'text'},
      {q:'主要供应商有哪些？',hint:'供应商名称及占比',type:'text'},
      {q:'采购价格参考来源？',hint:'如：钢联报价、期货盘面等',type:'select'}
    ]},
    {title:'产品销售信息',icon:'📊',questions:[
      {q:'主要产品品种？',hint:'',type:'text'},
      {q:'年产量/销量？',hint:'',type:'text'},
      {q:'主要销售区域？',hint:'',type:'text'},
      {q:'下游客户行业分布？',hint:'如：汽配、家电、建材等',type:'text'}
    ]},
    {title:'供应链与物流',icon:'🚛',questions:[
      {q:'物流运输方式？',hint:'公路/铁路/水运',type:'select'},
      {q:'是否有自有仓储？',hint:'',type:'radio'},
      {q:'物流成本占比约多少？',hint:'',type:'text'}
    ]},
    {title:'数据需求调研',icon:'💡',questions:[
      {q:'目前是否有采购外部数据？',hint:'',type:'radio'},
      {q:'最关注哪类数据？',hint:'价格/供应商/产能/政策',type:'select'},
      {q:'数据使用频率？',hint:'每日/每周/每月',type:'select'},
      {q:'年度数据预算范围？',hint:'',type:'text'}
    ]}
  ];

  let html = '';
  sections.forEach(s => {
    html += `<div class="section-title">${s.icon} ${s.title}</div>`;
    s.questions.forEach((q,i) => {
      html += `<div class="card-sm">
        <div style="font-size:13px;font-weight:500;margin-bottom:6px">${i+1}. ${q.q}</div>
        ${q.type==='text'?`<input type="text" placeholder="${q.hint}" style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:8px 12px;font-size:13px;outline:none">`
         :q.type==='radio'?`<div style="display:flex;gap:16px"><label style="display:flex;align-items:center;gap:4px;font-size:13px;cursor:pointer"><input type="radio" name="q_${s.title}_${i}"> 是</label><label style="display:flex;align-items:center;gap:4px;font-size:13px;cursor:pointer"><input type="radio" name="q_${s.title}_${i}"> 否</label></div>`
         :`<select style="width:100%;border:1px solid var(--gray-200);border-radius:8px;padding:8px 12px;font-size:13px;outline:none;background:#fff"><option value="">${q.hint||'请选择'}</option></select>`}
      </div>`;
    });
  });

  html += `<div style="padding:16px;display:flex;gap:10px">
    <button class="btn btn-outline" style="flex:1" onclick="alert('已保存草稿')">保存草稿</button>
    <button class="btn btn-primary" style="flex:1" onclick="alert('提交成功！AI正在分析并推荐数据产品...')">提交并推荐</button></div>`;

  document.getElementById('interviewContent').innerHTML = html;
}

/* ===== 向客户推数据页 ===== */
function showPushData() {
  let html = '';

  // AI 分析卡片
  html += `<div style="margin:12px 16px;background:linear-gradient(135deg,#EEF2FF,#E0E7FF);border-radius:12px;padding:14px">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
      <div style="width:20px;height:20px;background:var(--primary);border-radius:6px;display:flex;align-items:center;justify-content:center">
        <svg width="12" height="12" fill="#fff"><path d="M6 0L7.8 4.2 12 4.9 9 7.8 9.7 12 6 10 2.3 12 3 7.8 0 4.9 4.2 4.2z"/></svg></div>
      <span style="font-size:13px;font-weight:600;color:var(--primary)">AI 推荐分析</span></div>
    <p style="font-size:12px;color:var(--gray-600);line-height:1.6">基于华鑫化工的行业特征（精细化工）、企业规模（规上）和经营状况，AI 为您筛选了以下高匹配度数据产品，按需求优先级排序。</p></div>`;

  // 推荐数据产品列表（按优先级）
  const pushItems = [
    {name:'长三角化工原料现货价格日报',reason:'该企业主营化工原料加工，原料价格波动直接影响采购成本',match:96,priority:'刚需',prColor:'var(--danger)',price:'¥12,000/年',source:'数据资产平台'},
    {name:'华东化工供应商评级数据库',reason:'企业有500+供应商，需要系统化的供应商风控管理',match:91,priority:'强需',prColor:'var(--warning)',price:'¥8,500/年',source:'可信空间'},
    {name:'全国化工品库存与产能监测',reason:'帮助企业掌握行业产能动态，优化排产和库存策略',match:85,priority:'推荐',prColor:'var(--primary)',price:'¥15,000/年',source:'数据资产平台'},
    {name:'长三角化工物流健康指数',reason:'企业物流成本占比较高，物流指数可辅助运输决策',match:72,priority:'可选',prColor:'var(--success)',price:'¥5,000/年',source:'物流健康指数'}
  ];

  html += `<div class="section-title">推荐数据产品</div>`;
  html += pushItems.map((p,i) =>
    `<div class="card" style="cursor:pointer" onclick="showDetail(${i+1})">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="flex:1">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
            <span style="background:${p.prColor};color:#fff;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:600">${p.priority}</span>
            <span style="font-size:11px;color:var(--gray-400)">${p.source}</span></div>
          <div style="font-size:14px;font-weight:600;line-height:1.4">${p.name}</div>
          <div style="font-size:12px;color:var(--gray-500);margin-top:6px;line-height:1.5">${p.reason}</div></div>
        <div style="text-align:center;margin-left:12px;flex-shrink:0">
          <div style="width:44px;height:44px;border-radius:50%;border:3px solid var(--primary);display:flex;align-items:center;justify-content:center">
            <span style="font-size:15px;font-weight:700;color:var(--primary)">${p.match}</span></div>
          <div style="font-size:9px;color:var(--gray-400);margin-top:2px">匹配度</div></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:8px;border-top:1px solid var(--gray-100)">
        <span style="font-size:14px;font-weight:600;color:var(--primary)">${p.price}</span>
        <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();alert('已加入销售方案')">加入方案</button></div></div>`
  ).join('');

  // 生成销售方案
  html += `<div class="card" style="border:2px dashed var(--primary);background:var(--primary-light);text-align:center;cursor:pointer" onclick="alert('AI 正在生成销售方案...（原型演示）')">
    <div style="font-size:24px;margin-bottom:6px">📋</div>
    <div style="font-size:14px;font-weight:600;color:var(--primary)">一键生成销售方案</div>
    <div style="font-size:12px;color:var(--gray-500);margin-top:4px">AI 基于推荐产品自动生成针对该客户的销售方案文档</div></div>`;

  html += `<div style="height:20px"></div>`;
  document.getElementById('pushDataContent').innerHTML = html;
  showPage('page-visit-push');
}

// 收集数据的访谈清单也更新标题
const origShowPage = showPage;
showPage = function(id, push) {
  origShowPage(id, push);
  if (id === 'page-visit-interview') renderInterviewPage();
  if (id === 'page-visit-push') {} // 已在 showPushData 中渲染
  if (id === 'page-compare') renderComparePage();
};
