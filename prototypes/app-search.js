/* ===== 搜索页 ===== */
let searchRendered = false;
function renderSearchPage() {
  if (searchRendered) return; searchRendered = true;
  const filters = ['全部','价格行情','供应商','库存产能','物流指数','招投标'];
  document.getElementById('filterTags').innerHTML = filters.map((f,i) =>
    `<div onclick="this.parentElement.querySelectorAll('div').forEach(d=>d.style.cssText='padding:6px 14px;border-radius:20px;font-size:12px;white-space:nowrap;cursor:pointer;background:var(--gray-100);color:var(--gray-600)');this.style.background='var(--primary)';this.style.color='#fff'" style="padding:6px 14px;border-radius:20px;font-size:12px;white-space:nowrap;cursor:pointer;${i===0?'background:var(--primary);color:#fff':'background:var(--gray-100);color:var(--gray-600)'}">${f}</div>`
  ).join('');
  renderSearchResults();
}

function renderSearchResults() {
  document.getElementById('aiSummary').style.display = 'block';
  document.getElementById('searchResults').innerHTML = datasets.map(d =>
    `<div class="card" onclick="showDetail(${d.id})" style="cursor:pointer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div style="flex:1"><div style="font-size:14px;font-weight:600;line-height:1.4">${d.name}</div>
        <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><span class="tag ${d.sourceTag}">${d.source}</span><span class="tag tag-green">${d.type}</span></div>
        <p style="font-size:12px;color:var(--gray-500);margin-top:8px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${d.desc}</p></div>
        <div style="text-align:center;margin-left:12px;flex-shrink:0">
          <div style="width:48px;height:48px;border-radius:50%;border:3px solid ${d.score>=90?'var(--success)':d.score>=80?'var(--primary)':'var(--warning)'};display:flex;align-items:center;justify-content:center">
            <span style="font-size:16px;font-weight:700;color:${d.score>=90?'var(--success)':d.score>=80?'var(--primary)':'var(--warning)'}">${d.score}</span></div>
          <div style="font-size:9px;color:var(--gray-400);margin-top:2px">质量分</div></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid var(--gray-100)">
        <div style="display:flex;gap:12px;font-size:11px;color:var(--gray-400)"><span>${d.update}</span><span>${d.coverage}</span></div>
        <span style="font-size:14px;font-weight:600;color:var(--primary)">${d.price}</span></div></div>`
  ).join('') +
  `<div style="padding:12px 16px"><button class="btn btn-outline btn-block" onclick="event.stopPropagation();showPage('page-compare')">对比已选数据集 (${datasets.length})</button></div>`;
}

/* ===== 数据详情 ===== */
function showDetail(id) {
  const d = datasets.find(x=>x.id===id) || datasets[0];
  const scores = [{l:'覆盖度',v:88},{l:'时效性',v:95},{l:'完整性',v:82},{l:'准确性',v:91}];
  const infos = [{l:'更新频率',v:d.update},{l:'覆盖范围',v:d.coverage},{l:'价格',v:d.price},{l:'数据来源',v:d.source}];
  const sample1 = ['乙烯','CFR东北亚','1,085美元/吨','+15','2025-04-18','中东'];
  const sample2 = ['丙烯','CFR中国','920美元/吨','-8','2025-04-18','韩国'];

  let html = `<div style="padding:16px">
    <div style="font-size:18px;font-weight:700;line-height:1.4">${d.name}</div>
    <div style="display:flex;gap:6px;margin-top:8px"><span class="tag ${d.sourceTag}">${d.source}</span><span class="tag tag-green">${d.type}</span></div>
    <p style="font-size:13px;color:var(--gray-600);margin-top:12px;line-height:1.6">${d.desc}</p></div>`;

  // AI 质量评估卡片
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">AI 质量评估</div>
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
      <div style="width:72px;height:72px;border-radius:50%;border:4px solid ${d.score>=90?'var(--success)':'var(--primary)'};display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <span style="font-size:28px;font-weight:700;color:${d.score>=90?'var(--success)':'var(--primary)'}">${d.score}</span></div>
      <div style="flex:1;display:flex;flex-direction:column;gap:8px">
        ${scores.map(s=>`<div style="display:flex;align-items:center;gap:8px"><span style="font-size:11px;color:var(--gray-500);width:36px">${s.l}</span><div class="score-bar" style="flex:1"><div class="score-bar-fill" style="width:${s.v}%;background:${s.v>=90?'var(--success)':s.v>=80?'var(--primary)':'var(--warning)'}"></div></div><span style="font-size:11px;font-weight:600;width:24px;text-align:right">${s.v}</span></div>`).join('')}
      </div></div></div>`;

  // 基本信息
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">基本信息</div>
    ${infos.map(r=>`<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--gray-100)"><span style="font-size:13px;color:var(--gray-500)">${r.l}</span><span style="font-size:13px;font-weight:500">${r.v}</span></div>`).join('')}</div>`;

  // 字段列表
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">数据字段</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${d.fields.map(f=>`<span class="tag tag-blue">${f}</span>`).join('')}</div></div>`;

  // 样例数据
  html += `<div class="card"><div style="font-size:15px;font-weight:600;margin-bottom:12px">样例数据</div>
    <div style="overflow-x:auto;font-size:11px"><table style="width:100%;border-collapse:collapse;min-width:400px">
      <tr style="background:var(--gray-50)">${d.fields.map(f=>`<th style="padding:8px 6px;text-align:left;font-weight:500;color:var(--gray-500);border-bottom:1px solid var(--gray-200)">${f}</th>`).join('')}</tr>
      <tr>${d.fields.map((_,i)=>`<td style="padding:8px 6px;border-bottom:1px solid var(--gray-100);color:var(--gray-600)">${sample1[i]||'-'}</td>`).join('')}</tr>
      <tr>${d.fields.map((_,i)=>`<td style="padding:8px 6px;border-bottom:1px solid var(--gray-100);color:var(--gray-600)">${sample2[i]||'-'}</td>`).join('')}</tr>
    </table></div></div>`;

  // 相似推荐
  html += `<div class="section-title">相似数据推荐</div>` +
    datasets.filter(x=>x.id!==d.id).slice(0,2).map(r=>
      `<div class="card-sm" onclick="showDetail(${r.id})" style="cursor:pointer;display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-size:13px;font-weight:500">${r.name}</div><div style="font-size:11px;color:var(--gray-400);margin-top:2px">${r.source} · ${r.update}</div></div>
        <span style="font-size:13px;font-weight:600;color:var(--primary)">${r.price}</span></div>`
    ).join('');

  // 底部操作栏
  html += `<div style="position:sticky;bottom:0;background:#fff;padding:12px 16px;border-top:1px solid var(--gray-200);display:flex;gap:10px">
    <button class="btn btn-outline" style="flex:1" onclick="alert('已申请试用')">申请试用</button>
    <button class="btn btn-primary" style="flex:2" onclick="alert('已加入购物车')">加入购物车 ${d.price}</button></div>`;

  document.getElementById('detailContent').innerHTML = html;
  showPage('page-detail');
}
