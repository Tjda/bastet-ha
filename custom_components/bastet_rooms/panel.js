const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
const option = (id, name, selected) =>
  `<option value="${esc(id)}" ${id === selected ? "selected" : ""}>${esc(name)}</option>`;
const kinds = ["living_room","bedroom","kitchen","bathroom","office","garage"];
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
.tile{text-align:left}.tile strong{display:block;font-size:20px;margin:12px 0 6px}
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
    this.h = hass;
    if (!this.started) {
      this.started = true;
      this.retry();
    } else if (this.data) this.updateValues();
  }
  t(pt,en) { return this.h.language.startsWith("pt") ? pt : en; }
  async call(action, data={}) {
    return this.h.callWS({type:"bastet_rooms/"+action,...data});
  }
  async retry() {
    try {
      this.data = await this.call("list");
      this.render();
    } catch {
      this.root.innerHTML = '<button>'+this.t("Tentar novamente","Retry")+'</button>';
      this.root.querySelector("button").onclick = () => this.retry();
    }
  }
  get room() { return this.data.rooms.find(r=>r.id===this.selected); }
  get types() {
    return this.t(["Sala","Quarto","Cozinha","Casa de banho","Escritório","Garagem"],
      ["Living room","Bedroom","Kitchen","Bathroom","Office","Garage"]);
  }
  render() {
    const t = this.t.bind(this), room = this.room;
    this.root.innerHTML = `<style>${style}</style><header><ha-menu-button></ha-menu-button><b>Bastet Homes</b></header>
      <main><nav><h1>${esc(this.creating?t("Criar divisão","Create room"):room?.name||t("Divisões","Rooms"))}</h1>
      ${room||this.creating?`<button id="back">← ${t("Divisões","Rooms")}</button>`:""}</nav>
      <p role="alert"></p><div id="view"></div></main>`;
    this.root.querySelector("ha-menu-button").hass=this.h;
    const back=this.root.querySelector("#back");
    if(back) back.onclick=()=>{this.creating=false;this.selected=null;this.retry();};
    const view=this.root.querySelector("#view");
    if(this.creating) return this.form(view);
    if(room) return this.detail(view,room);
    const add=`<button class="primary" id="add">＋ ${t("Criar divisão","Create room")}</button>`;
    if(!this.data.rooms.length) {
      view.innerHTML=`<section class="empty"><ha-icon icon="mdi:home-plus-outline"></ha-icon>
      <h2>${t("Crie a primeira divisão","Create your first room")}</h2>
      <p>${t("Pode associar os sensores mais tarde.","You can connect sensors later.")}</p>${add}</section>`;
    } else {
      this.root.querySelector("nav").insertAdjacentHTML("beforeend",add);
      view.innerHTML='<div class="grid">'+this.data.rooms.map(r=>
        `<button class="tile" data-room="${esc(r.id)}"><small>${this.types[kinds.indexOf(r.kind)]}</small>
        <strong>${esc(r.name)}</strong><small>${r.properties.filter(p=>p.source).length} / ${r.properties.length} ${t("propriedades associadas","properties linked")}</small></button>`).join("")+'</div>';
      view.querySelectorAll("button").forEach(b=>b.onclick=()=>{this.selected=b.dataset.room;this.render();});
    }
    this.root.querySelector("#add").onclick=()=>{this.creating=true;this.render();};
  }
  form(view) {
    const t=this.t.bind(this);
    const areas=Object.values(this.h.areas||{}).filter(a=>!this.data.rooms.some(r=>r.area===a.area_id));
    view.innerHTML=`<form>
      <label>${t("Área do Home Assistant","Home Assistant area")}<select name="area">
      ${option("",t("Criar nova área","Create new area"))}${areas.map(a=>option(a.area_id,a.name)).join("")}</select></label>
      <label>${t("Nome","Name")}<input name="room" required maxlength="100" placeholder="${t("Quarto S","Bedroom S")}"></label>
      <label>${t("Tipo","Type")}<select name="kind">${kinds.map((k,i)=>option(k,this.types[i])).join("")}</select></label>
      <label>${t("Piso","Floor")}<select name="floor">${option("",t("Sem piso","No floor"))}
      ${Object.values(this.h.floors||{}).map(f=>option(f.floor_id,f.name)).join("")}</select></label>
      <button class="primary">${t("Criar divisão","Create room")}</button></form>`;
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
        this.root.querySelector("[role=alert]").textContent=t("Verifique o nome. Se a área já existe, selecione-a na lista.","Check the name. If the area exists, select it from the list.");
      }
    };
  }
  detail(view,room) {
    const t=this.t.bind(this), h=this.h;
    const labels=t(
      ["Temperatura","Humidade","Iluminância","CO₂","Presença","Movimento","Ocupação","Janela","Porta","Potência"],
      ["Temperature","Humidity","Illuminance","CO₂","Presence","Motion","Occupancy","Window","Door","Power"]);
    const excluded=new Set(this.data.excluded);
    const candidates=Object.values(h.states).filter(s=>!excluded.has(s.entity_id));
    view.innerHTML=`<p>${t("Selecione um sensor para cada propriedade. As alterações são guardadas automaticamente.","Choose a sensor for each property. Changes save automatically.")}</p><section>`+
      room.properties.map((p,i)=>{
        const local=[], other=[];
        let found=false;
        for(const s of candidates) {
          const id=s.entity_id;
          if(!id.startsWith(p.domain+".")||!p.classes.includes(s.attributes.device_class)) continue;
          const item=h.entities?.[id];
          const area=item?.area_id||h.devices?.[item?.device_id]?.area_id;
          if(id===p.source) found=true;
          (area===room.area?local:other).push(option(id,(s.attributes.friendly_name||id)+" · "+id,p.source));
        }
        const group=(name,items)=>items.length?`<optgroup label="${name}">${items.sort().join("")}</optgroup>`:"";
        return `<div class="line"><div><strong>${labels[i]}</strong><output data-key="${p.key}"></output>
          <small>${esc(p.entity)}</small></div><select aria-label="${labels[i]}" data-index="${i}">
          ${option("",t("Sem sensor","No sensor"),p.source)}
          ${p.source&&!found?option(p.source,p.source,p.source):""}
          ${group(t("Nesta divisão","In this room"),local)}${group(t("Outros sensores","Other sensors"),other)}
          </select></div>`;
      }).join("")+"</section>";
    view.querySelectorAll("select").forEach(select=>select.onchange=async()=>{
      const p=room.properties[select.dataset.index];
      this.root.querySelectorAll("button,select").forEach(el=>el.disabled=true);
      try {
        this.data=await this.call("map",{room:room.id,key:p.key,source:select.value});
        this.render();
      } catch {
        this.render();
        this.root.querySelector("[role=alert]").textContent=t("Não foi possível guardar. Verifique a fonte.","Could not save. Check the source.");
      }
    });
    this.updateValues();
  }
  updateValues() {
    if(!this.room) return;
    for(const p of this.room.properties) {
      const out=this.root.querySelector('[data-key="'+p.key+'"]');
      if(!out) continue;
      const s=this.h.states[p.entity];
      const text=!p.source?this.t("Por associar","Unassigned"):
        !s||s.state==="unavailable"?this.t("Indisponível","Unavailable"):
        s.state==="unknown"?this.t("Desconhecido","Unknown"):
        this.h.formatEntityState(s);
      if(out.textContent!==text) out.textContent=text;
    }
  }
}
if(!customElements.get("bastet-homes-panel")) customElements.define("bastet-homes-panel",BastetHomes);
