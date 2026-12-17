const messages = {
  "en": {
    "light": "Light",
    "tv": "TV",
    "blind": "Blind",
    "lit": "On",
    "unlit": "Off",
    "living_room": "Living room",
    "bedroom": "Bedroom",
    "kitchen": "Kitchen",
    "bathroom": "Bathroom",
    "office": "Office",
    "garage": "Garage",
    "temperature": "Temperature",
    "humidity": "Humidity",
    "illuminance": "Illuminance",
    "co2": "CO₂",
    "add": "Add",
    "rename": "Rename",
    "remove": "Remove",
    "cancel": "Cancel",
    "save": "Save",
    "invalid_name": "Choose a different, non-empty name for this property.",
    "confirm": "This removes the room entity and its mapping. The physical sensor will remain.",
    "occupied": "Occupied",
    "clear": "Unoccupied",
    "motion": "Motion",
    "occupancy": "Occupancy",
    "window": "Window",
    "door": "Door",
    "power": "Power",
    "degraded": "Invalid reading",
    "reload_failed": "The mapping was saved, but the room could not reload.",
    "retry": "Retry",
    "create": "Create room",
    "rooms": "Rooms",
    "first": "Create your first room",
    "later": "You can connect sensors later.",
    "noFloor": "No floor",
    "linked": "properties linked",
    "area": "Home Assistant area",
    "newArea": "Create new area",
    "name": "Name",
    "example": "Bedroom S",
    "type": "Type",
    "floor": "Floor",
    "invalidRoom": "Check the name. If the area exists, select it from the list.",
    "instructions": "Search by name or ID and select a sensor to save.",
    "search": "Search sensors…",
    "unlink": "No sensor",
    "local": "In this room",
    "other": "Other sensors",
    "empty": "No matching sensors",
    "saveError": "Could not save. Check the source.",
    "unassigned": "Unassigned",
    "unavailable": "Unavailable",
    "unknown": "Unknown"
  },
  "pt": {
    "light": "Luz",
    "tv": "TV",
    "blind": "Persiana",
    "lit": "Acesa",
    "unlit": "Apagada",
    "living_room": "Sala",
    "bedroom": "Quarto",
    "kitchen": "Cozinha",
    "bathroom": "Casa de banho",
    "office": "Escritório",
    "garage": "Garagem",
    "temperature": "Temperatura",
    "humidity": "Humidade",
    "illuminance": "Iluminância",
    "co2": "CO₂",
    "add": "Adicionar",
    "rename": "Renomear",
    "remove": "Remover",
    "cancel": "Cancelar",
    "save": "Guardar",
    "invalid_name": "Escolha um nome diferente e não vazio para esta propriedade.",
    "confirm": "A entidade da divisão e a associação serão removidas. O sensor físico será mantido.",
    "occupied": "Ocupado",
    "clear": "Livre",
    "motion": "Movimento",
    "occupancy": "Ocupação",
    "window": "Janela",
    "door": "Porta",
    "power": "Potência",
    "degraded": "Leitura inválida",
    "reload_failed": "A associação foi guardada, mas não foi possível recarregar a divisão.",
    "retry": "Tentar novamente",
    "create": "Criar divisão",
    "rooms": "Divisões",
    "first": "Crie a primeira divisão",
    "later": "Pode associar os sensores mais tarde.",
    "noFloor": "Sem piso",
    "linked": "propriedades associadas",
    "area": "Área do Home Assistant",
    "newArea": "Criar nova área",
    "name": "Nome",
    "example": "Quarto S",
    "type": "Tipo",
    "floor": "Piso",
    "invalidRoom": "Verifique o nome. Se a área já existe, selecione-a na lista.",
    "instructions": "Pesquise pelo nome ou ID e escolha um sensor para guardar.",
    "search": "Pesquisar sensor…",
    "unlink": "Sem sensor",
    "local": "Nesta divisão",
    "other": "Outros sensores",
    "empty": "Nenhum sensor encontrado",
    "saveError": "Não foi possível guardar. Verifique a fonte.",
    "unassigned": "Por associar",
    "unavailable": "Indisponível",
    "unknown": "Desconhecido"
  }
};
const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
const option = (id, name, selected) =>
  `<option value="${esc(id)}" ${id === selected ? "selected" : ""}>${esc(name)}</option>`;
const kinds = ["living_room","bedroom","kitchen","bathroom","office","garage"];
const normalize = text => text.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu," ").trim();
const style = `
:host{display:block;height:100%;overflow:auto;color:var(--primary-text-color);background:var(--primary-background-color);font:16px var(--paper-font-body1_-_font-family,system-ui)}
*{box-sizing:border-box}header,nav,.line{display:flex;align-items:center;gap:14px}
header{height:60px;padding:0 16px;background:var(--app-header-background-color,var(--primary-color));color:var(--app-header-text-color,white)}
main{max-width:950px;margin:auto;padding:28px 18px 90px}
button,input,select{font:inherit;border:1px solid var(--divider-color,#aaa);border-radius:12px;padding:12px;background:var(--card-background-color);color:inherit;max-width:100%;min-width:0}
button,select{cursor:pointer}button:hover,select:focus{border-color:var(--primary-color)}
button.primary{background:var(--primary-color);color:var(--text-primary-color,white);border:none;font-weight:600}
button:disabled,select:disabled{opacity:.55}nav{justify-content:space-between;flex-wrap:wrap}
section,form,.tile{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:20px;padding:22px}
.empty{text-align:center;padding:64px 18px;margin-top:28px}.empty ha-icon{--mdc-icon-size:58px;color:var(--primary-color)}
h1{font-size:26px;margin:12px 0}p,small{color:var(--secondary-text-color);line-height:1.55}small{display:block;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px;margin-top:20px}
.floor{font-size:19px;margin:32px 0 0;border-bottom:1px solid var(--divider-color);padding-bottom:10px}
.picker input{width:100%}.results{max-height:min(320px,42vh);overflow:auto;border:1px solid var(--divider-color);border-radius:12px;margin-top:5px}
.results>*{padding:10px 12px;overflow-wrap:anywhere}
.results [role=option]{cursor:pointer}.results [role=option]:hover,.results [aria-selected=true]{background:var(--secondary-background-color);color:var(--primary-color)}
.results b{display:block;font-size:13px;color:var(--secondary-text-color)}
.tile{text-align:left}.tile strong{display:block;font-size:20px;margin:12px 0 6px}
.group{display:flex;align-items:center;justify-content:space-between;margin:20px 0 0;gap:12px;font-size:18px}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.actions button,.group button{font-size:14px;padding:7px 10px;color:var(--primary-color)}
.actions button{border:0;padding:4px 0}.actions [data-action=remove]{color:var(--error-color)}
.reading{display:flex;gap:6px;align-items:baseline;flex-wrap:wrap;overflow-wrap:anywhere}
dialog{width:min(420px,92vw);padding:0;border:none;border-radius:20px;background:var(--card-background-color);color:var(--primary-text-color)}
dialog form{margin:0}dialog::backdrop{background:#0007}dialog h2{margin:0;overflow-wrap:anywhere}
form{max-width:550px;margin:20px auto}label{display:grid;gap:8px;margin:18px 0}
.line{display:grid;grid-template-columns:1fr 1.6fr;min-width:0;padding:16px 0;border-bottom:1px solid var(--divider-color)}
.line:last-child{border:0}.line>*{min-width:0}output{color:var(--primary-color);display:block;margin:5px 0}
[role=alert]{color:var(--error-color)}@media(max-width:600px){.line{grid-template-columns:1fr;gap:5px}section{padding:14px}main{padding:16px 12px 80px}}
`;

class BastetHomes extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({mode:"open"});
  }
  set hass(hass) {
    const changed = this.h?.areas !== hass.areas || this.h?.floors !== hass.floors;
    const locale=(hass.language || "en").toLowerCase().split(/[-_]/)[0];
    const switched=this.locale!==locale;
    this.locale=locale;
    this.h = hass;
    if (!this.started) {
      this.started = true;
      this.retry();
    } else if (this.data && switched) {
      const draft=this.root.querySelector("form");
      this.render();
      if(draft) {
        const fields=this.root.querySelector("form").elements;
        for(const key of ["area","room","kind","floor"]) fields[key].value=draft.elements[key].value;
        fields.room.readOnly=fields.floor.disabled=!!fields.area.value;
      }
    } else if (this.data && changed && !this.creating && !this.room) this.render();
    else if (this.data) this.updateValues();
  }
  t(key) { return messages[this.locale]?.[key] ?? messages.en[key] ?? key; }
  async call(action, data={}) {
    return this.h.callWS({type:"bastet_rooms/"+action,...data});
  }
  async retry() {
    try {
      this.data = await this.call("list");
      this.render();
    } catch {
      this.root.innerHTML = '<button>'+this.t("retry")+'</button>';
      this.root.querySelector("button").onclick = () => this.retry();
    }
  }
  get room() { return this.data.rooms.find(r=>r.id===this.selected); }
  get types() { return kinds.map(key=>this.t(key)); }
  render() {
    const t = this.t.bind(this), room = this.room;
    this.root.innerHTML = `<style>${style}</style><header><ha-menu-button></ha-menu-button><b>Bastet Homes</b></header>
      <main><nav><h1>${esc(this.creating?t("create"):room?.name||t("rooms"))}</h1>
      ${room||this.creating?`<button id="back">← ${t("rooms")}</button>`:""}</nav>
      <p role="alert"></p><div id="view"></div></main>`;
    this.root.querySelector("ha-menu-button").hass=this.h;
    const back=this.root.querySelector("#back");
    if(back) back.onclick=()=>{this.creating=false;this.selected=null;this.retry();};
    const view=this.root.querySelector("#view");
    if(this.creating) return this.form(view);
    if(room) return this.detail(view,room);
    const add=`<button class="primary" id="add">＋ ${t("create")}</button>`;
    if(!this.data.rooms.length) {
      view.innerHTML=`<section class="empty"><ha-icon icon="mdi:home-plus-outline"></ha-icon>
      <h2>${t("first")}</h2>
      <p>${t("later")}</p>${add}</section>`;
    } else {
      this.root.querySelector("nav").insertAdjacentHTML("beforeend",add);
      const groups = new Map();
      for (const room of this.data.rooms) {
        const area = this.h.areas?.[room.area];
        const floor = this.h.floors?.[area?.floor_id];
        const id = floor?.floor_id ?? null;
        if (!groups.has(id)) groups.set(id, {
          name: floor?.name ?? t("noFloor"),
          level: floor ? floor.level ?? 0 : Infinity, rooms: []
        });
        groups.get(id).rooms.push({...room, name: area?.name || room.name});
      }
      const byName = (a,b) => a.name.localeCompare(b.name,this.h.language,{numeric:true});
      view.innerHTML = [...groups.values()].sort((a,b)=>a.level-b.level || byName(a,b))
        .map(group=>`<h2 class="floor">${esc(group.name)}</h2><div class="grid">`+
          group.rooms.sort(byName).map(r=>
            `<button class="tile" data-room="${esc(r.id)}"><small>${this.types[kinds.indexOf(r.kind)]}</small>
            <strong>${esc(r.name)}</strong><small>${r.properties.filter(p=>p.source).length} / ${r.properties.length} ${t("linked")}</small></button>`
          ).join("")+"</div>").join("");
      view.querySelectorAll("button").forEach(b=>b.onclick=()=>{this.selected=b.dataset.room;this.render();});
    }
    this.root.querySelector("#add").onclick=()=>{this.creating=true;this.render();};
  }
  form(view) {
    const t=this.t.bind(this);
    const areas=Object.values(this.h.areas||{}).filter(a=>!this.data.rooms.some(r=>r.area===a.area_id));
    view.innerHTML=`<form>
      <label>${t("area")}<select name="area">
      ${option("",t("newArea"))}${areas.map(a=>option(a.area_id,a.name)).join("")}</select></label>
      <label>${t("name")}<input name="room" required maxlength="100" placeholder="${t("example")}"></label>
      <label>${t("type")}<select name="kind">${kinds.map((k,i)=>option(k,this.types[i])).join("")}</select></label>
      <label>${t("floor")}<select name="floor">${option("",t("noFloor"))}
      ${Object.values(this.h.floors||{}).map(f=>option(f.floor_id,f.name)).join("")}</select></label>
      <button class="primary">${t("create")}</button></form>`;
    const form=view.querySelector("form"), fields=form.elements;
    fields.area.onchange=()=>{
      fields.room.value=areas.find(a=>a.area_id===fields.area.value)?.name||"";
      fields.room.readOnly=fields.floor.disabled=!!fields.area.value;
    };
    form.onsubmit=async e=>{
      e.preventDefault();
      const btn=form.querySelector("button");
      btn.disabled=true;
      const data={name:fields.room.value.trim(),room_type:fields.kind.value};
      if(fields.area.value) data.area=fields.area.value;
      else if(fields.floor.value) data.floor=fields.floor.value;
      try {
        this.selected=await this.call("create",data);
        this.creating=false;
        await this.retry();
      } catch {
        btn.disabled=false;
        this.root.querySelector("[role=alert]").textContent=t("invalidRoom");
      }
    };
  }
  detail(view,room) {
    const t=this.t.bind(this), h=this.h;
    const labels=room.properties.map(p=>esc(p.name||t(p.kind||p.key)));
    const action=(a,i)=>`<button data-index="${i}" data-action="${a}">${a==="add"?"＋ ":""}${t(a)}</button>`;
    view.innerHTML=`<p>${t("instructions")}</p><section>`+
      room.properties.map((p,i)=>`
        ${p.multiple && p.key===p.kind?`<h2 class="group">${t(p.kind)}${action("add",i)}</h2>`:""}
        <div class="line"><div><div class="reading"><strong>${labels[i]}:</strong>
        <output data-key="${p.key}"></output></div><small>${esc(p.entity)}</small>
        ${p.multiple?`<div class="actions">${action("rename",i)}${p.key!==p.kind?action("remove",i):""}</div>`:""}</div>
        <div class="picker"><input type="search" role="combobox" autocomplete="off" spellcheck="false"
          aria-label="${labels[i]}" aria-autocomplete="list" aria-expanded="false" aria-controls="list-${i}"
          placeholder="${t("search")}">
          <div class="results" role="listbox" id="list-${i}" hidden></div></div></div>`
      ).join("")+"</section>";
    view.querySelectorAll(".picker").forEach((box,i)=>this.picker(box,room,room.properties[i]));
    view.querySelectorAll("[data-action]").forEach(button=>button.onclick=()=>
      this.edit(room,room.properties[button.dataset.index],button.dataset.action));
    this.updateValues();
  }
  edit(room,p,action) {
    const t=this.t.bind(this), remove=action==="remove";
    const dialog=document.createElement("dialog");
    const title=action==="add"?t(p.kind):p.name||t(p.kind);
    dialog.innerHTML=`<form><h2>${t(action)} · ${esc(title)}</h2>
      ${remove?`<p>${t("confirm")}</p>`:`<label>${t("name")}<input name="label" required maxlength="80"
        autofocus value="${esc(action==="rename"?title:"")}"></label>`}
      <p role="alert"></p><nav><button type="button">${t("cancel")}</button>
      <button class="primary">${t(remove?"remove":"save")}</button></nav></form>`;
    this.root.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("button").onclick=()=>dialog.close();
    const form=dialog.querySelector("form");
    form.onsubmit=async event=>{
      event.preventDefault();
      const name=form.elements.label?.value.trim()||"";
      const alert=dialog.querySelector("[role=alert]");
      if(!remove&&!name) {alert.textContent=t("invalid_name");return;}
      const busy=value=>form.querySelectorAll("button,input").forEach(el=>el.disabled=value);
      busy(true);
      dialog.oncancel=e=>e.preventDefault();
      try {
        this.data=await this.call("instance",{room:room.id,key:p.key,action,name});
        dialog.close();
        this.render();
      } catch(error) {
        busy(false);
        dialog.oncancel=null;
        alert.textContent=t(["invalid_name","reload_failed"].includes(error.code)?error.code:"saveError");
      }
    };
    dialog.showModal();
  }
  picker(box,room,p) {
    const input=box.querySelector("input"), list=box.querySelector(".results");
    const t=this.t.bind(this);
    const current=this.h.states[p.source]?.attributes.friendly_name;
    const saved=current ? current+" · "+p.source : p.source;
    input.value=saved;
    let items=[], active=-1;
    const open=()=>{
      const h=this.h, excluded=new Set(this.data.excluded);
      items=[];
      for(const state of Object.values(h.states)) {
        const id=state.entity_id;
        if(excluded.has(id)||!id.startsWith(p.domain+".")||
          (p.classes.length&&!p.classes.includes(state.attributes.device_class))) continue;
        const entity=h.entities?.[id];
        const area=entity?.area_id||h.devices?.[entity?.device_id]?.area_id;
        const name=state.attributes.friendly_name||id;
        items.push({id,name,local:area===room.area,search:normalize(name+" "+id)});
      }
      items.sort((a,b)=>Number(b.local)-Number(a.local)||a.name.localeCompare(b.name,h.language,{numeric:true}));
      input.value="";
      list.hidden=false;
      input.setAttribute("aria-expanded","true");
      filter();
    };
    const close=()=>{
      input.value=saved;
      list.hidden=true;
      input.setAttribute("aria-expanded","false");
      input.removeAttribute("aria-activedescendant");
    };
    const filter=()=>{
      const query=input.value.trim().toLowerCase(), words=normalize(query).split(" ");
      const exact=items.find(item=>item.id===query);
      const matches=exact?[exact]:items.filter(item=>words.every(word=>item.search.includes(word)));
      let group, html="";
      if(!query && p.source) html=`<div role="option" data-id="">${t("unlink")}</div>`;
      for(const item of matches) {
        if(item.local!==group) {
          group=item.local;
          html+=`<b role="presentation">${group?t("local"):t("other")}</b>`;
        }
        html+=`<div role="option" data-id="${esc(item.id)}">${esc(item.name)}<small>${esc(item.id)}</small></div>`;
      }
      list.innerHTML=html||`<small role="status">${t("empty")}</small>`;
      list.scrollTop=0;
      active=-1;
      input.removeAttribute("aria-activedescendant");
    };
    const choose=async source=>{
      input.blur();
      if(source===p.source) return;
      this.root.querySelectorAll("button,input").forEach(el=>el.disabled=true);
      try {
        this.data=await this.call("map",{room:room.id,key:p.key,source});
        this.render();
      } catch (error) {
        if(error.code==="reload_failed") await this.retry();
        else this.render();
        const alert=this.root.querySelector("[role=alert]");
        if(alert) alert.textContent=t(error.code==="reload_failed"?"reload_failed":"saveError");
      }
    };
    input.onfocus=open;
    input.onblur=close;
    input.oninput=filter;
    list.onmousedown=e=>e.preventDefault();
    list.onclick=e=>{
      const row=e.target.closest("[data-id]");
      if(row) choose(row.dataset.id);
    };
    input.onkeydown=e=>{
      if(e.isComposing) return;
      if(e.key==="Escape") {e.preventDefault();input.blur();return;}
      const rows=list.querySelectorAll("[data-id]");
      if(!rows.length) return;
      if(e.key==="Enter") {
        e.preventDefault();
        if(active>=0) choose(rows[active].dataset.id);
        else if(rows.length===1 && rows[0].dataset.id) choose(rows[0].dataset.id);
        return;
      }
      if(!["ArrowUp","ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      rows[active]?.setAttribute("aria-selected","false");
      active=e.key==="ArrowDown"?Math.min(active+1,rows.length-1):active<0?rows.length-1:Math.max(active-1,0);
      const row=rows[active];
      row.id=list.id+"-"+active;
      row.setAttribute("aria-selected","true");
      input.setAttribute("aria-activedescendant",row.id);
      row.scrollIntoView({block:"nearest"});
    };
  }
  updateValues() {
    if(!this.room) return;
    for(const p of this.room.properties) {
      const out=this.root.querySelector('[data-key="'+p.key+'"]');
      if(!out) continue;
      const s=this.h.states[p.entity];
      let text=!p.source?this.t("unassigned"):
        !s||s.state==="unavailable"?this.t("unavailable"):
        s.attributes?.source_status==="degraded"?this.t("degraded"):
        s.state==="unknown"?this.t("unknown"):
        p.kind==="occupancy"?this.t(s.state==="on"?"occupied":"clear"):
        p.kind==="light"?this.t(s.state==="on"?"lit":"unlit"):
        this.h.formatEntityState(s);
      if(p.kind==="blind" && p.source && Number.isFinite(s?.attributes?.current_position)
          && !["unknown","unavailable"].includes(s.state)) text+=" · "+s.attributes.current_position+"%";
      if(out.textContent!==text) out.textContent=text;
    }
  }
}
if(!customElements.get("bastet-homes-panel")) customElements.define("bastet-homes-panel",BastetHomes);
