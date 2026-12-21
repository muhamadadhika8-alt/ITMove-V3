/* IT MOVE MVP 2 — local-first wellness tools */
(() => {
  'use strict';
  const KEY = 'itmove_wellness_v1';
  const $ = id => document.getElementById(id);
  const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const safe = (v, min, max, fallback) => Math.max(min, Math.min(max, Math.floor(Number(v) || fallback)));
  const defaults = { waterGoal: 2000, water: [], waterEnabled: false, waterInterval: 60, waterNextAt: null, eyeInterval: 20, eyeEnabled: false, eyeNextAt: null,
    sleepBed: '22:00', sleepWake: '06:00', logs: [] };
  let data = load(), tick = null, breath = null, eyeRestTimer = null;
  function load() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { ...defaults, ...v, water: Array.isArray(v.water) ? v.water.filter(x => x && x.date && Number.isFinite(Number(x.ml))) : [],
        logs: Array.isArray(v.logs) ? v.logs.slice(-300) : [] };
    } catch { return { ...defaults }; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { console.warn('Wellness storage:', e); } }
  function waterToday() { return data.water.filter(x => x.date === today()).reduce((n, x) => n + x.ml, 0); }
  function log(type, detail) { data.logs.unshift({ type, detail, at: new Date().toISOString(), date: today() }); data.logs = data.logs.slice(0,300); save(); render(); }
  function render() {
    if (!$('wellness-app')) return;
    const water = waterToday(), goal = safe(data.waterGoal,250,6000,2000);
    $('water-goal').value = goal; $('water-interval').value=String(data.waterInterval);
    $('water-toggle').textContent=data.waterEnabled?'Matikan pengingat minum':'Aktifkan pengingat minum';
    const resetWater=$('water-reset'); if(resetWater) resetWater.disabled = !data.water.some(x=>x.date===today());
    $('water-metric').textContent = `${water} / ${goal} ml`;
    $('water-progress').style.width = `${Math.min(100,water/goal*100)}%`;
    $('water-log').textContent = `${data.water.filter(x=>x.date===today()).length} kali pencatatan hari ini`;
    $('eye-interval').value = String(data.eyeInterval);
    $('eye-status').textContent = data.eyeEnabled ? `Pengingat aktif · berikutnya ${data.eyeNextAt ? new Date(data.eyeNextAt).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}) : 'segera'}` : 'Pengingat belum dimulai';
    $('eye-toggle').textContent = data.eyeEnabled ? 'Matikan pengingat mata' : 'Mulai pengingat mata';
    $('sleep-bed').value = data.sleepBed; $('sleep-wake').value = data.sleepWake;
    $('sleep-status').textContent = `Target: ${data.sleepBed} – ${data.sleepWake}`;
    const logs = data.logs.filter(x=>x.date===today()).slice(0,8);
    $('wellness-history').innerHTML = logs.length ? `<ul>${logs.map(x=>`<li><strong>${escapeText(x.type)}</strong> · ${escapeText(x.detail)} <small>(${new Date(x.at).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})})</small></li>`).join('')}</ul>` : '<p>Belum ada catatan wellness hari ini.</p>';
    $('wellness-summary').innerHTML = `<strong>Ringkasan hari ini</strong><p>Air minum ${water} ml · ${logs.length} aktivitas wellness tercatat</p>`;
    renderWeeklyReport(); syncWidget(water, goal);
  }
  function dateKey(date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`; }
  function renderWeeklyReport() {
    const days = Array.from({length:7},(_,i)=>{ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-(6-i)); return {date:dateKey(d),label:new Intl.DateTimeFormat('id-ID',{weekday:'short'}).format(d)}; });
    const movement = (()=>{try{return JSON.parse(localStorage.getItem('itmove_mvp_v1')||'{}').history||[]}catch{return[]}})();
    const waterByDay = days.map(d=>data.water.filter(x=>x.date===d.date).reduce((n,x)=>n+Number(x.ml||0),0));
    const wellnessByDay = days.map(d=>data.logs.filter(x=>x.date===d.date).length);
    const movementByDay = days.map(d=>movement.filter(x=>String(x.startedAt||'').slice(0,10)===d.date && x.status==='Berhasil').length);
    const active = days.map((d,i)=>waterByDay[i]>=data.waterGoal || wellnessByDay[i]>0 || movementByDay[i]>0);
    let streak=0; for(let i=active.length-1;i>=0&&active[i];i--)streak++;
    const activeDays=active.filter(Boolean).length, totalMovement=movementByDay.reduce((a,b)=>a+b,0), totalWater=waterByDay.reduce((a,b)=>a+b,0), totalWellness=wellnessByDay.reduce((a,b)=>a+b,0);
    const maxWater=Math.max(data.waterGoal,...waterByDay,1);
    const bars=days.map((d,i)=>`<div class="insight-day"><div class="insight-bars"><span class="insight-water" style="height:${Math.max(3,waterByDay[i]/maxWater*68)}%" title="${waterByDay[i]} ml"></span><span class="insight-move" style="height:${Math.max(3,Math.min(68,movementByDay[i]*12))}%" title="${movementByDay[i]} gerakan"></span></div><small>${escapeText(d.label)}</small></div>`).join('');
    const report=$('wellness-weekly-report'); if(report) report.innerHTML=`<div class="insight-metrics"><div><strong>${activeDays}/7</strong><small>hari aktif</small></div><div><strong>${streak}</strong><small>hari beruntun</small></div><div><strong>${totalMovement}</strong><small>latihan selesai</small></div><div><strong>${Math.round(totalWater/1000*10)/10} L</strong><small>air tercatat</small></div></div><div class="insight-chart">${bars}</div><div class="insight-legend"><span><i class="legend-water"></i>Hidrasi</span><span><i class="legend-move"></i>Gerakan</span></div><p class="insight-caption">${totalWellness} aktivitas wellness tercatat dalam 7 hari. Data merupakan catatan lokal, bukan pengukuran otomatis.</p>`;
    const achievements=$('wellness-achievements'); if(achievements){const badges=[];if(streak>=3)badges.push(['🔥','Konsisten 3 hari']);if(totalMovement>=5)badges.push(['🏃','5 latihan selesai']);if(totalWater>=data.waterGoal*3)badges.push(['💧','Terus menjaga hidrasi']);if(activeDays>=5)badges.push(['⭐','Pekan aktif']);achievements.innerHTML=`<strong>Pencapaian</strong><div>${badges.length?badges.map(b=>`<span class="achievement-chip">${b[0]} ${b[1]}</span>`).join(''):'<span class="achievement-empty">Pencapaian akan muncul seiring kebiasaanmu tercatat.</span>'}</div>`;}
  }
  function syncWidget(water, goal) {
    const native=window.ITMoveNative; if(!native?.isNativePlatform||!native.updateWidgetData)return;
    let movement=0;try{movement=(JSON.parse(localStorage.getItem('itmove_mvp_v1')||'{}').history||[]).filter(x=>x.status==='Berhasil'&&String(x.startedAt||'').slice(0,10)===today()).length;}catch{}
    const appState=(()=>{try{return JSON.parse(localStorage.getItem('itmove_mvp_v1')||'{}')}catch{return {}}})();
    const dates=[...new Set((appState.history||[]).filter(x=>x.status==='Berhasil').map(x=>String(x.startedAt||'').slice(0,10)))].sort();
    let streak=0; const cursor=new Date(); cursor.setHours(0,0,0,0); for(let i=0;i<30;i++){const key=`${cursor.getFullYear()}-${String(cursor.getMonth()+1).padStart(2,'0')}-${String(cursor.getDate()).padStart(2,'0')}`;if(dates.includes(key)){streak++;cursor.setDate(cursor.getDate()-1)}else if(i===0){cursor.setDate(cursor.getDate()-1)}else break;}
    native.updateWidgetData({waterMl:water,waterGoal:goal,movementCount:movement,movementGoal:Number(appState.goal)||5,streakCount:streak,nextReminderAt:appState.nextAt||'',reminderTitle:'Waktunya '+(appState.exercise||'bergerak').replaceAll('-',' '),dailyStatus:water>=goal?'Target hidrasi tercapai':'Terus jaga aktivitas hari ini',updatedAt:new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}).catch(()=>{});
  }
  function escapeText(s) { return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function toast(message) {
    const el = $('toast'); if (!el) return;
    el.textContent = message; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'),2300);
  }
  function addWater(ml) {
    data.water.push({ date: today(), ml, at: new Date().toISOString() }); save(); render();
    log('Hidrasi', `Minum ${ml} ml air`); toast(`${ml} ml berhasil dicatat.`);
  }

  function resetWaterToday() {
    const count = data.water.filter(x => x.date === today()).length;
    if (!count) { toast('Belum ada catatan air minum hari ini.'); return; }
    if (!window.confirm(`Hapus ${count} catatan air minum hari ini? Catatan hari sebelumnya tetap tersimpan.`)) return;
    data.water = data.water.filter(x => x.date !== today());
    data.logs.unshift({ type: 'Hidrasi', detail: 'Catatan air minum hari ini direset', at: new Date().toISOString(), date: today() });
    data.logs = data.logs.slice(0,300);
    save(); render(); toast('Catatan air minum hari ini berhasil direset.');
  }

  function scheduleNative(kind, at) {
    const native = window.ITMoveNative;
    if (!native?.isNativePlatform) return;
    if (!at) { native.cancelWellnessReminder?.(kind).catch(()=>{}); return; }
    native.scheduleWellnessReminder?.({ kind, at, title: kind==='eye'?'IT Move · Istirahat mata':'IT Move · Hidrasi' }).catch(error=>console.warn('Native wellness reminder:',error));
  }
  function waterToggle() {
    data.waterEnabled=!data.waterEnabled;
    if (data.waterEnabled && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(()=>{});
    data.waterNextAt=data.waterEnabled?new Date(Date.now()+data.waterInterval*60000).toISOString():null;
    save(); scheduleNative('water',data.waterNextAt); render();toast(data.waterEnabled?'Pengingat minum aktif.':'Pengingat minum dimatikan.');
  }
  function eyeToggle() {
    data.eyeEnabled = !data.eyeEnabled;
    if (data.eyeEnabled && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(()=>{});
    data.eyeNextAt = data.eyeEnabled ? new Date(Date.now()+data.eyeInterval*60000).toISOString() : null;
    save(); scheduleNative('eye',data.eyeNextAt); render(); toast(data.eyeEnabled ? 'Pengingat istirahat mata aktif.' : 'Pengingat mata dimatikan.');
  }
  function eyeDone() {
    if(eyeRestTimer){clearInterval(eyeRestTimer);eyeRestTimer=null;}
    log('Istirahat mata','Selesai istirahat mata 20 detik');
    if (data.eyeEnabled) data.eyeNextAt = new Date(Date.now()+data.eyeInterval*60000).toISOString();
    save(); render(); toast('Bagus! Mata sudah diberi jeda.');
  }
  function startEyeRest() {
    if(eyeRestTimer)clearInterval(eyeRestTimer);
    let remaining=20; $('eye-status').textContent='Istirahat mata · 20 detik'; toast('Alihkan pandangan ke objek jauh selama 20 detik.');
    eyeRestTimer=setInterval(()=>{remaining--;if(remaining>0){$('eye-status').textContent=`Istirahat mata · ${remaining} detik`;return;}clearInterval(eyeRestTimer);eyeRestTimer=null;log('Istirahat mata','Sesi 20-20-20 selesai melalui widget');toast('Bagus! Sesi istirahat mata selesai.');},1000);
  }
  function startBreath() {
    stopBreath(false);
    let remaining = Number($('breath-duration').value)*60, phaseSeconds = 0, inhale = true;
    $('breath-timer').textContent = clock(remaining);
    $('breath-phase').textContent = 'Tarik napas';
    $('breath-orb').className = 'breath-orb inhale';
    breath = setInterval(()=>{
      remaining--; phaseSeconds++;
      if (phaseSeconds >= (inhale ? 4 : 6)) {
        phaseSeconds=0; inhale=!inhale;
        $('breath-phase').textContent = inhale ? 'Tarik napas' : 'Hembuskan';
        $('breath-orb').className = `breath-orb ${inhale?'inhale':'exhale'}`;
      }
      $('breath-timer').textContent=clock(remaining);
      if (remaining<=0) { stopBreath(false); log('Relaksasi','Latihan napas selesai'); toast('Latihan napas selesai.'); }
    },1000);
  }
  function stopBreath(show=true) {
    if (breath) clearInterval(breath); breath=null;
    if ($('breath-orb')) { $('breath-orb').className='breath-orb'; $('breath-phase').textContent='Siap?'; }
    if (show) toast('Latihan napas dihentikan.');
  }
  function clock(s) { return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
  function saveSleep() {
    data.sleepBed=$('sleep-bed').value||'22:00'; data.sleepWake=$('sleep-wake').value||'06:00';
    save(); render(); log('Tidur','Rutinitas tidur dan bangun disimpan'); toast('Rutinitas tidur disimpan.');
  }
  function logSleep() {
    const [bh,bm]=data.sleepBed.split(':').map(Number), [wh,wm]=data.sleepWake.split(':').map(Number);
    let minutes=(wh*60+wm)-(bh*60+bm); if(minutes<=0) minutes+=1440;
    log('Tidur',`Catatan manual · target durasi ${Math.floor(minutes/60)} jam ${minutes%60} menit`);
    toast('Catatan rutinitas tidur ditambahkan.');
  }
  async function consumeWidgetActions() {
    const amount=await window.ITMoveNative?.consumeWidgetWaterAdd?.();
    if(Number(amount)>0){data.water.push({date:today(),ml:Number(amount),at:new Date().toISOString()});save();render();log('Hidrasi',`Minum ${amount} ml melalui widget`);}
    const action=await window.ITMoveNative?.consumeWidgetAction?.();
    if(action) window.dispatchEvent(new CustomEvent('itmove:widget-action',{detail:{action}}));
  }
  window.addEventListener('itmove:widget-sync',()=>{const w=waterToday(),g=safe(data.waterGoal,250,6000,2000);syncWidget(w,g);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)consumeWidgetActions().catch(()=>{});});
  window.addEventListener('itmove:widget-action',event=>{const action=event.detail?.action;if(action==='eye')startEyeRest();if(action==='breath')startBreath();});
  function init() {
    if (!$('wellness-app')) return;
    $('wellness-app').addEventListener('click',e=>{
      const target = e.target instanceof Element ? e.target : e.target?.parentElement;
      if (!target) return;
      const water=target.closest('[data-water]');
      if(water){addWater(Number(water.dataset.water));return;}
      if(target.closest('#water-reset')) { resetWaterToday(); return; }
      if(target.closest('#water-toggle')) waterToggle();
      if(target.closest('#eye-toggle')) eyeToggle();
      if(target.closest('#eye-done')) eyeDone();
      if(target.closest('#breath-start')) startBreath();
      if(target.closest('#breath-stop')) stopBreath();
      if(target.closest('#sleep-save')) saveSleep();
      if(target.closest('#sleep-log')) logSleep();
    });
    $('water-goal').addEventListener('change',()=>{data.waterGoal=safe($('water-goal').value,250,6000,2000);save();render();toast(`Target hidrasi diperbarui menjadi ${data.waterGoal} ml.`);});
    $('water-interval').addEventListener('change',()=>{data.waterInterval=[30,60,90,120].includes(Number($('water-interval').value))?Number($('water-interval').value):60;if(data.waterEnabled)data.waterNextAt=new Date(Date.now()+data.waterInterval*60000).toISOString();save();scheduleNative('water',data.waterNextAt);render();});
    $('eye-interval').addEventListener('change',()=>{data.eyeInterval=[20,30,45,60].includes(Number($('eye-interval').value))?Number($('eye-interval').value):20;if(data.eyeEnabled)data.eyeNextAt=new Date(Date.now()+data.eyeInterval*60000).toISOString();save();scheduleNative('eye',data.eyeNextAt);render();});
    $('breath-duration').addEventListener('change',()=>{$('breath-timer').textContent=clock(Number($('breath-duration').value)*60);});
    tick=setInterval(()=>{
      if(data.waterEnabled&&data.waterNextAt&&Date.now()>=new Date(data.waterNextAt).getTime()){
        toast('Waktunya minum air putih. Ambil beberapa teguk.');
        if('Notification'in window&&Notification.permission==='granted'&&document.hidden) new Notification('IT Move · Hidrasi',{body:'Waktunya minum air putih.'});
        data.waterNextAt=new Date(Date.now()+data.waterInterval*60000).toISOString();save();
      }
      if(data.eyeEnabled&&data.eyeNextAt&&Date.now()>=new Date(data.eyeNextAt).getTime()){
        toast('Istirahat mata: alihkan pandangan ke objek jauh selama 20 detik.');
        if('Notification'in window&&Notification.permission==='granted'&&document.hidden) new Notification('IT Move · Istirahat Mata',{body:'Lihat objek jauh selama 20 detik.'});
        data.eyeNextAt=new Date(Date.now()+data.eyeInterval*60000).toISOString();save();render();
      }
    },1000);
    if(data.waterEnabled){if(!data.waterNextAt||new Date(data.waterNextAt)<=new Date())data.waterNextAt=new Date(Date.now()+data.waterInterval*60000).toISOString();scheduleNative('water',data.waterNextAt);}
    if(data.eyeEnabled){if(!data.eyeNextAt||new Date(data.eyeNextAt)<=new Date())data.eyeNextAt=new Date(Date.now()+data.eyeInterval*60000).toISOString();scheduleNative('eye',data.eyeNextAt);}
    save(); render();
    consumeWidgetActions().catch(()=>{});
  }
  window.ITMoveWellness={init,render};
})();
