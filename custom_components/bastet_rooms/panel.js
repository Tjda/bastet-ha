const messages = {
  "en": {
    "light": "Light",
    "tv": "TV and media",
    "switch": "Switch",
    "switchOn": "On",
    "switchOff": "Off",
    "find_light": "Search lights…",
    "find_switch": "Search switches…",
    "find_tv": "Search media players…",
    "find_blind": "Search covers…",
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
    "confirm": "This removes the room entity and its mapping. The original device will remain.",
    "occupied": "Occupied",
    "clear": "Unoccupied",
    "motion": "Motion",
    "occupancy": "Occupancy",
    "window": "Window",
    "door": "Door",
    "power": "Power (W)",
    "environment": "Environment", "movement": "Movement", "devices": "Devices",
    "meters": "Energy", "orientation": "Orientation", "presence": "Presence",
    "energy": "Energy consumption (kWh)", "exterior": "Exterior openings",
    "opening": "Opening", "direction": "Facing", "glazing": "Glazed area (m²)",
    "directions": ["Unknown","North","Northeast","East","Southeast","South","Southwest","West","Northwest"],
    "partial": "Partial area", "total": "Total glazed area", "addOpening": "Add opening",
    "saved": "Saved", "unsaved": "Unsaved changes", "orientationError": "Could not save openings.",
    "degraded": "Invalid reading",
    "reload_failed": "The mapping was saved, but the room could not reload.",
    "retry": "Retry",
    "create": "Create room",
    "rooms": "Rooms",
    "first": "Create your first room",
    "later": "You can link devices later.",
    "noFloor": "No floor",
    "linked": "properties linked",
    "area": "Home Assistant area",
    "newArea": "Create new area",
    "name": "Name",
    "example": "Bedroom S",
    "type": "Type",
    "floor": "Floor",
    "invalidRoom": "Check the name. If the area exists, select it from the list.",
    "instructions": "Choose an entity to save the link. To add another, use the empty row below. You can rename each entry.",
    "zone": "Name, e.g. PC zone",
    "next": "Choose another entity…",
    "alias": "Display name",
    "search": "Search sensors…",
    "unlink": "Unlink",
    "local": "In this room",
    "other": "Other entities",
    "empty": "No matching entities",
    "saveError": "Could not save. Check the source.",
    "unassigned": "Unassigned",
    "unavailable": "Unavailable",
    "unknown": "Unknown"
  },
  "pt": {
    "light": "Luz",
    "tv": "TV e multimédia",
    "switch": "Interruptor",
    "switchOn": "Ligado",
    "switchOff": "Desligado",
    "find_light": "Pesquisar luzes…",
    "find_switch": "Pesquisar interruptores…",
    "find_tv": "Pesquisar leitores multimédia…",
    "find_blind": "Pesquisar persianas…",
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
    "confirm": "A entidade da divisão e a associação serão removidas. O dispositivo original será mantido.",
    "occupied": "Ocupado",
    "clear": "Livre",
    "motion": "Movimento",
    "occupancy": "Ocupação",
    "window": "Janela",
    "door": "Porta",
    "power": "Potência (W)",
    "environment": "Ambiente", "movement": "Movimento", "devices": "Dispositivos",
    "meters": "Energia", "orientation": "Orientação", "presence": "Presença",
    "energy": "Energia consumida (kWh)", "exterior": "Aberturas para o exterior",
    "opening": "Abertura", "direction": "Orientação", "glazing": "Área envidraçada (m²)",
    "directions": ["Desconhecida","Norte","Nordeste","Este","Sudeste","Sul","Sudoeste","Oeste","Noroeste"],
    "partial": "Área parcial", "total": "Área envidraçada total", "addOpening": "Adicionar abertura",
    "saved": "Guardado", "unsaved": "Alterações por guardar", "orientationError": "Não foi possível guardar as aberturas.",
    "degraded": "Leitura inválida",
    "reload_failed": "A associação foi guardada, mas não foi possível recarregar a divisão.",
    "retry": "Tentar novamente",
    "create": "Criar divisão",
    "rooms": "Divisões",
    "first": "Crie a primeira divisão",
    "later": "Pode associar os dispositivos mais tarde.",
    "noFloor": "Sem piso",
    "linked": "propriedades associadas",
    "area": "Área do Home Assistant",
    "newArea": "Criar nova área",
    "name": "Nome",
    "example": "Quarto S",
    "type": "Tipo",
    "floor": "Piso",
    "invalidRoom": "Verifique o nome. Se a área já existe, selecione-a na lista.",
    "instructions": "Escolha uma entidade para guardar a associação. Para adicionar outra, use a linha vazia abaixo. Pode dar um nome a cada entrada.",
    "zone": "Nome, por exemplo Zona de PC",
    "next": "Escolher outra entidade…",
    "alias": "Nome a apresentar",
    "search": "Pesquisar sensor…",
    "unlink": "Desassociar",
    "local": "Nesta divisão",
    "other": "Outras entidades",
    "empty": "Nenhuma entidade encontrada",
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
const sections = [
  ["environment", "mdi:thermometer", ["temperature","humidity","illuminance","co2"]],
  ["movement", "mdi:motion-sensor", ["presence","occupancy","motion"]],
  ["devices", "mdi:devices", ["light","switch","tv","blind","window","door"]],
  ["meters", "mdi:lightning-bolt", ["power","energy"]],
  ["orientation", "mdi:compass-outline", []],
];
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
.alias{width:100%;font-weight:600}.draft{border-top:1px dashed var(--divider-color)}
.category{margin:18px 0}.category>h2{display:flex;align-items:center;gap:10px;font-size:21px;margin:0 0 12px}
.category ha-icon{color:var(--primary-color)}.category .group{font-size:16px}
.openings{max-width:none;padding:0;border:none;margin:0}
.opening{display:grid;grid-template-columns:1.2fr 1fr 1fr auto;align-items:end;gap:10px;padding:14px 0;border-top:1px solid var(--divider-color)}
.opening label{margin:0;min-width:0;font-size:14px}.opening input,.opening select{width:100%;font-size:16px}
.summary{display:flex;gap:12px 24px;flex-wrap:wrap;margin:16px 0}
.openings nav{margin-top:12px}.openings [role=status]{color:var(--secondary-text-color)}
@media(max-width:750px){.opening{grid-template-columns:1fr 1fr}.opening label:first-child{grid-column:1/-1}.opening button{grid-column:1/-1;justify-self:end}}
.draft .alias{font-weight:400}.line [role=alert]:empty{display:none}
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
    this.drafts = new Map();
    this.openingDrafts = new Map();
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
      const draft=this.creating && this.root.querySelector("#view form");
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
    const t=this.t.bind(this);
    const rows=[];
    for(const base of room.properties) {
      if(!base.multiple) {rows.push(base);continue;}
      if(base.key!==base.kind) continue;
      const group=room.properties.filter(p=>p.kind===base.kind);
      const spare=group.find(p=>!p.source&&!p.name);
      rows.push(...group.filter(p=>p!==spare));
      // Reuse the initial entity. Additional blank rows are UI-only until selected.
      rows.push({...base,source:"",name:"",entity:null,draft:true,create:!spare,
        key:spare?.key||base.kind});
    }
    const category=p=>sections.findIndex(([, ,types])=>types.includes(p.kind||p.key));
    rows.sort((a,b)=>category(a)-category(b));
    const labels=rows.map(p=>esc(p.name||t(p.kind||p.key)));
    const draftId=p=>room.id+"/"+p.kind+"/"+(p.draft?"new":p.key);
    view.innerHTML=`<p>${t("instructions")}</p>`+sections.map(([id,icon],index)=>
      `<section class="category" data-section="${id}"><h2><ha-icon icon="${icon}"></ha-icon>${t(id)}</h2>`+
      rows.map((p,i)=>category(p)!==index?"":`
        ${p.multiple && rows[i-1]?.kind!==p.kind?`<h3 class="group">${t(p.kind)}</h3>`:""}
        <div class="line${p.draft?" draft":""}" data-kind="${esc(p.kind||p.key)}"><div>
        ${p.multiple?`<input class="alias" maxlength="80" aria-label="${t("alias")} · ${labels[i]}"
          placeholder="${p.kind==="occupancy"?t("zone"):t("alias")}"
          value="${esc(this.drafts.get(draftId(p))??p.name??"")}">`:`<strong>${labels[i]}</strong>`}
        ${p.draft?"":`<output data-key="${p.key}"></output><small>${esc(p.entity)}</small>`}
        ${p.multiple&&!p.draft?`<div class="actions"><button data-action="save" hidden>${t("save")}</button>
          ${p.key!==p.kind?`<button data-action="remove">${t("remove")}</button>`:""}</div>`:""}
        <small role="alert"></small></div>
        <div class="picker"><input type="search" role="combobox" autocomplete="off" spellcheck="false"
          aria-label="${labels[i]}" aria-autocomplete="list" aria-expanded="false" aria-controls="list-${i}"
          placeholder="${t(messages.en["find_"+p.kind]?"find_"+p.kind:p.create?"next":"search")}">
          <div class="results" role="listbox" id="list-${i}" hidden></div></div></div>`
      ).join("")+"</section>").join("");
    this.orientation(view.querySelector('[data-section="orientation"]'),room);
    view.querySelectorAll(".line").forEach((line,i)=>{
      const p=rows[i], alias=line.querySelector(".alias"), save=line.querySelector("[data-action=save]");
      const remove=line.querySelector("[data-action=remove]");
      if(remove) remove.onclick=()=>this.confirmRemoval(room,p);
      const id=draftId(p);
      const submit=async source=>{
        let name=alias?.value.trim();
        const error=line.querySelector("[role=alert]");
        if(source===undefined&&!name) {error.textContent=t("invalid_name");return;}
        if(p.draft&&!name) {
          let n=1;
          do {name=t(p.kind)+" "+n++;} while(rows.some(r=>r.kind===p.kind&&r.name===name));
        }
        const named=name&&name!==p.name&&source!=="";
        const fields={room:room.id,key:p.key};
        if(source!==undefined) fields.source=source;
        if(named) Object.assign(fields,{name,action:p.create?"add":"rename"});
        const controls=this.root.querySelectorAll("button,input");
        controls.forEach(el=>el.disabled=true);
        try {
          this.data=await this.call(named?"instance":"map",fields);
          this.drafts.delete(id);
          this.render();
        } catch(e) {
          controls.forEach(el=>el.disabled=false);
          error.textContent=t(["invalid_name","reload_failed"].includes(e.code)?e.code:"saveError");
        }
      };
      if(alias) {
        alias.oninput=()=>{
          this.drafts.set(id,alias.value);
          if(save) save.hidden=alias.value.trim()===(p.name||"");
        };
        if(save) {
          save.hidden=!this.drafts.has(id);
          save.onclick=()=>submit();
        }
        alias.onkeydown=e=>{
          if(e.key==="Enter"&&!e.isComposing) {
            if(save&&!save.hidden) submit();
            else line.querySelector("[role=combobox]").focus();
          }
        };
      }
      this.picker(line.querySelector(".picker"),room,p,submit);
    });
    this.updateValues();
  }
  orientation(section,room) {
    const t=this.t.bind(this), directions=["","N","NE","E","SE","S","SW","W","NW"];
    const form=document.createElement("form");
    form.className="openings";
    section.append(form);
    const entries=this.openingDrafts.get(room.id)||
      (room.openings||[]).map(o=>({...o,glazing:o.glazing??""}));
    const summary=()=>{
      const known=entries.filter(o=>o.glazing!==""&&Number(o.glazing)>=0);
      const sum=known.reduce((n,o)=>n+Number(o.glazing),0);
      const area=known.length?sum.toLocaleString(this.h.language,{maximumFractionDigits:4})+" m²":"—";
      form.querySelector(".summary").innerHTML=`<span>${t("exterior")} · <b>${entries.length}</b></span>
        <span>${t(known.length===entries.length?"total":"partial")} · <b>${area}</b></span>`;
      const dirty=this.openingDrafts.has(room.id);
      form.querySelector(".primary").disabled=!dirty;
      form.querySelector("[role=status]").textContent=dirty?t("unsaved"):"";
    };
    const changed=()=>{this.openingDrafts.set(room.id,entries);summary();};
    const draw=()=>{
      form.innerHTML=`<div class="summary"></div>`+entries.map((o,i)=>`
        <div class="opening">
          <label>${t("opening")} ${i+1}<input maxlength="80" name="name" value="${esc(o.name)}" placeholder="${t("name")}"></label>
          <label>${t("direction")}<select name="direction">${directions.map((d,j)=>option(d,t("directions")[j],o.direction)).join("")}</select></label>
          <label>${t("glazing")}<input name="glazing" type="number" inputmode="decimal" min="0" step="any" value="${esc(o.glazing)}"></label>
          <button type="button" aria-label="${t("remove")} ${i+1}">${t("remove")}</button>
        </div>`).join("")+`<nav><button type="button" class="more">＋ ${t("addOpening")}</button>
        <small role="status"></small><button class="primary">${t("save")}</button></nav>`;
      form.querySelectorAll(".opening").forEach((row,i)=>{
        row.oninput=e=>{entries[i][e.target.name]=e.target.value;changed();};
        row.querySelector("button").onclick=()=>{entries.splice(i,1);draw();changed();};
      });
      form.querySelector(".more").onclick=()=>{
        entries.push({name:"",direction:"",glazing:""});
        draw();changed();
        form.querySelectorAll(".opening input[name=name]")[entries.length-1].focus();
      };
      summary();
    };
    form.onsubmit=async e=>{
      e.preventDefault();
      const openings=entries.map(o=>({...o,name:o.name.trim(),glazing:o.glazing===""?null:Number(o.glazing)}));
      const controls=this.root.querySelectorAll("button,input,select");
      controls.forEach(el=>el.disabled=true);
      try {
        this.data=await this.call("orientation",{room:room.id,openings});
        this.openingDrafts.delete(room.id);
        form.querySelector("[role=status]").textContent=t("saved");
      } catch {
        form.querySelector("[role=status]").textContent=t("orientationError");
      } finally {
        controls.forEach(el=>el.disabled=false);
        form.querySelector(".primary").disabled=!this.openingDrafts.has(room.id);
      }
    };
    draw();
  }
  confirmRemoval(room,p) {
    const t=this.t.bind(this);
    const dialog=document.createElement("dialog");
    dialog.innerHTML=`<form><h2>${t("remove")} · ${esc(p.name||t(p.kind))}</h2>
      <p>${t("confirm")}</p>
      <p role="alert"></p><nav><button type="button">${t("cancel")}</button>
      <button class="primary">${t("remove")}</button></nav></form>`;
    this.root.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("button").onclick=()=>dialog.close();
    const form=dialog.querySelector("form");
    form.onsubmit=async event=>{
      event.preventDefault();
      const alert=dialog.querySelector("[role=alert]");
      const busy=value=>form.querySelectorAll("button,input").forEach(el=>el.disabled=value);
      busy(true);
      dialog.oncancel=e=>e.preventDefault();
      try {
        this.data=await this.call("instance",{room:room.id,key:p.key,action:"remove"});
        this.drafts.delete(room.id+"/"+p.kind+"/"+p.key);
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
  picker(box,room,p,submit) {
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
      await submit(source);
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
        p.kind==="switch"?this.t(s.state==="on"?"switchOn":"switchOff"):
        this.h.formatEntityState(s);
      if(p.kind==="blind" && p.source && Number.isFinite(s?.attributes?.current_position)
          && !["unknown","unavailable"].includes(s.state)) text+=" · "+s.attributes.current_position+"%";
      if(out.textContent!==text) out.textContent=text;
    }
  }
}
if(!customElements.get("bastet-homes-panel")) customElements.define("bastet-homes-panel",BastetHomes);
