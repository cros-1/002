// app.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, onValue, push, remove, set, update } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";
import { THEMES, applyTheme } from "./themes.js";
import { awardSVG } from "./icons.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const $ = (s)=>document.querySelector(s);

// ---- Shared theme toggle ----
document.addEventListener("DOMContentLoaded", ()=>{
  const localTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", localTheme);
  const tgl = document.getElementById("modeToggle");
  if (tgl){
    tgl.checked = localTheme === "dark";
    tgl.addEventListener("change",(e)=>{
      const t = e.target.checked ? "dark":"light";
      document.documentElement.setAttribute("data-theme", t);
      localStorage.setItem("theme", t);
      set(ref(db,"settings/theme"), { theme: t, primary: getComputedStyle(document.documentElement).getPropertyValue('--primary').trim(), font: localStorage.getItem("fontFamily") || "'Tajawal',system-ui,Arial" });
    });
  }
});

// ---- INDEX ----
if (location.pathname.endsWith("index.html") || location.pathname.endsWith("/")){
  const linksBox = $("#links");
  const adsSec = $("#adsSec");
  const adsText = $("#adsText");
  const honorsSec = $("#honorsSec");
  const honorGrid = $("#honorGrid");

  // apply theme live
  onValue(ref(db,"settings/theme"), (snap)=>{
    const v=snap.val(); if(!v) return;
    document.documentElement.setAttribute("data-theme", v.theme||"light");
    if (v.primary) document.documentElement.style.setProperty('--primary', v.primary);
    if (v.font) document.body.style.fontFamily=v.font;
    localStorage.setItem("theme", v.theme||"light");
    localStorage.setItem("primaryColor", v.primary||"");
    localStorage.setItem("fontFamily", v.font||"'Tajawal',system-ui,Arial");
  });

  onValue(ref(db,"links"), (snap)=>{
    linksBox.innerHTML="";
    const data=snap.val()||{};
    const arr=Object.entries(data).map(([id,v])=>({id,...v})).sort((a,b)=>(a.order||0)-(b.order||0));
    const list = arr.length? arr : [
      {label:"جدول القطاع", url:"#", icon:"🗓️"},
      {label:"حجز الإجازات", url:"#", icon:"🌴"},
      {label:"تبديل المناوبات", url:"#", icon:"🔄"},
      {label:"التشييك اليومي", url:"#", icon:"☀️"},
      {label:"الاقتراحات", url:"#", icon:"💡"}
    ];
    list.forEach(v=>{
      const a=document.createElement("a");
      a.className="quick-link"; a.href=v.url; a.target="_blank";
      a.innerHTML=`<span class="quick-icon">${v.icon||"🔗"}</span><span class="quick-label">${v.label}</span>`;
      linksBox.appendChild(a);
    });
  });

  onValue(ref(db,"ads"), (snap)=>{
    const data=snap.val()||{}; const arr=Object.values(data);
    if (arr.length===0){ adsSec.classList.add("hidden"); return; }
    adsSec.classList.remove("hidden");
    adsText.textContent = " " + arr.map(a=>a.text).join("   •   ");
  });

  onValue(ref(db,"honor"), (snap)=>{
    honorGrid.innerHTML="";
    const data=snap.val()||{}; const arr=Object.values(data);
    if (arr.length===0){ honorsSec.classList.add("hidden"); return; }
    honorsSec.classList.remove("hidden");
    arr.forEach(h=>{
      const div=document.createElement("div");
      div.className="honor";
      div.innerHTML = `<div class="award">${awardSVG(h.badge||'trophy')}</div>
        <div class="title">${h.title||""}</div>
        <div class="sub">${h.center||""}</div>
        <div class="names">${(h.names||[]).join("\n")}</div>`;
      honorGrid.appendChild(div);
    });
  });
}

// ---- ADMIN ----
if (location.pathname.endsWith("admin.html")){
  const email=$("#email"), pass=$("#pass");
  const loginBtn=$("#loginBtn"), logoutBtn=$("#logoutBtn");
  const state=$("#authState");
  loginBtn.addEventListener("click", ()=>{
    signInWithEmailAndPassword(auth, email.value, pass.value).catch(e=>alert("فشل الدخول: "+e.message));
  });
  logoutBtn.addEventListener("click", ()=> signOut(auth));
  onAuthStateChanged(auth, (u)=>{ state.textContent = u? ("دخول: "+u.email):"غير مسجل دخول"; });

  // Themes
  const themeSelect=$("#themeSelect"), themeGallery=$("#themeGallery");
  THEMES.forEach(t=>{
    const opt=document.createElement("option"); opt.value=t.id; opt.textContent=t.name; themeSelect.appendChild(opt);
    const card=document.createElement("div"); card.className="card"; card.style.cursor="pointer";
    card.innerHTML = `<div style="height:54px;border-radius:10px;background:linear-gradient(90deg, ${t.primary}, #ffffff33)"></div>
      <div style="margin-top:8px;font-weight:800">${t.name}</div>`;
    card.onclick=()=>{ document.documentElement.style.setProperty('--primary', t.primary); themeSelect.value=t.id; };
    themeGallery.appendChild(card);
  });
  const primaryColor=$("#primaryColor"), fontSelect=$("#fontSelect");
  $("#saveTheme").addEventListener("click", async ()=>{
    const id=themeSelect.value||'light', prim=primaryColor.value||'#1f4bff', font=fontSelect.value||"'Tajawal',system-ui,Arial";
    localStorage.setItem("theme", id); localStorage.setItem("primaryColor", prim); localStorage.setItem("fontFamily", font);
    document.documentElement.setAttribute("data-theme", id); document.documentElement.style.setProperty('--primary', prim); document.body.style.fontFamily=font;
    await set(ref(db,"settings/theme"), {theme:id, primary:prim, font}); alert("تم حفظ وتطبيق الثيم.");
  });
  $("#resetTheme").addEventListener("click", async ()=>{
    const id='light', prim='#1f4bff', font="'Tajawal',system-ui,Arial";
    localStorage.setItem("theme", id); localStorage.setItem("primaryColor", prim); localStorage.setItem("fontFamily", font);
    document.documentElement.setAttribute("data-theme", id); document.documentElement.style.setProperty('--primary', prim); document.body.style.fontFamily=font;
    await set(ref(db,"settings/theme"), {theme:id, primary:prim, font});
  });
  onValue(ref(db,"settings/theme"), (snap)=>{
    const v=snap.val(); if(!v) return;
    themeSelect.value = v.theme || 'light'; primaryColor.value = v.primary || '#1f4bff'; fontSelect.value = v.font || "'Tajawal',system-ui,Arial";
    document.documentElement.setAttribute("data-theme", v.theme||'light'); document.documentElement.style.setProperty('--primary', v.primary||'#1f4bff'); document.body.style.fontFamily = v.font || "'Tajawal',system-ui,Arial";
  });

  // Ads
  $("#addAd").addEventListener("click", async ()=>{
    const txt=$("#adText").value.trim(); if(!txt) return; await push(ref(db,"ads"), {text:txt, ts:Date.now()}); $("#adText").value="";
  });
  const adsList=$("#adsList");
  onValue(ref(db,"ads"), (snap)=>{
    adsList.innerHTML=""; const data=snap.val()||{};
    Object.entries(data).forEach(([id,v])=>{
      const row=document.createElement("div"); row.className="quick-link";
      row.innerHTML=`<span class="quick-label">${v.text}</span>`;
      const del=document.createElement("button"); del.className="chip ghost"; del.textContent="حذف"; del.onclick=()=> remove(ref(db,"ads/"+id));
      row.appendChild(del); adsList.appendChild(row);
    });
  });

  // Honor
  $("#addHonor").addEventListener("click", async ()=>{
    const title=$("#honorTitle").value.trim(), center=$("#honorCenter").value.trim();
    const names=$("#honorNames").value.trim().split(",").map(s=>s.trim()).filter(Boolean);
    const badge=$("#honorBadge").value; if(!title) return alert("اكتب عنوان اللوحة");
    await push(ref(db,"honor"), {title, center, names, badge, ts:Date.now()});
    $("#honorTitle").value=$("#honorCenter").value=$("#honorNames").value="";
  });
  const honorList=$("#honorList");
  onValue(ref(db,"honor"), (snap)=>{
    honorList.innerHTML=""; const data=snap.val()||{};
    Object.entries(data).forEach(([id,v])=>{
      const row=document.createElement("div"); row.className="quick-link";
      row.innerHTML = `<span class="quick-label">${v.title}</span>`;
      const del=document.createElement("button"); del.className="chip ghost"; del.textContent="حذف"; del.onclick=()=> remove(ref(db,"honor/"+id));
      row.appendChild(del); honorList.appendChild(row);
    });
  });

  // Links + Drag & Drop
  const linksList=$("#linksList");
  $("#addLink").addEventListener("click", async ()=>{
    const label=$("#linkLabel").value.trim(), url=$("#linkURL").value.trim(), icon=$("#linkIcon").value.trim() || "🔗";
    if(!label||!url) return alert("أكمل الحقول");
    await push(ref(db,"links"), {label,url,icon, order:Date.now()});
    $("#linkLabel").value=$("#linkURL").value=$("#linkIcon").value="";
  });
  let dragId=null;
  function renderLinksAdmin(data){
    linksList.innerHTML="";
    const items=Object.entries(data).map(([id,v])=>({id,...v})).sort((a,b)=>(a.order||0)-(b.order||0));
    items.forEach(it=>{
      const row=document.createElement("div"); row.className="quick-link"; row.draggable=true; row.dataset.id=it.id;
      row.innerHTML=`<span class="quick-icon">${it.icon||"🔗"}</span> <span class="quick-label">${it.label}</span>`;
      const del=document.createElement("button"); del.className="chip ghost"; del.textContent="حذف"; del.onclick=()=> remove(ref(db,"links/"+it.id));
      row.appendChild(del);

      row.addEventListener("dragstart", ()=>{ dragId=it.id; row.style.opacity=".6"; });
      row.addEventListener("dragend", ()=>{ row.style.opacity="1"; });
      row.addEventListener("dragover", (e)=>{ e.preventDefault(); row.style.outline="2px dashed var(--primary)"; });
      row.addEventListener("dragleave", ()=>{ row.style.outline="none"; });
      row.addEventListener("drop", async (e)=>{
        e.preventDefault(); row.style.outline="none"; if(!dragId || dragId===it.id) return;
        const itemsNow=Array.from(linksList.children).map(n=>n.dataset.id);
        const updates={};
        itemsNow.forEach((id,idx)=>{ updates[id+'/order']=(idx+1)*1000; });
        await update(ref(db,'links'), updates);
      });

      linksList.appendChild(row);
    });
  }
  onValue(ref(db,"links"), (snap)=>{ renderLinksAdmin(snap.val()||{}); });
}
