/* ===== 模拟数据 ===== */
const workbenchItems = [
  {icon:'📅',label:'今日待拜访',value:'3',color:'#2563EB',action:"showPage('page-visit')"},
  {icon:'🔄',label:'待跟进客户',value:'5',color:'#F59E0B',action:"showPage('page-visit')"},
  {icon:'🔔',label:'最新预警',value:'6',color:'#EF4444',action:"showPage('page-subscribe')"},
  {icon:'📄',label:'我的方案',value:'2',color:'#10B981',action:"alert('我的销售方案（原型演示）')"},
  {icon:'📸',label:'随手采',value:'',color:'#7C3AED',action:"showQuickCollect()"}
];

const datasets = [
  {id:1,name:'长三角化工原料现货价格日报',source:'数据资产平台',sourceTag:'tag-blue',type:'价格行情',
   score:92,price:'¥12,000/年',update:'每日更新',coverage:'长三角地区',
   fields:['品名','规格','价格','涨跌','日期','产地'],
   desc:'覆盖乙烯、丙烯、甲醇、苯乙烯等30+化工品种的每日现货报价，含主要交易市场价格、涨跌幅及趋势分析。'},
  {id:2,name:'华东化工供应商评级数据库',source:'可信空间·化工节点',sourceTag:'tag-green',type:'供应商',
   score:87,price:'¥8,500/年',update:'月度更新',coverage:'华东六省一市',
   fields:['企业名称','信用评级','产能','合规状态','履约率','风险等级'],
   desc:'华东地区2,800+化工企业的综合评级数据，含工商信息、环保合规、安全生产、司法风险等多维度评估。'},
  {id:3,name:'全国化工品库存与产能监测',source:'数据资产平台',sourceTag:'tag-blue',type:'库存产能',
   score:89,price:'¥15,000/年',update:'周度更新',coverage:'全国',
   fields:['品种','区域','库存量','产能利用率','开工率','环比变化'],
   desc:'覆盖全国主要化工品种的库存水位、产能利用率、开工率等核心指标，支持区域和品种维度的交叉分析。'},
  {id:4,name:'化工行业招投标信息聚合',source:'企业地图',sourceTag:'tag-orange',type:'招投标',
   score:78,price:'¥6,000/年',update:'实时更新',coverage:'全国',
   fields:['项目名称','招标单位','预算金额','截止日期','地区','类型'],
   desc:'全国化工行业招投标、技改项目、环保治理工程等公开信息聚合，支持关键词订阅和智能匹配。'},
  {id:5,name:'长三角化工物流健康指数',source:'物流健康指数',sourceTag:'tag-red',type:'物流指数',
   score:85,price:'¥5,000/年',update:'周度更新',coverage:'长三角地区',
   fields:['区域','运力指数','运价指数','时效指数','综合健康度','趋势'],
   desc:'基于长三角地区化工品物流运输数据构建的综合健康度指数，反映区域物流运力、成本和时效的动态变化。'}
];

/* ===== 首页渲染 ===== */
function renderHome() {
  // 工作台卡片（上3下2布局）
  const top3 = workbenchItems.slice(0,3);
  const bot2 = workbenchItems.slice(3);
  document.getElementById('homeWorkbench').innerHTML =
    `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">` +
    top3.map(w =>
      `<div onclick="${w.action}" style="background:#fff;border-radius:12px;padding:12px 8px;box-shadow:var(--shadow);cursor:pointer;text-align:center">
        <div style="width:36px;height:36px;border-radius:10px;background:${w.color}15;display:flex;align-items:center;justify-content:center;font-size:18px;margin:0 auto">${w.icon}</div>
        ${w.value?`<div style="font-size:20px;font-weight:700;color:${w.color};margin-top:4px">${w.value}</div>`:''}
        <div style="font-size:11px;color:var(--gray-500);margin-top:2px">${w.label}</div></div>`
    ).join('') + `</div>` +
    `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">` +
    bot2.map(w =>
      `<div onclick="${w.action}" style="background:#fff;border-radius:12px;padding:14px;box-shadow:var(--shadow);cursor:pointer;display:flex;align-items:center;gap:10px">
        <div style="width:40px;height:40px;border-radius:12px;background:${w.color}15;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${w.icon}</div>
        <div><div style="font-size:13px;font-weight:600;color:var(--gray-800)">${w.label}</div>
          ${w.value?`<div style="font-size:11px;color:var(--gray-400);margin-top:1px">${w.value} 份</div>`:`<div style="font-size:11px;color:${w.color};margin-top:1px">随时记录价格</div>`}</div></div>`
    ).join('') + `</div>`;

  document.getElementById('homeRecommend').innerHTML = datasets.slice(0,3).map(d =>
    `<div class="card" onclick="showDetail(${d.id})" style="cursor:pointer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="flex:1"><div style="font-size:14px;font-weight:600;line-height:1.4">${d.name}</div>
        <div style="display:flex;gap:6px;margin-top:6px"><span class="tag ${d.sourceTag}">${d.source}</span><span class="tag tag-green">${d.type}</span></div></div>
        <div style="text-align:center;margin-left:12px"><div style="font-size:24px;font-weight:700;color:var(--primary)">${d.score}</div><div style="font-size:10px;color:var(--gray-400)">质量评分</div></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--gray-100)">
        <span style="font-size:12px;color:var(--gray-400)">${d.update} · ${d.coverage}</span>
        <span style="font-size:14px;font-weight:600;color:var(--primary)">${d.price}</span>
      </div></div>`
  ).join('');

  document.getElementById('homeHot').innerHTML = `<div style="padding:0 16px;display:flex;gap:10px;overflow-x:auto;padding-bottom:4px">` +
    datasets.slice(1,5).map((d,i) =>
      `<div onclick="showDetail(${d.id})" style="min-width:200px;background:#fff;border-radius:12px;padding:14px;box-shadow:var(--shadow);cursor:pointer">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
          <div style="width:20px;height:20px;background:${i<2?'var(--primary)':'var(--warning)'};color:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${i+1}</div>
          <span class="tag ${d.sourceTag}" style="font-size:10px">${d.source}</span></div>
        <div style="font-size:13px;font-weight:500;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${d.name}</div>
        <div style="margin-top:8px;font-size:12px;color:var(--primary);font-weight:600">${d.price}</div></div>`
    ).join('') + `</div>`;

  const alerts = [
    {title:'螺纹钢价格上涨 6.2%',time:'10分钟前',level:'danger',desc:'华东地区螺纹钢现货价格突破4,200元/吨'},
    {title:'供应商「华鑫化工」新增司法风险',time:'1小时前',level:'warning',desc:'新增一条被执行人信息，执行标的52万元'},
    {title:'甲醇库存降至近3月低位',time:'3小时前',level:'info',desc:'华东港口甲醇库存环比下降12.3%'}
  ];
  document.getElementById('homeAlerts').innerHTML = alerts.map(a =>
    `<div class="card-sm" onclick="showPage('page-subscribe')" style="cursor:pointer;display:flex;gap:10px;align-items:flex-start">
      <div style="width:8px;height:8px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${a.level==='danger'?'var(--danger)':a.level==='warning'?'var(--warning)':'var(--primary)'}"></div>
      <div style="flex:1"><div style="font-size:13px;font-weight:500">${a.title}</div>
      <div style="font-size:11px;color:var(--gray-400);margin-top:2px">${a.desc}</div></div>
      <span style="font-size:10px;color:var(--gray-400);white-space:nowrap">${a.time}</span></div>`
  ).join('');
}
renderHome();
