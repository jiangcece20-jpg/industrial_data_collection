/* ===== 对比分析页 ===== */
function renderComparePage() {
  const dims = ['覆盖度','时效性','完整性','准确性','性价比'];
  const colors = ['#2563EB','#7C3AED','#10B981','#F59E0B','#EF4444'];
  let html = '';

  // AI 对比摘要
  html += `<div style="margin:12px 16px;background:linear-gradient(135deg,#EEF2FF,#E0E7FF);border-radius:12px;padding:14px">
    <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
      <div style="width:20px;height:20px;background:var(--primary);border-radius:6px;display:flex;align-items:center;justify-content:center">
        <svg width="12" height="12" fill="#fff"><path d="M6 0L7.8 4.2 12 4.9 9 7.8 9.7 12 6 10 2.3 12 3 7.8 0 4.9 4.2 4.2z"/></svg></div>
      <span style="font-size:13px;font-weight:600;color:var(--primary)">AI 对比分析结论</span></div>
    <p style="font-size:12px;color:var(--gray-600);line-height:1.6">综合对比 ${datasets.length} 个数据集：<b>「长三角化工原料现货价格日报」</b>在时效性和准确性上表现最优，适合日常采购决策；<b>「华东化工供应商评级数据库」</b>在供应商风控场景下不可替代。建议组合采购以获得最佳覆盖。</p></div>`;

  // 对比表格
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">维度对比</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11px;min-width:500px">
      <tr style="background:var(--gray-50)"><th style="padding:10px 6px;text-align:left;color:var(--gray-500);border-bottom:1px solid var(--gray-200)">维度</th>
        ${datasets.slice(0,3).map(d=>`<th style="padding:10px 6px;text-align:center;color:var(--gray-700);border-bottom:1px solid var(--gray-200);max-width:100px"><div style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${d.name}</div></th>`).join('')}</tr>
      ${dims.map((dim,di)=>{
        const vals = [88+di*2, 82+di*3, 90-di*2];
        return `<tr>${[`<td style="padding:8px 6px;font-weight:500;color:var(--gray-600);border-bottom:1px solid var(--gray-100)">${dim}</td>`].concat(
          vals.map(v=>`<td style="padding:8px 6px;text-align:center;border-bottom:1px solid var(--gray-100)"><div style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:${v>=90?'#D1FAE5':v>=80?'var(--primary-light)':'#FEF3C7'};font-weight:700;font-size:13px;color:${v>=90?'#059669':v>=80?'var(--primary)':'#D97706'}">${v}</div></td>`)
        ).join('')}</tr>`;
      }).join('')}
    </table></div></div>`;

  // 雷达图（简化用柱状对比）
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">综合评分对比</div>
    ${datasets.slice(0,3).map((d,i)=>
      `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
        <div style="width:80px;font-size:11px;color:var(--gray-600);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${d.name.slice(0,8)}...</div>
        <div style="flex:1;height:24px;background:var(--gray-100);border-radius:12px;overflow:hidden;position:relative">
          <div style="height:100%;width:${d.score}%;background:${colors[i]};border-radius:12px;transition:width .8s ease"></div>
          <span style="position:absolute;right:8px;top:50%;transform:translateY(-50%);font-size:12px;font-weight:700;color:${d.score>85?'#fff':'var(--gray-700)'}">${d.score}</span></div></div>`
    ).join('')}</div>`;

  // AI 购买建议
  html += `<div class="card" style="border:2px solid var(--primary);border-radius:var(--radius)">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
      <div style="width:28px;height:28px;background:var(--primary);border-radius:8px;display:flex;align-items:center;justify-content:center">
        <svg width="16" height="16" fill="#fff"><path d="M8 0L10 5.5 16 6.3 11.5 10.3 12.8 16 8 13.2 3.2 16 4.5 10.3 0 6.3 6 5.5z"/></svg></div>
      <span style="font-size:15px;font-weight:600;color:var(--primary)">AI 购买计划建议</span></div>
    <div style="background:var(--gray-50);border-radius:8px;padding:12px;margin-bottom:12px">
      <div style="font-size:13px;font-weight:500;margin-bottom:8px">推荐组合方案</div>
      ${datasets.slice(0,3).map((d,i)=>
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;${i<2?'border-bottom:1px solid var(--gray-200)':''}">
          <div><span style="font-size:12px;color:${i===0?'var(--danger)':i===1?'var(--warning)':'var(--success)'};font-weight:600">${i===0?'必买':i===1?'推荐':'可选'}</span>
          <span style="font-size:12px;margin-left:6px">${d.name}</span></div>
          <span style="font-size:12px;font-weight:600">${d.price}</span></div>`
      ).join('')}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-top:2px solid var(--gray-200)">
      <span style="font-size:14px;font-weight:500">预估总费用</span>
      <span style="font-size:18px;font-weight:700;color:var(--primary)">¥35,500/年</span></div>
    <div style="font-size:11px;color:var(--gray-400);margin-top:4px">组合购买可享 9 折优惠，实付约 ¥31,950/年</div>
    <button class="btn btn-primary btn-block" style="margin-top:12px" onclick="alert('已加入购物车')">一键加入购物车</button></div>`;

  document.getElementById('compareContent').innerHTML = html;
}

/* ===== 产业链图谱页 ===== */
let graphRendered = false;
function renderGraphPage() {
  if (graphRendered) return; graphRendered = true;
  const nodes = [
    {id:'raw',label:'原料供应',x:160,y:60,color:'#7C3AED',items:['中东原油','煤化工','天然气']},
    {id:'mid',label:'化工生产',x:160,y:180,color:'#2563EB',items:['乙烯','丙烯','甲醇']},
    {id:'down',label:'下游应用',x:160,y:300,color:'#10B981',items:['塑料制品','涂料','纺织']},
    {id:'log',label:'物流仓储',x:50,y:180,color:'#F59E0B',items:['干线运输','港口仓储','危化物流']},
    {id:'srv',label:'配套服务',x:270,y:180,color:'#EF4444',items:['设备维保','环保检测','供应链金融']}
  ];

  let html = `<div style="padding:12px 16px">
    <div style="background:linear-gradient(135deg,#EEF2FF,#F5F3FF);border-radius:12px;padding:14px;margin-bottom:12px">
      <div style="font-size:13px;font-weight:600;color:var(--primary);margin-bottom:4px">当前行业：化工产业链</div>
      <div style="font-size:11px;color:var(--gray-500)">点击节点查看关联数据产品和上下游企业</div></div>`;

  // 简化图谱（用 CSS 布局模拟）
  html += `<div style="position:relative;height:380px;background:#fff;border-radius:12px;box-shadow:var(--shadow);overflow:hidden">
    <!-- 连线 SVG -->
    <svg style="position:absolute;top:0;left:0;width:100%;height:100%" viewBox="0 0 343 380">
      <defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--gray-300)"/></marker></defs>
      <line x1="171" y1="95" x2="171" y2="165" stroke="var(--gray-300)" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="171" y1="215" x2="171" y2="285" stroke="var(--gray-300)" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="100" y1="185" x2="130" y2="185" stroke="var(--gray-300)" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="213" y1="185" x2="240" y2="185" stroke="var(--gray-300)" stroke-width="2" marker-end="url(#arrow)"/>
    </svg>
    ${nodes.map(n=>`<div onclick="showGraphNode('${n.id}')" style="position:absolute;left:${n.x-55}px;top:${n.y-25}px;width:110px;text-align:center;cursor:pointer;z-index:2">
      <div style="width:50px;height:50px;border-radius:16px;background:${n.color};margin:0 auto;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px ${n.color}40">
        <span style="color:#fff;font-size:11px;font-weight:600">${n.label}</span></div>
      <div style="margin-top:4px;display:flex;flex-wrap:wrap;justify-content:center;gap:2px">
        ${n.items.map(it=>`<span style="font-size:9px;color:var(--gray-500);background:var(--gray-100);padding:1px 4px;border-radius:3px">${it}</span>`).join('')}</div></div>`).join('')}
  </div>`;

  // 同行热度
  html += `<div class="section-title">同行都在买什么 <span class="section-more">更多 ›</span></div>`;
  const hotData = [
    {name:'原料价格行情',pct:89,cnt:'2,340家'},
    {name:'供应商风控数据',pct:76,cnt:'1,890家'},
    {name:'库存产能监测',pct:68,cnt:'1,560家'},
    {name:'物流运价指数',pct:52,cnt:'980家'},
    {name:'招投标信息',pct:45,cnt:'720家'}
  ];
  html += hotData.map((h,i)=>
    `<div class="card-sm" style="display:flex;align-items:center;gap:10px">
      <div style="width:24px;height:24px;background:${i<3?'var(--primary)':'var(--gray-200)'};color:${i<3?'#fff':'var(--gray-500)'};border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">${i+1}</div>
      <div style="flex:1"><div style="font-size:13px;font-weight:500">${h.name}</div>
        <div class="score-bar" style="margin-top:4px"><div class="score-bar-fill" style="width:${h.pct}%;background:var(--primary)"></div></div></div>
      <span style="font-size:11px;color:var(--gray-400);white-space:nowrap">${h.cnt}采购</span></div>`
  ).join('');
  html += `<div style="height:20px"></div>`;

  document.getElementById('graphContent').innerHTML = html;
}

function showGraphNode(nodeId) {
  const nodeNames = {raw:'原料供应',mid:'化工生产',down:'下游应用',log:'物流仓储',srv:'配套服务'};
  alert(`查看「${nodeNames[nodeId]}」节点的关联数据产品和企业（原型演示）`);
}

/* ===== 报告中心 ===== */
let reportRendered = false;
function renderReportPage() {
  if (reportRendered) return; reportRendered = true;
  const reportTabs = ['行业报告','竞品对标','供应链诊断'];
  let html = `<div style="display:flex;background:#fff;border-bottom:1px solid var(--gray-200);position:sticky;top:44px;z-index:5">
    ${reportTabs.map((t,i)=>`<div onclick="this.parentElement.querySelectorAll('div').forEach(d=>{d.style.color='var(--gray-400)';d.style.borderBottom='2px solid transparent'});this.style.color='var(--primary)';this.style.borderBottom='2px solid var(--primary)'" style="flex:1;text-align:center;padding:12px 0;font-size:14px;font-weight:500;cursor:pointer;${i===0?'color:var(--primary);border-bottom:2px solid var(--primary)':'color:var(--gray-400);border-bottom:2px solid transparent'}">${t}</div>`).join('')}</div>`;

  // 行业报告列表
  const reports = [
    {title:'2025年Q1华东化工行业分析报告',date:'2025-04-15',tag:'最新',free:true,desc:'涵盖华东地区化工行业产能、价格、库存、政策等全维度分析'},
    {title:'长三角化工供应链风险月报',date:'2025-04-01',tag:'月报',free:false,desc:'长三角化工供应链上下游企业经营风险监测与预警'},
    {title:'全国大宗化工品价格趋势报告',date:'2025-03-28',tag:'',free:false,desc:'乙烯、丙烯、甲醇等主要化工品种价格走势与预测'},
    {title:'化工行业环保政策影响评估',date:'2025-03-15',tag:'专题',free:true,desc:'最新环保政策对化工行业产能和成本的影响分析'}
  ];
  html += reports.map(r=>
    `<div class="card" style="cursor:pointer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="flex:1"><div style="font-size:14px;font-weight:600;line-height:1.4">${r.title}</div>
          <p style="font-size:12px;color:var(--gray-500);margin-top:6px;line-height:1.5">${r.desc}</p>
          <div style="display:flex;gap:6px;margin-top:8px;align-items:center">
            <span style="font-size:11px;color:var(--gray-400)">${r.date}</span>
            ${r.tag?`<span class="tag tag-blue">${r.tag}</span>`:''}
            ${r.free?'<span class="tag tag-green">免费</span>':'<span class="tag tag-orange">付费</span>'}
          </div></div>
        <svg width="20" height="20" fill="none" stroke="var(--gray-300)" stroke-width="2" style="flex-shrink:0;margin-top:4px"><path d="M9 18l6-6-6-6"/></svg>
      </div></div>`
  ).join('');

  // 竞品对标入口
  html += `<div class="card" style="background:linear-gradient(135deg,#2563EB,#7C3AED);cursor:pointer" onclick="alert('输入企业信息开始竞品对标（原型演示）')">
    <div style="color:#fff"><div style="font-size:16px;font-weight:700;margin-bottom:4px">竞品对标分析</div>
    <div style="font-size:12px;opacity:.8">输入你的企业信息，AI 自动匹配同行竞品并生成对标报告</div>
    <button class="btn" style="background:rgba(255,255,255,.2);color:#fff;margin-top:12px;font-size:13px">开始对标 →</button></div></div>`;

  // 供应链诊断入口
  html += `<div class="card" style="background:linear-gradient(135deg,#10B981,#059669);cursor:pointer" onclick="alert('开始供应链健康度诊断（原型演示）')">
    <div style="color:#fff"><div style="font-size:16px;font-weight:700;margin-bottom:4px">供应链健康度诊断</div>
    <div style="font-size:12px;opacity:.8">综合评估你的供应链健康度，识别风险点并给出改善建议</div>
    <button class="btn" style="background:rgba(255,255,255,.2);color:#fff;margin-top:12px;font-size:13px">立即诊断 →</button></div></div>`;
  html += `<div style="height:20px"></div>`;

  document.getElementById('reportContent').innerHTML = html;
}
